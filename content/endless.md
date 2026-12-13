---
title: Endless
prompt: $ endless --help
headline: Run many Claude Code sessions without going insane.
status: In development and open source. Beta planned for spring 2027.
description: Endless is an open-source CLI for developers who build serious software with Claude Code. Beta planned for spring 2027.
---
## What it is

Endless is an open-source command-line tool, written in Go, for developers who build serious software with Claude Code. It lets one person manage dozens of concurrent sessions, 50 or more, without losing track of what each one is doing.

## What it is not

It's not a framework for teams of autonomous agents, and it doesn't try to take you out of the loop. You stay the decision-maker. Endless makes that sustainable.

## How it works

- Every piece of work is a task in its own Git worktree, so sessions never trip over each other.
- Claude Code hooks keep Endless aware of what every session is doing and what needs your attention.
- Before code gets written, Claude lists its open questions, each with options and a recommendation, and you decide.
- Before a task lands on main, task-specific checks verify it actually works.

## Why we built it

We built Endless to manage our own overload, and we use it every day to build everything else on this site.

{{< signup >}}

## Follow along

[GitHub](https://github.com/mikeschinkel/endless) · Mike's posts on [LinkedIn](https://www.linkedin.com/in/mikeschinkel/)
