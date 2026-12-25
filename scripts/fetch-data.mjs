#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CACHE_DIR = path.join(ROOT, "data-cache");

const BASE_RAW = "https://raw.githubusercontent.com/imorte/passport-index-data/master";
const FILES = [
  "passport-index.json",
  "passport-index-matrix.csv",
  "passport-index-matrix-iso2.csv",
];

async function downloadFile(name) {
  const url = `${BASE_RAW}/${name}`;
  const res = await fetch(url, {
    headers: { "User-Agent": "VisaCheckGuide-Builder/1.0" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  }
  const text = await res.text();
  await writeFile(path.join(CACHE_DIR, name), text, "utf8");
  return { name, bytes: Buffer.byteLength(text, "utf8") };
}

async function main() {
  await mkdir(CACHE_DIR, { recursive: true });
  const results = [];
  for (const f of FILES) {
    const r = await downloadFile(f);
    results.push(r);
    console.log(`Downloaded ${r.name} (${(r.bytes / 1024).toFixed(1)} KB)`);
  }

  // Quick validation
  const { readFile } = await import("node:fs/promises");
  const json = JSON.parse(await readFile(path.join(CACHE_DIR, "passport-index.json"), "utf8"));
  const origins = Object.keys(json);
  let pairs = 0;
  const statuses = new Set();
  for (const o of origins) {
    const dests = Object.keys(json[o]);
    pairs += dests.length;
    for (const d of dests) {
      statuses.add(json[o][d].status);
    }
  }

  const meta = {
    source: "https://github.com/imorte/passport-index-data",
    fetchedAt: new Date().toISOString(),
    countryCount: origins.length,
    pairCount: pairs,
    statuses: Array.from(statuses).sort(),
    files: results,
  };
  await writeFile(path.join(CACHE_DIR, "meta.json"), JSON.stringify(meta, null, 2), "utf8");
  console.log(`Validated: ${origins.length} countries, ${pairs} pairs. Statuses: ${meta.statuses.join(", ")}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
