package com.hms.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "medical_records",
    indexes = {
        @Index(name = "idx_medical_records_patient_id", columnList = "patient_id"),
        @Index(name = "idx_medical_records_doctor_id", columnList = "doctor_id")
    })
public class MedicalRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "appointment_id", nullable = false)
    private Appointment appointment;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String diagnosis;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String prescription;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @OneToMany(mappedBy = "medicalRecord", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<MedicalRecordFile> files = new ArrayList<>();

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private OffsetDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private OffsetDateTime updatedAt;

    public MedicalRecord() {
    }

    public MedicalRecord(Long id, Appointment appointment, Doctor doctor, Patient patient, String diagnosis, String prescription, String notes, List<MedicalRecordFile> files, OffsetDateTime createdAt, OffsetDateTime updatedAt) {
        this.id = id;
        this.appointment = appointment;
        this.doctor = doctor;
        this.patient = patient;
        this.diagnosis = diagnosis;
        this.prescription = prescription;
        this.notes = notes;
        this.files = files != null ? files : new ArrayList<>();
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters
    public Long getId() { return id; }
    public Appointment getAppointment() { return appointment; }
    public Doctor getDoctor() { return doctor; }
    public Patient getPatient() { return patient; }
    public String getDiagnosis() { return diagnosis; }
    public String getPrescription() { return prescription; }
    public String getNotes() { return notes; }
    public List<MedicalRecordFile> getFiles() { return files; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public OffsetDateTime getUpdatedAt() { return updatedAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setAppointment(Appointment appointment) { this.appointment = appointment; }
    public void setDoctor(Doctor doctor) { this.doctor = doctor; }
    public void setPatient(Patient patient) { this.patient = patient; }
    public void setDiagnosis(String diagnosis) { this.diagnosis = diagnosis; }
    public void setPrescription(String prescription) { this.prescription = prescription; }
    public void setNotes(String notes) { this.notes = notes; }
    public void setFiles(List<MedicalRecordFile> files) { this.files = files; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Builder
    public static MedicalRecordBuilder builder() { return new MedicalRecordBuilder(); }

    public static class MedicalRecordBuilder {
        private Long id;
        private Appointment appointment;
        private Doctor doctor;
        private Patient patient;
        private String diagnosis;
        private String prescription;
        private String notes;
        private List<MedicalRecordFile> files = new ArrayList<>();
        private OffsetDateTime createdAt;
        private OffsetDateTime updatedAt;

        public MedicalRecordBuilder id(Long id) { this.id = id; return this; }
        public MedicalRecordBuilder appointment(Appointment appointment) { this.appointment = appointment; return this; }
        public MedicalRecordBuilder doctor(Doctor doctor) { this.doctor = doctor; return this; }
        public MedicalRecordBuilder patient(Patient patient) { this.patient = patient; return this; }
        public MedicalRecordBuilder diagnosis(String diagnosis) { this.diagnosis = diagnosis; return this; }
        public MedicalRecordBuilder prescription(String prescription) { this.prescription = prescription; return this; }
        public MedicalRecordBuilder notes(String notes) { this.notes = notes; return this; }
        public MedicalRecordBuilder files(List<MedicalRecordFile> files) { this.files = files; return this; }
        public MedicalRecordBuilder createdAt(OffsetDateTime createdAt) { this.createdAt = createdAt; return this; }
        public MedicalRecordBuilder updatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public MedicalRecord build() {
            return new MedicalRecord(id, appointment, doctor, patient, diagnosis, prescription, notes, files, createdAt, updatedAt);
        }
    }
}
