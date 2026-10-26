# SKY — Project Documentation

---

# Architecture.md

## 1. Product Definition

Sky یک پلتفرم حمایت روانی و همراهی کوتاه‌مدت است.

هدف Sky این نیست که جایگزین روان‌شناس یا روان‌درمانی شود. هدف این است که فردی که در یک لحظه سخت قرار گرفته بتواند بدون مراحل پیچیده، بدون قضاوت و تا حد امکان به‌صورت ناشناس وارد Sky شود، احساس خود را بیان کند، شنیده شود و ابزارهای ساده و مناسب برای عبور از آن لحظه دریافت کند.

> **Sky helps people feel a little less alone.**

## 2. Core Principles

### Anonymous First

کاربر برای استفاده از امکانات اصلی Sky نباید مجبور به ساخت حساب کاربری باشد.

اطلاعات هویتی غیرضروری جمع‌آوری نمی‌شود.

### Low Friction

ورود به Sky باید بسیار سریع باشد.

### Human First

Sky باید حس یک فضای انسانی و امن داشته باشد، نه یک شبکه اجتماعی.

### Short Sessions

هدف Sky نگه داشتن کاربر برای ساعت‌ها نیست.

هدف این است که کاربر بتواند در چند دقیقه احساس بهتری پیدا کند.

### No Diagnosis

Sky نباید بیماری روانی تشخیص دهد یا ادعا کند که کاربر به یک اختلال خاص مبتلا است.

### Safety First

سیستم باید برای موقعیت‌های پرخطر، محتوای آسیب‌زا، سوءاستفاده و گزارش کاربران مکانیزم‌های ایمنی داشته باشد.

---

## 3. Core User Flow

```text
Open Sky
    ↓
Emotional Check-in
    ↓
User expresses their feelings
    ↓
Sky understands the context
    ↓
Choose the appropriate support
    ↓
┌───────────────────────┐
│ Talk                  │
│ Helpful Exercise      │
│ Content               │
│ Professional Response │
└───────────────────────┘
    ↓
User feels a little better
    ↓
Optional mood check
    ↓
Exit or continue
```

---

## 4. Main Features — Version 1

### Anonymous Session

کاربر می‌تواند بدون ثبت‌نام وارد Sky شود.

### Emotional Check-in

کاربر احساس فعلی خود را مشخص می‌کند.

### Talk Space

کاربر می‌تواند احساسات و افکار خود را بدون قضاوت بیان کند.

### Helpful Exercises

فعالیت‌های کوتاه مانند:

* Breathing
* Grounding
* Journaling
* Reflection
* Relaxation
* Sleep exercises

### Content Recommendation

پیشنهاد:

* Video
* Audio
* Article
* Exercise
* Professional Advice

### Professional Responses

متخصصان تأییدشده می‌توانند در آینده به پیام‌های کاربران پاسخ دهند.

### Optional Account

ساخت حساب برای امکانات پایه الزامی نیست.

---

## 5. Safety Layer

موارد مهم:

* Self-harm
* Suicide risk
* Abuse
* Harassment
* Dangerous advice
* Impersonation of professionals
* Harmful content

---

## 6. High-Level System Architecture

```text
                    SKY
                     │
          ┌──────────┴──────────┐
          │                     │
       Mobile                  Web
          │                     │
          └──────────┬──────────┘
                     │
                  API Layer
                     │
              ┌──────┴──────┐
              │             │
          Core Services   Safety
              │             │
              └──────┬──────┘
                     │
                  Database
                     │
                PostgreSQL
```

---

## 7. Version 1 Scope

### Must Have

* Anonymous session
* Emotional check-in
* Text-based interaction
* Helpful exercises
* Basic content recommendation
* Safety foundation
* Backend API
* PostgreSQL
* Basic admin/content management

### Later

* Professional responses
* Optional accounts
* Advanced personalization
* Professional dashboard
* Advanced moderation
* Analytics

### Not in Version 1

* Video calls
* Social network
* Following system
* Public profiles
* Likes
* Follower counts
* Dating features

---

# Features.md

## 1. Anonymous Entry

کاربر باید بتواند Sky را بدون ساخت حساب کاربری استفاده کند.

* Email لازم نیست.
* شماره تلفن لازم نیست.
* نام واقعی لازم نیست.
* Password لازم نیست.
* Profile لازم نیست.

Sky برای کاربر یک Anonymous Session ایجاد می‌کند.

---

## 2. Welcome Experience

صفحه اول باید بسیار ساده باشد.

> ☁️ Sky
> «الان چه حسی داری؟»

کاربر می‌تواند:

* یک احساس انتخاب کند.
* چند احساس انتخاب کند.
* احساس خود را بنویسد.

---

## 3. Emotional Check-in

احساسات اولیه:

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

در صورت نیاز شدت احساس نیز مشخص می‌شود:

```text
1 ───────── 10
کم             شدید
```

---

## 4. Talk Space

قلب اصلی Sky.

کاربر می‌تواند احساسات، افکار یا اتفاقی که برایش افتاده را بنویسد.

در این بخش:

