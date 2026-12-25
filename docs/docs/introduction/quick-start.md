# Quick Start

Get **Gozar** running in minutes on Linux `x86_64` (glibc 2.39+).

## Option 1: Release Archive (`install.sh`)

Download the matching release archives and `SHA256SUMS` from [Gozar Releases](https://github.com/theholecore/gozar/releases/tag/v0.3.0) and [thehole Releases](https://github.com/theholecore/thehole/releases/tag/v0.2.0) into separate directories:

```bash
sha256sum --strict -c SHA256SUMS
tar -xzf gozar-v0.3.0-linux-x86_64.tar.gz
bash gozar-v0.3.0-linux-x86_64/install.sh
```

The installer verifies checksums and links `current` under `$HOME/.local/opt` or `$PREFIX` without automatically starting any systemd unit.

## Option 2: Docker Compose / RustOps

```bash
git clone https://github.com/theholecore/gozar.git
cd gozar
cp .env.example .env
```

Set independent random secrets of at least 32 bytes for `DIDVAN_MASTER_KEY` and `DIDVAN_ZURVAN_TOKEN`, along with initial bootstrap credentials (`DIDVAN_INIT_USERNAME` and `DIDVAN_INIT_PASSWORD`), then launch:

```bash
docker compose up -d
```

Verify readiness:

```bash
curl -fsS http://127.0.0.1:8443/health
```

::: warning Security Reminder
Remove `DIDVAN_INIT_USERNAME` and `DIDVAN_INIT_PASSWORD` from the runtime environment after the first admin account is created. Always place the panel behind HTTPS and enable `DIDVAN_SECURE_COOKIES=true`.
:::

## Option 3: Build from Source

Prerequisites: **Rust 1.90+**, **Node.js 22+**, **pnpm 10+**, and **Go 1.27+** (for `thehole-reality`).

```bash
pnpm --dir web install --frozen-lockfile
pnpm --dir web run build
cargo build --workspace --locked --release
cargo test --workspace --locked
cargo clippy --workspace --all-targets --locked -- -D warnings
```

Next: read [Installation & Env Vars](/docs/panel/installation) or [RustOps & Recovery](/docs/operations/rustops-and-recovery).
