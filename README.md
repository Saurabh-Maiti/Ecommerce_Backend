# 🛒 Ecommerce Backend API

A scalable ecommerce backend built with NestJS, MySQL, and TypeORM.

---

## 🚀 Tech Stack

- NestJS (Backend Framework)
- TypeORM (ORM)
- MySQL (Database)
- JWT Authentication
- Email OTP Verification (SMTP)
- bcrypt (Password Hashing)

---

## 📦 Features Implemented

- ✅ User Registration
- ✅ Email OTP Verification
- - OTP Expiry Handling
- - Hashed OTP Storage
- ✅ Secure Login with JWT
- - Token Generated After OTP Verification
- - Password Hashing using bcrypt
- ✅ Modular Architecture (Auth, Users, Mail)
- 🔒 Clean Separation of Concerns

---

## 📂 Project Structure

```
src/
│
├── auth/
│   ├── dto/
│   │   ├── CreatedUser.dto.ts
│   │   └── LoginUser.dto.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
│
├── users/
│   ├── dto/
│   ├── entities/
│   │   └── user.entity.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
│
├── mail/
│   ├── mail.service.ts
│   └── mail.module.ts
│
├── utility/
│   └── common/
│       └── user-roles.enum.ts
│
├── app.module.ts
└── main.ts
```

---


## ⚙️ Installation

```bash
npm install


