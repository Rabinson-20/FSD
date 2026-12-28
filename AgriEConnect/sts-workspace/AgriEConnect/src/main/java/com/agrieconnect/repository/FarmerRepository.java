
package com.agrieconnect.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.agrieconnect.entity.Farmer;

public interface FarmerRepository extends JpaRepository<Farmer, Long> {

    boolean existsByEmail(String email);

    Farmer findByEmail(String email);
}
