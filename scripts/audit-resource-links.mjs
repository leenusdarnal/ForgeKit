#!/usr/bin/env node
/**
 * Live HTTP audit for active ForgeKit resource references.
 * Uses GET with redirects enabled; does not execute page JavaScript or authenticate.
 */
import fs from "node:fs/promises";
import path from "node:path";

const input = process.argv[2] ?? "docs/evidence/2026-12-19/RESOURCE-SOURCE-ASSESSMENT.csv";
const outputDir = process.argv[3] ?? "artifacts/resource-link-audit";
const csvText = await fs.readFile(input, "utf8");

function parseCsv(text) {
  const rows = []; let row = [], value = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { value += '"'; i++; }
      else if (c === '"') quoted = false;
      else value += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(value); value = ""; }
    else if (c === "\n") { row.push(value); rows.push(row); row = []; value = ""; }
    else if (c !== "\r") value += c;
  }
  if (value.length || row.length) { row.push(value); rows.push(row); }
  return rows;
}
function csvEscape(v) { const s = String(v ?? ""); return /[",\n\r]/.test(s) ? '"' + s.replaceAll('"', '""') + '"' : s; }

const rows = parseCsv(csvText);
const headers = rows.shift();
const statusIndex = headers.indexOf("catalogue_status");
const urlIndex = headers.indexOf("source_url");
const nameIndex = headers.indexOf("source_name");
if ([statusIndex, urlIndex, nameIndex].some(i => i < 0)) throw new Error("Assessment CSV is missing required columns.");
const sources = rows.filter(r => r[statusIndex] === "active").map(r => ({ name: r[nameIndex], url: r[urlIndex] }));
if (sources.length !== 146) throw new Error(`Expected 146 active source URLs; found ${sources.length}. Refusing incomplete audit.`);

const results = new Array(sources.length);
let cursor = 0;
async function worker() {
  while (true) {
    const index = cursor++;
    if (index >= sources.length) return;
    const source = sources[index];
    let result = { name: source.name, url: source.url, final_url: "", status: "", status_text: "", content_type: "", classification: "", error: "" };
    try {
      const parsed = new URL(source.url);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error("Unsupported URL scheme");
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 25000);
      try {
        const response = await fetch(source.url, {
          method: "GET",
          redirect: "follow",
          signal: controller.signal,
          headers: { "user-agent": "ForgeKit-Resource-Link-Audit/1.0 (+https://github.com/leenusdarnal/ForgeKit)", "range": "bytes=0-2047", "accept": "text/html,application/xhtml+xml,application/json,text/plain,*/*" }
        });
        result.final_url = response.url;
        result.status = response.status;
        result.status_text = response.statusText;
        result.content_type = response.headers.get("content-type") ?? "";
        result.classification = response.status >= 200 && response.status < 300 ? "reachable" :
          response.status === 401 ? "authentication-required" :
          response.status === 403 ? "forbidden-or-bot-blocked" :
          response.status === 404 || response.status === 410 ? "not-found-or-gone" :
          response.status >= 500 ? "server-error" : "http-error";
        await response.body?.cancel().catch(() => {});
      } finally { clearTimeout(timeout); }
    } catch (error) {
      result.classification = error?.name === "AbortError" ? "timeout" : "network-or-url-error";
      result.error = String(error?.message ?? error);
    }
    results[index] = result;
    console.log(`[${index + 1}/${sources.length}] ${result.status || result.classification} ${source.url}`);
  }
}
await Promise.all(Array.from({ length: 8 }, () => worker()));
await fs.mkdir(outputDir, { recursive: true });
const fields = ["name","url","final_url","status","status_text","content_type","classification","error"];
const csv = [fields.join(","), ...results.map(r => fields.map(k => csvEscape(r[k])).join(","))].join("\n") + "\n";
await fs.writeFile(path.join(outputDir, "resource-link-audit.csv"), csv);
await fs.writeFile(path.join(outputDir, "resource-link-audit.json"), JSON.stringify({ audited_at: new Date().toISOString(), method: "GET; redirects followed; 8 concurrent requests; 25s timeout; unauthenticated; no JavaScript execution", total: results.length, results }, null, 2) + "\n");
const counts = Object.groupBy(results, r => r.classification);
const summary = Object.entries(counts).map(([key, values]) => `| ${key} | ${values.length} |`).join("\n");
const redirects = results.filter(r => r.final_url && r.final_url !== r.url);
const exceptions = results.filter(r => r.classification !== "reachable");
const md = [
  "# ForgeKit live resource-link audit",
  "",
  `- Audited at: ${new Date().toISOString()}`,
  `- Active source URLs checked: ${results.length}`,
  "- Method: unauthenticated HTTP GET, redirects followed, 8 concurrent requests, 25-second timeout, 2 KB range requested where supported.",
  "- Limitation: this checks HTTP reachability and destination identity; it does not authenticate, execute JavaScript, assess page quality comprehensively, or verify licensing/security/maintenance/runtime compatibility.",
  "",
  "## Result counts",
  "",
  "| Classification | Count |",
  "|---|---:|",
  summary,
  "",
  `## Redirects (${redirects.length})`,
  "",
  "| Source | Original URL | Final URL |",
  "|---|---|---|",
  ...redirects.map(r => `| ${r.name.replaceAll("|","\\|")} | ${r.url} | ${r.final_url} |`),
  "",
  `## Exceptions requiring review (${exceptions.length})`,
  "",
  "| Source | URL | HTTP | Classification | Error |",
  "|---|---|---:|---|---|",
  ...exceptions.map(r => `| ${r.name.replaceAll("|","\\|")} | ${r.url} | ${r.status || "—"} | ${r.classification} | ${r.error.replaceAll("|","\\|")} |`),
  ""
].join("\n");
await fs.writeFile(path.join(outputDir, "RESOURCE-LINK-AUDIT.md"), md);
console.log("\\n" + md);
if (exceptions.length > 0) process.exitCode = 1;
