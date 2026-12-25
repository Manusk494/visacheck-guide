import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";

const OUT = "/workspace/negocios-autonomos/visa-checker/site-out";
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
};

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || "/").split("?")[0];
  let filePath = path.join(OUT, urlPath);
  if (urlPath.endsWith("/")) filePath = path.join(filePath, "index.html");
  try {
    const data = await readFile(filePath);
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("Not Found");
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const base = `http://127.0.0.1:${port}`;

const routes = [
  "/",
  "/passport/uruguay/",
  "/destination/japan/",
  "/visa/united-states-to-japan/",
  "/visa/uruguay-to-united-states/",
  "/about/",
  "/disclaimer/",
  "/privacy/",
  "/robots.txt",
  "/sitemap-index.xml",
  "/assets/visa-data.js",
  "/assets/styles.css",
];

let allOk = true;
for (const r of routes) {
  const resp = await fetch(base + r);
  const body = await resp.text();
  const titleMatch = body.match(/<title>([^<]+)<\/title>/);
  const hasIvisa = body.includes("iVisa");
  console.log(`${resp.status} ${r} (${(body.length / 1024).toFixed(1)} KB)${titleMatch ? " | " + titleMatch[1] : ""}${r.startsWith("/visa/") ? " | iVisa=" + hasIvisa : ""}`);
  if (resp.status !== 200) allOk = false;
}

await new Promise((resolve) => server.close(resolve));
console.log("Local server stopped cleanly. allOk=" + allOk);
if (!allOk) process.exit(1);
