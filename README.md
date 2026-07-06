# minimal

Bare Even Hub G2 starter. Vite + TypeScript + SDK + CLI + simulator, one text container that renders `Hello from G2!`.

## Run

```bash
npm install
npm run dev
```

Then either:
- **Simulator:** `npm run simulate`
- **Real glasses:** `npx evenhub qr --url http://<your-ip>:5173` and scan with the Even Hub companion app.

## Pack for distribution

```bash
npm run pack
```

Produces an `.ehpk` file.

## What's in here

| File | Purpose |
|---|---|
| `index.html` | WebView host. Viewport meta tag locks zoom; CSS kills iOS double-tap zoom + rubber-band scroll. |
| `src/main.ts` | Creates a single full-canvas text container at app startup. |
| `app.json` | Even Hub manifest. No permissions by default. |
| `tsconfig.json` | Standard Vite vanilla-ts config. |
| `vite.config.ts` | Dev server on port 5173, host binding for LAN QR access. |

## Next steps

- Add containers, input handling, lifecycle events — see the `everything-evenhub` skill suite.
- Pick another template if you need microphone/STT (`asr`), image display (`image`), or long-form reading (`text-heavy`).

# Networking

In order to get the prototype running on the glasses, you need to:

1. Connect your PC wirelessly to your phone's hotspot.
2. Run the vite app with `npm run dev -- --host 0.0.0.0 --port 5173`.
3. Get the lowest IP address printed to the console.
4. Create a QR code with `evenhub qr --url http://<your-ip>:5173`.
5. Scan the QR code with the Even Hub companion app.

On Windows, ensure that you have port 5173 open in the firewall. And with WSL 2, set networkingMode=mirrored in PowerShell's C:\Users\user\.wslconfig file.
