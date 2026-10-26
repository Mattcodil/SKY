# Sky — Roadmap

## 1. Roadmap Philosophy

Sky نباید یک‌باره و با صدها قابلیت ساخته شود.

ما ابتدا کوچک‌ترین نسخه قابل استفاده را می‌سازیم، آن را آزمایش می‌کنیم و سپس بر اساس بازخورد واقعی توسعه می‌دهیم.

اصل اصلی:

> **Build → Test → Learn → Improve**

---

# 2. Current Status

## Phase 0 — Foundation

**Status: 🟢 Completed**

ساختار اولیه پروژه ایجاد شده است.

```text id="q4k3x8"
Sky_Project/
│
├── admin/
├── backend/
├── docs/
├── mobile/
├── web/
└── docker/
```

مستندات اولیه:

* Vision.md
* Mission.md
* Personas.md
* Features.md
* Brand.md
* TechStack.md
* Roadmap.md

---

# 3. Phase 1 — Backend Foundation

**Status: 🟢 In Progress**

هدف:

ساخت Backend پایه‌ای که تمام Clientها بتوانند از آن استفاده کنند.

### Tasks

* [x] Create Node.js project
* [x] Configure TypeScript
* [x] Configure Express
* [x] Create server
* [x] Create environment configuration
* [x] Setup Docker
* [x] Setup PostgreSQL
* [x] Setup Prisma
* [ ] Create database schema
* [ ] Create API structure
* [ ] Create error handling
* [ ] Create validation system
* [ ] Create logging
* [ ] Create rate limiting
* [ ] Create health endpoint

---

# 4. Phase 2 — Anonymous Session

**Status: 🔴 Not Started**

این اولین قابلیت واقعی محصول است.

کاربر باید بتواند بدون Registration وارد Sky شود.

### Tasks

* [ ] Create anonymous session
* [ ] Generate secure session ID
* [ ] Store session
* [ ] Session expiration
* [ ] Session cleanup
* [ ] Basic privacy controls

### Expected Flow

```text id="3f2g7m"
Open Sky
   ↓
Start
   ↓
Anonymous Session
   ↓
Sky Home
```

---

# 5. Phase 3 — Emotional Check-in

**Status: 🔴 Not Started**

کاربر باید بتواند وضعیت احساسی خود را مشخص کند.

### Tasks

* [ ] Emotion model
* [ ] Emotion categories
* [ ] Intensity
* [ ] Check-in API
* [ ] Check-in UI
* [ ] Store session state

### Example

```text id="x0v5dn"
How are you feeling?

😔 Sad
😰 Anxious
😞 Lonely
😡 Angry
😵 Overwhelmed
😴 Tired
💔 Heartbroken
```

---

# 6. Phase 4 — Talk Space

**Status: 🔴 Not Started**

قلب MVP.

کاربر باید بتواند درباره چیزی که احساس می‌کند بنویسد.

### Tasks

* [ ] Message model
* [ ] Conversation model
* [ ] Send message API
* [ ] Retrieve messages
* [ ] Anonymous conversation
* [ ] Message limits
* [ ] Basic moderation

---

# 7. Phase 5 — Sky Response

**Status: 🔴 Not Started**

Sky باید بتواند بر اساس پیام کاربر پاسخ مناسب ارائه کند.

در نسخه اولیه:

> AI response یا rule-based response

می‌تواند استفاده شود.

اما پاسخ‌ها باید:

* کوتاه باشند.
* همدلانه باشند.
* تشخیص پزشکی ندهند.
* وعده درمان ندهند.
* کاربر را وابسته نکنند.

---

# 8. Phase 6 — Helpful Actions

**Status: 🔴 Not Started**

بعد از گفتگو، Sky باید بتواند یک اقدام ساده پیشنهاد کند.

مثلاً:

```text id="8s7n0c"
Talk
  ↓
"I feel overwhelmed."
  ↓
Sky response
  ↓
┌───────────────────┐
│ Try a 2-min       │
│ breathing exercise│
└───────────────────┘
```

### Tasks

