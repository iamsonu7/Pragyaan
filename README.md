# Pragyan 2026 · Sponsorship Board

The leader's offline-first control board for Pragyan 2026 sponsorship (IIT Jammu).
It is a map of the whole pipeline plus a sidebar of tools: tactics, prompts, sheets, to-do, rules and team.

- **Version 1:** Leader's Board. A Volunteers' Board comes later.
- Real data lives in Google Workspace. The board is the map and playbook, not the database.

## Open it

- **Locally:** double-click `index.html`. No server or build step is needed.
- **Online:** deploy the repo on Vercel (below). Once it has loaded online, a service worker keeps a copy that works offline.

## Edit content

Everything you read on the board is in **`js/content.js`**. Change text, names and links there only.

| You want to… | Edit in `content.js` |
|---|---|
| Change a stage's text | `nodes.<id>.sections` (`s1`, `s2`, `A-pro`, `A-out`, `B-pro`, `B-out`, `C-pro`, `C-out`, `s5`, `s6`, `s7`, `warm`, `side`) |
| Change outreach rules shared by all 3 roads | `outreachCommon` |
| Add, remove or reorder a sidebar tool | `panels` (order = sidebar order) |
| Add a real Google Sheet, Form or WhatsApp link | replace `#sheet-link`, `#form-…`, `#whatsapp-link` with the real URL |
| Add volunteer names | `panels` → `team` |
| Change what Rumi says | `guide` (her name is `guide.name`) |
| Change the countdown date | `meta.festDate` and `meta.festDateNote` |

Inline formatting: `**bold**`, `[label](url)`, `` `code` ``, `[VERIFY]` and `TO-DO` (both show as tags).
A link that starts with `#` shows as a placeholder.

The positions of the boxes on the map are in `js/app.js` (`LAYOUT`). Colours are at the top of `css/style.css`.

## Rumi

Rumi is the little blue kitten who guides you. She enters on the start screen, then walks and jumps across the tops of the stage boxes. She never flies: if you move a box in `LAYOUT`, her jump routes are worked out again on load, and a jump whose arc would hit a box is never used. Click anywhere on the map and she goes there. Click a stage and she runs over, paws it, and it opens. Turn her off with the switch at the bottom of the sidebar.

Voice and sounds: Rumi reads her lines aloud using the browser's built-in speech voice (it picks the most natural English voice on the device and raises the pitch a little). Buttons make a faint tick and views a soft swoosh; these are synthesised in `js/sound.js`, so there are no audio files. Use the **Sound** switch in the sidebar to mute it all (remembered per browser). Browsers only allow sound after your first click, so her first line on the start screen is silent; she speaks from the click on. The voice depends on the device: Edge on Windows has the most natural ones.

Start screen photo: put it at `img/intro.jpg`.

## PDFs

Open **Downloads** in the sidebar. You can download the whole board, a single stage, a volunteer sheet per road, or the sponsor pitch brochure. Each one opens the print window, where you choose **Save as PDF**. Every file carries the `iamsonu7` watermark and a download time, except the pitch brochure. Put the real phone number and email in `pitch.phone` and `pitch.email` before you send the brochure.

## Deploy on Vercel

1. vercel.com → **Add New… → Project** → import `iamsonu7/Pragyaan`.
2. Framework preset: **Other**. Leave the build command empty. Output directory: `.` (the root).
3. Deploy. Every push to the production branch redeploys.

The site sends `noindex`, so search engines skip it. Anyone with the URL can still open it.

## Files

```
index.html        shell
css/style.css     style (soft UI, white and blues) + PDF print styles
js/content.js     ALL content
js/art.js         icons and the PDF cover drawing
js/rumi.js        Rumi the kitten: drawing, poses, gait
js/sound.js       Rumi's spoken voice and the soft button sounds (no audio files)
js/app.js         start screen, map, Rumi's routes and jumps, zoom, panels, PDFs
img/intro.jpg     start-screen photo (add your own; hidden if missing)
sw.js             offline cache (only used when served over http/https)
vercel.json       headers
docs/BRIEF.md     the original build brief
```

---
Navy Knight project · [iamsonu7](https://github.com/iamsonu7)
