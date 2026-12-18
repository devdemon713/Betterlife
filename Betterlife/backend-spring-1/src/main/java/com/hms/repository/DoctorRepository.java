package com.hms.repository;

import com.hms.entity.Doctor;
import com.hms.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
    Optional<Doctor> findByUser(User user);
    Optional<Doctor> findByUserId(Long userId);
    boolean existsByUserId(Long userId);
    List<Doctor> findAllByOrderByIdAsc();
    List<Doctor> findByUserIsActiveTrue();
    List<Doctor> findByUserIsActiveFalse();
}
