
package com.example.equipment_rental.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.equipment_rental.entity.EquipmentIssue;

public interface EquipmentIssueRepository extends JpaRepository<EquipmentIssue, Long> {

    List<EquipmentIssue> findByStatus(String status);

}
