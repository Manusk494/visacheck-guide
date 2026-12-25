// Static CSS, client-side interactive JS, and OG SVG generators

export const STYLES_CSS = `:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --border: #e2e8f0;
  --primary: #1d4ed8;
  --primary-hover: #1e40af;
  --accent: #0f766e;
  --header-bg: #0f172a;
  --header-text: #f8fafc;
  --radius: 12px;
  --shadow: 0 1px 3px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04);
}
*, *::before, *::after { box-sizing: border-box; }
html { font-size: 16px; -webkit-text-size-adjust: 100%; }
body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}
a { color: var(--primary); text-decoration: none; }
a:hover { text-decoration: underline; }
.container { width: 100%; max-width: 1080px; margin: 0 auto; padding: 0 1rem; }

.site-header { background: var(--header-bg); color: var(--header-text); border-bottom: 1px solid #1e293b; }
.header-inner { display: flex; align-items: center; justify-content: space-between; min-height: 62px; gap: 1rem; flex-wrap: wrap; padding: 0.5rem 0; }
.brand { display: inline-flex; align-items: center; gap: 0.5rem; color: #fff; font-weight: 700; font-size: 1.125rem; text-decoration: none; }
.brand:hover { text-decoration: none; opacity: 0.92; }
.brand-mark { display: inline-flex; align-items: center; justify-content: center; width: 30px; height: 30px; border-radius: 8px; background: var(--primary); color: #fff; font-size: 1rem; }
.site-nav { display: flex; gap: 1.25rem; flex-wrap: wrap; }
.site-nav a { color: #cbd5e1; font-weight: 500; font-size: 0.95rem; }
.site-nav a:hover { color: #fff; text-decoration: none; }

.main-content { padding: 1.75rem 1rem 3rem; }
.breadcrumbs { font-size: 0.875rem; color: var(--muted); margin-bottom: 1rem; display: flex; flex-wrap: wrap; gap: 0.4rem; align-items: center; }
.breadcrumbs a { color: var(--muted); }
.breadcrumbs a:hover { color: var(--primary); }

.hero { background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%); color: #fff; border-radius: var(--radius); padding: 2rem 1.5rem; margin-bottom: 1.5rem; box-shadow: var(--shadow); }
.hero h1 { margin: 0 0 0.5rem; font-size: clamp(1.6rem, 3.2vw, 2.35rem); line-height: 1.2; }
.hero p { margin: 0 0 1.25rem; color: #dbeafe; max-width: 68ch; }
.hero-meta { display: flex; flex-wrap: wrap; gap: 0.75rem 1.25rem; font-size: 0.875rem; color: #bfdbfe; margin-top: 1rem; }

.card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.5rem; margin-bottom: 1.5rem; box-shadow: var(--shadow); }
.card h2 { margin-top: 0; font-size: 1.3rem; line-height: 1.3; }
.card h3 { margin-top: 0; font-size: 1.05rem; }

.checker-form { display: grid; grid-template-columns: 1fr auto 1fr; gap: 0.75rem; align-items: end; background: rgba(255,255,255,0.08); padding: 1rem; border-radius: 10px; border: 1px solid rgba(255,255,255,0.16); }
.checker-form-light { background: #f1f5f9; border: 1px solid var(--border); }
.checker-form-light label { color: var(--text); }
.field { display: flex; flex-direction: column; gap: 0.35rem; }
.field label { font-size: 0.85rem; font-weight: 600; color: #e2e8f0; }
.field select, .search-input {
  width: 100%; padding: 0.65rem 0.75rem; font-size: 1rem; border-radius: 8px;
  border: 1px solid #cbd5e1; background: #fff; color: var(--text);
}
.swap-btn {
  padding: 0.65rem 0.85rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.3);
  background: rgba(255,255,255,0.15); color: #fff; font-size: 1.05rem; cursor: pointer; font-weight: 700;
}
.checker-form-light .swap-btn { background: #fff; color: var(--text); border-color: #cbd5e1; }
.swap-btn:hover { opacity: 0.88; }

.result-box { margin-top: 1.25rem; background: #fff; color: var(--text); border-radius: 10px; padding: 1.25rem; border: 1px solid var(--border); }
.result-header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; margin-bottom: 0.75rem; }
.result-title { margin: 0; font-size: 1.25rem; }
.result-actions { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1rem; }

.badge { display: inline-flex; align-items: center; padding: 0.3rem 0.75rem; border-radius: 999px; font-size: 0.85rem; font-weight: 700; letter-spacing: 0.01em; white-space: nowrap; }
.badge-lg { font-size: 0.98rem; padding: 0.4rem 0.95rem; }
.badge-vf { background: #d1fae5; color: #065f46; }
.badge-voa { background: #cffafe; color: #155e75; }
.badge-eta { background: #dbeafe; color: #1e40af; }
.badge-evisa { background: #fef3c7; color: #92400e; }
.badge-vr { background: #ffe4e6; color: #9f1239; }
.badge-na { background: #e5e7eb; color: #1f2937; }

.verdict-card { border-left: 5px solid var(--primary); }
.verdict-card.status-vf { border-left-color: #059669; }
.verdict-card.status-voa { border-left-color: #0891b2; }
.verdict-card.status-eta { border-left-color: #2563eb; }
.verdict-card.status-evisa { border-left-color: #d97706; }
.verdict-card.status-vr { border-left-color: #e11d48; }
.verdict-card.status-na { border-left-color: #4b5563; }

.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 0.75rem; margin: 1rem 0 1.25rem; }
.stat-box { background: var(--bg); border: 1px solid var(--border); border-radius: 10px; padding: 0.9rem; text-align: center; }
.stat-num { display: block; font-size: 1.6rem; font-weight: 800; line-height: 1.2; }
.stat-label { font-size: 0.82rem; color: var(--muted); font-weight: 600; }

.facts-table, .data-table { width: 100%; border-collapse: collapse; font-size: 0.95rem; }
.facts-table th, .facts-table td, .data-table th, .data-table td {
  padding: 0.7rem 0.75rem; border-bottom: 1px solid var(--border); text-align: left; vertical-align: middle;
}
.facts-table th { width: 34%; color: var(--muted); font-weight: 600; }
.data-table th { background: #f1f5f9; font-weight: 700; color: #334155; position: sticky; top: 0; }
.table-wrap { overflow-x: auto; }

.filter-bar { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1rem; align-items: center; }
.filter-bar .search-input { flex: 1 1 240px; }
.filter-pills { display: flex; flex-wrap: wrap; gap: 0.4rem; }
.pill-btn {
  padding: 0.4rem 0.75rem; border-radius: 999px; border: 1px solid var(--border);
  background: #fff; color: var(--muted); font-size: 0.85rem; font-weight: 600; cursor: pointer;
}
.pill-btn.active, .pill-btn:hover { background: var(--primary); color: #fff; border-color: var(--primary); }

.checklist { padding-left: 1.25rem; margin: 0.5rem 0 0; }
.checklist li { margin-bottom: 0.6rem; }

.partner-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-top: 1rem; }
.partner-card { border: 1px solid var(--border); border-radius: 10px; padding: 1.1rem; display: flex; flex-direction: column; gap: 0.5rem; background: #fcfdff; }
.partner-featured { border-color: #93c5fd; background: #eff6ff; }
.partner-badge { align-self: flex-start; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--primary); background: #dbeafe; padding: 0.2rem 0.55rem; border-radius: 6px; }
.partner-card p { margin: 0; font-size: 0.9rem; color: var(--muted); }
.partner-note { font-size: 0.84rem !important; color: #334155 !important; font-weight: 500; }
.disclosure { font-size: 0.82rem; color: var(--muted); margin: 0.25rem 0 0; }

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.35rem; padding: 0.6rem 1rem; border-radius: 8px; font-weight: 600; font-size: 0.9rem; text-decoration: none; cursor: pointer; border: 1px solid transparent; margin-top: auto; }
.btn:hover { text-decoration: none; }
.btn-primary { background: var(--primary); color: #fff; }
.btn-primary:hover { background: var(--primary-hover); }
.btn-secondary { background: #fff; color: var(--primary); border-color: #bfdbfe; }
.btn-secondary:hover { background: #eff6ff; }

.link-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 0.6rem; }
.link-chip { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.6rem 0.8rem; border: 1px solid var(--border); border-radius: 8px; background: #fff; font-size: 0.9rem; color: var(--text); }
.link-chip:hover { border-color: var(--primary); text-decoration: none; background: #f8fafc; }

.faq-item { border-bottom: 1px solid var(--border); padding: 0.85rem 0; }
.faq-item:last-child { border-bottom: none; padding-bottom: 0; }
.faq-item h3 { margin: 0 0 0.35rem; font-size: 1rem; }
.faq-item p { margin: 0; color: var(--muted); font-size: 0.95rem; }

.advisory-box { border-left: 5px solid #4b5563; background: #f9fafb; }
.muted { color: var(--muted); }
.small { font-size: 0.875rem; }

.site-footer { background: #0f172a; color: #cbd5e1; padding: 2rem 0; margin-top: 2rem; font-size: 0.88rem; }
.footer-inner { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 1.5rem; }
.footer-note { max-width: 60ch; color: #94a3b8; margin: 0.4rem 0 0; }
.footer-note a { color: #93c5fd; }
.footer-links { display: flex; flex-direction: column; gap: 0.4rem; min-width: 210px; }
.footer-links a { color: #cbd5e1; }
.footer-links a:hover { color: #fff; }

@media (max-width: 700px) {
  .checker-form { grid-template-columns: 1fr; }
  .swap-btn { width: 100%; }
  .hero { padding: 1.4rem 1rem; }
  .card { padding: 1.15rem; }
}
`;

