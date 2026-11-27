# One Word for Your Wi-Fi

[![make.fun](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![rank](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/Naivexyz/wifi-one-word/rank.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![reward](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/Naivexyz/wifi-one-word/reward.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)

A single word describing my Wi-Fi, built for the [make.fun](https://make.fun) bounty **One Word for Your Wi-Fi**.

`main.ts` writes one original word to `/output/entry.txt` and prints the same word to stdout. Deterministic, zero network requests, no clock.

Run locally:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wifi-word-out node main.ts
cat /tmp/wifi-word-out/entry.txt
```
