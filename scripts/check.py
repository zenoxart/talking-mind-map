#!/usr/bin/env python3
"""Checks the plugin: manifests, skill, page script, outside addresses and stray secrets."""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ALLOWED = {"fonts.googleapis.com", "www.w3.org"}
errors = []


def need(ok, message):
    if not ok:
        errors.append(message)


plugin = json.loads((ROOT / ".claude-plugin/plugin.json").read_text("utf-8"))
market = json.loads((ROOT / ".claude-plugin/marketplace.json").read_text("utf-8"))
need(re.fullmatch(r"\d+\.\d+\.\d+", plugin["version"]), "plugin.json: version must look like 1.2.3")
need(plugin["license"] == "Apache-2.0", "plugin.json: license must be Apache-2.0")
need(plugin["name"] in [p["name"] for p in market["plugins"]], "marketplace.json does not list the plugin")
need(f"## {plugin['version']} " in (ROOT / "CHANGELOG.md").read_text("utf-8"), "CHANGELOG.md: this version is missing")

skill = (ROOT / "skills/mind-map/SKILL.md").read_text("utf-8")
need(re.match(r"---\nname: mind-map\ndescription: \S.*\n---\n", skill), "SKILL.md: name or description is missing")

page = (ROOT / "skills/mind-map/assets/mindmap.html").read_text("utf-8")
for host in sorted(set(re.findall(r"(?:https?|wss?):\\?/\\?/([^/\"'\s)]+)", page)) - ALLOWED):
    errors.append(f"mindmap.html: outside address {host}")
for bad in ("innerHTML", "outerHTML", "insertAdjacentHTML", "document.write", "eval(", "new Function"):
    need(bad not in page, f"mindmap.html: {bad} is not allowed")
need("<script src" not in page, "mindmap.html: outside scripts are not allowed")
for script in re.findall(r"<script>(.*?)</script>", page, re.S):
    run = subprocess.run(["node", "--check", "-"], input=script, text=True, capture_output=True, encoding="utf-8")
    need(run.returncode == 0, "mindmap.html: script error\n" + run.stderr)

# The store takes only text and images from community publishers.
store = ROOT / "store/talking-mind-map"
listing = json.loads((store / ".claude-plugin/plugin.json").read_text("utf-8"))
need(listing["name"] == plugin["name"], "store: name differs from plugin.json")
need(re.fullmatch(r"\d+\.\d+\.\d+", listing["version"]), "store: version must look like 1.2.3")
need((store / "LICENSE").read_bytes() == (ROOT / "LICENSE").read_bytes(), "store: LICENSE differs")
for path in filter(Path.is_file, store.rglob("*")):
    inside = path.relative_to(store).as_posix()
    need(path.suffix in {".md", ".png", ".webp"} or inside in {"LICENSE", ".claude-plugin/plugin.json"}, f"store: {inside} is not allowed")
    need(not path.read_bytes().startswith(b"#!"), f"store: {inside} is a script")

SECRET = re.compile(r"sk-ant-[\w-]{20,}|gh[pousr]_\w{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----")
files = subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, text=True, capture_output=True, check=True).stdout.split("\0")
for name in filter(None, files):
    path = ROOT / name
    if path.is_file() and SECRET.search(path.read_text("utf-8", errors="ignore")):
        errors.append(f"{name}: looks like it contains a secret")

if errors:
    sys.exit("\n".join("FAIL " + e for e in errors))
print("All checks passed.")
