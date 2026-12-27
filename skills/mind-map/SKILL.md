---
name: mind-map
description: Use when the user wants a mind map, wants to think or brainstorm out loud, asks to open the talking mind map, pastes a mind map outline, or says "I am final" after collecting ideas.
---

# Talking mind map

## Open the live map
Give the user this link: https://claude.ai/artifact/9CWL7rsszGqDeRCJLgYYfd

The page is laid out like Claude Desktop: maps under **Recents** in the sidebar, a composer at the bottom, and the final /goal prompt in a side panel. They press the microphone button in the composer. Speaking works in the Claude desktop app's main window or a Chrome-type browser, not in Firefox or the mobile apps (typing works).

The page is private to the person who made it. If the user cannot open it and you have an artifact publishing tool, publish `assets/mindmap.html` from this skill's folder as their own artifact, declare the capabilities `dictation`, `sample` and `tts`, and give them that link.

## Brainstorming in the chat
If the user would rather collect ideas in the conversation, keep a short indented outline, and update it as they add, move or delete ideas.

Whenever they name a topic, also offer 3 to 6 options for where to go next: subtopics, next steps, open questions or neighbouring themes that fit. Keep these apart from the outline until the user picks one.

## When they pause
On the page, after 20 seconds of silence with the microphone on, Claude's voice offers one idea they may not have thought of, and a yes adds it to the map. In chat, offer one such idea when they seem stuck, and add it only if they say yes.

## Review before the prompt
When they say they are final, first ask whether to review the whole tree for improvements and gaps. If yes, offer the points one at a time and add only the ones they accept. Then write the command.

## "I am final"
When the user says they are final, or pastes an outline and asks for a prompt, write one `/goal` command for Claude Code.

Use only what they chose: the topics on the map or outline. Leave out suggestions they did not pick and anything they deleted. Add no features of your own, and drop none of theirs.

Start with `/goal ` and one sentence naming the end state, then these headed sections, in their language:
- SCOPE: every chosen topic, grouped as the map groups them
- ARCHITECTURE: the parts, how they fit together, what depends on what
- PLAN: phases in order, and why that order
- STEPS: numbered actions, each with how to show it is done
- RESEARCH: open points to find out
- OPTIMIZATION: how the result could be better, faster, cheaper or simpler, within the scope
- DONE WHEN: measurable checks with evidence shown in the conversation, constraints that must hold, and "or stop after 30 turns and report what is left"

Keep the text after `/goal ` under 4,000 characters, the most the command accepts. Where something essential is missing, say to ask or to state the assumption.

Reply with the command in a code block so it can be copied. Do not run it or start the work unless they ask.
