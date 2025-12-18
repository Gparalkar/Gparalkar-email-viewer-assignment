package com.emailviewer.model;

import java.util.Map;

public class User {
    private String email;
    private String password;
    private Map<String, Email> emails;

    public User() {}
    public User(String email, String password, Map<String, Email> emails) {
        this.email = email; this.password = password; this.emails = emails;
    }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    public Map<String, Email> getEmails() { return emails; }
    public void setEmails(Map<String, Email> emails) { this.emails = emails; }
}
