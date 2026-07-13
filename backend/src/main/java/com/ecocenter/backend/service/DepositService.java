package com.ecocenter.backend.service;

import com.ecocenter.backend.entity.*;
import com.ecocenter.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class DepositService {

    @Autowired private DepositRepository depositRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private MaterialTypeRepository materialTypeRepository;
    @Autowired private NotificationRepository notificationRepository;

    public List<Map<String, Object>> getDeposits(String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        List<Deposit> deposits = user.isStaff()
                ? depositRepository.findAll()
                : depositRepository.findByUserOrderByDateDesc(user);
        return deposits.stream().map(this::toMap).toList();
    }

    public Map<String, Object> createDeposit(Map<String, Object> body, String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        Long matId = Long.valueOf(body.get("material_type").toString());
        MaterialType mat = materialTypeRepository.findById(matId)
                .orElseThrow(() -> new RuntimeException("Matériau introuvable."));

        Deposit deposit = new Deposit();
        deposit.setUser(user);
        deposit.setMaterialType(mat);
        deposit.setQuantity(Double.parseDouble(body.get("quantity").toString()));
        deposit.setNotes(body.getOrDefault("notes", "").toString());
        deposit.setDate(LocalDateTime.now());
        depositRepository.save(deposit);

        // Notification automatique
        Notification notif = new Notification();
        notif.setUser(user);
        notif.setTitle("✅ Dépôt enregistré");
        notif.setMessage("Votre dépôt de " + deposit.getQuantity() + " " + mat.getUnit()
                + " de " + mat.getName() + " a été pris en compte. Merci !");
        notificationRepository.save(notif);

        return toMap(deposit);
    }

    public Map<String, Object> updateDeposit(Long id, Map<String, Object> body, String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        Deposit deposit = depositRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Dépôt introuvable."));

        if (!deposit.getUser().getId().equals(user.getId()) && !user.isStaff()) {
            throw new RuntimeException("Accès refusé.");
        }
        if (body.containsKey("quantity"))
            deposit.setQuantity(Double.parseDouble(body.get("quantity").toString()));
        if (body.containsKey("notes"))
            deposit.setNotes(body.get("notes").toString());
        if (body.containsKey("material_type")) {
            Long matId = Long.valueOf(body.get("material_type").toString());
            materialTypeRepository.findById(matId).ifPresent(deposit::setMaterialType);
        }
        depositRepository.save(deposit);
        return toMap(deposit);
    }

    public void deleteDeposit(Long id, String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        Deposit deposit = depositRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Dépôt introuvable."));

        if (!deposit.getUser().getId().equals(user.getId()) && !user.isStaff()) {
            throw new RuntimeException("Accès refusé.");
        }
        depositRepository.delete(deposit);
    }

    public List<Map<String, Object>> getStatistics(String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        List<MaterialType> materials = materialTypeRepository.findAll();
        List<Map<String, Object>> stats = new ArrayList<>();
        for (MaterialType mat : materials) {
            Double total = user.isStaff()
                    ? depositRepository.sumQuantityByMaterial(mat)
                    : depositRepository.sumQuantityByMaterialAndUser(mat, user);
            Map<String, Object> entry = new HashMap<>();
            entry.put("material_name", mat.getName());
            entry.put("total_quantity", total != null ? total : 0.0);
            entry.put("unit", mat.getUnit());
            stats.add(entry);
        }
        return stats;
    }

    private Map<String, Object> toMap(Deposit d) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", d.getId());
        map.put("quantity", d.getQuantity());
        map.put("notes", d.getNotes());
        map.put("date", d.getDate());
        map.put("user", d.getUser().getId());
        map.put("material_type", d.getMaterialType().getId());
        map.put("material_type_detail", Map.of(
                "id", d.getMaterialType().getId(),
                "name", d.getMaterialType().getName(),
                "unit", d.getMaterialType().getUnit()
        ));
        map.put("user_detail", Map.of(
                "id", d.getUser().getId(),
                "username", d.getUser().getUsername()
        ));
        return map;
    }
}
