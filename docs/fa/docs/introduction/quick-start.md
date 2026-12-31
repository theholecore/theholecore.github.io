# شروع سریع

در چند دقیقه **گذر (Gozar)** را روی Linux `x86_64` (glibc 2.39+) راه‌اندازی کنید.

## روش ۱: نصب از آرشیو ریلیز (`install.sh`)

آرشیوهای هم‌نسخه و فایل `SHA256SUMS` را از [ریلیزهای Gozar](https://github.com/theholecore/gozar/releases/tag/v0.5.1) و [ریلیزهای thehole](https://github.com/theholecore/thehole/releases/tag/v0.2.0) در پوشه‌های جدا دانلود کنید:

```bash
sha256sum --strict -c SHA256SUMS
tar -xzf gozar-v0.5.1-linux-x86_64.tar.gz
bash gozar-v0.5.1-linux-x86_64/install.sh
```

نصاب ابتدا چک‌سام فایل‌ها را تایید کرده و سپس symlink `current` را زیر `$HOME/.local/opt` یا `$PREFIX` تنظیم می‌کند.

## روش ۲: Docker Compose / RustOps

```bash
git clone https://github.com/theholecore/gozar.git
cd gozar
cp .env.example .env
```

مقادیر تصادفی مستقل حداقل ۳۲ بایتی برای `DIDVAN_MASTER_KEY` و `DIDVAN_ZURVAN_TOKEN` و اطلاعات ورود اولیه ادمین (`DIDVAN_INIT_USERNAME` و `DIDVAN_INIT_PASSWORD`) را تنظیم کنید و اجرا کنید:

```bash
docker compose up -d
curl -fsS http://127.0.0.1:8443/health
```

::: warning هشدار امنیتی
پس از ساخت اولین حساب ادمین، متغیرهای `DIDVAN_INIT_USERNAME` و `DIDVAN_INIT_PASSWORD` را از محیط اجرا حذف کنید و پنل را حتماً پشت HTTPS با `DIDVAN_SECURE_COOKIES=true` قرار دهید.
:::

## روش ۳: ساخت از سورس

پیش‌نیازها: **Rust 1.90+**، **Node.js 22+**، **pnpm 10+** و **Go 1.27+** (برای ساخت `thehole-reality`).

```bash
pnpm --dir web install --frozen-lockfile
pnpm --dir web run build
cargo build --workspace --locked --release
cargo test --workspace --locked
cargo clippy --workspace --all-targets --locked -- -D warnings
```
