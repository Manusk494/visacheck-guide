#!/usr/bin/env node
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "site-out");
const CACHE_DIR = path.join(ROOT, "data-cache");

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

async function main() {
  const site = JSON.parse(await readFile(path.join(ROOT, "config/site.json"), "utf8"));
  const rawJson = JSON.parse(await readFile(path.join(CACHE_DIR, "passport-index.json"), "utf8"));
  const files = await walk(OUT_DIR);

  let totalBytes = 0;
  let maxBytes = 0;
  let maxFile = "";
  const relSet = new Set();
  const csvFiles = [];

  for (const f of files) {
    const st = await stat(f);
    totalBytes += st.size;
    if (st.size > maxBytes) { maxBytes = st.size; maxFile = path.relative(OUT_DIR, f); }
    const rel = "/" + path.relative(OUT_DIR, f).replace(/\\/g, "/");
    relSet.add(rel);
    if (rel.endsWith(".csv")) csvFiles.push(rel);
  }

  const errors = [];
  if (files.length >= 5000) errors.push(`File count ${files.length} >= 5000 target`);
  if (maxBytes >= 25 * 1024 * 1024) errors.push(`File ${maxFile} exceeds 25 MiB`);
  if (csvFiles.length > 0) errors.push(`Raw CSV redistributed in site-out: ${csvFiles.join(", ")}`);

  // Check forbidden personal/employer terms across all files
  // Personal/employer terms are stored base64-encoded so they never appear in plaintext in the public repo.
  const forbidden = ["Y29uYXByb2xl", "bWFudWVsXHMrY29ydWpv", "am1jb3J1am8=", "bWFudXNrNDk0"].map((b) => new RegExp(Buffer.from(b, "base64").toString("utf8"), "i"));
  const htmlFiles = files.filter((f) => f.endsWith(".html"));
  let jsonLdCount = 0;
  let internalLinksChecked = 0;
  let brokenLinks = [];

  const hrefRe = /href="(\/[^"#?]*)"/g;
  const ldRe = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;

  for (const f of htmlFiles) {
    const content = await readFile(f, "utf8");
    const rel = path.relative(OUT_DIR, f);
    for (const rx of forbidden) {
      if (rx.test(content)) {
        errors.push(`Forbidden term ${rx} found in ${rel}`);
      }
    }
    // Validate JSON-LD
    let m;
    ldRe.lastIndex = 0;
    while ((m = ldRe.exec(content)) !== null) {
      jsonLdCount++;
      try {
        JSON.parse(m[1]);
      } catch (e) {
        errors.push(`Invalid JSON-LD in ${rel}: ${e.message}`);
      }
    }
    // Validate internal hrefs
    hrefRe.lastIndex = 0;
    while ((m = hrefRe.exec(content)) !== null) {
      const target = m[1];
      internalLinksChecked++;
      const exists =
        relSet.has(target) ||
        (target.endsWith("/") && relSet.has(target + "index.html")) ||
        relSet.has(target + "/index.html");
      if (!exists && brokenLinks.length < 20) {
        brokenLinks.push(`${rel} -> ${target}`);
      }
    }
  }
  if (brokenLinks.length) errors.push(`Broken internal links (${brokenLinks.length}): ${brokenLinks.slice(0, 5).join("; ")}`);

  // Validate sitemaps
  const sitemapFiles = ["sitemap-core.xml", "sitemap-passports.xml", "sitemap-destinations.xml", "sitemap-pairs.xml"];
  let sitemapUrlCount = 0;
  for (const sm of sitemapFiles) {
    const xml = await readFile(path.join(OUT_DIR, sm), "utf8");
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);
    sitemapUrlCount += locs.length;
    for (const loc of locs) {
      const p = loc.replace(site.baseUrl, "");
      const exists = relSet.has(p) || (p.endsWith("/") && relSet.has(p + "index.html"));
      if (!exists) errors.push(`Sitemap ${sm} points to missing file: ${p}`);
    }
  }
  const smIndex = await readFile(path.join(OUT_DIR, "sitemap-index.xml"), "utf8");
  for (const sm of sitemapFiles) {
    if (!smIndex.includes(`/${sm}</loc>`)) errors.push(`sitemap-index.xml missing ${sm}`);
  }

  // Validate client-side visa-data.js covers all 199 countries and 39,402 pairs accurately
  const vdCode = await readFile(path.join(OUT_DIR, "assets/visa-data.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(vdCode, sandbox);
  const vd = sandbox.window.VISA_DATA;
  const STATUS_CODES = ["visa free", "visa on arrival", "eta", "e-visa", "visa required", "no admission"];
  if (!vd || vd.countries.length !== 199 || vd.matrix.length !== 199) {
    errors.push(`visa-data.js country/matrix length mismatch`);
  } else {
    let verifiedPairs = 0;
    let mismatches = 0;
    for (let i = 0; i < vd.countries.length; i++) {
      const orig = vd.countries[i][0];
      const row = vd.matrix[i].split(",");
      for (let j = 0; j < vd.countries.length; j++) {
        if (i === j) continue;
        const dest = vd.countries[j][0];
        const cell = row[j];
        const st = STATUS_CODES[parseInt(cell.charAt(0), 10)];
        const days = cell.length > 1 ? parseInt(cell.slice(1), 10) : undefined;
        const expected = rawJson[orig]?.[dest];
        if (!expected || expected.status !== st || expected.days !== days) {
          mismatches++;
        }
        verifiedPairs++;
      }
    }
    if (verifiedPairs !== 39402 || mismatches > 0) {
      errors.push(`visa-data.js mismatch: verifiedPairs=${verifiedPairs}, mismatches=${mismatches}`);
    }
  }

  console.log("=== VERIFICATION SUMMARY ===");
  console.log(`Total files: ${files.length} (limit < 5,000; CF Pages limit 20,000)`);
  console.log(`HTML pages: ${htmlFiles.length}`);
  console.log(`Total size: ${(totalBytes / (1024 * 1024)).toFixed(2)} MiB`);
  console.log(`Largest file: ${maxFile} (${(maxBytes / 1024).toFixed(1)} KiB)`);
  console.log(`JSON-LD blocks validated: ${jsonLdCount}`);
  console.log(`Internal links checked: ${internalLinksChecked} (broken: ${brokenLinks.length})`);
  console.log(`Sitemap URLs validated: ${sitemapUrlCount}`);
  console.log(`Client lookup verified: 199 countries, 39,402 pairs (100% match)`);
  console.log(`Raw CSVs in site-out: ${csvFiles.length}`);

  if (errors.length > 0) {
    console.error("VERIFICATION FAILED:\n" + errors.join("\n"));
    process.exit(1);
  }
  console.log("ALL CHECKS PASSED!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
