#!/usr/bin/env python3
"""Check current public HTTP(S) links without making PR CI network-dependent."""
from __future__ import annotations

import argparse
import concurrent.futures
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from validate_repository import _markdown_destinations  # noqa: E402

USER_AGENT = "ForgeKit-Link-Monitor/1.0 (+https://github.com/leenusdarnal/ForgeKit)"
# These responses indicate access or method restrictions, not a confirmed dead URL.
INCONCLUSIVE = {401, 403, 405, 408, 425, 429}


def collect_urls(root: Path, limit: int) -> list[str]:
    found: set[str] = set()
    for source in sorted(root.rglob("*.md")):
        if any(part in {".git", "node_modules", ".venv"} for part in source.parts):
            continue
        relative = source.relative_to(root)
        # Dated evidence preserves historical source observations. Its URLs are not
        # current recommendations and must not make routine monitoring fail.
        if relative.parts[:2] == ("docs", "evidence"):
            continue
        for target in _markdown_destinations(source.read_text(encoding="utf-8")):
            parsed = urlsplit(target.strip("<>"))
            if parsed.scheme.lower() not in {"http", "https"} or not parsed.netloc:
                continue
            if parsed.username or parsed.password:
                continue
            found.add(parsed.geturl())
    urls = sorted(found)
    if len(urls) > limit:
        raise ValueError(f"Found {len(urls)} unique external URLs; safety limit is {limit}. Raise --max-urls deliberately.")
    return urls


def request_url(url: str, timeout: float, retries: int) -> dict[str, object]:
    headers = {"User-Agent": USER_AGENT, "Accept": "text/html,application/xhtml+xml,*/*;q=0.8"}
    last_error = "unknown network error"
    for attempt in range(retries + 1):
        for method in ("HEAD", "GET"):
            request = urllib.request.Request(url, headers=headers, method=method)
            try:
                with urllib.request.urlopen(request, timeout=timeout) as response:
                    return {"url": url, "status": response.status, "result": "ok", "method": method}
            except urllib.error.HTTPError as error:
                if method == "HEAD" and error.code in {405, 501}:
                    continue
                if error.code in INCONCLUSIVE or error.code >= 500:
                    last_error = f"HTTP {error.code}"
                    break
                return {"url": url, "status": error.code, "result": "broken", "method": method}
            except (urllib.error.URLError, TimeoutError, OSError) as error:
                last_error = str(error)[:240]
                break
        if attempt < retries:
            time.sleep(min(2 ** attempt, 4))
    return {"url": url, "status": None, "result": "inconclusive", "detail": last_error}


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--timeout", type=float, default=12)
    parser.add_argument("--retries", type=int, default=1)
    parser.add_argument("--concurrency", type=int, default=8)
    parser.add_argument("--max-urls", type=int, default=250)
    parser.add_argument("--report", type=Path, default=Path("external-link-report.json"))
    args = parser.parse_args()
    if args.timeout <= 0 or not 1 <= args.concurrency <= 16 or args.retries < 0 or args.max_urls < 1:
        parser.error("timeout/max-urls must be positive; concurrency must be 1–16; retries cannot be negative")
    try:
        urls = collect_urls(ROOT, args.max_urls)
    except (OSError, ValueError) as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 2
    print(f"Checking {len(urls)} unique current-documentation URLs (concurrency={args.concurrency}, timeout={args.timeout}s).")
    with concurrent.futures.ThreadPoolExecutor(max_workers=args.concurrency) as pool:
        results = list(pool.map(lambda url: request_url(url, args.timeout, args.retries), urls))
    report = {
        "checked": len(results),
        "ok": sum(item["result"] == "ok" for item in results),
        "broken": sum(item["result"] == "broken" for item in results),
        "inconclusive": sum(item["result"] == "inconclusive" for item in results),
        "results": results,
    }
    args.report.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    for item in results:
        if item["result"] != "ok":
            print(f'{item["result"].upper()}: {item["url"]} ({item.get("status") or item.get("detail")})')
    print(f'Result: {report["ok"]} reachable, {report["broken"]} broken, {report["inconclusive"]} inconclusive.')
    return 1 if report["broken"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
