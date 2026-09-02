package com.erva.pilatesflow.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;

@Entity
@Table(name = "Health.Conditions")
@Data
public class HealthCondition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne
    @JoinColumn(name = "UserID", nullable = false)
    private User User;
    private String BodyPart;
    private String ConditionDescription;
    private LocalDate ReportDate;
    private boolean IsActive = true;
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
}