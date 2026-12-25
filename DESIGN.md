---
name: Late Swing
description: A morning match on a city maidan, drawn in flat poster shapes, with a navy scoreboard.
colors:
  ink: "#16233b"
  ball: "#c4122f"
  ball-hover: "#a50d25"
  ball-seam: "#8c0a20"
  dust: "#dcb583"
  dust-light: "#ecd3ae"
  sky: "#a9d8e6"
  grass: "#8fa544"
  white: "#ffffff"
  board-well: "#0c1626"
  board-rule: "#3b4b68"
  board-dim: "#8b9ab5"
typography:
  display:
    fontFamily: "Staatliches, sans-serif"
    fontSize: "clamp(4rem, 9.2vw, 8.8rem)"
    fontWeight: 400
    lineHeight: 0.78
  headline:
    fontFamily: "Staatliches, sans-serif"
    fontSize: "2.3rem"
    fontWeight: 400
    lineHeight: 0.9
  lead:
    fontFamily: "Staatliches, sans-serif"
    fontSize: "2.35rem"
    fontWeight: 400
    lineHeight: 0.95
  action:
    fontFamily: "Staatliches, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: 1
  body:
    fontFamily: "Barlow, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.5
  emphasis:
    fontFamily: "Barlow, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1.35
rounded:
  none: "0px"
spacing:
  tile-gap: "0.35rem"
  control-gap: "0.5rem"
  stack: "1.1rem"
  board-pad: "1.1rem 1.2rem 1.2rem"
  gutter: "clamp(1.1rem, 3vw, 3rem)"
components:
  board:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "{spacing.board-pad}"
    width: "21rem"
  button-primary:
    backgroundColor: "{colors.ball}"
    textColor: "{colors.white}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    height: "3.2rem"
    width: "100%"
  button-primary-hover:
    backgroundColor: "{colors.ball-hover}"
  button-stop:
    textColor: "{colors.white}"
    typography: "{typography.action}"
    height: "3.2rem"
  button-text:
    textColor: "{colors.white}"
    typography: "{typography.emphasis}"
    height: "2.75rem"
  button-text-hover:
    backgroundColor: "{colors.board-well}"
  over-tile:
    backgroundColor: "{colors.board-well}"
    textColor: "{colors.board-dim}"
    height: "2.7rem"
  over-tile-now:
    textColor: "{colors.dust}"
  over-tile-middle:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
  over-tile-edge:
    backgroundColor: "{colors.dust}"
    textColor: "{colors.ink}"
  over-tile-bowled:
    backgroundColor: "{colors.ball}"
    textColor: "{colors.white}"
  over-tile-missed:
    backgroundColor: "{colors.board-rule}"
    textColor: "{colors.white}"
  segment:
    textColor: "{colors.ink}"
    typography: "{typography.emphasis}"
    padding: "0.6rem 1rem"
  segment-checked:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
---

# Design System: Late Swing

## Overview

**Creative North Star: "The Maidan Scoreboard"**

A morning match on a city ground, seen from behind the stumps. The world is painted in flat shapes: hazy sky, blocks of flats, gulmohar trees, a whitewashed wall, worn grass and a dust pitch. Long shadows from a low sun on the left stand people on the ground. The interface sits in front of it as a solid navy scoreboard with square tiles.

The page first shows a finished ball with the late part of its bend marked, then lets the reader face an over. Explanation follows on plain dust and white bands. The voice is plain, dry and on the batter's side.

**Key Characteristics:**
- One scene, one projection; diagrams and balls are drawn from the same ball model.
- Square, flat surfaces with hard edges.
- Condensed display capitals for titles and the board; a sturdy sans for everything read.
- Red is reserved first for the ball and for what came too late.

## Colors

Sunlit ground colours behind a dark navy board, with one hard red.

### Primary
- **Match Ball** (`ball`): the ball, the bend that came too late, and the main action button. Also the bowled tile, link hover and the range sliders.
- **Darkened Ball** (`ball-hover`): hover on the main button.
- **Seam Shadow** (`ball-seam`): the ball's outline on canvas.

### Secondary
- **Pitch Dust** (`dust`): the pitch, the controls band, the current and edged tiles.
- **Pale Dust** (`dust-light`): the "in time" region of the top-down plan.

### Tertiary
- **Haze Sky** (`sky`): sky, browser theme colour and the narrow-screen backdrop.
- **Worn Grass** (`grass`): page background. The canvas outfield grades from #a3b257 to #7f963b around it.

### Neutral
- **Ink** (`ink`): text, board, rules, focus rings, canvas outlines and dashed guide lines.
- **White** (`white`): explanation band, text on ink and red, creases, sight screen, players' whites.
- **Board Well / Board Rule / Board Dim** (`board-well`, `board-rule`, `board-dim`): the recessed tiles, their borders and dividers, and unplayed ball numbers.

