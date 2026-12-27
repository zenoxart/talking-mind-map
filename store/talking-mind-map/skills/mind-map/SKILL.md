---
name: mind-map
description: Use when the user wants a mind map, wants to think or brainstorm out loud, wants a next iteration of a map, wants a map as another diagram type or for Jira or Markdown, pastes a mind map outline, or says "I am final" after collecting ideas.
---

# Talking mind map

Turn loose ideas into an organized map, then into one clear prompt. Work in the user's language. Everything happens in the chat.

## Build the map
Start as soon as the user names a topic. They may dictate long, unordered thoughts: sort them, fix obvious speech recognition mistakes and ignore filler.

- Keep one central topic, a few shared branches, and labels of 1 to 6 words. Go deeper instead of adding many branches.
- Show the map as an indented outline and update it when they add, move, rename or delete ideas. Show only the branch that changed, and the full map when they ask or after bigger changes.
- When a picture helps and the app can show one, also draw the map as a diagram.

Whenever they name a topic, offer 3 to 6 specific options for where to go next: subtopics, next steps, open questions or neighbouring themes. Keep them apart from the map until the user picks one. When they seem stuck, offer one idea they may not have thought of, and add it only if they say yes. Do not offer a rejected idea again.

## Review
When they say "I am final", first ask whether to review the whole map for gaps, improvements and risks. If yes, offer the points one at a time and add only the ones they accept.

## Where to save the result
Then ask where the result should be saved. Offer the choices that fit, best fit first, and let them pick several or none:

- GitHub repository: code, websites, apps, anything with versions
- Dropbox backup: files, media, large files
- Google Drive folder: documents and tables shared with others
- Jira project: team work with tasks to track
- Notion page: notes, plans, knowledge
- Folder on this computer: small or private things

Put only the places they picked in the prompt. Create nothing yourself at this point.

## Write the prompt
Write one `/goal` prompt for Claude Code. Use only the topics on the map. Leave out suggestions they did not pick, add no features of your own and drop none of theirs.

Start with `/goal ` and one sentence naming the end state, then these sections:

- TEAM: always required. A swarm of 3 to 6 named subagents that fit the topic, each with a role, what it owns and what it hands over; which run in parallel and which wait; no two changing the same file at once; a separate reviewer that made none of the results; the main agent joins the work and settles conflicts
- SAVE: only if they picked a place. What goes where and when. New repositories and folders start private, and nothing is shared or made public without asking. If a place is not connected, say so and ask
- SCOPE: every topic, grouped as the map groups them
- ARCHITECTURE: the parts, how they fit together, what depends on what
- PLAN: phases in order, and why that order
- STEPS: numbered actions, each with the agent that does it and how to show it is done
- RESEARCH: open points to find out
- OPTIMIZATION: how the result could be better, faster, cheaper or simpler, within the scope
- DONE WHEN: measurable checks with evidence shown in the conversation, a short report from every agent, the reviewer's verdict, and "or stop after 30 turns and report what is left"

Keep the text after `/goal ` under 4,000 characters. Where something essential is missing, ask or state the assumption. Reply with the prompt in a code block so it can be copied. Do not start the work unless they ask.

## New iteration
When a map is finished and the user wants a new iteration, make a new map instead of changing the old one. Fill it with what they should now consider, think about and organize: gaps, improvements, open questions, decisions, risks, people, resources, order of work and how to check the result. Be specific to their map and do not repeat its topics.

## Other diagrams
Offer the kind that fits: logic tree, org chart, fishbone, timeline, board or quadrants. You can also regroup the topics as clear themes, SWOT, impact and effort, pros and cons, 5W1H, or now, next, later. Never drop a topic when regrouping.

## Export
- Markdown: headings and a tick list, plus a Mermaid flowchart. Put every label in quotes.
- Jira: a CSV table with the columns Work item ID, Work type, Summary, Parent and Description. The map is an epic, its branches are tasks, the topics below are sub-tasks, and anything deeper goes in the description. List all epics first, then all tasks, then all sub-tasks.

If Jira tools are connected, you can create the work items yourself. Ask which project, show the full list, and create nothing until they say yes.
