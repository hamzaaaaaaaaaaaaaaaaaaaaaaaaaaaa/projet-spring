package com.ecocenter.backend.repository;

import com.ecocenter.backend.entity.CollectionEvent;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CollectionEventRepository extends JpaRepository<CollectionEvent, Long> {
}
