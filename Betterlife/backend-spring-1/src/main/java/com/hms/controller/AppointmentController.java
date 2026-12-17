package com.hms.controller;

import com.hms.dto.request.CreateAppointmentRequest;
import com.hms.dto.response.AppointmentDto;
import com.hms.dto.response.MessageResponse;
import com.hms.security.HmsPrincipal;
import com.hms.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {
    
    
    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    /** POST /api/appointments — patient books appointment */
    @PostMapping
    @PreAuthorize("hasRole('patient')")
    public ResponseEntity<AppointmentDto> createAppointment(
            @Valid @RequestBody CreateAppointmentRequest req,
            @AuthenticationPrincipal HmsPrincipal principal) {
        AppointmentDto dto = appointmentService.createAppointment(req, principal.getUser());
        return ResponseEntity.status(HttpStatus.CREATED).body(dto);
    }

    /** GET /api/appointments/my — patient's own appointments */
    @GetMapping("/my")
    @PreAuthorize("hasRole('patient')")
    public ResponseEntity<List<AppointmentDto>> getMyAppointments(
            @AuthenticationPrincipal HmsPrincipal principal) {
        return ResponseEntity.ok(appointmentService.getMyAppointments(principal.getUser()));
    }

    /** GET /api/appointments/doctor — doctor's appointments */
    @GetMapping("/doctor")
    @PreAuthorize("hasRole('doctor')")
    public ResponseEntity<List<AppointmentDto>> getDoctorAppointments(
            @AuthenticationPrincipal HmsPrincipal principal) {
        return ResponseEntity.ok(appointmentService.getDoctorAppointments(principal.getUser()));
    }

    /** PUT /api/appointments/:appointmentId/complete */
    @PutMapping("/{appointmentId}/complete")
    @PreAuthorize("hasRole('doctor')")
    public ResponseEntity<MessageResponse> markCompleted(
            @PathVariable Long appointmentId,
            @AuthenticationPrincipal HmsPrincipal principal) {
        return ResponseEntity.ok(appointmentService.markCompleted(appointmentId, principal.getUser()));
    }
}
