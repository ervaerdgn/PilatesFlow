package com.erva.pilatesflow.service;

import com.erva.pilatesflow.entity.Exercise;
import com.erva.pilatesflow.repository.ExerciseRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ExerciseService {

    private final ExerciseRepository exerciseRepository;
    public ExerciseService(ExerciseRepository exerciseRepository) {
        this.exerciseRepository = exerciseRepository;
    }

    public List<Exercise> getFilteredExercises(String targetGender, String targetPart) {

        return exerciseRepository.findByTargetGenderAndTargetPart(targetGender, targetPart);
    }
}