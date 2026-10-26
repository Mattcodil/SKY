# Sky — Features

## 1. Anonymous Entry

کاربر باید بتواند Sky را بدون ساخت حساب کاربری استفاده کند.

### هدف

کاهش اصطکاک ورود و ایجاد احساس امنیت و ناشناس بودن.

### رفتار

کاربر برنامه را باز می‌کند و مستقیماً وارد تجربه Sky می‌شود.

در نسخه اول:

* Email لازم نیست.
* شماره تلفن لازم نیست.
* نام واقعی لازم نیست.
* Password لازم نیست.
* Profile لازم نیست.

Sky برای کاربر یک Anonymous Session ایجاد می‌کند.

---

# 2. Welcome Experience

صفحه اول باید بسیار ساده باشد.

نمونه:

> ☁️ Sky
>
> «الان چه حسی داری؟»

و کاربر بتواند:

* یک احساس انتخاب کند.
* چند احساس انتخاب کند.
* احساس خود را بنویسد.

هدف این صفحه شروع سریع تجربه است، نه معرفی طولانی محصول.

---

# 3. Emotional Check-in

کاربر احساس فعلی خود را مشخص می‌کند.

### احساسات اولیه

* Sad
* Lonely
* Anxious
* Angry
* Overwhelmed
* Tired
* Empty
* Confused
* Heartbroken
* Other

### شدت احساس

در صورت نیاز می‌توان شدت احساس را نیز پرسید:

```text
1 ───────── 10
کم             شدید
```

این اطلاعات برای شخصی‌سازی تجربه استفاده می‌شوند.

---

# 4. Talk Space

قلب اصلی Sky.

کاربر می‌تواند احساسات، افکار یا اتفاقی که برایش افتاده را بنویسد.

مثال:

> «امروز حس کردم هیچ‌کس منو نمی‌فهمه.»

Sky باید ابتدا به کاربر اجازه دهد حرفش را کامل کند.

در این بخش:

* قضاوت وجود ندارد.
* اجبار به ارائه راه‌حل وجود ندارد.
* پاسخ‌ها کوتاه و انسانی هستند.
* کاربر می‌تواند ناشناس باقی بماند.

---

# 5. Support Path

بعد از اینکه Sky وضعیت کاربر را فهمید، یکی از مسیرهای مناسب را پیشنهاد می‌دهد.

```text
                    User
                      │
                      ▼
                Emotional State
                      │
          ┌───────────┼───────────┐
          ▼           ▼           ▼
        Talk       Exercise     Content
          │           │           │
          └───────────┼───────────┘
                      ▼
               Professional
                  Response
```

همه مسیرها برای همه کاربران نمایش داده نمی‌شوند.

Sky باید با توجه به context بهترین گزینه‌های موجود را پیشنهاد دهد.

---

# 6. Helpful Exercises

Sky فعالیت‌های کوتاه و ساده ارائه می‌دهد.

### Examples

#### Breathing

تمرین تنفس کوتاه.

#### Grounding

تمرکز روی محیط اطراف و حواس.

#### Journaling

نوشتن افکار بدون نیاز به مرتب کردن آنها.

#### Reflection

پرسش‌های کوتاه برای کمک به شناخت احساس.

#### Relaxation

فعالیت کوتاه برای آرام شدن.

#### Sleep

فعالیت‌های مناسب قبل از خواب.

---

# 7. Content Recommendation

Sky می‌تواند محتوای مناسب پیشنهاد کند.

### Content Types

* Video
* Audio
* Article
* Exercise
* Professional Advice

### Content Metadata

هر محتوا می‌تواند دارای دسته‌بندی باشد:

```text
emotion:
  anxiety
  sadness
  loneliness
  anger

duration:
  2 min
  5 min
  10 min

type:
  video
  audio
  exercise
  article
```

---

# 8. Professional Response

در آینده متخصصان تأییدشده می‌توانند به پیام‌های کاربران پاسخ دهند.

### هدف

ایجاد دسترسی رایگان یا کم‌هزینه به دیدگاه متخصصان واقعی.

### ویژگی‌ها

* متخصص هویت کاربر را نمی‌بیند.
* کاربر هویت واقعی خود را مجبور نیست ارائه کند.
* متخصص پروفایل تأییدشده دارد.
* پاسخ متخصص از پاسخ معمولی کاربران متمایز است.

### Verification

متخصص قبل از پاسخ دادن باید توسط Sky تأیید شود.

