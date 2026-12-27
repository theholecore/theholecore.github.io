# Manage tunnels with Gozar

::: warning Check panel compatibility first
You need a Gozar build with **Tunnels → CLI setup** and enrollment support on the server. Installing the tunnel does not upgrade the panel. If the feature is missing, use [standalone mode](./quick-start) until a compatible panel is available.
:::

## Enroll both nodes

On each host run `sudo tht panel`. Enter the same HTTPS panel URL and that host's own node key. Run one controller per host. For unattended setup, use a protected key file with mode `0600`.

```bash
sudo tht panel --url https://panel.example.org --key-file /etc/thehole-tunnel/node.key
```

Now [create and join](./quick-start#create-and-join) a TheHole pair. The tunnel appears with a CLI label when both nodes confirm the same plan. Use the panel to review status, edit mappings and start or stop managed tunnels. Use `--standalone` on both pairing commands to keep a specific pair independent.

## Adopt an existing TheHole pair

Schedule a short interruption. Stop any foreground copies. After enrollment run `sudo tht adopt NAME` on **both** hosts using each host's local tunnel name. Check the service through the ingress and confirm its panel status. Keep the private `.bak` files protected. For a BackPack service, use [port migration](./backpack) first.

## Compare transports in 0.7

Install a compatible Gozar build and 0.7 agents on both nodes. If a reverse proxy sits in front of Gozar, pass the `x-tunnel-version`, `x-tunnel-features` and `x-tunnel-agent` headers.

::: warning Use a dedicated test pair
Automatic selection changes the live transport. Pick a connected, active pair outside a group with no sessions. Keep traffic off the pair for up to eight minutes. Expect interruptions and up to 54 MiB of application data.
:::

For TCP mappings the survey checks TCP, TCPMUX, H2 and WSS with limits of two and eight. Lean mode skips eight. Starting from Auto also permits a QUIC trial. Each profile needs three results. Failed probes score zero. Gozar saves the selection by median rate and requires more than a 10% improvement to replace a previous winner.

For ongoing checks choose manual or every 1, 5, 15 or 60 minutes. A scheduled probe sends 256 KiB when idle. Gozar retains up to 96 samples and displays availability, rate, latency, CPU and RSS alerts. CPU and RSS cover the entire agent process.

## Upgrade and rollback

Back up node settings and the panel database before upgrading. A switch may interrupt sessions.

- **From 0.5** run the [regular installer](./quick-start) on both hosts during maintenance. Restart the affected services and verify the version and traffic. For an active controller use `sudo systemctl restart thehole-controller`. Panel staging and rollback are unavailable for 0.5.
- **From a 0.6 controller** upgrade the panel first. With root and systemd, run `sudo bash tht-install.sh --stage` on each node using the verified 0.7 offline installer. The active version stays in place until the switch in Gozar. Switching requires local 0.6 and 0.7 executables.
- **For a new managed install** use `sudo bash tht-install.sh --managed-updates panel --url https://panel.example.org` with your URL to enable the systemd timer. Rollback requires a previous executable.

Managed updates apply only to the controller. Check an actual service request after each switch. To stop accepting version changes run `sudo systemctl disable --now thehole-release.timer`.

## Troubleshooting

The controller refreshes about every five seconds. If it cannot refresh policy for 60 seconds, managed tunnels stop until a fresh policy arrives. Check the panel connection before changing the service.

```bash
sudo tht status
sudo journalctl -u thehole-controller -n 40
```

The second command requires systemd. In foreground mode use `sudo tht controller`. Never post raw logs, node keys or the `.gozar` file in issues. Deleting a pair in the panel stops both managed ends. Local private files remain on disk.
