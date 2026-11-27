# ساخت APK اندروید

1. بک‌اند باید روی یک آدرس **HTTPS عمومی** باشد (نه localhost).
   در `CORS_ORIGINS` بک‌اند این را هم اضافه کن: `https://localhost`
2. در گیت‌هاب: Settings ← Secrets and variables ← Actions ← Variables
   یک متغیر بساز: `VITE_API_URL` = `https://آدرس-بک‌اند-تو/api`
3. تب Actions ← «Build Android APK» ← Run workflow
4. بعد از چند دقیقه، فایل `sky-debug-apk` را از پایین صفحه اجرا دانلود کن، از حالت zip دربیاور و `app-debug.apk` را روی گوشی نصب کن.

این نسخه debug است؛ برای بازار/مایکت لازم است نسخه release با امضای خودت ساخته شود.
