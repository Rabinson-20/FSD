package com.agrieconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrieconnect.entity.Seed;

public interface SeedRepository extends JpaRepository<Seed, Long> {

    List<Seed> findByCropNameIgnoreCase(String cropName);

    List<Seed> findByDistrictIgnoreCase(String district);

    List<Seed> findByCropNameIgnoreCaseAndDistrictIgnoreCase(
            String cropName, String district);
}
