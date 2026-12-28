
package com.agrieconnect.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.agrieconnect.entity.MarketPrice;
import com.agrieconnect.repository.MarketPriceRepository;

@Service
public class MarketPriceService {

    private final MarketPriceRepository marketPriceRepository;

    public MarketPriceService(
            MarketPriceRepository marketPriceRepository) {
        this.marketPriceRepository = marketPriceRepository;
    }

    // Add Market Price
    public MarketPrice addMarketPrice(MarketPrice marketPrice) {
        return marketPriceRepository.save(marketPrice);
    }

    // Get All Market Prices
    public List<MarketPrice> getAllMarketPrices() {
        return marketPriceRepository.findAll();
    }

    // Get Market Prices by Product
    public List<MarketPrice> getPricesByProduct(String productName) {
        return marketPriceRepository
                .findByProductNameIgnoreCase(productName);
    }

    // Get Market Prices by District
    public List<MarketPrice> getPricesByDistrict(String district) {
        return marketPriceRepository
                .findByDistrictIgnoreCase(district);
    }

    // Compare Product Price by District
    public List<MarketPrice> comparePrices(
            String productName, String district) {

        return marketPriceRepository
                .findByProductNameIgnoreCaseAndDistrictIgnoreCase(
                        productName, district);
    }

    // Update Market Price
    public MarketPrice updateMarketPrice(
            Long id, MarketPrice updatedPrice) {

        MarketPrice existingPrice = marketPriceRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Market price not found with ID: " + id));

        existingPrice.setProductName(updatedPrice.getProductName());
        existingPrice.setMarketName(updatedPrice.getMarketName());
        existingPrice.setMarketPrice(updatedPrice.getMarketPrice());
        existingPrice.setUnit(updatedPrice.getUnit());
        existingPrice.setDistrict(updatedPrice.getDistrict());
        existingPrice.setState(updatedPrice.getState());
        existingPrice.setMarketDate(updatedPrice.getMarketDate());
        existingPrice.setSource(updatedPrice.getSource());

        return marketPriceRepository.save(existingPrice);
    }

    // Delete Market Price
    public void deleteMarketPrice(Long id) {

        MarketPrice existingPrice = marketPriceRepository
                .findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Market price not found with ID: " + id));

        marketPriceRepository.delete(existingPrice);
    }
}
