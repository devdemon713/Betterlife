package com.hms.dto.request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;

public class CreateAppointmentRequest {
    @NotNull
    private Long doctorId;
    @NotBlank
    private String appointmentDate;
    private String timeSlot;

    public CreateAppointmentRequest() {}

    public Long getDoctorId() { return doctorId; }
    public void setDoctorId(Long doctorId) { this.doctorId = doctorId; }

    public String getAppointmentDate() { return appointmentDate; }
    public void setAppointmentDate(String appointmentDate) { this.appointmentDate = appointmentDate; }

    /** Returns parsed OffsetDateTime from ISO date string (e.g. "2026-06-28" or full ISO-8601) */
    public OffsetDateTime getParsedAppointmentDate() {
        if (appointmentDate == null || appointmentDate.isBlank()) return null;
        try {
            // Try full ISO-8601 with offset first
            return OffsetDateTime.parse(appointmentDate);
        } catch (Exception e) {
            try {
                // Try plain date "yyyy-MM-dd"
                return LocalDate.parse(appointmentDate).atStartOfDay().atOffset(ZoneOffset.UTC);
            } catch (Exception ex) {
                return null;
            }
        }
    }

    public String getTimeSlot() { return timeSlot; }
    public void setTimeSlot(String timeSlot) { this.timeSlot = timeSlot; }
}
