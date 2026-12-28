
package com.agrieconnect.config;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.agrieconnect.entity.SeasonalCrop;
import com.agrieconnect.repository.SeasonalCropRepository;

@Component
public class SeasonalCropDataLoader implements CommandLineRunner {

    private final SeasonalCropRepository seasonalCropRepository;

    public SeasonalCropDataLoader(
            SeasonalCropRepository seasonalCropRepository) {
        this.seasonalCropRepository = seasonalCropRepository;
    }

    @Override
    public void run(String... args) {

        List<SeasonalCrop> crops = List.of(
            createCrop("Groundnut", "Kharif", "June to July",
                    "Red Soil", "Thoothukudi",
                    "Tamil Nadu", "Suitable crop for the Kharif season."),

            createCrop("Paddy", "Samba", "August to September",
                    "Clay Soil", "Thoothukudi",
                    "Tamil Nadu", "Rice cultivation information for farmers."),

            createCrop("Maize", "Kharif", "June to July",
                    "Red Soil", "Thoothukudi",
                    "Tamil Nadu", "Maize cultivation information."),

            createCrop("Black Gram", "Rabi", "September to October",
                    "Red Soil", "Thoothukudi",
                    "Tamil Nadu", "Pulse crop cultivation information."),

            createCrop("Green Gram", "Summer", "February to March",
                    "Sandy Loam", "Thoothukudi",
                    "Tamil Nadu", "Green gram cultivation information."),

            createCrop("Cotton", "Kharif", "June to July",
                    "Black Soil", "Thoothukudi",
                    "Tamil Nadu", "Cotton cultivation information.")
        );

        for (SeasonalCrop crop : crops) {

            boolean exists = seasonalCropRepository.findAll()
                    .stream()
                    .anyMatch(existing ->
                        existing.getCropName().equalsIgnoreCase(crop.getCropName())
                        && existing.getDistrict().equalsIgnoreCase(crop.getDistrict())
                        && existing.getSeason().equalsIgnoreCase(crop.getSeason())
                    );

            if (!exists) {
                seasonalCropRepository.save(crop);
            }
        }

        System.out.println("Default seasonal crop data loaded!");
    }

    private SeasonalCrop createCrop(
            String cropName,
            String season,
            String sowingPeriod,
            String soilType,
            String district,
            String state,
            String description) {

        SeasonalCrop crop = new SeasonalCrop();

        crop.setCropName(cropName);
        crop.setSeason(season);
        crop.setSowingPeriod(sowingPeriod);
        crop.setSoilType(soilType);
        crop.setDistrict(district);
        crop.setState(state);
        crop.setDescription(description);

        return crop;
    }
}