export const APP_JS = `(function () {
  "use strict";

  // 1. Table search + status pill filtering on Passport & Destination hubs
  var table = document.querySelector("[data-filter-table]");
  if (table) {
    var searchInput = document.querySelector("[data-table-search]");
    var pills = Array.prototype.slice.call(document.querySelectorAll("[data-status-filter]"));
    var rows = Array.prototype.slice.call(table.querySelectorAll("tbody tr"));
    var countEl = document.querySelector("[data-visible-count]");
    var activeStatus = "all";

    function applyFilter() {
      var q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      var visible = 0;
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var name = r.getAttribute("data-name") || "";
        var st = r.getAttribute("data-status") || "";
        var ok = (activeStatus === "all" || st === activeStatus) && (!q || name.indexOf(q) !== -1);
        r.style.display = ok ? "" : "none";
        if (ok) visible++;
      }
      if (countEl) countEl.textContent = String(visible);
    }

    if (searchInput) searchInput.addEventListener("input", applyFilter);
    pills.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeStatus = btn.getAttribute("data-status-filter") || "all";
        pills.forEach(function (b) { b.classList.toggle("active", b === btn); });
        applyFilter();
      });
    });
  }

  // 2. Instant 39,402-pair Visa Checker (Homepage & inline mini-checker)
  var checkerEl = document.querySelector("[data-visa-checker]");
  if (!checkerEl || !window.VISA_DATA) return;

  var D = window.VISA_DATA;
  var fromSel = checkerEl.querySelector("[data-from]");
  var toSel = checkerEl.querySelector("[data-to]");
  var swapBtn = checkerEl.querySelector("[data-swap]");
  var outEl = checkerEl.querySelector("[data-result]");
  var STATUS_CODES = ["visa free", "visa on arrival", "eta", "e-visa", "visa required", "no admission"];
  var STATUS_LABELS = {
    "visa free": { label: "Visa-Free", cls: "badge-vf", needsVisa: false },
    "visa on arrival": { label: "Visa on Arrival", cls: "badge-voa", needsVisa: true },
    "eta": { label: "eTA Required", cls: "badge-eta", needsVisa: true },
    "e-visa": { label: "e-Visa Required", cls: "badge-evisa", needsVisa: true },
    "visa required": { label: "Visa Required", cls: "badge-vr", needsVisa: true },
    "no admission": { label: "No Admission", cls: "badge-na", needsVisa: false }
  };

  // Populate dropdowns
  var countries = D.countries; // [code, name, slug]
  var idxByCode = {};
  var frag1 = document.createDocumentFragment();
  var frag2 = document.createDocumentFragment();
  for (var i = 0; i < countries.length; i++) {
    idxByCode[countries[i][0]] = i;
    var o1 = document.createElement("option");
    o1.value = countries[i][0];
    o1.textContent = countries[i][1];
    frag1.appendChild(o1);

    var o2 = document.createElement("option");
    o2.value = countries[i][0];
    o2.textContent = countries[i][1];
    frag2.appendChild(o2);
  }
  fromSel.appendChild(frag1);
  toSel.appendChild(frag2);

  var params = new URLSearchParams(window.location.search);
  var initFrom = (params.get("from") || checkerEl.getAttribute("data-default-from") || "US").toUpperCase();
  var initTo = (params.get("to") || checkerEl.getAttribute("data-default-to") || "JP").toUpperCase();
  fromSel.value = idxByCode[initFrom] !== undefined ? initFrom : "US";
  toSel.value = idxByCode[initTo] !== undefined ? initTo : "JP";

  function escHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function lookup(fromCode, toCode) {
    if (fromCode === toCode) return { same: true };
    var fi = idxByCode[fromCode];
    var ti = idxByCode[toCode];
    if (fi === undefined || ti === undefined) return null;
    var row = D.matrix[fi].split(",");
    var cell = row[ti];
    if (!cell || cell === "-") return { same: true };
    var codeIdx = parseInt(cell.charAt(0), 10);
    var days = cell.length > 1 ? parseInt(cell.slice(1), 10) : null;
    return { status: STATUS_CODES[codeIdx], days: days };
  }

  function render() {
    var fCode = fromSel.value;
    var tCode = toSel.value;
    var f = countries[idxByCode[fCode]];
    var t = countries[idxByCode[tCode]];
    var res = lookup(fCode, tCode);
    if (!res || res.same) {
      outEl.innerHTML = '<p class="muted" style="margin:0;">Select two different countries to check visa requirements.</p>';
      return;
    }

    var info = STATUS_LABELS[res.status] || STATUS_LABELS["visa required"];
    var stayText = res.days ? "Permitted stay: up to <strong>" + res.days + " days</strong>." : "Check official government guidance for exact stay limits.";
    var pairKey = fCode + "-" + tCode;
    var hasPairPage = D.pairSet && D.pairSet[pairKey];

    var html = '<div class="result-header">' +
      '<h2 class="result-title">' + escHtml(f[1]) + ' &rarr; ' + escHtml(t[1]) + '</h2>' +
      '<span class="badge badge-lg ' + info.cls + '">' + escHtml(info.label) + (res.days ? ' (' + res.days + ' days)' : '') + '</span>' +
      '</div>' +
      '<p style="margin:0 0 0.75rem;">' + stayText + ' <span class="muted small">Dataset snapshot: ' + escHtml(D.updated) + '.</span></p>';

    html += '<div class="result-actions">';
    if (hasPairPage) {
      html += '<a class="btn btn-primary" href="/visa/' + f[2] + '-to-' + t[2] + '/">View Full Route Guide &amp; Checklist &rarr;</a>';
    }
    html += '<a class="btn btn-secondary" href="/passport/' + f[2] + '/">' + escHtml(f[1]) + ' Passport Hub</a>';
    html += '<a class="btn btn-secondary" href="/destination/' + t[2] + '/">' + escHtml(t[1]) + ' Entry Rules</a>';

    if (res.status !== "no admission" && D.affiliates) {
      if (info.needsVisa && D.affiliates.ivisa) {
        html += '<a class="btn btn-primary" href="' + escHtml(D.affiliates.ivisa) + '" target="_blank" rel="noopener noreferrer sponsored nofollow">Apply / Check on iVisa &rarr;</a>';
      }
      if (D.affiliates.airalo) {
        html += '<a class="btn btn-secondary" href="' + escHtml(D.affiliates.airalo) + '" target="_blank" rel="noopener noreferrer sponsored nofollow">Airalo eSIM</a>';
      }
      if (D.affiliates.safetywing) {
        html += '<a class="btn btn-secondary" href="' + escHtml(D.affiliates.safetywing) + '" target="_blank" rel="noopener noreferrer sponsored nofollow">SafetyWing Insurance</a>';
      }
    }
    html += '</div>';
    outEl.innerHTML = html;
  }

  fromSel.addEventListener("change", render);
  toSel.addEventListener("change", render);
  if (swapBtn) {
    swapBtn.addEventListener("click", function () {
      var tmp = fromSel.value;
      fromSel.value = toSel.value;
      toSel.value = tmp;
      render();
    });
  }
  render();
})();
`;

export function makeOgSvg(site) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="72" y="72" width="1056" height="486" rx="24" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
  <text x="120" y="210" fill="#93c5fd" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="700">199 PASSPORTS &bull; 39,402 ROUTES</text>
  <text x="120" y="305" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="68" font-weight="800">${site.brandName}</text>
  <text x="120" y="385" fill="#dbeafe" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="400">Do I need a visa? Instant entry requirements &amp; checklists.</text>
  <rect x="120" y="445" width="210" height="46" rx="23" fill="#059669"/>
  <text x="225" y="476" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="22" font-weight="700">Visa-Free</text>
  <rect x="350" y="445" width="210" height="46" rx="23" fill="#2563eb"/>
  <text x="455" y="476" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="22" font-weight="700">eTA / e-Visa</text>
  <rect x="580" y="445" width="240" height="46" rx="23" fill="#0891b2"/>
  <text x="700" y="476" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="22" font-weight="700">Visa on Arrival</text>
</svg>
`;
}
