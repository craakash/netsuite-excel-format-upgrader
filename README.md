# NetSuite Excel Format Upgrader

<p align="center">
  <img src="icon128.png" alt="NetSuite Excel Format Upgrader" width="128">
</p>

<p align="center">
  <strong>Automatically converts NetSuite Excel exports from legacy .xls to modern .xlsx</strong>
</p>

<p align="center">
  <a href="#installation">Installation</a> •
  <a href="#how-it-works">How It Works</a> •
  <a href="#supported-export-types">Supported Exports</a> •
  <a href="#faq">FAQ</a> •
  <a href="#contributing">Contributing</a>
</p>

---

## The Problem

NetSuite exports Excel files in the **XML SpreadsheetML 2003** format (`.xls`), a legacy format that:

- Triggers "file format differs from extension" warnings in modern Excel
- Is incompatible with many modern spreadsheet tools and automation workflows
- Cannot be parsed by most data processing libraries without special handling
- Has been obsolete since 2007

## The Solution

This browser extension intercepts NetSuite's Excel exports **before they download** and converts them to real `.xlsx` (Office Open XML) format using [SheetJS](https://sheetjs.com/). The conversion happens entirely in your browser — no data is sent to any external server.

## Installation

### Chrome Web Store (Recommended)
<!-- TODO: Add Chrome Web Store link after approval -->
Coming soon.

### Microsoft Edge Add-ons
<!-- TODO: Add Edge Add-ons link after approval -->
Coming soon.

### Manual Installation (Developer Mode)

1. Download or clone this repository
2. Open `chrome://extensions` (Chrome) or `edge://extensions` (Edge)
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **Load unpacked**
5. Select the extension folder
6. Navigate to any NetSuite page — the extension activates automatically

## How It Works

The extension uses a multi-layer approach to catch all export types:

### Layer 1: JavaScript Hook (List Views)
NetSuite list views (Payments, Invoices, Bills, etc.) export via `NS.UI.Util.downloadFile()`. The extension hooks this function to:
1. Intercept the `.xls` download URL
2. Fetch the XML SpreadsheetML content
3. Parse it with SheetJS
4. Convert to real `.xlsx` format
5. Trigger a clean download with the correct filename

### Layer 2: Link Patching (Saved Searches)
For saved and unsaved searches, the extension rewrites `csv_xls=T` parameters to `csv_xlsx=T` in export links, requesting the modern format directly from NetSuite.

### Layer 3: Declarative Net Request (Reports)
As a network-level safety net, `declarativeNetRequest` rules intercept and redirect any remaining `exporttype=EXCEL_2003` parameters to `EXCEL_2007`.

## Supported Export Types

| Export Type | Method | Status |
|---|---|---|
| Transaction List Views (Payments, Invoices, Bills, etc.) | JS Hook + SheetJS conversion | ✅ Supported |
| Saved Searches | Link parameter rewrite | ✅ Supported |
| Unsaved / Ad-hoc Searches | Link parameter rewrite | ✅ Supported |
| Financial Reports | Network request redirect | ✅ Supported |
| Custom Records | JS Hook + SheetJS conversion | ✅ Supported |

## Visual Feedback

The extension shows a toast notification in the top-right corner:
- 🔵 **Blue** — "Downloading and converting to .xlsx..." (in progress)
- 🟢 **Green** — "Downloaded as Payments.xlsx" (success)
- 🔴 **Red** — Falls back to original `.xls` if conversion fails

## Permissions

| Permission | Why It's Needed |
|---|---|
| `declarativeNetRequest` | Redirect legacy export URLs at the network level |
| `host_permissions: *.netsuite.com` | Inject content scripts and intercept exports on NetSuite pages |

**This extension does not:**
- Collect, store, or transmit any data
- Access any pages outside of `*.netsuite.com`
- Require any login credentials
- Phone home to any server

## Technical Details

- **Manifest Version:** 3 (latest Chrome extension standard)
- **SheetJS Version:** 0.18.5 (bundled, no CDN dependency)
- **Minimum Chrome Version:** 110
- **Minimum Edge Version:** 110
- **File Size:** ~320 KB (mostly SheetJS library)

## FAQ

**Q: Does this work with NetSuite OneWorld?**
A: Yes. The extension works on all NetSuite instances (`*.netsuite.com`).

**Q: Does this work with unsaved searches?**
A: Yes. Unlike some other extensions, this works on both saved and unsaved/ad-hoc searches.

**Q: Will this break if NetSuite updates?**
A: The extension hooks `NS.UI.Util.downloadFile`, which is a stable internal API. If NetSuite changes this, we'll update the extension. The declarativeNetRequest rules are URL-pattern based and very resilient.

**Q: Is my data safe?**
A: Yes. All conversion happens locally in your browser. No data leaves your machine. See our [Privacy Policy](PRIVACY.md).

**Q: Does this work on Edge?**
A: Yes. The extension is fully compatible with Microsoft Edge (Chromium-based).

## Project Structure

```
netsuite-excel-fix/
├── manifest.json          # Extension configuration
├── background.js          # Service worker (debug logging)
├── popup.html             # Extension popup UI
├── rules.json             # Declarative net request rules
├── scripts/
│   ├── content.js         # Loader — injects into page context
│   └── page-hook.js       # Main logic — hooks NS functions
├── lib/
│   └── xlsx.full.min.js   # SheetJS library (bundled)
├── icon16.png             # Toolbar icon
├── icon32.png             # Extension management icon
├── icon48.png             # Extensions page icon
├── icon128.png            # Web Store icon
├── store/                 # Web Store promotional assets
├── README.md
├── LICENSE
├── PRIVACY.md
└── CHANGELOG.md
```

## Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Commit your changes (`git commit -am 'Add my feature'`)
4. Push to the branch (`git push origin feature/my-feature`)
5. Open a Pull Request

### Reporting Issues

If the extension doesn't work on a specific NetSuite page:
1. Open DevTools → Console
2. Look for `[NS Excel Upgrader]` messages
3. Open an issue with the console output and the type of NetSuite page

## License

MIT License — see [LICENSE](LICENSE) for details.

## Acknowledgments

- [SheetJS](https://sheetjs.com/) — the library that makes the conversion possible
- Inspired by [NetSuite Better Export](https://github.com/ericlackey/netsuite-better-export)
