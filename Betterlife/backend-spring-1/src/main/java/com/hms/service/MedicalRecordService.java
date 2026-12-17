package com.hms.service;

import com.hms.dto.request.CreateMedicalRecordRequest;
import com.hms.dto.response.MedicalRecordDto;
import com.hms.dto.response.MedicalRecordFileDto;
import com.hms.dto.response.MessageResponse;
import com.hms.entity.*;
import com.hms.exception.AppException;
import com.hms.repository.*;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MedicalRecordService {

    private final MedicalRecordRepository medicalRecordRepository;
    private final MedicalRecordFileRepository medicalRecordFileRepository;
    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final PatientRepository patientRepository;
    private final DoctorService doctorService;

    public MedicalRecordService(MedicalRecordRepository medicalRecordRepository, MedicalRecordFileRepository medicalRecordFileRepository, AppointmentRepository appointmentRepository, DoctorRepository doctorRepository, PatientRepository patientRepository, DoctorService doctorService) {
        this.medicalRecordRepository = medicalRecordRepository;
        this.medicalRecordFileRepository = medicalRecordFileRepository;
        this.appointmentRepository = appointmentRepository;
        this.doctorRepository = doctorRepository;
        this.patientRepository = patientRepository;
        this.doctorService = doctorService;
    }

    private MedicalRecordDto toDto(MedicalRecord mr) {
        List<MedicalRecordFileDto> fileDtos = mr.getFiles().stream()
                .map(f -> MedicalRecordFileDto.builder()
                        .id(String.valueOf(f.getId()))
                        .originalName(f.getOriginalName())
                        .mimeType(f.getMimeType())
                        .size(f.getFileSize())
                        .createdAt(f.getCreatedAt())
                        .build())
                .collect(Collectors.toList());

        return MedicalRecordDto.builder()
                ._id(String.valueOf(mr.getId()))
                .appointmentId(String.valueOf(mr.getAppointment().getId()))
                .diagnosis(mr.getDiagnosis())
                .prescription(mr.getPrescription())
                .notes(mr.getNotes())
                .createdAt(mr.getCreatedAt())
                .files(fileDtos)
                .doctorId(doctorService.toDto(mr.getDoctor()))
                .build();
    }

    @Transactional
    public MedicalRecordDto createMedicalRecord(CreateMedicalRecordRequest req, User currentUser) {
        Appointment appointment = appointmentRepository.findById(req.getAppointmentId())
                .orElseThrow(() -> AppException.notFound("Appointment not found"));

        Doctor doctor = doctorRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> AppException.notFound("Doctor profile not found"));

        if (!appointment.getDoctor().getId().equals(doctor.getId())) {
            throw AppException.forbidden("Access denied");
        }

        MedicalRecord record = MedicalRecord.builder()
                .appointment(appointment)
                .doctor(doctor)
                .patient(appointment.getPatient())
                .diagnosis(req.getDiagnosis())
                .prescription(req.getPrescription())
                .notes(req.getNotes())
                .build();

        record = medicalRecordRepository.save(record);
        return toDto(record);
    }

    @Transactional(readOnly = true)
    public List<MedicalRecordDto> getMyMedicalRecords(User currentUser) {
        Patient patient = patientRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> AppException.notFound("Patient profile not found"));
        return medicalRecordRepository.findByPatientWithFilesOrderByIdDesc(patient).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public MedicalRecordFileDto uploadFile(Long recordId, MultipartFile file, User currentUser) throws IOException {
        if (file == null || file.isEmpty()) {
            throw AppException.badRequest("No file uploaded");
        }

        Doctor doctor = doctorRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> AppException.notFound("Doctor profile not found"));

        MedicalRecord record = medicalRecordRepository.findByIdAndDoctorId(recordId, doctor.getId())
                .orElseThrow(() -> AppException.forbidden("Access denied"));

        MedicalRecordFile mrFile = MedicalRecordFile.builder()
                .medicalRecord(record)
                .uploadedByDoctor(doctor)
                .originalName(file.getOriginalFilename())
                .fileData(file.getBytes())
                .mimeType(file.getContentType())
                .fileSize(file.getSize())
                .build();

        mrFile = medicalRecordFileRepository.save(mrFile);

        return MedicalRecordFileDto.builder()
                .id(String.valueOf(mrFile.getId()))
                .originalName(mrFile.getOriginalName())
                .mimeType(mrFile.getMimeType())
                .size(mrFile.getFileSize())
                .createdAt(mrFile.getCreatedAt())
                .build();
    }

    @Transactional(readOnly = true)
    public List<MedicalRecordDto> getPatientHistoryForAppointment(Long appointmentId, User currentUser) {
        Doctor doctor = doctorRepository.findByUserId(currentUser.getId())
                .orElseThrow(() -> AppException.notFound("Doctor profile not found"));

        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> AppException.notFound("Appointment not found"));

        if (!appointment.getDoctor().getId().equals(doctor.getId())) {
            throw AppException.forbidden("Access denied");
        }

        return medicalRecordRepository.findByPatientWithFilesOrderByIdDesc(appointment.getPatient()).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ResponseEntity<byte[]> downloadFile(Long fileId, User currentUser) {
        MedicalRecordFile file = medicalRecordFileRepository.findById(fileId)
                .orElseThrow(() -> AppException.notFound("File not found"));

        MedicalRecord record = file.getMedicalRecord();
        Patient patient = record.getPatient();
        Doctor uploadingDoctor = file.getUploadedByDoctor();

        // Access check
        String role = currentUser.getRole().name();
        if ("patient".equals(role)) {
            if (!patient.getUser().getId().equals(currentUser.getId())) {
                throw AppException.forbidden("Access denied");
            }
        } else if ("doctor".equals(role)) {
            boolean isAuthor = uploadingDoctor.getUser().getId().equals(currentUser.getId());
            if (!isAuthor) {
                Doctor currentDoctor = doctorRepository.findByUserId(currentUser.getId())
                        .orElseThrow(() -> AppException.forbidden("Access denied"));
                boolean hasRelation = appointmentRepository.existsByDoctorAndPatient(currentDoctor, patient);
                if (!hasRelation) {
                    throw AppException.forbidden("Access denied");
                }
            }
        }

        if (file.getFileData() == null) {
            throw AppException.notFound("File data not available");
        }

        String safeName = (file.getOriginalName() != null ? file.getOriginalName() : "attachment")
                .replaceAll("[\\r\\n]", " ")
                .replaceAll("[/\\\\]", "_")
                .replace("\"", "");

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + safeName + "\"")
                .contentType(MediaType.parseMediaType(
                        file.getMimeType() != null ? file.getMimeType() : "application/octet-stream"))
                .body(file.getFileData());
    }
}
