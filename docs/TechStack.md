# Sky Tech Stack

## Overview

Sky is designed as a scalable platform consisting of:

- Mobile application
- Web application
- Backend API
- Database
- Administration panel

The technology choices focus on:

- Developer productivity
- Scalability
- Security
- Maintainability

---

# Frontend

## Mobile Application

Technology:

React Native + Expo

Language:

TypeScript

Reason:

- Single codebase for Android and iOS
- Fast development
- Large ecosystem
- Easy future maintenance

---

## Web Application

Technology:

Next.js

Language:

TypeScript

Reason:

- Server-side rendering
- Good SEO
- Shared knowledge with React Native
- Scalable architecture

---

# Backend

Technology:

Node.js + Express

Language:

TypeScript

Architecture:

Modular Monolith (initially)

Reason:

- Fast development
- Easy scaling
- Simple maintenance

Future:

Can evolve into microservices if needed.

---

# Database

Primary Database:

PostgreSQL

Reason:

- Reliable relational database
- Strong data consistency
- Suitable for users, relationships, messages, and permissions

ORM:

Prisma

---

# Real-Time Communication

Technology:

Socket.IO

Usage:

- Chat
- Notifications
- Real-time responses

---

# Authentication

Technology:

JWT Authentication

Features:

- Access Token
- Refresh Token
- Secure password hashing
- Role-based permissions

Roles:

- User
- Volunteer
- Professional
- Admin

---

# File Storage

Technology:

Cloud Storage

Possible providers:

- AWS S3
- Cloudinary

Usage:

- Profile images
- Attachments
- Media files

---

# Push Notifications

Technology:

Firebase Cloud Messaging (FCM)

Usage:

- New responses
- Important updates
- User reminders

---

# AI Integration

Future Component:

Responsible AI Assistant

Possible technologies:

- Large Language Models API
- Custom safety layer
- Content moderation system

Important:

AI will support users but will not replace mental health professionals.

---

# Admin Panel

Technology:

Next.js

Features:

- User management
- Content moderation
- Professional verification
- Reports management
- Analytics

---

# Development Tools

Version Control:

Git + GitHub

Code Quality:

- ESLint
- Prettier

Documentation:

- Markdown
- API documentation

API Testing:

- Postman

---

# Deployment

Backend:

Cloud hosting platform

Examples:

- AWS
- Render
- Railway

Database:

Managed PostgreSQL

Mobile:

- Google Play Store
- Apple App Store

Web:

Vercel

---

# Security Principles

Sky follows:

- Privacy by design
- Data encryption
- Secure authentication
- Minimal data collection
- Access control
- Safe content handling

---

# Initial Architecture

```
Mobile App
     |
     |
     API
     |
     |
Node.js Backend
     |
     |
PostgreSQL Database


Web App
     |
     |
Same Backend API


Admin Panel
     |
     |
Admin API
```

---

# Development Philosophy

Build simple first.

Measure real user needs.

Improve continuously.

Avoid unnecessary complexity.
