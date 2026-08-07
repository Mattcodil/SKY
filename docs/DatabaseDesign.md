# Sky Database Design

## Overview

Sky uses a structured database design to manage:

- Users
- Emotional experiences
- Community posts
- Conversations
- Professional support
- Safety systems

The database should prioritize:

- Privacy
- Security
- Scalability
- Data consistency

---

# Database Technology

Primary Database:

PostgreSQL

ORM:

Prisma

---

# Core Entities

---

# 1. Users

## Purpose

Stores basic information about people using Sky.

## Fields

```
id
email
phone
username
password_hash
avatar
role
created_at
updated_at
```

## Roles

```
USER
VOLUNTEER
PROFESSIONAL
ADMIN
```

---

# 2. User Privacy Settings

## Purpose

Controls what information users share.

## Fields

```
id
user_id
anonymous_mode
show_profile
allow_messages
created_at
```

---

# 3. Mood Entries

## Purpose

Stores emotional check-ins.

## Fields

```
id
user_id
emotion
intensity
note
created_at
```

## Example

```
Emotion:
Anxiety

Intensity:
8/10

Note:
"I feel stressed about my future."
```

---

# 4. Posts

## Purpose

Stores anonymous or public user stories.

## Fields

```
id
user_id
title
content
topic
visibility
status
created_at
updated_at
```

## Visibility

```
ANONYMOUS
PUBLIC
PRIVATE
```

---

# 5. Comments

## Purpose

Stores supportive responses.

## Fields

```
id
post_id
user_id
content
created_at
```

---

# 6. Conversations

## Purpose

Private communication between users.

## Fields

```
id
user_one_id
user_two_id
status
created_at
```

---

# 7. Messages

## Purpose

Stores conversation messages.

## Fields

```
id
conversation_id
sender_id
content
message_type
created_at
```

## Message Types

```
TEXT
VOICE
IMAGE
```

---

# 8. Professionals

## Purpose

Stores verified mental health professionals.

## Fields

```
id
user_id
name
specialization
license_number
verification_status
bio
created_at
```

---

# 9. Volunteer Profiles

## Purpose

Stores trained community supporters.

## Fields

```
id
user_id
training_status
experience
availability
created_at
```

---

# 10. Reports

## Purpose

Safety and moderation system.

## Fields

```
id
reporter_id
reported_content_id
reason
status
created_at
```

---

# 11. Notifications

## Purpose

Keeps users updated.

## Fields

```
id
user_id
type
message
read_status
created_at
```

---

# Database Relationships

```
User

 |
 |---- MoodEntries

 |
 |---- Posts

 |
 |---- Comments

 |
 |---- Conversations

 |
 |---- Messages

 |
 |---- Professional Profile

 |
 |---- Volunteer Profile
```

---

# Privacy Rules

Sky follows:

- Store minimum required information
- Protect sensitive data
- Avoid unnecessary personal information
- Allow users to control visibility
- Support account deletion

---

# Future Entities

Possible future tables:

```
AI_Interactions

Support_Groups

Resources

Appointments

Payments

Organizations

Analytics
```

---

# Database Design Philosophy

Start simple.

Protect user data.

Design for future growth.

```