
package com.example.equipment_rental.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.equipment_rental.entity.Equipment;

public interface EquipmentRepository extends JpaRepository<Equipment, Long> {
}


