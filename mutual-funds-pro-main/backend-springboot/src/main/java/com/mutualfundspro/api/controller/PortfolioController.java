package com.mutualfundspro.api.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/portfolio")
@CrossOrigin(origins = "*")
public class PortfolioController {

    @GetMapping("/{userId}")
    public ResponseEntity<List<Map<String, Object>>> getPortfolio(@PathVariable String userId) {
        // Mock portfolio data
        List<Map<String, Object>> portfolio = new ArrayList<>();
        return ResponseEntity.ok(portfolio);
    }

    @PostMapping("/{userId}")
    public ResponseEntity<Map<String, Object>> addInvestment(@PathVariable String userId, @RequestBody Map<String, Object> investment) {
        investment.put("id", System.currentTimeMillis() + "");
        return ResponseEntity.ok(investment);
    }
}
