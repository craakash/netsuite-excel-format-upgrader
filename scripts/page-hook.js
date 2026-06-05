// NetSuite Excel Format Upgrader v2.2 — Page Hook
// Runs in PAGE context — can access window.NS

(function () {
  'use strict';

  if (typeof XLSX === 'undefined') {
    console.error('[NS Excel Upgrader] SheetJS not available');
    return;
  }

  console.log('[NS Excel Upgrader v2.2] Active');

  // ── Hook NS.UI.Util.downloadFile ─────────────────────────────────────────
  function waitForNS() {
    if (window.NS && window.NS.UI && window.NS.UI.Util && window.NS.UI.Util.downloadFile) {
      hookDownloadFile();
    } else {
      setTimeout(waitForNS, 300);
    }
  }

  function hookDownloadFile() {
    var origDownloadFile = window.NS.UI.Util.downloadFile;

    window.NS.UI.Util.downloadFile = function (url) {
      if (url && typeof url === 'string' && url.indexOf('.xls') !== -1 && url.indexOf('.xlsx') === -1) {
        console.log('[NS Excel Upgrader] Intercepted .xls download');
        convertAndDownload(url);
        return;
      }
      return origDownloadFile.apply(this, arguments);
    };

    console.log('[NS Excel Upgrader] Hook installed');
  }

  // ── Extract filename from Content-Disposition header ─────────────────────
  function extractFilename(header) {
    if (!header) return null;

    // RFC 5987: filename*=utf-8''My%20File.xls
    var star = header.match(/filename\*\s*=\s*[\w-]+'[^']*'([^;\s]+)/i);
    if (star) {
      try { return decodeURIComponent(star[1]); } catch (e) {}
    }

    // Standard: filename="My File.xls" or filename=My_File.xls
    var std = header.match(/filename\s*=\s*"([^"]+)"/i);
    if (std) return std[1];

    var plain = header.match(/filename\s*=\s*([^;\s]+)/i);
    if (plain) return plain[1];

    return null;
  }

  function convertAndDownload(url) {
    showStatus('Downloading and converting to .xlsx...');

    if (url.indexOf('http') !== 0) {
      url = window.location.origin + (url.charAt(0) === '/' ? '' : '/') + url;
    }

    var xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    xhr.responseType = 'arraybuffer';
    xhr.withCredentials = true;

    xhr.onload = function () {
      if (xhr.status !== 200) {
        showStatus('Download failed (' + xhr.status + ') — falling back', false);
        window.location.href = url;
        return;
      }

      try {
        var data = new Uint8Array(xhr.response);
        var header = String.fromCharCode.apply(null, data.subarray(0, 100));
        var isXml = header.indexOf('<?xml') !== -1 || header.indexOf('<Workbook') !== -1;

        var workbook;
        if (isXml) {
          var decoder = new TextDecoder('utf-8');
          var xmlText = decoder.decode(data);
          workbook = XLSX.read(xmlText, { type: 'string' });
        } else {
          workbook = XLSX.read(data, { type: 'array' });
        }

        var xlsxData = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });

        // ── Filename resolution (fixed for RFC 5987) ──────────────────
        var filename = null;
        var cd = xhr.getResponseHeader('content-disposition');
        if (cd) {
          filename = extractFilename(cd);
          if (filename) {
            filename = filename.replace(/\.xls$/i, '.xlsx');
          }
        }
        if (!filename) {
          // Fallback: use the URL path
          var pathParts = url.split('?')[0].split('/');
          var last = pathParts[pathParts.length - 1];
          if (last && last.indexOf('.xls') !== -1) {
            filename = last.replace(/\.xls$/i, '.xlsx');
          }
        }
        if (!filename) {
          // Last resort: use the page title
          var pageTitle = document.title.split(' - ')[0].trim() || 'export';
          filename = pageTitle + '.xlsx';
        }

        console.log('[NS Excel Upgrader] Filename:', filename);

        var blob = new Blob([xlsxData], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);

        showStatus('Downloaded as ' + filename, true);
        console.log('[NS Excel Upgrader] Converted:', filename);

      } catch (err) {
        console.error('[NS Excel Upgrader] Error:', err);
        showStatus('Conversion failed — downloading original', false);
        window.location.href = url;
      }
    };

    xhr.onerror = function () {
      showStatus('Network error — downloading original', false);
      window.location.href = url;
    };

    xhr.send();
  }

  // ── Also hook window.open for .xls ───────────────────────────────────────
  var origOpen = window.open;
  window.open = function (url) {
    if (url && typeof url === 'string' && url.indexOf('.xls') !== -1 && url.indexOf('.xlsx') === -1) {
      convertAndDownload(url);
      return null;
    }
    return origOpen.apply(this, arguments);
  };

  // ── Patch saved search links ─────────────────────────────────────────────
  function patchLinks() {
    var links = document.querySelectorAll('a[href*="csv_xls=T"]');
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute('href', links[i].getAttribute('href').replace('csv_xls=T', 'csv_xlsx=T'));
    }
  }
  patchLinks();
  new MutationObserver(patchLinks).observe(document.body, { childList: true, subtree: true });

  // ── Toast ────────────────────────────────────────────────────────────────
  function showStatus(message, success) {
    var el = document.getElementById('ns-xlsx-status');
    if (el) el.remove();

    var div = document.createElement('div');
    div.id = 'ns-xlsx-status';
    div.style.cssText = 'position:fixed;top:12px;right:12px;z-index:99999;' +
      'padding:12px 20px;border-radius:8px;font-family:-apple-system,BlinkMacSystemFont,sans-serif;' +
      'font-size:14px;font-weight:500;box-shadow:0 4px 12px rgba(0,0,0,0.15);' +
      'transition:opacity 0.3s;' +
      (success === true ? 'background:#e6f4ea;color:#1e6e38;border:1px solid #a8dab5;' :
       success === false ? 'background:#fce8e6;color:#c5221f;border:1px solid #f5c6cb;' :
       'background:#e8f0fe;color:#1a73e8;border:1px solid #a8c7fa;');
    div.textContent = (success === true ? '\u2705 ' : success === false ? '\u274c ' : '\u23f3 ') + message;
    document.body.appendChild(div);

    if (success !== undefined) {
      setTimeout(function () {
        div.style.opacity = '0';
        setTimeout(function () { div.remove(); }, 300);
      }, 4000);
    }
  }

  waitForNS();

})();
