# Sky Backend Architecture

## Overview

Sky backend is responsible for:

- User authentication
- User management
- Emotional support features
- Community system
- Messaging
- Professional management
- Safety systems

The backend follows a modular architecture.

---

# Technology Stack

## Runtime

Node.js

## Framework

Express.js

## Language

TypeScript

## Database

PostgreSQL

## ORM

Prisma

---

# Architecture Pattern

Sky uses:

## Modular Monolith Architecture

Why?

- Simple development
- Easy maintenance
- Clear separation of features
- Ready for future scaling

---

# Project Structure

```
backend/

├── src/
│
│── config/
│
│── modules/
│   │
│   ├── auth/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.routes.ts
│   │   └── auth.validation.ts
│   │
│   ├── users/
│   │   ├── user.controller.ts
│   │   ├── user.service.ts
│   │   └── user.routes.ts
│   │
│   ├── posts/
│   │
│   ├── comments/
│   │
│   ├── messages/
│   │
│   ├── professionals/
│   │
│   └── moods/
│
│── middleware/
│
│── utils/
│
│── prisma/
│
│── app.ts
│── server.ts
│
└── package.json
```

---

# Module Responsibilities

## Auth Module

Responsible for:

- Register
- Login
- Token management
- Password security

---

## User Module

Responsible for:

- Profile
- Settings
- Privacy

---

## Post Module

Responsible for:

- Creating posts
- Reading posts
- Managing visibility

---

## Comment Module

Responsible for:

- Support responses
- Community interaction

---

## Message Module

Responsible for:

- Private conversations
- Real-time messaging

---

## Professional Module

Responsible for:

- Professional profiles
- Verification
- Availability

---

## Mood Module

Responsible for:

- Emotional check-ins
- Mood history

---

# Request Flow

```
Client

↓

Route

↓

Middleware

↓

Controller

↓

Service

↓

Database

↓

Response
```

---

# Example

User creates a post:

```
Mobile App

↓

POST /api/posts

↓

Post Controller

↓

Post Service

↓

Prisma

↓

PostgreSQL

↓

Response
```

---

# Middleware

Common middleware:

## Authentication

Checks user identity.

## Authorization

Checks permissions.

## Validation

Checks incoming data.

## Error Handler

Central error management.

---

# Security Layer

Sky requires:

- Password hashing
- JWT authentication
- Input validation
- Rate limiting
- Secure headers
- Data encryption

---

# Environment Variables

Example:

```
DATABASE_URL=

JWT_SECRET=

PORT=

NODE_ENV=

STORAGE_KEY=
```

---

# Logging

Backend should track:

- Errors
- Security events
- Important actions

Avoid logging:

- Passwords
- Private conversations
- Sensitive emotional data

---

# Testing Strategy

Unit Tests:

Services and utilities

Integration Tests:

API endpoints

---

# Future Scaling

If Sky grows:

Current:

```
Modular Monolith
```

Future:

```
API Gateway

↓

Auth Service

Post Service

Message Service

AI Service
```

---

# Development Principle

Keep the architecture simple.

Build reliable foundations.

Scale only when needed.