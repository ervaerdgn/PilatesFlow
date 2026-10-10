package com.erva.pilatesflow.controller;

import com.erva.pilatesflow.entity.Exercise;
import com.erva.pilatesflow.service.ExerciseService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exercises")
@CrossOrigin(origins = "http://localhost:5173")
public class ExerciseController {

    private final ExerciseService exerciseService;

    public ExerciseController(ExerciseService exerciseService) {
        this.exerciseService = exerciseService;
    }

    @PostMapping("/filter")
    public List<Exercise> filterExercises(@RequestBody FilterRequest request) {
        return exerciseService.getFilteredExercises(request.getGender(), request.getBodyPart());
    }
    public static class FilterRequest {
        private String gender;
        private String bodyPart;

        public String getGender() { return gender; }
        public void setGender(String gender) { this.gender = gender; }
        public String getBodyPart() { return bodyPart; }
        public void setBodyPart(String bodyPart) { this.bodyPart = bodyPart; }
    }
}