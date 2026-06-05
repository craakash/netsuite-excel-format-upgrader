// NetSuite Excel Format Upgrader v2.1 — Content Script (loader)
// Chrome content scripts run in an isolated world and can't access page JS (window.NS).
// Solution: inject our logic into the page's own context via a <script> tag.

(function () {
  'use strict';

  // Inject SheetJS into the page context
  const sheetScript = document.createElement('script');
  sheetScript.src = chrome.runtime.getURL('lib/xlsx.full.min.js');
  sheetScript.onload = function () {
    // Once SheetJS is loaded in page context, inject our hook script
    const hookScript = document.createElement('script');
    hookScript.src = chrome.runtime.getURL('scripts/page-hook.js');
    (document.head || document.documentElement).appendChild(hookScript);
  };
  (document.head || document.documentElement).appendChild(sheetScript);
})();
