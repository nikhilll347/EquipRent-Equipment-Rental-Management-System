
package com.example.equipment_rental.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.equipment_rental.entity.Booking;
import com.example.equipment_rental.entity.Payment;
import com.example.equipment_rental.entity.ReturnInspection;
import com.example.equipment_rental.repository.BookingRepository;
import com.example.equipment_rental.repository.EquipmentReturnRepository;
import com.example.equipment_rental.repository.PaymentRepository;
import com.example.equipment_rental.repository.ReturnInspectionRepository;

@Service
public class ReturnInspectionService {

    private final ReturnInspectionRepository inspectionRepository;
    private final BookingRepository bookingRepository;
    private final PaymentRepository paymentRepository;
    private final EquipmentReturnRepository returnRepository;

    public ReturnInspectionService(
            ReturnInspectionRepository inspectionRepository,
            BookingRepository bookingRepository,
            PaymentRepository paymentRepository,
            EquipmentReturnRepository returnRepository) {

        this.inspectionRepository = inspectionRepository;
        this.bookingRepository = bookingRepository;
        this.paymentRepository = paymentRepository;
        this.returnRepository = returnRepository;
    }

    @Transactional
    public ReturnInspection inspectReturn(ReturnInspection inspection) {

        Booking booking = bookingRepository.findById(inspection.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found!"));

        if (returnRepository.findByBookingId(booking.getId()).isEmpty()) {
            throw new RuntimeException("Equipment has not been returned!");
        }

        if (inspectionRepository.existsByBookingId(booking.getId())) {
            throw new RuntimeException("Booking inspection already completed!");
        }

        BigDecimal damage = inspection.getDamageCharge() == null
                ? BigDecimal.ZERO : inspection.getDamageCharge();

        BigDecimal missing = inspection.getMissingItemCharge() == null
                ? BigDecimal.ZERO : inspection.getMissingItemCharge();

        if (damage.compareTo(BigDecimal.ZERO) < 0 ||
                missing.compareTo(BigDecimal.ZERO) < 0) {
            throw new RuntimeException("Charges cannot be negative!");
        }

        List<Payment> payments =
                paymentRepository.findByBookingId(booking.getId());

        BigDecimal depositPaid = payments.stream()
                .filter(p -> "DEPOSIT".equalsIgnoreCase(p.getPaymentType()))
                .filter(p -> "SUCCESS".equalsIgnoreCase(p.getPaymentStatus()))
                .map(Payment::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalCharges = damage.add(missing);

        if (totalCharges.compareTo(depositPaid) > 0) {
            throw new RuntimeException("Charges cannot exceed deposit paid!");
        }

        BigDecimal refund = depositPaid.subtract(totalCharges);

        inspection.setDamageCharge(damage);
        inspection.setMissingItemCharge(missing);
        inspection.setFinalRefund(refund);
        inspection.setInspectedAt(LocalDateTime.now());

        ReturnInspection savedInspection =
                inspectionRepository.save(inspection);

        booking.setStatus("COMPLETED");
        bookingRepository.save(booking);

        return savedInspection;
    }

    public List<ReturnInspection> getInspectionsByBooking(Long bookingId) {

        if (!bookingRepository.existsById(bookingId)) {
            throw new RuntimeException("Booking not found!");
        }

        return inspectionRepository.findByBookingId(bookingId);
    }
}

