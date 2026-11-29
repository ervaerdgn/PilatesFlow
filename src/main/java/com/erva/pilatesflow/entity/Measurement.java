package com.erva.pilatesflow.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "user_measurements")
@Data
public class Measurement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private LocalDate measurementDate;
    private double weight;
    private double chest;
    private double waist;
    private double hip;
    private double rightArm;
    private double leftArm;
    private double rightLeg;
    private double leftLeg;
}