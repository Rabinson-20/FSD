
package com.agrieconnect.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.agrieconnect.entity.SeasonalCrop;
import com.agrieconnect.service.SeasonalCropService;

@RestController
@RequestMapping("/api/seasonal-crops")
public class SeasonalCropController {

    private final SeasonalCropService seasonalCropService;

    public SeasonalCropController(
            SeasonalCropService seasonalCropService) {
        this.seasonalCropService = seasonalCropService;
    }

    // Add Seasonal Crop
    @PostMapping("/add")
    public ResponseEntity<?> addSeasonalCrop(
            @RequestBody SeasonalCropRequest request) {

        if (request.cropName() == null
                || request.cropName().isBlank()
                || request.district() == null
                || request.district().isBlank()
                || request.season() == null
                || request.season().isBlank()) {

            return ResponseEntity.badRequest()
                    .body("Crop name, district and season are required.");
        }

        SeasonalCrop crop = convertToEntity(request);

        SeasonalCrop savedCrop =
                seasonalCropService.addSeasonalCrop(crop);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedCrop);
    }

    // View All Seasonal Crops
    @GetMapping("/all")
    public List<SeasonalCrop> getAllSeasonalCrops() {
        return seasonalCropService.getAllSeasonalCrops();
    }

    // Search by District
    @GetMapping("/district/{district}")
    public List<SeasonalCrop> getCropsByDistrict(
            @PathVariable String district) {

        return seasonalCropService.getCropsByDistrict(district);
    }

    // Search by Season
    @GetMapping("/season/{season}")
    public List<SeasonalCrop> getCropsBySeason(
            @PathVariable String season) {

        return seasonalCropService.getCropsBySeason(season);
    }

    // Search by District and Season
    @GetMapping("/search")
    public List<SeasonalCrop> getCropsByDistrictAndSeason(
            @RequestParam String district,
            @RequestParam String season) {

        return seasonalCropService
                .getCropsByDistrictAndSeason(district, season);
    }

    // Update Seasonal Crop
    @PutMapping("/{id}")
    public ResponseEntity<?> updateSeasonalCrop(
            @PathVariable Long id,
            @RequestBody SeasonalCropRequest request) {

        if (request.cropName() == null
                || request.cropName().isBlank()
                || request.district() == null
                || request.district().isBlank()
                || request.season() == null
                || request.season().isBlank()) {

            return ResponseEntity.badRequest()
                    .body("Crop name, district and season are required.");
        }

        try {
            SeasonalCrop updatedCrop = seasonalCropService
                    .updateSeasonalCrop(id, convertToEntity(request));

            return ResponseEntity.ok(updatedCrop);

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }

    // Delete Seasonal Crop
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteSeasonalCrop(
            @PathVariable Long id) {

        try {
            seasonalCropService.deleteSeasonalCrop(id);

            return ResponseEntity.ok(
                    "Seasonal crop deleted successfully.");

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }

    // Convert Request to Entity
    private SeasonalCrop convertToEntity(SeasonalCropRequest request) {

        SeasonalCrop crop = new SeasonalCrop();

        crop.setCropName(request.cropName());
        crop.setSeason(request.season());
        crop.setDistrict(request.district());
        crop.setState(request.state());
        crop.setSoilType(request.soilType());
        crop.setSowingPeriod(request.sowingPeriod());
        crop.setDescription(request.description());

        return crop;
    }

    public record SeasonalCropRequest(
            String cropName,
            String season,
            String district,
            String state,
            String soilType,
            String sowingPeriod,
            String description
    ) {}
}
