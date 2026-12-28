
package com.agrieconnect.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.agrieconnect.entity.Seed;
import com.agrieconnect.repository.SeedRepository;

@Service
public class SeedService {

    private final SeedRepository seedRepository;

    public SeedService(SeedRepository seedRepository) {
        this.seedRepository = seedRepository;
    }

    // Add new seed
    public Seed addSeed(Seed seed) {
        return seedRepository.save(seed);
    }

    // Get all seeds
    public List<Seed> getAllSeeds() {
        return seedRepository.findAll();
    }

    // Get seeds by crop
    public List<Seed> getSeedsByCrop(String cropName) {
        return seedRepository.findByCropNameIgnoreCase(cropName);
    }

    // Get seeds by district
    public List<Seed> getSeedsByDistrict(String district) {
        return seedRepository.findByDistrictIgnoreCase(district);
    }

    // Search seeds
    public List<Seed> searchSeeds(String cropName, String district) {
        return seedRepository
                .findByCropNameIgnoreCaseAndDistrictIgnoreCase(
                        cropName, district);
    }

    // Edit existing seed
    public Seed updateSeed(Long id, Seed updatedSeed) {

        Seed existingSeed = seedRepository.findById(id)
                .orElseThrow(() -> new RuntimeException(
                        "Seed not found with ID: " + id));

        existingSeed.setSeedName(updatedSeed.getSeedName());
        existingSeed.setCropName(updatedSeed.getCropName());
        existingSeed.setSeedVariety(updatedSeed.getSeedVariety());
        existingSeed.setPrice(updatedSeed.getPrice());
        existingSeed.setUnit(updatedSeed.getUnit());
        existingSeed.setSeason(updatedSeed.getSeason());
        existingSeed.setDistrict(updatedSeed.getDistrict());
        existingSeed.setState(updatedSeed.getState());
        existingSeed.setDescription(updatedSeed.getDescription());

        return seedRepository.save(existingSeed);
    }
}
