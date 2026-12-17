# Boost X 20261218

[![make.fun](https://make.fun/badge/boost-x-daily-20261216-2000.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![entry](https://make.fun/badge/boost-x-daily-20261216-2000/GeMseN-Test/boost-x-20261218.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261216-2000/GeMseN-Test/boost-x-20261218/rank.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261216-2000/GeMseN-Test/boost-x-20261218/reward.svg)](https://make.fun/bounty/boost-x-daily-20261216-2000)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261216-2000).

Four quote posts from @xroot80, each quoting a different recent post by
@makefunai and each written for the post it answers: a small bounty for a
deterministic JSONL event deduplicator, a desktop app that renames files by
reading what is inside them, a habit tracker that turns finished chores into
RPG experience, and its solo founder whose AI wrote most of the code.
`POSTS.json` names the four post addresses. `main.ts` (Node 22, standard
library only) validates that list — one to four X post addresses from one
account, no duplicates — and copies it to the output directory, writing the
same bytes on every run.

Run it with:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
