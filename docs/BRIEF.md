# Pragyan 2026 Sponsorship Board: Build Brief for Claude Code

> Paste this whole file into Claude Code, or save it as `CLAUDE.md` in a new project folder.
> Part A is the build prompt. Part B is every piece of content the board must hold.
> Everything below came from planning sessions with Sonu (IIT Jammu, sponsorship head for Pragyan 2026). Do not invent facts. Lines marked **[VERIFY]** are guesses that still need checking.

---

# PART A: BUILD PROMPT

## What to build

A personal **offline-first control board** for planning and running Pragyan 2026 sponsorship. It is a static website deployed on Vercel from a GitHub repo, and it also works when opened locally.

- **Version 1 is the Leader's Board**, for Sonu only. A Volunteers' Board comes later as a second version.
- No volunteer names yet. Use role placeholders (e.g. `[Vendor lead]`) and placeholder links (`#sheet-link`, `#whatsapp-link`). Sonu will later ask you to add real names, WhatsApp links and Google Sheet links or embeds.
- Real data lives in Google Workspace (Sheets, Forms, Drive). The board is the map and playbook, not the database.

## Tech

- Plain HTML, CSS and vanilla JS. No heavy framework is needed. (Astro is fine if you prefer, since Sonu already uses it for `iamsonu7/navy-knight`.)
- Keep **all content in one data file** (`content.js` or `content.json`), separate from layout, so text, names and links are easy to edit later.
- Set up a GitHub repo, then deploy on Vercel.
- Make it responsive. Desktop comes first, and it must stay usable on a phone.

## Layout (Canva-style)

```
┌──────────────┬────────────────────────────────────────────┐
│  LEFT        │                                            │
│  SIDEBAR     │        MAP CANVAS (right, main area)       │
│  (tools)     │        the whole pipeline as a city map    │
│              │                                            │
│  Tactics     │                                            │
│  Prompts     │                                            │
│  Data sheet  │                                            │
│  Contacts    │                                            │
│  To-do       │                                            │
│  Vocabulary  │                                            │
│  Rules       │                                            │
│  Team        │                                            │
│  Parking lot │                                            │
├──────────────┴────────────────────────────────────────────┤
│  footer: small ownership mark                             │
└───────────────────────────────────────────────────────────┘
```

### Map (main page)
- The map is a **progression, like a city map leading to someone's home**, not a cycle. The last stage may connect back to the start with a thin return road.
- Stages are **rounded-rectangle boxes with text inside**, joined by roads (SVG paths).
- **After the Design stage, the road splits into 3 roads**, one per sponsor category (Big brands, Startups and local brands, Vendors). They **rejoin at Negotiation and closing**.
- The main page should show the whole web at once, so the depth of planning is obvious at a glance.
- **Clicking a box zooms into it and fills the screen** with that stage's details. Use a smooth zoom or scale transition from the box's position. Esc or a back button zooms out.

### Sidebar
Buttons open full panels or overlays: **Tactics, Prompts, Data sheet link, Contacts list, To-do, Vocabulary, Rules (vendor and corporate), Team and owners, Parking lot.** More can be added and any can be removed later.

### Visual style
- Black background. **The text is the most visible part.**
- **Very thin neon borders** on boxes and roads. Keep the colours muted and use the neon sparingly. Nothing loud or highlighting. Choose a small palette, e.g. one neon per sponsor road and neutral for the shared stages.
- Very clean and minimal, with short lines and no clutter. Getting the content right matters more than grammar.
- Footer: a subtle ownership mark, e.g. `Navy Knight project · iamsonu7` linking to `github.com/iamsonu7`.

### Animation
- Sleek, smooth and intentional, like a well-made product.
- **No** glow, particles, flying or floating objects, or typical AI-made flashy effects.
- Use subtle easing on zoom, panel slide, hover (e.g. border brightens slightly) and road draw-in on first load.
- Respect `prefers-reduced-motion`.

### Content inside each stage
- Use collapsible sub-sections (expand on click).
- Show the parts that are still to be done clearly, e.g. a small "TO-DO" tag.

---

# PART B: CONTENT

## 0. Context

- **Event:** Pragyan 2026, the annual techno-cultural fest of IIT Jammu, held in the **first week of February 2027**. Planning started in Dec 2026, leaving about 1 month.
- **Organiser:** I2EDC, the funding body under IIT Jammu, also organises Pragyan. Team costs (printing, travel, samples) are covered by I2EDC budgets.
- **Sonu's role:** sponsorship head (again), plus design and creative director. He owns about a third or more of the fest, and the two roles feed each other.
- **Audience numbers (from Sonu):** about 1,600+ students on campus. Last year's fest footfall was about 5,000, mostly students. Students stay up late (to about 2 a.m.), and Maggi and energy drinks are the top night purchases.
- **The core change this year:** optimise for **output (deals and money closed), not outreach volume.** Past years counted emails sent. This year counts rupees closed.

