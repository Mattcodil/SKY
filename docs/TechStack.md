# Sky — Tech Stack

## 1. Technology Philosophy

Sky باید با تکنولوژی‌هایی ساخته شود که:

* توسعه سریع داشته باشند.
* برای یک تیم کوچک مناسب باشند.
* هزینه اولیه کمی داشته باشند.
* قابلیت توسعه در آینده را داشته باشند.
* Android، iOS و Web را پوشش دهند.
* نگهداری آنها نسبتاً ساده باشد.

اصل اصلی:

> **Build simple. Scale when necessary.**

ما نباید از روز اول معماری بسیار پیچیده‌ای بسازیم.

---

# 2. Overall Stack

```text
                    SKY
                     │
        ┌────────────┼────────────┐
        │            │            │
      Mobile         Web        Admin
        │            │            │
   React Native     React       React
      Expo          Next.js     Next.js
        │            │            │
        └────────────┼────────────┘
                     │
                   REST API
                     │
                  Backend
                     │
                 Node.js
                 TypeScript
                     │
                 Express
                     │
                  Prisma
                     │
                PostgreSQL
```

---

# 3. Mobile

## React Native

Sky Mobile با React Native ساخته می‌شود.

دلیل:

* Android و iOS با یک Codebase
* اکوسیستم بزرگ
* مناسب برای MVP
* توسعه سریع
* قابلیت استفاده مجدد از منطق برنامه

---

## Expo

برای مدیریت پروژه React Native از Expo استفاده می‌کنیم.

مزایا:

* Development ساده‌تر
* Build راحت‌تر
* مدیریت Native dependencies
* مناسب برای شروع سریع
* پشتیبانی مناسب از Android و iOS

### Technology

```text
React Native
+
Expo
+
TypeScript
```

---

# 4. Web

نسخه Web با:

```text
Next.js
+
React
+
TypeScript
```

ساخته می‌شود.

Web باید تجربه‌ای مشابه Mobile داشته باشد اما دقیقاً Copy موبایل نباشد.

---

# 5. Styling

برای Mobile:

```text
React Native StyleSheet
```

و در صورت نیاز:

```text
NativeWind
```

برای Web:

```text
Tailwind CSS
```

هدف:

* Consistent Design
* Responsive UI
* Maintainable Styles

---

# 6. Backend

Backend با:

```text
Node.js
+
TypeScript
+
Express
```

ساخته می‌شود.

Express در نسخه اول به دلیل سادگی و سرعت توسعه انتخاب می‌شود.

اگر پروژه در آینده به پیچیدگی بسیار بیشتری برسد، امکان مهاجرت یا استفاده از معماری‌های ساختاریافته‌تر وجود دارد.

---

# 7. API

ارتباط Client و Backend در نسخه اول از طریق:

```text
REST API
```

انجام می‌شود.

مثال:

```text
POST /api/session
POST /api/check-in
POST /api/messages
GET  /api/content
POST /api/report
```

در آینده در صورت نیاز می‌توان WebSocket را برای قابلیت‌های Real-time اضافه کرد.

---

# 8. Database

Database اصلی:

```text
PostgreSQL
```

دلایل:

* Open Source
* قابل اعتماد
* مناسب برای داده‌های رابطه‌ای
* مناسب برای کاربران، Sessionها، پیام‌ها، محتوا و Reports
* قابلیت Scale شدن

---

# 9. ORM

برای ارتباط Backend با PostgreSQL:

```text
Prisma
```

استفاده می‌شود.

مزایا:

* Type Safety
* Migration
* Developer Experience خوب
* مناسب برای TypeScript

---

# 10. Current Backend Structure

```text
backend/
│
├── src/
│   │
│   ├── app.ts
│   ├── server.ts
│   │
│   ├── config/
│   │
│   ├── middleware/
│   │
│   ├── modules/
│   │   ├── sessions/
│   │   ├── emotions/
│   │   ├── conversations/
│   │   ├── content/
│   │   ├── professionals/
│   │   ├── safety/
│   │   └── reports/
│   │
│   └── utils/
│
├── prisma/
│   └── schema.prisma
│
├── package.json
├── tsconfig.json
└── nodemon.json
```

---

# 11. Environment Variables

اطلاعات حساس نباید داخل Source Code قرار بگیرند.

برای مثال:

```env
DATABASE_URL=
PORT=5000
NODE_ENV=development
```

فایل:

```text
.env
```

نباید در Git commit شود.

در Git باید:

```text
.env.example
```

وجود داشته باشد.

---

# 12. Docker

برای محیط Development از Docker استفاده می‌کنیم.

در نسخه فعلی:

```text
Docker
+
PostgreSQL
```

استفاده می‌شود.

ساختار:

```text
docker/
└── docker-compose.yml
```

هدف:

> همه اعضای تیم بتوانند Backend و Database را با کمترین تنظیمات اجرا کنند.

---

# 13. Authentication

Sky در نسخه اول:

> **Anonymous First**

است.

بنابراین Authentication کلاسیک از ابتدا اجباری نیست.

برای Anonymous Session می‌توان از:

```text
Session ID
```

استفاده کرد.

