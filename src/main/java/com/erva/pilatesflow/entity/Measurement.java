package com.erva.pilatesflow.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "Measurements")
@Data
public class Measurement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long ID;

    @ManyToOne
    @JoinColumn(name = "UserID", nullable = false)
    private User user;

    private LocalDate measurementDate;
    private double weight;
    private double FatPercentage;
    private double MusclePercentage;
    private double RightArm;
    private double LeftArm;
    private double Waist;
    private double Chest;
    private double RightLeg;
    private double LeftLeg;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User User;

}