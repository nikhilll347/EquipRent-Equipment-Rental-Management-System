
package com.example.equipment_rental.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.equipment_rental.entity.Booking;
import com.example.equipment_rental.entity.BookingItem;
import com.example.equipment_rental.entity.Equipment;
import com.example.equipment_rental.repository.BookingItemRepository;
import com.example.equipment_rental.repository.BookingRepository;
import com.example.equipment_rental.repository.EquipmentRepository;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final BookingItemRepository bookingItemRepository;
    private final EquipmentRepository equipmentRepository;

    public BookingService(
            BookingRepository bookingRepository,
            BookingItemRepository bookingItemRepository,
            EquipmentRepository equipmentRepository) {
        this.bookingRepository = bookingRepository;
        this.bookingItemRepository = bookingItemRepository;
        this.equipmentRepository = equipmentRepository;
    }

    @Transactional
    public Booking createBooking(
            Long customerId,
            Long equipmentId,
            Integer quantity,
            LocalDate startDate,
            LocalDate endDate) {

        if (customerId == null || equipmentId == null || quantity == null
                || quantity <= 0 || startDate == null || endDate == null
                || !endDate.isAfter(startDate)) {
            throw new RuntimeException("Invalid booking details!");
        }

        Equipment equipment = equipmentRepository.findById(equipmentId)
                .orElseThrow(() -> new RuntimeException("Equipment not found!"));

        if (equipment.getAvailableQuantity() < quantity) {
            throw new RuntimeException("Not enough equipment available!");
        }

        long days = ChronoUnit.DAYS.between(startDate, endDate);

        BigDecimal totalAmount = equipment.getDailyRate()
                .multiply(BigDecimal.valueOf(quantity))
                .multiply(BigDecimal.valueOf(days));

        BigDecimal depositAmount = equipment.getDepositAmount()
                .multiply(BigDecimal.valueOf(quantity));

        Booking booking = new Booking();
        booking.setCustomerId(customerId);
        booking.setStartDate(startDate);
        booking.setEndDate(endDate);
        booking.setTotalAmount(totalAmount);
        booking.setDepositAmount(depositAmount);
        booking.setStatus("PENDING");
        booking.setCreatedAt(LocalDateTime.now());

        Booking savedBooking = bookingRepository.save(booking);

        BookingItem item = new BookingItem();
        item.setBookingId(savedBooking.getId());
        item.setEquipmentId(equipmentId);
        item.setQuantity(quantity);
        item.setDailyRate(equipment.getDailyRate());

        bookingItemRepository.save(item);

        equipment.setAvailableQuantity(
                equipment.getAvailableQuantity() - quantity);
        equipmentRepository.save(equipment);

        return savedBooking;
    }

    public List<Booking> getPendingBookings() {
        return bookingRepository.findByStatus("PENDING");
    }

    // NEW: Get approved bookings with equipment details
    public List<Map<String, Object>> getApprovedBookingsWithEquipment() {

        List<Booking> bookings = bookingRepository.findByStatus("APPROVED");

        List<Map<String, Object>> result = new ArrayList<>();

        for (Booking booking : bookings) {

            List<BookingItem> items =
                    bookingItemRepository.findByBookingId(booking.getId());

            List<Map<String, Object>> equipmentDetails = new ArrayList<>();

            for (BookingItem item : items) {

                Equipment equipment = equipmentRepository
                        .findById(item.getEquipmentId())
                        .orElse(null);

                Map<String, Object> equipmentInfo = new LinkedHashMap<>();

                equipmentInfo.put("equipmentId", item.getEquipmentId());
                equipmentInfo.put(
                        "equipmentName",
                        equipment != null ? equipment.getName() : "Equipment unavailable");
                equipmentInfo.put("quantity", item.getQuantity());

                equipmentDetails.add(equipmentInfo);
            }

            Map<String, Object> bookingInfo = new LinkedHashMap<>();

            bookingInfo.put("id", booking.getId());
            bookingInfo.put("customerId", booking.getCustomerId());
            bookingInfo.put("startDate", booking.getStartDate());
            bookingInfo.put("endDate", booking.getEndDate());
            bookingInfo.put("status", booking.getStatus());
            bookingInfo.put("equipmentItems", equipmentDetails);

            result.add(bookingInfo);
        }

        return result;
    }

    public List<Booking> getCustomerBookings(Long customerId) {
        return bookingRepository.findByCustomerId(customerId);
    }

    // Customer booking details with equipment names
    public List<Map<String, Object>> getCustomerBookingsWithEquipment(
            Long customerId) {

        List<Booking> bookings = bookingRepository.findByCustomerId(customerId);

        List<Map<String, Object>> result = new ArrayList<>();

        for (Booking booking : bookings) {

            List<BookingItem> items =
                    bookingItemRepository.findByBookingId(booking.getId());

            List<Map<String, Object>> equipmentDetails = new ArrayList<>();

            for (BookingItem item : items) {

                Equipment equipment = equipmentRepository
                        .findById(item.getEquipmentId())
                        .orElse(null);

                Map<String, Object> equipmentInfo = new LinkedHashMap<>();

                equipmentInfo.put("equipmentId", item.getEquipmentId());

                equipmentInfo.put(
                        "equipmentName",
                        equipment != null ? equipment.getName() : "Equipment unavailable");

                equipmentInfo.put("quantity", item.getQuantity());
                equipmentInfo.put("dailyRate", item.getDailyRate());

                equipmentDetails.add(equipmentInfo);
            }

            Map<String, Object> bookingInfo = new LinkedHashMap<>();

            bookingInfo.put("id", booking.getId());
            bookingInfo.put("customerId", booking.getCustomerId());
            bookingInfo.put("startDate", booking.getStartDate());
            bookingInfo.put("endDate", booking.getEndDate());
            bookingInfo.put("totalAmount", booking.getTotalAmount());
            bookingInfo.put("depositAmount", booking.getDepositAmount());
            bookingInfo.put("status", booking.getStatus());
            bookingInfo.put("createdAt", booking.getCreatedAt());
            bookingInfo.put("equipmentItems", equipmentDetails);

            result.add(bookingInfo);
        }

        return result;
    }

    public Booking getBookingById(Long id) {
        return bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found!"));
    }

    public Booking approveBooking(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found!"));

        if (!"PENDING".equals(booking.getStatus())) {
            throw new RuntimeException("Booking is not pending!");
        }

        booking.setStatus("APPROVED");

        return bookingRepository.save(booking);
    }
    @Transactional
public Booking rejectBooking(Long id) {

    Booking booking = bookingRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Booking not found!"));

    if (!"PENDING".equals(booking.getStatus())) {
        throw new RuntimeException("Booking is not pending!");
    }

    List<BookingItem> items =
            bookingItemRepository.findByBookingId(booking.getId());

    for (BookingItem item : items) {

        Equipment equipment = equipmentRepository.findById(item.getEquipmentId())
                .orElseThrow(() -> new RuntimeException("Equipment not found!"));

        equipment.setAvailableQuantity(
                equipment.getAvailableQuantity() + item.getQuantity()
        );

        equipmentRepository.save(equipment);
    }

    booking.setStatus("REJECTED");

    return bookingRepository.save(booking);
}
}
