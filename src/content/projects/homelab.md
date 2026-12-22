---
order: 3
title: Homelab
line: Sixteen self-hosted apps, started from one Docker Compose file.
image: /img/homelab.webp
alt: "Diagram of the homelab: a device asks AdGuard Home for a name, Nginx Proxy Manager adds HTTPS, and the request reaches one of the apps"
width: 1200
height: 630
diagram: true
# month of the last real change to the project
updated: 2026-09
tags: [linux, networking, infrastructure]
tools: [Docker, Debian, Nginx Proxy Manager, AdGuard Home, Tailscale, Grafana, Prometheus]
links:
  - { label: Code on GitHub, url: "https://github.com/grpchatdstryr/homelab-v3" }
---

## The problem

My first homelab was two Dell servers running a VMware cluster. I later moved it to Proxmox. It taught me a lot, but rebuilding it meant remembering what I had clicked.

## What I built

Version three is a set of text files. Each app has its own Compose file, and one main file starts them all. The settings live in one place, and the fixes I needed are written down next to the code.

It covers network-wide ad blocking, photos, media, home automation, Git hosting, and monitoring with Grafana and Prometheus.

<aside>

### The hard part: real HTTPS on things the internet can't see

I wanted every app at a proper name with a valid certificate, without opening a port to the internet. The usual certificate check needs to reach your server from outside, so it can't work here.

DNS solves both halves. My own DNS server points every homelab name at one proxy, and the certificate is proven through a DNS record instead of a visit. One wildcard certificate covers every app and renews itself.

</aside>
