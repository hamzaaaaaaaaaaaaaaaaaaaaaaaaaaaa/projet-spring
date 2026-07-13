package com.ecocenter.backend.repository;

import com.ecocenter.backend.entity.Deposit;
import com.ecocenter.backend.entity.User;
import com.ecocenter.backend.entity.MaterialType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface DepositRepository extends JpaRepository<Deposit, Long> {
    List<Deposit> findByUser(User user);
    List<Deposit> findByUserOrderByDateDesc(User user);

    @Query("SELECT SUM(d.quantity) FROM Deposit d WHERE d.materialType = :material")
    Double sumQuantityByMaterial(MaterialType material);

    @Query("SELECT SUM(d.quantity) FROM Deposit d WHERE d.materialType = :material AND d.user = :user")
    Double sumQuantityByMaterialAndUser(MaterialType material, User user);
}
