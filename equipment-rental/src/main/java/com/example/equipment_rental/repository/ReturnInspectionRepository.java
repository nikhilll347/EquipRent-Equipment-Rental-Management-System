
package com.example.equipment_rental.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.equipment_rental.entity.ReturnInspection;

public interface ReturnInspectionRepository
        extends JpaRepository<ReturnInspection, Long> {

    List<ReturnInspection> findByBookingId(Long bookingId);

    boolean existsByBookingId(Long bookingId);

}
