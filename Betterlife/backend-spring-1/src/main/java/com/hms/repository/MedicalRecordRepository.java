package com.hms.repository;

import com.hms.entity.MedicalRecord;
import com.hms.entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MedicalRecordRepository extends JpaRepository<MedicalRecord, Long> {
    List<MedicalRecord> findByPatientOrderByIdDesc(Patient patient);

    @Query("SELECT mr FROM MedicalRecord mr LEFT JOIN FETCH mr.files WHERE mr.patient = :patient ORDER BY mr.id DESC")
    List<MedicalRecord> findByPatientWithFilesOrderByIdDesc(@Param("patient") Patient patient);

    Optional<MedicalRecord> findByIdAndDoctorId(Long id, Long doctorId);
}
