/*
  PRAGYAN 2026 · SPONSORSHIP BOARD · ALL CONTENT LIVES HERE
  ----------------------------------------------------------
  Edit text, names and links in this file only. Layout lives in js/app.js.

  Inline formatting you can use in any string:
    **bold**                 -> bold
    [label](#sheet-link)     -> link (links starting with "#" show as placeholders)
    `code`                   -> monospace
    [VERIFY] / [VERIFY ...]  -> amber "verify" tag
    TO-DO                    -> "TO-DO" tag

  An item is either a string or { t: "text", sub: [ ...items ] }.
  A section can carry: todo: true, table: { head: [], rows: [[]] }, note: "..."
*/

window.CONTENT = {
  meta: {
    title: "Pragyan 2026",
    board: "Sponsorship Board",
    room: "Pragyan command room",
    version: "Leader's Board · v1",
    goal: "Count rupees closed, not emails sent.",
    leader: "Sonu",
    /* Countdown target. The brief only says "first week of February 2027". */
    festDate: "2027-02-02T10:00:00+05:30",
    festDateNote: "2 Feb 2027, 10:00 IST",
    stats: [
      { value: "5,000", label: "footfall last fest" },
      { value: "1,600+", label: "students on campus" },
      { value: "3", label: "days of fest" },
      { value: "2 a.m.", label: "campus still awake" }
    ],
    /* Watermark on every downloaded PDF except the sponsor pitch brochure. */
    watermark: "iamsonu7",
    owner: { label: "Navy Knight project · iamsonu7", href: "https://github.com/iamsonu7" }
  },

  roads: {
    A: { name: "Big brands" },
    B: { name: "Startups & local brands" },
    C: { name: "Vendors" }
  },

  /* Small labels for the progress bits (next-stage tag, streak, stage complete) */
  ui: {
    next: "Next",
    streak: "day streak",
    streakNone: "Tick a task today to start a streak",
    stageDone: "Stage complete",
    boardDone: "Board complete",
    statTasks: "Tasks",
    statBoard: "Board",
    statStreak: "Streak",
    backToMap: "Back to map",
    stay: "Keep reading"
  },

  /* ---------------------------------------------------------------
     MAP NODES (stages). Keys must match the layout ids in app.js.
     --------------------------------------------------------------- */
  nodes: {
    s1: {
      kicker: "Stage 1",
      title: "Data & context",
      tagline: "Intelligence. Know it before you pitch.",
      sections: [
        {
          title: "Context: Pragyan 2026",
          items: [
            "**Event:** the annual techno-cultural fest of IIT Jammu, in the **first week of February 2027**. Planning started Dec 2026, about 1 month to go.",
            "**Organiser:** I2EDC, the funding body under IIT Jammu. Team costs (printing, travel, samples) are covered by I2EDC budgets.",
            "**Leader's role:** sponsorship head (again), plus design and creative director. About a third or more of the fest; the two roles feed each other.",
            "**Audience:** about 1,600+ students on campus. Last fest footfall about 5,000, mostly students. Up till about 2 a.m.; Maggi and energy drinks top the night purchases.",
            "**The core change:** optimise for **output (deals and money closed)**, not outreach volume. Past years counted emails sent. This year counts rupees closed."
          ]
        },
        {
          title: "What happened in past years",
          items: [
            { t: "**Last Pragyan:** mainly 2–3 companies.", sub: ["Dabur came via a staff member at C3I (not a professor), in-kind: glucose, juice, coconut water."] },
            { t: "**Convoquer:** about ₹10 lakh raised.", sub: [
              "Easiest deals via professors' contacts: Shiv Naresh and ICICI Bank.",
              "Scube Software [VERIFY spelling] paid about ₹23,000 from cold outreach, asked for a welcome poster.",
              "Polymer Inc sent templates to distribute.",
              "**Neither deliverable was fulfilled**, because of Convoquer's top management."
            ] },
            { t: "**Anhad:** 412-company automated outreach → about 5–10 replies.", sub: [
              "**Monster asked to be contacted 1 month before the event.**",
              "Rain ruined the DJ night venue; moved to the small open-air theatre."
            ] },
            "**Sports fest (ended Oct 2026):** irregular vendor demands, unclear rules, sponsorship head ended up doing event management's work (electricity etc.). Chaos.",
            { t: "**Vendors:** about **₹3,000/day incl. power and a table**, about 10 stalls a year.", sub: [
              "Some paid an advance but never paid the remaining ₹2,000–3,000.",
              "Grab-and-go food sold best.",
              "The sandwich and burger vendor was very happy and wants to return.",
              "Most others not keen to come back."
            ] },
            "**Top company rejections:** (1) no reply at all, (2) \"not looking for such opportunities right now\".",
            "**Mass mailing** of 100–200 AI-generated company lists got nothing back.",
            "**Outside students' complaints:** poor management, presentation below expectations.",
            "**Campus has no tea, coffee or café spot.**"
          ]
        },
        {
          title: "Past records",
          items: ["Who sponsored, how much, cash or in-kind, who brought them in, who refused and why."]
        },
        {
          title: "Audience facts",
          items: ["Footfall per day, outside students, home states, branches, years."]
        },
        {
          title: "Own reach",
          items: ["Followers, average reel views and story reach for the Pragyan and BEC pages, from Instagram Insights."]
        },
        {
          title: "Crowd map",
          items: ["Which events pull crowds, and at what hours. This sets the price of stall spots and stage time."]
        },
        {
          title: "Competitor brochures",
          items: ["Other fests' sponsor decks and prices, as a benchmark. Include local J&K fests (Jammu University, SMVDU, NIT Srinagar etc.)."]
        },
        {
          title: "Inventory list",
          todo: true,
          items: ["TO-DO Every sellable space, screen, wall and event. Needs the full event plan from the supervisors first (see To-do)."]
        },
        {
          title: "Budget timing lens",
          items: [
            "Indian companies close their financial year in March, so Jan–Feb often means \"use it or lose it\" marketing money.",
            "**Don't say this in pitches.** Keep it as a lens for which companies to approach and when."
          ]
        },
        {
          title: "Signal-based targeting",
          items: [
            "Instead of random lists. A company qualifies only if it shows a live signal:",
            { t: "Signals", sub: [
              "1 · sponsored another college fest in the last 12 months",
              "2 · running youth ads now (Meta Ad Library)",
              "3 · raised funding recently (Inc42, Entrackr)",
              "4 · launching or expanding in North India or J&K",
              "5 · hiring freshers or campus ambassadors"
            ] }
          ]
        },
        {
          title: "Where to find cross-fest sponsor lists",
          items: [
            "Fest websites (\"Sponsors\" pages).",
            "Fest Instagram during fest week (sponsor reveals, \"powered by\" posts).",
            "LinkedIn (brand managers post about fests they backed).",
            "Friends at other colleges who can share last year's brochure.",
            "**Brands on 2+ fests go on the top signal list.**"
          ]
        },
        {
          title: "Tools",
          items: [
            "One master Google Sheet ([open](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit)).",
            "Google Forms, one per job, each feeding its own tab: past sponsor records, professor contacts, vendor feedback calls, student survey (food orders, family businesses).",
            "Instagram Insights for reach.",
            "A shared Drive folder for competitor brochures ([open](https://drive.google.com/drive/folders/1zck46rhUlXTvIF9T9kytsay17bYNdVrY)).",
            "Apps Script pulls everything into a dashboard tab (the leader's view)."
          ]
        },
        {
          title: "Automated company research",
          items: [
            "A script pulls Google News for each target company; an AI step summarises what each one is pushing right now.",
            "Plus Google Alerts on brand names, LinkedIn Sales Navigator (free trial) and the Meta Ad Library."
          ]
        },
        {
          title: "How to learn what a company needs right now",
          items: [
            "Press releases and news (launches, expansions).",
            "LinkedIn job posts (a hiring push means they want students).",
            "Instagram and YouTube ads (who they target).",
            "Annual reports and investor calls, if listed.",
            "**Above all: ask their regional marketing person directly.**"
          ]
        }
      ]
    },

    s2: {
      kicker: "Stage 2",
      title: "Design",
      tagline: "Positioning, inventory, tiers, prices.",
      sections: [
        {
          title: "Positioning",
          items: [
            { t: "**Big and national brands:** \"the gateway to J&K's young consumers.\"", sub: ["The only IIT audience in J&K, awake and buying late at night."] },
            { t: "**Being outsiders is a strength.**", sub: ["Local universities can only offer J&K students. Pragyan offers students from every state in India in one place: a pan-India sample inside J&K."] },
            { t: "**Rising local and J&K brands:** Pragyan is their **launchpad and test market**.", sub: ["5,000 young educated buyers, feedback, early fans and reusable content in 3 days."] },
            { t: "**Factories and industry (Kathua, Samba etc.):** they need engineers to hire, CSR and goodwill, not student customers.", sub: ["Offer hiring visibility and a \"local industry partner\" spot."] },
            { t: "**Sell growth, not fame.** IIT Jammu is young and little known even in Jammu.", sub: [
              "Pitch \"get in early\", like buying land before the road comes.",
              "Use growth numbers: intake now vs 5 years ago, footfall now vs the first Pragyan."
            ] }
          ]
        },
        {
          title: "Unique points & honest competition",
          items: [
            "**Unique (leader's view):** a school kids' open day showing real engineering work (like the IISc Bengaluru Open Day [VERIFY]), a prototyping event, owning the technical-fest crowd in Jammu.",
            "Parents and kids are a new audience for brands like Dabur or edtech.",
            "**Honest competition:** Jammu University, Central University of Jammu and SMVDU can pull bigger local crowds."
          ]
        },
        {
          title: "3 categories (the roads)",
          items: [
            "**A · Big brands**",
            "**B · Startups and local brands**",
            "**C · Vendors**",
            "Possible 4th: **alumni-run companies**, the easiest yes."
          ]
        },
        {
          title: "Price ranges and anchors",
          note: "Rough, to verify against last year's data.",
          table: {
            head: ["Category", "ZOPA (likely deal range)", "Anchor (opening ask)"],
            rows: [
              ["Big brands", "₹50k – ₹2L (often part in-kind)", "₹3–4L, with a title-style package"],
              ["Startups", "₹10k – ₹50k, or barter (prizes, credits)", "~₹75k"],
              ["Local vendors", "₹3k – ₹15k per stall for the fest", "₹20–25k"]
            ]
          },
          items: ["**Rule:** anchor at about 1.5–2× the top of the range, and always attach a package to the number."]
        },
        {
          title: "Itemised breakdowns",
          items: [
            "Every rupee has a reason. When they push back, **remove an item instead of cutting the price.**",
            { t: "**Big brand, ₹3.5L**", sub: [
              "Title naming \"Pragyan presented by X\" · ₹1.5L",
              "Main stage branding · ₹60k",
              "Activation stall, all 3 nights · ₹50k",
              "Reels and stories integration · ₹50k",
              "Goodie bag inserts · ₹20k",
              "Post-fest recap report · ₹20k"
            ] },
            { t: "**Startup, ₹75k**", sub: [
              "Naming a hackathon track or event · ₹30k",
              "Stall · ₹15k",
              "Reels and stories · ₹15k",
              "Sign-up or survey drive at their stall · ₹10k",
              "Logo on posters · ₹5k"
            ] },
            { t: "**Local vendor, ₹24k**", sub: [
              "Prime stall spot, 3 days · ₹15k (₹5k/day)",
              "Power and setup · ₹3k",
              "Stage announcements · ₹3k",
              "Poster mention · ₹3k"
            ] }
          ]
        },
        {
          title: "Vendor tiers",
          items: [
            "**Normal stalls:** about last year's ₹3,000/day.",
            "**Premium tier:** grab-and-go and night spots, about ₹4,500–5,000/day, nearest the night crowd.",
            "**Dosa-type (complex food):** calmer spots, lower price.",
            "**Night tea, coffee and soup:** premium tier near late events (it's cold in February).",
            { t: "Food vendor split", sub: ["1 · grab-and-go fast food (sandwiches, burgers)", "2 · complex but take-away (dosa)"] }
          ]
        },
        {
          title: "Premium extras & brand fit",
          items: [
            "**Category exclusivity** (the only energy drink etc.). Price it high, since you can't sell that category to anyone else.",
            "**The no-list:** tobacco, alcohol, betting and gambling apps."
          ]
        },
        {
          title: "Status inventory",
          todo: true,
          items: [
            "TO-DO Costs almost nothing, means a lot. Used for super-connectors.",
            { t: "Items", sub: [
              "Lighting the lamp at the opening",
              "Stage felicitation",
              "Front-row guest seats",
              "Judging an event",
              "A photo with the director",
              "A \"community partners\" wall",
              "VIP family passes"
            ] }
          ]
        },
        {
          title: "Creative packages",
          items: [
            "**Sell experiences:** a brand hosts a full event (e.g. \"the X Energy Run\"), or a hackathon track with its own problem statement.",
            "**Offer data:** a short survey at their stall about what J&K students buy.",
            "**Bundle sponsors:** café + startup app + bank.",
            "**Year-round packages** with BEC events."
          ]
        },
        {
          title: "Café trial idea",
          items: [
            "Pitch a café brand (Chaayos, Chai Point [VERIFY interest] or a good Jammu café) on Pragyan as a trial on a campus with no café.",
            "A permanent outlet is not feasible right now. Only a pitch angle."
          ]
        }
      ]
    },

    "A-pro": {
      kicker: "Road A · Stage 3",
      title: "Prospecting",
      road: "A",
      tagline: "Big brands. Find the real person.",
      sections: [
        {
          title: "Where the list comes from",
          items: [
            "Signal-based list (Prompts 1 and 2).",
            "Warm sources (see the Warm sources card).",
            "The placement cell's recruiter list.",
            "Other fests' repeat sponsors.",
            "The J&K industry map (Prompt 3).",
            "**Find the real person** (e.g. Brand Manager, North), never `info@`."
          ]
        },
        {
          title: "Known leads",
          todo: true,
          items: [
            { t: "**Monster**", sub: ["TO-DO Contact about 1 month before the fest, i.e. the first days of January.", "The late-night energy drink pitch fits perfectly."] },
            { t: "**ICICI Bank and Shiv Naresh**", sub: [
              "They sponsored the sports fest (Oct 2026), so ask a *different budget*.",
              "ICICI: retail or student banking (student-accounts stall, a fintech hackathon track, campus hiring).",
              "Shiv Naresh: a fitness zone or a night game challenge (smaller, cheaper).",
              "First send a thank-you with sports fest photos.",
              "Their routes came via sports coaches."
            ] },
            { t: "**Dabur**", sub: ["Came via C3I staff, in-kind."] },
            { t: "**Scube Software and Polymer Inc:** offer a **make-good**.", sub: [
              "Deliver last time's unfulfilled items free at Pragyan (Scube's welcome poster, Polymer's templates), then pitch the paid package.",
              "Own it honestly: \"Last time didn't go as promised. Here's the exact list, and I'm personally accountable.\""
            ] }
          ]
        },
        {
          title: "Factories (Kathua, Samba, Bari Brahmana, Gangyal)",
          items: [
            "Go in through industry associations and the District Industries Centre.",
            "Pitch hiring visibility and a \"local industry partner\" spot."
          ]
        }
      ]
    },

    "A-out": {
      kicker: "Road A · Stage 4",
      title: "Outreach",
      road: "A",
      tagline: "Warm intro first. Deck within a day.",
      includeOutreachCommon: true,
      sections: [
        {
          title: "Warm intro goes first",
          items: ["A professor or staff member forwards our two-line note, and we send the deck within a day."]
        },
        {
          title: "Offline stores of big brands",
          items: [
            "Store managers say \"I'll ask my upper manager\" and it dies.",
            "Use them to get the right name instead: \"Who handles marketing for this region? Can I get their number?\"",
            "Then pitch that person, mention the store manager by name, and log a follow-up date."
          ]
        }
      ]
    },

    "B-pro": {
      kicker: "Road B · Stage 3",
      title: "Prospecting",
      road: "B",
      tagline: "Startups & local brands. Fresh sources.",
      sections: [
        {
          title: "Sources",
          items: [
            "BEC's incubation network.",
            "I2EDC's incubated startups and partners (also a natural fit for the prototyping event).",
            "IIM Jammu's incubator, JKEDI.",
            "The Jammu Chamber of Commerce and trade associations.",
            "Instagram hashtags (Jammu-made, Kashmir brand).",
            "Local exhibitions and trade fairs.",
            "Classmates from J&K: which local brands their families buy.",
            "Unstop and Internshala: campus ambassador programmes mean a student-marketing budget."
          ]
        }
      ]
    },

    "B-out": {
      kicker: "Road B · Stage 4",
      title: "Outreach",
      road: "B",
      tagline: "Founder direct. Signal + one idea.",
      includeOutreachCommon: true,
      sections: [
        {
          title: "Founder direct",
          items: [
            "Message the **founder directly** on LinkedIn or X.",
            "A short note naming the signal we spotted (e.g. recent funding) and one specific Pragyan idea.",
            "Send the deck only after they reply."
          ]
        },
        {
          title: "What to pitch",
          items: [
            "Sign-ups, interns and campus ambassadors, not reach.",
            "They have less cash, so barter works."
          ]
        },
        {
          title: "Rising local brands",
          items: ["Pitch in person, ideally with their product in hand. Founders often decide on the spot."]
        }
      ]
    },

    "C-pro": {
      kicker: "Road C · Stage 3",
      title: "Prospecting",
      road: "C",
      tagline: "Vendors. Win back, then chain.",
      sections: [
        {
          title: "Win back last year's vendors",
          items: [
            "First call each one and ask \"why not again?\" (low sales, bad spot, high price, the trek to campus).",
            { t: "Fix by reason. If sales were low, offer:", sub: [
              "a lower fixed fee plus a small cut of sales",
              "a better spot near the night crowd",
              "prepaid food coupons sold to students before the fest, so sales are guaranteed"
            ] }
          ]
        },
        {
          title: "Lock in the happy vendor first",
          items: ["The sandwich and burger vendor: give her first pick of the best spot at the new price, before anyone else sees the list. She's the best chain starter."]
        },
        {
          title: "Restart the referral chain",
          items: [
            "It worked better than on-ground negotiation last Pragyan, but the old circle may be saturated.",
            "Start new seeds in fresh circles (gyms, coaching centres, clothing shops) and new towns (Udhampur, Kathua).",
            "Ask for 3 names **right after they sign**, when they're happiest.",
            "Give them a reason to refer: e.g. ₹1,000 off their stall per referred vendor who signs [amount VERIFY].",
            "**Super-connectors:** one market association president knows 50 shop owners, so crack that one person."
          ]
        },
        {
          title: "The \"president\" archetype",
          todo: true,
          items: [
            "An event organiser in Jammu and beyond (she). A first-ever deal of this kind for IIT Jammu.",
            "She may want status, future business (IIT Jammu as a client), a cut of the vendors she brings, or \"official vendor partner\" naming.",
            "TO-DO Find out which first, then match status inventory items to her."
          ]
        },
        {
          title: "New vendor sources",
          items: [
            "Top-rated Jammu places on Zomato and Swiggy.",
            "Home bakers and cafés on Instagram.",
            "Food streets and markets (e.g. Raghunath Bazaar).",
            "Vendors from nearby colleges' fests."
          ]
        },
        {
          title: "Zomato data isn't public",
          items: [
            "1 · a quick hostel survey (where do you order from, how often).",
            "2 · ask restaurants how many orders go to the IIT Jammu address.",
            "Pitch: \"You already get this many orders from us, so come meet all 5,000 in person.\""
          ]
        }
      ]
    },

    "C-out": {
      kicker: "Road C · Stage 4",
      title: "Outreach",
      road: "C",
      tagline: "In person, evenings, fixed prices.",
      includeOutreachCommon: true,
      sections: [
        {
          title: "In person",
          items: [
            "Ideally in the evening, when the owner is there.",
            "Bring a printed one-pager with the fixed package prices.",
            "Check their Zomato or Instagram presence first."
          ]
        },
        {
          title: "Weather",
          items: [
            "Early Feb in Jammu is cold and can rain at night.",
            "The cold helps hot tea, coffee, soup and Maggi stalls.",
            "Keep covered backup spots (rain plan in the vendor rules)."
          ]
        }
      ]
    },

    s5: {
      kicker: "Stage 5",
      title: "Negotiation & closing",
      tagline: "Floors, written yes, paid before setup.",
      sections: [
        {
          title: "Closing rules",
          todo: true,
          items: [
            "A **price floor per category**: the lowest a volunteer may agree to without the leader. TO-DO Set the floors.",
            "Every yes confirmed **in writing** on WhatsApp or email, the same day."
          ]
        },
        {
          title: "Payment rule (vendors)",
          items: ["Full payment **before setup**. No stall and no power until it's paid, or the booking is cancelled."]
        },
        {
          title: "Approvals and paperwork",
          items: ["Handled by the leader himself."]
        },
        {
          title: "Tactics",
          items: ["See the **Tactics** panel in the sidebar."]
        }
      ]
    },

    s6: {
      kicker: "Stage 6",
      title: "Fulfilment",
      tagline: "Every promise has an owner.",
      sections: [
        {
          title: "The moment a deal closes",
          items: ["Make a one-page checklist per sponsor (every promise, the owner, the date) and share it with the brand."]
        },
        {
          title: "During the fest",
          items: ["Collect proof live: stall photos with crowds, samples counted, story-view screenshots."]
        },
        {
          title: "Hand-off",
          items: [
            "Sponsorship's job ends at the signed deal.",
            "After that, vendors go to **one named event-management contact** (their number goes in the agreement): [Event-management contact](#whatsapp-link)."
          ]
        },
        {
          title: "The Scube and Polymer lesson",
          items: ["Fulfilment must stay with someone accountable, not top management."]
        }
      ]
    },

    s7: {
      kicker: "Stage 7",
      title: "Recap & renewal",
      tagline: "Proof, then next year's yes.",
      sections: [
        {
          title: "Recap report",
          items: [
            "Within a week of the fest: promised vs delivered, numbers, photos.",
            "Plus an **early-renewal offer** at this year's price if they sign by a set date."
          ]
        },
        {
          title: "Post-deal positioning",
          items: ["Handled by the leader himself."]
        },
        {
          title: "Not now",
          items: ["QR and conversion ROI tracking: not feasible for now."]
        },
        {
          title: "The return road",
          items: ["A thin road returns to Stage 1, so this year's data feeds next year."]
        }
      ]
    },

    warm: {
      kicker: "Shared",
      title: "Warm sources",
      tagline: "Feeds prospecting on every road.",
      sections: [
        {
          title: "Professors",
          items: [
            "1 · Email professors first.",
            "2 · Volunteers visit in person and build the contact list; the professor casually shares numbers and context.",
            "3 · Before each visit, check the professor's LinkedIn, funded projects, consulting and PhD students' placements, so the volunteer can ask \"do you know anyone at these 3 companies?\"",
            "4 · One fixed form: contact name, company, role, how the professor knows them, how warm the link is. Into one sheet the same day ([form](#form-professors)).",
            "5 · Always ask: \"Can we mention your name when we reach out?\"",
            "6 · Split professors among volunteers, finish all visits in 1 week, start with departments that have industry projects.",
            "7 · A short note from the dean backing the drive opens doors faster."
          ]
        },
        {
          title: "Placement cell",
          items: ["HR contacts of companies that hire from IIT Jammu. A fest stall is cheap employer branding for them."]
        },
        {
          title: "Past sponsors, other IITs' and fests' sponsors",
          items: ["They already have a college budget."]
        },
        {
          title: "Alumni",
          items: ["Early batches now working at companies."]
        },
        {
          title: "Hidden campus network",
          items: ["A 2-minute form to 1,600 students: does your family run a business, or work somewhere that might sponsor? ([form](#form-student-survey))"]
        },
        {
          title: "Staff bodies",
          items: ["E.g. C3I (Dabur came this way)."]
        },
        {
          title: "J&K reach",
          items: ["Industry associations per estate, District Industries Centres, chambers of commerce (Jammu, Kathua, Samba, Kashmir), JKEDI, J&K Trade Promotion Organisation, SIDCO [VERIFY names]."]
        }
      ]
    },

    side: {
      kicker: "Side track",
      title: "Design ↔ Sponsorship",
      tagline: "Every view is a deck number.",
      sections: [
        {
          title: "Start content now",
          items: ["Not in fest week. Every view becomes a number in the deck."]
        },
        {
          title: "Audit",
          items: ["Last year's Pragyan Instagram: find the 3 posts with the most reach and why they did well."]
        },
        {
          title: "Content calendar",
          items: ["In a sheet: 1 post or reel a day until the fest. Mix countdowns, event reveals, behind-the-scenes, \"why come\" reels and sponsor reveals."]
        },
        {
          title: "Templates",
          items: ["Canva or Figma templates per post type, so juniors produce posts without redesigning."]
        },
        {
          title: "Reels",
          items: ["Vertical, under 15 s, hook in the first second, CapCut with trending audio, 2 volunteers shooting daily."]
        },
        {
          title: "Every Sunday",
          items: ["Put the week's reach (Insights) into the sponsorship sheet. That's the live pitch number."]
        },
        {
          title: "Sponsor spots",
          items: ["Marked on the venue map and in every poster template before deals close."]
        },
        {
          title: "Aftermovie",
          items: ["One good shooter for all 3 days with a shot list (crowds, stalls at night, the stage, sponsor zones). It becomes next year's sales pitch."]
        },
        {
          title: "Identity",
          items: [
            "Brand kits already exist from Convoquer and the last Pragyan, so build on them.",
            "One strong visual identity across posters, stage and stalls fixes the \"below expectations\" complaint."
          ]
        }
      ]
    }
  },

  /* Shown at the end of every road's Outreach stage. */
  outreachCommon: {
    title: "Common outreach rules (all roads)",
    sections: [
      {
        title: "Pitch",
        items: [
          "Every pitch starts with **the brand's need**, not our banner.",
          "**Pitch email:** 5 lines. Who we are, why their brand specifically, what we offer, one number that proves it, and a 10-minute call request.",
          "**Deck:** about 8 slides, sent as a PDF **with a phone number on it** (it gets forwarded)."
        ]
      },
      {
        title: "Follow-up rhythm",
        items: [
          "First contact → follow-up after 3 days → another after a week → mark cold and log the reason in the objections bank.",
          "**\"Not right now\"** means \"ask me later\". Log the month they name and set a reminder (like Monster).",
          "**No reply** usually means the wrong person or a generic inbox. Fix it with signal lists and named decision-makers.",
          "**Send the automated 400 as background, and give the 30 signal-based targets real effort.**"
        ]
      },
      {
        title: "Volunteer scripts",
        todo: true,
        items: ["TO-DO One opening message per category, one call script, answers to the 5 most common objections."]
      }
    ]
  },

  /* ---------------------------------------------------------------
     SIDEBAR PANELS. Order here = order in the sidebar.
     type: "sections" (default) | "prompts" | "todo"
     --------------------------------------------------------------- */
  panels: [
    {
      id: "tactics",
      label: "Tactics",
      title: "Tactics",
      intro: "Negotiation, pricing, frameworks and pitch lessons.",
      sections: [
        {
          title: "Negotiation",
          items: [
            "**BATNA:** your best alternative if this deal fails",
            "**Anchoring:** say the first number, and make it high",
            "**Good cop, bad cop:** one pushes hard, one plays reasonable",
            "**ZOPA:** the range where both sides can agree",
            "**Flinch:** react visibly to their first offer",
            "**Silence:** stay quiet after an offer and let them fill the gap",
            "**Nibbling:** ask for one small extra at the close",
            "**Higher authority:** \"I need to check with the faculty in charge\"",
            "**Trade, never give:** every concession gets something back",
            "**Split the difference:** only when the midpoint suits you",
            "**Deadlines:** e.g. an early-bird price ending on a fixed date",
            "**Bracketing:** anchor so the middle lands on your target",
            "**Walk-away:** be genuinely ready to leave",
            "**Best for vendors:** fixed packages, deadlines, walk-away"
          ]
        },
        {
          title: "Pricing tactics",
          items: [
            "List power separately on the vendor rate card, then give it free as a concession instead of cutting the price",
            "Remove an item, never cut the price",
            "Put the top tier first, so everything after looks affordable. Mark the middle tier \"most chosen\"",
            "**Value matching:** price items against real ad rates (what reaching 5,000 students via Instagram ads would cost)"
          ]
        },
        {
          title: "Sales frameworks",
          items: [
            "**Tiered packages:** title, gold, silver, associate. The middle one is the one you want sold",
            "**Needs-first selling:** find their current problem first (hiring, a launch, entering North India)",
            "**Value matching:** a rupee value for every inventory item",
            "**Pipeline stages:** prospect → contacted → interested → negotiating → closed → fulfilled. Track where deals die",
            "**Metrics that matter:** reached a decision-maker → meeting → rupees closed (not contacts made)"
          ]
        },
        {
          title: "How top dealmakers think",
          items: [
            "Prepare the other side's win first: what does this person need to look good to their boss? Give them that story ready-made, with numbers",
            "Work in volume, build relationships before asking, record every conversation, treat every no as information"
          ]
        },
        {
          title: "Pitch practice lessons (from a mock pitch)",
          items: [
            "Swap claims (\"one of its kind\", \"no better alternative\") for one hard number",
            "Ask what they're pushing before you pitch. Then tie the offer to it",
            "Don't sound pushy (\"grab and go\"). Say \"a market you can't reach this cheaply anywhere else\"",
            "An instant yes means you priced too low",
            "Give a fixed sample number, not \"whatever you want\"",
            "Say \"hostels\" clearly, and promise night hours (e.g. 6 p.m. – 3 a.m.), not 24×7",
            "Never give a discount and an extra together. Trade",
            "Raising a price mid-deal is risky, so back it with what the extra buys",
            "No overclaims (\"lifetime\" → \"first in line to renew next year\")",
            "State the price, then stop talking"
          ]
        }
      ]
    },

    {
      id: "prompts",
      label: "Prompts",
      title: "Prompts",
      type: "prompts",
      intro: "Verify every name and link yourself, since research tools sometimes invent sources.",
      prompts: [
        {
          title: "Prompt 1 · Signal-based company finder",
          when: "Run once per category.",
          text: `You are a sponsorship research analyst for Pragyan 2026, the annual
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
on why.`,
          notes: [
            "**Local J&K brands:** replace signals 1 and 3 with \"active on Instagram with Jammu or Kashmir hashtags\" and \"seen at local exhibitions or trade fairs\".",
            "**Startups:** add a column \"founder's LinkedIn or X handle\"."
          ]
        },
        {
          title: "Prompt 2 · Cross-fest sponsor mining",
          when: "[VERIFY the fest names before running]",
          text: `You are a sponsorship research analyst for Pragyan 2026, the techno-cultural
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
  those through friends at those colleges.`
        },
        {
          title: "Prompt 3 · J&K industry map",
          text: `You are a sponsorship research analyst for Pragyan 2026, IIT Jammu's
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

Then list the 10 best first approaches, with one line each.`
        },
        {
          title: "Prompt 4 · Brochure brief for the design team",
          text: `Design an 8-page sponsorship brochure for Pragyan 2026, IIT Jammu.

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
about a minute. Export as PDF with the contact number on every page.`
        }
      ]
    },

    {
      id: "sheet",
      label: "Data sheet",
      title: "Data sheet",
      intro: "Real data lives in Google Workspace. The board is the map, not the database.",
      sections: [
        {
          title: "Master sheet",
          items: ["[Open the master Google Sheet](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit)"]
        },
        {
          title: "Planned tabs",
          items: [
            "[Targets (with signals)](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=0)",
            "[Contacts](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=1037205855)",
            "[Professors](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=973729173)",
            "[Vendors](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=1830548934)",
            "[Past sponsors](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=1660015824)",
            "[Objections bank](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=1217437594)",
            "[Reach (weekly)](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=1986871808)",
            "[Deals pipeline](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=1859395703)",
            "[Dashboard](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=889275225)"
          ]
        },
        {
          title: "Forms (one per job)",
          items: [
            "[Past sponsor records](#form-past-sponsors)",
            "[Professor contacts](#form-professors)",
            "[Vendor feedback calls](#form-vendor-feedback)",
            "[Student survey: food orders & family businesses](#form-student-survey)"
          ]
        },
        {
          title: "Objections bank",
          items: ["Lives in the contacts sheet: every no is logged with its reason and the answer that worked."]
        }
      ]
    },

    {
      id: "contacts",
      label: "Contacts",
      title: "Contacts list",
      intro: "The contacts live in the master sheet.",
      sections: [
        {
          title: "Contacts",
          items: ["[Contacts tab in the master sheet](https://docs.google.com/spreadsheets/d/1gxJgG_JWF1hzy_UDSU-JqcVse1J3tNBhtyeFk3LeJZI/edit#gid=1037205855)"]
        }
      ]
    },

    {
      id: "todo",
      label: "To-do",
      title: "To-do",
      type: "todo",
      intro: "Ticks are saved in this browser only.",
      groups: [
        {
          title: "First",
          highlight: true,
          items: [
            { t: "**Get the complete event plan from the supervisors, then build the inventory list.** Ask them, in short:", stage: ["s1"], sub: [
              "each event + day + time + venue",
              "expected crowd per event",
              "stage and screens",
              "stall spots, count, power points",
              "night events",
              "guests and celebrities",
              "school open day and prototyping event plans",
              "social media plan",
              "rain backup venues",
              "anything already promised to anyone"
            ] }
          ]
        },
        {
          title: "Others",
          items: [
            { t: "Ask this year's coordinators what new things they're bringing", stage: ["s1"] },
            { t: "Make the inventory list (every sellable space, screen, wall, event)", stage: ["s1"] },
            { t: "Build the status inventory and match it to the \"president\" event organiser, after finding out what she wants (status, business or a cut)", stage: ["s2", "C-pro"] },
            { t: "Make sponsor rules: one set for corporate sponsors, one for vendors (vendors are critical)", stage: ["s5"] },
            { t: "Find which professors and departments have the most industry projects or consulting work", stage: ["warm"] },
            { t: "Contact Monster about 1 month before Pragyan (early January)", stage: ["A-pro"] },
            { t: "Ask the team and professors whether they have family or contacts in Kathua, Samba or Srinagar", stage: ["warm"] },
            { t: "Set price floors per category", stage: ["s5"] },
            { t: "Write volunteer scripts (opening message per category, call script, top 5 objection answers)", stage: ["A-out", "B-out", "C-out"] },
            { t: "Run Prompts 1, 2, 3 and verify the results", stage: ["s1", "A-pro", "B-pro"] },
            { t: "Call last year's vendors: \"why not again?\"", stage: ["C-pro"] },
            { t: "Thank-you note with photos to ICICI and Shiv Naresh, then a different-budget pitch", stage: ["A-out"] },
            { t: "Make-good offer to Scube and Polymer", stage: ["A-out"] }
          ]
        },
        {
          title: "Parked on purpose (later)",
          parked: true,
          items: ["Money target", "Week-by-week timeline", "Paperwork and approvals (the leader handles these)"]
        }
      ]
    },

    {
      id: "downloads",
      label: "Downloads",
      title: "Downloads",
      type: "downloads",
      intro: "Every file opens your browser's print window. Pick **Save as PDF**. All files carry the iamsonu7 watermark, except the sponsor pitch brochure."
    },

    {
      id: "vocab",
      label: "Vocabulary",
      title: "Vocabulary",
      sections: [
        {
          title: "Terms",
          open: true,
          items: [
            "**Rights holder:** us. We own the event and sell its rights",
            "**Inventory:** everything we can sell",
            "**Activation:** the brand does something live (sampling, contest, demo), not just a logo",
            "**In-kind / value-in-kind / barter:** goods instead of cash (e.g. Dabur's drinks). Put a rupee value on it and count it",
            "**Rights fee:** the cash part of a deal",
            "**Title sponsor:** the top slot, \"Pragyan presented by X\"",
            "**Category exclusivity:** only one brand per category, priced higher",
            "**Rate card:** a fixed price list of packages",
            "**Deliverables:** everything we promise",
            "**Fulfilment:** delivering all of it",
            "**Recap report:** proof and numbers after the fest",
            "**Renewal / renewal rate:** sponsors coming back. That's the real money",
            "**ZOPA, BATNA, anchoring:** see Tactics",
            "**CRM:** a smart contact list for deals. Every company is a card moving through pipeline stages (HubSpot free CRM, Airtable, Notion, or Sheets + Apps Script)"
          ]
        }
      ]
    },

    {
      id: "rules",
      label: "Rules",
      title: "Rules",
      intro: "Vendor and corporate.",
      sections: [
        {
          title: "Vendor rules (critical, after the sports fest chaos)",
          items: [
            "**What a stall includes, exactly:** size, one power point with a fixed load, one table, timings, location. Anything extra costs extra or isn't available.",
            "**Full payment before setup.** No stall and no power until paid, or the booking is cancelled.",
            "After signing, vendors contact **one named event-management person** (number in the agreement), not sponsorship.",
            "**Rain plan:** where stalls move if it rains.",
            "TO-DO More to be added."
          ]
        },
        {
          title: "Corporate sponsor rules",
          todo: true,
          items: ["TO-DO To be written: deliverables list, payment terms, approval of brand material, brand-fit no-list."]
        },
        {
          title: "Brand fit, the no-list",
          items: ["Tobacco, alcohol, betting and gambling apps."]
        }
      ]
    },

    {
      id: "team",
      label: "Team",
      title: "Team & owners",
      intro: "No names in v1. Placeholders only.",
      sections: [
        {
          title: "Roles",
          open: true,
          items: [
            "**Leader:** overall, big negotiations, professor relationships, design and creative director",
            "**`[Vendor lead]`:** Vendors road · [WhatsApp](#whatsapp-link)",
            "**`[Design-to-sponsorship coordinator]`:** links design with sponsors, also owns Startups and local brands · [WhatsApp](#whatsapp-link)",
            "**`[Company outreach and automation lead]`:** Big brands road, scripts and automations · [WhatsApp](#whatsapp-link)",
            "**`[Professor coordination and data/context lead]`:** warm sources, master sheet · [WhatsApp](#whatsapp-link)"
          ]
        },
        {
          title: "How volunteers work",
          items: [
            "About 10 people in total.",
            "Volunteers are beginners and need near spoon-fed instructions: scripts, fixed daily targets (e.g. 10 contacts each), one-page checklists per visit."
          ]
        }
      ]
    },

    {
      id: "parking",
      label: "Parking lot",
      title: "Parking lot",
      intro: "Gray-area ideas.",
      sections: [
        {
          title: "Parked",
          open: true,
          items: [
            "**Testimonials:** optional. Try vendors, and companies about other fests too",
            "**\"Special place\" idea for first-time local brands:** make them feel exclusive and connect real industry with the fest. Needs a better name than \"founding partner\". **Ask the leader before finalising.**",
            "**Café brand trial at Pragyan** (permanent outlet not feasible)",
            "**Turning the system into a product for other fests:** dropped for now"
          ]
        },
        {
          title: "Dropped",
          items: ["Volunteer leaderboard", "QR/ROI conversion tracking"]
        }
      ]
    }
  ],

  /* ---------------------------------------------------------------
     THE GUIDE (mascot). Pre-written lines, no AI.
     {name} = meta.leader, {days} = days to the fest, {left} = open to-do tasks.
     Rumi is a baddie: casual, cheeky, Indian memes, the odd swear. She uses
     the leader's name now and then, never "master", never in every line.
     --------------------------------------------------------------- */
  guide: {
    name: "Rumi",
    /* start screen */
    intro: "should we go? i'm getting bored.",
    introGo: "finally. let's go.",
    /* The brief between the start screen and the board. She does a split
       across two boxes and says this. The only place she is "Baddie Rumi".
       One caption per line, about 50 words in all. */
    brief: [
      "yo. i'm Baddie Rumi.",
      "someone here loves animals way too much, so now i run this place.",
      "this is the Pragyan 2026 sponsorship command room.",
      "every step, from research to the signed deal.",
      "click any box, i'll run over and open it.",
      "tick your tasks. no excuses.",
      "picture abhi baaki hai. let's fucking go."
    ],
    briefSkip: "skip",
    landing: [
      "okay, stage 1 first. don't argue.",
      "start here. trust the process.",
      "{name}, stage 1. homework time, no shortcuts."
    ],
    nodes: {
      s1: "homework first. the inventory list is still open, damn it.",
      s2: "prices live here. anchor high, always.",
      "A-pro": "big brands. monster hunting starts in january.",
      "A-out": "warm intro first, deck the same day. bas.",
      "B-pro": "startups. incubators are pure gold.",
      "B-out": "dm the founder. short. no essays.",
      "C-pro": "vendors! the sandwich lady goes first.",
      "C-out": "go in the evening. that's when owners are in.",
      s5: "no price floors yet? shit. fix that, {name}.",
      s6: "one checklist per sponsor. promises kept.",
      s7: "recap fast. renewals are the real paisa.",
      warm: "professors first. give them one week.",
      side: "post daily. log the reach on sundays."
    },
    panels: {
      tactics: "say the price, then shut up. they'll talk.",
      prompts: "copy, paste, then check every damn link.",
      sheet: "these links are fake. add the real ones.",
      contacts: "empty. for now.",
      todo: "{left} left. top one first.",
      downloads: "save as pdf. i'll stamp it.",
      vocab: "fancy sponsor words. easy peasy.",
      rules: "payment first, setup after. non-negotiable.",
      team: "no names yet. squad loading...",
      parking: "ideas on hold. not dead."
    },
    tips: [
      "instant yes? we priced too low. shit.",
      "trade, don't give. ever.",
      "'not now' means later. note the month.",
      "no reply? wrong person. move on.",
      "discount or extra. never both.",
      "one hard number beats big claims.",
      "follow up in 3 days. politely-ish.",
      "paisa hi paisa hoga. trust me.",
      "how's the josh? high, sir!",
      "kya baat hai. look at us, working.",
      "rasode mein kaun tha? me. it was me.",
      "small cat, big boss energy.",
      "whoever drew this map has good taste. in cats too."
    ],
    arrive: ["here?", "comfy as fuck.", "mrrp. now what?", "nice view.", "aisa kya? okay."],
    opening: ["got it!", "on it.", "opening. hold your horses."],
    nudge: [
      "psst. this one's still waiting.",
      "this one has to-dos. just saying.",
      "utha le re baba... or finish this one.",
      "{name}, this one. come on."
    ],
    /* angry mood: poke her too much, or drag her around the map too fast */
    angry: [
      "bro. stop poking me.",
      "touch me one more time. i dare you.",
      "kya hai?! i'm working here.",
      "shit, chill. i'm a cat, not a button.",
      "mood off. don't talk to me."
    ],
    angryMove: [
      "stop dragging me around, damn it.",
      "i'm not your uber. chill.",
      "bas! one place at a time."
    ],
    calm: ["okay. i'm fine. we're fine.", "...sorry. hangry.", "fine. back to work."],
    wake: "huh? i'm up. damn.",
    taskDone: ["nice. {left} to go.", "done! {left} left. kya baat hai.", "holy shit, progress.", "proud of you, {name}. {left} left."],
    allDone: "all done?! fuck yeah. treats now.",
    taskUndone: "back on the list. happens.",
    copied: "copied!",
    placeholder: "fake link. add the real one.",
    pdf: "save as pdf. stamped it.",
    pitch: "no watermark on this one. it's for sponsors.",
    back: "back to the map."
  },

  /* ---------------------------------------------------------------
     SPONSOR PITCH BROCHURE (goes outside the team, no watermark).
     Facts only from the brief. Replace phone and email before sending.
     --------------------------------------------------------------- */
  pitch: {
    phone: "[Phone number]",
    email: "[Email]",
    contact: "Sponsorship team · Pragyan 2026",
    cover: {
      kicker: "IIT Jammu · first week of February 2027",
      title: "Pragyan 2026",
      line: "The gateway to J&K's young consumers."
    },
    hook: {
      big: "The only IIT",
      label: "in Jammu & Kashmir",
      text: "Local universities can only offer J&K students. Pragyan brings students from every state in India to one place: a pan-India sample inside J&K."
    },
    audience: {
      big: "5,000",
      label: "footfall over 3 days",
      points: [
        "1,600+ students live on campus",
        "Young, educated, mostly engineering students",
        "From every state in India"
      ]
    },
    night: {
      big: "2 a.m.",
      label: "and the campus is still buying",
      text: "Students stay up till about 2 a.m. Maggi and energy drinks are the top night purchases. Your stall sits near the hostels through the night hours."
    },
    gets: {
      title: "What your brand gets",
      items: [
        "An activation stall: sampling, contests, demos",
        "Main stage branding",
        "Reels and stories on the Pragyan pages",
        "A named event or hackathon track with your own problem statement",
        "A short survey at your stall on what J&K students buy",
        "Hiring visibility with engineering talent",
        "A post-fest recap report with numbers and photos"
      ]
    },
    tiers: [
      { name: "Title partner", for: "National brands", price: "₹3.5L", items: [
        "Title naming: \"Pragyan presented by you\"", "Main stage branding", "Activation stall, all 3 nights",
        "Reels and stories integration", "Goodie bag inserts", "Post-fest recap report"] },
      { name: "Startup partner", for: "Startups and D2C brands", price: "₹75k", featured: true, items: [
        "Your name on a hackathon track or event", "Stall", "Reels and stories",
        "Sign-up or survey drive at your stall", "Logo on posters"] },
      { name: "Local partner", for: "J&K businesses and food brands", price: "₹24k", items: [
        "Prime stall spot for 3 days", "Power and setup", "Stage announcements", "Poster mention"] }
    ],
    past: {
      title: "Brands that have backed IIT Jammu events",
      names: ["Dabur", "ICICI Bank", "Shiv Naresh"],
      note: "In cash and in kind."
    },
    cta: {
      big: "10 minutes.",
      text: "That's all we ask for a first call. We'll come with a plan built around what your brand is pushing right now."
    },
    checks: [
      "Replace the phone number and email in js/content.js (pitch.phone, pitch.email).",
      "Confirm the past sponsors may be named. [VERIFY]",
      "Confirm the prices against last year's data. [VERIFY]"
    ]
  }
};
