// Background service worker
// Logs intercepted redirects for debugging (visible in chrome://extensions service worker console)

chrome.declarativeNetRequest.onRuleMatchedDebug.addListener((info) => {
  console.log('[NS Excel Upgrader] Rule', info.rule.ruleId, 'fired →', info.request.url);
});
