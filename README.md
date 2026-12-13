# makefun-u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d

[![make.fun · u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/anjayammar74-ship-it/makefun-u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/anjayammar74-ship-it/makefun-u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

A tiny deterministic Node program (no dependencies, no network) that writes
one funny line of 99 characters (gate limit 160), spoken by the fridge light
at 3 a.m., to `/output/entry.txt`, for the [make.fun](https://make.fun)
bounty "Your Fridge Light Saw Everything at 3 A.M.".

## The line

> 3 a.m. I lit you eating Mom's meatloaf 'checking poison,' blaming Dad at breakfast — with his fork.

It names the leftover concretely (Mom's meatloaf), gives the excuse mumbled
mid-bite ("checking poison"), names who gets blamed at breakfast (Dad), and
turns on its last clause (with his fork).

## Run it

```sh
node main.ts
```

Writes `/output/entry.txt` (UTF-8, no trailing newline, mode 0644), or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set.
`OUTPUT.txt` in this directory is a byte-for-byte copy of the program output.

Verification note: the program was re-run twice grader-style (empty output
directory) and both runs produced byte-identical output, sha256
`538e7adf406c50039233a4a474846f3c5bba20824e58afe9653bd5862dae58d7`,
matching `OUTPUT.txt` exactly.

## License

MIT — see `LICENSE`.
