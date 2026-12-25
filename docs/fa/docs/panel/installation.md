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

## بررسی نسخه فعال

در پنل به **System ← Runtime & Versions** بروید یا این دستور را اجرا کنید:

```bash
curl -s https://YOUR_PANEL_DOMAIN/api/v1/openapi.json | jq -r '.info.version'
```
