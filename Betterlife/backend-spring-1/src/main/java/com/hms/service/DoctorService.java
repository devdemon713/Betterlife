package com.hms.service;

import com.hms.dto.request.CreateDoctorRequest;
import com.hms.dto.response.DoctorDto;
import com.hms.dto.response.MessageResponse;
import com.hms.dto.response.UserDto;
import com.hms.entity.Doctor;
import com.hms.entity.User;
import com.hms.enums.UserRole;
import com.hms.exception.AppException;
import com.hms.repository.DoctorRepository;
import com.hms.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DoctorService(DoctorRepository doctorRepository, UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.doctorRepository = doctorRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    /** Map Doctor entity -> DoctorDto */
    public DoctorDto toDto(Doctor d) {
        User u = d.getUser();
        UserDto userDto = UserDto.builder()
                ._id(String.valueOf(u.getId()))
                .id(String.valueOf(u.getId()))
                .name(u.getName())
                .email(u.getEmail())
                .role(u.getRole().name())
                .isActive(u.isActive())
                .build();

        List<String> days = (d.getAvailableDays() != null && !d.getAvailableDays().isBlank())
                ? Arrays.asList(d.getAvailableDays().split(","))
                : List.of();

        return DoctorDto.builder()
                ._id(String.valueOf(d.getId()))
                .userId(userDto)
                .specialization(d.getSpecialization())
                .availableDays(days)
                .consultationFee(d.getConsultationFee())
                .build();
    }

    private String joinDays(List<String> days) {
        if (days == null || days.isEmpty()) return null;
        return days.stream().collect(Collectors.joining(","));
    }

    /** POST /api/doctors/create — create user+doctor in one shot */
    @Transactional
    public DoctorDto createDoctorWithUser(CreateDoctorRequest req) {
        String email = (req.getEmail() != null ? req.getEmail() : "").toLowerCase().trim();
        String name  = (req.getName()  != null ? req.getName()  : "").trim();
        String pass  = req.getPassword() != null ? req.getPassword() : "";

        if (userRepository.existsByEmail(email)) {
            throw AppException.badRequest("Doctor already exists with this email");
        }

        User user = User.builder()
                .name(name)
                .email(email)
                .passwordHash(passwordEncoder.encode(pass))
                .role(UserRole.doctor)
                .isActive(true)
                .build();
        user = userRepository.save(user);

        Doctor doctor = Doctor.builder()
                .user(user)
                .specialization(req.getSpecialization())
                .availableDays(joinDays(req.getAvailableDays()))
                .consultationFee(req.getConsultationFee())
                .build();

        return toDto(doctorRepository.save(doctor));
    }

    public List<DoctorDto> getActiveDoctors() {
        return doctorRepository.findByUserIsActiveTrue().stream()
                .map(this::toDto).collect(Collectors.toList());
    }

    public List<DoctorDto> getAllDoctors() {
        return doctorRepository.findAllByOrderByIdAsc().stream()
                .map(this::toDto).collect(Collectors.toList());
    }

    public List<DoctorDto> getInactiveDoctors() {
        return doctorRepository.findByUserIsActiveFalse().stream()
                .map(this::toDto).collect(Collectors.toList());
    }

    @Transactional
    public MessageResponse deactivateDoctor(Long userId) {
        Doctor doctor = doctorRepository.findByUserId(userId)
                .orElseThrow(() -> AppException.notFound("Doctor not found"));
        User user = doctor.getUser();
        user.setActive(false);
        userRepository.save(user);
        return MessageResponse.builder().message("Doctor deactivated successfully").build();
    }

    @Transactional
    public MessageResponse restoreDoctor(Long userId) {
        Doctor doctor = doctorRepository.findByUserId(userId)
                .orElseThrow(() -> AppException.notFound("Doctor not found"));
        User user = doctor.getUser();
        user.setActive(true);
        userRepository.save(user);
        return MessageResponse.builder().message("Doctor restored successfully").build();
    }
}
