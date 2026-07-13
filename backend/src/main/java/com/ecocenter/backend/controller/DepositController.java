package com.ecocenter.backend.controller;

import com.ecocenter.backend.service.DepositService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/deposits")
public class DepositController {

    @Autowired private DepositService depositService;

    @GetMapping
    public ResponseEntity<?> list(Authentication auth) {
        return ResponseEntity.ok(depositService.getDeposits(auth.getName()));
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Map<String, Object> body, Authentication auth) {
        return ResponseEntity.ok(depositService.createDeposit(body, auth.getName()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id,
                                    @RequestBody Map<String, Object> body,
                                    Authentication auth) {
        return ResponseEntity.ok(depositService.updateDeposit(id, body, auth.getName()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id, Authentication auth) {
        depositService.deleteDeposit(id, auth.getName());
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/statistics")
    public ResponseEntity<?> statistics(Authentication auth) {
        return ResponseEntity.ok(depositService.getStatistics(auth.getName()));
    }
}
