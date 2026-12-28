
package com.agrieconnect.controller;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.agrieconnect.entity.MarketPrice;
import com.agrieconnect.service.MarketPriceService;

@RestController
@RequestMapping("/api/market-prices")
public class MarketPriceController {

    private final MarketPriceService marketPriceService;

    public MarketPriceController(
            MarketPriceService marketPriceService) {
        this.marketPriceService = marketPriceService;
    }

    // Add Market Price
    @PostMapping("/add")
    public ResponseEntity<?> addMarketPrice(
            @RequestBody MarketPriceRequest request) {

        if (request.productName() == null
                || request.productName().isBlank()
                || request.marketPrice() == null
                || request.marketPrice().compareTo(BigDecimal.ZERO) <= 0) {
            return ResponseEntity.badRequest()
                    .body("Product name and positive market price are required.");
        }

        MarketPrice marketPrice = convertToEntity(request);

        MarketPrice savedPrice =
                marketPriceService.addMarketPrice(marketPrice);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(savedPrice);
    }

    // View All Market Prices
    @GetMapping("/all")
    public List<MarketPrice> getAllMarketPrices() {
        return marketPriceService.getAllMarketPrices();
    }

    // Search by Product
    @GetMapping("/product/{productName}")
    public List<MarketPrice> getPricesByProduct(
            @PathVariable String productName) {
        return marketPriceService.getPricesByProduct(productName);
    }

    // Search by District
    @GetMapping("/district/{district}")
    public List<MarketPrice> getPricesByDistrict(
            @PathVariable String district) {
        return marketPriceService.getPricesByDistrict(district);
    }

    // Compare Product Prices by District
    @GetMapping("/compare")
    public List<MarketPrice> comparePrices(
            @RequestParam String productName,
            @RequestParam String district) {
        return marketPriceService.comparePrices(
                productName, district);
    }

    // Update Market Price
    @PutMapping("/{id}")
    public ResponseEntity<?> updateMarketPrice(
            @PathVariable Long id,
            @RequestBody MarketPriceRequest request) {

        if (request.productName() == null
                || request.productName().isBlank()
                || request.marketPrice() == null
                || request.marketPrice().compareTo(BigDecimal.ZERO) <= 0) {
            return ResponseEntity.badRequest()
                    .body("Product name and positive market price are required.");
        }

        MarketPrice updatedPrice = convertToEntity(request);

        try {
            MarketPrice savedPrice =
                    marketPriceService.updateMarketPrice(id, updatedPrice);

            return ResponseEntity.ok(savedPrice);

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }

    // Delete Market Price
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMarketPrice(
            @PathVariable Long id) {

        try {
            marketPriceService.deleteMarketPrice(id);

            return ResponseEntity.ok("Market price deleted successfully.");

        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(e.getMessage());
        }
    }

    // Convert Request to Entity
    private MarketPrice convertToEntity(MarketPriceRequest request) {

        MarketPrice marketPrice = new MarketPrice();

        marketPrice.setProductName(request.productName());
        marketPrice.setMarketName(request.marketName());
        marketPrice.setMarketPrice(request.marketPrice());
        marketPrice.setUnit(request.unit());
        marketPrice.setDistrict(request.district());
        marketPrice.setState(request.state());

        marketPrice.setMarketDate(
                request.marketDate() != null
                        ? request.marketDate()
                        : LocalDate.now());

        marketPrice.setSource(request.source());

        return marketPrice;
    }

    public record MarketPriceRequest(
            String productName,
            String marketName,
            BigDecimal marketPrice,
            String unit,
            String district,
            String state,
            LocalDate marketDate,
            String source
    ) {}
}