در آینده برای کاربران ثبت‌نام‌شده می‌توان اضافه کرد:

* Email Authentication
* OAuth
* Passkeys

اما این موارد در MVP اولویت ندارند.

---

# 14. AI Layer

AI بخش مهمی از Sky خواهد بود، اما نباید از ابتدا تمام سیستم را به AI وابسته کنیم.

AI می‌تواند در آینده برای:

* Understanding user context
* Content recommendation
* Summarization
* Support responses
* Safety classification
* Personalization

استفاده شود.

اما:

> **AI must never pretend to be a licensed mental-health professional.**

---

# 15. Content System

محتوای Sky باید از Backend مدیریت شود.

Content Types:

```text
Video
Audio
Article
Exercise
Professional Advice
```

هر Content می‌تواند Metadata داشته باشد:

```text
title
description
category
emotion
duration
language
safetyLevel
source
```

---

# 16. Professional System

برای متخصصان یک سیستم جداگانه در Backend وجود خواهد داشت.

اطلاعات مهم:

```text
Professional
├── Identity
├── Qualification
├── License
├── Verification
├── Availability
└── Response History
```

اطلاعات حساس متخصص نباید به صورت عمومی در اختیار کاربران قرار گیرد.

---

# 17. Admin

پنل Admin برای مدیریت:

* Content
* Reports
* Professionals
* Users
* Safety Events

ساخته می‌شود.

Technology:

```text
Next.js
+
React
+
TypeScript
```

---

# 18. Testing

Backend:

```text
Unit Tests
Integration Tests
API Tests
```

Mobile:

```text
Component Tests
User Flow Tests
```

در نسخه اولیه تمرکز اصلی روی:

> Critical User Flows

خواهد بود.

---

# 19. Code Quality

اصول:

* TypeScript Strict Mode
* ESLint
* Prettier
* Clear module boundaries
* Meaningful naming
* Small functions
* No unnecessary dependencies

---

# 20. Version Control

Git استفاده می‌شود.

ساختار Repository:

```text
Sky_Project/
│
├── backend/
├── mobile/
├── web/
├── admin/
├── docs/
└── docker/
```

Branchهای اولیه:

```text
main
develop
feature/*
fix/*
```

---

# 21. Deployment — Future

در زمان MVP می‌توان از سرویس‌های ساده و کم‌هزینه استفاده کرد.

معماری:

```text
Mobile
   │
Web ───────► API
              │
              ▼
           Backend
              │
              ▼
         PostgreSQL
```

بعداً می‌توان Infrastructure را بر اساس رشد واقعی پروژه تغییر داد.

---

# 22. Monitoring

در آینده باید سیستم‌هایی برای:

* Error Tracking
* API Monitoring
* Performance
* Database Monitoring
* Safety Events

اضافه شوند.

---

# 23. Security Principles

به دلیل ماهیت حساس Sky:

* HTTPS
* Secure Headers
* Input Validation
* Rate Limiting
* Authentication برای بخش‌های حساس
* Authorization
* Encryption
* Secure Session Management
* Secrets Management
* Audit Logs

باید در معماری لحاظ شوند.

---

# 24. Privacy Principles

Sky باید Privacy-by-Design داشته باشد.

اصول:

```text
Collect Less
      ↓
Store Less
      ↓
Protect Strongly
      ↓
Delete When No Longer Needed
```

اطلاعاتی که برای عملکرد محصول ضروری نیستند نباید صرفاً به دلیل امکان جمع‌آوری شوند.

---

# 25. MVP Technology Summary

```text
Mobile
React Native
Expo
TypeScript

Web
Next.js
React
TypeScript
Tailwind CSS

Backend
Node.js
Express
TypeScript

Database
PostgreSQL

ORM
Prisma

Infrastructure
Docker

Version Control
Git

AI
Optional / Gradual Integration
```

---

# 26. Technology Decision Principle

هر تکنولوژی جدید باید حداقل یکی از این مشکلات را حل کند:

1. سرعت توسعه
2. امنیت
3. قابلیت نگهداری
4. تجربه کاربری
5. مقیاس‌پذیری

اگر یک تکنولوژی فقط پروژه را پیچیده‌تر کند و مشکل واقعی را حل نکند، وارد Sky نمی‌شود.

> **Complexity is a cost.**

---

# 27. Final Stack

نسخه اولیه Sky با این Stack ساخته می‌شود:

```text
┌─────────────────────────────┐
│          MOBILE             │
│ React Native + Expo         │
└──────────────┬──────────────┘
               │
┌──────────────▼──────────────┐
│            WEB              │
│ React + Next.js             │
└──────────────┬──────────────┘
               │
               ▼
        ┌─────────────┐
        │ REST API    │
        └──────┬──────┘
               │
        ┌──────▼──────┐
        │ Node.js     │
        │ TypeScript  │
        │ Express     │
        └──────┬──────┘
               │
        ┌──────▼──────┐
        │   Prisma    │
        └──────┬──────┘
               │
        ┌──────▼──────┐
        │ PostgreSQL  │
        └─────────────┘

Infrastructure:
Docker + Git
```

---

## Core Principle

> **Sky should be simple enough to build today and flexible enough to grow tomorrow.**
