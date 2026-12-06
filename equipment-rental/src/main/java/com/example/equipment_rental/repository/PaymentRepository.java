
package com.example.equipment_rental.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.equipment_rental.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    List<Payment> findByBookingId(Long bookingId);

}