Scenery uses its own local shades (building blues, foliage greens, gulmohar reds, willow, skin). They belong to the illustration and are not interface colours.

### Named Rules

**The Too-Late Rule.** In a diagram, a solid red area means bend that arrived too late to use. Balls after the cut-off are drawn hollow: white with a red ring.

**The Letter and Colour Rule.** A result is never colour alone: each tile carries `Hit`, `E`, `W` or a dot, plus a hidden spoken label.

## Typography

**Display Font:** Staatliches (with sans-serif)
**Body Font:** Barlow 500 and 700 (with sans-serif)

Both are self-hosted. Staatliches reads like painted scoreboard lettering; Barlow stays clear at small sizes, including on canvas.

### Hierarchy
- **Display** (400, fluid, 0.78): the title only. On narrow screens `clamp(3.6rem, 19vw, 6rem)`.
- **Headline** (400, 2.3rem, 0.9): section headings; "Try this" rises to 3.4rem. Headings use balanced wrapping.
- **Lead** (400, 2.35rem, 0.95): the one claim at the top of the board.
- **Action** (400, 1.75rem): the main button. Tile marks are 1.7rem (1.3rem for `Hit`).
- **Body** (500, 1.0625rem, 1.5): running text; plan description held to 62ch. The "Try this" text and table cells are 1.1875rem (cells 1rem on narrow screens).
- **Emphasis** (700): live commentary, scores, toggles, table row heads. Canvas labels are 700 at 14 or 18px; plan labels 13 or 16px.

Score tables use tabular figures.

## Layout

The first screen is the field, full width, `100svh` held between 560px and 1100px. The title sits top left and the board (at most 21rem) bottom left, both on the gutter; the pitch is projected right of centre to leave them room.

Below it, the controls band is two columns (up to 21rem, then the plan). The explanation band is three equal columns, with "Try this" spanning all of them as text beside its table.

One breakpoint, 900px. At or below it everything stacks: title, field (`min(96vw, 48svh)`), board, then single columns. The canvas recentres the pitch and shortens its labels; it also shortens one label below 1300px, and the plan compacts below 560px of its own width.

Targets are at least 2.7rem tall for controls; the range inputs are 2.2rem.

## Elevation & Depth

No drop shadows. Depth comes from the projection, painted ground shadows and tonal steps inside the board (tiles sit darker than the board). The only `box-shadow` is `inset 0 0 0 2px #fff`, used as the Stop button's outline.

## Shapes

Every interface box is square-cornered. Borders are solid and heavy: 2px on tiles, toggles and table rows, 3px above the footer. Roundness belongs to things in the world: balls, limbs with round caps, the bat and gloves. Dashed lines mark paths the ball did not take.

## Components

### Buttons
Solid scoreboard slabs.
- **Primary:** full board width, red, display face. Hover darkens.
- **Stop:** the same slab, transparent with a 2px white inset outline, shown during an over.
- **Text button:** underlined bold white, offset 0.25em; hover fills with the board well.
- **Focus:** 4px ink outline at 3px offset; white on the board; inset on the field canvas.

### Over Tiles (signature)
Six square tiles in one row, numbered until played. The current ball takes a dust border and number. Results fill the tile: white (hit), dust (edge), red (bowled), slate (missed).

### Scoreboard Panel
Ink block holding the claim, a 2px rule, live commentary, the tiles, scores and actions. Commentary reserves height so the board does not jump.

### Inputs
- **Range:** native, accented red, label left and bold value right.
- **Segmented toggle:** bordered ink boxes; the chosen one fills ink. Focus ring on the box.
- **Checkbox:** native at 1.7rem, accented ink.
- **Disabled:** 50% opacity while an over is running.

### Table and Links
Borderless sides, 2px ink row rules. Links inherit text colour, underlined at 0.2em offset, turning red on hover.

### Canvas Callouts (signature)
Flat rectangular tags in bold Barlow with a 2px leader line: white with ink text, or solid red with white text for the too-late distance. Drawn last and kept inside the canvas.

### Motion
Motion is the game itself: the run-up and the ball, timed by the wall clock. There are no interface transitions. Under reduced motion the bowler's run-up animation is held still; the ball still moves.

## Do's and Don'ts

### Do:
- **Do** keep interface corners square (0px).
- **Do** keep solid red areas in diagrams for bend that came too late.
- **Do** pair every result colour with a mark and a spoken label.
- **Do** run at real time by default and state what the model leaves out.
- **Do** use white focus rings on ink surfaces.

### Don't:
- **Don't** add drop shadows or rounded cards to the interface.
- **Don't** set running text in Staatliches or fake a bold on it; it ships at 400 only.
- **Don't** add a second filled action beside the red button.
- **Don't** convey the cut-off by colour alone; keep the hollow ball and the labels.
