# Void Blue

A dark theme and small toolset built for low-vision coding — not just a color
scheme, but decisions aimed at reducing how much your eyes have to work.

## Design decisions and why

- **Pure black background, near-white text.** Maximum contrast, no
  "almost-black" ambiguity to squint through.
- **One accent family (icy blue/cyan) instead of a rainbow.** Distinctions
  between code elements (keywords vs. functions vs. types) come from
  **weight** (bold vs. regular) as much as color — so you're not relying on
  telling apart two similar blues.
- **No decorative low-opacity clutter.** Indent guides, whitespace dots, and
  rulers are switched off — they add visual noise with no functional payoff.
- **Solid blocks, not translucent overlays**, for selection and highlights —
  translucency over near-black is one of the hardest things to perceive.
- **Focus Mode** (`Ctrl+Alt+F` / `Cmd+Alt+F`) — dims every line except the
  block you're currently in, so you always know where on the screen to look
  without scanning.
- **Solid diagnostic bars instead of squiggly underlines** — a colored bar
  across the full line for errors/warnings, easier to catch than a thin wavy
  line under a few characters.
- **Scope indent bar** (always on) — a bright bar drawn at the exact
  indentation column of your current block, across every line in that block.
  Stronger and more specific than a plain indent guide, especially useful in
  nested Python `if`/`for`/`def` blocks.
- **Big status-bar problem counter** — replaces tiny problem icons with
  readable text like "❌ 2 errors ⚠ 1 warning". Click it (or `Ctrl+Alt+E` /
  `Cmd+Alt+E`) to jump straight to the next problem.
- **Debug-time variable zoom** — when a breakpoint is hit, local variables
  open automatically in a large-text side panel instead of a small hover
  tooltip.
- **Python indentation-error highlight** — flags any line that mixes tabs
  and spaces, or whose indent isn't a clean multiple of your configured
  indent size, with a dashed white bar and inline label — before you even
  run the file.

## Running it

1. Open this folder in VS Code.
2. Press `F5` — this launches an Extension Development Host window with the
   theme applied automatically (via the bundled `.vscode/settings.json`).
3. Try `Ctrl+Alt+F` while your cursor is inside a function to see Focus Mode.
4. Type something with a syntax error to see the solid diagnostic bar.

## Bundled settings

`.vscode/settings.json` also sets font size to 18, line height to 30, letter
spacing, a thicker solid (non-blinking) cursor, and turns off the minimap and
breadcrumbs. Adjust `voidBlue.dimOpacity` in settings if Focus Mode should
fade more or less aggressively (default `0.2`).

## Publishing for real use

To install this as your actual daily theme (not just F5 preview):
```
npm install -g @vscode/vsce
vsce package
```
This produces a `.vsix` file — install it via
**Extensions → ... → Install from VSIX**.