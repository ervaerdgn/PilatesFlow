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

        return userRepository.save(user);
    }

    public User loginUser(String firstName, String lastName, String password) {
        Optional<User> foundUser = userRepository.findByFirstNameAndLastName(firstName, lastName);

        if (foundUser.isPresent() && foundUser.get().getPassword().equals(password)) {
            return foundUser.get();
        }
        return null;
    }
}