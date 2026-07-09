package com.hms.dto.response;

public class PatientDto {
    private String _id;
    private UserDto userId;
    private Integer age;
    private String gender;
    private String bloodGroup;
    private String contactNumber;
    private String address;

    public PatientDto() {}
    public PatientDto(String _id, UserDto userId, Integer age, String gender, String bloodGroup, String contactNumber, String address) {
        this._id = _id; this.userId = userId; this.age = age; this.gender = gender; this.bloodGroup = bloodGroup; this.contactNumber = contactNumber; this.address = address;
    }

    public String get_id() { return _id; }
    public void set_id(String _id) { this._id = _id; }
    public UserDto getUserId() { return userId; }
    public void setUserId(UserDto userId) { this.userId = userId; }
    public Integer getAge() { return age; }
    public void setAge(Integer age) { this.age = age; }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public String getBloodGroup() { return bloodGroup; }
    public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }
    public String getContactNumber() { return contactNumber; }
    public void setContactNumber(String contactNumber) { this.contactNumber = contactNumber; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public static PatientDtoBuilder builder() { return new PatientDtoBuilder(); }

    public static class PatientDtoBuilder {
        private String _id;
        private UserDto userId;
        private Integer age;
        private String gender;
        private String bloodGroup;
        private String contactNumber;
        private String address;

        public PatientDtoBuilder _id(String _id) { this._id = _id; return this; }
        public PatientDtoBuilder userId(UserDto userId) { this.userId = userId; return this; }
        public PatientDtoBuilder age(Integer age) { this.age = age; return this; }
        public PatientDtoBuilder gender(String gender) { this.gender = gender; return this; }
        public PatientDtoBuilder bloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; return this; }
        public PatientDtoBuilder contactNumber(String contactNumber) { this.contactNumber = contactNumber; return this; }
        public PatientDtoBuilder address(String address) { this.address = address; return this; }

        public PatientDto build() { return new PatientDto(_id, userId, age, gender, bloodGroup, contactNumber, address); }
    }
}