* [ ] Exercise model
* [ ] Breathing exercise
* [ ] Grounding exercise
* [ ] Journaling
* [ ] Relaxation
* [ ] Exercise recommendation

---

# 9. Phase 7 — Content Recommendation

**Status: 🔴 Not Started**

Sky بر اساس وضعیت کاربر محتوای مناسب پیشنهاد می‌دهد.

### Tasks

* [ ] Content model
* [ ] Categories
* [ ] Tags
* [ ] Content API
* [ ] Recommendation logic
* [ ] Video support
* [ ] Audio support
* [ ] Article support

---

# 10. Phase 8 — Mood Check

**Status: 🔴 Not Started**

در پایان Session:

```text id="7h9q2p"
How are you feeling now?
```

کاربر می‌تواند وضعیت خود را دوباره مشخص کند.

هدف:

> اندازه‌گیری تجربه کاربر، نه تشخیص پزشکی.

---

# 11. Phase 9 — Safety System

**Status: 🔴 Not Started**

این یکی از مهم‌ترین بخش‌های Sky است.

### Tasks

* [ ] Safety categories
* [ ] Risk detection
* [ ] Self-harm detection
* [ ] Crisis flow
* [ ] Dangerous content detection
* [ ] Safety resources
* [ ] Escalation system
* [ ] Safety logging

Sky نباید در شرایط بحرانی وانمود کند که می‌تواند جایگزین کمک فوری یا متخصص باشد.

---

# 12. Phase 10 — Mobile MVP

**Status: 🔴 Not Started**

بعد از آماده شدن Backend:

```text id="6k9f1r"
React Native
+
Expo
+
TypeScript
```

### MVP Screens

```text id="2j8x4n"
1. Welcome
2. Check-in
3. Talk
4. Response
5. Helpful Action
6. Content
7. Mood Check
8. Safety
```

هدف:

> ساخت یک تجربه کامل End-to-End.

---

# 13. Phase 11 — Web MVP

**Status: 🔴 Not Started**

نسخه Web با Next.js ساخته می‌شود.

هدف اولیه:

> تجربه مشابه Mobile برای کاربرانی که نمی‌خواهند اپ نصب کنند.

---

# 14. Phase 12 — Professional System

**Status: 🔴 Not Started**

در این مرحله متخصصان واقعی وارد سیستم می‌شوند.

### Tasks

* [ ] Professional registration
* [ ] Verification
* [ ] Qualification upload
* [ ] Admin review
* [ ] Professional dashboard
* [ ] Available requests
* [ ] Response system
* [ ] Time limits
* [ ] Professional guidelines
* [ ] Report system

---

# 15. Phase 13 — Human Support

**Status: 🔴 Not Started**

هدف:

متخصص بتواند در زمان آزاد خود به تعداد محدودی از کاربران کمک کند.

مثلاً:

```text id="z3b6k1"
Professional available
        ↓
Sees anonymous requests
        ↓
Chooses a request
        ↓
Reads user's message
        ↓
Writes response
        ↓
User receives response
```

این سیستم نباید تبدیل به Live Chat یا Video Call شود.

---

# 16. Phase 14 — Admin Panel

**Status: 🔴 Not Started**

Admin باید بتواند:

* [ ] Manage users
* [ ] Manage content
* [ ] Review reports
* [ ] Verify professionals
* [ ] Manage safety events
* [ ] Review system activity
* [ ] Suspend abusive accounts

---

# 17. Phase 15 — Privacy & Security

**Status: 🔴 Continuous**

این مرحله فقط یک Task نیست.

امنیت باید در تمام مراحل توسعه وجود داشته باشد.

### Tasks

* [ ] HTTPS
* [ ] Secure sessions
* [ ] Rate limiting
* [ ] Input validation
* [ ] Authorization
* [ ] Encryption
* [ ] Data retention policy
* [ ] Data deletion
* [ ] Privacy policy
* [ ] Terms of service
* [ ] Audit logs

---

# 18. Phase 16 — Closed Beta

**Status: 🔴 Not Started**

