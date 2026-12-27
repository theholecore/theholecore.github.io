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

## Troubleshooting

The controller refreshes about every five seconds. If it cannot refresh policy for 60 seconds, managed tunnels stop until a fresh policy arrives. Check the panel connection before changing the service.

```bash
sudo tht status
sudo journalctl -u thehole-controller -n 40
```

The second command requires systemd. In foreground mode use `sudo tht controller`. Never post raw logs, node keys or the `.gozar` file in issues. Deleting a pair in the panel stops both managed ends. Local private files remain on disk.
