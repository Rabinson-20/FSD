
package com.agrieconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrieconnect.entity.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByOfferBuyerId(Long buyerId);

    List<Order> findByOfferProductFarmerId(Long farmerId);

    boolean existsByOfferId(Long offerId);
}
