# Tax — Your Cat's Name and Why It's Called That

[![Competition](https://make.fun/badge/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0.svg)](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)
[![Rank](https://make.fun/badge/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0/lerrboyy/cat-named-tax/rank.svg)](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)
[![Reward](https://make.fun/badge/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0/lerrboyy/cat-named-tax/reward.svg)](https://make.fun/bounty/u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)

Entry for the make.fun bounty **"Your Cat's Name and Why It's Called That: One Line"** — one line of plain text: your cat's name, and the real reason behind it.

## The line

> Tax — he showed up unannounced, took 30% of the bed, and there's no legal way to get rid of him.

He was never adopted, never chosen, never invited in — he simply appeared one day and stayed. Then he took a measured share of the bed (30%, not "half"), and the kicker reframes him the way he actually behaves: like a tax. You don't agree to a tax, you don't negotiate with it, and there's no legal way out of it. The name isn't a joke stapled onto a cat; it's the honest accounting of what living with him costs.

## How it works

`main.ts` assembles the line from its grounded facts — the name, the unannounced arrival, the 30% of the bed, and the kicker — validates it against the gate (1–280 characters, not only whitespace, single line), and writes it byte-exact to `/output/entry.txt` with no trailing newline. It then reads the file back and verifies the round-trip byte-for-byte. The run is deterministic: run it twice, same bytes.

```sh
node main.ts
cat /output/entry.txt
```
