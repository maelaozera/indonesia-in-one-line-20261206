# Indonesia in One Line

[![Make.fun competition](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d.svg)](https://make.fun/c/u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![Rank](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/maelaozera/indonesia-in-one-line-20261206/rank.svg)](https://make.fun/c/u-rainaaprilia-indonesia-in-one-line-13ce195d)
[![Reward](https://make.fun/badge/u-rainaaprilia-indonesia-in-one-line-13ce195d/maelaozera/indonesia-in-one-line-20261206/reward.svg)](https://make.fun/c/u-rainaaprilia-indonesia-in-one-line-13ce195d)

Entry for the make.fun bounty **Indonesia in One Line**: a small deterministic
program that writes one original line promoting Indonesia to the world.

## Run it locally

```sh
node main.ts
```

The program writes a single line of text (1–280 characters) to
`/output/entry.txt`. Set `OUTPUT_DIR` to write somewhere else for local
testing, e.g. `OUTPUT_DIR=/tmp/indo-test node main.ts`.

No network access, no dependencies beyond the Node 22 standard library, no
randomness: two runs produce byte-identical output.

## Structure

- `main.ts` — the entry program; writes the line to `/output/entry.txt`
- `.makefun/owner.json` — claim file naming the entrant's wallet
- `.makefun/freshness.json` — drand beacon anchor proving the repository was
  created after the competition opened

## License

MIT — see [LICENSE](LICENSE).
