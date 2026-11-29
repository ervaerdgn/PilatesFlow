package com.erva.pilatesflow.repository;

import com.erva.pilatesflow.entity.HealthCondition;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface HealthConditionRepository extends JpaRepository<HealthCondition, Long> {
    List<HealthCondition> findByUserIdOrderByIdDesc(Long userId);
    void deleteByUserId(Long userId);
}