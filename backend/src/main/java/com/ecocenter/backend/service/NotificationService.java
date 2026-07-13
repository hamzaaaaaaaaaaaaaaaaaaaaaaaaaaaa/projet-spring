package com.ecocenter.backend.service;

import com.ecocenter.backend.entity.*;
import com.ecocenter.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class NotificationService {

    @Autowired private NotificationRepository notificationRepository;
    @Autowired private UserRepository userRepository;

    public List<Map<String, Object>> getNotifications(String username) {
        User user = userRepository.findByUsername(username).orElseThrow();
        List<Notification> notifs = user.isStaff()
                ? notificationRepository.findAll()
                : notificationRepository.findByUserOrderByDateDesc(user);
        return notifs.stream().map(this::toMap).toList();
    }

    public Map<String, Object> markAsRead(Long id) {
        Notification notif = notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification introuvable."));
        notif.setRead(true);
        notificationRepository.save(notif);
        return toMap(notif);
    }

    public void deleteNotification(Long id) {
        if (!notificationRepository.existsById(id)) {
            throw new RuntimeException("Notification introuvable.");
        }
        notificationRepository.deleteById(id);
    }

    private Map<String, Object> toMap(Notification n) {
        return Map.of(
                "id", n.getId(),
                "title", n.getTitle(),
                "message", n.getMessage(),
                "date", n.getDate(),
                "is_read", n.isRead()
        );
    }
}
