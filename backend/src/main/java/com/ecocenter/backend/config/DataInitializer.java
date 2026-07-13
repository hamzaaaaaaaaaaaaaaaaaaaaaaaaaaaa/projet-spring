package com.ecocenter.backend.config;

import com.ecocenter.backend.entity.MaterialType;
import com.ecocenter.backend.entity.User;
import com.ecocenter.backend.repository.MaterialTypeRepository;
import com.ecocenter.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired private MaterialTypeRepository materialRepo;
    @Autowired private UserRepository userRepo;
    @Autowired private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Seed material types if empty
        if (materialRepo.count() == 0) {
            String[][] materials = {
                {"Papier",       "Journaux, cahiers, cartons fins", "kg"},
                {"Carton",       "Boîtes, emballages carton",       "kg"},
                {"Plastique",    "Bouteilles PET, sacs plastique",  "kg"},
                {"Verre",        "Bouteilles, bocaux en verre",     "kg"},
                {"Metal",        "Canettes, ferrailles, aluminium", "kg"},
                {"Electronique", "Appareils électroniques usagés",  "kg"},
                {"Textile",      "Vêtements, tissus, chaussures",   "kg"},
                {"Organique",    "Déchets alimentaires, compost",   "kg"}
            };
            for (String[] m : materials) {
                MaterialType mat = new MaterialType();
                mat.setName(m[0]);
                mat.setDescription(m[1]);
                mat.setUnit(m[2]);
                materialRepo.save(mat);
            }
            System.out.println("[EcoCenter] 8 material types created.");
        }

        // Create admin user if not exists
        if (!userRepo.existsByUsername("admin")) {
            User admin = new User();
            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin"));
            admin.setEmail("admin@ecocenter.dz");
            admin.setFirstName("Admin");
            admin.setLastName("EcoCenter");
            admin.setStaff(true);
            userRepo.save(admin);
            System.out.println("[EcoCenter] Admin user created (admin/admin).");
        }

        System.out.println("[EcoCenter] ✅ Backend Spring Boot ready on port 8000!");
    }
}
