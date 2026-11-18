package com.erva.pilatesflow.controller;

import com.erva.pilatesflow.entity.User;
import com.erva.pilatesflow.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        User savedUser = this.userService.registerUser(user);
        if (savedUser == null) {
            return ResponseEntity.status(409).body("Daha önce kayıt oldunuz. Lütfen giriş yapın ekranından giriş yapınız.");
        }
        return ResponseEntity.ok(savedUser);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {
        User loggedInUser = this.userService.loginUser(
                loginRequest.getFirstName(),
                loginRequest.getLastName(),
                loginRequest.getPassword()
        );
        if (loggedInUser == null) {
            return ResponseEntity.status(401).body("Daha önce kayıt oluşturmadınız. Lütfen yeni bir kayıt oluşturunuz.");
        }
        return ResponseEntity.ok(loggedInUser);
    }

}