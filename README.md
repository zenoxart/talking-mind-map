<div align="center">

# 🧠 Talking Mind Map

**Think out loud. Watch the map grow. Walk away with a plan.** 🎙️

A skill for Claude that turns what you say into a live mind map, then into a ready-to-use `/goal` prompt.

[![Checks](https://github.com/zenoxart/talking-mind-map/actions/workflows/checks.yml/badge.svg)](https://github.com/zenoxart/talking-mind-map/actions/workflows/checks.yml)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-c6613f)](LICENSE)
![Claude skill](https://img.shields.io/badge/Claude-skill-3d6f9e)

[✨ Features](#-what-it-can-do) · [🔀 Diagrams](#-diagrams) · [📤 Jira and Markdown](#-export-to-jira-markdown-and-more) · [🚀 Install](#-add-it-to-your-claude) · [🎤 Use it](#-how-to-use-it) · [🔒 Privacy](#-privacy) · [❓ FAQ](#-faq)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshot-dark.png">
  <img src="docs/screenshot-light.png" alt="A mind map called Community garden with coloured branches for people, space, money and first season. Dashed topics are suggestions." width="900">
</picture>

</div>

## 🤔 What is this?

It's a **skill**: a set of instructions that teaches Claude how to do one job well. This one teaches Claude to brainstorm with you and keep your ideas in order.

It comes packed as a **plugin**, so you can add it in one go. Inside are two things:

| | Part | What it does |
|---|---|---|
| 📘 | [The skill](skills/mind-map/SKILL.md) | Tells Claude how to run the brainstorm |
| 🗺️ | [The map page](skills/mind-map/assets/mindmap.html) | The live mind map you talk to |

## ✨ What it can do

- 🎙️ **Grows while you speak.** Claude sorts your words into branches as you talk. You can type, too.
- 🗣️ **Takes corrections.** Say "delete that" or "move budget under planning" and the map changes.
- 💡 **Suggests where to go next.** Dashed topics are ideas. Click one to add it, or switch them off.
- 🔔 **Helps when you get stuck.** After 20 quiet seconds with the microphone on, Claude offers one idea out loud. Answer yes or no.
- 🔍 **Reviews the whole map.** Before you finish, Claude can point out gaps and risks one by one. You decide what goes in.
- 🎯 **Writes your prompt.** Say "I am final" and the map becomes a `/goal` prompt for Claude Code, with scope, plan, steps and a clear finish line.
- 🐝 **Puts a team on it.** Every prompt tells Claude to work as a swarm: several agents with their own roles, working in parallel, plus a separate reviewer.
- 📦 **Plans where to save it.** Before writing the prompt, it asks where the result should go: GitHub, Dropbox, Google Drive, Jira, Notion or a folder on your computer. Pick several, or none.
- 🔁 **Starts the next round.** Done with a map? Press **New iteration** and Claude builds a fresh one with everything to consider next: gaps, risks, decisions and open questions.
- 🔀 **Changes shape.** Turn your map into a fishbone, timeline, board and more with one click, or let Claude regroup it.
- 🤏 **Easy to explore.** Pinch, drag, double-tap or use the zoom buttons. Big maps stay readable on a phone.
- 📤 **Exports to your tools.** Jira, draw.io, Markdown editors, Obsidian and more. One map or all of them.
- 🌍 **Speaks your language.** Topics, questions and the prompt stay in your project's language. If it mixes English with another language, they are in English. Buttons are in English.
- ↩️ **Forgives mistakes.** Undo, rename, delete a branch, or reopen one of your last 30 maps.
- 🌗 **Light and dark mode.**

## 🔀 Diagrams

Press **Diagram** at the top of the map.

| | What you get |
|---|---|
| 👁️ **Show as** | Mind map, logic tree, org chart, radial, fishbone, timeline, board, quadrants |
| 🧩 **Regroup with Claude** | Tidy up, SWOT, impact and effort, pros and cons, 5W1H, now/next/later |

*Show as* only changes how the map looks. *Regroup* moves your topics into new groups, keeps every one of them, and can be undone.

<img src="docs/diagram-fishbone.png" alt="The same map shown as a fishbone diagram" width="800">

## 📤 Export to Jira, Markdown and more

Press **Export**, then choose **This map** or **All maps**. "All maps" means the open map and everything under Recents in that browser.

| Format | File | Works with |
|---|---|---|
| 🎫 **Jira work items** | `.csv` | Jira's CSV import. Map → epic, branches → tasks, topics → sub-tasks |
| ✏️ **draw.io diagram** | `.drawio.svg` | A picture anywhere, and an editable diagram in draw.io |
| 📝 **Markdown with Mermaid** | `.md` | Editors that render Mermaid, such as GitHub and Obsidian. Comes with a tick list |
| 🌳 **Markmap** | `.md` | Editors with a Markmap extension. Branches fold and unfold |
| 🗃️ **Obsidian Canvas** | `.canvas` in a zip | Obsidian. Cards you can move and connect |
| 🧾 **OPML** | `.opml` in a zip | Outliners and mind map apps |
| 📄 **Plain outline** | `.txt` | Everything else |

**Getting a map into Jira**

1. Export **Jira work items** and open Jira's CSV import. You may need an administrator for this.
2. Match **Work item ID**, **Work type**, **Summary**, **Parent** and **Description** to the Jira fields with the same names.
3. Check the preview, then import. Your project needs the types Epic, Task and Sub-task.

Is Jira connected to your Claude? Then just ask: *"Put this map into Jira."* Claude shows you the list and creates nothing until you say yes.

**Want the diagram itself in Jira?** Attach the `.drawio.svg` to a work item as a picture. To edit diagrams inside Jira, your site needs a diagram app such as draw.io.

## 🚀 Add it to your Claude

### 🖥️ Claude on the web or desktop

1. Open **Plugins** in the sidebar.
2. Choose **Add**, then **Add marketplace**.
3. Enter `zenoxart/talking-mind-map`.
4. Pick **talking-mind-map** and install it.

> [!NOTE]
> On a Team or Enterprise plan, your organization may limit who can add plugins.

### ⌨️ Claude Code

Run these in your terminal:

```bash
claude plugin marketplace add zenoxart/talking-mind-map
claude plugin install talking-mind-map@zenoxart
```

## 🎤 How to use it

1. 💬 **Start a chat** and say *"Open the talking mind map"*, or run `/talking-mind-map:mind-map`.
2. 🔗 **Open the link Claude gives you.** It's your own private copy of the map page. This needs artifacts to be available in your Claude.
3. ✅ **Allow Claude** and the microphone when the page asks.
4. 🧠 **Talk.** Don't worry about order, that's the map's job.
5. 🏁 **Say "I am final"**, choose where to save the result, then copy your prompt into Claude Code.
6. 🔁 **Go again** with **New iteration**, or **Export** the map.

Rather stay in the chat? Say *"Let's brainstorm here"* and Claude keeps a text outline instead.

### 🌐 Where speaking works

| Where | 🎙️ Speak | ⌨️ Type |
|---|:---:|:---:|
| Claude desktop app, main window | ✅ | ✅ |
| Chrome-type browsers | ✅ | ✅ |
| Claude phone apps | ✅ with your keyboard's microphone | ✅ |
| Safari and Firefox | ✅ with your device's own dictation | ✅ |

**📱 On your phone:** press the microphone on the map, then the microphone on your keyboard, and talk. The map grows while you talk. Claude's phone apps don't give pages the microphone directly, so your keyboard turns your voice into text.

## 🔒 Privacy

- 💾 Your maps are saved **in your own browser**. Clearing its site data deletes them.
- 📱 If you talk through your keyboard's microphone, your phone or keyboard app turns your voice into text under its own privacy rules.
- 🤖 What you say or type is sent **to Claude** to build the map, and counts towards your Claude usage.
- 🔤 The page loads two fonts from **Google Fonts**.
- 📤 Exports are made in your browser and saved to your device. The page doesn't send them to Jira or anywhere else.
- 📦 Choosing GitHub, Dropbox or another place only adds instructions to your prompt. The page itself never connects to them.
- 🚫 The page has no analytics or tracking code, and sends nothing to the author.

## ❓ FAQ

<details>
<summary><b>The microphone doesn't work</b></summary>

On a computer, use the Claude desktop app's main window or a Chrome-type browser, and check that the microphone is allowed. On a phone, press the microphone on the map first, then the one on your keyboard. If your keyboard has no microphone, turn on dictation in your phone's keyboard settings. Typing always works.
</details>

<details>
<summary><b>The map says Claude is not available</b></summary>

Open the page on claude.ai. The map can't update itself when the file is opened straight from your computer.
</details>

<details>
<summary><b>Do more agents use more of my plan?</b></summary>

Usually yes. Several agents working at once use more than one agent alone. You can edit the TEAM part of the prompt before you paste it.
</details>

<details>
<summary><b>Can I use it for things other than software?</b></summary>

Yes. Trips, talks, events and essays all work. The final prompt is written for Claude Code, but you can copy the outline and use it anywhere.
</details>

## 🤝 Contributing

Ideas and fixes are welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md). Found a security problem? Please follow [SECURITY.md](SECURITY.md) and don't post it publicly.

What changed in each version is in the [changelog](CHANGELOG.md).

## 📄 License

Copyright 2026 zenoxart

Open source under the [Apache License 2.0](LICENSE). You can use, change and share it, also commercially, under its terms.

<sub>An independent project. Not made or endorsed by Anthropic.</sub>
