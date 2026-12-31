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
| `xray` | Xray-core | خروجی JSON برای VLESS با Split-IP، تنظیم صریح XMUX یا پدینگ XHTTP، یا گزینه‌های Mux و Fragment |
| `zurvan` | thehole | خروجی TOML با بخش `outbounds.transport.download_settings` برای Split-IP |
| `singbox` | Hiddify و کلاینت‌های sing-box | گروه‌های اوت‌باند با تست سلامت fallback |
| `clash` / `clash_meta` | Clash Verge / Mihomo | خروجی YAML با گروه fallback |
| `outline` | کلاینت Outline | خروجی JSON اختصاصی Shadowsocks |
| `wireguard` | WireGuard | فایل آماده `[Interface]` / `[Peer]` با پسوند `.conf` |

## موتور اشتراک، بار زنده نود و هدرهای Happ (`v0.5.1`)

![موتور اشتراک، پیش‌فرض‌های هدر Happ و متغیرهای تو‌در‌تو](/screenshot-sub-engine.png)

### موتور متغیرهای دو‌مرحله‌ای یکپارچه

متغیرها به‌صورت یکپارچه در ریمارک اینباند و هاست، مسیر WebSocket/XHTTP، `profile_title`، `announce`، `support_url`، `profile_web_page_url`، `announce_url`، همه مقادیر `response_headers`، API پورتال عمومی و پیش‌نمایش هاست جایگزین می‌شوند:

1. **مرحله ۱ (متغیرهای سفارشی تو‌در‌تو):** متغیرهای سفارشی ادمین روی سراسری اولویت دارند و پیش از متغیرهای داخلی جایگزین می‌شوند؛ بنابراین یک متغیر سفارشی مانند `PLAN_BANNER = VIP-{ADMIN_USERNAME}-{JALALI_EXPIRE_DATE}` در همه‌جا با `{PLAN_BANNER}` کار می‌کند.
2. **مرحله ۲ (متغیرهای داخلی):**
   - **بار زنده و منابع نود:** `{LOAD}` (`🟢 20%` / `🟡 55%` / `🟠 85%` / `🔴 95%`)، `{LOAD_EMOJI}`، `{LOAD_PERCENT}`، `{LOAD_LEVEL}`، `{NODE_FLAG}`، `{NODE_NAME}`، `{NODE_COUNTRY}`، `{NODE_CPU}`، `{NODE_RAM}`، `{NODE_CONNS}`، `{NODE_ONLINE}`، `{NODE_BW}`، `{NODE_UPTIME}`.
   - **کاربر، حجم و تاریخ شمسی:** `{USERNAME}`، `{EMAIL}`، `{NOTE}`، `{STATUS_TEXT}`، `{STATUS_EMOJI}`، `{DATA_USAGE}`، `{DATA_LIMIT}`، `{DATA_LEFT}`، `{USAGE_PERCENTAGE}`، `{USAGE_BAR}` (`██░░░░░░░░`)، `{JALALI_EXPIRE_DATE}`، `{EXPIRE_DATE}`، `{DAYS_LEFT}`، `{TIME_LEFT}`، `{ONLINE_IPS}`، `{DEVICE_LIMIT}`.
   - **کانفیگ و برندینگ:** `{SUB_URL}`، `{SUB_TOKEN}`، `{ADMIN_USERNAME}`، `{PROFILE_TITLE}`، `{SUPPORT_URL}`، `{PROTOCOL}`، `{TRANSPORT}`، `{SECURITY}`، `{SNI}`، `{PORT}`.

### مرتب‌سازی هوشمند بر اساس بار نود

در بخش **اشتراک‌ها ← پیکربندی موتور اشتراک** (`PUT /api/v1/subscriptions/advanced-settings`):
- **`auto_append_load`:** افزودن خودکار ` {LOAD}` به انتهای ریمارک‌هایی که توکن `{LOAD` ندارند (هنگام وجود تله‌متری زنده).
- **`sort_by_load`:** مرتب‌سازی خودکار کانفیگ‌ها از کمترین درصد بار نود به بیشترین.
- **`node_load_capacity`:** ظرفیت مرجع اتصال هر نود (`0` برابر مقدار محیطی `DIDVAN_CONFIG_LOAD_CAPACITY` با پیش‌فرض `1000`).

### هدرهای مدیریتی کلاینت‌ها (Happ / Hiddify / v2RayTun / Clash)

با دکمه‌های پیش‌فرض تک‌کلیک یا افزودن دستی در `response_headers` (مثل `hide-settings`، `subscription-always-hwid-enable`، `notification-subs-expire`، `subscription-auto-update-open-enable`، `ping-type`، `routing-enable`، `fallback-url`، `new-domain`، `dns`، `content-disposition`) می‌توانید رفتار کلاینت‌ها را کنترل کنید. وقتی `header_placement` روی `body_start` یا `body_end` باشد، تمام هدرهای اشتراک علاوه بر HTTP Header به‌صورت خطوط `#key: value` درون خروجی‌های `raw`، **`base64` (پیش از انکد)**، `clash`، `clash_meta` و `zurvan` درج می‌شوند.

### قوانین User-Agent، سیاست HWID و قالب‌های کامل

- **قوانین ترتیبی User-Agent:** تطبیق الگوهای wildcard (مثل `Happ/*`، `BadBot*`، `clash*|mihomo*`) برای انتخاب فرمت، تزریق هدر اختصاصی یا بلاک با کد `403`.
- **سیاست سراسری HWID و کاتالوگ اپ‌ها:** کنترل اجباری هدر `X-HWID`، سقف پیش‌فرض/حداقل/حداکثر دستگاه و لیست اپ‌های پورتال عمومی سازگار با HWID.
- **قالب‌های کامل و برندینگ هر ادمین:** ذخیره قالب‌های کامل JSON/YAML/TOML (`full-client-templates`) و دامنه/تیتر/متغیر اختصاصی هر فروشنده (`admins/{id}/sub-branding`).

### سازگاری Split-IP

در [ساخت توسعه](../core/split-ip-and-workers) هر پروفایل هر دو سمت را دارد. در Xray JSON، مقادیر `xmux` و `xPaddingBytes` را در `streamSettings.xhttpSettings` و زیرمجموعهٔ `downloadSettings.xhttpSettings` بررسی کنید. در TOML نام‌ها `xmux` و `x_padding_bytes` هستند. برای لینک VLESS خام و Base64 مطمئن شوید کلاینت هنگام ورود لینک، `extra.downloadSettings` را حفظ می‌کند. ورود لینک با thehole به‌صورت محلی آزمایش شد. Mux عمومی و XMUX دو تنظیم جدا هستند.

خروجی Clash و sing-box مسیرهای Split-IP را حذف می‌کند. خطای ۴۰۶ یعنی هیچ مسیر تأییدشده‌ای با فرمت درخواستی سازگار نیست. خطای ۵۰۳ یعنی فعلاً مسیر آماده‌ای وجود ندارد، مثلاً وقتی تنها جفت هنوز تأیید نشده است.

## پورتال عمومی (`/portal/{token}`)

باز کردن لینک سابسکریپشن در مرورگر، پورتال دوزبانه فارسی (RTL) / انگلیسی (LTR) را با `profile_title`، `support_url`، اعلان `announce`، نوار مصرف، وضعیت HWID، QR کد و ۸ لینک افزودن یک‌کلیکی کلاینت‌ها نمایش می‌دهد.
