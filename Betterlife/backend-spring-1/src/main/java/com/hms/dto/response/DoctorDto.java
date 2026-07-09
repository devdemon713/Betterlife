package com.hms.dto.response;

import java.math.BigDecimal;
import java.util.List;

public class DoctorDto {
    private String _id;
    private UserDto userId;
    private String specialization;
    private List<String> availableDays;
    private BigDecimal consultationFee;

    public DoctorDto() {}
    public DoctorDto(String _id, UserDto userId, String specialization, List<String> availableDays, BigDecimal consultationFee) {
        this._id = _id; this.userId = userId; this.specialization = specialization; this.availableDays = availableDays; this.consultationFee = consultationFee;
    }

    public String get_id() { return _id; }
    public void set_id(String _id) { this._id = _id; }
    public UserDto getUserId() { return userId; }
    public void setUserId(UserDto userId) { this.userId = userId; }
    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    public List<String> getAvailableDays() { return availableDays; }
    public void setAvailableDays(List<String> availableDays) { this.availableDays = availableDays; }
    public BigDecimal getConsultationFee() { return consultationFee; }
    public void setConsultationFee(BigDecimal consultationFee) { this.consultationFee = consultationFee; }

    public static DoctorDtoBuilder builder() { return new DoctorDtoBuilder(); }

    public static class DoctorDtoBuilder {
        private String _id;
        private UserDto userId;
        private String specialization;
        private List<String> availableDays;
        private BigDecimal consultationFee;

        public DoctorDtoBuilder _id(String _id) { this._id = _id; return this; }
        public DoctorDtoBuilder userId(UserDto userId) { this.userId = userId; return this; }
        public DoctorDtoBuilder specialization(String specialization) { this.specialization = specialization; return this; }
        public DoctorDtoBuilder availableDays(List<String> availableDays) { this.availableDays = availableDays; return this; }
        public DoctorDtoBuilder consultationFee(BigDecimal consultationFee) { this.consultationFee = consultationFee; return this; }

        public DoctorDto build() { return new DoctorDto(_id, userId, specialization, availableDays, consultationFee); }
    }
}
