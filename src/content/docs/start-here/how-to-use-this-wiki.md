---
title: How to use this wiki
description: What this wiki covers, the order to read it in, and where to start.
status: about
sidebar:
  order: 1
---

This wiki helps you set up a **small off-grid solar power system**: one or a few solar panels,
a charge controller, a battery, and the things you want to run from it, such as lights, a
Wi-Fi router, a security camera or phone chargers. It covers 12 V and 24 V systems that store up
to about 5 kWh: from a kit for one room to a home with a fridge.

```mermaid
flowchart LR
  L["Learn<br/>how it works"] --> P["Plan<br/>your system"]
  P --> I["Install"]
  I --> K["Keep it<br/>running"]
  C["The code<br/>rules to check against"] -.->|check| P
  C -.->|check| I
```

The first time, read the sidebar in order: it follows this path. Check your plan and your
installation against the code before you connect a battery.

## Where to start

- **I want to understand how it works.** Read [Learn how it works](/learn/parts-of-a-system/).
- **I am planning a system.** Read [Plan your system](/plan/plan-your-system/), then use the
  [System estimator](/plan/system-estimator/).
- **I am installing one.** Start with [Tools and materials](/install/tools/), then read the
  install pages in order.
- **I am checking a system against the rules.** Read
  [How the code works](/code/how-the-code-works/), then the [Safety model](/code/safety-model/).

Two more things:

- **Every page lists its sources** at the bottom: standards, manufacturer manuals and safety
  bodies. Check the numbers against your own parts' manuals.
- **A "Draft" banner** means the page has not been checked against its sources yet. Do not
  build from a draft page.

:::caution
Wiring rules differ by country, and a mistake with a battery can start a fire. This wiki is
general guidance, not a substitute for your local rules or a licensed electrician. If your
system connects to a building's mains wiring, get an electrician.
:::

## Help improve it

This wiki is open source. Use **Edit page** at the bottom of any page to suggest a fix.
