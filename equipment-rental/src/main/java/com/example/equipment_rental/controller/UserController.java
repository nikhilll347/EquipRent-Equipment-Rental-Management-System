
package com.example.equipment_rental.controller;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.equipment_rental.entity.User;
import com.example.equipment_rental.repository.UserRepository;
import com.example.equipment_rental.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserRepository userRepository;
    private final UserService userService;

    public UserController(UserRepository userRepository, UserService userService) {
        this.userRepository = userRepository;
        this.userService = userService;
    }

    // VIEW ALL USERS - ADMIN ONLY
    @GetMapping
    public List<Map<String, Object>> getAllUsers() {

        List<User> users = userRepository.findAll();
        List<Map<String, Object>> result = new ArrayList<>();

        for (User user : users) {
            Map<String, Object> userInfo = new LinkedHashMap<>();

            userInfo.put("id", user.getId());
            userInfo.put("name", user.getName());
            userInfo.put("email", user.getEmail());
            userInfo.put("role", user.getRole());
            userInfo.put("phone", user.getPhone());
            userInfo.put("createdAt", user.getCreatedAt());

            result.add(userInfo);
        }

        return result;
    }

    // ADD NEW USER - ADMIN ONLY
    @PostMapping
    public ResponseEntity<Map<String, Object>> createUser(
            @RequestBody User user) {

        User savedUser = userService.createUser(user);

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("message", "User created successfully!");
        response.put("id", savedUser.getId());
        response.put("name", savedUser.getName());
        response.put("email", savedUser.getEmail());
        response.put("role", savedUser.getRole());
        response.put("phone", savedUser.getPhone());
        response.put("createdAt", savedUser.getCreatedAt());

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    // DELETE USER - ADMIN ONLY
    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteUser(
            @PathVariable Long id,
            Authentication authentication) {

        Map<String, String> response = new LinkedHashMap<>();

        User user = userRepository.findById(id).orElse(null);

        if (user == null) {
            response.put("message", "User not found.");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }

        // Prevent admin from deleting their own account
        if (user.getEmail().equalsIgnoreCase(authentication.getName())) {
            response.put("message", "You cannot delete your own account.");
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(response);
        }

        try {
            userRepository.delete(user);

            response.put("message", "User deleted successfully.");
            return ResponseEntity.ok(response);

        } catch (DataIntegrityViolationException e) {
            response.put("message",
                    "This user has existing records and cannot be deleted.");
            return ResponseEntity.status(HttpStatus.CONFLICT).body(response);
        }
    }
}
