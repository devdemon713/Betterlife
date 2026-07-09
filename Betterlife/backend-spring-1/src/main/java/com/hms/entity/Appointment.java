package com.hms.entity;

import com.hms.enums.AppointmentStatus;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;

@Entity
@Table(name = "appointments",
    indexes = {
        @Index(name = "idx_appointments_patient_id", columnList = "patient_id"),
        @Index(name = "idx_appointments_doctor_id", columnList = "doctor_id")
    })
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private AppointmentStatus status = AppointmentStatus.booked;

    @Column(name = "appointment_date", nullable = false)
    private OffsetDateTime appointmentDate;

    @Column(name = "time_slot", nullable = false)
    private String timeSlot;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private OffsetDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private OffsetDateTime updatedAt;

    public Appointment() {
    }

    public Appointment(Long id, Patient patient, Doctor doctor, AppointmentStatus status, OffsetDateTime appointmentDate, String timeSlot, OffsetDateTime createdAt, OffsetDateTime updatedAt) {
        this.id = id;
        this.patient = patient;
        this.doctor = doctor;
        this.status = status;
        this.appointmentDate = appointmentDate;
        this.timeSlot = timeSlot;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters
    public Long getId() { return id; }
    public Patient getPatient() { return patient; }
    public Doctor getDoctor() { return doctor; }
    public AppointmentStatus getStatus() { return status; }
    public OffsetDateTime getAppointmentDate() { return appointmentDate; }
    public String getTimeSlot() { return timeSlot; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public OffsetDateTime getUpdatedAt() { return updatedAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setPatient(Patient patient) { this.patient = patient; }
    public void setDoctor(Doctor doctor) { this.doctor = doctor; }
    public void setStatus(AppointmentStatus status) { this.status = status; }
    public void setAppointmentDate(OffsetDateTime appointmentDate) { this.appointmentDate = appointmentDate; }
    public void setTimeSlot(String timeSlot) { this.timeSlot = timeSlot; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Builder
    public static AppointmentBuilder builder() { return new AppointmentBuilder(); }

    public static class AppointmentBuilder {
        private Long id;
        private Patient patient;
        private Doctor doctor;
        private AppointmentStatus status = AppointmentStatus.booked;
        private OffsetDateTime appointmentDate;
        private String timeSlot;
        private OffsetDateTime createdAt;
        private OffsetDateTime updatedAt;

        public AppointmentBuilder id(Long id) { this.id = id; return this; }
        public AppointmentBuilder patient(Patient patient) { this.patient = patient; return this; }
        public AppointmentBuilder doctor(Doctor doctor) { this.doctor = doctor; return this; }
        public AppointmentBuilder status(AppointmentStatus status) { this.status = status; return this; }
        public AppointmentBuilder appointmentDate(OffsetDateTime appointmentDate) { this.appointmentDate = appointmentDate; return this; }
        public AppointmentBuilder timeSlot(String timeSlot) { this.timeSlot = timeSlot; return this; }
        public AppointmentBuilder createdAt(OffsetDateTime createdAt) { this.createdAt = createdAt; return this; }
        public AppointmentBuilder updatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public Appointment build() {
            return new Appointment(id, patient, doctor, status, appointmentDate, timeSlot, createdAt, updatedAt);
        }
    }
}
