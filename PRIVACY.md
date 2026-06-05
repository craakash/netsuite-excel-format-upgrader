# Privacy Policy — NetSuite Excel Format Upgrader

**Last updated:** June 2026

## Overview

NetSuite Excel Format Upgrader is a browser extension that converts NetSuite Excel exports from legacy .xls format to modern .xlsx format. This privacy policy explains how the extension handles your data.

## Data Collection

**This extension does not collect, store, or transmit any user data.**

Specifically, this extension:

- ❌ Does **not** collect personal information
- ❌ Does **not** collect browsing history
- ❌ Does **not** track user behavior or analytics
- ❌ Does **not** use cookies or local storage
- ❌ Does **not** communicate with any external servers
- ❌ Does **not** store any exported data
- ❌ Does **not** share any data with third parties

## How the Extension Works

1. The extension runs only on `*.netsuite.com` domains
2. When you click an Excel export button in NetSuite, the extension intercepts the download
3. The downloaded file content is converted from XML SpreadsheetML to XLSX format **entirely within your browser**
4. The converted file is saved to your local downloads folder
5. No data leaves your browser at any point during this process

## Permissions Explained

| Permission | Purpose |
|---|---|
| `declarativeNetRequest` | Redirects legacy export URLs to modern format endpoints on NetSuite servers |
| `host_permissions: *.netsuite.com` | Required to inject the conversion script on NetSuite pages |

## Third-Party Libraries

The extension bundles [SheetJS](https://sheetjs.com/) (xlsx.full.min.js) for spreadsheet format conversion. SheetJS runs entirely client-side and does not transmit any data.

## Changes to This Policy

If we make changes to this privacy policy, we will update the "Last updated" date above and release a new version of the extension.

## Contact

If you have questions about this privacy policy, please open an issue on our [GitHub repository](https://github.com/craakash/netsuite-excel-format-upgrader).
