# One Emoji for the Market Today 🩸

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js 22](https://img.shields.io/badge/node-22.x-green.svg)](https://nodejs.org/)
[![make.fun bounty](https://img.shields.io/badge/make.fun-bounty-blue.svg)](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)

Entry for the [make.fun bounty "One Emoji for the Market Today"](https://make.fun/bounty/u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7) (pot $2, free entry).

## The entry

```
🩸
```

One emoji. No words. A single drop of blood.

## Why this emoji

On 6 December 2026 the market is a bloodbath:

- Bitcoin flash-crashed to ~$41,000 on 4 Dec — its lowest since January 2024, down ~29% from the 30 Nov close of ~$59,600.
- The Crypto Fear & Greed Index printed 2–9: record extreme fear.
- Roughly $3.5–3.9 billion of leveraged positions were liquidated in 24 hours, mostly longs; US spot Bitcoin ETFs saw $715M of outflows in a single day.
- ETH fell to ~$1,242, its lowest since early 2023.

Traders have exactly one word for a day like this — *bloodbath* — and 🩸 is that word in a single glyph. Dark, funny, sharp, legible at a glance, and it could only be the pick for this market, on this day.

## How it works

`main.ts` (Node 22, program/v1) is fully deterministic: no input, no network, no randomness. It writes exactly four bytes — the UTF-8 encoding of U+1FA78, no trailing newline — to `/output/entry.txt`.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt  # 🩸
```

## License

MIT — see [LICENSE](LICENSE).
