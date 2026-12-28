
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
public class OfferService {

    private final OfferRepository offerRepository;
    private final OrderRepository orderRepository;

    public OfferService(
            OfferRepository offerRepository,
            OrderRepository orderRepository) {
        this.offerRepository = offerRepository;
        this.orderRepository = orderRepository;
    }

    public Offer createOffer(Offer offer) {
        offer.setStatus("PENDING");
        return offerRepository.save(offer);
    }

    public List<Offer> getAllOffers() {
        List<Offer> offers = offerRepository.findAll();
        createOrdersForAcceptedOffers(offers);
        return offers;
    }

    public List<Offer> getOffersByBuyer(Long buyerId) {
        List<Offer> offers = offerRepository.findByBuyerId(buyerId);
        createOrdersForAcceptedOffers(offers);
        return offers;
    }

    public List<Offer> getOffersByFarmer(Long farmerId) {
        List<Offer> offers = offerRepository.findByProductFarmerId(farmerId);
        createOrdersForAcceptedOffers(offers);
        return offers;
    }

    // Farmer accepts or rejects the buyer's original offer
    @Transactional
    public Offer updateOfferStatus(Long offerId, String status) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offer not found!"));

        if (!"PENDING".equalsIgnoreCase(offer.getStatus())) {
            throw new RuntimeException(
                    "This offer is no longer waiting for a farmer response!");
        }

        if (!status.equals("ACCEPTED") && !status.equals("REJECTED")) {
            throw new RuntimeException("Invalid offer status!");
        }

        offer.setStatus(status);
        Offer savedOffer = offerRepository.save(offer);

        if ("ACCEPTED".equals(status)) {
            createOrderIfMissing(savedOffer);
        }

        return savedOffer;
    }

    // Farmer sends a counter-offer
    public Offer makeCounterOffer(Long offerId, BigDecimal counterPrice) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offer not found!"));

        if (!"PENDING".equalsIgnoreCase(offer.getStatus())) {
            throw new RuntimeException(
                    "This offer is no longer available for counter-offer!");
        }

        if (counterPrice == null ||
                counterPrice.compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Counter price must be positive!");
        }

        offer.setCounterPrice(counterPrice);
        offer.setStatus("COUNTERED");

        return offerRepository.save(offer);
    }

    // Buyer accepts or rejects the farmer's counter-offer
    @Transactional
    public Offer respondToCounterOffer(Long offerId, String status) {

        Offer offer = offerRepository.findById(offerId)
                .orElseThrow(() -> new RuntimeException("Offer not found!"));

        if (!"COUNTERED".equalsIgnoreCase(offer.getStatus())) {
            throw new RuntimeException(
                    "There is no pending counter-offer for this offer!");
        }

        if (!status.equals("ACCEPTED") && !status.equals("REJECTED")) {
            throw new RuntimeException("Invalid response!");
        }

        if ("ACCEPTED".equals(status)) {
            offer.setOfferPrice(offer.getCounterPrice());
        }

        offer.setStatus(status);

        Offer savedOffer = offerRepository.save(offer);

        if ("ACCEPTED".equals(status)) {
            createOrderIfMissing(savedOffer);
        }

        return savedOffer;
    }

    private void createOrderIfMissing(Offer offer) {
        if (orderRepository.existsByOfferId(offer.getId())) {
            return;
        }

        if (offer.getQuantity() == null || offer.getQuantity() <= 0) {
            throw new RuntimeException("Invalid order quantity!");
        }

        if (offer.getOfferPrice() == null ||
                offer.getOfferPrice().compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Invalid agreed order price!");
        }

        Order order = new Order();
        order.setOffer(offer);
        order.setAgreedPrice(offer.getOfferPrice());
        order.setQuantity(offer.getQuantity());
        order.setTotalAmount(
                offer.getOfferPrice().multiply(
                        BigDecimal.valueOf(offer.getQuantity())));
        order.setStatus("PENDING");

        orderRepository.save(order);
    }

    private void createOrdersForAcceptedOffers(List<Offer> offers) {
        offers.stream()
                .filter(offer -> "ACCEPTED".equalsIgnoreCase(offer.getStatus()))
                .forEach(this::createOrderIfMissing);
    }
}
