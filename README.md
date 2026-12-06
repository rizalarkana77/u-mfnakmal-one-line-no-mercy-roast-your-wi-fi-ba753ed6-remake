# One Line, No Mercy: Roast Your Wi-Fi — Remake

[[![make.fun](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[[![Rank](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/rizalarkana77/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6-remake/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)
[[![Reward](https://make.fun/badge/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6/rizalarkana77/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6-remake/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

Remake entry for the [One Line, No Mercy: Roast Your Wi-Fi](https://make.fun/bounty/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6) competition on make.fun. A fresh line, built after the original entry placed outside the paid places in blind round 2.

## The line

> My Wi-Fi streams flawlessly for the neighbor stealing it through the wall, then buffers my rent payment like I am the intruder in my own flat.

142 characters, ASCII, one line. The roast is an inversion, not "slow Wi-Fi":
the network is flawless — for the neighbor stealing it through the wall —
and only buffers when the person who pays for it tries to pay the rent.
The turn lands on "the intruder in my own flat": the owner is treated as
the trespasser by his own router, which is the part worth repeating.

Why this line: it stacks a precise, recognisable betrayal (the thief gets
the stream, the payer gets the spinner) into one breath, with the punch
held to the final clause so the rhythm carries it.

This remake is deliberately different from the original entry, which
roasted lying signal bars and a dropout timed to a boss unmuting the
speaker. No bars, no boss, no ex here — a different betrayal entirely.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 142 bytes
```

## How it works

`main.ts` (Node 22, stdlib only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then validates the competition gate
(UTF-8 text, 1–180 characters, single line, not only whitespace)
and reads the file back to verify it byte-for-byte. Output is
deterministic: identical bytes on every run.

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
