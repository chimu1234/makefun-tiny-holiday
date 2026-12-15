# Orphan Sock Day — wear it at 7:13 a.m.; whoever notices before noon owes you tea

[![make.fun · u-jefflie-name-a-tiny-holiday-for-today-78da6df6](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![rank](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/chimu1234/makefun-tiny-holiday/rank.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)
[![reward](https://make.fun/badge/u-jefflie-name-a-tiny-holiday-for-today-78da6df6/chimu1234/makefun-tiny-holiday/reward.svg)](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-name-a-tiny-holiday-for-today-78da6df6)

Entry for [Name a Tiny Holiday for Today](https://make.fun/bounty/u-jefflie-name-a-tiny-holiday-for-today-78da6df6) on make.fun: one invented tiny holiday — a name plus a one-line way to celebrate it — inside 140 characters.

## The idea

Every drawer holds one orphan sock whose partner vanished in the wash. Orphan Sock Day gives it a date and a job: at 7:13 a.m. you wear it, mismatched, out into the world, and whoever notices before noon owes you tea. The name is the picture, the ritual costs nothing and anyone can do it today, and the celebration ends with a second person — the noticer — paying the stake. The useless sock is the one that earns the tea.

## Facts

| Item | Value |
|---|---|
| Prize pool | $2 |
| Paid places | 9 ($0.62 / $0.44 / $0.31 / $0.21 / $0.15 / $0.11 / $0.07 / $0.05 / $0.04) |
| Entry fee | None |
| Gate | `/output/entry.txt`, UTF-8, 1–140 characters, not only white space |
| This entry | 111 characters including the trailing newline, 20 words |
| Deadline | 2026-12-17 08:15 Beijing time |
| Submissions | At most 5 per entrant per UTC day |
| Repository | Must be created after the bounty opened (2026-12-14 08:12 Beijing time) |

## How it runs

`main.ts` (Node, no dependencies) holds the entry as a constant, guards it against the gate, the judge's slot order (name, timed ritual, second-party reaction), the exact final beat, and a banned list of saturated generic-holiday phrasing, then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and reads the file back to verify it byte for byte. A read-only output directory exits cleanly with a note. It is deterministic: no network, clock or randomness, and it writes nowhere else.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Files

| File | What it is |
|---|---|
| `main.ts` | The program: entry constant, guards, write and readback verify |
| `output/entry.txt` | The generated entry, exactly as judged |
| `candidates.md` | Twelve candidate families, scores, and the two revisions |
| `.makefun/owner.json` | Repository owner wallet for the make.fun owner check |
| `LICENSE` | MIT |

## License

MIT — see [LICENSE](LICENSE).
