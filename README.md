# Boost X — Dec 22 entry

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/MayorOfNewYork/boost-x-daily-20261222-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/MayorOfNewYork/boost-x-daily-20261222-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

This repository is an entry for the make.fun Boost X bounty of
22 December 2026. The entry itself is four quote posts on X, each one
quoting a recent @makefunai post and carrying its own play code. Their
addresses live in `POSTS.json`; everything else here exists so the
grader can verify that list and hand it back untouched.

## What the validator does

`main.ts` reads `POSTS.json` and refuses anything that is not exactly
what the bounty asks for:

- between one and four entries in the `posts` array;
- every entry shaped like `https://x.com/<handle>/status/<id>`, with an
  optional trailing slash;
- all four posts from the same X account;
- no repeated link and no repeated post id, even if one copy of a link
  carries the trailing slash and the other does not.

When the list passes, the file is copied byte for byte into the output
directory and the links are printed. Any failure exits with status 1
and a message naming the offending entry.

## Running it

The grader runs the entry in a container with the repository at `/bot`
and the output folder at `/output`, and those are the defaults baked
into the script. For a local check, point the two environment
variables at local folders instead:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

A successful run ends with exit status 0 and leaves an identical
`POSTS.json` inside `out/`.

## Why so strict about four links?

The score comes from the posts themselves — likes, reposts and quotes
counted on X — so a malformed or duplicated link would silently waste
one of the four slots. Checking the shape, the account and the
uniqueness locally means a bad list fails here, in seconds, instead of
at grading time when nothing can be fixed.

## Licence

MIT — see `LICENSE`.
