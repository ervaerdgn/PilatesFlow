package com.erva.pilatesflow.repository;

import com.erva.pilatesflow.entity.Exercise;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ExerciseRepository extends JpaRepository<Exercise, Long> {

    List<Exercise> findByTargetGenderAndTargetPart(String targetGender, String targetPart);
}