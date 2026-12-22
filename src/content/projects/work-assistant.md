---
order: 2
title: Work Assistant
line: A calm task board that you and your AI assistants can both work from.
image: /img/work-assistant.webp
alt: Work Assistant in dark mode, with a timeline above columns of task cards. The tasks are made-up samples
width: 1500
height: 844
# month of the last real change to the project
updated: 2026-12
tags: [automation]
tools: [JavaScript, Python, Markdown, Tauri]
links:
  - { label: Code on GitHub, url: "https://github.com/grpchatdstryr/work-assistant" }
---

## The problem

I have a lot of projects going at once, and I hand pieces of them to AI assistants. Most task boards keep your work inside their app, where an assistant can't read it and you can't easily leave.

## What I built

A board with a timeline, a today list and a report of what you got done. It runs on your own computer, and every card is a normal markdown file in a normal folder. Open one in any text editor and it still makes sense.

There are no accounts and it makes no outside requests. The code is free under the MIT license.

<aside>

### The hard part: two of us editing the same files

The app and an AI can both change a card. If either one trusts its old copy, somebody's work disappears.

So the folder is the truth, and the app is only a window onto it. It picks up outside edits within a few seconds and never overwrites a change it hasn't seen. Files are swapped in whole, so there's never a half-written one. Deleted cards go to a trash folder.

</aside>
