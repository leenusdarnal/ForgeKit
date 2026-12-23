"""Regression tests for ForgeKit's informational external-link monitor."""
from __future__ import annotations

import tempfile
import unittest
import urllib.error
from pathlib import Path
from unittest.mock import MagicMock, patch

from scripts.check_external_links import collect_urls, request_url


class CollectUrlsTests(unittest.TestCase):
    def test_monitors_current_docs_but_preserves_historical_evidence(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "docs" / "evidence").mkdir(parents=True)
            (root / "docs").mkdir(exist_ok=True)
            (root / "README.md").write_text(
                "[Start](https://current.example/start)\n",
                encoding="utf-8",
            )
            (root / "docs" / "guide.md").write_text(
                "[Guide](https://current.example/start)\n"
                "```text\n[Example](https://not-a-real-link.example)\n```\n",
                encoding="utf-8",
            )
            (root / "docs" / "evidence" / "old-review.md").write_text(
                "[Historical observation](https://historical.example/retired)\n",
                encoding="utf-8",
            )

            self.assertEqual(
                collect_urls(root, limit=10),
                ["https://current.example/start"],
            )

    def test_enforces_url_safety_limit(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "README.md").write_text(
                "[One](https://one.example) [Two](https://two.example)",
                encoding="utf-8",
            )
            with self.assertRaisesRegex(ValueError, "safety limit"):
                collect_urls(root, limit=1)


class RequestUrlClassificationTests(unittest.TestCase):
    def http_error(self, url: str, status: int) -> urllib.error.HTTPError:
        return urllib.error.HTTPError(url, status, "simulated response", None, None)

    def test_treats_authentication_required_as_inconclusive(self) -> None:
        url = "https://private.example/resource"
        with patch(
            "scripts.check_external_links.urllib.request.urlopen",
            side_effect=self.http_error(url, 401),
        ):
            result = request_url(url, timeout=1, retries=0)

        self.assertEqual(result["result"], "inconclusive")
        self.assertEqual(result["status"], None)
        self.assertEqual(result["detail"], "HTTP 401")

    def test_retries_get_after_head_method_not_allowed(self) -> None:
        url = "https://method-limited.example/resource"
        with patch(
            "scripts.check_external_links.urllib.request.urlopen",
            side_effect=[
                self.http_error(url, 405),
                self.http_error(url, 405),
            ],
        ) as open_url:
            result = request_url(url, timeout=1, retries=0)

        self.assertEqual(result["result"], "inconclusive")
        self.assertEqual(result["detail"], "HTTP 405")
        self.assertEqual(open_url.call_count, 2)
        self.assertEqual(
            [item.args[0].get_method() for item in open_url.call_args_list],
            ["HEAD", "GET"],
        )

    def test_keeps_confirmed_not_found_as_broken(self) -> None:
        url = "https://missing.example/page"
        with patch(
            "scripts.check_external_links.urllib.request.urlopen",
            side_effect=self.http_error(url, 404),
        ):
            result = request_url(url, timeout=1, retries=0)

        self.assertEqual(result["result"], "broken")
        self.assertEqual(result["status"], 404)
        self.assertEqual(result["method"], "HEAD")

    def test_accepts_successful_head_response(self) -> None:
        url = "https://healthy.example/"
        response = MagicMock()
        response.status = 200
        response.__enter__.return_value = response
        with patch(
            "scripts.check_external_links.urllib.request.urlopen",
            return_value=response,
        ) as open_url:
            result = request_url(url, timeout=1, retries=0)

        self.assertEqual(result["result"], "ok")
        self.assertEqual(result["method"], "HEAD")
        open_url.assert_called_once()


if __name__ == "__main__":
    unittest.main()
