package com.hms.service;

import com.hms.dto.request.LoginRequest;
import com.hms.dto.request.RegisterAdminRequest;
import com.hms.dto.response.AuthResponse;
import com.hms.dto.response.MessageResponse;
import com.hms.dto.response.UserDto;
import com.hms.entity.User;
import com.hms.enums.UserRole;
import com.hms.exception.AppException;
import com.hms.repository.UserRepository;
import com.hms.security.JwtUtils;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    @Value("${app.admin.register-secret}")
    private String adminRegisterSecret;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtUtils jwtUtils) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtils = jwtUtils;
    }

    @Transactional
    public AuthResponse registerAdmin(RegisterAdminRequest req, HttpServletRequest httpReq) {
        String name = req.getName().trim();
        String email = req.getEmail().toLowerCase().trim();
        String password = req.getPassword().trim();

        if (password.length() < 8) {
            throw AppException.badRequest("Admin password must be at least 8 characters");
        }

        boolean hasAdmin = userRepository.existsByRole(UserRole.admin);

        if (hasAdmin) {
            // Requires valid admin JWT
            String header = httpReq.getHeader("Authorization");
            if (header == null || !header.startsWith("Bearer ")) {
                throw AppException.unauthorized("Admin token required to create another admin");
            }
            String token = header.substring(7);
            if (!jwtUtils.validateToken(token)) {
                throw AppException.unauthorized("Not authorized");
            }
            String role = jwtUtils.extractRole(token);
            if (!"admin".equals(role)) {
                throw AppException.forbidden("Access denied");
            }
        } else {
            // First admin — validate secret
            String secretHeader = httpReq.getHeader("x-admin-register-secret");
            String provided = req.getAdminSecret() != null ? req.getAdminSecret() : secretHeader;

            if (adminRegisterSecret == null || adminRegisterSecret.isBlank()) {
                throw AppException.internalError("ADMIN_REGISTER_SECRET is not configured on the server");
            }
            if (provided == null || !provided.equals(adminRegisterSecret)) {
                throw AppException.forbidden("Invalid admin registration secret");
            }
        }

        if (userRepository.existsByEmail(email)) {
            throw AppException.badRequest("User already exists");
        }

        User user = User.builder()
                .name(name)
                .email(email)
                .passwordHash(passwordEncoder.encode(password))
                .role(UserRole.admin)
                .isActive(true)
                .build();

        user = userRepository.save(user);
        String token = jwtUtils.generateToken(user.getId(), user.getRole().name());

        return AuthResponse.builder()
                .message("Admin registered successfully")
                .token(token)
                .user(UserDto.builder()
                        .id(String.valueOf(user.getId()))
                        ._id(String.valueOf(user.getId()))
                        .name(user.getName())
                        .email(user.getEmail())
                        .role(user.getRole().name())
                        .build())
                .build();
    }

    public AuthResponse login(LoginRequest req) {
        String email = (req.getEmail() != null ? req.getEmail() : "").toLowerCase().trim();
        String password = req.getPassword() != null ? req.getPassword() : "";

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> AppException.badRequest("Invalid credentials"));

        if (!user.isActive()) {
            throw AppException.forbidden("Account is deactivated. Contact admin.");
        }

        if (!passwordEncoder.matches(password, user.getPasswordHash())) {
            throw AppException.badRequest("Invalid credentials");
        }

        String token = jwtUtils.generateToken(user.getId(), user.getRole().name());

        return AuthResponse.builder()
                .token(token)
                .role(user.getRole().name())
                .name(user.getName())
                .build();
    }
}
