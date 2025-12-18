package com.emailviewer.service;

import com.emailviewer.model.User;
import org.springframework.stereotype.Service;

import java.util.Map;
import java.util.UUID;

@Service
public class AuthService {
    private final DataLoader dataLoader;

    public AuthService(DataLoader dataLoader) {
        this.dataLoader = dataLoader;
    }

    public String login(String email, String password) {
        Map<String, User> users = dataLoader.getUsers();
        User u = users.get(email);
        if (u != null && u.getPassword() != null && u.getPassword().equals(password)) {
            String token = UUID.randomUUID().toString();
            dataLoader.getTokens().put(token, email);
            return token;
        }
        return null;
    }

    public String getEmailForToken(String token) {
        if (token == null) return null;
        return dataLoader.getTokens().get(token);
    }
}
