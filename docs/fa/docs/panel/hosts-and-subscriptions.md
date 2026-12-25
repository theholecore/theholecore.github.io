# هاست‌ها و سابسکریپشن

گذر **Inbounds** (شنودگر سرور) را از **Hosts** (مشخصات اعلانی برای کلاینت) جدا می‌کند تا بتوانید آدرس CDN، پورت، SNI، Mux و TLS Fragment را برای هر خروجی مستقل تنظیم کنید.

![پورتال عمومی فارسی گذر](/screenshot-portal-fa.png)

## تنظیمات Host و دیباگر

- **Mux:** کنترل فعال بودن و `concurrency` (`1–128`) به‌ازای هر Host برای خروجی‌های `xray`، `singbox` و لینک VLESS.
- **TLS Fragment:** تنظیم `packets` (`tlshello` یا بازه)، `length` و `interval` روی هر Host.
- **مرتب‌سازی با Drag & Drop:** جابه‌جایی بصری اولویت نمایش هاست‌ها.
- **پیش‌نمایش چندفرمتی:** بررسی هدرهای واقعی HTTP و بدنه سابسکریپشن از طریق `GET /api/v1/hosts/preview/{user_id}?format=...` در فرمت‌های `base64`، `raw`، `xray`، `singbox`، `clash` و `zurvan`.

## فرمت‌های پشتیبانی‌شده

| فرمت | کلاینت‌های هدف | توضیح |
| :--- | :--- | :--- |
| `base64` / `raw` | v2rayNG, Shadowrocket, Streisand, Happ | لینک‌های استاندارد اشتراک‌گذاری |
| `xray` | کلاینت‌های Xray-core (`v26.x`) | لازم برای Split-IP XHTTP `downloadSettings`، Mux و TLS Fragment |
| `singbox` | Hiddify و کلاینت‌های sing-box | گروه‌های اوت‌باند با تست سلامت fallback |
| `clash` | Clash Verge / Mihomo | خروجی YAML با گروه fallback |

## پورتال عمومی (`/portal/{token}`)

باز کردن لینک سابسکریپشن در مرورگر، پورتال دوزبانه فارسی (RTL) / انگلیسی (LTR) را با `profile_title`، `support_url`، اعلان `announce`، نوار مصرف، وضعیت HWID، QR کد و ۸ لینک افزودن یک‌کلیکی کلاینت‌ها نمایش می‌دهد.
