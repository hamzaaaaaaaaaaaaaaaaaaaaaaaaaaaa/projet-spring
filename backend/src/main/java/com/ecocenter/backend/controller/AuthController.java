package com.ecocenter.backend.controller;

import com.ecocenter.backend.entity.User;
import com.ecocenter.backend.entity.Profile;
import com.ecocenter.backend.repository.UserRepository;
import com.ecocenter.backend.repository.PasswordResetCodeRepository;
import com.ecocenter.backend.entity.PasswordResetCode;
import com.ecocenter.backend.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.authentication.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private UserRepository userRepository;
    @Autowired private PasswordResetCodeRepository resetCodeRepository;
    @Autowired private AuthenticationManager authManager;
    @Autowired private JwtUtil jwtUtil;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired(required = false) private JavaMailSender mailSender;

    @Value("${spring.profiles.active:dev}")
    private String activeProfile;

    // POST /api/auth/login
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        try {
            Authentication auth = authManager.authenticate(
                new UsernamePasswordAuthenticationToken(body.get("username"), body.get("password"))
            );
            User user = userRepository.findByUsername(auth.getName()).orElseThrow();
            String token = jwtUtil.generateToken(user.getUsername(), user.getId(), user.isStaff());
            return ResponseEntity.ok(Map.of(
                "access", token,
                "user_id", user.getId(),
                "username", user.getUsername(),
                "is_staff", user.isStaff()
            ));
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(401).body(Map.of("error", "Identifiants incorrects."));
        }
    }

    // POST /api/auth/register
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        String username = body.get("username");
        String email = body.getOrDefault("email", "");

        if (userRepository.existsByUsername(username)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Nom d'utilisateur déjà utilisé."));
        }
        if (!email.isEmpty() && userRepository.existsByEmail(email)) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email déjà utilisé."));
        }

        User user = new User();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(body.get("password")));
        user.setEmail(email);
        user.setFirstName(body.getOrDefault("first_name", ""));
        user.setLastName(body.getOrDefault("last_name", ""));
        user.setStaff(false);

        Profile profile = new Profile();
        profile.setUser(user);
        profile.setPhone(body.getOrDefault("phone", ""));
        profile.setAddress(body.getOrDefault("address", ""));
        user.setProfile(profile);

        userRepository.save(user);
        return ResponseEntity.ok(Map.of("message", "Compte créé avec succès."));
    }

    // POST /api/password-reset/
    @PostMapping("/password-reset")
    public ResponseEntity<?> requestReset(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            return ResponseEntity.ok(Map.of("message", "Si cet email existe, un code a été envoyé."));
        }
        User user = userOpt.get();
        String code = String.format("%06d", new Random().nextInt(999999));
        resetCodeRepository.invalidateOldCodes(user);

        PasswordResetCode resetCode = new PasswordResetCode();
        resetCode.setUser(user);
        resetCode.setCode(code);
        resetCodeRepository.save(resetCode);

        boolean emailSent = false;
        try {
            if (mailSender != null) {
                SimpleMailMessage mail = new SimpleMailMessage();
                mail.setTo(email);
                mail.setSubject("EcoCenter - Code de réinitialisation");
                mail.setText("Bonjour " + user.getFirstName() + ",\n\nVotre code est : " + code + "\n\nValide 15 minutes.\n\nEcoCenter");
                mailSender.send(mail);
                emailSent = true;
            }
        } catch (Exception e) {
            System.err.println("SMTP Error: " + e.getMessage());
        }

        Map<String, Object> resp = new HashMap<>();
        resp.put("message", emailSent ? "Code envoyé." : "Code généré (SMTP non configuré).");
        resp.put("dev_code", code); // Remove in production
        return ResponseEntity.ok(resp);
    }

    // POST /api/password-reset/confirm
    @PostMapping("/password-reset/confirm")
    public ResponseEntity<?> confirmReset(@RequestBody Map<String, String> body) {
        String email    = body.getOrDefault("email", "").trim();
        String code     = body.getOrDefault("code", "").trim();
        String password = body.getOrDefault("new_password", "").trim();

        if (email.isEmpty() || code.isEmpty() || password.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Tous les champs sont requis."));
        }
        if (password.length() < 6) {
            return ResponseEntity.badRequest().body(Map.of("error", "Mot de passe trop court (min 6 caractères)."));
        }

        Optional<User> userOpt = userRepository.findByEmail(email);
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(404).body(Map.of("error", "Email introuvable."));
        }
        User user = userOpt.get();
        LocalDateTime cutoff = LocalDateTime.now().minusMinutes(15);
        Optional<PasswordResetCode> rc = resetCodeRepository
            .findByUserAndCodeAndIsUsedFalseAndCreatedAtAfter(user, code, cutoff);

        if (rc.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Code invalide ou expiré."));
        }
        user.setPassword(passwordEncoder.encode(password));
        userRepository.save(user);
        rc.get().setUsed(true);
        resetCodeRepository.save(rc.get());
        return ResponseEntity.ok(Map.of("message", "Mot de passe réinitialisé avec succès."));
    }
}
