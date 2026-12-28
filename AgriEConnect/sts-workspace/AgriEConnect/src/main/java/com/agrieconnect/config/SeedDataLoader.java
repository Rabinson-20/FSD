
package com.agrieconnect.config;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.agrieconnect.entity.Seed;
import com.agrieconnect.repository.SeedRepository;

@Component
public class SeedDataLoader implements CommandLineRunner {

    private final SeedRepository seedRepository;

    public SeedDataLoader(SeedRepository seedRepository) {
        this.seedRepository = seedRepository;
    }

    @Override
    public void run(String... args) {

        List<Seed> seeds = List.of(
            createSeed("Groundnut Seeds", "Groundnut", "TMV 7",
                    "150", "kg", "Kharif",
                    "Thoothukudi", "Tamil Nadu",
                    "Sample groundnut seed information."),

            createSeed("Paddy Seeds", "Paddy", "ADT 43",
                    "65", "kg", "Samba",
                    "Thoothukudi", "Tamil Nadu",
                    "Sample paddy seed information."),

            createSeed("Maize Seeds", "Maize", "CO 6",
                    "90", "kg", "Kharif",
                    "Thoothukudi", "Tamil Nadu",
                    "Sample maize seed information."),

            createSeed("Black Gram Seeds", "Black Gram", "VBN 8",
                    "120", "kg", "Rabi",
                    "Thoothukudi", "Tamil Nadu",
                    "Sample black gram seed information."),

            createSeed("Green Gram Seeds", "Green Gram", "CO 8",
                    "110", "kg", "Summer",
                    "Thoothukudi", "Tamil Nadu",
                    "Sample green gram seed information."),

            createSeed("Cotton Seeds", "Cotton", "CO 17",
                    "250", "kg", "Kharif",
                    "Thoothukudi", "Tamil Nadu",
                    "Sample cotton seed information.")
        );

        for (Seed seed : seeds) {

            boolean exists = seedRepository.findAll()
                    .stream()
                    .anyMatch(existing ->
                        existing.getSeedName().equalsIgnoreCase(seed.getSeedName())
                        && existing.getDistrict().equalsIgnoreCase(seed.getDistrict())
                    );

            if (!exists) {
                seedRepository.save(seed);
            }
        }

        System.out.println("Default seed information loaded!");
    }

    private Seed createSeed(
            String seedName,
            String cropName,
            String seedVariety,
            String price,
            String unit,
            String season,
            String district,
            String state,
            String description) {

        Seed seed = new Seed();

        seed.setSeedName(seedName);
        seed.setCropName(cropName);
        seed.setSeedVariety(seedVariety);
        seed.setPrice(new BigDecimal(price));
        seed.setUnit(unit);
        seed.setSeason(season);
        seed.setDistrict(district);
        seed.setState(state);
        seed.setDescription(description);

        return seed;
    }
}
