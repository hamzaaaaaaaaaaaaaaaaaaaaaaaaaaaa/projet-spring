package com.ecocenter.backend.controller;

import com.ecocenter.backend.service.MaterialTypeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/materials")
public class MaterialTypeController {

    @Autowired private MaterialTypeService materialTypeService;

    @GetMapping
    public ResponseEntity<?> list() {
        return ResponseEntity.ok(materialTypeService.getAll());
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(materialTypeService.create(body));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(materialTypeService.update(id, body));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        materialTypeService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
