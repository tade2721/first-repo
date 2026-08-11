# first-repo# 🔐 PHP Login & Registration System

A simple **Login & Registration System built with PHP** for beginners.
This project demonstrates user authentication, PHP sessions, password hashing, and JSON-based data storage **without using a database**.

## ✨ Features

* 📝 User Registration
* 🔐 Secure Login
* 🔒 Password Hashing with `password_hash()`
* 👤 PHP Session Authentication
* 🏠 Protected Dashboard
* 🚪 Logout
* ✅ Form Validation
* ⚠️ Error & Success Messages
* 📄 JSON File Storage
* 📱 Responsive & Modern UI

## 🛠️ Technologies

* **PHP**
* **HTML5**
* **CSS3**
* **JavaScript**
* **JSON**
* **PHP Sessions**

## 📁 Project Structure

```text
login-registration/
│
├── index.php
├── register.php
├── login.php
├── dashboard.php
├── logout.php
│
├── includes/
│   └── auth.php
│
├── data/
│   └── users.json
│
├── css/
│   └── style.css
│
└── README.md
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/login-registration.git
```

### 2. Move the project

Place the project inside your PHP server directory.

For **XAMPP**:

```text
C:/xampp/htdocs/login-registration
```

### 3. Start PHP Server

Start **Apache** from XAMPP, then open:

```text
http://localhost/login-registration
```

### 4. Register an Account

Create a new account and log in using your registered email and password.

## 🔐 Security

This project demonstrates basic authentication practices:

* Passwords are never stored as plain text.
* Passwords are hashed using PHP's `password_hash()`.
* Login uses `password_verify()`.
* Sessions are used to protect authenticated pages.
* User input is validated before processing.

> **Note:** JSON storage is used for learning purposes. For a production application, use a proper database such as MySQL or PostgreSQL.

## 🎯 Learning Goals

This project is designed to help beginners understand:

* PHP fundamentals
* Forms and form handling
* Authentication
* Sessions
* Password hashing
* File handling
* JSON data storage
* Basic web security
* PHP project organization

## 📸 Screenshots

Add your project screenshots here:

```text
screenshots/
├── login.png
├── register.png
└── dashboard.png
```

## 📌 Future Improvements

* MySQL database integration
* Email verification
* Password reset
* User profile
* Remember me
* Admin authentication
* User management

## 👨‍💻 Author

**Your Name**

Built as a beginner PHP authentication project.
