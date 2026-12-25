# پروتکل‌ها و ترنسپورت‌ها

## ماتریس پروتکل‌های پشتیبانی‌شده

| دسته | پیاده‌سازی‌ها |
| :--- | :--- |
| **TCP و ضد-DPI** | `VLESS v0` (`xtls-rprx-vision`، `mlkem768x25519plus` 0-RTT)، `VMess AEAD`، `Trojan`، `Shadowsocks 2022`، `AnyTLS`، `ShadowTLS v3`، `NaiveProxy`، `SSH`، `Mieru` |
| **UDP و QUIC** | `Hysteria 1 & 2` (Salamander و Port Hopping)، `TUIC v5`، `WireGuard` / WARP، `MASQUE`، رله `XUDP` |
| **ترنسپورت‌ها** | `XHTTP` (`auto`، `packet-up`، `stream-up`، `stream-one`، Split-IP `xhttp-pair`)، `WebSocket` (0-RTT و `worker-ws`)، `HTTPUpgrade`، `gRPC`، `mKCP`، `Meek`، `sing-mux v1` |
| **TLS و استتار** | TLS 1.3 پساکوانتومی (`X25519MLKEM768`)، `ECH`، اثرانگشت uTLS، ورکر ایزوله **REALITY** (`thehole-reality`)، `FinalMask` |
| **ویژه** | تونل‌های DNS، ابزارهای Reverse Tunnel، `no_response_fallback` با replay بسته اول و `observatory` |

## ورکر رسمی REALITY (`thehole-reality`)

روی لینوکس باید باینری همراه `thehole-reality` با Go `1.27` ساخته شود:

```bash
cd packaging/reality && go test ./... && go vet ./...
bash packaging/reality/build.sh
```

اتصالات TCP پذیرفته‌شده از طریق یک Unix socket خصوصی به ورکر تحویل داده می‌شوند و هیچ پورت شنود اضافه‌ای باز نمی‌شود.

::: warning وضعیت Qualification
در حالت managed (`THEHOLE_LEDGER`) فعلاً فقط **VLESS** پشتیبانی می‌شود و تست مرجع ایزوله روی VLESS خام + REALITY با Xray `26.12.22` انجام شده است.
:::