### What happened in past years
- **Last Pragyan:** mainly 2–3 companies. Dabur came via a staff member at C3I (not a professor) and gave in-kind goods (glucose, juice, coconut water).
- **Convoquer:** about ₹10 lakh raised. The easiest deals came via professors' contacts: Shiv Naresh and ICICI Bank. Scube Software [VERIFY spelling] paid about ₹23,000 from cold outreach and asked for a welcome poster. Polymer Inc sent templates to distribute. **Neither deliverable was fulfilled**, because of Convoquer's top management.
- **Anhad:** a 412-company automated outreach got about 5–10 replies. **Monster asked to be contacted 1 month before the event.** Rain ruined the DJ night venue, so it moved to the small open-air theatre.
- **Sports fest (ended Oct 2026):** vendors made irregular demands, the rules were unclear, and the sponsorship head ended up doing event management's work (electricity etc.). It was chaos.
- **Vendors:** stalls cost about **₹3,000/day including power and a table**. Some vendors paid an advance but never paid the remaining ₹2,000–3,000. Grab-and-go food sold best. The sandwich and burger vendor was very happy and wants to return. Last year's vendors were mostly not keen to come back, at about 10 stalls a year.
- **Most common company rejections:** (1) no reply at all, (2) "not looking for such opportunities right now".
- **Mass mailing** of 100–200 AI-generated company lists got nothing back.
- **Outside students' complaints:** poor management, and presentation below expectations.
- **Campus has no tea, coffee or café spot.**

---

## 1. THE MAP: stages in order

```
[1 Data & context] → [2 Design] ─┬─ Big brands road ───────────┐
                                 ├─ Startups & local brands ───┼→ [5 Negotiation & closing] → [6 Fulfilment] → [7 Recap & renewal] ⤺ (thin road back to 1)
                                 └─ Vendors road ──────────────┘
             (each road contains: 3 Prospecting → 4 Outreach)
```

### STAGE 1: Data & context (Intelligence)
Collect what we already know before pitching anyone.

- **Past records:** who sponsored, how much, cash or in-kind, who brought them in, who refused and why.
- **Audience facts:** footfall per day, outside students, home states, branches, years.
- **Own reach:** followers, average reel views and story reach for the Pragyan and BEC pages, from Instagram Insights.
- **Crowd map:** which events pull crowds, and at what hours. This sets the price of stall spots and stage time.
- **Competitor brochures:** other fests' sponsor decks and prices, as a benchmark. Includes local J&K fests (Jammu University, SMVDU, NIT Srinagar etc.).
- **Inventory list:** every sellable space, screen, wall and event. **TO-DO (highlighted)**
- **Budget timing lens:** Indian companies close their financial year in March, so Jan–Feb often means "use it or lose it" marketing money. **Don't say this in pitches.** Keep it as a lens for which companies to approach and when.
- **Signal-based targeting** (instead of random lists). A company qualifies only if it shows a live signal:
  1. it sponsored another college fest in the last 12 months
  2. it is running youth ads now (Meta Ad Library)
  3. it raised funding recently (Inc42, Entrackr)
  4. it is launching or expanding in North India or J&K
  5. it is hiring freshers or campus ambassadors
