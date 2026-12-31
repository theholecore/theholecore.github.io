# نقشه راه مهندسی

نسخه کامل و جزئیات پیاده‌سازی هر موج در [theholecore/gozar/docs/roadmap](https://github.com/theholecore/gozar/tree/production/docs/roadmap) نگهداری می‌شود.

## پیشرفت Split-IP در ۲۶ دسامبر ۲۰۲۶

**آزمون محلی موفق بوده و انتشار انجام نشده است.** در [جفت مدیریت‌شده](../core/split-ip-and-workers) پورت، مسیر، Host، هویت TLS یا REALITY، پدینگ و XMUX هر سمت مستقل‌اند. هر دو حالت آپلود با هویت مشترک، هویت مستقل و امنیت ترکیبی در هر دو جهت آزمایش شدند. در هر ۱۲ حالت، انتقال با [Xray JSON، فایل TOML و لینک VLESS](../panel/hosts-and-subscriptions) موفق بود.

در آزمایش جداگانه روی شبکهٔ محلی ۶۰۰۰ تبادل با یک حساب در هر اجرا و ۱۶ کارگر انجام شد. ظرفیت کاربران هم‌زمان و پایداری روی شبکهٔ واقعی هنوز سنجیده نشده است.

۱. ارتقا و بازگشت با بسته‌های انتشار را روی یک جفت آزمایشی بررسی کنید. به‌روزرسانی اشتراک و ثبت مصرف فقط روی مالک آپلود را بسنجید.

۲. ورود پروفایل روی دستگاه واقعی را آزمایش کنید. موفقیت اتصال را طی ۱۴ روز به تفکیک شبکه، نسخهٔ کلاینت و ساعت اوج اندازه بگیرید.

۳. آزمون بار چندکاربرهٔ ۷۲ ساعته را با سنجش ظرفیت بین نودها، حافظه، اتصال مجدد و صحت سهمیه انجام دهید.

نسخه‌های هدف جدول زیر برآورد برنامه‌ریزی‌اند. برای تنظیمات مستقل هنوز نسخهٔ انتشار تعیین نشده است.

## دستاوردهای منتشرشده (`v0.5.0` و `v0.5.1`)

- **`v0.5.0` (هم‌سطحی امکانات PasarGuard، مراحل G1 تا G8):** وب‌هوک‌های ساختاریافته HMAC-SHA256 با Outbox ماندگار، پروکسی، Topic تلگرام و یادآورهای آستانه؛ آنالیتیکس ناوگان، IPهای آنلاین زنده، مصرف ادمین و نگهداری داده؛ قوانین User-Agent، خروجی Outline/WireGuard، توکن‌های شمسی، سیاست HWID، کاتالوگ اپ‌ها و قالب‌های کامل؛ `RolePolicy`، کلیدهای API محدود/قابل‌چرخش، عملیات گروهی و پاکسازی منقضی‌ها؛ CLIهای `didvan` و `didvan-node`، بسته `iran-sanction`، بکاپ چندتکه تلگرام، کلید موقت و صف دستور ریموت نود؛ ورود Telegram Mini App، ربات `didvan-bot` و SDK رسمی Async پایتون.
- **`v0.5.1` (موتور متغیر یکپارچه، بار زنده نود و ۳۰+ متغیر محیطی):** متغیرهای سفارشی دو‌مرحله‌ای (تو‌در‌تو) در کل سیستم (ریمارک، مسیر، تیتر، اطلاعیه، هدرها، پورتال و پیش‌نمایش)، توکن‌های بار زنده نود (`{LOAD}`، `{NODE_FLAG}`، `{NODE_CPU}`، `{NODE_RAM}`، `{NODE_BW}`)، گزینه‌های `auto_append_load` و `sort_by_load`، پیش‌فرض‌های هدر Happ/Hiddify/v2RayTun/Clash و درج خطوط `#header:` در خروجی Raw/Base64/Clash به همراه بیش از ۳۰ متغیر محیطی کنترلر و ایجنت.

## صف اصلاحات بعدی (`v0.5.2` · ممیزی پنل و تنظیمات)

موارد زیر در ممیزی خط‌به‌خط `v0.5.1` در برابر پاسارگارد به‌عنوان تنظیمات بی‌اثر در اجرا، بایپس مسیر یا کمبود UI ثبت شده‌اند (جزئیات کامل با شماره خط در [00-pasarguard-feature-gaps.md](https://github.com/theholecore/gozar/blob/codex/didvan-fleet/docs/roadmap/00-pasarguard-feature-gaps.md)):

- **اصلاحات اجرایی و امنیتی بک‌اند (`P52-1` تا `P52-7`):**
  - هدایت `/sub/{token}/raw` از مسیر `render_download` (در حال حاضر مستقیم `list_inbounds()` را می‌خواند و HWID، قوانین UA، هاست‌ها، مرتب‌سازی بار، متغیرها و هدرهای Happ را دور می‌زند).
  - اعمال واقعی `RolePolicy` (`RoleLimits`، `RoleFeatures`، `RoleAccess`، `RoleHwidSettings` و قطع کاربران هنگام محدودشدن نماینده) در هندلرهای سرور همراه با ویرایشگر UI.
  - مصرف واقعی قالب‌های ذخیره‌شده `FullClientTemplate` در زمان رندر `/sub/{token}` (فعلاً فقط CRUD است).
  - اعمال واقعی `hwid.fallback_limit`، `min_limit`، `max_limit` و `require_hwid_for_manual_sub` در `devices::record` و `record_fetch`.
  - اتصال واقعی `AdvancedSubSettings.url_prefix` (فعلاً Route ندارد و 404 می‌دهد) و `clients_limit` (فعلاً خوانده نمی‌شود).
  - نوشتن `DIDVAN_IP_ALLOWLIST`، `DIDVAN_TLS_HOST`، `DIDVAN_TLS_CERT` و `DIDVAN_TLS_KEY` در `sync_env_file_if_present` هنگام ذخیره تنظیمات پنل.
  - اکسپوز `on_hold_timeout_action` (`activate | disable | delete`) در DTOهای ساخت/ویرایش کاربر و فرم UI کاربران.
- **تکمیل UI تنظیمات و سازگاری لینک‌های قدیمی (`P52-8` تا `P52-11`):**
  - افزودن فرم مدیریت برندینگ اختصاصی هر ادمین (`AdminSubBranding`)، کنترل‌های `allow_browser_config`/`disable_sub_template` و دکمه ساخت کلید موقت (`Temp Key`).
  - رفع هاردکد `reset_strategy: "monthly"` در Plan Preset، افزودن فیلد توکن DNS-01 و ترجمه دکمه‌های `PanelSettingsPage`، و افزودن پسوندهای `outline`/`wireguard` به `legacy.rs`.

## موج‌های برنامه‌ریزی‌شده

| موج | نسخه هدف | تمرکز اصلی | دامنه |
| :--- | :--- | :--- | :--- |
| **موج ۰** | `v0.3.x` | هاردنینگ و مقیاس‌پذیری: قفل `/metrics`، اعمال واقعی `DIDVAN_PANEL_PATH`، `DIDVAN_TRUSTED_PROXIES`، Rate-Limit و `ETag` کش روی `/sub/*`، تیونینگ SQLite WAL و Retention، رفع نشت `DashMap`، اصلاح تمدید TLS و DNS-01، فونت آفلاین و حذف نام قدیمی گروه | فقط `gozar` |
| **موج ۱** | `v0.4.0` | اکسپوز طلاهای آماده `thehole` (`no_response_fallback`، `observatory`، `reverse`)، خروجی Xray v26 (`finalmask`/`fm=`/XUDP/ECH/Hy2 JSON)، Mihomo مدرن، Clean IP/CIDR و SNI Pool، ارجاع به Host غیرفعال برای دانلود Split-IP، Relay Chain، SRR و جداسازی دامنه ساب | فقط `gozar` |
| **موج ۲** | `v0.5.0` | تقسیم پویای سهمیه نودها (Water-Filling)، REALITY Auto-Fallback (`spare_targets`)، Validate-Before-Swap + Rollback، صف دستور ریموت در `didvan-agent` + چک NTP/BBR/kTLS، Node GeoCheck، کنترل IP Abuse کل ناوگان، بکاپ رمزنگاری‌شده S3/R2/Telegram و وب‌هوک HMAC | `gozar` + `agent` |
| **موج ۳** | `thehole v0.3.0` / `Gozar v0.6.0` | باز کردن Edge Managed برای پروتکل‌های غیر-VLESS، Vision/`splice()`، `TCP Brutal`، UDP GSO، `PROXY protocol v2`، REALITY `ML-DSA-65`، AmneziaWG 2.0 (`I1–I5` CPS، `S3/S4`، بازه `H1–H4`)، FinalMaskهای جدید، uTLS Chrome 155+، سقف سرعت Mbps کاربر و Hot-Reload بدون قطعی | `thehole` + `gozar` |

## خط قرمزها (Anti-Bloat)

- عدم پیاده‌سازی سیستم فروش، کیف‌پول، پرداخت و ربات فروشگاه داخل پنل (اتصال از طریق Provisioning API + HMAC Webhooks).
- عدم پیاده‌سازی `XDRIVE` (Google Drive / S3) داخل `thehole`.
- عدم افزودن موتور اسکریپت `Lua` به FinalMask.
- عدم بازنویسی تانل‌های خام سرور-به-سرور (`Backhaul` / `Paqet` / `Waterwall`) داخل هسته.
