# معماری هسته `thehole`

**`thehole`** ([theholecore/thehole](https://github.com/theholecore/thehole)) هسته پراکسی چندپلتفرمی و memory-safe نوشته‌شده با Rust است که لایه اجرایی (Data Plane) پنل گذر را تشکیل می‌دهد.

## کریت‌های Workspace

| کریت | مسئولیت |
| :--- | :--- |
| `zurvan-common` | traitهای پایه، درخت لغو، ردیاب اتصال، slab pool و رله zero-allocation |
| `zurvan-config` | شمای TOML/JSON/YAML، validator، پنهان‌سازی اسرار و کدک لینک‌ها |
| `zurvan-net` | سوکت‌فکتوری، Happy Eyeballs v2، بهینه‌سازی‌های لینوکس (`splice`/`kTLS`/`io_uring`/`TPROXY`) |
| `zurvan-crypto` | AEAD، X25519، ML-KEM-768، BLAKE3 و فیلتر replay |
| `zurvan-tls` | TLS 1.3 پساکوانتومی (`rustls`/`aws-lc-rs`)، ECH، اثرانگشت uTLS و IPC ورکر REALITY |
| `zurvan-dns` | مسیریاب Split-DNS (`DoH`/`DoT`/`DoQ`/`DoH3`/`UDP`/`TCP`)، کش SWR و FakeIP |
| `zurvan-route` | sniffer چندپروتکلی، شناسایی فرآیند و قوانین `.zrs` به روش `mmap` |
| `zurvan-transport` | XHTTP، WebSocket، HTTPUpgrade، gRPC، mKCP، Meek، `sing-mux` v1، QUIC و FinalMask |
| `zurvan-proto` | VLESS/Vision/PQ/XUDP، VMess، Trojan، SS-2022، AnyTLS، ShadowTLS، Hy2، TUIC، WG و تونل‌های DNS |
| `zurvan-tun` | درایورهای بومی TUN (Linux، Wintun، Darwin `utun`، Android `VpnService`) |
| `zurvan-core` | گروه‌های اوت‌باند، chaining، circuit breaker، hot-reload با `arc-swap` و ledger meter |
| `zurvan-api` | REST/WS API سازگار با Clash، API مدیریت کاربران و `/metrics` |
| `zurvan-ffi` | رابط C ABI و SDK موبایل (`libzurvan_ffi.so`, `zurvan.h`) |
| `zurvan-cli` | باینری واحد `zurvan` (پروفایل‌های `full` و `lite`) |

## تضمین‌های اجرایی

- **رله بدون تخصیص حافظه:** استفاده از بافرهای `4–64 KiB` با صفر تخصیص heap در حلقه پایدار رله.
- **دفتر کل ضدکرش (`THEHOLE_LEDGER`):** رزرو حجم قبل از ارسال و تایید پس از نوشتن در SQLite.
- **محدوده ایزوله `unsafe_code`:** کریت‌های امن با `#![forbid(unsafe_code)]` محافظت می‌شوند و بلوک‌های محدود `unsafe` صرفاً در `zurvan-net`، `zurvan-route` و `zurvan-ffi` قرار دارند.
