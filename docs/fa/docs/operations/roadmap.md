# نقشه راه مهندسی

نسخه کامل و جزئیات پیاده‌سازی هر موج در [theholecore/gozar/docs/roadmap](https://github.com/theholecore/gozar/tree/production/docs/roadmap) نگهداری می‌شود.

## موج‌های برنامه‌ریزی‌شده

| موج | نسخه هدف | تمرکز اصلی | دامنه |
| :--- | :--- | :--- | :--- |
| **موج ۰** | `v0.3.x` | هاردنینگ و مقیاس‌پذیری: قفل `/metrics`، اعمال واقعی `DIDVAN_PANEL_PATH`، `DIDVAN_TRUSTED_PROXIES`، Rate-Limit و `ETag` کش روی `/sub/*`، تیونینگ SQLite WAL و Retention، رفع نشت `DashMap`، اصلاح تمدید TLS و DNS-01، فونت آفلاین و حذف نام قدیمی گروه | فقط `gozar` |
| **موج ۱** | `v0.4.0` | اکسپوز طلاهای آماده `thehole` (`no_response_fallback`، `observatory`، `reverse`)، خروجی Xray v26 (`finalmask`/`fm=`/XUDP/ECH/Hy2 JSON)، Mihomo مدرن، Clean IP/CIDR و SNI Pool، Split-IP Disabled Host، Relay Chain، SRR و جداسازی دامنه ساب | فقط `gozar` |
| **موج ۲** | `v0.5.0` | تقسیم پویای سهمیه نودها (Water-Filling)، REALITY Auto-Fallback (`spare_targets`)، Validate-Before-Swap + Rollback، صف دستور ریموت در `didvan-agent` + چک NTP/BBR/kTLS، Node GeoCheck، کنترل IP Abuse کل ناوگان، بکاپ رمزنگاری‌شده S3/R2/Telegram و وب‌هوک HMAC | `gozar` + `agent` |
| **موج ۳** | `thehole v0.3.0` / `Gozar v0.6.0` | باز کردن Edge Managed برای پروتکل‌های غیر-VLESS، Vision/`splice()`، `TCP Brutal`، UDP GSO، `PROXY protocol v2`، REALITY `ML-DSA-65`، AmneziaWG 2.0 (`I1–I5` CPS، `S3/S4`، بازه `H1–H4`)، FinalMaskهای جدید، uTLS Chrome 155+، سقف سرعت Mbps کاربر و Hot-Reload بدون قطعی | `thehole` + `gozar` |

## خط قرمزها (Anti-Bloat)

- عدم پیاده‌سازی سیستم فروش، کیف‌پول، پرداخت و ربات فروشگاه داخل پنل (اتصال از طریق Provisioning API + HMAC Webhooks).
- عدم پیاده‌سازی `XDRIVE` (Google Drive / S3) داخل `thehole`.
- عدم افزودن موتور اسکریپت `Lua` به FinalMask.
- عدم بازنویسی تانل‌های خام سرور-به-سرور (`Backhaul` / `Paqet` / `Waterwall`) داخل هسته.
