# 🛒 Ecommerce Backend API

A scalable and modular ecommerce backend built with **NestJS**, **MySQL**, and **TypeORM**. This repository provides the core APIs for a fully functional e-commerce platform, featuring user authentication, product management, shopping carts, order handling, and Stripe payment integration.

---

## 🚀 Tech Stack

- **Framework:** NestJS
- **Database:** MySQL
- **ORM:** TypeORM
- **Authentication:** JWT (JSON Web Tokens)
- **Email Service:** Nodemailer (SMTP)
- **Payments:** Stripe
- **Security:** bcrypt (Password Hashing)

---

## 📦 Features Implemented

### 🔐 User & Authentication
- **User Registration & Login:** Secure authentication with JWT.
- **Email OTP Verification:** Validates users via OTP sent using SMTP.
  - OTP Expiry Handling
  - Hashed OTP Storage
- **Password Management:** Forgot password workflow with reset tokens.
- **Role-Based Access Control (RBAC):** Admin and Standard User roles secured by guards.

### 🛍️ Product Catalog
- **Product Management:** Complete CRUD functionality.
- **Admin Protection:** Dedicated Role Guards to ensure only admins can add, patch, or delete products.

### 🛒 Shopping Cart
- Add and manage items within an active session cart.
- Dynamic calculation of subtotals and line items.

### 📦 Orders
- Conversion of shopping carts to finalized orders.
- Order entity linkage to users and specific product items.

### 💳 Payments
- **Stripe Integration:** Creating checkout sessions securely.
- **Stripe Webhooks:** Properly configured raw payload extraction to securely verify real-time checkout updates from Stripe.

---

## 📂 Project Structure

```text
src/
├── app.controller.ts
├── app.module.ts
├── app.service.ts
├── main.ts
├── auth/                        # Authentication, OTP, Reset Password logic
│   ├── dto/
│   │   ├── CreatedUser.dto.ts
│   │   ├── ForgotPassword.dto.ts
│   │   ├── LoginUser.dto.ts
│   │   └── ResetPassword.dto.ts
│   ├── guards/
│   │   └── auth.guard.ts
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   └── auth.service.ts
├── cart/                        # Cart and Cart Items lifecycle
│   ├── dto/
│   │   ├── addToCart.dto.ts
│   │   └── updateCart.Dto.ts
│   ├── entities/
│   │   ├── cart-Item.entity.ts
│   │   └── cart.entity.ts
│   ├── cart.controller.ts
│   ├── cart.module.ts
│   └── cart.service.ts
├── common/                      # Shared roles, custom guards, utilities
│   ├── Enums/
│   │   ├── order-status.enum.ts
│   │   └── user-roles.enum.ts
│   ├── decorators/
│   │   └── roles.decorator.ts
│   └── guards/
│       └── roles.guard.ts
├── mail/                        # SMTP service (Nodemailer)
│   ├── mail.module.ts
│   └── mail.service.ts
├── order/                       # Order fulfillment
│   ├── dto/
│   │   └── CreateOrder.dto.ts
│   ├── entities/
│   │   ├── order-item.entity.ts
│   │   └── order.entity.ts
│   ├── order.controller.ts
│   ├── order.module.ts
│   └── order.service.ts
├── payment/                     # Stripe gateway and webhook handlers
│   ├── payment.controller.ts
│   ├── payment.module.ts
│   └── payment.service.ts
├── products/                    # Products entity, Catalog operations
│   ├── dto/
│   │   ├── AddStock.dto.ts
│   │   ├── CreateProduct.dto.ts
│   │   ├── ReduceStock.dto.ts
│   │   └── UpdateProduct.dto.ts
│   ├── entities/
│   │   └── product.entity.ts
│   ├── products.controller.ts
│   ├── products.module.ts
│   └── products.service.ts
└── users/                       # Users entity, Profile operations
    ├── entities/
    │   └── user.entity.ts
    ├── users.controller.ts
    ├── users.module.ts
    └── users.service.ts
```

---

## ⚙️ Installation

### 1. Prerequisites
- **Node.js** (v18+)
- **MySQL Server**
- **Stripe Developer Account**

### 2. Clone the repository
```bash
git clone <https://github.com/saurabhmaiti-techindustan/Ecommerce_Project_Backend.git>
cd ecommerce_project
```

### 3. Install dependencies
```bash
npm install
```

### 4. Setup Environment Variables
Create a `.env` file in the root directory and set up the following:

```env
# Stripe Configurations
STRIPE_SECRET_KEY=sk_test_your_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Database Configurations
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASS=your_db_password
DB_NAME=Ecommerce_Db

# Auth & Mail Configurations
JWT_SECRET=your_jwt_strong_secret
MAIL_USER=your_email@gmail.com
MAIL_PASS=your_email_app_password
```
*(Remember to update `app.module.ts` and `mail.service.ts` to utilize `@nestjs/config` for these credentials!)*

### 5. Running the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run build
npm run start:prod
```

The application will be accessible at `http://localhost:3000`.

---

## 🛡️ Technical Highlights
- **Global Validation Pipes:** Ensures DTO constraints and drops unwhitelisted payload properties safely.
- **Separation of Concerns:** Deeply modular codebase with decoupled services handling distinct business logics.
- **Secure Handling:** Proper mapping over bcrypt hashing for OTPs and user credentials.
