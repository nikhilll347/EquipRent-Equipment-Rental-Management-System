
package com.example.equipment_rental.service;

import java.time.LocalDateTime;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.equipment_rental.entity.Role;
import com.example.equipment_rental.entity.User;
import com.example.equipment_rental.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    public User registerCustomer(User user) {

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already registered!");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole(Role.CUSTOMER);
        user.setCreatedAt(LocalDateTime.now());

        return userRepository.save(user);
    }

public User loginCustomer(String email, String password) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                new RuntimeException("Invalid email or password!"));

    if (!passwordEncoder.matches(password, user.getPassword())) {
        throw new RuntimeException("Invalid email or password!");
    }

    return user;
}
 // ADMIN: CREATE NEW USER
public User createUser(User user) {

    if (userRepository.existsByEmail(user.getEmail())) {
        throw new RuntimeException("Email already registered!");
    }

    if (user.getName() == null || user.getName().isBlank()
            || user.getEmail() == null || user.getEmail().isBlank()
            || user.getPassword() == null || user.getPassword().isBlank()
            || user.getRole() == null) {
        throw new RuntimeException("All required fields must be provided!");
    }

    user.setPassword(passwordEncoder.encode(user.getPassword()));
    user.setCreatedAt(LocalDateTime.now());

    return userRepository.save(user);
}
}
