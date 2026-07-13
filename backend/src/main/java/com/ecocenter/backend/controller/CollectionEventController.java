package com.ecocenter.backend.controller;

import com.ecocenter.backend.service.CollectionEventService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/events")
public class CollectionEventController {

    @Autowired private CollectionEventService collectionEventService;

    @GetMapping
    public ResponseEntity<?> list() {
        return ResponseEntity.ok(collectionEventService.getAll());
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(collectionEventService.create(body));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        collectionEventService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
