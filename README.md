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

Inline formatting: `**bold**`, `[label](url)`, `` `code` ``, `[VERIFY]` and `TO-DO` (both show as tags).
A link that starts with `#` shows as a placeholder.

The positions of the boxes on the map are in `js/app.js` (`LAYOUT`). Colours are at the top of `css/style.css`.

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
css/style.css     style (black, thin muted neon, text first)
js/content.js     ALL content
js/art.js         drawn skyline, icons, the mascot
js/app.js         map layout, zoom, panels, mascot, PDFs
sw.js             offline cache (only used when served over http/https)
vercel.json       headers
docs/BRIEF.md     the original build brief
```

---
Navy Knight project · [iamsonu7](https://github.com/iamsonu7)
