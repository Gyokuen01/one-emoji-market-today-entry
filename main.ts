// One Emoji for the Market Today — make.fun entry (program/v1).
//
// Market on 6 Dec 2026: a bloodbath. Bitcoin flash-crashed to ~$41,000 on
// 4 Dec (lowest since Jan 2024, -29% from the 30 Nov close of ~$59,600),
// the Crypto Fear & Greed Index printed 2-9 (record extreme fear), and
// roughly $3.5-3.9B of leveraged positions were liquidated, mostly longs.
// ETH fell to ~$1,242, its lowest since early 2023. The market bled.
//
// The pick: a single drop of blood. It is the trader's word for today —
// "bloodbath" — in one glyph. Dark, funny, sharp, legible at a glance,
// and it could only be the pick for this market, on this day.
//
// Deterministic: no input, no network, no randomness. Every run writes
// exactly the same four bytes to /output/entry.txt (no trailing newline,
// so the entry is byte-for-byte one emoji and nothing else).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "\u{1FA78}"; // 🩸 DROP OF BLOOD

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EMOJI, "utf8");
