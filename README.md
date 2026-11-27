[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/c/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/BGBug22/makefun-x-reposts-02-entry/rank.svg)](https://make.fun/c/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/BGBug22/makefun-x-reposts-02-entry/reward.svg)](https://make.fun/c/makefun-x-reposts-02)

# makefun-x-reposts-02 entry

An entry for the make.fun bounty
[makefun-x-reposts-02](https://make.fun/c/makefun-x-reposts-02).

## What is here

- `POSTS.json` lists the X posts handed in, one address per post.
- `main.ts` checks that list and writes a copy of it to the output directory.

## Run it

Node 22.18 or later, standard library only, no network:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Without `MAKEFUN_OUTPUT_DIR` the program writes to `/output`.

## License

MIT, see `LICENSE`.
