package com.hms.entity;

import com.hms.enums.Gender;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.OffsetDateTime;

@Entity
@Table(name = "patients")
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(nullable = false)
    private Integer age;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private Gender gender;

    @Column(name = "blood_group")
    private String bloodGroup;

    @Column(name = "contact_number")
    private String contactNumber;

    private String address;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private OffsetDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private OffsetDateTime updatedAt;

    public Patient() {
    }

    public Patient(Long id, User user, Integer age, Gender gender, String bloodGroup, String contactNumber, String address, OffsetDateTime createdAt, OffsetDateTime updatedAt) {
        this.id = id;
        this.user = user;
        this.age = age;
        this.gender = gender;
        this.bloodGroup = bloodGroup;
        this.contactNumber = contactNumber;
        this.address = address;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters
    public Long getId() { return id; }
    public User getUser() { return user; }
    public Integer getAge() { return age; }
    public Gender getGender() { return gender; }
    public String getBloodGroup() { return bloodGroup; }
    public String getContactNumber() { return contactNumber; }
    public String getAddress() { return address; }
    public OffsetDateTime getCreatedAt() { return createdAt; }
    public OffsetDateTime getUpdatedAt() { return updatedAt; }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setAge(Integer age) { this.age = age; }
    public void setGender(Gender gender) { this.gender = gender; }
    public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }
    public void setContactNumber(String contactNumber) { this.contactNumber = contactNumber; }
    public void setAddress(String address) { this.address = address; }
    public void setCreatedAt(OffsetDateTime createdAt) { this.createdAt = createdAt; }
    public void setUpdatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; }

    // Builder
    public static PatientBuilder builder() { return new PatientBuilder(); }

    public static class PatientBuilder {
        private Long id;
        private User user;
        private Integer age;
        private Gender gender;
        private String bloodGroup;
        private String contactNumber;
        private String address;
        private OffsetDateTime createdAt;
        private OffsetDateTime updatedAt;

        public PatientBuilder id(Long id) { this.id = id; return this; }
        public PatientBuilder user(User user) { this.user = user; return this; }
        public PatientBuilder age(Integer age) { this.age = age; return this; }
        public PatientBuilder gender(Gender gender) { this.gender = gender; return this; }
        public PatientBuilder bloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; return this; }
        public PatientBuilder contactNumber(String contactNumber) { this.contactNumber = contactNumber; return this; }
        public PatientBuilder address(String address) { this.address = address; return this; }
        public PatientBuilder createdAt(OffsetDateTime createdAt) { this.createdAt = createdAt; return this; }
        public PatientBuilder updatedAt(OffsetDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public Patient build() {
            return new Patient(id, user, age, gender, bloodGroup, contactNumber, address, createdAt, updatedAt);
        }
    }
}