- **Where to find cross-fest sponsor lists:** fest websites ("Sponsors" pages), fest Instagram during fest week (sponsor reveals, "powered by" posts), LinkedIn (brand managers post about fests they backed), and friends at other colleges who can share last year's brochure. Brands on 2+ fests go on the top signal list.
- **Tools:** one master Google Sheet. Google Forms, one per job (past sponsor records, professor contacts, vendor feedback calls, student survey on food orders and family businesses), each feeding its own tab. Instagram Insights for reach. A shared Drive folder for competitor brochures. Apps Script pulls everything into a dashboard tab (the leader's view).
- **Automated company research:** a script pulls Google News for each target company, an AI step summarises what each one is pushing right now, plus Google Alerts on brand names, LinkedIn Sales Navigator (free trial) and the Meta Ad Library.
- **How to learn what a company needs right now:** press releases and news (launches, expansions), LinkedIn job posts (a hiring push means they want students), Instagram and YouTube ads (who they target), annual reports and investor calls if listed, and above all asking their regional marketing person directly.

### STAGE 2: Design (positioning, inventory, tiers, prices)
- **Positioning for big and national brands:** "the gateway to J&K's young consumers." The only IIT audience in J&K, awake and buying late at night.
- **Being outsiders is a strength:** local universities can only offer J&K students. Pragyan offers students from every state in India in one place, a pan-India sample inside J&K.
- **Positioning for rising local and J&K brands:** Pragyan is their **launchpad and test market**, with 5,000 young educated buyers, feedback, early fans and reusable content in 3 days.
- **Positioning for factories and industry (Kathua, Samba etc.):** they need engineers to hire, CSR and goodwill, not student customers. Offer hiring visibility and a "local industry partner" spot.
- **Sell growth, not fame:** IIT Jammu is young and little known even in Jammu. Pitch it as "get in early", like buying land before the road comes. Use growth numbers (intake now vs 5 years ago, footfall now vs the first Pragyan).
- **Unique points (Sonu's view):** a school kids' open day showing real engineering work (like the IISc Bengaluru Open Day [VERIFY]), a prototyping event, and owning the technical-fest crowd in Jammu. Parents and kids are a new audience for brands like Dabur or edtech.
- **Honest competition:** Jammu University, Central University of Jammu and SMVDU can pull bigger local crowds.
- **3 categories (roads):** Big brands, Startups and local brands, Vendors. Alumni-run companies are a possible 4th, the easiest yes.
- **Price ranges and anchors** (rough, to verify against last year's data):

| Category | ZOPA (likely deal range) | Anchor (opening ask) |
|---|---|---|
| Big brands | ₹50k – ₹2L (often part in-kind) | ₹3–4L, with a title-style package |
| Startups | ₹10k – ₹50k, or barter (prizes, credits) | ~₹75k |
| Local vendors | ₹3k – ₹15k per stall for the fest | ₹20–25k |

  Rule: anchor at about 1.5–2× the top of the range, and always attach a package to the number.

- **Itemised breakdowns**, so every rupee has a reason. When they push back, **remove an item instead of cutting the price.**
  - **Big brand, ₹3.5L:** title naming "Pragyan presented by X" ₹1.5L · main stage branding ₹60k · activation stall all 3 nights ₹50k · reels and stories integration ₹50k · goodie bag inserts ₹20k · post-fest recap report ₹20k
  - **Startup, ₹75k:** naming a hackathon track or event ₹30k · stall ₹15k · reels and stories ₹15k · sign-up or survey drive at their stall ₹10k · logo on posters ₹5k
  - **Local vendor, ₹24k:** prime stall spot for 3 days ₹15k (₹5k/day) · power and setup ₹3k · stage announcements ₹3k · poster mention ₹3k
- **Vendor tiers:** normal stalls at about last year's ₹3,000/day. **Premium tier** for grab-and-go and night spots at about ₹4,500–5,000/day, placed nearest the night crowd. Dosa-type (complex food) stalls go in calmer spots at a lower price. Night tea, coffee and soup stalls go in the premium tier near late events (it's cold in February).
- **Food vendor split:** (1) grab-and-go fast food (sandwiches, burgers), (2) complex but take-away (dosa).
- **Premium extras:** category exclusivity (the only energy drink etc.). Price it high, since you can't sell that category to anyone else.
- **Brand fit, the no-list:** tobacco, alcohol, betting and gambling apps.
- **Status inventory** (costs almost nothing, means a lot): lighting the lamp at the opening, stage felicitation, front-row guest seats, judging an event, a photo with the director, a "community partners" wall, VIP family passes. Used for super-connectors. **TO-DO**
- **Creative packages:** sell experiences (a brand hosts a full event, e.g. "the X Energy Run", or a hackathon track with its own problem statement), offer data (a short survey at their stall about what J&K students buy), bundle sponsors (café + startup app + bank), sell year-round packages with BEC events.
- **Café trial idea:** pitch a café brand (Chaayos, Chai Point [VERIFY interest] or a good Jammu café) on Pragyan as a trial on a campus with no café. (A permanent outlet is not feasible right now. It's only a pitch angle.)

### ROAD A: Big brands
- **Prospecting:** signal-based list (Prompts 1 and 2), warm sources, the placement cell's recruiter list, other fests' repeat sponsors, the J&K industry map (Prompt 3). Find the real person (e.g. Brand Manager, North), never `info@`.
- **Outreach:** the warm intro goes first. A professor or staff member forwards our two-line note, and we send the deck within a day.
- **Offline stores of big brands:** store managers say "I'll ask my upper manager" and it dies. Use them to get the right name instead: "Who handles marketing for this region? Can I get their number?" Then pitch that person, mention the store manager by name, and log a follow-up date.
- **Specific leads:**
  - **Monster:** contact about 1 month before the fest, i.e. the first days of January. The late-night energy drink pitch fits perfectly. **TO-DO**
  - **ICICI Bank and Shiv Naresh:** they sponsored the sports fest (Oct 2026), so ask a *different budget*. For ICICI, pitch retail or student banking (a student-accounts stall, a fintech hackathon track, campus hiring). For Shiv Naresh, pitch a fitness zone or a night game challenge (smaller and cheaper). First send a thank-you with sports fest photos. Their routes came via sports coaches.
  - **Dabur:** came via C3I staff, in-kind.
  - **Scube Software and Polymer Inc:** offer a **make-good**. Deliver last time's unfulfilled items free at Pragyan (Scube's welcome poster, Polymer's templates), then pitch the paid package. Own it honestly: "Last time didn't go as promised. Here's the exact list, and I'm personally accountable."
- **Factories (Kathua, Samba, Bari Brahmana, Gangyal):** go in through industry associations and the District Industries Centre. Pitch hiring visibility and a "local industry partner" spot.

### ROAD B: Startups and local brands
- **Prospecting:** BEC's incubation network, I2EDC's incubated startups and partners (also a natural fit for the prototyping event), IIM Jammu's incubator, JKEDI, the Jammu Chamber of Commerce and trade associations, Instagram hashtags (Jammu-made, Kashmir brand), local exhibitions and trade fairs, classmates from J&K (which local brands their families buy), Unstop and Internshala (campus ambassador programmes mean a student-marketing budget).
- **Outreach:** message the **founder directly** on LinkedIn or X. A short note naming the signal we spotted (e.g. recent funding) and one specific Pragyan idea. Send the deck only after they reply.
- **Pitch them on** sign-ups, interns and campus ambassadors, not reach. They have less cash, so barter works.
- **Rising local brands:** pitch in person, ideally with their product in hand, since founders often decide on the spot.

### ROAD C: Vendors
- **Win back last year's vendors:** first call each one and ask "why not again?" (low sales, bad spot, high price, the trek to campus). Fix by reason: if sales were low, offer a lower fixed fee plus a small cut of sales, a better spot near the night crowd, and prepaid food coupons sold to students before the fest so sales are guaranteed.
- **Lock in the happy sandwich and burger vendor first:** give her first pick of the best spot at the new price before anyone else sees the list. She's the best chain starter.
- **Restart the referral chain** (this worked better than on-ground negotiation last Pragyan, but the old circle may be saturated):
  - start new seeds in fresh circles (gyms, coaching centres, clothing shops) and new towns (Udhampur, Kathua)
  - ask for 3 names **right after they sign**, when they're happiest
  - give them a reason to refer: e.g. ₹1,000 off their stall per referred vendor who signs [amount VERIFY]
  - **super-connectors:** one market association president knows 50 shop owners, so crack that one person
- **The "president" archetype:** an event organiser in Jammu and beyond (she). It would be a first-ever deal of this kind for IIT Jammu. She may want status, future business (IIT Jammu as a client) or a cut of the vendors she brings, or "official vendor partner" naming. **TO-DO: find out which first, then match status inventory items to her.**
- **New vendor sources:** top-rated Jammu places on Zomato and Swiggy, home bakers and cafés on Instagram, food streets and markets (e.g. Raghunath Bazaar), vendors from nearby colleges' fests.
- **Zomato data isn't public.** Instead: (1) a quick hostel survey (where do you order from, how often), (2) ask restaurants how many orders go to the IIT Jammu address. Pitch: "You already get this many orders from us, so come meet all 5,000 in person."
- **Outreach:** in person, ideally in the evening when the owner is there, with a printed one-pager and the fixed package prices. Check their Zomato or Instagram presence first.
- **Weather:** early Feb in Jammu is cold and can rain at night. The cold helps hot tea, coffee, soup and Maggi stalls. Keep covered backup spots (rain plan in the vendor rules).

### Shared: Warm sources (one card, expandable)
- **Professors:**
  1. email professors first
  2. volunteers visit in person and build the contact list; the professor casually shares numbers and context
  3. before each visit, check the professor's LinkedIn, funded projects, consulting and PhD students' placements, so the volunteer can ask "do you know anyone at these 3 companies?"
  4. one fixed form: contact name, company, role, how the professor knows them, how warm the link is; into one sheet the same day
  5. always ask: "Can we mention your name when we reach out?"
  6. split professors among volunteers, finish all visits in 1 week, start with departments that have industry projects
  7. a short note from the dean backing the drive opens doors faster
- **Placement cell:** HR contacts of companies that hire from IIT Jammu. A fest stall is cheap employer branding for them.
- **Past sponsors, and other IITs' and fests' sponsors:** they already have a college budget.
- **Alumni:** early batches now working at companies.
- **Hidden campus network:** a 2-minute form to 1,600 students: does your family run a business, or work somewhere that might sponsor?
- **Staff bodies:** e.g. C3I (Dabur came this way).
- **J&K reach:** industry associations per estate, District Industries Centres, chambers of commerce (Jammu, Kathua, Samba, Kashmir), JKEDI, J&K Trade Promotion Organisation, SIDCO [VERIFY names].

### STAGE 4 (inside each road): Outreach, common rules
- Every pitch starts with **the brand's need**, not our banner.
- **Pitch email:** 5 lines. Who we are, why their brand specifically, what we offer, one number that proves it, and a 10-minute call request.
- **Deck:** about 8 slides, sent as a PDF **with a phone number on it** (it gets forwarded).
- **Follow-up rhythm:** first contact, follow-up after 3 days, another after a week, then mark cold and log the reason in the objections bank.
- **"Not right now"** means "ask me later". Log the month they name and set a reminder (like Monster).
- **No reply** usually means the wrong person or a generic inbox. Fix it with signal lists and named decision-makers.
- **Send the automated 400 as background, and give the 30 signal-based targets real effort.**
- **TO-DO:** volunteer scripts. One opening message per category, one call script, answers to the 5 most common objections.

### STAGE 5: Negotiation & closing
- **Closing rules:** a price floor per category (the lowest a volunteer may agree to without the leader), and every yes confirmed in writing on WhatsApp or email the same day. **TO-DO: set the floors.**
- **Payment rule (vendors):** full payment **before setup**. No stall and no power until it's paid, or the booking is cancelled.
- Approvals and paperwork: handled by Sonu himself.
- Tactics: see the Tactics sidebar.

### STAGE 6: Fulfilment
- The moment a deal closes, make a one-page checklist per sponsor (every promise, the owner, the date) and share it with the brand.
- During the fest, collect proof live: stall photos with crowds, samples counted, story-view screenshots.
- Sponsorship's job ends at the signed deal. After that, vendors go to **one named event-management contact** (their number goes in the agreement).
- The Scube and Polymer lesson: fulfilment must stay with someone accountable, not top management.

### STAGE 7: Recap & renewal
- Within a week of the fest, send a recap report: promised vs delivered, numbers, photos, plus an early-renewal offer at this year's price if they sign by a set date.
- Post-deal positioning is handled by Sonu himself.
- (QR and conversion ROI tracking: not feasible for now.)
- A thin road returns to Stage 1, so this year's data feeds next year.

### Side track: Design ↔ Sponsorship (Sonu owns both)
- Start content now, not in fest week. Every view becomes a number in the deck.
- **Audit** last year's Pragyan Instagram: find the 3 posts with the most reach and why they did well.
- **Content calendar** in a sheet: 1 post or reel a day until the fest. Mix countdowns, event reveals, behind-the-scenes, "why come" reels and sponsor reveals.
- **Canva or Figma templates** per post type, so juniors produce posts without redesigning.
- **Reels:** vertical, under 15 s, hook in the first second, CapCut with trending audio, 2 volunteers shooting daily.
- **Every Sunday**, put the week's reach (Insights) into the sponsorship sheet. That's the live pitch number.
- **Sponsor spots** are marked on the venue map and in every poster template before deals close.
- **Aftermovie:** one good shooter for all 3 days with a shot list (crowds, stalls at night, the stage, sponsor zones). It becomes next year's sales pitch.
- Brand kits already exist from Convoquer and the last Pragyan, so build on them.
- One strong visual identity across posters, stage and stalls fixes the "below expectations" complaint.

---

## 2. SIDEBAR PANELS

### Tactics
**Negotiation**
- **BATNA:** your best alternative if this deal fails
- **Anchoring:** say the first number, and make it high
- **Good cop, bad cop:** one pushes hard, one plays reasonable
- **ZOPA:** the range where both sides can agree
- **Flinch:** react visibly to their first offer
- **Silence:** stay quiet after an offer and let them fill the gap
- **Nibbling:** ask for one small extra at the close
- **Higher authority:** "I need to check with the faculty in charge"
- **Trade, never give:** every concession gets something back
- **Split the difference:** only when the midpoint suits you
- **Deadlines:** e.g. an early-bird price ending on a fixed date
- **Bracketing:** anchor so the middle lands on your target
- **Walk-away:** be genuinely ready to leave
- Best for vendors: fixed packages, deadlines, walk-away

**Pricing tactics**
- List power separately on the vendor rate card, then give it free as a concession instead of cutting the price
- Remove an item, never cut the price
- Put the top tier first, so everything after looks affordable. Mark the middle tier "most chosen"
- Value matching: price items against real ad rates (what reaching 5,000 students via Instagram ads would cost)

**Sales frameworks**
- **Tiered packages:** title, gold, silver, associate. The middle one is the one you want sold
- **Needs-first selling:** find their current problem first (hiring, a launch, entering North India)
- **Value matching:** a rupee value for every inventory item
- **Pipeline stages:** prospect → contacted → interested → negotiating → closed → fulfilled. Track where deals die
- **Metrics that matter:** reached a decision-maker → meeting → rupees closed (not contacts made)

**How top dealmakers think**
- Prepare the other side's win first: what does this person need to look good to their boss? Give them that story ready-made, with numbers
- Work in volume, build relationships before asking, record every conversation, treat every no as information

**Pitch practice lessons (from a mock pitch)**
- Swap claims ("one of its kind", "no better alternative") for one hard number
- Ask what they're pushing before you pitch. Then tie the offer to it
- Don't sound pushy ("grab and go"). Say "a market you can't reach this cheaply anywhere else"
- An instant yes means you priced too low
- Give a fixed sample number, not "whatever you want"
- Say "hostels" clearly, and promise night hours (e.g. 6 p.m. – 3 a.m.), not 24×7
- Never give a discount and an extra together. Trade
- Raising a price mid-deal is risky, so back it with what the extra buys
- No overclaims ("lifetime" → "first in line to renew next year")
- State the price, then stop talking

### Prompts
Each prompt is a copyable block with a Copy button. Note on each: *verify every name and link yourself, since research tools sometimes invent sources.*

**Prompt 1: Signal-based company finder** (run once per category)
```
You are a sponsorship research analyst for Pragyan 2026, the annual
techno-cultural fest of IIT Jammu (Jammu & Kashmir, India), held in the
first week of February 2027. Footfall is about 5,000 students over 3 days,
mostly engineering students aged 18–24, many active late at night.

Find 30 companies in the category: [BIG BRANDS / STARTUPS / LOCAL J&K BRANDS]
that show at least ONE live buying signal from the last 12 months:

1. Sponsored a college fest (especially IITs, NITs or North India colleges).
   Check fest sponsor pages and brochures, and LinkedIn posts.
2. Running ads aimed at students or young adults right now
   (Meta Ad Library, YouTube, Instagram).
3. Raised funding recently (Inc42, Entrackr, YourStory, Tracxn).
4. Launching or expanding in North India or J&K (press releases, news).
5. Hiring freshers, interns or campus ambassadors (LinkedIn, Unstop, Internshala).

Exclude tobacco, alcohol, betting and gambling brands.
Skip any company you can't find evidence for. Don't guess.

Return a table with these columns:
Company | Category | Signal(s) found | Evidence link | Date of evidence |
What they're pushing right now | Best Pragyan fit (stall, sampling,
event naming, hackathon track, reels) | Likely decision-maker title
(e.g. Brand Manager North, Campus Marketing Lead) | Confidence (High/Med/Low)

Then rank the top 10 by how likely they are to say yes, with one line each
on why.
```
Variants: for local J&K brands, replace signals 1 and 3 with "active on Instagram with Jammu or Kashmir hashtags" and "seen at local exhibitions or trade fairs". For startups, add a column "founder's LinkedIn or X handle".

**Prompt 2: Cross-fest sponsor mining**
```
You are a sponsorship research analyst for Pragyan 2026, the techno-cultural
fest of IIT Jammu, held in the first week of February 2027.

Goal: find brands that already spend money on college fests, especially
in North India and J&K.

Step 1. Research the sponsors of these fests from their 2025 and 2026 editions:
- IIT Mandi (Exodia), IIT Ropar (Advitiya / Zeitgeist), IIT Delhi (Tryst /
  Rendezvous), IIT Kanpur (Techkriti), IIT Roorkee (Cognizance / Thomso)
- NIT Srinagar, NIT Kurukshetra, Thapar (Saturnalia), PEC Chandigarh
- J&K and nearby: University of Jammu, Central University of Jammu, SMVDU
  (Katra), IIM Jammu, AIIMS Jammu, GCET Jammu, MIET Jammu, SKUAST Jammu,
  NIT Srinagar, University of Kashmir, Central University of Kashmir,
  BGSB University (Rajouri); also Punjab colleges near the border
  (Pathankot, Amritsar, Jalandhar)
Sources: the fest's website (Sponsors / Past Sponsors page), its Instagram
posts from fest week (sponsor reveals, "powered by", "presented by"),
LinkedIn posts by brand managers about the fest, and news coverage.
For J&K colleges, also check local news (Daily Excelsior, Greater Kashmir,
State Times) for fest coverage that names sponsors.

Step 2. Build one master list. For each brand, record which fests it
sponsored and in which year.

Step 3. Rank the brands by the number of fests they sponsored. Brands on
2 or more fests go at the top.

Exclude tobacco, alcohol, betting and gambling brands.
Only include a brand if you found a source for it. Never guess.

Return a table with these columns:
Brand | Industry | Fests sponsored (with years) | Sponsor tier if known
(title / associate / stall / in-kind) | What they did there (stall,
sampling, event naming, prizes) | Source link for each fest |
Name and title of the person who handled it, if found on LinkedIn

Then:
- List the top 15 brands sponsoring 2+ fests, with one line on why each
  fits Pragyan.
- List any J&K-based brands separately.
- List the fests where you couldn't find a sponsor list, so I can get
  those through friends at those colleges.
```
[VERIFY the fest names before running]

**Prompt 3: J&K industry map**
```
You are a sponsorship research analyst for Pragyan 2026, IIT Jammu's
techno-cultural fest, held in the first week of February 2027. It is the
only IIT in Jammu & Kashmir. The audience is about 5,000 students from
across India.

Goal: map companies and business networks across J&K that could sponsor,
send products or bring vendors, beyond Jammu city.

Step 1. Industrial areas. For each one, list its biggest and best-known
companies:
- Kathua (incl. Ghatti, Hiranagar), Samba (incl. Bari Brahmana),
  Gangyal and Digiana (Jammu), Udhampur, Katra, and Srinagar
  (Rangreth, Lassipora)
Prefer consumer-facing companies: FMCG, food and beverages, pharma,
cement and steel brands with retail, auto dealers, banks, telecom.

Step 2. Business networks. For each, find who runs it and how to reach
them:
- Chambers of commerce (e.g. Jammu, Kathua, Samba, Kashmir)
- Industry associations for each industrial area
- Trader and market associations in Jammu city
- Government bodies: JKEDI, J&K Trade Promotion Organisation, SIDCO,
  the district industries centres

Step 3. Rising J&K brands. Find local brands launched or growing in the
last 3 years: food, apparel, handicraft, D2C and startups. Check
Instagram, startup incubators (JKEDI, IIM Jammu, IIT Jammu) and local news.

Only include what you found a source for. Never guess.

Return 3 tables:
A) Company | Industrial area | Industry | Consumer brand? (Y/N) | Any
   CSR, sponsorship or college tie-up found | Source link
B) Network or body | Area | Head or contact role | Contact method |
   Source link
C) Rising brand | Category | City | Instagram or website | Why it fits
   Pragyan

Then list the 10 best first approaches, with one line each.
```

**Prompt 4: Brochure brief for the design team**
```
Design an 8-page sponsorship brochure for Pragyan 2026, IIT Jammu.

Story order: (1) hook on J&K's untapped youth market, (2) the audience
in hard numbers, (3) the late-night angle, (4) what the brand gets,
(5) tiers with itemised prices, (6) past sponsors, (7) one clear call to
action with a phone number.

Visual: one big number per page (e.g. 5,000 students), real crowd photos
from past Pragyans (no stock images), two brand colours, lots of white
space, nothing too small to read on a phone. Build on the existing
Pragyan brand kit.

Psychology: top tier first so everything after looks affordable; mark
the middle tier "most chosen"; under 8 pages, since a manager decides in
about a minute. Export as PDF with the contact number on every page.
```

### Data sheet
- Placeholder link to the master Google Sheet (`#sheet-link`)
- Planned tabs: Targets (with signals), Contacts, Professors, Vendors, Past sponsors, Objections bank, Reach (weekly), Deals pipeline, Dashboard
- Placeholder links to each Google Form
- **Objections bank** lives in the contacts sheet: every no is logged with its reason and the answer that worked

### Contacts list
- Placeholder. To be linked to the sheet later.

### To-do
**Highlighted at top:**
- **Get the complete event plan from the supervisors, then build the inventory list.** Ask them, in short:
  - each event + day + time + venue
  - expected crowd per event
  - stage and screens
  - stall spots, count, power points
  - night events
  - guests and celebrities
  - school open day and prototyping event plans
  - social media plan
  - rain backup venues
  - anything already promised to anyone

**Others:**
- Ask this year's coordinators what new things they're bringing
- Make the inventory list (every sellable space, screen, wall, event)
- Build the status inventory and match it to the "president" event organiser, after finding out what she wants (status, business or a cut)
- Make sponsor rules: one set for corporate sponsors, one for vendors (vendors are critical)
- Find which professors and departments have the most industry projects or consulting work
- Contact Monster about 1 month before Pragyan (early January)
- Ask the team and professors whether they have family or contacts in Kathua, Samba or Srinagar
- Set price floors per category
- Write volunteer scripts (opening message per category, call script, top 5 objection answers)
- Run Prompts 1, 2, 3 and verify the results
- Call last year's vendors: "why not again?"
- Thank-you note with photos to ICICI and Shiv Naresh, then a different-budget pitch
- Make-good offer to Scube and Polymer

**Parked on purpose (later):** money target, week-by-week timeline, paperwork and approvals (Sonu handles these).

### Vocabulary
- **Rights holder:** us. We own the event and sell its rights
- **Inventory:** everything we can sell
- **Activation:** the brand does something live (sampling, contest, demo), not just a logo
- **In-kind / value-in-kind / barter:** goods instead of cash (e.g. Dabur's drinks). Put a rupee value on it and count it
- **Rights fee:** the cash part of a deal
- **Title sponsor:** the top slot, "Pragyan presented by X"
- **Category exclusivity:** only one brand per category, priced higher
- **Rate card:** a fixed price list of packages
- **Deliverables:** everything we promise
- **Fulfilment:** delivering all of it
- **Recap report:** proof and numbers after the fest
- **Renewal / renewal rate:** sponsors coming back. That's the real money
- **ZOPA, BATNA, anchoring:** see Tactics
- **CRM:** a smart contact list for deals. Every company is a card moving through pipeline stages (HubSpot free CRM, Airtable, Notion, or Sheets + Apps Script)

### Rules
**Vendor rules** (critical, after the sports fest chaos)
- What a stall includes, exactly: size, one power point with a fixed load, one table, timings, location. Anything extra costs extra or isn't available.
- Full payment before setup. No stall and no power until paid, or the booking is cancelled.
- After signing, vendors contact **one named event-management person** (number in the agreement), not sponsorship.
- Rain plan: where stalls move if it rains.
- [More to be added]

**Corporate sponsor rules**
- [To be written: deliverables list, payment terms, approval of brand material, brand-fit no-list]

**Brand fit, the no-list:** tobacco, alcohol, betting and gambling apps.

### Team & owners
No names in v1. Placeholders only.
- **Leader:** overall, big negotiations, professor relationships, design and creative director
- **Vendor lead:** Vendors road
- **Design-to-sponsorship coordinator:** links design with sponsors, and also owns Startups and local brands
- **Company outreach and automation lead:** Big brands road, scripts and automations
- **Professor coordination and data/context lead:** warm sources, master sheet
- About 10 people in total. Volunteers are beginners and need near spoon-fed instructions: scripts, fixed daily targets (e.g. 10 contacts each), one-page checklists per visit.

### Parking lot (gray-area ideas)
- **Testimonials:** optional. Try vendors, and companies about other fests too
- **"Special place" idea for first-time local brands:** make them feel exclusive and connect real industry with the fest. Needs a better name than "founding partner". **Ask Sonu before finalising what to do with it.**
- **Café brand trial at Pragyan** (permanent outlet not feasible)
- **Turning the system into a product for other fests:** dropped for now

**Dropped:** volunteer leaderboard, QR/ROI conversion tracking.

---

## 3. Build checklist for Claude Code
1. Set up the repo and a static site, with content in one data file.
2. Build the map: 7 stages, a 3-road split after Design, rejoining at Closing, and a thin return road.
3. Build the zoom-to-fullscreen detail view, with collapsible sub-sections and TO-DO tags.
4. Build the left sidebar with its 9 panels and copy buttons on the prompts.
5. Style: black background, thin muted neon borders, text first, subtle animation, reduced-motion support.
6. Add the footer mark: `Navy Knight project · iamsonu7`.
7. Deploy to Vercel and share the URL.
8. Leave every name and link as a placeholder for the next edit pass.