اطلاعات مربوط به احراز صلاحیت متخصص در سیستم داخلی نگهداری می‌شود و نباید به کاربر ناشناس نمایش داده شود مگر در حد اطلاعات حرفه‌ای موردنیاز.

---

# 9. Safety System

Safety باید بخشی از تمام مسیرهای Sky باشد.

سیستم باید بتواند محتوای حساس را شناسایی کند.

### Examples

* Self-harm
* Suicide risk
* Abuse
* Violence
* Harassment
* Dangerous advice

در شرایط حساس:

```text
Detection
   ↓
Risk Assessment
   ↓
Safe Response
   ↓
Human / Professional Help
```

Sky نباید ادعا کند که می‌تواند شرایط اضطراری را درمان کند.

---

# 10. Session

هر بار استفاده کاربر می‌تواند به عنوان یک Session ثبت شود.

Session شامل:

```text
sessionId
createdAt
lastActivity
anonymousId
```

در صورت نیاز:

```text
initialEmotion
finalMood
```

ذخیره می‌شود.

هدف Session ایجاد تجربه شخصی‌تر است، نه ایجاد پروفایل مخفی از کاربر.

---

# 11. Mood Check

در ابتدای تجربه:

```text
How are you feeling?
```

در پایان:

```text
How do you feel now?
```

Sky می‌تواند تغییر احساس را بررسی کند.

مثلاً:

```text
Before: 😔
After:  🙂
```

این داده‌ها در آینده برای ارزیابی کیفیت تجربه استفاده خواهند شد.

---

# 12. Optional Account

Account در نسخه اول ضروری نیست.

در آینده کاربر می‌تواند حساب بسازد.

مزایا:

* ذخیره تاریخچه
* ذخیره محتوا
* ادامه Session
* تنظیمات
* Personalization

Anonymous usage باید حتی بعد از اضافه شدن Account نیز حفظ شود.

---

# 13. Content Library

Sky یک کتابخانه محتوای کنترل‌شده خواهد داشت.

هر محتوا:

```text
id
title
description
type
category
duration
source
thumbnail
isApproved
createdAt
```

خواهد داشت.

محتوا قبل از انتشار بررسی می‌شود.

---

# 14. Reporting

کاربر باید بتواند محتوای نامناسب را گزارش کند.

نمونه:

```text
Report
├── Harmful
├── Harassment
├── Dangerous Advice
├── Inappropriate
└── Other
```

گزارش‌ها باید توسط سیستم داخلی مدیریت شوند.

---

# 15. Admin

Sky نیاز به یک محیط Admin دارد.

Admin می‌تواند:

* Content را مدیریت کند.
* گزارش‌ها را بررسی کند.
* متخصصان را بررسی کند.
* متخصصان را تأیید یا رد کند.
* محتوای نامناسب را حذف کند.
* وضعیت Safety را بررسی کند.

---

# 16. Features NOT in Version 1

برای جلوگیری از بزرگ شدن بیش از حد پروژه، موارد زیر در نسخه اول ساخته نمی‌شوند:

* Video Call
* Voice Call
* Following
* Followers
* Likes
* Public Profiles
* Timeline
* Stories
* Direct Messaging Between Users
* Dating
* Complex Social Network
* Gamification
* Paid Subscription

---

# 17. Version 0.1

اولین نسخه قابل استفاده Sky فقط باید شامل این موارد باشد:

```text
1. Anonymous Entry
2. Emotional Check-in
3. Talk Space
4. Helpful Exercises
5. Basic Content Recommendation
6. Mood Check
7. Safety Foundation
```

هدف Version 0.1:

> ساخت کوچک‌ترین نسخه‌ای که بتواند واقعاً به یک انسان در یک لحظه سخت کمک کند.

---

# 18. Version 0.2

بعد از تست Version 0.1:

```text
1. Professional Responses
2. Better Content Recommendation
3. Improved Safety
4. Anonymous History
5. Optional Account
```

---

# 19. Version 0.3

بعد از دریافت بازخورد کاربران:

```text
1. Advanced Personalization
2. Professional Dashboard
3. Better Moderation
4. Analytics
5. Improved Recommendation System
```

---

# 20. Product Principle

هر Feature جدید باید حداقل یکی از این اهداف را تقویت کند:

* Help the user
* Reduce loneliness
* Reduce friction
* Improve safety
* Improve access to professional support

اگر Feature هیچ‌کدام از این موارد را بهتر نمی‌کند، احتمالاً به Sky تعلق ندارد.
