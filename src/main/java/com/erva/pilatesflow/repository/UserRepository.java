package com.erva.pilatesflow.repository;

import com.erva.pilatesflow.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {

    @Query("SELECT COUNT(u) > 0 FROM User u WHERE LOWER(TRIM(u.firstName)) = LOWER(TRIM(:firstName)) AND LOWER(TRIM(u.lastName)) = LOWER(TRIM(:lastName))")
    boolean existsByCleanName(@Param("firstName") String firstName, @Param("lastName") String lastName);

    @Query("SELECT u FROM User u WHERE LOWER(TRIM(u.firstName)) = LOWER(TRIM(:firstName)) AND LOWER(TRIM(u.lastName)) = LOWER(TRIM(:lastName)) AND TRIM(u.password) = TRIM(:password) ORDER BY u.id ASC")
    List<User> findByCleanNameAndPassword(@Param("firstName") String firstName, @Param("lastName") String lastName, @Param("password") String password);

    @Query("SELECT u FROM User u WHERE LOWER(TRIM(u.firstName)) = LOWER(TRIM(:firstName)) AND LOWER(TRIM(u.lastName)) = LOWER(TRIM(:lastName)) ORDER BY u.id ASC")
    List<User> findByCleanName(@Param("firstName") String firstName, @Param("lastName") String lastName);
}