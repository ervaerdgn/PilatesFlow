package com.erva.pilatesflow.controller;

import com.erva.pilatesflow.entity.HealthCondition;
import com.erva.pilatesflow.service.HealthConditionService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api/health-conditions")
public class HealthConditionController {

    private final HealthConditionService healthConditionService;

    public HealthConditionController(HealthConditionService healthConditionService) {
        this.healthConditionService = healthConditionService;
    }

    @PostMapping
    public HealthCondition addCondition(@RequestBody HealthCondition condition) {
        return healthConditionService.saveCondition(condition);
    }

    @GetMapping("/user/{userId}")
    public List<HealthCondition> getUserConditions(@PathVariable Long userId) {
        return healthConditionService.getConditionsByUserId(userId);
    }

    @DeleteMapping("/{id}")
    public void deleteCondition(@PathVariable Long id) {
        healthConditionService.deleteCondition(id);
    }
}