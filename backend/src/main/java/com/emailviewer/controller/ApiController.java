package com.emailviewer.controller;

import com.emailviewer.model.ComposeRequest;
import com.emailviewer.model.Email;
import com.emailviewer.model.LoginRequest;
import com.emailviewer.model.User;
import com.emailviewer.service.AuthService;
import com.emailviewer.service.DataLoader;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class ApiController {
    private final AuthService authService;
    private final DataLoader dataLoader;

    public ApiController(AuthService authService, DataLoader dataLoader) {
        this.authService = authService;
        this.dataLoader = dataLoader;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest req) {
        String token = authService.login(req.getEmail(), req.getPassword());
        if (token == null) {
            return ResponseEntity.status(401).body(Collections.singletonMap("error", "invalid"));
        }
        return ResponseEntity.ok(Map.of("token", token, "email", req.getEmail()));
    }

    private String getEmailFromHeader(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) return null;
        String token = authHeader.substring(7);
        return authService.getEmailForToken(token);
    }

    @GetMapping("/emails")
    public ResponseEntity<?> listEmails(@RequestHeader(value = "Authorization", required = false) String auth) {
        String email = getEmailFromHeader(auth);
        if (email == null) {
            return ResponseEntity.status(401).body(Collections.singletonMap("error","unauthorized"));
        }
        User user = dataLoader.getUsers().get(email);
        if (user == null) {
            return ResponseEntity.ok(Collections.emptyList());
        }
        return ResponseEntity.ok(user.getEmails().values());
    }

    @GetMapping("/emails/{id}")
    public ResponseEntity<?> getEmail(@PathVariable String id, @RequestHeader(value = "Authorization", required = false) String auth) {
        String email = getEmailFromHeader(auth);
        if (email == null) {
            return ResponseEntity.status(401).body(Collections.singletonMap("error","unauthorized"));
        }
        for (User user : dataLoader.getUsers().values()) {
            for (Email emailItem : user.getEmails().values()) {
                if (id.equals(emailItem.getId())) {
                    return ResponseEntity.ok(emailItem);
                }
            }
        }
        return ResponseEntity.status(404).body(Collections.singletonMap("error","not_found"));
    }

    @PostMapping("/compose")
    public ResponseEntity<?> compose(@RequestBody ComposeRequest req, @RequestHeader(value = "Authorization", required = false) String auth) {
        String fromEmail = getEmailFromHeader(auth);
        if (fromEmail == null) {
            return ResponseEntity.status(401).body(Collections.singletonMap("error","unauthorized"));
        }
        String id = UUID.randomUUID().toString();
        Email email = new Email(id, req.getFrom(), req.getTo(), req.getSubject(), req.getBody(), System.currentTimeMillis());
        Map<String, User> users = dataLoader.getUsers();
        User rec = users.get(req.getTo());
        rec.getEmails().put(UUID.randomUUID().toString(), email);
        User sender = users.get(req.getFrom());
        if (sender != null) {
            sender.getEmails().put(UUID.randomUUID().toString(), email);
        }
        return ResponseEntity.ok(Collections.singletonMap("status","sent"));
    }
}
