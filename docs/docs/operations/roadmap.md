# Engineering Roadmap

Full detailed specifications live in [theholecore/gozar/docs/roadmap](https://github.com/theholecore/gozar/tree/production/docs/roadmap).

## Planned Waves

| Wave | Target | Focus | Scope |
| :--- | :--- | :--- | :--- |
| **Wave 0** | `v0.3.x` | Security & Scale Hardening: lock `/metrics`, enforce `DIDVAN_PANEL_PATH`, `DIDVAN_TRUSTED_PROXIES`, `/sub/*` rate-limit + `ETag` cache, SQLite WAL tuning & retention, `DashMap` TTL eviction, TLS auto-renewal & DNS-01, offline fonts, remove hardcoded legacy group name | `gozar` only |
| **Wave 1** | `v0.4.0` | Wire existing `thehole` gems (`no_response_fallback`, `observatory`, `reverse`, `kTLS`/`splice` doctor), Xray v26 `finalmask`/`fm=`/XUDP/ECH/Hy2 JSON, Mihomo `anytls`/`xhttp`/`naive`, Clean IP/CIDR & SNI Pool, Disabled Split-IP Host, Client Relay Chain, SRR, 2026 client headers, Sub-only domains | `gozar` only |
| **Wave 2** | `v0.5.0` | Dynamic Water-Filling Quota Rebalancing across nodes, REALITY Auto-Fallback (`spare_targets`), Validate-Before-Swap + Rollback, remote `didvan-agent` command queue + NTP/BBR/kTLS doctor, Node GeoCheck, fleet IP-abuse & spike alerts, encrypted S3/R2/Telegram backups, HMAC webhooks | `gozar` + `agent` |
| **Wave 3** | `thehole v0.3.0` / `Gozar v0.6.0` | Non-VLESS managed edge (`Hysteria 2`, `AnyTLS`, `TUIC`, `WG`), Vision/`splice()`, `TCP Brutal`, UDP GSO, `PROXY protocol v2`, REALITY `ML-DSA-65`, AmneziaWG 2.0 (`I1–I5` CPS, `S3/S4`, dynamic `H1–H4`), new FinalMask plugins (`header-custom`, `noise`, `tsudoku`, `xdns`, `turn`), Chrome 155+ uTLS, per-user Mbps limits, zero-downtime hot reload | `thehole` + `gozar` |

## Explicit Non-Goals (Anti-Bloat)

- Built-in billing, wallets, payment gateways, or heavy shop bots inside the panel (use Provisioning API + HMAC webhooks).
- `XDRIVE` (Google Drive / S3 tunneling) inside `thehole`.
- Embedded `Lua` scripting engine inside FinalMask.
- Rewriting server-to-server raw tunnels (`Backhaul`, `Paqet`, `Waterwall`) inside `thehole` (integrate via `PROXY protocol v2` + Reverse Tunnel + Relay Chain instead).
