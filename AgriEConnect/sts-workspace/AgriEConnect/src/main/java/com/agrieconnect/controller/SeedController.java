
package com.agrieconnect.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.agrieconnect.entity.Seed;
import com.agrieconnect.service.SeedService;

@RestController
@RequestMapping("/api/seeds")
public class SeedController {

    private final SeedService seedService;

    public SeedController(SeedService seedService) {
        this.seedService = seedService;
    }

    // Add Seed
    @PostMapping("/add")
    public ResponseEntity<?> addSeed(@RequestBody SeedRequest request) {

        if (request.seedName() == null
                || request.seedName().isBlank()
                || request.price() == null
                || request.price().compareTo(BigDecimal.ZERO) <= 0) {

            return ResponseEntity.badRequest()
                    .body("Seed name and positive price are required.");
        }

        Seed seed = convertToEntity(request);

        Seed savedSeed = seedService.addSeed(seed);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedSeed);
    }

    // Get All Seeds
    @GetMapping("/all")
    public List<Seed> getAllSeeds() {
        return seedService.getAllSeeds();
    }

    // Get Seeds By Crop
    @GetMapping("/crop/{cropName}")
    public List<Seed> getSeedsByCrop(@PathVariable String cropName) {
        return seedService.getSeedsByCrop(cropName);
    }

    // Get Seeds By District
    @GetMapping("/district/{district}")
    public List<Seed> getSeedsByDistrict(@PathVariable String district) {
        return seedService.getSeedsByDistrict(district);
    }

    // Search Seeds
    @GetMapping("/search")
    public List<Seed> searchSeeds(
            @RequestParam String cropName,
            @RequestParam String district) {

        return seedService.searchSeeds(cropName, district);
    }

    // Edit Seed
    @PutMapping("/{id}")
    public ResponseEntity<?> updateSeed(
            @PathVariable Long id,
            @RequestBody SeedRequest request) {

        if (request.seedName() == null
                || request.seedName().isBlank()
                || request.price() == null
                || request.price().compareTo(BigDecimal.ZERO) <= 0) {

            return ResponseEntity.badRequest()
                    .body("Seed name and positive price are required.");
        }

        try {
            Seed updatedSeed = seedService.updateSeed(
                    id, convertToEntity(request));

            return ResponseEntity.ok(updatedSeed);

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }

    // Convert Request to Entity
    private Seed convertToEntity(SeedRequest request) {

        Seed seed = new Seed();

        seed.setSeedName(request.seedName());
        seed.setCropName(request.cropName());
        seed.setSeedVariety(request.seedVariety());
        seed.setPrice(request.price());
        seed.setUnit(request.unit());
        seed.setSeason(request.season());
        seed.setDistrict(request.district());
        seed.setState(request.state());
        seed.setDescription(request.description());

        return seed;
    }

    public record SeedRequest(
            String seedName,
            String cropName,
            String seedVariety,
            BigDecimal price,
            String unit,
            String season,
            String district,
            String state,
            String description
    ) {}
}
