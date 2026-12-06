
package com.example.equipment_rental.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.equipment_rental.entity.EquipmentIssue;
import com.example.equipment_rental.service.EquipmentIssueService;

@RestController
@RequestMapping("/api/equipment-issues")
@CrossOrigin(origins = "*")
public class EquipmentIssueController {

    private final EquipmentIssueService issueService;

    public EquipmentIssueController(EquipmentIssueService issueService) {
        this.issueService = issueService;
    }

    @PostMapping
    public EquipmentIssue issueEquipment(@RequestBody EquipmentIssue issue) {
        return issueService.issueEquipment(issue);
    }

    @GetMapping("/issued")
    public List<EquipmentIssue> getIssuedEquipment() {
        return issueService.getIssuedEquipment();
    }
}
