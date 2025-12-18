# Email Viewer Application – Developer Documentation

## 📌 Overview

The **Email Viewer Application** is a lightweight Java + Spring Boot project designed to demonstrate the basics of:

* User authentication (via **Spring Security – Basic Auth**)
* In-memory user and email loading via a startup data loader
* A minimal frontend built with **HTML, CSS, and JavaScript**
* REST API endpoints for viewing emails per logged-in user

This application can also be intentionally modified by the architect or senior engineer to introduce controlled bugs for Support Engineer assignment testing.

---

## 🧱 Application Architecture

```
┌──────────────────────────────┐
│          Frontend            │
│  HTML + CSS + JS (app.js)    │
└──────────────┬───────────────┘
               │ REST API Calls
┌──────────────┴───────────────┐
│        Spring Boot API       │
│  Controllers + Services      │
└──────────────┬───────────────┘
               │
┌──────────────┴───────────────┐
│       DataLoader Component   │
│ Loads in-memory Users/Emails │
└──────────────────────────────┘
```

---

## 🚀 How the Application Works

### **1. In-Memory Users**

The backend initializes a static list of users in `DataLoader.java`:

* `test1@test.com`
* `test2@test.com`
* `test3@test.com`

Each user has a password and unique email inbox.

### **2. In-Memory Email Store**

Emails for each user are also generated inside `DataLoader.java`.

Emails contain:

* ID
* Subject
* Body
* Timestamp

### **3. Authentication (Basic Auth)**

The backend uses **Spring Security Basic Auth**.
Every API request must include an `Authorization: Basic ....` header.

Authentication flow:

1. User enters email + password in login form.
2. `app.js` encodes credentials as Base64.
3. Sends request to backend.
4. Backend authenticates using `UserDetailsService`.

### **4. Email Fetch Workflow**

1. After login, frontend stores Base64 token in memory (non-persistent).
2. Calls:

```
GET /emails
```

3. Backend returns JSON list of emails for that specific authenticated user.
4. Frontend renders the email list.

---

## 📂 Project Structure (Simplified)

```
src/
 └── main/
     ├── java/com/emailviewer/
     │    ├── controller/
     │    │    └── EmailController.java
     │    ├── model/
     │    │    ├── User.java
     │    │    └── Email.java
     │    ├── service/
     │    │    ├── EmailService.java
     │    │    │
     │    │    └── DataLoader.java  ← Loads users + emails
     │    └── security/
     │         └── WebSecurityConfig.java
     │
     └── resources/
          └── static/
               ├── index.html
               ├── style.css
               └── app.js
```

---

## 🧪 Testing the App

### **Run Application**

#### Backend
Requires Java 17+ and Maven.
```bash
cd backend
mvn spring-boot:run
```
Server logs will available under `./backend/logs/app.log`

Backend runs on http://localhost:8080

#### Frontend
Requires Node 18+ and npm.
```bash
cd frontend
npm install
npm start
```
Frontend runs on http://localhost:3000


Use any of these credentials:

* `test1@test.com` / `pass1`
* `test2@test.com` / `pass2`
* `test3@test.com` / `pass3`

If login succeeds → inbox page loads.
If login fails → error message shown.



## 📜 License

This project is for internal training, demonstration, and assessment purposes.

