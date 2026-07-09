package com.hms.repository;

import com.hms.entity.Appointment;
import com.hms.entity.Doctor;
import com.hms.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatientOrderByIdDesc(Patient patient);
    List<Appointment> findByDoctorOrderByIdDesc(Doctor doctor);
    List<Appointment> findAllByOrderByIdDesc();
    boolean existsByDoctorAndPatient(Doctor doctor, Patient patient);
}
