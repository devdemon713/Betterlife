package com.hms.dto.response;

import java.time.OffsetDateTime;
import java.util.List;

public class MedicalRecordDto {
    private String _id;
    private String appointmentId;
    private String diagnosis;
    private String prescription;
    private String notes;
    private OffsetDateTime createdAt;
    private List<MedicalRecordFileDto> files;
    private DoctorDto doctorId;

    public MedicalRecordDto() {}
    public MedicalRecordDto(String _id, String appointmentId, String diagnosis, String prescription, String notes, OffsetDateTime createdAt, List<MedicalRecordFileDto> files, DoctorDto doctorId) {
        this._id = _id; this.appointmentId = appointmentId; this.diagnosis = diagnosis; this.prescription = prescription; this.notes = notes; this.createdAt = createdAt; this.files = files; this.doctorId = doctorId;
    }

    public String get_id() { return _id; }
    public void set_id(String _id) { this._id = _id; }
    public String getAppointmentId() { return appointmentId; }
    public void setAppointmentId(String appointmentId) { this.appointmentId = appointmentId; }
    public String getDiagnosis() { return diagnosis; }
    public void setDiagnosis(String diagnosis) { this.diagnosis = diagnosis; }
    public String getPrescription() { return prescription; }
    public void setPrescription(String prescription) { this.prescription = prescription; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    public List<MedicalRecordFileDto> getFiles() { return files; }
    public void setFiles(List<MedicalRecordFileDto> files) { this.files = files; }
    public DoctorDto getDoctorId() { return doctorId; }
    public void setDoctorId(DoctorDto doctorId) { this.doctorId = doctorId; }

    public static MedicalRecordDtoBuilder builder() { return new MedicalRecordDtoBuilder(); }

    public static class MedicalRecordDtoBuilder {
        private String _id;
        private String appointmentId;
        private String diagnosis;
        private String prescription;
        private String notes;
        private OffsetDateTime createdAt;
        private List<MedicalRecordFileDto> files;
        private DoctorDto doctorId;

        public MedicalRecordDtoBuilder _id(String _id) { this._id = _id; return this; }
        public MedicalRecordDtoBuilder appointmentId(String appointmentId) { this.appointmentId = appointmentId; return this; }
        public MedicalRecordDtoBuilder diagnosis(String diagnosis) { this.diagnosis = diagnosis; return this; }
        public MedicalRecordDtoBuilder prescription(String prescription) { this.prescription = prescription; return this; }
        public MedicalRecordDtoBuilder notes(String notes) { this.notes = notes; return this; }
        public MedicalRecordDtoBuilder createdAt(OffsetDateTime createdAt) { this.createdAt = createdAt; return this; }
        public MedicalRecordDtoBuilder files(List<MedicalRecordFileDto> files) { this.files = files; return this; }
        public MedicalRecordDtoBuilder doctorId(DoctorDto doctorId) { this.doctorId = doctorId; return this; }

        public MedicalRecordDto build() { return new MedicalRecordDto(_id, appointmentId, diagnosis, prescription, notes, createdAt, files, doctorId); }
    }
}
