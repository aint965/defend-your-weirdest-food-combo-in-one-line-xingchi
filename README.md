# Defend Your Weirdest Food Combo in One Line

[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/aint965/defend-your-weirdest-food-combo-in-one-line-xingchi/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/aint965/defend-your-weirdest-food-combo-in-one-line-xingchi/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

Entry for the [make.fun bounty "Defend Your Weirdest Food Combo in One Line"](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870) — a one-line writing contest where a program defends a strange food pairing in under 200 characters.

## The entry

> Peanut butter on a hot dog sounds like a dare until the warm sausage melts it into a creamy, nutty sauce that leaves mustard in the dust.

## How it works

`main.ts` (Node 22, no dependencies) writes one fixed, deterministic line to `/output/entry.txt`. No randomness, no network, no clock — every run produces byte-identical output.

```sh
node main.ts            # writes /output/entry.txt
node main.ts /tmp/out   # local run into another directory
```
