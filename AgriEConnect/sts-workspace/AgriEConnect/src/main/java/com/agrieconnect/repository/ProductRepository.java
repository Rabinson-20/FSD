
package com.agrieconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrieconnect.entity.Product;

public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByFarmerId(Long farmerId);

    List<Product> findByStockStatus(String stockStatus);

    List<Product> findByDistrictIgnoreCase(String district);
}
