package com.mutualfundspro.api.controller;

import com.mutualfundspro.api.model.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        String email = request.get("email");
        String role = request.get("role");

        // Mock login logic
        User user = new User();
        user.setId(UUID.randomUUID().toString());
        user.setEmail(email);
        user.setName(email.split("@")[0]);
        user.setRole(role);
        user.setAvatar("https://ui-avatars.com/api/?name=" + email + "&background=0ea5e9&color=fff");
        user.setVerified(false);

        Map<String, Object> response = new HashMap<>();
        response.put("user", user);
        response.put("token", "mock-jwt-token-" + UUID.randomUUID().toString());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verify(@RequestBody Map<String, String> request) {
        // Mock verification
        return ResponseEntity.ok(Map.of("status", "verified"));
    }
}
