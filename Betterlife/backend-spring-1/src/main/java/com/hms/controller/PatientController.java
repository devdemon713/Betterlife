package com.hms.controller;

import com.hms.dto.request.CreatePatientRequest;
import com.hms.dto.response.MessageResponse;
import com.hms.dto.response.PatientDto;
import com.hms.service.PatientService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    private final PatientService patientService;

    public PatientController(PatientService patientService) {
        this.patientService = patientService;
    }

    @PostMapping
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<Map<String, Object>> createPatient(@Valid @RequestBody CreatePatientRequest req) {
        PatientDto patient = patientService.createPatient(req);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Patient created successfully", "patient", patient));
    }

    @GetMapping
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<List<PatientDto>> getPatients(
            @RequestParam(value = "inactive", defaultValue = "false") boolean inactive) {
        if (inactive) {
            return ResponseEntity.ok(patientService.getInactivePatients());
        }
        return ResponseEntity.ok(patientService.getActivePatients());
    }

    @PutMapping("/{id}/deactivate")
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<MessageResponse> deactivatePatient(@PathVariable Long id) {
        return ResponseEntity.ok(patientService.deactivatePatient(id));
    }

    @PutMapping("/{id}/restore")
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<MessageResponse> restorePatient(@PathVariable Long id) {
        return ResponseEntity.ok(patientService.restorePatient(id));
    }
}
