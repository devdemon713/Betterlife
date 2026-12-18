package com.hms.controller;

import com.hms.dto.request.CreateDoctorRequest;
import com.hms.dto.response.DoctorDto;
import com.hms.dto.response.MessageResponse;
import jakarta.validation.Valid;
import com.hms.enums.UserRole;
import com.hms.exception.AppException;
import com.hms.security.HmsPrincipal;
import com.hms.service.DoctorService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    /** POST /api/doctors/create — create new user+doctor (admin only) */
    @PostMapping("/create")
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<Map<String, Object>> createDoctorWithUser(@Valid @RequestBody CreateDoctorRequest req) {
        DoctorDto doctor = doctorService.createDoctorWithUser(req);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Doctor created successfully", "doctor", doctor));
    }

    /** GET /api/doctors — get active doctors (admin, patient, doctor) */
    @GetMapping
    @PreAuthorize("hasAnyRole('admin','patient','doctor')")
    public ResponseEntity<List<DoctorDto>> getDoctors(
            @RequestParam(value = "inactive", defaultValue = "false") boolean inactive,
            @AuthenticationPrincipal HmsPrincipal principal) {
        if (inactive && principal.getUser().getRole() != UserRole.admin) {
            throw AppException.forbidden("Access denied");
        }
        if (inactive) {
            return ResponseEntity.ok(doctorService.getInactiveDoctors());
        }
        return ResponseEntity.ok(doctorService.getActiveDoctors());
    }

    /** GET /api/doctors/all — get every doctor profile, including inactive profiles (admin only) */
    @GetMapping("/all")
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<List<DoctorDto>> getAllDoctors() {
        return ResponseEntity.ok(doctorService.getAllDoctors());
    }

    /** GET /api/doctors/inactive — get inactive doctors (admin only) */
    @GetMapping("/inactive")
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<List<DoctorDto>> getInactiveDoctors() {
        return ResponseEntity.ok(doctorService.getInactiveDoctors());
    }

    /** PUT /api/doctors/:id/deactivate */
    @PutMapping("/{id}/deactivate")
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<MessageResponse> deactivateDoctor(@PathVariable Long id) {
        return ResponseEntity.ok(doctorService.deactivateDoctor(id));
    }

    /** PUT /api/doctors/:id/restore */
    @PutMapping("/{id}/restore")
    @PreAuthorize("hasRole('admin')")
    public ResponseEntity<MessageResponse> restoreDoctor(@PathVariable Long id) {
        return ResponseEntity.ok(doctorService.restoreDoctor(id));
    }
}
