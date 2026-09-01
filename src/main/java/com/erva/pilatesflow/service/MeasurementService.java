package com.erva.pilatesflow.service;

import com.erva.pilatesflow.entity.Measurement;
import com.erva.pilatesflow.repository.MeasurementRepository;
import org.springframework.stereotype.Service;

@Service
public class MeasurementService {

    private final MeasurementRepository measurementRepository;

    public MeasurementService(MeasurementRepository measurementRepository) {
        this.measurementRepository = measurementRepository;
    }

    public Measurement saveMeasurement(Measurement measurement) {
        return measurementRepository.save(measurement);
    }
}