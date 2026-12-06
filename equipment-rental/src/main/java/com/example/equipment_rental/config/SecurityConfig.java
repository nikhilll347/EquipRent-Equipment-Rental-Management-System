
package com.example.equipment_rental.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.example.equipment_rental.security.JwtAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            List.of("http://localhost:5173")
        );

        configuration.setAllowedMethods(
            List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")
        );

        configuration.setAllowedHeaders(
            List.of("Authorization", "Content-Type", "Accept")
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration("/**", configuration);

        return source;
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {

        http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> {})
            .sessionManagement(session ->
                session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .authorizeHttpRequests(auth -> auth

                .requestMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                .requestMatchers("/api/auth/**", "/api/health/**").permitAll()

                // USER MANAGEMENT - ADMIN ONLY
                .requestMatchers(HttpMethod.GET, "/api/users/**")
                    .hasRole("ADMIN")

                .requestMatchers(HttpMethod.POST, "/api/users/**")
                    .hasRole("ADMIN")

                .requestMatchers(HttpMethod.DELETE, "/api/users/**")
                    .hasRole("ADMIN")

                .requestMatchers(HttpMethod.GET, "/api/equipment/**")
                    .hasAnyRole("ADMIN", "CUSTOMER", "RENTAL_MANAGER", "INVENTORY_STAFF")
                    // EQUIPMENT MANAGEMENT - ADMIN ONLY
.requestMatchers(HttpMethod.POST, "/api/equipment", "/api/equipment/**")
    .hasRole("ADMIN")

.requestMatchers(HttpMethod.PUT, "/api/equipment", "/api/equipment/**")
    .hasRole("ADMIN")

.requestMatchers(HttpMethod.DELETE, "/api/equipment", "/api/equipment/**")
    .hasRole("ADMIN")

                .requestMatchers(HttpMethod.POST, "/api/equipment-issues/**")
                    .hasAnyRole("ADMIN", "INVENTORY_STAFF")

                .requestMatchers(HttpMethod.POST, "/api/equipment-returns/**")
                    .hasAnyRole("ADMIN", "INVENTORY_STAFF")

                .requestMatchers(HttpMethod.PUT, "/api/bookings/*/approve")
    .hasAnyRole("ADMIN", "RENTAL_MANAGER")

// ADMIN ONLY: VIEW ALL PAYMENT RECORDS
.requestMatchers(HttpMethod.GET, "/api/payments/all")
    .hasRole("ADMIN")

.anyRequest().authenticated()
            )
            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}
