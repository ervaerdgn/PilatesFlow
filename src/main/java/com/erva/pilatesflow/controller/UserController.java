package com.erva.pilatesflow.controller;
import java.util.List;
import com.erva.pilatesflow.entity.User;
import com.erva.pilatesflow.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody User updatedUser) {
        User saved = userService.updateUser(id, updatedUser);
        if (saved == null) {
            return ResponseEntity.status(404).body("Kullanıcı bulunamadı.");
        }
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
        String result = userService.resetPassword(
                request.get("firstName"),
                request.get("lastName"),
                request.get("recoveryPhone"),
                request.get("newPassword")
        );

        if ("NOT_FOUND".equals(result)) {
            return ResponseEntity.status(404).body("Bu isim ve soyisimde kayıtlı bir kullanıcı bulunamadı.");
        }
        if ("WRONG_PHONE".equals(result)) {
            return ResponseEntity.status(400).body("Kurtarıcı telefon numarasını yanlış girdiniz.");
        }
        return ResponseEntity.ok("Şifreniz başarıyla güncellendi! Yeni şifrenizle giriş yapabilirsiniz.");
    }
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        User savedUser = this.userService.registerUser(user);
        if (savedUser == null) {
            return ResponseEntity.status(409).body("Bu kullanıcı ismi daha önce kaydedildi. Lütfen başka bir isim ve soyisim seçiniz.");
        }
        return ResponseEntity.ok(savedUser);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {
        User user = userService.loginUser(
                loginRequest.getFirstName(),
                loginRequest.getLastName(),
                loginRequest.getPassword()
        );

        if (user == null) {
            if (userService.userExists(loginRequest.getFirstName(), loginRequest.getLastName())) {
                return ResponseEntity.status(401).body("Şifreyi yanlış girdiniz.");
            }
            return ResponseEntity.status(401).body("Daha önce kayıt oluşturmadınız. Lütfen yeni bir kayıt oluşturunuz.");
        }

        return ResponseEntity.ok(user);
    }
    @GetMapping("/names")
    public List<String> getRegisteredUserNames() {
        return userService.getAllUserNames();
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok("Kullanıcı kalıcı olarak silindi.");
    }
}