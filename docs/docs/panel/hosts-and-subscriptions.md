# Hosts & Subscriptions

Gozar separates **Inbounds** (what the server listens on) from **Hosts** (how endpoints are advertised to clients), allowing flexible CDN, SNI, port, Mux, and TLS Fragment overrides per endpoint.

![Persian RTL Public Subscription Portal](/screenshot-portal-fa.png)

## Host Profiles & Overrides

- **Mux Controls:** Enable/disable per-host Mux with configurable concurrency (`1–128`), rendered into `xray`, `singbox`, and VLESS URI `extra` payloads.
- **TLS Fragment:** Configure `packets` (`tlshello` or range), `length`, and `interval` per host to improve handshake resilience against DPI.
- **Priority Drag & Drop:** Reorder host publication order visually using drag-and-drop handles.
- **Multi-Format Preview Debugger:** Inspect exact HTTP response headers and rendered subscription output via `GET /api/v1/hosts/preview/{user_id}?format=...` across `base64`, `raw`, `xray`, `singbox`, `clash`, and `zurvan`.

## Supported Output Formats

| Format | Target Clients | Notes |
| :--- | :--- | :--- |
| `base64` / `raw` | v2rayNG, Shadowrocket, Streisand, Happ | Standard share URIs (VLESS, VMess, Trojan, SS, Hy2, TUIC, AnyTLS, WireGuard) |
| `xray` | Xray-core | VLESS JSON with Split-IP, explicit XHTTP XMUX or padding, or Mux/Fragment overrides |
| `zurvan` | thehole | Native TOML with `outbounds.transport.download_settings` for Split-IP |
| `singbox` | Hiddify, sing-box clients | Structured outbound groups with health probe fallback |
| `clash` / `clash_meta` | Clash Verge / Mihomo | YAML proxy groups with fallback probe |
| `outline` | Outline Client | Shadowsocks JSON access profile |
| `wireguard` | WireGuard | Ready-to-import `[Interface]` / `[Peer]` `.conf` profile |

## Subscription Engine, Live Node Load & Happ Headers (`v0.5.1`)

![Subscription Engine, Happ Header Presets & Nested Variables](/screenshot-sub-engine.png)

### Unified Two-Pass Variable Engine

Variables expand uniformly across inbound/host remarks, WebSocket/XHTTP paths, `profile_title`, `announce`, `support_url`, `profile_web_page_url`, `announce_url`, every value in `response_headers`, the Public Portal API, and Host Preview:

1. **Pass 1 (Nested Custom Variables):** Per-admin custom variables override global variables before built-in tokens expand — so a custom variable such as `PLAN_BANNER = VIP-{ADMIN_USERNAME}-{JALALI_EXPIRE_DATE}` resolves cleanly everywhere via `{PLAN_BANNER}`.
2. **Pass 2 (Built-In Tokens):**
   - **Live Node Load & Telemetry:** `{LOAD}` (`🟢 20%` / `🟡 55%` / `🟠 85%` / `🔴 95%`), `{LOAD_EMOJI}`, `{LOAD_PERCENT}`, `{LOAD_LEVEL}`, `{NODE_FLAG}`, `{NODE_NAME}`, `{NODE_COUNTRY}`, `{NODE_CPU}`, `{NODE_RAM}`, `{NODE_CONNS}`, `{NODE_ONLINE}`, `{NODE_BW}`, `{NODE_UPTIME}`.
   - **User, Quota & Jalali:** `{USERNAME}`, `{EMAIL}`, `{NOTE}`, `{STATUS_TEXT}`, `{STATUS_EMOJI}`, `{DATA_USAGE}`, `{DATA_LIMIT}`, `{DATA_LEFT}`, `{USAGE_PERCENTAGE}`, `{USAGE_BAR}` (`██░░░░░░░░`), `{JALALI_EXPIRE_DATE}`, `{EXPIRE_DATE}`, `{DAYS_LEFT}`, `{TIME_LEFT}`, `{ONLINE_IPS}`, `{DEVICE_LIMIT}`.
   - **Config & Brand:** `{SUB_URL}`, `{SUB_TOKEN}`, `{ADMIN_USERNAME}`, `{PROFILE_TITLE}`, `{SUPPORT_URL}`, `{PROTOCOL}`, `{TRANSPORT}`, `{SECURITY}`, `{SNI}`, `{PORT}`.

### Smart Load Sorting & Auto-Append

Under **Subscriptions → Configure Engine** (`PUT /api/v1/subscriptions/advanced-settings`):
- **`auto_append_load`:** Appends ` {LOAD}` automatically to remarks without an explicit `{LOAD` token when live node telemetry is present.
- **`sort_by_load`:** Orders published endpoints from lowest to highest node load percentage.
- **`node_load_capacity`:** Reference connection capacity (`0` inherits `DIDVAN_CONFIG_LOAD_CAPACITY`, default `1000`).

### Client Management Headers (Happ / Hiddify / v2RayTun / Clash)

Add one-click presets or custom `response_headers` (`hide-settings`, `subscription-always-hwid-enable`, `notification-subs-expire`, `subscription-auto-update-open-enable`, `ping-type`, `routing-enable`, `fallback-url`, `new-domain`, `dns`, `content-disposition`). When `header_placement` is `body_start` or `body_end`, all subscription management headers are emitted both as HTTP headers and as `#key: value` lines inside `raw`, **`base64` (injected before encoding)**, `clash`, `clash_meta`, and `zurvan` payloads.

### User-Agent Rules, HWID Policy & Full Client Templates

- **Ordered User-Agent Rules:** Match wildcard patterns (`Happ/*`, `BadBot*`, `clash*|mihomo*`) to route to a format, attach rule-specific headers, or return HTTP `403`.
- **HWID Policy & App Catalog:** Global HWID enforcement, forced `X-HWID` header mode, fallback/min/max device limits, and HWID-aware public portal application links.
- **Full Client Templates & Per-Admin Branding:** Manage full JSON/YAML/TOML client templates (`full-client-templates`) and per-reseller domain/branding/variable overrides (`admins/{id}/sub-branding`).

### Split-IP compatibility

In the [development build](../core/split-ip-and-workers), one profile carries both legs. In Xray JSON check `streamSettings.xhttpSettings` and its nested `downloadSettings.xhttpSettings` for `xmux` and `xPaddingBytes`. TOML uses `xmux` and `x_padding_bytes`. For raw and Base64 VLESS links, verify the importer retains `extra.downloadSettings`. The native importer was tested locally. Generic Mux is separate from XMUX.

Clash and sing-box exports omit split routes. HTTP 406 means no confirmed route supports the requested format. HTTP 503 indicates no available route, for example while the only pair awaits policy confirmation.

## Public Portal (`/portal/{token}`)

Opening a subscription URL in a browser renders the bilingual **Persian (RTL) / English (LTR)** portal with:
- Branded `profile_title`, `support_url`, and `announce` banner from `SubSettings`
- Quota progress bar, remaining days, and HWID device limit status
- Format tabs, QR code, and one-click deep links for 8 popular clients (`Happ`, `v2rayNG`, `Hiddify`, `Shadowrocket`, `Streisand`, `Clash Verge / Mihomo`, `Sing-Box`, `thehole Client`)
