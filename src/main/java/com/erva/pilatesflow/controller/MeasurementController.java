package com.erva.pilatesflow.controller;

import com.erva.pilatesflow.entity.Measurement;
import com.erva.pilatesflow.service.MeasurementService;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
@RequestMapping("/api/measurements")
public class MeasurementController {

    private final MeasurementService measurementService;

    public MeasurementController(MeasurementService measurementService) {
        this.measurementService = measurementService;
    }

    @PostMapping
    public Measurement addMeasurement(@RequestBody Measurement measurement) {
        return measurementService.saveMeasurement(measurement);
    }
}