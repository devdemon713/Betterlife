package com.hms.service;

import com.hms.entity.Appointment;
import com.hms.entity.Doctor;
import com.hms.entity.User;
import com.hms.exception.AppException;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.DoctorRepository;
import com.hms.repository.PatientRepository;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.*;

class AppointmentServiceTest {

    @Test
    void rejectsPastAppointmentDateBeforeLookingUpPatient() {
        AppointmentRepository appointmentRepository = mock(AppointmentRepository.class);
        PatientRepository patientRepository = mock(PatientRepository.class);
        DoctorRepository doctorRepository = mock(DoctorRepository.class);
        AppointmentService service = new AppointmentService(
                appointmentRepository,
                patientRepository,
                doctorRepository,
                mock(DoctorService.class),
                mock(PatientService.class));
        com.hms.dto.request.CreateAppointmentRequest request = new com.hms.dto.request.CreateAppointmentRequest();
        request.setDoctorId(5L);
        request.setAppointmentDate(LocalDate.now().minusDays(1).toString());

        AppException error = assertThrows(
                AppException.class,
                () -> service.createAppointment(request, User.builder().id(1L).build()));

        assertEquals(400, error.getStatus().value());
        verifyNoInteractions(patientRepository, doctorRepository, appointmentRepository);
    }

    @Test
    void onlyAssignedDoctorCanCompleteAppointment() {
        AppointmentRepository appointmentRepository = mock(AppointmentRepository.class);
        User assignedDoctorUser = User.builder().id(1L).build();
        User otherDoctorUser = User.builder().id(2L).build();
        Doctor assignedDoctor = Doctor.builder().user(assignedDoctorUser).build();
        Appointment appointment = Appointment.builder().id(10L).doctor(assignedDoctor).build();
        when(appointmentRepository.findById(10L)).thenReturn(Optional.of(appointment));

        AppointmentService service = new AppointmentService(
                appointmentRepository,
                mock(PatientRepository.class),
                mock(DoctorRepository.class),
                mock(DoctorService.class),
                mock(PatientService.class));

        AppException error = assertThrows(
                AppException.class,
                () -> service.markCompleted(10L, otherDoctorUser));

        assertEquals(403, error.getStatus().value());
        verify(appointmentRepository, never()).save(any());
    }

    @Test
    void assignedDoctorCanCompleteAppointment() {
        AppointmentRepository appointmentRepository = mock(AppointmentRepository.class);
        User doctorUser = User.builder().id(1L).build();
        Doctor doctor = Doctor.builder().user(doctorUser).build();
        Appointment appointment = Appointment.builder().id(10L).doctor(doctor).build();
        when(appointmentRepository.findById(10L)).thenReturn(Optional.of(appointment));

        AppointmentService service = new AppointmentService(
                appointmentRepository,
                mock(PatientRepository.class),
                mock(DoctorRepository.class),
                mock(DoctorService.class),
                mock(PatientService.class));

        service.markCompleted(10L, doctorUser);

        assertEquals(com.hms.enums.AppointmentStatus.completed, appointment.getStatus());
        verify(appointmentRepository).save(appointment);
    }
}
