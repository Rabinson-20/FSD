
package com.agrieconnect.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.agrieconnect.entity.SeasonalCrop;
import com.agrieconnect.repository.SeasonalCropRepository;

@Service
public class SeasonalCropService {

    private final SeasonalCropRepository seasonalCropRepository;

    public SeasonalCropService(
            SeasonalCropRepository seasonalCropRepository) {
        this.seasonalCropRepository = seasonalCropRepository;
    }

    // Add Seasonal Crop
    public SeasonalCrop addSeasonalCrop(SeasonalCrop crop) {
        return seasonalCropRepository.save(crop);
    }

    // Get All Seasonal Crops
    public List<SeasonalCrop> getAllSeasonalCrops() {
        return seasonalCropRepository.findAll();
    }

    // Get Crops by District
    public List<SeasonalCrop> getCropsByDistrict(String district) {
        return seasonalCropRepository.findByDistrictIgnoreCase(district);
    }

    // Get Crops by Season
    public List<SeasonalCrop> getCropsBySeason(String season) {
        return seasonalCropRepository.findBySeasonIgnoreCase(season);
    }

    // Get Crops by District and Season
    public List<SeasonalCrop> getCropsByDistrictAndSeason(
            String district, String season) {

        return seasonalCropRepository
                .findByDistrictIgnoreCaseAndSeasonIgnoreCase(
                        district, season);
    }

    // Update Seasonal Crop
    public SeasonalCrop updateSeasonalCrop(
            Long id, SeasonalCrop updatedCrop) {

        SeasonalCrop existingCrop = seasonalCropRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Seasonal crop not found with ID: " + id));

        existingCrop.setCropName(updatedCrop.getCropName());
        existingCrop.setSeason(updatedCrop.getSeason());
        existingCrop.setDistrict(updatedCrop.getDistrict());
        existingCrop.setState(updatedCrop.getState());
        existingCrop.setSoilType(updatedCrop.getSoilType());
        existingCrop.setSowingPeriod(updatedCrop.getSowingPeriod());
        existingCrop.setDescription(updatedCrop.getDescription());

        return seasonalCropRepository.save(existingCrop);
    }

    // Delete Seasonal Crop
    public void deleteSeasonalCrop(Long id) {

        SeasonalCrop existingCrop = seasonalCropRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Seasonal crop not found with ID: " + id));

        seasonalCropRepository.delete(existingCrop);
    }
}
