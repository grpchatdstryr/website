---
order: 1
title: Apartment Planner
line: A free 3D room planner that runs in your browser.
image: /img/apartment-planner.webp
alt: Apartment Planner showing a furnished one-bedroom apartment in 3D, seen from above
width: 1200
height: 630
# month of the last real change to the project
updated: 2026-12
tags: [cloud]
tools: [JavaScript, three.js, Cloudflare]
links:
  - { label: Open apartmentplanner.org, url: "https://apartmentplanner.org" }
  - { label: Code on GitHub, url: "https://github.com/grpchatdstryr/apartmentplanner" }
---

## The problem

I wanted to plan my apartment before moving anything heavy, then show friends the result. I didn't want an account or a subscription to do it.

## What I built

You lay out rooms, drag in furniture, measure to the wall, and walk through the place at eye level. The light through the windows follows the time of day and season.

It is about 4,000 lines of plain JavaScript on top of three.js. There is no build step, no account, and no server code. Plans stay in your browser.

<aside>

### The hard part: sharing a plan with no server

A share link normally means a database: save the plan, hand out an id. I didn't want to hold anyone's floor plan.

So the link is the plan. The share button compresses the whole layout and packs it into the part of the address after the `#`, which browsers never send to a server. Your friend's browser unpacks it, and I never see it.

</aside>
