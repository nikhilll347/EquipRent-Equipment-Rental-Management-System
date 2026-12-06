
package com.example.equipment_rental.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.equipment_rental.entity.EquipmentReturn;

public interface EquipmentReturnRepository
        extends JpaRepository<EquipmentReturn, Long> {

    List<EquipmentReturn> findByBookingId(Long bookingId);

}
