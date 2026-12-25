# Late Swing

**[Face an over](https://tringytrongy.github.io/late-swing/)**

![A red ball is bowled at a bat, and the part of its bend that comes too late to use is shaded red](media/late-swing.gif)

A swinging cricket ball seems to go straight and then jump. It doesn't. The air pushes it sideways about as hard at the start as at the end, and a steady push moves things by the square of the time. So most of the bend is at the end. (Once it pitches, it keeps the direction it has.)

At 130 km/h the ball takes 0.47 seconds from hand to bat, and about 0.2 of that is too late to change a shot. In this model 66% of the swing comes in those last 0.2 seconds.

You face six balls in real time with a straight bat. After each one you see where you had your last useful look, where the ball went, where it would have gone with no swing, and in red the bend that came too late. Then you can hide the ball for the last 0.2 seconds and find out if you do any worse.

Mouse, finger or arrow keys. There is a half speed setting too.

## The sums

| Speed | Hand to bat | Swing in the last 0.2 s |
|---|---|---|
| 90 km/h | 0.68 s | 49% |
| 110 km/h | 0.56 s | 58% |
| 130 km/h | 0.47 s | 66% |
| 150 km/h | 0.41 s | 73% |

These are for a ball that pitches 2.5 m in front of the bat. How far it swings makes no difference to the percentages. They compare the ball with the line it left the hand on. Someone who follows its last direction does better: at 130 km/h and 40 cm of swing they are about 6 cm out, which is an edge and not a miss.

## What it leaves out

- The push is perfectly steady and the ball does not slow down. Real swing depends on speed, seam angle, the shine and the ball's age, and some balls really do change on the way.
- No seam movement, no wobble, no reverse, no spin.
- The bat only moves left and right. There is no timing and no footwork.
- A real batter reads the wrist and has faced thousands of balls. You have a mouse.
- The 0.2 seconds is a round number from one study. Your screen and mouse add their own delay.
- The bat hits if it is within half a bat and half a ball's width. Nobody is caught.
- I checked the numbers with tests. I have not checked the feel with anyone who bats.

## Run it

```
node serve.js
npm test
```

No build step and no dependencies. `src/swing.js` is the ball, `src/field.js` draws, `src/app.js` is the over. Ten tests.

## Read

- [Swing bowling](https://en.wikipedia.org/wiki/Swing_bowling), Wikipedia
- P. McLeod (1987), [Visual reaction time and high-speed ball games](https://ora.ox.ac.uk/objects/uuid:674330c1-9a55-42d7-b6c7-1b074aa72691), Perception 16, 49 to 59. I have only read about its main finding in a summary, not the paper.

Fonts: Staatliches and Barlow, both SIL Open Font License. Code: MIT. Built with Claude Code.
