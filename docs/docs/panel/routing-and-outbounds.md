# Routing & Outbounds

Starting after `v0.3.0` (commit `074152e`, migration `0025_routing_outbound_node_scopes.sql`), Gozar replaces scattered raw-JSON forms with a **Unified Ledger Routing & Outbounds** workspace modeled on familiar operational control planes.

![Gozar Routing & Outbounds](/screenshot-routing.png)

## Key Capabilities

- **Explicit Node Scoping (`node_ids`):** Assign every outbound and every routing rule either globally (`All Nodes`) or strictly to specific edge nodes. Top scope ribbons show live counts per node with country flags.
- **Structured Rule Builder (Zero Raw JSON):** Create and edit rules using typed domain/GeoSite, IP/GeoIP/CIDR, port, protocol, and multi-select inbound fields inside a slide-over drawer. Unknown extra keys are preserved automatically.
- **One-Click Presets:** Quickly add common rules for:
  - Block Private IP / SSRF (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.0.0/16`)
  - Block Ads & Trackers
  - Block BitTorrent
  - Iran Sites Direct (`.ir` / `geoip:ir`)
  - OpenAI / AI Services → WARP
- **Outbound Editor & URI Importer:** Configure `direct`, `block`, `wireguard` / WARP (with preset button), `vless`, `hysteria2`, and group types (`selector`, `urltest`, `fallback`, `load_balancer`). Import `vless://` or `hy2://` links directly into structured fields.
- **Priority Ordering & Live Route Trace:** Reorder rule priority cleanly, toggle rules on/off inline, and trace sample destinations (e.g. `chatgpt.com` or `10.0.0.5`) against the active scope.
- **Tabs:** `Routing Rules` (default operational list) → `Outbounds` → `Rule-Sets & DNS` → `Flow Graph`.

Raw TOML/JSON configuration editing lives exclusively in the offline **Config IDE** (`Monaco Editor` bundled locally under `worker-src 'self' blob:`).