Sky ابتدا برای تعداد محدودی کاربر آزمایش می‌شود.

مثلاً:

```text id="m7x1z4"
10 Users
    ↓
30 Users
    ↓
100 Users
```

در این مرحله تمرکز روی:

* Usability
* Safety
* Performance
* User feedback
* Emotional experience

است.

---

# 19. Phase 17 — Public MVP

**Status: 🔴 Not Started**

بعد از اصلاح مشکلات Beta:

Sky می‌تواند به صورت عمومی منتشر شود.

نسخه اولیه باید کوچک باشد.

هدف:

> **Help people, not collect users.**

---

# 20. Phase 18 — Growth

**Status: 🔴 Future**

بعد از اثبات ارزش محصول:

* [ ] More professionals
* [ ] More content
* [ ] More languages
* [ ] Better recommendations
* [ ] Better AI
* [ ] Native iOS improvements
* [ ] Community partnerships
* [ ] Mental health organizations

---

# 21. Phase 19 — Long-Term Vision

**Status: 🔵 Future**

Sky می‌تواند در آینده به یک پلتفرم بزرگ‌تر برای سلامت روان تبدیل شود.

اما فقط در صورتی که قابلیت‌های جدید واقعاً به کاربر کمک کنند.

قابلیت‌های احتمالی:

* Personalized wellbeing plans
* Professional matching
* Long-term wellbeing tracking
* More advanced content recommendation
* Multi-language support
* Partnerships with mental-health organizations

---

# 22. MVP Definition

MVP واقعی Sky باید بتواند این مسیر را کامل کند:

```text id="j3f8qk"
User
 ↓
Anonymous Entry
 ↓
Emotional Check-in
 ↓
Talk
 ↓
Sky Response
 ↓
Helpful Action
 ↓
Content
 ↓
Mood Check
 ↓
Exit
```

اگر این مسیر به خوبی کار کند، Sky یک MVP واقعی دارد.

---

# 23. What We Will NOT Build First

در MVP:

* ❌ Social Network
* ❌ Followers
* ❌ Likes
* ❌ Public Profiles
* ❌ Video Calls
* ❌ Voice Calls
* ❌ Dating
* ❌ Public Chat
* ❌ Complex Gamification
* ❌ Paid Subscription
* ❌ Huge AI system

---

# 24. Development Order

ترتیب توسعه:

```text id="6f4x0z"
1. Backend Foundation
        ↓
2. Database
        ↓
3. Anonymous Session
        ↓
4. Emotional Check-in
        ↓
5. Talk Space
        ↓
6. Sky Response
        ↓
7. Helpful Actions
        ↓
8. Content
        ↓
9. Safety
        ↓
10. Mobile MVP
        ↓
11. Web MVP
        ↓
12. Professional System
        ↓
13. Admin
        ↓
14. Beta
        ↓
15. Public MVP
```

---

# 25. Current Mission

در حال حاضر هدف ما ساخت کل Sky نیست.

هدف فعلی:

> **ساخت اولین تجربه واقعی Sky که یک کاربر ناشناس بتواند وارد شود، احساسش را بیان کند و چند دقیقه بعد کمی سبک‌تر از قبل خارج شود.**

هر Feature جدید باید با این سؤال بررسی شود:

> **Does this help the user feel a little less alone?**

اگر جواب نه باشد، فعلاً آن Feature ساخته نمی‌شود.

---

# 26. First Real Milestone

اولین Milestone واقعی:

## Sky MVP v0.1

کاربر:

```text
Open
 ↓
Anonymous
 ↓
"I'm not okay."
 ↓
Talk
 ↓
Sky responds
 ↓
Simple helpful action
 ↓
"I'm feeling a little better."
 ↓
Exit
```

این اولین نسخه‌ای است که ارزش واقعی Sky را آزمایش می‌کند.

---

# 27. Final Principle

Sky قرار نیست همه مشکلات انسان‌ها را حل کند.

قرار است یک کار کوچک را خوب انجام دهد:

> **کمک کند یک انسان در یک لحظه سخت، احساس کند کمی کمتر تنهاست.**
