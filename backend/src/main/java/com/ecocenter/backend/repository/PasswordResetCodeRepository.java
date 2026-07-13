package com.ecocenter.backend.repository;

import com.ecocenter.backend.entity.PasswordResetCode;
import com.ecocenter.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.Optional;

public interface PasswordResetCodeRepository extends JpaRepository<PasswordResetCode, Long> {
    @Modifying
    @Transactional
    @Query("UPDATE PasswordResetCode p SET p.isUsed = true WHERE p.user = :user AND p.isUsed = false")
    void invalidateOldCodes(User user);

    Optional<PasswordResetCode> findByUserAndCodeAndIsUsedFalseAndCreatedAtAfter(
        User user, String code, LocalDateTime cutoff
    );
}
