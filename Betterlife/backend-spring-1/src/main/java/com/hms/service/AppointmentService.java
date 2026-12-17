package com.hms.service;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;
import java.time.LocalDate;
import java.time.OffsetDateTime;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.hms.dto.request.CreateAppointmentRequest;
import com.hms.dto.response.AppointmentDto;
import com.hms.dto.response.MessageResponse;
import com.hms.entity.Appointment;
import com.hms.entity.Doctor;
import com.hms.entity.Patient;
import com.hms.entity.User;
import com.hms.enums.AppointmentStatus;
import com.hms.exception.AppException;
import com.hms.repository.AppointmentRepository;
import com.hms.repository.DoctorRepository;
import com.hms.repository.PatientRepository;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final DoctorService doctorService;
    private final PatientService patientService;

    public AppointmentService(AppointmentRepository appointmentRepository, PatientRepository patientRepository, DoctorRepository doctorRepository, DoctorService doctorService, PatientService patientService) {
        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
        this.doctorService = doctorService;
        this.patientService = patientService;
    }

    private AppointmentDto toDto(Appointment a, boolean includePatient) {
        return AppointmentDto.builder()
                ._id(String.valueOf(a.getId()))
                .status(a.getStatus().name())
                .appointmentDate(a.getAppointmentDate())
                .date(a.getAppointmentDate())
                .timeSlot(a.getTimeSlot())
                .doctorId(doctorService.toDto(a.getDoctor()))
                .patientId(includePatient ? patientService.toDto(a.getPatient()) : null)
                .build();
    }

    @Transactional
    public AppointmentDto createAppointment(CreateAppointmentRequest req, User currentUser) {
        if (req.getDoctorId() == null) {
            throw AppException.badRequest("doctorId is required");
        }
        OffsetDateTime appointmentDate = req.getParsedAppointmentDate();
        if (appointmentDate == null) {
            throw AppException.badRequest("Invalid appointment date");
        }
        if (appointmentDate.toLocalDate().isBefore(LocalDate.now())) {
            throw AppException.badRequest("Appointment date cannot be in the past");
        }

        Patient patient = patientRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> AppException.notFound("Patient profile not found"));

        Doctor doctor = doctorRepository.findById(req.getDoctorId())
                .filter(d -> d.getUser().isActive())
                .orElseThrow(() -> AppException.notFound("Doctor not found"));

        String requestedDay = appointmentDate.toLocalDate().getDayOfWeek().name();
        List<String> availableDays = doctor.getAvailableDays() != null && !doctor.getAvailableDays().isBlank()
                ? Arrays.asList(doctor.getAvailableDays().split(","))
                : List.of();

        boolean doctorAvailable = availableDays.stream()
                .map(String::trim)
                .map(String::toUpperCase)
                .anyMatch(d -> d.equals(requestedDay));

        if (!doctorAvailable) {
            throw AppException.badRequest("Doctor is not available on " + requestedDay);
        }

        Appointment appointment = Appointment.builder()
                .patient(patient)
                .doctor(doctor)
                .status(AppointmentStatus.booked)
                .appointmentDate(appointmentDate)
                .timeSlot(req.getTimeSlot() != null ? req.getTimeSlot() : "10:00 AM")
                .build();

        appointment = appointmentRepository.save(appointment);

        return AppointmentDto.builder()
                ._id(String.valueOf(appointment.getId()))
                .status(appointment.getStatus().name())
                .appointmentDate(appointment.getAppointmentDate())
                .date(appointment.getAppointmentDate())
                .timeSlot(appointment.getTimeSlot())
                .patientId(patientService.toDto(patient))
                .doctorId(doctorService.toDto(doctor))
                .build();
    }

    public List<AppointmentDto> getMyAppointments(User currentUser) {
        Patient patient = patientRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> AppException.notFound("Patient profile not found"));
        return appointmentRepository.findByPatientOrderByIdDesc(patient).stream()
                .map(a -> toDto(a, false))
                .collect(Collectors.toList());
    }

    public List<AppointmentDto> getDoctorAppointments(User currentUser) {
        Doctor doctor = doctorRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> AppException.notFound("Doctor profile not found"));
        return appointmentRepository.findByDoctorOrderByIdDesc(doctor).stream()
                .map(a -> toDto(a, true))
                .collect(Collectors.toList());
    }

    @Transactional
    public MessageResponse markCompleted(Long appointmentId, User currentUser) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> AppException.notFound("Appointment not found"));
        if (!appointment.getDoctor().getUser().getId().equals(currentUser.getId())) {
            throw AppException.forbidden("Access denied");
        }
        appointment.setStatus(AppointmentStatus.completed);
        appointmentRepository.save(appointment);
        return MessageResponse.builder().message("Appointment marked as completed").build();
    }
}
