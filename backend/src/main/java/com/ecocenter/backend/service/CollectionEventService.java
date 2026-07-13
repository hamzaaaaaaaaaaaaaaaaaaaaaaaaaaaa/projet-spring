package com.ecocenter.backend.service;

import com.ecocenter.backend.entity.*;
import com.ecocenter.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Service
public class CollectionEventService {

    @Autowired private CollectionEventRepository collectionEventRepository;
    @Autowired private UserRepository userRepository;
    @Autowired private NotificationRepository notificationRepository;

    public List<CollectionEvent> getAll() {
        return collectionEventRepository.findAll();
    }

    public CollectionEvent create(Map<String, String> body) {
        CollectionEvent event = new CollectionEvent();
        event.setTitle(body.get("title"));
        event.setDate(LocalDate.parse(body.get("date")));
        event.setDescription(body.getOrDefault("description", ""));
        collectionEventRepository.save(event);

        // Notifier tous les utilisateurs
        userRepository.findAll().forEach(user -> {
            Notification notif = new Notification();
            notif.setUser(user);
            notif.setTitle("📅 Événement de collecte");
            notif.setMessage("L'événement '" + event.getTitle()
                    + "' est prévu le " + event.getDate() + ". " + event.getDescription());
            notificationRepository.save(notif);
        });

        return event;
    }

    public void delete(Long id) {
        if (!collectionEventRepository.existsById(id)) {
            throw new RuntimeException("Événement introuvable.");
        }
        collectionEventRepository.deleteById(id);
    }
}
