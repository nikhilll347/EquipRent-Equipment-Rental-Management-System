
package com.example.equipment_rental.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "return_inspections")
public class ReturnInspection {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "booking_id", nullable = false)
    private Long bookingId;

    @Column(name = "condition_notes", columnDefinition = "TEXT")
    private String conditionNotes;

    @Column(name = "damage_charge", precision = 10, scale = 2)
    private BigDecimal damageCharge;

    @Column(name = "missing_item_charge", precision = 10, scale = 2)
    private BigDecimal missingItemCharge;

    @Column(name = "final_refund", precision = 10, scale = 2)
    private BigDecimal finalRefund;

    @Column(name = "inspected_at")
    private LocalDateTime inspectedAt;

    public ReturnInspection() {}

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getBookingId() {
        return bookingId;
    }

    public void setBookingId(Long bookingId) {
        this.bookingId = bookingId;
    }

    public String getConditionNotes() {
        return conditionNotes;
    }

    public void setConditionNotes(String conditionNotes) {
        this.conditionNotes = conditionNotes;
    }

    public BigDecimal getDamageCharge() {
        return damageCharge;
    }

    public void setDamageCharge(BigDecimal damageCharge) {
        this.damageCharge = damageCharge;
    }

    public BigDecimal getMissingItemCharge() {
        return missingItemCharge;
    }

    public void setMissingItemCharge(BigDecimal missingItemCharge) {
        this.missingItemCharge = missingItemCharge;
    }

    public BigDecimal getFinalRefund() {
        return finalRefund;
    }

    public void setFinalRefund(BigDecimal finalRefund) {
        this.finalRefund = finalRefund;
    }

    public LocalDateTime getInspectedAt() {
        return inspectedAt;
    }

    public void setInspectedAt(LocalDateTime inspectedAt) {
        this.inspectedAt = inspectedAt;
    }
}
