package com.emailviewer.service;

import com.emailviewer.model.Email;
import com.emailviewer.model.User;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.annotation.PostConstruct;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.UUID;

@Component
public class DataLoader {
    private final Map<String, User> users = new ConcurrentHashMap<>();
    private final Map<String, String> tokens = new ConcurrentHashMap<>();

    public Map<String, User> getUsers() { return users; }
    public Map<String, String> getTokens() { return tokens; }

    @PostConstruct
    public void load() throws Exception {
        ObjectMapper m = new ObjectMapper();
        InputStream is = getClass().getResourceAsStream("/users.json");
        if (is == null) {
            throw new RuntimeException("users.json not found in resources");
        }
        TypeReference<Map<String, User>> tr = new TypeReference<>(){};
        Map<String, User> map = m.readValue(is, tr);
        users.putAll(map);
        // ensure ids and timestamps
        for (User u : users.values()) {
            if (u.getEmails() == null) {
                u.setEmails(new HashMap<>());
            } else {
                for (String id : u.getEmails().keySet()) {
                    Email e  = u.getEmails().get(id);
                    if (e.getTimestamp() == 0) {
                        e.setTimestamp(System.currentTimeMillis());
                    }
                }
            }
        }
    }
}
