package com.hms.service;

import com.hms.dto.request.CreatePatientRequest;
import com.hms.dto.response.MessageResponse;
import com.hms.dto.response.PatientDto;
import com.hms.dto.response.UserDto;
import com.hms.entity.Patient;
import com.hms.entity.User;
import com.hms.enums.Gender;
import com.hms.enums.UserRole;
import com.hms.exception.AppException;
import com.hms.repository.PatientRepository;
import com.hms.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PatientService {

    private final PatientRepository patientRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public PatientService(PatientRepository patientRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.patientRepository = patientRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public PatientDto toDto(Patient p) {
        User u = p.getUser();
        UserDto userDto = UserDto.builder()
                ._id(String.valueOf(u.getId()))
                .id(String.valueOf(u.getId()))
                .name(u.getName())
                .email(u.getEmail())
                .role(u.getRole().name())
                .isActive(u.isActive())
                .build();

        return PatientDto.builder()
                ._id(String.valueOf(p.getId()))
                .userId(userDto)
                .age(p.getAge())
                .gender(p.getGender().name())
                .bloodGroup(p.getBloodGroup())
                .contactNumber(p.getContactNumber())
                .address(p.getAddress())
                .build();
    }

    @Transactional
    public PatientDto createPatient(CreatePatientRequest req) {
        String email = (req.getEmail() != null ? req.getEmail() : "").toLowerCase().trim();
        String name  = (req.getName()  != null ? req.getName()  : "").trim();
        String pass  = req.getPassword() != null ? req.getPassword() : "";

        if (name.isBlank() || email.isBlank() || pass.isBlank()) {
            throw AppException.badRequest("name, email, password, age and gender are required");
        }

        if (req.getAge() == null || req.getAge() < 0) {
            throw AppException.badRequest("Age must be a non-negative integer");
        }

        String genderStr = (req.getGender() != null ? req.getGender() : "").toLowerCase().trim();
        Gender gender;
        try {
            gender = Gender.valueOf(genderStr);
        } catch (IllegalArgumentException e) {
            throw AppException.badRequest("Gender must be one of: male, female, other");
        }

        if (userRepository.existsByEmail(email)) {
            throw AppException.badRequest("Patient already exists with this email");
        }

        User user = User.builder()
                .name(name)
                .email(email)
                .passwordHash(passwordEncoder.encode(pass))
                .role(UserRole.patient)
                .isActive(true)
                .build();
        user = userRepository.save(user);

        Patient patient = Patient.builder()
                .user(user)
                .age(req.getAge())
                .gender(gender)
                .bloodGroup(req.getBloodGroup())
                .contactNumber(req.getContactNumber())
                .address(req.getAddress())
                .build();

        return toDto(patientRepository.save(patient));
    }

    public List<PatientDto> getActivePatients() {
        return patientRepository.findByUserIsActiveTrue().stream()
                .map(this::toDto).collect(Collectors.toList());
    }

    public List<PatientDto> getInactivePatients() {
        return patientRepository.findByUserIsActiveFalse().stream()
                .map(this::toDto).collect(Collectors.toList());
    }

    @Transactional
    public MessageResponse deactivatePatient(Long patientId) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> AppException.notFound("Patient not found"));
        User user = patient.getUser();
        user.setActive(false);
        userRepository.save(user);
        return MessageResponse.builder().message("Patient deactivated successfully").build();
    }

    @Transactional
    public MessageResponse restorePatient(Long patientId) {
        Patient patient = patientRepository.findById(patientId)
                .orElseThrow(() -> AppException.notFound("Patient not found"));
        User user = patient.getUser();
        user.setActive(true);
        userRepository.save(user);
        return MessageResponse.builder().message("Patient restored successfully").build();
    }
}
