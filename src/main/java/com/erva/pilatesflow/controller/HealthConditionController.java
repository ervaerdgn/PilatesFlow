package com.erva.pilatesflow.controller;

import com.erva.pilatesflow.entity.HealthCondition;
import com.erva.pilatesflow.service.HealthConditionService;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
@RequestMapping("/api/conditions")
public class HealthConditionController {

    private final HealthConditionService healthConditionService;

    public HealthConditionController(HealthConditionService healthConditionService) {
        this.healthConditionService = healthConditionService;
    }

    @PostMapping
    public HealthCondition addHealthCondition(@RequestBody HealthCondition condition) {
        return healthConditionService.saveHealthCondition(condition);
    }
}