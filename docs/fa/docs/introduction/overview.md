# معرفی کلی

سازمان **theholecore** دو پروژه متن‌باز جفت‌شده به زبان **Rust** تحت لایسنس **AGPL-3.0** را نگهداری می‌کند:

| پروژه | مخزن | نقش | آخرین ریلیز |
| :--- | :--- | :--- | :--- |
| **گذر (`Gozar`)** | [theholecore/gozar](https://github.com/theholecore/gozar) | کنترل‌پلین، مدیریت ناوگان، موتور سابسکریپشن و رابط وب | `v0.5.1` |
| **`thehole`** | [theholecore/thehole](https://github.com/theholecore/thehole) | هسته پراکسی zero-allocation، ورکر REALITY و دفتر کل SQLite | `v0.2.0` |

## معماری سیستم

```text
Clients / Public Portal
  ├── HTTPS /sub & /portal ──▶ Gozar Control Plane (SQLite WAL + AES-256-GCM Vault)
  └── REALITY / XHTTP / Hy2 / WSS ──▶ Edge Nodes (thehole + gozar-agent)
                                         └── THEHOLE_LEDGER (Crash-Safe SQLite)
Optional: Cloudflare Worker (WSS) ──▶ Authenticated Origin TLS ──▶ Edge Node
```

## مرزهای طراحی

- **کنترل‌پلین خالص:** گذر فقط مدیریت دسترسی، سهمیه، روتینگ، هاست‌ها و ناوگان را انجام می‌دهد. فروش، کیف‌پول، پرداخت و ربات فروشگاه باید در سرویس خارجی متصل به Provisioning API پیاده‌سازی شوند.
- **اجرای Fail-Closed:** در حالت `THEHOLE_LEDGER`، نودهای لبه فقط تحت مجوزهای فعال و غیرمنقضی صادرشده توسط کنترلر واحد ترافیک را عبور می‌دهند.
- **استاندارد سخت‌گیرانه Rust:** هر دو workspace از Rust Edition 2024 با `deny(unsafe_code)` (جز مرزهای محدود و ممیزی‌شده در `thehole`)، `deny(unwrap_used)`، `deny(expect_used)` و `deny(panic)` استفاده می‌کنند.

## سازگاری نسخه‌ها

| نسخه Gozar | شاخه | نسخه سازگار `thehole` | توضیح |
| :--- | :--- | :--- | :--- |
| `v0.5.1` | `codex/didvan-fleet` | `v0.2.0` | موتور متغیرهای دو‌مرحله‌ای، بار زنده نود `{LOAD}` و مرتب‌سازی، هدرهای Happ/Hiddify در بدنه Raw/Base64/Clash، ۳۰+ متغیر محیطی، وب‌هوک HMAC، آنالیتیکس، کلیدهای API محدود، CLIها، Telegram Mini App، ربات تلگرام و SDK پایتون. |
| `v0.5.0` | `codex/didvan-fleet` | `v0.2.0` | هم‌سطحی کامل امکانات کنترلی PasarGuard (مراحل G1 تا G8): آنالیتیکس، IP آنلاین، وب‌هوک HMAC، قوانین UA، Outline/WireGuard، HWID، RolePolicy، صف دستور ریموت نود، مینی‌اپ تلگرام و SDK پایتون. |
| `v0.3.0` | `master` | `v0.2.0` | روتینگ و اوت‌باند یکپارچه با اسکوپ نود، تنظیمات Mux/Fragment روی هاست، پیش‌نمایش چندفرمتی و پشتیبانی اختیاری Cloudflare Worker WSS. |
| `v0.2.0` | `master` | `v0.2.0` | نسخه پایه جفت‌شده با ورکر `thehole-reality` و دفتر کل SQLite. |
