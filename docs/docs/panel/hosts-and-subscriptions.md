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
| `xray` | Xray-core clients (`v26.x`) | Required for Split-IP XHTTP `downloadSettings`, Mux, and TLS Fragment profiles |
| `singbox` | Hiddify, sing-box clients | Structured outbound groups with health probe fallback |
| `clash` | Clash Verge / Mihomo | YAML proxy groups with fallback probe |

## Public Portal (`/portal/{token}`)

Opening a subscription URL in a browser renders the bilingual **Persian (RTL) / English (LTR)** portal with:
- Branded `profile_title`, `support_url`, and `announce` banner from `SubSettings`
- Quota progress bar, remaining days, and HWID device limit status
- Format tabs, QR code, and one-click deep links for 8 popular clients (`Happ`, `v2rayNG`, `Hiddify`, `Shadowrocket`, `Streisand`, `Clash Verge / Mihomo`, `Sing-Box`, `thehole Client`)
