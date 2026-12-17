# Pragyan 2026 Sponsorship Board

The full brief, including every fact the board must hold, is in `docs/BRIEF.md`. Read it before you change content.

## Rules
- All content goes in `js/content.js` (including the mascot's lines in `guide` and the sponsor brochure in `pitch`). Layout and behaviour go in `js/app.js`. Drawings, icons and the mascot SVG go in `js/art.js`. Style goes in `css/style.css`.
- Use plain HTML, CSS and vanilla JS with no build step. The board must still work when `index.html` is opened from disk (so no ES modules and no fetch of local JSON).
- Don't invent facts. Keep `[VERIFY]` on unconfirmed guesses.
- v1 has no volunteer names. Keep role placeholders and `#…-link` placeholder links until the owner supplies the real ones.
- Style (v2, chosen by the owner): a clean, light product dashboard. Indigo = Big brands, emerald = Startups & local, amber = Vendors, slate = shared. Lively but tidy motion; respect `prefers-reduced-motion`.
- Mascot "Munim" walks the map, briefs stages, and runs over to open a clicked stage. His lines are pre-written, with no AI.
- Every downloaded PDF carries the `iamsonu7` watermark and a "downloaded" stamp, EXCEPT the sponsor pitch brochure.
- Footer mark: `Navy Knight project · iamsonu7` → github.com/iamsonu7.
- If you change cached files or their list, bump `VERSION` in `sw.js`.
