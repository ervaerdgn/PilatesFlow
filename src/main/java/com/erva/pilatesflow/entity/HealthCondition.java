package com.erva.pilatesflow.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "user_health_history")
@Data
public class HealthCondition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private String recordDate;
    private String bodyPart;
    private String exerciseTitle;

}