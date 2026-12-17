# Pragyan 2026 Sponsorship Board

The full brief, including every fact the board must hold, is in `docs/BRIEF.md`. Read it before you change content.

## Rules
- All content goes in `js/content.js`. Layout and behaviour go in `js/app.js`. Style goes in `css/style.css`.
- Use plain HTML, CSS and vanilla JS with no build step. The board must still work when `index.html` is opened from disk (so no ES modules and no fetch of local JSON).
- Don't invent facts. Keep `[VERIFY]` on unconfirmed guesses.
- v1 has no volunteer names. Keep role placeholders and `#…-link` placeholder links until the owner supplies the real ones.
- Style: black background, text first, very thin muted neon borders (one colour per sponsor road, neutral for shared stages). No glow, particles or floating effects. Respect `prefers-reduced-motion`.
- Footer mark: `Navy Knight project · iamsonu7` → github.com/iamsonu7.
- If you change cached files or their list, bump `VERSION` in `sw.js`.
