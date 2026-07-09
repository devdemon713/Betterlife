package com.hms.controller;

import com.hms.dto.request.LoginRequest;
import com.hms.dto.request.RegisterAdminRequest;
import com.hms.dto.response.AuthResponse;
import com.hms.dto.response.MessageResponse;
import com.hms.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register-admin")
    public ResponseEntity<AuthResponse> registerAdmin(
            @RequestBody RegisterAdminRequest req,
            HttpServletRequest httpReq) {
        AuthResponse response = authService.registerAdmin(req, httpReq);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest req) {
        return ResponseEntity.ok(authService.login(req));
    }
}
