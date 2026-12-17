package com.hms.service;

import com.hms.entity.Appointment;
import com.hms.entity.Doctor;
import com.hms.entity.User;
import com.hms.dto.request.CreateMedicalRecordRequest;
import com.hms.exception.AppException;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.DoctorRepository;
import com.hms.repository.MedicalRecordFileRepository;
import com.hms.repository.MedicalRecordRepository;
import com.hms.repository.PatientRepository;
import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.*;

class MedicalRecordServiceTest {

    @Test
    void doctorCannotCreateRecordForAnotherDoctorsAppointment() {
        User assignedDoctorUser = User.builder().id(1L).build();
        User currentDoctorUser = User.builder().id(2L).build();
        Doctor assignedDoctor = Doctor.builder().id(11L).user(assignedDoctorUser).build();
        Doctor currentDoctor = Doctor.builder().id(12L).user(currentDoctorUser).build();
        Appointment appointment = Appointment.builder().id(20L).doctor(assignedDoctor).build();

        AppointmentRepository appointmentRepository = mock(AppointmentRepository.class);
        DoctorRepository doctorRepository = mock(DoctorRepository.class);
        MedicalRecordRepository medicalRecordRepository = mock(MedicalRecordRepository.class);
        when(appointmentRepository.findById(20L)).thenReturn(Optional.of(appointment));
        when(doctorRepository.findByUserId(currentDoctorUser.getId())).thenReturn(Optional.of(currentDoctor));

        MedicalRecordService service = new MedicalRecordService(
                medicalRecordRepository,
                mock(MedicalRecordFileRepository.class),
                appointmentRepository,
                doctorRepository,
                mock(PatientRepository.class),
                mock(DoctorService.class));

        CreateMedicalRecordRequest request = new CreateMedicalRecordRequest();
        request.setAppointmentId(20L);
        AppException error = assertThrows(
                AppException.class,
                () -> service.createMedicalRecord(request, currentDoctorUser));

        assertEquals(403, error.getStatus().value());
        verify(medicalRecordRepository, never()).save(any());
    }
}
