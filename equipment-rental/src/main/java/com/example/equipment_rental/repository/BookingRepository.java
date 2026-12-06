
package com.example.equipment_rental.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.equipment_rental.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByStatus(String status);

    // Fetch all bookings of a particular customer
    List<Booking> findByCustomerId(Long customerId);

}
