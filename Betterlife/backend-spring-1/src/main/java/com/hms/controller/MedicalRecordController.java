package com.hms.controller;

import com.hms.dto.request.CreateMedicalRecordRequest;
import com.hms.dto.response.MedicalRecordDto;
import com.hms.dto.response.MedicalRecordFileDto;
import com.hms.dto.response.MessageResponse;
import com.hms.security.HmsPrincipal;
import com.hms.service.MedicalRecordService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/medical-records")
public class MedicalRecordController {

    private final MedicalRecordService medicalRecordService;

    public MedicalRecordController(MedicalRecordService medicalRecordService) {
        this.medicalRecordService = medicalRecordService;
    }

    /** POST /api/medical-records — doctor creates record */
    @PostMapping
    @PreAuthorize("hasRole('doctor')")
    public ResponseEntity<Map<String, Object>> createRecord(
            @Valid @RequestBody CreateMedicalRecordRequest req,
            @AuthenticationPrincipal HmsPrincipal principal) throws IOException {
        MedicalRecordDto record = medicalRecordService.createMedicalRecord(req, principal.getUser());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Medical record added successfully", "record", record));
    }

    /** GET /api/medical-records/my — patient views own records */
    @GetMapping("/my")
    @PreAuthorize("hasRole('patient')")
    public ResponseEntity<List<MedicalRecordDto>> getMyRecords(
            @AuthenticationPrincipal HmsPrincipal principal) {
        return ResponseEntity.ok(medicalRecordService.getMyMedicalRecords(principal.getUser()));
    }

    /** GET /api/medical-records/history/:appointmentId — doctor views patient history */
    @GetMapping("/history/{appointmentId}")
    @PreAuthorize("hasRole('doctor')")
    public ResponseEntity<List<MedicalRecordDto>> getPatientHistory(
            @PathVariable Long appointmentId,
            @AuthenticationPrincipal HmsPrincipal principal) {
        return ResponseEntity.ok(
                medicalRecordService.getPatientHistoryForAppointment(appointmentId, principal.getUser()));
    }

    /** POST /api/medical-records/:recordId/files — doctor uploads file */
    @PostMapping("/{recordId}/files")
    @PreAuthorize("hasRole('doctor')")
    public ResponseEntity<Map<String, Object>> uploadFile(
            @PathVariable Long recordId,
            @RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal HmsPrincipal principal) throws IOException {
        MedicalRecordFileDto dto = medicalRecordService.uploadFile(recordId, file, principal.getUser());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "File uploaded successfully", "file", dto));
    }

    /** GET /api/medical-records/files/:fileId/download — patient or doctor downloads file */
    @GetMapping("/files/{fileId}/download")
    @PreAuthorize("hasAnyRole('patient','doctor')")
    public ResponseEntity<byte[]> downloadFile(
            @PathVariable Long fileId,
            @AuthenticationPrincipal HmsPrincipal principal) {
        return medicalRecordService.downloadFile(fileId, principal.getUser());
    }
}
