package com.hms.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity
@Table(name = "doctors")
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    private String specialization;

    /**
     * Stored as a comma-separated string in the DB column (text[]).
     * We map it as a plain string and parse in the service layer.
     * If you prefer the native PostgreSQL array, use a custom UserType.
     */
    @Column(name = "available_days", columnDefinition = "text")
    private String availableDays;

    @Column(name = "consultation_fee", precision = 10, scale = 2)
    private BigDecimal consultationFee;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private OffsetDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private OffsetDateTime updatedAt;

    public Doctor() {
    }

    public Doctor(Long id, User user, String specialization, String availableDays, BigDecimal consultationFee, OffsetDateTime createdAt, OffsetDateTime updatedAt) {
        this.id = id;
        this.user = user;
        this.specialization = specialization;
        this.availableDays = availableDays;
        this.consultationFee = consultationFee;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters
    public Long getId() { return id; }
    public User getUser() { return user; }
    public String getSpecialization() { return specialization; }
    public String getAvailableDays() { return availableDays; }
    public BigDecimal getConsultationFee() { return consultationFee; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public OffsetDateTime getUpdatedAt() { return updatedAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    public void setAvailableDays(String availableDays) { this.availableDays = availableDays; }
    public void setConsultationFee(BigDecimal consultationFee) { this.consultationFee = consultationFee; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Builder
    public static DoctorBuilder builder() { return new DoctorBuilder(); }

    public static class DoctorBuilder {
        private Long id;
        private User user;
        private String specialization;
        private String availableDays;
        private BigDecimal consultationFee;
        private OffsetDateTime createdAt;
        private OffsetDateTime updatedAt;

        public DoctorBuilder id(Long id) { this.id = id; return this; }
        public DoctorBuilder user(User user) { this.user = user; return this; }
        public DoctorBuilder specialization(String specialization) { this.specialization = specialization; return this; }
        public DoctorBuilder availableDays(String availableDays) { this.availableDays = availableDays; return this; }
        public DoctorBuilder consultationFee(BigDecimal consultationFee) { this.consultationFee = consultationFee; return this; }
        public DoctorBuilder createdAt(OffsetDateTime createdAt) { this.createdAt = createdAt; return this; }
        public DoctorBuilder updatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public Doctor build() {
            return new Doctor(id, user, specialization, availableDays, consultationFee, createdAt, updatedAt);
        }
    }
}
