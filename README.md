# Modular Clock Walk

Take equal jumps on a numbered clock, mark reachable positions, and compare the cycle length with the greatest common divisor.

[Open the browser app](https://surfingcoder.com/apps/modular-clock-walk/)

![Browser capture of the working app](docs/demo.webp)

Choose 2–24 positions, a valid starting position, and a signed jump. The clockwise direction represents positive motion. Use the buttons to trace the walk or finish the cycle. The numbered positions begin at zero, at the top.

## Run locally

Select **Show all cycles** to compare the active walk with the other residue classes. The cycle guides partition the clock and stay visible as you step forward or back.

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
