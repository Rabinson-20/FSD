package com.agrieconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrieconnect.entity.Offer;

public interface OfferRepository extends JpaRepository<Offer, Long> {

    List<Offer> findByBuyerId(Long buyerId);

    List<Offer> findByProductFarmerId(Long farmerId);

    List<Offer> findByStatusIgnoreCase(String status);

    List<Offer> findByProductFarmerIdAndStatusIgnoreCase(
            Long farmerId, String status);
}
