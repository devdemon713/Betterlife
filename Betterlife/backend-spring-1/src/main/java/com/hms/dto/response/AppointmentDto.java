package com.hms.dto.response;

import java.time.OffsetDateTime;

public class AppointmentDto {
    private String _id;
    private String status;
    private OffsetDateTime appointmentDate;
    private OffsetDateTime date;
    private String timeSlot;
    private DoctorDto doctorId;
    private PatientDto patientId;

    public AppointmentDto() {}
    public AppointmentDto(String _id, String status, OffsetDateTime appointmentDate, OffsetDateTime date, String timeSlot, DoctorDto doctorId, PatientDto patientId) {
        this._id = _id; this.status = status; this.appointmentDate = appointmentDate; this.date = date; this.timeSlot = timeSlot; this.doctorId = doctorId; this.patientId = patientId;
    }

    public String get_id() { return _id; }
    public void set_id(String _id) { this._id = _id; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public OffsetDateTime getAppointmentDate() { return appointmentDate; }
    public void setAppointmentDate(OffsetDateTime appointmentDate) { this.appointmentDate = appointmentDate; }
    public OffsetDateTime getDate() { return date; }
    public void setDate(OffsetDateTime date) { this.date = date; }
    public String getTimeSlot() { return timeSlot; }
    public void setTimeSlot(String timeSlot) { this.timeSlot = timeSlot; }
    public DoctorDto getDoctorId() { return doctorId; }
    public void setDoctorId(DoctorDto doctorId) { this.doctorId = doctorId; }
    public PatientDto getPatientId() { return patientId; }
    public void setPatientId(PatientDto patientId) { this.patientId = patientId; }

    public static AppointmentDtoBuilder builder() { return new AppointmentDtoBuilder(); }

    public static class AppointmentDtoBuilder {
        private String _id;
        private String status;
        private OffsetDateTime appointmentDate;
        private OffsetDateTime date;
        private String timeSlot;
        private DoctorDto doctorId;
        private PatientDto patientId;

        public AppointmentDtoBuilder _id(String _id) { this._id = _id; return this; }
        public AppointmentDtoBuilder status(String status) { this.status = status; return this; }
        public AppointmentDtoBuilder appointmentDate(OffsetDateTime appointmentDate) { this.appointmentDate = appointmentDate; return this; }
        public AppointmentDtoBuilder date(OffsetDateTime date) { this.date = date; return this; }
        public AppointmentDtoBuilder timeSlot(String timeSlot) { this.timeSlot = timeSlot; return this; }
        public AppointmentDtoBuilder doctorId(DoctorDto doctorId) { this.doctorId = doctorId; return this; }
        public AppointmentDtoBuilder patientId(PatientDto patientId) { this.patientId = patientId; return this; }

        public AppointmentDto build() { return new AppointmentDto(_id, status, appointmentDate, date, timeSlot, doctorId, patientId); }
    }
}
