package com.hms.dto.response;

import java.time.OffsetDateTime;

public class MedicalRecordFileDto {
    private String id;
    private String originalName;
    private String mimeType;
    private Long size;
    private OffsetDateTime createdAt;

    public MedicalRecordFileDto() {}
    public MedicalRecordFileDto(String id, String originalName, String mimeType, Long size, OffsetDateTime createdAt) {
        this.id = id; this.originalName = originalName; this.mimeType = mimeType; this.size = size; this.createdAt = createdAt;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getOriginalName() { return originalName; }
    public void setOriginalName(String originalName) { this.originalName = originalName; }
    public String getMimeType() { return mimeType; }
    public void setMimeType(String mimeType) { this.mimeType = mimeType; }
    public Long getSize() { return size; }
    public void setSize(Long size) { this.size = size; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }

    public static MedicalRecordFileDtoBuilder builder() { return new MedicalRecordFileDtoBuilder(); }

    public static class MedicalRecordFileDtoBuilder {
        private String id;
        private String originalName;
        private String mimeType;
        private Long size;
        private OffsetDateTime createdAt;

        public MedicalRecordFileDtoBuilder id(String id) { this.id = id; return this; }
        public MedicalRecordFileDtoBuilder originalName(String originalName) { this.originalName = originalName; return this; }
        public MedicalRecordFileDtoBuilder mimeType(String mimeType) { this.mimeType = mimeType; return this; }
        public MedicalRecordFileDtoBuilder size(Long size) { this.size = size; return this; }
        public MedicalRecordFileDtoBuilder createdAt(OffsetDateTime createdAt) { this.createdAt = createdAt; return this; }

        public MedicalRecordFileDto build() { return new MedicalRecordFileDto(id, originalName, mimeType, size, createdAt); }
    }
}
