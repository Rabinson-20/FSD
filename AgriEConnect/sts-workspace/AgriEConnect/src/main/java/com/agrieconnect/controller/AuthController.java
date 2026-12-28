
package com.agrieconnect.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.agrieconnect.config.JwtService;
import com.agrieconnect.entity.Farmer;
import com.agrieconnect.entity.WholesaleBuyer;
import com.agrieconnect.service.FarmerService;
import com.agrieconnect.service.WholesaleBuyerService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final FarmerService farmerService;
    private final WholesaleBuyerService buyerService;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final String adminEmail;
    private final String adminPassword;

    public AuthController(
            FarmerService farmerService,
            WholesaleBuyerService buyerService,
            JwtService jwtService,
            @Value("${admin.email:admin@gmail.com}") String adminEmail,
            @Value("${admin.password:admin123}") String adminPassword) {

        this.farmerService = farmerService;
        this.buyerService = buyerService;
        this.jwtService = jwtService;
        this.passwordEncoder = new BCryptPasswordEncoder();
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        if (request == null
                || request.email() == null
                || request.password() == null
                || request.role() == null) {
            return ResponseEntity.badRequest()
                    .body(Map.of("message", "Email, password and role are required"));
        }

        if ("Farmer".equalsIgnoreCase(request.role())) {

            Farmer farmer =
                    farmerService.getFarmerByEmail(request.email());

            if (farmer != null &&
                passwordEncoder.matches(
                    request.password(),
                    farmer.getPasswordHash())) {

                String token = jwtService.generateToken(
                    farmer.getId(),
                    farmer.getEmail(),
                    "Farmer"
                );

                return ResponseEntity.ok(Map.of(
                    "message", "Farmer login successful",
                    "token", token,
                    "role", "Farmer",
                    "id", farmer.getId(),
                    "name", farmer.getFullName(),
                    "email", farmer.getEmail()
                ));
            }

        } else if ("Wholesale Buyer".equalsIgnoreCase(request.role())) {

            WholesaleBuyer buyer =
                    buyerService.getBuyerByEmail(request.email());

            if (buyer != null &&
                passwordEncoder.matches(
                    request.password(),
                    buyer.getPasswordHash())) {

                String token = jwtService.generateToken(
                    buyer.getId(),
                    buyer.getEmail(),
                    "Wholesale Buyer"
                );

                return ResponseEntity.ok(Map.of(
                    "message", "Buyer login successful",
                    "token", token,
                    "role", "Wholesale Buyer",
                    "id", buyer.getId(),
                    "name", buyer.getFullName(),
                    "email", buyer.getEmail()
                ));
            }
        } else if ("Admin".equalsIgnoreCase(request.role())) {
            if (request.email().equalsIgnoreCase(adminEmail)
                    && adminPassword.equals(request.password())) {

                String token = jwtService.generateToken(
                    0L,
                    adminEmail,
                    "Admin"
                );

                return ResponseEntity.ok(Map.of(
                    "message", "Admin login successful",
                    "token", token,
                    "role", "Admin",
                    "id", 0,
                    "name", "Administrator",
                    "email", adminEmail
                ));
            }
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of(
                    "message", "Invalid email, password or role"
                ));
    }

    public record LoginRequest(
        String email,
        String password,
        String role
    ) {}
}
