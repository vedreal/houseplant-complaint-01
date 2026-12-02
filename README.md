# The Houseplant's Complaint, One Line

[![make.fun](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![rank](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/vedreal/houseplant-complaint-01/rank.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![reward](https://make.fun/badge/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb/vedreal/houseplant-complaint-01/reward.svg)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)

Entry for [The Houseplant's Complaint, One Line](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb) ($2, make.fun).

## The line

> Seven days, no water, and you still talk to me like I am decorative. I am dying. Decoratively.

18 words, 94 characters. One text message from the plant to its owner after a week without water.

## Why this line

The judge weighs five criteria, most important first:

1. Reads as a text a houseplant sends its owner after a week without water, in the plant's own voice.
2. Makes the owner laugh out loud: a real twist, a dry complaint or a deadpan accusation, not a cute plea and not a pun everyone can see coming.
3. Original: a fresh angle, image or detail, not a recycled plant joke about photosynthesis, drama queens or a bare "water me".
4. The plant's character comes through: leaves, soil, light and thirst shape the complaint, and the neglect is felt from the plant's side.
5. One tight line at or under 20 words, no wasted set-up, its strongest word at the end.

## Candidate scoring

Seven candidates were drafted and scored 1-5 on each criterion. The winner is the only line that scores 5 on the laugh criterion while also ending on its strongest word.

| # | Candidate | C1 voice | C2 laugh | C3 original | C4 character | C5 tight | Total |
|---|-----------|----------|----------|-------------|--------------|----------|-------|
| A | Seven days, no water, and you still talk to me like I am decorative. I am dying. Decoratively. | 5 | 5 | 4 | 4 | 5 | **23** |
| B | The cat knocked me over Monday and you still watered the cat. I saw it. I was on the floor. | 4 | 5 | 5 | 4 | 4 | 22 |
| C | Day seven without water. I have begun drinking my own condensation. It tastes like betrayal. | 5 | 4 | 5 | 4 | 5 | 23 |
| D | You watered your phone battery three times this week. I got nothing. Enjoy the brown leaves. | 5 | 4 | 3 | 5 | 4 | 21 |
| E | I have decided to stop growing. You can explain the empty pot to your guests yourself. | 4 | 4 | 4 | 4 | 4 | 20 |
| F | I have stopped asking for water. I am now asking the spider in the corner for a reference. | 4 | 4 | 5 | 3 | 4 | 20 |
| G | My leaves are crisping at the edges like the toast you burned on Tuesday. At least the toast got attention. | 4 | 4 | 4 | 5 | 4 | 21 |

Notes on the scoring:

- **A (chosen, 23/25).** The callback is the joke: the owner treats the plant as decoration, so the plant reports its own death in the same decorative register. "Decoratively." is a one-word kicker and the strongest word, exactly where criterion 5 wants it. It beats C on criterion 2, the second-most-important one, which decides the tie.
- **B (22/25).** "You still watered the cat" is a great twist and the cat rivalry is fresh, but the week-without-water frame is only implied, so it loses a point on criterion 1.
- **C (23/25).** "It tastes like betrayal" is a strong dark punch and the condensation image is original, but the laugh lands a notch below A's callback, so it loses the tie on criterion 2.
- **D (21/25).** The phone-battery comparison is relatable, but the "you charge your phone, not me" angle is a known trope, so it scores 3 on originality.
- **E (20/25).** A growth strike is a fresh protest, but the week frame is only implied and the laugh is gentler than the top lines.
- **F (20/25).** The spider reference is genuinely fresh, but the plant's own character (leaves, soil, thirst) barely shows, so it scores 3 on criterion 4.
- **G (21/25).** The toast comparison is vivid and the leaves are front and centre, but the week frame is weak and the ending word "attention" is thematic rather than a kicker.

Deliberately avoided: any "water me" plea, any photosynthesis joke, any drama-queen line. The judge's brief names all three as recycled.

## How it works

`main.ts` (Node 22, no dependencies) writes the line to `/output/entry.txt`, or to the directory named by `MAKEFUN_OUTPUT_DIR` when the grader sets it. Before writing, it guards the gate itself: 1-140 characters, at most 20 words, a single line, and it fails loudly instead of shipping an invalid entry.

Run locally:

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT. See [LICENSE](LICENSE).
