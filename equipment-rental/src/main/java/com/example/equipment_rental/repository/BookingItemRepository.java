
package com.example.equipment_rental.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.equipment_rental.entity.BookingItem;

public interface BookingItemRepository extends JpaRepository<BookingItem, Long> {

    List<BookingItem> findByBookingId(Long bookingId);

}
