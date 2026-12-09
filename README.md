[![make.fun](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/competitions/boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/erzav31/mf-boost-x-daily-20261208/rank.svg)](https://make.fun/competitions/boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/erzav31/mf-boost-x-daily-20261208/reward.svg)](https://make.fun/competitions/boost-x-daily-20261208-2000)

# mf-boost-x-daily-20261208

Entry for the make.fun bounty [boost-x-daily-20261208-2000](https://make.fun/competitions/boost-x-daily-20261208-2000): up to 4 posts of our own on X, each quoting or directly replying to a different one of make.fun's newest posts on x.com/makefunai, all from one public account, with the play code in each post's own words. The score is 2 points per repost and per quote and 1 point per like those posts draw by the deadline.

`POSTS.json` holds the posts' addresses. `main.ts` (Node 22, standard library only) reads `POSTS.json`, validates its shape, and writes it deterministically to the output directory, exiting 0. Nothing the program writes is scored — the house reads `POSTS.json` from this repository and the posts from X.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then the validated, deterministically normalised copy of this directory's `POSTS.json`, and the command exits 0.
