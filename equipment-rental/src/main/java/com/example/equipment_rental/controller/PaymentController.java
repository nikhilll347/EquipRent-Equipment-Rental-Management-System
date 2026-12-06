
package com.example.equipment_rental.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.equipment_rental.entity.Payment;
import com.example.equipment_rental.service.PaymentService;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "*")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    public Payment createPayment(@RequestBody Payment payment) {
        return paymentService.createPayment(payment);
    }

    @GetMapping("/booking/{bookingId}")
    public List<Payment> getPaymentsByBooking(
            @PathVariable Long bookingId) {
        return paymentService.getPaymentsByBooking(bookingId);
    }
    // ADMIN: GET ALL PAYMENT RECORDS
@GetMapping("/all")
public List<Payment> getAllPayments() {
    return paymentService.getAllPayments();
}
}
