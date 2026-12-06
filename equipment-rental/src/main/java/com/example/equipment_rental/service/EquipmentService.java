
package com.example.equipment_rental.service;

import com.example.equipment_rental.entity.Equipment;
import com.example.equipment_rental.repository.EquipmentRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;

    public EquipmentService(EquipmentRepository equipmentRepository) {
        this.equipmentRepository = equipmentRepository;
    }

    // Get all equipment
    public List<Equipment> getAllEquipment() {
        return equipmentRepository.findAll();
    }

    // Get equipment by ID
    public Equipment getEquipmentById(Long id) {
        return equipmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Equipment not found!"));
    }

    // Add new equipment
    public Equipment addEquipment(Equipment equipment) {

        if (equipment.getTotalQuantity() == null ||
            equipment.getAvailableQuantity() == null ||
            equipment.getTotalQuantity() < 0 ||
            equipment.getAvailableQuantity() < 0 ||
            equipment.getAvailableQuantity() > equipment.getTotalQuantity()) {
            throw new RuntimeException("Invalid equipment quantity!");
        }

        return equipmentRepository.save(equipment);
    }

    // Update equipment
    public Equipment updateEquipment(Long id, Equipment updatedEquipment) {

        Equipment existing = getEquipmentById(id);

        existing.setName(updatedEquipment.getName());
        existing.setDescription(updatedEquipment.getDescription());
        existing.setCategoryId(updatedEquipment.getCategoryId());
        existing.setDailyRate(updatedEquipment.getDailyRate());
        existing.setDepositAmount(updatedEquipment.getDepositAmount());
        existing.setTotalQuantity(updatedEquipment.getTotalQuantity());
        existing.setAvailableQuantity(updatedEquipment.getAvailableQuantity());

        return equipmentRepository.save(existing);
    }

    // Delete equipment
    public void deleteEquipment(Long id) {
        Equipment equipment = getEquipmentById(id);
        equipmentRepository.delete(equipment);
    }
}

