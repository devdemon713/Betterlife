package com.hms.service;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.hms.exception.AppException;
import com.hms.repository.DoctorRepository;
import com.hms.repository.UserRepository;

class DoctorServiceTest {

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
}



