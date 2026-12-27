# 🤝 Contributing

Thanks for helping! Small, focused changes are the easiest to accept. For something big, open an issue first.

## Try your change

```bash
python3 scripts/check.py
claude --plugin-dir .
```

The first line runs the same checks as GitHub (it needs Python and Node). The second starts Claude Code with your version of the plugin.

## House rules

- Keep the map page in one file, with no build step.
- Show text with `textContent`, never `innerHTML`.
- Add no trackers and no new outside addresses. The checks fail if you do.
- Never commit passwords, keys or private maps.
- For a new version, change `version` in `.claude-plugin/plugin.json` and add it to `CHANGELOG.md`.

By contributing, you agree that your work is shared under the [Apache License 2.0](LICENSE).
