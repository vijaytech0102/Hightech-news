package com.hightech.news.controller;

import com.hightech.news.dto.LoginRequest;
import com.hightech.news.dto.LoginResponse;
import com.hightech.news.dto.RegisterRequest;
import com.hightech.news.dto.UserDTO;
import com.hightech.news.service.AuthenticationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Authentication Controller
 * REST API endpoints for user authentication (login, register)
 * Base URL: /api/auth
 */
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:3000", "http://localhost:8000"})
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    /**
     * POST /auth/register
     * Register a new user
     *
     * @param request Register request with user details
     * @return UserDTO of created user
     */
    @PostMapping("/register")
    public ResponseEntity<UserDTO> register(@Valid @RequestBody RegisterRequest request) {
        log.info("Registering new user: {}", request.getUsername());
        try {
            UserDTO userDTO = authenticationService.register(request);
            return new ResponseEntity<>(userDTO, HttpStatus.CREATED);
        } catch (IllegalArgumentException e) {
            log.error("Registration failed: {}", e.getMessage());
            throw e;
        }
    }

    /**
     * POST /auth/login
     * Login user and return JWT token
     *
     * @param request Login request with credentials
     * @return LoginResponse with JWT token and user details
     */
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@Valid @RequestBody LoginRequest request) {
        log.info("Login attempt for: {}", request.getUsernameOrEmail());
        try {
            LoginResponse response = authenticationService.login(request);
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (Exception e) {
            log.error("Login failed: {}", e.getMessage());
            throw e;
        }
    }

    /**
     * GET /auth/me
     * Get current authenticated user
     *
     * @return UserDTO of current user
     */
    @GetMapping("/me")
    public ResponseEntity<UserDTO> getCurrentUser() {
        log.info("Fetching current user");
        UserDTO userDTO = authenticationService.getCurrentUser();
        return new ResponseEntity<>(userDTO, HttpStatus.OK);
    }

    /**
     * GET /auth/user/{id}
     * Get user by ID
     *
     * @param id User ID
     * @return UserDTO
     */
    @GetMapping("/user/{id}")
    public ResponseEntity<UserDTO> getUserById(@PathVariable Long id) {
        log.info("Fetching user with id: {}", id);
        UserDTO userDTO = authenticationService.getUserById(id);
        return new ResponseEntity<>(userDTO, HttpStatus.OK);
    }
}
