package com.erva.pilatesflow.service;

import com.erva.pilatesflow.entity.User;
import com.erva.pilatesflow.repository.HealthConditionRepository;
import com.erva.pilatesflow.repository.MeasurementRepository;
import com.erva.pilatesflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final MeasurementRepository measurementRepository;
    private final HealthConditionRepository healthConditionRepository;

    public UserService(UserRepository userRepository,
                       MeasurementRepository measurementRepository,
                       HealthConditionRepository healthConditionRepository) {
        this.userRepository = userRepository;
        this.measurementRepository = measurementRepository;
        this.healthConditionRepository = healthConditionRepository;
    }

    public User registerUser(User user) {
        String cleanFirst = user.getFirstName().trim();
        String cleanLast = user.getLastName().trim();
        String cleanPass = user.getPassword().trim();
        String cleanPhone = user.getRecoveryPhone() != null ? user.getRecoveryPhone().trim() : "";

        if (userRepository.existsByCleanName(cleanFirst, cleanLast)) {
            return null;
        }

        user.setFirstName(cleanFirst);
        user.setLastName(cleanLast);
        user.setPassword(cleanPass);
        user.setRecoveryPhone(cleanPhone);
        return userRepository.save(user);
    }

    public User loginUser(String firstName, String lastName, String password) {
        List<User> users = userRepository.findByCleanNameAndPassword(firstName, lastName, password);
        return users.isEmpty() ? null : users.get(0);
    }

    public boolean userExists(String firstName, String lastName) {
        return userRepository.existsByCleanName(firstName, lastName);
    }

    public List<String> getAllUserNames() {
        return userRepository.findAll().stream()
                .map(user -> (user.getFirstName().trim() + " " + user.getLastName().trim()).toLowerCase())
                .distinct()
                .toList();
    }

    public User updateUser(Long id, User updatedInfo) {
        User existing = userRepository.findById(id).orElse(null);
        if (existing == null) return null;

        if (updatedInfo.getFirstName() != null && !updatedInfo.getFirstName().trim().isEmpty()) {
            existing.setFirstName(updatedInfo.getFirstName().trim());
        }
        if (updatedInfo.getLastName() != null && !updatedInfo.getLastName().trim().isEmpty()) {
            existing.setLastName(updatedInfo.getLastName().trim());
        }
        if (updatedInfo.getPassword() != null && !updatedInfo.getPassword().trim().isEmpty()) {
            existing.setPassword(updatedInfo.getPassword().trim());
        }
        if (updatedInfo.getRecoveryPhone() != null && !updatedInfo.getRecoveryPhone().trim().isEmpty()) {
            existing.setRecoveryPhone(updatedInfo.getRecoveryPhone().trim());
        }

        return userRepository.save(existing);
    }

    public String resetPassword(String firstName, String lastName, String recoveryPhone, String newPassword) {
        List<User> users = userRepository.findByCleanName(firstName, lastName);
        if (users.isEmpty()) {
            return "NOT_FOUND";
        }
        User user = users.get(0);
        if (user.getRecoveryPhone() == null || !user.getRecoveryPhone().trim().equals(recoveryPhone.trim())) {
            return "WRONG_PHONE";
        }

        user.setPassword(newPassword.trim());
        userRepository.save(user);
        return "OK";
    }

    @Transactional
    public void deleteUser(Long id) {
        measurementRepository.deleteByUserId(id);
        healthConditionRepository.deleteByUserId(id);
        userRepository.deleteById(id);
    }
}