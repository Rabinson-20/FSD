
package com.agrieconnect.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.agrieconnect.entity.Farmer;
import com.agrieconnect.service.FarmerService;

@RestController
@RequestMapping("/api/farmers")
public class FarmerController {

    private final FarmerService farmerService;

    public FarmerController(FarmerService farmerService) {
        this.farmerService = farmerService;
    }

    // Farmer Registration API
    @PostMapping("/register")
    public ResponseEntity<?> registerFarmer(
            @RequestBody FarmerRegistrationRequest request) {

        try {
            Farmer farmer = new Farmer();

            farmer.setFullName(request.fullName());
            farmer.setEmail(request.email());
            farmer.setPhone(request.phone());
            farmer.setPasswordHash(request.password());
            farmer.setDistrict(request.district());
            farmer.setState(request.state());
            farmer.setAddress(request.address());

            Farmer savedFarmer = farmerService.registerFarmer(farmer);

            FarmerResponse response = new FarmerResponse(
                savedFarmer.getId(),
                savedFarmer.getFullName(),
                savedFarmer.getEmail(),
                savedFarmer.getPhone(),
                savedFarmer.getDistrict(),
                savedFarmer.getState(),
                savedFarmer.getAddress()
            );

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(response);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    // Get all registered farmers for Admin
    @GetMapping("/all")
    public ResponseEntity<List<FarmerResponse>> getAllFarmers() {

        List<FarmerResponse> farmers =
            farmerService.getAllFarmers()
                .stream()
                .map(farmer -> new FarmerResponse(
                    farmer.getId(),
                    farmer.getFullName(),
                    farmer.getEmail(),
                    farmer.getPhone(),
                    farmer.getDistrict(),
                    farmer.getState(),
                    farmer.getAddress()
                ))
                .toList();

        return ResponseEntity.ok(farmers);
    }

    // Registration request
    public record FarmerRegistrationRequest(
        String fullName,
        String email,
        String phone,
        String password,
        String district,
        String state,
        String address
    ) {}

    // Safe response without password
    public record FarmerResponse(
        Long id,
        String fullName,
        String email,
        String phone,
        String district,
        String state,
        String address
    ) {}
}
