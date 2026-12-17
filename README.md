# Pragyan 2026 · Sponsorship Board

The leader's offline-first control board for Pragyan 2026 sponsorship (IIT Jammu).
It is a map of the whole pipeline plus a sidebar of tools: tactics, prompts, sheets, to-do, rules and team.

- **Version 1:** Leader's Board. A Volunteers' Board comes later.
- Real data lives in Google Workspace. The board is the map and playbook, not the database.

## Open it

- **Online:** the site is locked. Everyone lands on the front door (`lock.html`): the start screen, Rumi's brief, then a password box that she keeps kicking. The right password opens the board for 7 days on that browser. See **The lock** below.
- **Locally:** double-click `lock.html` for the intro, or `index.html` for the board. From disk there is no lock (there is no server to check the password). No build step is needed.
- Once the board has loaded online, a service worker keeps a copy that works offline.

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

Sounds: Rumi has no voice; her lines are text only. Small effects are synthesised in `js/sound.js` (no audio files): button ticks, view swooshes, a pop when her speech bubble appears, a whoosh when she jumps and a pat when she lands, a soft tick when you hover a stage, a chime for a ticked task (a little fanfare when all are done), a paper sound for PDFs, and a bass drop when her shades go on in the intro. The **Sound** switch in the sidebar mutes them (remembered per browser).

Angry mood: poke Rumi 4 times quickly, or send her to 6 places within a few seconds, and she snaps. She arches her back, flattens her ears, puffs her tail, plays `sounds/car.mp3` and rants for a moment (`guide.angry`, `guide.angryMove`), then calms down (`guide.calm`). To swap the sound, replace `sounds/car.mp3` and bump `VERSION` in `sw.js`.

Progress touches: the next stage with open tasks pulses and shows a small "Next" tag; a day streak (days on which you ticked at least one task, kept on this device) sits under Progress; ticking the last task of an open stage shows a short "Stage complete" card with light confetti.

Happy mood: pet Rumi once, or tick a task, and she blushes pink, shows little hearts and happy eyes, and plays `sounds/happy.mp3` (at most once every 9 s). She wears a pink bow tie all the time.

After the start screen, Rumi leaps into a split across two boxes, puts on her shades, and introduces herself as Baddie Rumi (the only place that name is used) with rolling captions, one caption per line. Press **skip** to go straight to the password. Then she stands on the password box and keeps kicking it until you type the password. Wrong answers get a "nope"; three in a row and she loses it (car sound). These public lines live in `js/intro-content.js`, not `content.js`, because the front door may only load public files. Write `{name}` in any of her lines to use the leader's name.

Start screen photo: put it at `img/intro.jpg`.

## PDFs

Open **Downloads** in the sidebar. You can download the whole board, a single stage, a volunteer sheet per road, or the sponsor pitch brochure. Each one opens the print window, where you choose **Save as PDF**. Every file carries the `iamsonu7` watermark and a download time, except the pitch brochure. Put the real phone number and email in `pitch.phone` and `pitch.email` before you send the brochure.

## Deploy on Vercel

1. vercel.com → **Add New… → Project** → import `iamsonu7/Pragyaan`.
2. Framework preset: **Other**. Leave the build command empty. Output directory: `.` (the root).
3. Deploy. Every push to the production branch redeploys.

The site sends `noindex`, so search engines skip it.

## The lock

`middleware.js` runs on Vercel's servers before any file is sent. Without a valid login cookie, only the front door and the public files it needs are served (`lock.html`, `css/lock.css`, `js/intro-content.js`, `js/rumi.js`, `js/sound.js`, `js/lock.js`, the two sounds, the intro photo, `sw.js`). Every other file, including the board, its content, code and styles, is refused. Pages redirect to the lock; other files get `401`.

The password is checked on the server against an environment variable. It is never written in the code. In Vercel → Project → **Settings → Environment Variables**, add for Production (and Preview):

- `SITE_PASSWORD`: the password.
- `SITE_SECRET`: a long random string. It signs the login cookie. Change it to log everyone out.

Then redeploy. If `SITE_PASSWORD` is missing, everything stays locked.

- Log out: open `/api/logout`.
- Keep the GitHub repo **private**. A public repo shows all the source, whatever the site does.
- Old deployments keep their own URLs and were not locked. Delete them in Vercel, or turn on Deployment Protection for previews.

## Files

```
lock.html         the front door: start screen, brief, password (public)
css/lock.css      its style (public)
js/intro-content.js  its lines: start screen, brief, password gate (public)
js/lock.js        its script (public)
middleware.js     the lock: checks the password on Vercel, guards every other file
index.html        the board (after the password)
css/style.css     style (soft UI, white and blues) + PDF print styles
js/content.js     ALL content
js/art.js         icons and the PDF cover drawing
js/rumi.js        Rumi the kitten: drawing, poses, gait
js/sound.js       sound effects (synthesised, plus files in sounds/)
sounds/car.mp3    Rumi's angry sound (supplied by the owner)
sounds/happy.mp3  Rumi's happy sound (supplied by the owner)
js/app.js         map, Rumi's routes and jumps, zoom, panels, PDFs
img/intro.jpg     start-screen photo (add your own; hidden if missing)
sw.js             offline cache (only used when served over http/https)
vercel.json       headers
.vercelignore     files kept out of the deploy (docs, notes)
docs/BRIEF.md     the original build brief
```

---
Navy Knight project · [iamsonu7](https://github.com/iamsonu7)
