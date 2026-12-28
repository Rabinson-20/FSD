
package com.agrieconnect.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.agrieconnect.entity.Offer;
import com.agrieconnect.entity.Product;
import com.agrieconnect.entity.WholesaleBuyer;
import com.agrieconnect.repository.ProductRepository;
import com.agrieconnect.repository.WholesaleBuyerRepository;
import com.agrieconnect.service.OfferService;

@RestController
@RequestMapping("/api/offers")
public class OfferController {

    private final OfferService offerService;
    private final ProductRepository productRepository;
    private final WholesaleBuyerRepository buyerRepository;

    public OfferController(
            OfferService offerService,
            ProductRepository productRepository,
            WholesaleBuyerRepository buyerRepository) {

        this.offerService = offerService;
        this.productRepository = productRepository;
        this.buyerRepository = buyerRepository;
    }

    // Buyer sends an offer
    @PostMapping("/create")
    public ResponseEntity<?> createOffer(
            @RequestBody OfferRequest request) {

        if (request == null) {
            return ResponseEntity.badRequest()
                    .body("Offer details are required.");
        }

        Product product = productRepository.findById(request.productId())
                .orElse(null);

        if (product == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Product not found!");
        }

        WholesaleBuyer buyer = buyerRepository.findById(request.buyerId())
                .orElse(null);

        if (buyer == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Buyer not found!");
        }

        if (request.offerPrice() == null
                || request.offerPrice().compareTo(BigDecimal.ZERO) <= 0
                || request.quantity() == null
                || request.quantity().isNaN()
                || request.quantity().isInfinite()
                || request.quantity() <= 0) {

            return ResponseEntity.badRequest()
                    .body("Valid offer price and quantity are required.");
        }

        if (product.getQuantity() != null
                && request.quantity() > product.getQuantity()) {
            return ResponseEntity.badRequest()
                    .body("Requested quantity exceeds available stock.");
        }

        Offer offer = new Offer();
        offer.setProduct(product);
        offer.setBuyer(buyer);
        offer.setOfferPrice(request.offerPrice());
        offer.setQuantity(request.quantity());
        offer.setMessage(request.message());

        try {
            Offer savedOffer = offerService.createOffer(offer);

            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(toResponse(savedOffer));
        } catch (RuntimeException exception) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Unable to save the offer. Please try again.");
        }
    }

    // View all offers
    @GetMapping("/all")
    public List<OfferResponse> getAllOffers() {
        return offerService.getAllOffers()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Buyer views sent offers
    @GetMapping("/buyer/{buyerId}")
    public List<OfferResponse> getOffersByBuyer(
            @PathVariable Long buyerId) {

        return offerService.getOffersByBuyer(buyerId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Farmer views received offers
    @GetMapping("/farmer/{farmerId}")
    public List<OfferResponse> getOffersByFarmer(
            @PathVariable Long farmerId) {

        return offerService.getOffersByFarmer(farmerId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Farmer accepts or rejects an offer
    @PutMapping("/status/{offerId}")
    public ResponseEntity<?> updateOfferStatus(
            @PathVariable Long offerId,
            @RequestParam String status) {

        try {
            Offer updatedOffer =
                    offerService.updateOfferStatus(
                            offerId, status.toUpperCase());

            return ResponseEntity.ok(toResponse(updatedOffer));

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }
    

    // Buyer responds to farmer's counter-offer
    @PutMapping("/respond-counter/{offerId}")
    public ResponseEntity<?> respondToCounterOffer(
            @PathVariable Long offerId,
            @RequestParam String status) {

        try {
            Offer updatedOffer =
                    offerService.respondToCounterOffer(
                            offerId, status.toUpperCase());

            return ResponseEntity.ok(toResponse(updatedOffer));

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    // Farmer makes a counter-offer
    @PutMapping("/counter/{offerId}")
    public ResponseEntity<?> makeCounterOffer(
            @PathVariable Long offerId,
            @RequestParam BigDecimal counterPrice) {

        try {
            Offer updatedOffer =
                    offerService.makeCounterOffer(
                            offerId, counterPrice);

            return ResponseEntity.ok(toResponse(updatedOffer));

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(e.getMessage());
        }
    }

    private OfferResponse toResponse(Offer offer) {

        return new OfferResponse(
                offer.getId(),
                offer.getProduct().getId(),
                offer.getProduct().getProductName(),
                offer.getBuyer().getId(),
                offer.getBuyer().getFullName(),
                offer.getOfferPrice(),
                offer.getQuantity(),
                offer.getCounterPrice(),
                offer.getMessage(),
                offer.getStatus(),
                offer.getCreatedAt()
        );
    }

    public record OfferRequest(
            Long productId,
            Long buyerId,
            BigDecimal offerPrice,
            Double quantity,
            String message
    ) {}

    public record OfferResponse(
            Long id,
            Long productId,
            String productName,
            Long buyerId,
            String buyerName,
            BigDecimal offerPrice,
            Double quantity,
            BigDecimal counterPrice,
            String message,
            String status,
            java.time.LocalDateTime createdAt
    ) {}
}
