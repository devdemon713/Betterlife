package com.hms.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.OffsetDateTime;

@Entity
@Table(name = "medical_record_files",
    indexes = {
        @Index(name = "idx_medical_record_files_record_id", columnList = "medical_record_id")
    })
public class MedicalRecordFile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "medical_record_id", nullable = false)
    private MedicalRecord medicalRecord;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "uploaded_by_doctor_id", nullable = false)
    private Doctor uploadedByDoctor;

    @Column(name = "original_name", nullable = false)
    private String originalName;

    @Column(name = "stored_path")
    private String storedPath;

    @Column(name = "file_data", columnDefinition = "bytea")
    private byte[] fileData;

    @Column(name = "mime_type")
    private String mimeType;

    @Column(name = "file_size")
    private Long fileSize;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private OffsetDateTime createdAt;

    public MedicalRecordFile() {
    }

    public MedicalRecordFile(Long id, MedicalRecord medicalRecord, Doctor uploadedByDoctor, String originalName, String storedPath, byte[] fileData, String mimeType, Long fileSize, OffsetDateTime createdAt) {
        this.id = id;
        this.medicalRecord = medicalRecord;
        this.uploadedByDoctor = uploadedByDoctor;
        this.originalName = originalName;
        this.storedPath = storedPath;
        this.fileData = fileData;
        this.mimeType = mimeType;
        this.fileSize = fileSize;
        this.createdAt = createdAt;
    }

    // Getters
    public Long getId() { return id; }
    public MedicalRecord getMedicalRecord() { return medicalRecord; }
    public Doctor getUploadedByDoctor() { return uploadedByDoctor; }
    public String getOriginalName() { return originalName; }
    public String getStoredPath() { return storedPath; }
    public byte[] getFileData() { return fileData; }
    public String getMimeType() { return mimeType; }
    public Long getFileSize() { return fileSize; }
    public OffsetDateTime getCreatedAt() { return createdAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setMedicalRecord(MedicalRecord medicalRecord) { this.medicalRecord = medicalRecord; }
    public void setUploadedByDoctor(Doctor uploadedByDoctor) { this.uploadedByDoctor = uploadedByDoctor; }
    public void setOriginalName(String originalName) { this.originalName = originalName; }
    public void setStoredPath(String storedPath) { this.storedPath = storedPath; }
    public void setFileData(byte[] fileData) { this.fileData = fileData; }
    public void setMimeType(String mimeType) { this.mimeType = mimeType; }
    public void setFileSize(Long fileSize) { this.fileSize = fileSize; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }

    // Builder
    public static MedicalRecordFileBuilder builder() { return new MedicalRecordFileBuilder(); }

    public static class MedicalRecordFileBuilder {
        private Long id;
        private MedicalRecord medicalRecord;
        private Doctor uploadedByDoctor;
        private String originalName;
        private String storedPath;
        private byte[] fileData;
        private String mimeType;
        private Long fileSize;
        private OffsetDateTime createdAt;

        public MedicalRecordFileBuilder id(Long id) { this.id = id; return this; }
        public MedicalRecordFileBuilder medicalRecord(MedicalRecord medicalRecord) { this.medicalRecord = medicalRecord; return this; }
        public MedicalRecordFileBuilder uploadedByDoctor(Doctor uploadedByDoctor) { this.uploadedByDoctor = uploadedByDoctor; return this; }
        public MedicalRecordFileBuilder originalName(String originalName) { this.originalName = originalName; return this; }
        public MedicalRecordFileBuilder storedPath(String storedPath) { this.storedPath = storedPath; return this; }
        public MedicalRecordFileBuilder fileData(byte[] fileData) { this.fileData = fileData; return this; }
        public MedicalRecordFileBuilder mimeType(String mimeType) { this.mimeType = mimeType; return this; }
        public MedicalRecordFileBuilder fileSize(Long fileSize) { this.fileSize = fileSize; return this; }
        public MedicalRecordFileBuilder createdAt(OffsetDateTime createdAt) { this.createdAt = createdAt; return this; }

        public MedicalRecordFile build() {
            return new MedicalRecordFile(id, medicalRecord, uploadedByDoctor, originalName, storedPath, fileData, mimeType, fileSize, createdAt);
        }
    }
}
