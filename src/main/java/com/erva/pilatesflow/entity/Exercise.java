package com.erva.pilatesflow.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "exercises")
public class Exercise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String targetPart;
    private String targetGender;
    private String description;

    public Exercise() {
    }

    public Exercise(String name, String targetPart, String targetGender, String description) {
        this.name = name;
        this.targetPart = targetPart;
        this.targetGender = targetGender;
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getTargetGender() {
        return targetGender;
    }

    public void setTargetGender(String targetGender) {
        this.targetGender = targetGender;
    }

    public String getTargetPart() {
        return targetPart;
    }

    public void setTargetPart(String targetPart) {
        this.targetPart = targetPart;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
}
