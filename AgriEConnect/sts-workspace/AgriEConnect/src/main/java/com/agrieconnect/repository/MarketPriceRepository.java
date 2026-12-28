package com.agrieconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrieconnect.entity.MarketPrice;

public interface MarketPriceRepository
        extends JpaRepository<MarketPrice, Long> {

    List<MarketPrice> findByProductNameIgnoreCase(String productName);

    List<MarketPrice> findByDistrictIgnoreCase(String district);

    List<MarketPrice> findByProductNameIgnoreCaseAndDistrictIgnoreCase(
            String productName, String district);
}
