
package com.agrieconnect.controller;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.agrieconnect.entity.Order;
import com.agrieconnect.service.OrderService;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // Create order from accepted offer
    @PostMapping("/create/{offerId}")
    public ResponseEntity<?> createOrder(
            @PathVariable Long offerId) {

        try {
            Order order = orderService.createOrder(offerId);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(toResponse(order));

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    // View all orders
    @GetMapping("/all")
    public List<OrderResponse> getAllOrders() {

        return orderService.getAllOrders()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Buyer views orders
    @GetMapping("/buyer/{buyerId}")
    public List<OrderResponse> getBuyerOrders(
            @PathVariable Long buyerId) {

        return orderService.getBuyerOrders(buyerId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Farmer views received orders
    @GetMapping("/farmer/{farmerId}")
    public List<OrderResponse> getFarmerOrders(
            @PathVariable Long farmerId) {

        return orderService.getFarmerOrders(farmerId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Update order status
    @PutMapping("/status/{orderId}")
    public ResponseEntity<?> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestParam String status) {

        try {
            Order order = orderService.updateOrderStatus(
                    orderId, status.toUpperCase());

            return ResponseEntity.ok(toResponse(order));

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    private OrderResponse toResponse(Order order) {

        return new OrderResponse(
                order.getId(),
                order.getOffer().getId(),
                order.getOffer().getProduct().getProductName(),
                order.getOffer().getBuyer().getId(),
                order.getOffer().getBuyer().getFullName(),
                order.getOffer().getProduct().getFarmer().getId(),
                order.getAgreedPrice(),
                order.getQuantity(),
                order.getTotalAmount(),
                order.getStatus(),
                order.getOrderDate()
        );
    }

    public record OrderResponse(
            Long id,
            Long offerId,
            String productName,
            Long buyerId,
            String buyerName,
            Long farmerId,
            BigDecimal agreedPrice,
            Double quantity,
            BigDecimal totalAmount,
            String status,
            LocalDateTime orderDate
    ) {}
}
