# 🔐 Authentication System API

A secure backend authentication system built using **Node.js, Express, MongoDB, and JWT**.  
This project demonstrates user registration, login, protected routes, and middleware-based authorization.

---

## 🚀 Features

- User Registration (with hashed passwords)
- User Login with JWT Authentication
- Protected Routes using Middleware
- Get Logged-in User Profile
- Input Validation & Error Handling
- Secure Password Storage using bcrypt

---

## 🛠️ Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **JWT (jsonwebtoken)**
- **bcryptjs**

---

## 📁 Project Structure

```
src/
│
├── controllers/
│   └── user.controller.js
│
├── middleware/
│   └── auth.middleware.js
│
├── models/
│   └── user.model.js
│
├── routes/
│   └── user.routes.js
│
└── config/
    └── db.config.js
```

---

## 🔑 API Endpoints

### 1. Register User

POST /api/users

**Body:**
```json
{
  "name": "Krishna",
  "email": "test@gmail.com",
  "password": "123456"
}
```

---

### 2. Login User

POST /api/users/login

**Body:**
```json
{
  "email": "test@gmail.com",
  "password": "123456"
}
```

**Response:**
```json
{
  "token": "your_jwt_token"
}
```

---

### 3. Get User by ID

GET /api/users/:id

---

### 4. Get Logged-in User (Protected)

GET /api/users/profile

**Headers:**
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Flow

1. User registers with email & password
2. Password is hashed using bcrypt
3. On login, server verifies credentials
4. JWT token is generated and sent to client
5. Client sends token in headers for protected routes
6. Middleware verifies token and grants access

---

## 🧠 Key Concepts Implemented

- JWT-based authentication (stateless)
- Middleware for route protection
- Password hashing with bcrypt
- MongoDB schema design
- Error handling and validation

---

## ⚙️ Environment Variables

Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
```

---

## ▶️ Run Locally

```bash
git clone https://github.com/your-username/auth-system.git
cd auth-system
npm install
npm run dev
```

---

## 🧪 Testing

Use **Postman** or similar tools to test endpoints.

---

## 📌 Future Improvements

- Refresh Tokens
- Logout with token invalidation (blacklist)
- Rate Limiting
- Email Verification
- Role-based Authorization

---

## 👨‍💻 Author

**Krishna Phuyal**

- GitHub: https://github.com/kphuyal79-del

---

## ⭐ Why this Project?

This project was built to demonstrate understanding of:
- Backend authentication systems
- Secure API design
- Real-world backend architecture