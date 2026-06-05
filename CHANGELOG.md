# Changelog

All notable changes to the NetSuite Excel Format Upgrader are documented here.

## [2.2.0] — 2026-06-05

### Fixed
- **Filename extraction** — Fixed RFC 5987 content-disposition parsing. Files now download with the correct name (e.g., `Payments408.xlsx` instead of `utf-8.xlsx`)
- **Page context injection** — Scripts now run in the page's JavaScript context (not Chrome's isolated world), enabling proper interception of `NS.UI.Util.downloadFile`

### Added
- Professional extension icon
- Full documentation (README, Privacy Policy, License, Changelog)
- Chrome Web Store and Edge Add-ons promotional assets
- Fallback filename from page title when Content-Disposition header is missing

## [2.1.0] — 2026-06-05

### Fixed
- **Isolated world issue** — Content script couldn't access `window.NS` due to Chrome's content script isolation. Rewrote to inject via `<script>` tags into page context.

### Added
- `web_accessible_resources` for SheetJS and page hook script
- Two-file architecture: `content.js` (loader) → `page-hook.js` (logic)

## [2.0.0] — 2026-06-05

### Changed
- **Complete architecture rewrite** — moved from URL rewriting to client-side conversion
- Integrated SheetJS for XML SpreadsheetML → XLSX conversion

### Added
- `NS.UI.Util.downloadFile` hook for list view exports
- `window.open` interception for fallback coverage
- Toast notification system (blue=progress, green=success, red=error)
- Graceful fallback to original `.xls` on conversion failure

## [1.1.0] — 2026-06-04

### Added
- Content script for patching export links and form submissions
- Click interceptor for toolbar export buttons
- `HTMLFormElement.prototype.submit` override

### Fixed
- Unsaved search support (no `searchid` dependency)

## [1.0.0] — 2026-06-04

### Added
- Initial release
- `declarativeNetRequest` rules for `csv_xls=T` → `csv_xlsx=T`
- `exporttype=EXCEL_2003` → `EXCEL_2007` redirect
- Extension popup with status display
