# نصب و متغیرهای محیطی

گذر به‌صورت یک باینری مستقل (`gozar` ساخته‌شده از `didvan-server`) اجرا می‌شود و رابط کاربری React 19 داخل آن با `rust-embed` باندل شده است. نودهای ریموت `gozar-agent` را کنار هسته `thehole` اجرا می‌کنند.

## متغیرهای کنترلر (`gozar`)

| متغیر | کاربرد | نکته |
| :--- | :--- | :--- |
| `DIDVAN_LISTEN` | آدرس و پورت شنود (پیش‌فرض `0.0.0.0:8443`) | پشت Reverse Proxy روی `127.0.0.1:8443` بگذارید |
| `DIDVAN_DATABASE_URL` | مسیر SQLite WAL (مثلاً `sqlite:///data/didvan.db`) | روی والیوم ماندگار باشد |
| `DIDVAN_MASTER_KEY` | کلید رمزنگاری گاوصندوق AES-256-GCM | الزامی، حداقل ۳۲ بایت تصادفی |
| `DIDVAN_ZURVAN_TOKEN` | توکن احراز هویت API مدیریت هسته | الزامی، حداقل ۳۲ بایت تصادفی |
| `DIDVAN_ZURVAN_BIN` | مسیر مطلق باینری `thehole` (`zurvan`) | برای مدیریت هسته محلی |
| `DIDVAN_ZURVAN_API` | آدرس REST API هسته محلی | loopback یا شبکه خصوصی Docker |
| `DIDVAN_ZURVAN_CONFIG` | مسیر فایل کانفیگ TOML هسته | ماندگار با دسترسی محدود |
| `DIDVAN_PANEL_PATH` | پیشوند اختیاری مسیر پنل | پیش‌فرض `/` |
| `DIDVAN_SECURE_COOKIES` | فعال‌سازی پرچم `Secure` روی کوکی نشست | روی HTTPS مقدار `true` |
| `DIDVAN_SUB_PATH_PREFIX` / `DIDVAN_SUB_DOMAIN` | پیشوند دلخواه لینک اشتراک (پیش‌فرض `/sub`) و دامنه اختصاصی لینک‌ها | اختیاری برای برندینگ/مخفی‌سازی |
| `DIDVAN_CONFIG_LOAD_CAPACITY` | ظرفیت مرجع اتصال نود (`10..1000000`، پیش‌فرض `1000`) برای محاسبه `{LOAD}` | وقتی `node_load_capacity` پنل `0` است |
| `DIDVAN_TRUSTED_PROXIES` / `DIDVAN_CORS_ALLOWED_ORIGINS` | IPهای Reverse Proxy مورد اعتماد و دامنه‌های مجاز CORS | مفید برای پروکسی و Mini App |
| `DIDVAN_METRICS_TOKEN` / `DIDVAN_DISABLE_METRICS` / `DIDVAN_DISABLE_OPENAPI` | محافظت توکن Bearer روی `/metrics` یا غیرفعال‌سازی `/metrics` و OpenAPI | سخت‌سازی محیط عملیاتی |
| `DIDVAN_OUTBOUND_PROXY_URL` / `DIDVAN_TELEGRAM_API_BASE` | پروکسی سراسری HTTP/SOCKS5 و میرور اختصاصی Bot API تلگرام | کاربردی در شبکه‌های فیلترشده |
| `DIDVAN_LOG_LEVEL` / `DIDVAN_LOG_FORMAT` | سطح لاگ و فرمت خروجی (`pretty` / `compact` / `json`) | پیش‌فرض `pretty` |
| `DIDVAN_SESSION_TTL_HOURS` / `DIDVAN_TEMP_KEY_TTL_SECS` | عمر نشست ادمین (`1..720` ساعت) و کلید موقت یک‌بارمصرف (`60..3600` ثانیه) | پیش‌فرض `24` و `300` |
| `DIDVAN_BACKUP_SPLIT_MB` / `DIDVAN_MAX_BODY_MB` | اندازه هر تکه بکاپ تلگرام (`1..49` مگابایت) و سقف بدنه HTTP (`1..128`) | پیش‌فرض `48` و `16` |
| `THEHOLE_LEDGER` | مسیر مطلق فایل SQLite دفتر کل | برای سهمیه‌های ضدکرش الزامی |

## متغیرهای ایجنت نود (`gozar-agent`)

| متغیر | کاربرد |
| :--- | :--- |
| `DIDVAN_CONTROLLER_URL` | آدرس HTTPS کنترلر (تا ۸ آدرس با کاما) |
| `DIDVAN_NODE_NAME` | نام یکتای نود ثبت‌شده در پنل |
| `DIDVAN_API_KEY` | کلید محدود `read_only` با نام `edge:<node_uuid>` |
| `DIDVAN_ZURVAN_CONFIG` | مسیر محلی فایل TOML هسته نود |
| `DIDVAN_ZURVAN_API_URL` | آدرس loopback هسته محلی نود |
| `DIDVAN_ZURVAN_TOKEN` | `api.secret` اختصاصی همان نود |
| `DIDVAN_HEARTBEAT_SECS` | بازه ارسال heartbeat بر حسب ثانیه (پیش‌فرض `15`) |
| `DIDVAN_AGENT_HTTP_TIMEOUT_SECS` / `DIDVAN_AGENT_RETRY_DELAY_SECS` | تایم‌اوت درخواست به کنترلر (`2..60s`) و تاخیر تلاش مجدد failover (`0..30s`) |
| `DIDVAN_AGENT_PROXY_URL` | پروکسی اختیاری HTTP/SOCKS5 برای ارتباط ایجنت با کنترلر |
| `DIDVAN_AGENT_DISABLE_COMMANDS` | مقدار `true` برای غیرفعال‌کردن اجرای دستورات ریموت صف‌شده از کنترلر |

مرجع کامل ۳۰+ متغیر در [docs/configuration-env.md](https://github.com/theholecore/gozar/blob/codex/didvan-fleet/docs/configuration-env.md) و بسته‌های شبکه‌های تحریمی در `packaging/iran-sanction/` قرار دارند.

## ابزارهای CLI (`didvan` و `didvan-node`)

- `didvan` — منوی تعاملی کنترلر (`status`، `start`، `stop`، `restart`، `logs`، `reset-pass`، `update`، `uninstall`).
- `didvan-node` — ابزار CLI اختصاصی نود لبه (`status`، `logs`، `restart`، `update`، `doctor`).

## بررسی نسخه فعال

در پنل به **System ← Runtime & Versions** بروید یا این دستور را اجرا کنید:

```bash
curl -s https://YOUR_PANEL_DOMAIN/api/v1/openapi.json | jq -r '.info.version'
```
