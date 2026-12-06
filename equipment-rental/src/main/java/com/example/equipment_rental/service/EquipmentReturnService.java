
package com.example.equipment_rental.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.equipment_rental.entity.Booking;
import com.example.equipment_rental.entity.Equipment;
import com.example.equipment_rental.entity.EquipmentIssue;
import com.example.equipment_rental.entity.EquipmentReturn;
import com.example.equipment_rental.repository.BookingRepository;
import com.example.equipment_rental.repository.EquipmentIssueRepository;
import com.example.equipment_rental.repository.EquipmentRepository;
import com.example.equipment_rental.repository.EquipmentReturnRepository;

@Service
public class EquipmentReturnService {

    private final EquipmentReturnRepository returnRepository;
    private final EquipmentIssueRepository issueRepository;
    private final EquipmentRepository equipmentRepository;
    private final BookingRepository bookingRepository;

    public EquipmentReturnService(
            EquipmentReturnRepository returnRepository,
            EquipmentIssueRepository issueRepository,
            EquipmentRepository equipmentRepository,
            BookingRepository bookingRepository) {

        this.returnRepository = returnRepository;
        this.issueRepository = issueRepository;
        this.equipmentRepository = equipmentRepository;
        this.bookingRepository = bookingRepository;
    }

    @Transactional
    public EquipmentReturn returnEquipment(EquipmentReturn equipmentReturn) {

        EquipmentIssue issue = issueRepository.findById(equipmentReturn.getIssueId())
                .orElseThrow(() -> new RuntimeException("Issue record not found!"));

        if (!"ISSUED".equals(issue.getStatus())) {
            throw new RuntimeException("Equipment is already returned!");
        }

        if (equipmentReturn.getQuantity() == null ||
                !equipmentReturn.getQuantity().equals(issue.getQuantity())) {
            throw new RuntimeException("Return quantity must match issued quantity!");
        }

        if (!issue.getBookingId().equals(equipmentReturn.getBookingId())
                || !issue.getEquipmentId().equals(equipmentReturn.getEquipmentId())) {
            throw new RuntimeException("Return details do not match issue record!");
        }

        Equipment equipment = equipmentRepository.findById(issue.getEquipmentId())
                .orElseThrow(() -> new RuntimeException("Equipment not found!"));

        Booking booking = bookingRepository.findById(issue.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found!"));

        equipmentReturn.setReturnDate(LocalDateTime.now());
        equipmentReturn.setStatus("RETURNED");

        if (equipmentReturn.getDamageCharges() == null) {
            equipmentReturn.setDamageCharges(BigDecimal.ZERO);
        }

        EquipmentReturn savedReturn = returnRepository.save(equipmentReturn);

        equipment.setAvailableQuantity(
                equipment.getAvailableQuantity() + issue.getQuantity());

        equipmentRepository.save(equipment);

        issue.setStatus("RETURNED");
        issueRepository.save(issue);

        booking.setStatus("RETURNED");
        bookingRepository.save(booking);

        return savedReturn;
    }
}

