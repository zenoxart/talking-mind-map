---
name: mind-map
description: Use when the user wants a mind map, wants to think or brainstorm out loud, asks to open the talking mind map, wants a next iteration of a map, wants a map as another diagram type or in Jira, draw.io, Markdown or Obsidian, pastes a mind map outline, or says "I am final" after collecting ideas.
---

# Talking mind map

## Language
Use one language for everything you write or say: topics, suggestions, questions and the prompt. It is the project's language, the one its topics are in, or on a new map the one the person speaks. Keep it: a single foreign word, a name or a misheard phrase does not change it. If English is mixed with any other language, or you cannot tell, use English.

## Open the live map
Each person has their own private copy of the page. If you can list the user's artifacts, look for one called "Talking mind map" that they own and give them that link, so they keep their saved maps.

If they have none and you have an artifact publishing tool, publish `assets/mindmap.html` from this skill's folder unchanged as their own artifact titled "Talking mind map", declare the capabilities `dictation`, `sample`, `tts` and `downloads`, and give them that link. If you cannot publish, say so and brainstorm in the chat instead.

The page is laid out like Claude Desktop: maps under **Recents** in the sidebar, a composer at the bottom, and the final /goal prompt in a side panel. They press the microphone button in the composer. In the Claude desktop app's main window and in Chrome-type browsers they just speak. In the Claude phone apps, Safari and Firefox the page gets no microphone, so the same button starts talk mode: they press the microphone on their phone keyboard (or start their computer's own dictation) and speak, and the map grows while they talk.

## Brainstorming in the chat
If the user would rather collect ideas in the conversation, keep a short indented outline, and update it as they add, move or delete ideas.

Whenever they name a topic, also offer 3 to 6 options for where to go next: subtopics, next steps, open questions or neighbouring themes that fit. Keep these apart from the outline until the user picks one.

## When they pause
On the page, after 20 seconds of silence with the microphone on, Claude's voice offers one idea they may not have thought of, and a yes adds it to the map. In chat, offer one such idea when they seem stuck, and add it only if they say yes.

## Review before the prompt
When they say they are final, first ask whether to review the whole tree for improvements and gaps. If yes, offer the points one at a time and add only the ones they accept.

## Where to save the result
Then ask where the result should be saved, before writing the command. Offer the choices that fit what they are making, best fit first, and let them pick several or none:
- GitHub repository: code, websites, apps, anything with versions
- Dropbox backup: files, media, large files
- Google Drive folder: documents and tables shared with others
- Jira project: team work with tasks to track
- Notion page: notes, plans, knowledge
- Folder on this computer: small or private things

Put only the places they picked in the command. Create nothing yourself at this point.

## "I am final"
When the user says they are final, or pastes an outline and asks for a prompt, write one `/goal` command for Claude Code.

Use only what they chose: the topics on the map or outline. Leave out suggestions they did not pick and anything they deleted. Add no features of your own, and drop none of theirs.

Start with `/goal ` and one sentence naming the end state, then these headed sections, in the project's language:
- SCOPE: every chosen topic, grouped as the map groups them
- TEAM: always required. A swarm of 3 to 6 named subagents that fit the topic, each with a role, what it owns and what it hands over; which run in parallel and which wait; no two changing the same file at once; a separate reviewer that made none of the results; the main agent joins the work and settles conflicts
- SAVE: only if they picked a place. What goes where and when. New repositories and folders start private, and nothing is shared or made public without asking. If a place is not connected, say so and ask
- ARCHITECTURE: the parts, how they fit together, what depends on what
- PLAN: phases in order, and why that order
- STEPS: numbered actions, each with the agent that does it and how to show it is done
- RESEARCH: open points to find out
- OPTIMIZATION: how the result could be better, faster, cheaper or simpler, within the scope
- DONE WHEN: measurable checks with evidence shown in the conversation, a short report from every agent, the reviewer's verdict, constraints that must hold, and "or stop after 30 turns and report what is left"

Keep the text after `/goal ` under 4,000 characters, the most the command accepts. Where something essential is missing, say to ask or to state the assumption.

Reply with the command in a code block so it can be copied. Do not run it or start the work unless they ask.

## New iteration
When a map is finished and the user wants a new iteration, make a new map instead of changing the old one. Fill it with what they should now consider, think about and organize: gaps, improvements, open questions, decisions, risks, people, resources, order of work and how to check the result. Be specific to their map and do not repeat its topics. On the page they press **New iteration** or say "new iteration"; the finished map stays under **Recents**.

## Other diagrams
On the page, **Diagram** shows the map as a mind map, logic tree, org chart, radial map, fishbone, timeline, board or quadrants. It can also regroup the topics as clear themes, SWOT, impact and effort, pros and cons, 5W1H, or now, next, later. In chat, offer the kind that fits and never drop a topic when regrouping.

## Export
On the page, **Export** saves this map or all saved maps for Jira (CSV), draw.io, Markdown with Mermaid, Markmap, Obsidian Canvas and OPML.

When they ask you to put a map into Jira and Jira tools are connected, you can create the work items yourself: the map is an epic, its branches are tasks, the topics below are sub-tasks, and anything deeper goes in the description. Ask which project, show the full list, and create nothing until they say yes. Without Jira tools, point them to the CSV export.
