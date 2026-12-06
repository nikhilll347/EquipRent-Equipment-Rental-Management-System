
package com.example.equipment_rental.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.equipment_rental.entity.Booking;
import com.example.equipment_rental.entity.Equipment;
import com.example.equipment_rental.entity.EquipmentIssue;
import com.example.equipment_rental.repository.BookingRepository;
import com.example.equipment_rental.repository.EquipmentIssueRepository;
import com.example.equipment_rental.repository.EquipmentRepository;

@Service
public class EquipmentIssueService {

    private final EquipmentIssueRepository issueRepository;
    private final BookingRepository bookingRepository;
    private final EquipmentRepository equipmentRepository;

    public EquipmentIssueService(
            EquipmentIssueRepository issueRepository,
            BookingRepository bookingRepository,
            EquipmentRepository equipmentRepository) {
        this.issueRepository = issueRepository;
        this.bookingRepository = bookingRepository;
        this.equipmentRepository = equipmentRepository;
    }

    @Transactional
    public EquipmentIssue issueEquipment(EquipmentIssue issue) {

        Booking booking = bookingRepository.findById(issue.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found!"));

        if (!"APPROVED".equals(booking.getStatus())) {
            throw new RuntimeException("Booking is not approved!");
        }

        Equipment equipment = equipmentRepository.findById(issue.getEquipmentId())
                .orElseThrow(() -> new RuntimeException("Equipment not found!"));

        if (issue.getQuantity() == null || issue.getQuantity() <= 0) {
            throw new RuntimeException("Invalid issue quantity!");
        }

        issue.setIssueDate(LocalDateTime.now());
        issue.setStatus("ISSUED");

        EquipmentIssue savedIssue = issueRepository.save(issue);

        booking.setStatus("ISSUED");
        bookingRepository.save(booking);

        return savedIssue;
    }

    public List<EquipmentIssue> getIssuedEquipment() {
        return issueRepository.findByStatus("ISSUED");
    }
}
