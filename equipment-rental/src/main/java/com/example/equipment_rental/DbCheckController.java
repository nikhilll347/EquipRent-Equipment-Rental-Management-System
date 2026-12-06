
package com.example.equipment_rental;

import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DbCheckController {

    private final JdbcTemplate jdbcTemplate;

    public DbCheckController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/api/health/db")
    public Map<String, Object> checkDatabase() {

        String databaseName = jdbcTemplate.queryForObject(
            "SELECT DATABASE()",
            String.class
        );

        return Map.of(
            "status", "Connected",
            "database", databaseName
        );
    }
}
