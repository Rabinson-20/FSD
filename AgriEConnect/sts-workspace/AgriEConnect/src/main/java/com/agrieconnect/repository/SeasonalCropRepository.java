package com.agrieconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrieconnect.entity.SeasonalCrop;

public interface SeasonalCropRepository
        extends JpaRepository<SeasonalCrop, Long> {

    List<SeasonalCrop> findByDistrictIgnoreCase(String district);

    List<SeasonalCrop> findBySeasonIgnoreCase(String season);

    List<SeasonalCrop> findByDistrictIgnoreCaseAndSeasonIgnoreCase(
            String district, String season);
}
