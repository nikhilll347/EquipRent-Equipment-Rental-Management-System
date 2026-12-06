
package com.example.equipment_rental.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.equipment_rental.entity.EquipmentReturn;
import com.example.equipment_rental.service.EquipmentReturnService;

@RestController
@RequestMapping("/api/equipment-returns")
@CrossOrigin(origins = "*")
public class EquipmentReturnController {

    private final EquipmentReturnService returnService;

    public EquipmentReturnController(EquipmentReturnService returnService) {
        this.returnService = returnService;
    }

    @PostMapping
    public EquipmentReturn returnEquipment(
            @RequestBody EquipmentReturn equipmentReturn) {
        return returnService.returnEquipment(equipmentReturn);
    }
}
