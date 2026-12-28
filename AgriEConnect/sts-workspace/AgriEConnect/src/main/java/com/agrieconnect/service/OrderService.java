
package com.agrieconnect.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.agrieconnect.entity.Offer;
import com.agrieconnect.entity.Order;
import com.agrieconnect.repository.OfferRepository;
import com.agrieconnect.repository.OrderRepository;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OfferRepository offerRepository;

    public OrderService(
            OrderRepository orderRepository,
            OfferRepository offerRepository) {

        this.orderRepository = orderRepository;
        this.offerRepository = offerRepository;
    }

    // Create order from an accepted offer
    @Transactional
    public Order createOrder(Long offerId) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() ->
                        new RuntimeException("Offer not found!"));

        if (!"ACCEPTED".equalsIgnoreCase(offer.getStatus())) {
            throw new RuntimeException(
                    "Only accepted offers can create orders!");
        }

        if (orderRepository.existsByOfferId(offerId)) {
            throw new RuntimeException(
                    "Order already exists for this offer!");
        }

        BigDecimal agreedPrice = offer.getOfferPrice();

        if (offer.getQuantity() == null ||
                offer.getQuantity() <= 0) {
            throw new RuntimeException("Invalid order quantity!");
        }

        BigDecimal totalAmount = agreedPrice.multiply(
                BigDecimal.valueOf(offer.getQuantity()));

        Order order = new Order();
        order.setOffer(offer);
        order.setAgreedPrice(agreedPrice);
        order.setQuantity(offer.getQuantity());
        order.setTotalAmount(totalAmount);
        order.setStatus("PENDING");

        return orderRepository.save(order);
    }

    // Get all orders
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }

    // Get buyer orders
    public List<Order> getBuyerOrders(Long buyerId) {
        return orderRepository.findByOfferBuyerId(buyerId);
    }

    // Get farmer orders
    public List<Order> getFarmerOrders(Long farmerId) {
        return orderRepository.findByOfferProductFarmerId(farmerId);
    }

    // Update order status
    public Order updateOrderStatus(Long orderId, String status) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException("Order not found!"));

        status = status == null ? "" : status.toUpperCase();

        if (!status.equals("CONFIRMED") &&
                !status.equals("COMPLETED") &&
                !status.equals("CANCELLED")) {

            throw new RuntimeException(
                    "Invalid order status!");
        }

        String currentStatus =
                order.getStatus() == null
                        ? ""
                        : order.getStatus().toUpperCase();

        if (status.equals("CONFIRMED") &&
                !currentStatus.equals("PENDING")) {
            throw new RuntimeException(
                    "Only pending orders can be confirmed!");
        }

        if (status.equals("COMPLETED") &&
                !currentStatus.equals("CONFIRMED")) {
            throw new RuntimeException(
                    "Only confirmed orders can be completed!");
        }

        if (status.equals("CANCELLED") &&
                (!currentStatus.equals("PENDING") &&
                 !currentStatus.equals("CONFIRMED"))) {
            throw new RuntimeException(
                    "This order cannot be cancelled!");
        }

        order.setStatus(status);

        return orderRepository.save(order);
    }
}
