package com.erva.pilatesflow.repository;

import com.erva.pilatesflow.entity.Measurement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MeasurementRepository extends JpaRepository<Measurement, Long> {
    List<Measurement> findByUserIdOrderByMeasurementDateDesc(Long userId);
    void deleteByUserId(Long userId);
}