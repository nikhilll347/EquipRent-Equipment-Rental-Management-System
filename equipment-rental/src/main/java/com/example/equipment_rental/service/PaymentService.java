
package com.example.equipment_rental.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.equipment_rental.entity.Booking;
import com.example.equipment_rental.entity.Payment;
import com.example.equipment_rental.repository.BookingRepository;
import com.example.equipment_rental.repository.PaymentRepository;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingRepository bookingRepository;

    public PaymentService(PaymentRepository paymentRepository,
                          BookingRepository bookingRepository) {
        this.paymentRepository = paymentRepository;
        this.bookingRepository = bookingRepository;
    }

    @Transactional
    public Payment createPayment(Payment payment) {

        Booking booking = bookingRepository.findById(payment.getBookingId())
                .orElseThrow(() -> new RuntimeException("Booking not found!"));

        if (payment.getAmount() == null ||
                payment.getAmount().compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Invalid payment amount!");
        }

        if (payment.getPaymentType() == null ||
                payment.getPaymentType().isBlank()) {
            throw new RuntimeException("Payment type is required!");
        }

        payment.setPaymentStatus("SUCCESS");
        payment.setPaymentDate(LocalDateTime.now());

        return paymentRepository.save(payment);
    }

    public List<Payment> getPaymentsByBooking(Long bookingId) {

        if (!bookingRepository.existsById(bookingId)) {
            throw new RuntimeException("Booking not found!");
        }

        return paymentRepository.findByBookingId(bookingId);
    }
    // ADMIN: GET ALL PAYMENT RECORDS
public List<Payment> getAllPayments() {
    return paymentRepository.findAll();
}
}
