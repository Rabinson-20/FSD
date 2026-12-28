
package com.agrieconnect.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.agrieconnect.entity.WholesaleBuyer;
import com.agrieconnect.service.WholesaleBuyerService;

@RestController
@RequestMapping("/api/buyers")
public class WholesaleBuyerController {

    private final WholesaleBuyerService buyerService;

    public WholesaleBuyerController(WholesaleBuyerService buyerService) {
        this.buyerService = buyerService;
    }

    // Buyer Registration API
    @PostMapping("/register")
    public ResponseEntity<?> registerBuyer(
            @RequestBody BuyerRegistrationRequest request) {

        try {
            WholesaleBuyer buyer = new WholesaleBuyer();

            buyer.setFullName(request.fullName());
            buyer.setEmail(request.email());
            buyer.setPhone(request.phone());
            buyer.setPasswordHash(request.password());
            buyer.setBusinessName(request.businessName());
            buyer.setDistrict(request.district());
            buyer.setState(request.state());
            buyer.setAddress(request.address());

            WholesaleBuyer savedBuyer =
                    buyerService.registerBuyer(buyer);

            BuyerResponse response = new BuyerResponse(
                savedBuyer.getId(),
                savedBuyer.getFullName(),
                savedBuyer.getEmail(),
                savedBuyer.getPhone(),
                savedBuyer.getBusinessName(),
                savedBuyer.getDistrict(),
                savedBuyer.getState(),
                savedBuyer.getAddress()
            );

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(response);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    // Get all wholesale buyers for Admin
    @GetMapping("/all")
    public ResponseEntity<List<BuyerResponse>> getAllBuyers() {

        List<BuyerResponse> buyers =
            buyerService.getAllBuyers()
                .stream()
                .map(buyer -> new BuyerResponse(
                    buyer.getId(),
                    buyer.getFullName(),
                    buyer.getEmail(),
                    buyer.getPhone(),
                    buyer.getBusinessName(),
                    buyer.getDistrict(),
                    buyer.getState(),
                    buyer.getAddress()
                ))
                .toList();

        return ResponseEntity.ok(buyers);
    }

    public record BuyerRegistrationRequest(
        String fullName,
        String email,
        String phone,
        String password,
        String businessName,
        String district,
        String state,
        String address
    ) {}

    public record BuyerResponse(
        Long id,
        String fullName,
        String email,
        String phone,
        String businessName,
        String district,
        String state,
        String address
    ) {}
}
