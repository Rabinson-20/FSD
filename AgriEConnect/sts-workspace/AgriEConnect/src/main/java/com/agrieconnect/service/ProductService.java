
package com.agrieconnect.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.agrieconnect.entity.Product;
import com.agrieconnect.repository.ProductRepository;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    // Add a new product
    public Product addProduct(Product product) {
        return productRepository.save(product);
    }

    // Get all products
    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    // Get products by farmer
    public List<Product> getProductsByFarmer(Long farmerId) {
        return productRepository.findByFarmerId(farmerId);
    }

    // Get products by stock status
    public List<Product> getProductsByStockStatus(String stockStatus) {
        return productRepository.findByStockStatus(stockStatus);
    }

    // Get products by district
    public List<Product> getProductsByDistrict(String district) {
        return productRepository.findByDistrictIgnoreCase(district);
    }
    // Update Product Stock Status
    public Product updateStockStatus(Long productId, String status) {

        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found!"));

        if (!status.equals("Available")
                && !status.equals("Limited Stock")
                && !status.equals("Out of Stock")) {
            throw new RuntimeException("Invalid stock status!");
        }

        product.setStockStatus(status);

        return productRepository.save(product);
    }
}
