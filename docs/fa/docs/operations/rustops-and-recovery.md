# RustOps و بازیابی بحران

هر دو پروژه همراه با `rustops.toml`، `Dockerfile`، `docker-compose.yml` و ورک‌فلو خودکار GHCR (`.github/workflows/rustops.yml`) ارائه می‌شوند.

## ترتیب انتشار ایمیج‌ها

1. ابتدا شاخه هم‌نام [`theholecore/thehole`](https://github.com/theholecore/thehole) را پوش کنید تا `ghcr.io/theholecore/thehole:rustops` و تگ SHA ساخته شوند.
2. اطمینان حاصل کنید `theholecore/gozar` دسترسی خواندن به پکیج `thehole` را دارد (یا پکیج را **Public** کنید).
3. سپس [`theholecore/gozar`](https://github.com/theholecore/gozar) را پوش کنید تا ایمیج `ghcr.io/theholecore/gozar:rustops` بیلد و تست سلامت شود.

## بکاپ و ایمنی دفتر کل

- دیتابیس SQLite کنترلر، `DIDVAN_MASTER_KEY`، کانفیگ‌های تولیدشده و `THEHOLE_LEDGER` هر نود را هم‌زمان از طریق خاموشی تمیز یا `VACUUM INTO` بکاپ بگیرید.
- **بکاپ چندتکه تلگرام و پروکسی:** بکاپ‌های زمان‌بندی‌شده رمزنگاری‌شده از ارسال خودکار به تلگرام با تکه‌بندی (`DIDVAN_BACKUP_SPLIT_MB`، پیش‌فرض `48` مگابایت)، پروکسی HTTP/SOCKS5 (`DIDVAN_OUTBOUND_PROXY_URL`) و میرور اختصاصی تلگرام (`DIDVAN_TELEGRAM_API_BASE`) پشتیبانی می‌کنند.
- **وب‌هوک HMAC، صف ارسال و یادآورها:** وب‌هوک‌های ساختاریافته با امضای `HMAC-SHA256` دارای Outbox ماندگار با Retry، ارسال به Topicهای تلگرام و هشدار خودکار آستانه حجم و انقضای کاربران هستند.
- اکسپورت تنظیمات پنل شامل ledger و تخصیص‌ها نیست و حالت managed ادغام ناقص را رد می‌کند.
- **هرگز فایل‌های pin دفتر کل را برای صفر کردن شمارنده‌ها حذف نکنید.**

## تست یکپارچه جفت‌شده

```bash
unshare --user --map-root-user --net bash -c \
  'ip link set lo up && python3 -u tests/lifecycle.py target/release ../thehole/target/release/zurvan'
```
