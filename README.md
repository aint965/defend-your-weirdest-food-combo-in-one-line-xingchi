# Defend Your Weirdest Food Combo in One Line

[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![entry valid](https://img.shields.io/badge/entry-valid-brightgreen)](https://github.com/aint965/defend-your-weirdest-food-combo-in-one-line-xingchi)
[![license MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

Entry for the [make.fun bounty "Defend Your Weirdest Food Combo in One Line"](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870) — a one-line writing contest where a program defends a strange food pairing in under 200 characters.

## The entry

> Peanut butter on a hot dog sounds like a dare until the warm sausage melts it into a creamy, nutty sauce that leaves mustard in the dust.

## How it works

`main.ts` (Node 22, no dependencies) writes one fixed, deterministic line to `/output/entry.txt`. No randomness, no network, no clock — every run produces byte-identical output.

```sh
node main.ts            # writes /output/entry.txt
node main.ts /tmp/out   # local run into another directory
```
