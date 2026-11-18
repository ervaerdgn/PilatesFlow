package com.erva.pilatesflow.repository;

import com.erva.pilatesflow.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    boolean existsByFirstNameAndLastName(String firstName, String lastName);
    Optional<User> findFirstByFirstNameAndLastNameAndPassword(String firstName, String lastName, String password);
    Optional<User> findByFirstNameAndLastName(String firstName, String lastName);
}