* قضاوت وجود ندارد.
* اجبار به ارائه راه‌حل وجود ندارد.
* پاسخ‌ها کوتاه و انسانی هستند.
* کاربر می‌تواند ناشناس باقی بماند.

---

## 5. Support Path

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

---

## 6. Helpful Exercises

* Breathing
* Grounding
* Journaling
* Reflection
* Relaxation
* Sleep

---

## 7. Content Recommendation

محتوا می‌تواند شامل:

* Video
* Audio
* Article
* Exercise
* Professional Advice

باشد.

---

## 8. Professional Response

متخصصان تأییدشده می‌توانند به پیام‌های کاربران پاسخ دهند.

* کاربر ناشناس باقی می‌ماند.
* متخصص تأیید شده است.
* پاسخ متخصص از پاسخ کاربران عادی متمایز است.

---

## 9. Safety System

سیستم باید مواردی مانند:

* Self-harm
* Suicide risk
* Abuse
* Violence
* Harassment
* Dangerous advice

را مدیریت کند.

---

## 10. Mood Check

در ابتدا:

> How are you feeling?

در پایان:

> How do you feel now?

تغییر احساس می‌تواند بررسی شود.

---

## 11. Optional Account

حساب کاربری اختیاری است و در آینده می‌تواند شامل:

* History
* Saved Content
* Preferences
* Personalization

باشد.

---

## 12. Admin

Admin می‌تواند:

* Content را مدیریت کند.
* Reports را بررسی کند.
* Professionals را بررسی کند.
* Professionals را تأیید یا رد کند.
* محتوای نامناسب را حذف کند.

---

## 13. Features NOT in Version 1

* Video Call
* Voice Call
* Following
* Followers
* Likes
* Public Profiles
* Timeline
* Stories
* Dating
* Direct Messaging
* Gamification
* Paid Subscription

---

## 14. Version 0.1

```text
1. Anonymous Entry
2. Emotional Check-in
3. Talk Space
4. Helpful Exercises
5. Basic Content Recommendation
6. Mood Check
7. Safety Foundation
```

هدف:

> ساخت کوچک‌ترین نسخه‌ای که بتواند واقعاً به یک انسان در یک لحظه سخت کمک کند.

---

# Personas.md

## 1. Persona — The Overwhelmed Person

### Mina — 22

چند روز سخت داشته و ذهنش درگیر دانشگاه، خانواده و آینده است.

او نمی‌خواهد فرم پر کند یا تماس بگیرد.

فقط می‌خواهد چند دقیقه از فشار ذهنش کم شود.

### نیاز

* سادگی
* سرعت
* آرامش
* بدون قضاوت

### اصل طراحی

> When someone is overwhelmed, reduce the number of decisions they have to make.

---

## 2. Persona — The Lonely Person

### Arman — 24

احساس می‌کند کسی را ندارد که بتواند با او درباره احساساتش صحبت کند.

او الزاماً دنبال راه‌حل نیست.

می‌خواهد شنیده شود.

### اصل طراحی

> Sometimes people need to be heard before they need advice.

---

## 3. Persona — The Anxious Person

### Sara — 20

قبل از یک اتفاق مهم دچار اضطراب شده است.

او چیزی می‌خواهد که همین الان بتواند انجام دهد.

### مسیر

1. انتخاب Anxious
2. مشخص کردن شدت
3. تمرین کوتاه
4. محتوای مناسب
5. Mood Check

### اصل طراحی

> Give users something simple they can do right now.

---

## 4. Persona — The Person Who Needs Professional Guidance

### Nima — 26

مدت زیادی است درباره یک مسئله شخصی فکر می‌کند اما توانایی مالی مراجعه منظم ندارد.

### نیاز

* Professional perspective
* Safe environment
* No judgment
* Low barrier to access

---

## 5. Persona — The Curious User

### Reza — 21

مشکل جدی خاصی ندارد اما می‌خواهد احساسات خودش را بهتر بشناسد.

### نیاز

* Educational content
* Self-reflection
* Simple exercises

---

## 6. Persona — The Professional

### Dr. Sara

یک متخصص سلامت روان که بخشی از زمان خود را داوطلبانه برای کمک به کاربران Sky اختصاص می‌دهد.

### نیاز

* Verified identity
* Controlled workload
* Clear boundaries
* Safe communication

---

## 7. Persona — The Moderator

مسئول:

* Review reports
* Review harmful content
* Review professional accounts
* Handle abuse
* Escalate safety incidents

---

## 8. Common User Needs

* Anonymity
* Low Friction
* Being Heard
* Immediate Help
* Professional Access
* Safety

---

## 9. What Sky Must Avoid

Sky نباید:

* کاربر را مجبور به ساخت حساب کند.
* احساسات کاربر را قضاوت کند.
* بدون درخواست دائماً راهکار ارائه دهد.
* تشخیص پزشکی ارائه دهد.
* جایگزین روان‌درمانی معرفی شود.
* تبدیل به شبکه اجتماعی شود.
* کاربران را مجبور به ارتباط مستقیم با افراد ناشناس کند.

---

## 10. Primary Persona

