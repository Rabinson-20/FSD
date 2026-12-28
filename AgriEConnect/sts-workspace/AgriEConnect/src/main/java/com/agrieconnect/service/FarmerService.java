
package com.agrieconnect.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.agrieconnect.entity.Farmer;
import com.agrieconnect.repository.FarmerRepository;

@Service
public class FarmerService {

    private final FarmerRepository farmerRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public FarmerService(FarmerRepository farmerRepository) {
        this.farmerRepository = farmerRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public Farmer registerFarmer(Farmer farmer) {
        if (farmer == null
                || isBlank(farmer.getFullName())
                || isBlank(farmer.getEmail())
                || isBlank(farmer.getPhone())
                || isBlank(farmer.getPasswordHash())
                || isBlank(farmer.getDistrict())
                || isBlank(farmer.getState())
                || isBlank(farmer.getAddress())) {
            throw new RuntimeException("Please fill in all required farmer details.");
        }

        if (farmer.getPasswordHash().length() < 6) {
            throw new RuntimeException(
                    "Password must contain at least 6 characters.");
        }

        farmer.setEmail(farmer.getEmail().trim().toLowerCase());
        farmer.setFullName(farmer.getFullName().trim());

        if (farmerRepository.existsByEmail(farmer.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        farmer.setPasswordHash(
            passwordEncoder.encode(farmer.getPasswordHash())
        );

        return farmerRepository.save(farmer);
    }

    public Farmer getFarmerByEmail(String email) {
        if (isBlank(email)) {
            return null;
        }
        return farmerRepository.findByEmail(email.trim().toLowerCase());
    }

    // Get all registered farmers
    public List<Farmer> getAllFarmers() {
        return farmerRepository.findAll();
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
