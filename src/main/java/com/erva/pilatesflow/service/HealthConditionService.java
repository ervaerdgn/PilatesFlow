package com.erva.pilatesflow.service;

import com.erva.pilatesflow.entity.HealthCondition;
import com.erva.pilatesflow.repository.HealthConditionRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class HealthConditionService {

    private final HealthConditionRepository healthConditionRepository;

    public HealthConditionService(HealthConditionRepository healthConditionRepository) {
        this.healthConditionRepository = healthConditionRepository;
    }

    public HealthCondition saveCondition(HealthCondition condition) {
        return healthConditionRepository.save(condition);
    }

    public List<HealthCondition> getConditionsByUserId(Long userId) {
        return healthConditionRepository.findByUserIdOrderByIdDesc(userId);
    }

    public void deleteCondition(Long id) {
        healthConditionRepository.deleteById(id);
    }
}