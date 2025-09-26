 package com.klu.controller;

import com.klu.entity.User;
import com.klu.sevice.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173") // Allow requests from your React frontend
public class AuthController {

    @Autowired
    private UserService userService;

    /**
     * Handles user registration.
     * @param body JSON with "email" and "password"
     * @return Response with success or error message
     */
    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody Map<String, String> body) {
        try {
            String email = body.get("email");
            String password = body.get("password");

            User user = userService.signup(email, password);

            return ResponseEntity.ok("User registered successfully");
        } catch (Exception e) {
            e.printStackTrace(); // Useful for debugging in console
            return ResponseEntity.badRequest().body("Signup failed: " + e.getMessage());
        }
    }

    /**
     * Handles user login verification.
     * @param body JSON with "email" and "password"
     * @return 200 OK if credentials are valid, otherwise 401 Unauthorized
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        String password = body.get("password");

        boolean success = userService.login(email, password);

        if (success) {
            return ResponseEntity.ok("Login successful");
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }
}
