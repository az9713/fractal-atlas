# Helper scripts

These are the scripts used while building and checking the atlas: test runners, picture sheets for looking at walks and tours, and one-off fixes. They are not needed to run the website.

## Setup

- Node with Playwright, and Google Chrome.
- `PW` = the path to the Playwright package, for example `export PW=$(npm root -g)/playwright`.
- `S` = a folder for logs and pictures (default: `$TMPDIR/atlas`). Nothing is written into the repo, except by the scripts that rebuild walks or posters.

## Main runners (run from anywhere)

| Script | What it does |
|---|---|
| `film/all.sh` | Plans every walk again (`source/make-walks.cjs`), then runs the whole suite: paths, trails, measure, walk, Guided Tours, all worlds. |
| `film/rest.sh` | The same suite without planning the walks again. |
| `film/live.cjs` | Checks "Walk for me" on the live website (steps, coral, artery, Menger sponge, and coral at phone size). |
| `film/grid.cjs` | Puts the pictures from the paths test on contact sheets (`$S/film/g*.jpg`). |
| `film/look.cjs <out> [--new] [ids]` | Eight pictures along each walk, eight worlds on one sheet. |
| `film/sheet.cjs` | General contact sheet maker for a folder of pictures. |
| `film/feet.cjs [ids] [tries]` | Presses New and Walk for me, and lists where the feet are not on the shape (strides over gaps are marked). |
| `visitor/qa_visitor.cjs` | Clicks through the built pages the way a visitor would (after `node source/build.mjs`). |

Run the speed-sensitive tests on their own, with nothing else busy on the computer.

## The others

`film/` holds the scripts used to study and tune the walks (views, slopes, thickness, sound, starting places). `misc/` holds checks of the home page, sharing pictures, citations and plates. The `p*.py`, `fix*.py` and `edit*.py` files are one-off edits that have already been applied to the source; they are kept as a record and would not apply again.
