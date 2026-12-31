# Engineering Roadmap

Full detailed specifications live in [theholecore/gozar/docs/roadmap](https://github.com/theholecore/gozar/tree/production/docs/roadmap).

## Split-IP progress · 26 December 2026

**Verified locally, unreleased.** [Managed pairs](../core/split-ip-and-workers) support independent ports, paths, hosts, TLS or REALITY identities, XMUX and padding. Both upload modes passed with shared identities, independent identities and mixed security in both directions. All 12 cases transferred data using [Xray JSON, native TOML and VLESS URI](../panel/hosts-and-subscriptions).

A separate loopback check completed 6,000 exchanges with one account per run and 16 workers. Concurrent subscriber capacity and field reliability remain unmeasured.

1. Test packaged upgrades and rollback on a staged pair. Verify subscription refresh and single-owner accounting.
2. Repeat imports on real devices. Measure 14 days of connection success by network, client version and peak period.
3. Run a 72-hour multi-user load test and measure inter-node throughput, memory, reconnects and quota accuracy.

The version targets below are planning estimates. No release has been assigned to the independent settings.

## Shipped Milestones (`v0.5.0` & `v0.5.1`)

- **`v0.5.0` (PasarGuard Parity Stages G1–G8):** Structured HMAC-SHA256 webhooks with persistent outbox/proxy/Telegram topics & threshold reminders; fleet analytics, live online IPs, admin usage & retention/rollup; User-Agent rules, Outline/WireGuard exports, Jalali tokens, HWID policy, app catalog & full client templates; granular `RolePolicy`, metered/rotatable API keys, bulk template ops & expired cleanup; `didvan` & `didvan-node` CLIs, `packaging/iran-sanction/`, Telegram split backups, temp keys & remote node command queue; Telegram Mini App HMAC auth, standalone `didvan-bot` companion & async Python `didvan-sdk`.
- **`v0.5.1` (Unified Variable Engine, Live Node Load & Runtime Env Vars):** Two-pass nested custom variables applied everywhere (remarks, paths, title, announce, headers, portal, host preview), live node load tokens (`{LOAD}`, `{LOAD_EMOJI}`, `{NODE_FLAG}`, `{NODE_CPU}`, `{NODE_RAM}`, `{NODE_BW}`), `auto_append_load`, `sort_by_load`, Happ/Hiddify/v2RayTun/Clash presets & Base64 inline `#header:` placement, plus 30+ controller/agent runtime environment variables.

## Next Patch Backlog (`v0.5.2` · Panel & Settings Audit)

Items verified as stored-only, bypassed, or missing UI during the `v0.5.1` PasarGuard panel/settings audit (tracked in [00-pasarguard-feature-gaps.md](https://github.com/theholecore/gozar/blob/codex/didvan-fleet/docs/roadmap/00-pasarguard-feature-gaps.md)):

- **P0/P1 Runtime Enforcement Fixes (`P52-1`–`P52-7`):**
  - Route `/sub/{token}/raw` through `render_download` (currently reads `list_inbounds()` directly, bypassing HWID, UA rules, hosts, load sorting, variables, and Happ headers).
  - Enforce stored `RolePolicy` (`RoleLimits`, `RoleFeatures`, `RoleAccess`, `RoleHwidSettings`, auto-disable/disconnect) in server handlers and expose a full UI editor.
  - Consume saved `FullClientTemplate` entries during `/sub/{token}` rendering instead of CRUD-only storage.
  - Enforce `hwid.fallback_limit`, `min_limit`, `max_limit`, and `require_hwid_for_manual_sub` inside `devices::record` / `record_fetch`.
  - Wire or clean up `AdvancedSubSettings.url_prefix` (currently not mounted as an Axum route) and `clients_limit` (unread).
  - Persist `DIDVAN_IP_ALLOWLIST`, `DIDVAN_TLS_HOST`, `DIDVAN_TLS_CERT`, and `DIDVAN_TLS_KEY` in `sync_env_file_if_present` when saving Panel Settings.
  - Expose `on_hold_timeout_action` (`activate | disable | delete`) in `CreateUserRequest`/`UpdateUserRequest` and the Users UI.
- **P1/P2 Panel UI & Legacy Compatibility (`P52-8`–`P52-11`):**
  - Add UI editors for per-admin `AdminSubBranding` (custom domain, title, support URL, custom variables), `allow_browser_config` / `disable_sub_template`, and 1-click **Generate Temp Key**.
  - Replace hardcoded `reset_strategy: "monthly"` in Plan Presets, add DNS-01 provider token fields and missing translations in Panel Settings, and add `outline`/`wireguard` tail mappings to `legacy.rs`.

## Planned Waves

| Wave | Target | Focus | Scope |
| :--- | :--- | :--- | :--- |
| **Wave 0** | `v0.3.x` | Security & Scale Hardening: lock `/metrics`, enforce `DIDVAN_PANEL_PATH`, `DIDVAN_TRUSTED_PROXIES`, `/sub/*` rate-limit + `ETag` cache, SQLite WAL tuning & retention, `DashMap` TTL eviction, TLS auto-renewal & DNS-01, offline fonts, remove hardcoded legacy group name | `gozar` only |
| **Wave 1** | `v0.4.0` | Wire existing `thehole` gems (`no_response_fallback`, `observatory`, `reverse`, `kTLS`/`splice` doctor), Xray v26 `finalmask`/`fm=`/XUDP/ECH/Hy2 JSON, Mihomo `anytls`/`xhttp`/`naive`, Clean IP/CIDR & SNI Pool, reference a disabled Host for the download endpoint, Client Relay Chain, SRR, 2026 client headers, Sub-only domains | `gozar` only |
| **Wave 2** | `v0.5.0` | Dynamic Water-Filling Quota Rebalancing across nodes, REALITY Auto-Fallback (`spare_targets`), Validate-Before-Swap + Rollback, remote `didvan-agent` command queue + NTP/BBR/kTLS doctor, Node GeoCheck, fleet IP-abuse & spike alerts, encrypted S3/R2/Telegram backups, HMAC webhooks | `gozar` + `agent` |
| **Wave 3** | `thehole v0.3.0` / `Gozar v0.6.0` | Non-VLESS managed edge (`Hysteria 2`, `AnyTLS`, `TUIC`, `WG`), Vision/`splice()`, `TCP Brutal`, UDP GSO, `PROXY protocol v2`, REALITY `ML-DSA-65`, AmneziaWG 2.0 (`I1–I5` CPS, `S3/S4`, dynamic `H1–H4`), new FinalMask plugins (`header-custom`, `noise`, `tsudoku`, `xdns`, `turn`), Chrome 155+ uTLS, per-user Mbps limits, zero-downtime hot reload | `thehole` + `gozar` |

## Explicit Non-Goals (Anti-Bloat)

- Built-in billing, wallets, payment gateways, or heavy shop bots inside the panel (use Provisioning API + HMAC webhooks).
- `XDRIVE` (Google Drive / S3 tunneling) inside `thehole`.
- Embedded `Lua` scripting engine inside FinalMask.
- Rewriting server-to-server raw tunnels (`Backhaul`, `Paqet`, `Waterwall`) inside `thehole` (integrate via `PROXY protocol v2` + Reverse Tunnel + Relay Chain instead).
