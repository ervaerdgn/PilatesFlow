package com.erva.pilatesflow.service;

import com.erva.pilatesflow.entity.User;
import com.erva.pilatesflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User registerUser(User user) {
        if (userRepository.existsByFirstNameAndLastName(user.getFirstName(), user.getLastName())) {
            return null;
        }
        return userRepository.save(user);
    }

    public User loginUser(String firstName, String lastName, String password) {
        return userRepository
                .findFirstByFirstNameAndLastNameAndPassword(firstName, lastName, password)
                .orElse(null);
    }

}