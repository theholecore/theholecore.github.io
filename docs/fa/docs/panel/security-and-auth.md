# امنیت و احراز هویت

![صفحه ورود گذر](/screenshot-login.png)

## امنیت پنل

- **هش رمز عبور:** Argon2id همراه با محدودیت نرخ تلاش ورود (Rate-Limit).
- **Passkey و 2FA:** پشتیبانی بومی WebAuthn/Passkey و تایید دومرحله‌ای TOTP با کدهای بازیابی رمزنگاری‌شده.
- **CSRF و هدرهای امنیتی:** اعتبارسنجی CSRF در تمام درخواست‌های تغییردهنده، CSP سخت‌گیرانه (`worker-src 'self' blob:`)، `nosniff`، `DENY` و `no-referrer`.
- **گاوصندوق رمزنگاری:** کلیدهای خصوصی، توکن کلودفلر و کانال‌های اعلان با AES-256-GCM رمزنگاری می‌شوند.

## سطوح دسترسی، کلیدهای API محدود و مینی‌اپ تلگرام (`v0.5.1`)

| نقش / اسکوپ | دسترسی |
| :--- | :--- |
| `super_admin` | کنترل کامل نودها، ورکرها، ادمین‌ها، نقش‌ها، وب‌هوک، بکاپ و تنظیمات امنیتی |
| `reseller` + `RolePolicy` | قالب‌های نقش سفارشی (`GET/PUT /api/v1/roles`) برای تعیین دقیق سقف حجم، HWID و دسترسی امکانات |
| `provisioning` / کلیدهای محدود | کلیدهای `dv_live_*` با سقف تعداد درخواست (`request_limit`)، تاریخ انقضا، چرخش یک‌کلیکی و مجوزهای ارثی یا سفارشی |
| `edge:<node_uuid>` | کلید `read_only` محدود به مسیرهای ایجنت و صف دستورات ریموت فقط برای یک نود مشخص |

- **احراز هویت Telegram Mini App:** اتصال حساب ادمین به آیدی تلگرام (`PUT /api/v1/admins/{id}/telegram`) و ورود امن با تایید HMAC داده‌های `initData` (`POST /api/v1/auth/telegram-miniapp`).
- **کلیدهای موقت یک‌بارمصرف:** صدور کلید زمان‌دار (`POST /api/v1/auth/temp-key` با `DIDVAN_TEMP_KEY_TTL_SECS`) برای راه‌اندازی یا بازیابی اضطراری.
- **سخت‌سازی پروکسی و متریک:** پشتیبانی از `DIDVAN_TRUSTED_PROXIES`، `DIDVAN_CORS_ALLOWED_ORIGINS`، `DIDVAN_METRICS_TOKEN`، `DIDVAN_DISABLE_METRICS` و `DIDVAN_DISABLE_OPENAPI`.

## امنیت ناوگان

- **پین‌کردن IP/CIDR نود:** مسدودسازی خودکار درخواست‌های ایجنت از IPهای غیرمجاز همراه با ثبت رویداد `agent.ip_rejected`.
- **چرخش یک‌کلیکی کلید نود:** تولید کلید جدید `edge:<node_uuid>` مستقیم از کارت همان نود.

برای گزارش محرمانهٔ آسیب‌پذیری‌ها، [راهنمای امنیتی گذر](https://github.com/theholecore/gozar/security/policy) را بخوانید.
