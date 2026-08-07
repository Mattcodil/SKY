# Sky API Design

## Overview

The Sky API provides communication between:

- Mobile Application
- Web Application
- Admin Panel

The API is responsible for:

- Authentication
- User management
- Emotional support
- Community features
- Messaging
- Professional services

---

# API Base URL

Development:

```
http://localhost:3000/api
```

Production:

```
https://api.sky.app/api
```

---

# Authentication

## Register User

Creates a new Sky account.

### Endpoint

```
POST /auth/register
```

### Request

```json
{
  "email": "user@example.com",
  "password": "password123",
  "username": "sky_user"
}
```

### Response

```json
{
  "user": {
    "id": "123",
    "username": "sky_user"
  },
  "token": "jwt_token"
}
```

---

## Login

### Endpoint

```
POST /auth/login
```

### Request

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

---

## Refresh Token

### Endpoint

```
POST /auth/refresh
```

---

# User API

## Get Profile

```
GET /users/profile
```

---

## Update Profile

```
PATCH /users/profile
```

Example:

```json
{
  "username": "new_name",
  "avatar": "image_url"
}
```

---

# Mood API

## Create Mood Entry

Records user's emotional state.

```
POST /moods
```

Request:

```json
{
  "emotion": "anxiety",
  "intensity": 8,
  "note": "Feeling stressed today"
}
```

---

## Get Mood History

```
GET /moods/history
```

---

# Posts API

## Create Post

Create an emotional support post.

```
POST /posts
```

Request:

```json
{
  "content": "I feel lonely today",
  "topic": "loneliness",
  "visibility": "anonymous"
}
```

---

## Get Community Posts

```
GET /posts
```

Query:

```
?page=1
&topic=stress
```

---

## Get Single Post

```
GET /posts/:id
```

---

## Delete Post

```
DELETE /posts/:id
```

---

# Comments API

## Add Comment

```
POST /posts/:id/comments
```

Request:

```json
{
  "content": "You are not alone."
}
```

---

## Get Comments

```
GET /posts/:id/comments
```

---

# Messaging API

## Create Conversation

```
POST /conversations
```

---

## Get Conversations

```
GET /conversations
```

---

## Send Message

```
POST /messages
```

Request:

```json
{
  "conversation_id": "123",
  "content": "I understand you."
}
```

---

# Professional API

## List Professionals

```
GET /professionals
```

---

## Professional Profile

```
GET /professionals/:id
```

---

## Request Support

```
POST /professionals/:id/request
```

---

# Notification API

## Get Notifications

```
GET /notifications
```

---

## Mark Notification Read

```
PATCH /notifications/:id/read
```

---

# Admin API

## Reports

```
GET /admin/reports
```

---

## Verify Professional

```
PATCH /admin/professionals/:id/verify
```

---

# Security

All protected endpoints require:

```
Authorization: Bearer TOKEN
```

---

# Error Format

All errors follow:

```json
{
  "success": false,
  "message": "Error description",
  "code": "ERROR_CODE"
}
```

---

# API Development Rules

- Validate all input
- Never expose private information
- Use rate limiting
- Log important actions
- Protect sensitive endpoints
- Version APIs when needed

---

# Future APIs

Possible future endpoints:

```
/ai-assistant

/support-groups

/resources

/appointments

/payments

/analytics
```

---

# API Philosophy

The API should be:

- Secure
- Simple
- Predictable
- Easy to maintain
- Ready for future growth