# Pragyan 2026 Sponsorship Board

The full brief, including every fact the board must hold, is in `docs/BRIEF.md`. Read it before you change content.

## Rules
- All content goes in `js/content.js` (including the mascot's lines in `guide` and the sponsor brochure in `pitch`). Layout and behaviour (including Rumi's routes and jumps) go in `js/app.js`. Icons and PDF drawings go in `js/art.js`. Rumi herself (the procedural SVG kitten, her poses and gait) is in `js/rumi.js`. Style goes in `css/style.css`.
- Use plain HTML, CSS and vanilla JS with no build step. The board must still work when `index.html` is opened from disk (so no ES modules and no fetch of local JSON).
- Don't invent facts. Keep `[VERIFY]` on unconfirmed guesses.
- v1 has no volunteer names. Keep role placeholders and `#…-link` placeholder links until the owner supplies the real ones.
- Style (v3, chosen by the owner): soft UI / neumorphism, mostly white with shades of blue. Royal blue = Big brands, ocean cyan = Startups & local, periwinkle = Vendors, steel blue = shared, pink only for to-do. Raised surfaces, pressed states sink in. Lively but smooth motion; respect `prefers-reduced-motion`.
- Start screen says "Pragyan command room"; swipe up or click to enter. Then Rumi does a split across two boxes, shades on, and gives a ~50-word brief as rolling captions (`guide.brief`), skippable, then the board opens. Optional photo at `img/intro.jpg` (hidden if missing).
- Mascot "Rumi" is a small blue kitten (about two cursors tall). She only walks, runs and jumps between box tops and the floor; she never flies. Click anywhere and she goes there; click a stage and she runs over, paws it and it opens. Her lines are short, casual and pre-written, with no AI.
- Rumi has no voice: no speech and no meows (the owner found both bad). Her lines are text only. Personality: a baddie. Casual and cheeky, with Indian memes and the odd swear (owner asked for it). She uses the leader's name (`{name}`) only now and then, never "master", and hints rather than states that the leader loves animals. She is "Baddie Rumi" only in the intro brief; Rumi everywhere else. UI sounds are synthesised with Web Audio in `js/sound.js`: ticks, swooshes, chimes, jump and landing sounds. Keep them minimal and quiet; the Sound switch mutes them. Owner-supplied audio lives in `sounds/` and is played with plain `<audio>` (works from disk): `sounds/car.mp3` is Rumi's angry mood (poke her 4 times in 2.5 s, or send her to 6 places in 4 s); `sounds/happy.mp3` is her happy mood (pet her once, or tick a task: real pink blush, hearts, happy eyes). She wears a pink bow tie at all times. Add any new file to `ASSETS` in `sw.js`.
- Every downloaded PDF carries the `iamsonu7` watermark and a "downloaded" stamp, EXCEPT the sponsor pitch brochure.
- Footer mark: `Navy Knight project · iamsonu7` → github.com/iamsonu7.
- If you change cached files or their list, bump `VERSION` in `sw.js`.
