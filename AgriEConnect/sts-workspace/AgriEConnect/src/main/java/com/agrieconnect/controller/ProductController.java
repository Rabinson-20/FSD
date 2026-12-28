
package com.agrieconnect.controller;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.agrieconnect.entity.Farmer;
import com.agrieconnect.entity.Product;
import com.agrieconnect.repository.FarmerRepository;
import com.agrieconnect.service.ProductService;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;
    private final FarmerRepository farmerRepository;

    public ProductController(
            ProductService productService,
            FarmerRepository farmerRepository) {

        this.productService = productService;
        this.farmerRepository = farmerRepository;
    }

    // Add Product
    @PostMapping("/add/{farmerId}")
    public ResponseEntity<?> addProduct(
            @PathVariable Long farmerId,
            @RequestBody ProductRequest request) {

        Farmer farmer = farmerRepository.findById(farmerId)
                .orElse(null);

        if (farmer == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Farmer not found!");
        }

        if (request.productName() == null || request.productName().isBlank()
                || request.quantity() == null || request.quantity() <= 0
                || request.expectedPrice() == null
                || request.expectedPrice().compareTo(BigDecimal.ZERO) <= 0) {
            return ResponseEntity.badRequest()
                    .body("Product name, positive quantity and positive expected price are required.");
        }

        Product product = new Product();

        product.setProductName(request.productName());
        product.setCategory(request.category());
        product.setQuantity(request.quantity());
        product.setUnit(request.unit());
        product.setExpectedPrice(request.expectedPrice());
        product.setHarvestDate(request.harvestDate());
        product.setDistrict(farmer.getDistrict());
        product.setState(farmer.getState());
        product.setStockStatus("Available");
        product.setFarmer(farmer);

        Product savedProduct = productService.addProduct(product);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ProductResponse(
                        savedProduct.getId(),
                        savedProduct.getProductName(),
                        savedProduct.getCategory(),
                        savedProduct.getQuantity(),
                        savedProduct.getUnit(),
                        savedProduct.getExpectedPrice(),
                        savedProduct.getHarvestDate(),
                        savedProduct.getDistrict(),
                        savedProduct.getState(),
                        savedProduct.getStockStatus(),
                        farmer.getId(),
                        farmer.getFullName()
                ));
    }

    // View All Products
    @GetMapping("/all")
    public List<ProductResponse> getAllProducts() {
        return productService.getAllProducts()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // View Products by Farmer
    @GetMapping("/farmer/{farmerId}")
    public List<ProductResponse> getProductsByFarmer(
            @PathVariable Long farmerId) {

        return productService.getProductsByFarmer(farmerId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // View Products by District
    @GetMapping("/district/{district}")
    public List<ProductResponse> getProductsByDistrict(
            @PathVariable String district) {

        return productService.getProductsByDistrict(district)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    private ProductResponse toResponse(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getProductName(),
                product.getCategory(),
                product.getQuantity(),
                product.getUnit(),
                product.getExpectedPrice(),
                product.getHarvestDate(),
                product.getDistrict(),
                product.getState(),
                product.getStockStatus(),
                product.getFarmer().getId(),
                product.getFarmer().getFullName()
        );
    }

    public record ProductRequest(
            String productName,
            String category,
            Double quantity,
            String unit,
            BigDecimal expectedPrice,
            LocalDate harvestDate
    ) {}

    public record ProductResponse(
            Long id,
            String productName,
            String category,
            Double quantity,
            String unit,
            BigDecimal expectedPrice,
            LocalDate harvestDate,
            String district,
            String state,
            String stockStatus,
            Long farmerId,
            String farmerName
    ) {}
    // Update Product Stock Status
    @PutMapping("/update-stock/{productId}")
    public ResponseEntity<?> updateStockStatus(
            @PathVariable Long productId,
            @RequestParam String status) {

        try {
            Product updatedProduct =
                    productService.updateStockStatus(productId, status);

            return ResponseEntity.ok(updatedProduct);

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }
}
