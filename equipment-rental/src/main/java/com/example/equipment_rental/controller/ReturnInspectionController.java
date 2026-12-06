
package com.example.equipment_rental.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.equipment_rental.entity.ReturnInspection;
import com.example.equipment_rental.service.ReturnInspectionService;

@RestController
@RequestMapping("/api/return-inspections")
@CrossOrigin(origins = "*")
public class ReturnInspectionController {

    private final ReturnInspectionService inspectionService;

    public ReturnInspectionController(ReturnInspectionService inspectionService) {
        this.inspectionService = inspectionService;
    }

    @PostMapping
    public ReturnInspection inspectReturn(
            @RequestBody ReturnInspection inspection) {
        return inspectionService.inspectReturn(inspection);
    }

    @GetMapping("/booking/{bookingId}")
    public List<ReturnInspection> getInspectionsByBooking(
            @PathVariable Long bookingId) {
        return inspectionService.getInspectionsByBooking(bookingId);
    }
}
