
package com.example.equipment_rental.controller;

import java.security.Principal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.equipment_rental.entity.Booking;
import com.example.equipment_rental.entity.User;
import com.example.equipment_rental.repository.UserRepository;
import com.example.equipment_rental.service.BookingService;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    private final BookingService bookingService;
    private final UserRepository userRepository;

    public BookingController(
            BookingService bookingService,
            UserRepository userRepository) {
        this.bookingService = bookingService;
        this.userRepository = userRepository;
    }

    @GetMapping("/pending")
    public List<Booking> getPendingBookings() {
        return bookingService.getPendingBookings();
    }

    // NEW: Get approved bookings with equipment details
    @GetMapping("/approved")
    public List<Map<String, Object>> getApprovedBookings() {
        return bookingService.getApprovedBookingsWithEquipment();
    }

    // Customer can view only their own bookings with equipment details
    @GetMapping("/my")
    public List<Map<String, Object>> getMyBookings(Principal principal) {

        User user = userRepository.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found!"));

        return bookingService.getCustomerBookingsWithEquipment(user.getId());
    }

    @PutMapping("/{id}/approve")
    public Booking approveBooking(@PathVariable Long id) {
        return bookingService.approveBooking(id);
    }
    @PutMapping("/{id}/reject")
public Booking rejectBooking(@PathVariable Long id) {
    return bookingService.rejectBooking(id);
}

    @PostMapping
    public Booking createBooking(@RequestBody Map<String, String> request) {

        return bookingService.createBooking(
                Long.valueOf(request.get("customerId")),
                Long.valueOf(request.get("equipmentId")),
                Integer.valueOf(request.get("quantity")),
                LocalDate.parse(request.get("startDate")),
                LocalDate.parse(request.get("endDate"))
        );
    }

    @GetMapping("/{id}")
    public Booking getBookingById(@PathVariable Long id) {
        return bookingService.getBookingById(id);
    }
}
