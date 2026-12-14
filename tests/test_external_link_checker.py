from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import MagicMock, patch
from urllib.error import HTTPError

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))
from check_external_links import collect_urls, request_url


class ExternalLinkCheckerTests(unittest.TestCase):
    def test_collects_unique_http_urls_and_ignores_credentials(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "one.md").write_text(
                "[one](https://example.com/a) [again](https://example.com/a) "
                "[private](https://user:secret@example.com/private) "
                "[mail](mailto:test@example.com)\n",
                encoding="utf-8",
            )
            self.assertEqual(collect_urls(root, 10), ["https://example.com/a"])

    def test_url_limit_fails_closed(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "links.md").write_text(
                "[one](https://one.example) [two](https://two.example)",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValueError, "safety limit"):
                collect_urls(root, 1)

    @patch("check_external_links.urllib.request.urlopen")
    def test_head_method_falls_back_to_get(self, open_url: MagicMock) -> None:
        open_url.side_effect = [
            HTTPError("https://example.com", 405, "Not allowed", {}, None),
            MagicMock(__enter__=MagicMock(return_value=MagicMock(status=200)),
                      __exit__=MagicMock(return_value=False)),
        ]
        result = request_url("https://example.com", timeout=1, retries=0)
        self.assertEqual(result["result"], "ok")
        self.assertEqual(result["method"], "GET")
        self.assertEqual(open_url.call_count, 2)

    @patch("check_external_links.urllib.request.urlopen")
    def test_rate_limit_is_inconclusive_not_broken(self, open_url: MagicMock) -> None:
        open_url.side_effect = HTTPError("https://example.com", 429, "Rate limited", {}, None)
        result = request_url("https://example.com", timeout=1, retries=0)
        self.assertEqual(result["result"], "inconclusive")
        self.assertEqual(result["status"], None)

    @patch("check_external_links.urllib.request.urlopen")
    def test_definitive_not_found_is_broken(self, open_url: MagicMock) -> None:
        open_url.side_effect = HTTPError("https://example.com/missing", 404, "Not found", {}, None)
        result = request_url("https://example.com/missing", timeout=1, retries=0)
        self.assertEqual(result["result"], "broken")
        self.assertEqual(result["status"], 404)


if __name__ == "__main__":
    unittest.main()
