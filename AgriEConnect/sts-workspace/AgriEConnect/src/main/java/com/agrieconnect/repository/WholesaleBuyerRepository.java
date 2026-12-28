
package com.agrieconnect.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.agrieconnect.entity.WholesaleBuyer;

public interface WholesaleBuyerRepository
        extends JpaRepository<WholesaleBuyer, Long> {

    boolean existsByEmail(String email);

    WholesaleBuyer findByEmail(String email);
}
