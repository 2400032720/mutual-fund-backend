package com.mutualfundspro.api.controller;

import com.mutualfundspro.api.model.Fund;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/funds")
@CrossOrigin(origins = "*")
public class FundController {

    @GetMapping
    public ResponseEntity<List<Fund>> getAllFunds() {
        List<Fund> funds = new ArrayList<>();
        // Mock data matching the frontend
        funds.add(new Fund("101", "HDFC Top 100 Fund", "Equity", "High", 984.50, 32.4, 22.8, 18.5, 4, "Predominantly investing in large-cap stocks.", "Rahul Baijal", 1.12));
        funds.add(new Fund("102", "ICICI Prudential Bluechip Fund", "Equity", "High", 102.30, 38.2, 24.5, 19.2, 5, "Invests in benchmark heavyweights.", "Anish Tawakley", 1.05));
        
        return ResponseEntity.ok(funds);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Fund> getFundById(@PathVariable String id) {
        // Mock single fund fetch
        Fund fund = new Fund(id, "Sample Fund", "Equity", "High", 100.0, 10.0, 15.0, 20.0, 4, "Description", "Manager", 1.0);
        return ResponseEntity.ok(fund);
    }
}
