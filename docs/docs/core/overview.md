# thehole Core Architecture

**thehole** ([theholecore/thehole](https://github.com/theholecore/thehole)) is the memory-safe, cross-platform Rust proxy core powering Gozar's data plane.

## Workspace Crates

| Crate | Responsibility |
| :--- | :--- |
| `zurvan-common` | Core traits, cancellation tree, connection tracker, bounded slab pool, zero-alloc relay |
| `zurvan-config` | TOML/JSON/YAML schema, validator, secret redaction, share URI codecs |
| `zurvan-net` | Socket factory, Happy Eyeballs v2, Linux `splice`/`kTLS`/`io_uring`/`TPROXY`, loop prevention |
| `zurvan-crypto` | AEAD, X25519, ML-KEM-768, BLAKE3, replay filter |
| `zurvan-tls` | Post-quantum TLS 1.3 (`rustls`/`aws-lc-rs`), ECH, uTLS fingerprints, REALITY worker IPC |
| `zurvan-dns` | Split-DNS router (`DoH`/`DoT`/`DoQ`/`DoH3`/`UDP`/`TCP`), SWR cache, FakeIP |
| `zurvan-route` | Multi-protocol sniffer, process lookup, trie router, zero-copy mmap `.zrs` rule-sets |
| `zurvan-transport` | XHTTP, WebSocket, HTTPUpgrade, gRPC, mKCP, Meek, `sing-mux` v1, QUIC, FinalMask |
| `zurvan-proto` | VLESS/Vision/PQ/XUDP, VMess, Trojan, SS-2022, AnyTLS, ShadowTLS, Hy2, TUIC, WG, DNS Tunnels |
| `zurvan-tun` | Native TUN drivers (Linux, Wintun, Darwin `utun`, Android `VpnService`) |
| `zurvan-core` | Outbound groups, chaining, circuit breakers, `arc-swap` hot reload, ledger meter |
| `zurvan-api` | Clash-compatible REST/WS API, management API, Prometheus `/metrics` |
| `zurvan-ffi` | C ABI and mobile SDK (`libzurvan_ffi.so`, `zurvan.h`) |
| `zurvan-cli` | Unified `zurvan` binary (`full` and `lite` profiles) |

## Runtime Guarantees

- **Zero-Allocation Hot Relay:** Bounded slab buffers (`4–64 KiB`) with zero steady-state heap allocations on the relay loop.
- **Crash-Safe Ledger (`THEHOLE_LEDGER`):** Quota is reserved in SQLite before forwarding and confirmed after write. Interrupted writes remain visible as `unsettled` bytes.
- **Isolated `unsafe_code` Scope:** Pure-safe crates enforce `#![forbid(unsafe_code)]`; narrowly scoped `unsafe` blocks exist only in `zurvan-net`, `zurvan-route`, and `zurvan-ffi`.
