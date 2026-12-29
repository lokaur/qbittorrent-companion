# qBittorrent Companion

A lightweight Chrome and Firefox extension for managing your **qBittorrent** downloads directly from the browser.

## Add torrents directly from the browser

The extension adds a **context menu for magnet links**.

Just right-click a magnet link on any webpage and select **Add to qBittorrent** — the torrent will be sent directly to your qBittorrent server without opening the qBittorrent WebUI.

The extension also registers itself as a **magnet link handler**, so clicking a `magnet:` link opens the "Add torrent" page with the link already filled in. The same page accepts `.torrent` URLs and drag-and-drop of a `.torrent` file.

Chrome requires the handler URL to be absolute (`chrome-extension://<id>/add-torrent.html`), so the extension ID must be known ahead of time. Chrome derives the ID from the manifest `key`, which is pinned in `src/manifests/chrome/manifest.json`. To change it, run:

```bash
node scripts/chrome-extension-id.mjs --write              # generate a new key + id
node scripts/chrome-extension-id.mjs --write --key "<key>" # pin the published key
```

When publishing to the Chrome Web Store, use the public key of the existing store item (Chrome Developer Dashboard → **Package** → **View public key**), otherwise the extension gets a new ID and the handler URL stops pointing at it.

Firefox does not need a pinned key: its `uriTemplate` is relative to the extension itself (`/add-torrent.html?source=%s`), and `magnet` is one of the protocols Firefox allows.

## Download completion notifications

Open the **bell icon** in the popup toolbar to get a desktop notification whenever a torrent finishes — the bell shows a plain bell when notifications are on and a crossed-out bell when they are off. The extension keeps a snapshot of every server in `chrome.storage.local` (or `browser.storage.local`) and only notifies when a torrent transitions from "in progress" to "complete", so already completed torrents never spam you.

The check runs in the background through browser alarms (every 1, 2, 5 or 10 minutes by default) and works even when the popup is closed. The `alarms` and `notifications` permissions are declared in the manifest, so they are granted when the extension is installed; Chrome still keeps a per-extension notification switch (`chrome://settings/content/notifications`) that can hide the alerts. A **Test notification** button in the notification window verifies that the alert actually appears.

## Interface languages

The popup and the "Add torrent" page are available in **English, Russian, Spanish, Hindi, Romanian, Finnish, Portuguese and German**. Pick one in **Settings → Language**, or leave **System default** and the extension follows the language reported by your browser. Each dictionary keeps the same keys and plural forms as the English one, so dates, counters and notifications are localized too.

## Features

* 📊 View torrent progress, download and upload speeds
* ⏯️ Start, pause and manage torrents
* 📁 Quickly select favorite download locations
* 🖥️ Support for multiple qBittorrent servers
* 🌙 Automatic dark mode
* 🔔 Desktop notifications when a download finishes

## qBittorrent Configuration

For the extension to communicate with qBittorrent, CSRF protection must be disabled in the qBittorrent Web UI.

Open Settings → Web UI → Security and disable Enable Cross-Site Request Forgery (CSRF) protection.

## Installation

### Chrome Web Store

Install **qBittorrent Companion** directly from the [Chrome Web Store](https://chromewebstore.google.com/detail/qbittorrent-companion/nbiblonadlnpahcbpaebekcencokabol).

### Build locally

Requirements:

* Node.js >= v22.13.0

Build the extension:

```bash
npm run build
```

Verify that every language dictionary still mirrors `en.ts` (same keys, same order, same placeholders, enough plural forms):

```bash
npm run check:i18n
```

## Requirements

* Google Chrome or another Chromium-based browser
* qBittorrent with Web UI enabled

## License

MIT
