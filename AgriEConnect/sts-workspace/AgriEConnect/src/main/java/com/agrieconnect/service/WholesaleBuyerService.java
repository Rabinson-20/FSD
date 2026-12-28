
package com.agrieconnect.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.agrieconnect.entity.WholesaleBuyer;
import com.agrieconnect.repository.WholesaleBuyerRepository;

@Service
public class WholesaleBuyerService {

    private final WholesaleBuyerRepository buyerRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public WholesaleBuyerService(WholesaleBuyerRepository buyerRepository) {
        this.buyerRepository = buyerRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public WholesaleBuyer registerBuyer(WholesaleBuyer buyer) {
        if (buyer == null
                || isBlank(buyer.getFullName())
                || isBlank(buyer.getEmail())
                || isBlank(buyer.getPhone())
                || isBlank(buyer.getPasswordHash())
                || isBlank(buyer.getBusinessName())
                || isBlank(buyer.getDistrict())
                || isBlank(buyer.getState())
                || isBlank(buyer.getAddress())) {
            throw new RuntimeException(
                    "Please fill in all required wholesale buyer details.");
        }

        if (buyer.getPasswordHash().length() < 6) {
            throw new RuntimeException(
                    "Password must contain at least 6 characters.");
        }

        buyer.setEmail(buyer.getEmail().trim().toLowerCase());
        buyer.setFullName(buyer.getFullName().trim());

        if (buyerRepository.existsByEmail(buyer.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        buyer.setPasswordHash(
            passwordEncoder.encode(buyer.getPasswordHash())
        );

        return buyerRepository.save(buyer);
    }

    public WholesaleBuyer getBuyerByEmail(String email) {
        if (isBlank(email)) {
            return null;
        }
        return buyerRepository.findByEmail(email.trim().toLowerCase());
    }

    // Get all registered wholesale buyers
    public List<WholesaleBuyer> getAllBuyers() {
        return buyerRepository.findAll();
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
