package com.ecocenter.backend.repository;

import com.ecocenter.backend.entity.Notification;
import com.ecocenter.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserOrderByDateDesc(User user);
    long countByUserAndIsReadFalse(User user);
}
