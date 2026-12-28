# Split-IP و ورکر کلودفلر

## XHTTP Split-IP (`xhttp-pair`)

در حالت Split-IP مسیر آپلود و دانلود روی دو IP یا سرور جداگانه در حالت‌های `stream-up` یا `packet-up` جدا می‌شود:

- **هسته آپلود:** مالک نشست VLESS، سوکت مقصد و حسابداری `THEHOLE_LEDGER` است.
- **هسته دانلود:** درخواست‌های `GET` کلاینت را می‌پذیرد و با لینک HTTP/2 احراز هویت‌شده (TLS یا REALITY تاییدشده) به سرور آپلود وصل می‌شود و نیازی به لیست کاربران ندارد.
- **فرمت کلاینت:** در خروجی `xray` JSON (`downloadSettings`) و لینک‌های VLESS سازگار منتشر می‌شود.

راهنمای کامل در [docs/split-ip.md](https://github.com/theholecore/gozar/blob/production/docs/split-ip.md).

## رله اختیاری Cloudflare Worker over WSS

فایل سبک ۳۰ خطی `worker/ingress.mjs` درخواست‌های WebSocket یک دامنه و یک مسیر ثابت را همراه هدر `X-Gozar-Worker` به یک Origin ثابت HTTPS فوروارد می‌کند.

### نکات مهم

- TLS روی لبه کلودفلر خاتمه می‌یابد و با اتصال دوم تاییدشده به Origin می‌رود؛ بنابراین کلودفلر در این مسیر یک واسط معتمد است.
- هدر `Origin` مرورگر، query string، پارامتر `?ed=`، subprotocol و HTTP عادی رد می‌شوند.
- هیچ نیازی به KV، Durable Objects یا دیتابیس نیست.
- روی Hostهای متصل به Worker، فعال کردن **Mux** و **TLS Fragment** مصرف سقف ۱۰۰,۰۰۰ ریکوئست روزانه پلن رایگان Workers را چندبرابر کاهش می‌دهد.
- برای ترافیک حجیم بدون سقف ۱۰۰K، استفاده از رکورد ابر نارنجی مستقیم (CDN-Direct) یا Cloudflare Snippets مناسب‌تر است.
