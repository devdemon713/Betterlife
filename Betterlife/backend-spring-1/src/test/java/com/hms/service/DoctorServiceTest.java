package com.hms.service;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.hms.entity.Doctor;
import com.hms.entity.User;
import com.hms.enums.UserRole;
import com.hms.exception.AppException;
import com.hms.repository.DoctorRepository;
import com.hms.repository.UserRepository;

import java.util.List;

class DoctorServiceTest {

    @Test
    void getAllDoctorsIncludesActiveAndInactiveProfiles() {
        DoctorRepository doctorRepository = mock(DoctorRepository.class);
        UserRepository userRepository = mock(UserRepository.class);
        Doctor activeDoctor = doctorWithStatus(true);
        Doctor inactiveDoctor = doctorWithStatus(false);
        when(doctorRepository.findAllByOrderByIdAsc()).thenReturn(List.of(activeDoctor, inactiveDoctor));

        DoctorService service = new DoctorService(
                doctorRepository, userRepository, mock(PasswordEncoder.class));

        var doctors = service.getAllDoctors();

        assertEquals(2, doctors.size());
        assertTrue(doctors.get(0).getUserId().isActive());
        assertFalse(doctors.get(1).getUserId().isActive());
        verify(doctorRepository).findAllByOrderByIdAsc();
    }

    @Test
    void deactivationRequiresDoctorProfile() {
        DoctorRepository doctorRepository = mock(DoctorRepository.class);
        UserRepository userRepository = mock(UserRepository.class);
        when(doctorRepository.findByUserId(42L)).thenReturn(Optional.empty());

        DoctorService service = new DoctorService(
                doctorRepository, userRepository, mock(PasswordEncoder.class));

        AppException error = assertThrows(AppException.class, () -> service.deactivateDoctor(42L));

        assertEquals(404, error.getStatus().value());
        verifyNoInteractions(userRepository);
    }

    private Doctor doctorWithStatus(boolean active) {
        User user = mock(User.class);
        when(user.getId()).thenReturn(active ? 1L : 2L);
        when(user.getName()).thenReturn(active ? "Active Doctor" : "Inactive Doctor");
        when(user.getEmail()).thenReturn(active ? "active@example.com" : "inactive@example.com");
        when(user.getRole()).thenReturn(UserRole.doctor);
        when(user.isActive()).thenReturn(active);

        Doctor doctor = mock(Doctor.class);
        when(doctor.getUser()).thenReturn(user);
        when(doctor.getAvailableDays()).thenReturn("Monday,Wednesday");
        when(doctor.getSpecialization()).thenReturn("General");
        when(doctor.getConsultationFee()).thenReturn(null);
        when(doctor.getId()).thenReturn(active ? 1L : 2L);
        return doctor;
    }
}



