# Retired layouts and themes (2026-12-10)

None of these files is loaded by the page. They hold what `index.html` used to carry before the page was cut down
to one layout: the left menu (the "Console" view, the Research Ledger's rail) in two colour schemes, Blue and Classic.

- `old-views-themes.css`: every CSS rule that only served a retired piece, grouped by the `<style>` block it came from:
  the Mission control, Flight cards, Heads-up and Classic layouts; the gear and its settings panel; the old bottom bar;
  the old phone layout (the heads-up bar); and the six retired themes (Terminal, Nebula, Phosphor, Glacier, Paper, Dawn).
- `old-views-js-and-markup.txt`: the script that switched the five views (flight cards, the drawer, the measured panes),
  the eight-theme picker, the old phone code, and the markup of the bottom bar and the gear's panel.

Also retired with the gear: the "Look" switch to the Down the Rabbit Hole skin (the page always shows the space skin
now; `window.__rabbitHole.skin.set(false)` still works for the self-checks) and the "Fit the demo" checkbox (always on).

Stored choices: `rabbit-hole-view` and `rabbit-hole-fit` are no longer read; a `rabbit-hole-theme` other than
`console` or `classic` is reset to `console`. The new key `pqc-layout = full` means a phone visitor chose the full website.
