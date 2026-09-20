package com.erva.pilatesflow.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/exercises")
@CrossOrigin(origins = "http://localhost:5173")
public class ExerciseController {
    @PostMapping
    public String receiveExerciseRequest(@RequestBody ExerciseRequest request) {
        System.out.println("Seçilen Cinsiyet: " + request.gender());
        System.out.println("Seçilen Bölge: " + request.bodyPart());
        System.out.println("--------------------------------------------------");

        return "İsteğiniz Spring Boot'a başarıyla ulaştı!";
    }
}

record ExerciseRequest(String gender, String bodyPart) {}