> یک فرد جوان که در یک لحظه سخت قرار گرفته، توانایی یا تمایل مراجعه به متخصص را ندارد و فقط می‌خواهد بدون قضاوت، ناشناس و سریع احساس کند تنها نیست.

---

# Vision.md

## Our Vision

Sky می‌خواهد به یکی از ساده‌ترین و در دسترس‌ترین فضاهای حمایت روانی در جهان تبدیل شود.

فضایی که هر انسان بتواند در یک لحظه سخت وارد آن شود و احساس کند:

> «من مجبور نیستم این لحظه را کاملاً تنها بگذرانم.»

---

## The World We Want

Sky می‌خواهد فاصله میان:

> «من حالم خوب نیست»

و

> «یک نفر یا چیزی می‌تواند همین الان کمی کمکم کند»

را کمتر کند.

---

## Accessibility

در آینده Sky باید:

* بدون پرداخت قابل استفاده باشد.
* بدون ثبت‌نام اجباری قابل استفاده باشد.
* بدون ارائه هویت واقعی قابل استفاده باشد.
* روی موبایل و وب در دسترس باشد.
* در زبان‌های مختلف ارائه شود.

---

## Human + Technology

Sky ترکیبی از:

```text
Human Support
      +
Professional Knowledge
      +
Technology
      +
AI
      +
Safety
```

خواهد بود.

---

## Professional Network

در آینده Sky می‌تواند شبکه‌ای از متخصصان تأییدشده ایجاد کند تا بخشی از زمان خود را برای کمک به کاربران اختصاص دهند.

---

## Personalized Support

```text
User
 ↓
Emotional State
 ↓
Context
 ↓
Preferences
 ↓
Safe Support
 ↓
Content / Exercise / Human Response
```

شخصی‌سازی نباید به معنی جمع‌آوری بی‌دلیل اطلاعات شخصی باشد.

> Personalize with less data, not more data.

---

## Long-Term Vision

Sky می‌تواند در بلندمدت به یک اکوسیستم حمایت روانی تبدیل شود:

```text
                         SKY
                          │
          ┌───────────────┼───────────────┐
          │               │               │
          ▼               ▼               ▼
      Self Help      Human Support    Professional
          │               │               │
          └───────────────┼───────────────┘
                          │
                          ▼
                        Safety
                          │
                          ▼
                    Better Wellbeing
```

---

## The Ultimate Goal

ما نمی‌خواهیم Sky بزرگ‌ترین اپلیکیشن سلامت روان دنیا باشد.

ما می‌خواهیم وقتی یک نفر در یک شب سخت گوشی خود را برمی‌دارد و نمی‌داند با احساساتش چه کار کند، یکی از اولین چیزهایی که به ذهنش می‌رسد باشد:

> **Sky.**

و چند دقیقه بعد بتواند با خودش بگوید:

> **«یکم بهترم.»**

---

# Mission.md

## Our Mission

ماموریت Sky این است که در لحظه‌هایی که افراد احساس تنهایی، فشار، اضطراب یا ناراحتی می‌کنند، یک فضای امن، ساده و در دسترس برای آنها فراهم کند.

Sky به افراد اجازه می‌دهد بدون نیاز به ثبت‌نام اجباری یا افشای هویت واقعی، احساسات خود را بیان کنند، شنیده شوند و بر اساس شرایطشان به ابزارها، محتوا و حمایت مناسب دسترسی پیدا کنند.

---

## What We Believe

> هیچ‌کس نباید فقط به دلیل نداشتن پول یا دسترسی به متخصص، مجبور باشد یک لحظه سخت را کاملاً تنها پشت سر بگذارد.

گاهی اولین قدم فقط این است که:

> **کسی حرفمان را بشنود.**

---

## What We Do

Sky تلاش می‌کند:

* دسترسی به حمایت اولیه روانی را ساده‌تر کند.
* تجربه‌ای ناشناس و کم‌فشار ایجاد کند.
* ابزارها و فعالیت‌های ساده ارائه دهد.
* محتوای متناسب پیشنهاد کند.
* دسترسی به متخصصان تأییدشده را آسان‌تر کند.
* از کاربران در برابر محتوای خطرناک محافظت کند.

---

## What We Don't Do

Sky قرار نیست:

* جایگزین روان‌شناس یا روان‌درمانی باشد.
* بیماری روانی تشخیص دهد.
* مشکلات پیچیده را با چند جمله حل‌شده فرض کند.
* یک شبکه اجتماعی باشد.
* کاربران را برای مدت طولانی در برنامه نگه دارد.
* اطلاعات شخصی غیرضروری جمع‌آوری کند.

---

## Our Promise

هر ویژگی و تصمیم در Sky باید یک سؤال را پاسخ دهد:

> **آیا این کار واقعاً می‌تواند به انسانی که همین الان حال خوبی ندارد کمک کند؟**

اگر پاسخ نه باشد، آن Feature احتمالاً جایی در Sky ندارد.

---

## Mission Statement

> **Sky وجود دارد تا کمک کند آدم‌ها در سخت‌ترین چند دقیقه‌هایشان، کمی کمتر تنها باشند.**

☁️
