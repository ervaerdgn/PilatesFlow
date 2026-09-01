package com.erva.pilatesflow.service;

import com.erva.pilatesflow.entity.HealthCondition;
import com.erva.pilatesflow.repository.HealthConditionRepository;
import org.springframework.stereotype.Service;

@Service
public class HealthConditionService {

    private final HealthConditionRepository healthConditionRepository;

    public HealthConditionService(HealthConditionRepository healthConditionRepository) {
        this.healthConditionRepository = healthConditionRepository;
    }
    public HealthCondition saveHealthCondition(HealthCondition condition) {
        return healthConditionRepository.save(condition);
    }
}