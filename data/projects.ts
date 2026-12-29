import type { Project } from "@/types";

// Showcase: Evan's homepage three (mondaugen, elvis, reactor-sim), then the
// employer-facing apps (ragnarok, daltrey, homestar), the geography explorers,
// then the rest, with games last. `showcase` sets the lead
// set's order; array order sets "More projects". Copy follows Evan's house style:
// em-dash-free.
export const projects: Project[] = [
  {
    id: "ragnarok",
    title: "Ragnarok: A Marketing Department in Software",
    description:
      "A self-hostable marketing workspace that plans, writes, ships, and measures campaigns for simulated businesses: a credit-card bank and two landscaping firms. It builds in the parts real marketing teams fight over: compliance review, A/B tests and bandits, budget gates, audience exclusion rules, and a hand-off to a CRM.",
    tech: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "Jinja", "Railway"],
    demo: "https://ragnarok-demo.evanappel.me/",
    method:
      "Claude Code through the ROCRLL loop: tests first, review findings adjudicated in a decision log, and CI running lint, typecheck, and the full suite, plus a cold-clone check.",
    proves:
      "Turning a regulated, multi-tenant business domain into a tested end-to-end system, from audience selection through compliance, delivery, measured results, and CRM write-back.",
    detail:
      "Ragnarok does a marketing department's job in software. A campaign starts with an audience, runs through a legal-first exclusion waterfall and a risk tier, routes the offer, checks it against the budget, ships, measures its A/B result, and writes the outcome back to a CRM. The domain is modeled on real rules (advisory, not legally reviewed): Reg Z disclosures, contact-consent exclusions, and fair-lending guardrails for the card bank, door hangers and Nextdoor drops for the landscapers. Everything runs on seeded synthetic businesses, so the whole system rebuilds the same way from a cold clone. The public demo is a read-only tour of the two landscaping firms.",
    honestNote:
      "What is real: milestones M0 through M11 are merged (one backlog item open, and a split into three apps is planned), with per-user logins, a Postgres deployment, and the public demo. Where it stops: every customer, send, and CRM org is simulated, and the language-model features run on a deterministic stand-in in deployment until a security review clears real model calls. It is a working tool, and the repo is private.",
    roleTags: ["Full-Stack", "Analytics Engineering"],
    featured: true,
    showcase: 4,
    screenshot: "/assets/screenshots/ragnarok.png",
  },
  {
    id: "daltrey",
    title: "daltrey: Public RFP Triage",
    description:
      "A research tool that pulls US local-government requests for proposals from open-data feeds, has a language model score each one for fit and for whether software could deliver it, and clusters similar requests across cities so a need that repeats becomes visible. A person makes every call.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Claude Haiku", "fastembed", "scikit-learn", "Railway"],
    demo: "https://daltrey-demo.evanappel.me/",
    method:
      "With market research by Jim Riley. Claude Code through the ROCRLL loop: tests first against recorded fixtures, an adversarial review on every pull request, and every trade-off logged in a decision record.",
    proves:
      "A cost-governed language-model pipeline that ran in production: ingest, dedupe, model scoring, embedding clustering, and human review, with spend estimated before it happens.",
    detail:
      "daltrey ingests requests for proposals from local-government open-data feeds (four in production, with two more wired in just before it was archived), normalizes and dedupes them, and asks Claude Haiku to score each one against a versioned capability profile. A local embedding model then clusters similar requests across jurisdictions, so the same records portal requested in three cities would show up as one cluster. Every stage is idempotent and can be rerun on its own, every score records the model and a hash of the prompt behind it, and spend is estimated before a run: the full backfill was priced at about $7.30 for 2,753 listings before it was approved. People make every in, out, or watch decision. The public demo runs on invented listings, so triage clicks work but nothing real is shown.",
    honestNote:
      "What is real: ingest, scoring, and clustering ran in production, producing 2,739 assessments and 14 clusters, 7 of them spanning more than one jurisdiction. Where it stopped: the later phases (briefs, outreach drafts, prototypes) were never built, and the project was archived on 2026-11-01. Jim Riley contributed the market research, and the repo is private.",
    roleTags: ["AI Engineering", "Data Engineering"],
    featured: true,
    showcase: 5,
    screenshot: "/assets/screenshots/daltrey.png",
  },
  {
    id: "homestar",
    title: "Homestar: Las Vegas Site Selection",
    description:
      "Site-selection reports for the Las Vegas metro. Give it a business type and a few candidate addresses, and it builds a trade area around each, scores them on demographics, competition, traffic, and zoning from public data, and ranks them in a report where every score traces back to its inputs.",
    tech: ["Python", "dbt", "DuckDB", "Streamlit", "PyDeck", "Valhalla", "Railway"],
    demo: "https://homestar-demo.evanappel.me/",
    method:
      "Claude Code, test-first, every modeling choice signed off and merged through pull requests, with CI that builds the dbt warehouse from seeds and runs its data tests without any keys.",
    proves:
      "A multi-source public-data warehouse turned into a decision product whose scores can be defended line by line.",
    detail:
      "Homestar answers the question a small business asks before signing a lease: which of these sites is best? It draws trade areas as 1, 3, and 5 mile rings or as 5, 10, and 15 minute drive times from a self-hosted routing engine, then scores each site from Census, employment, OpenStreetMap, traffic count, transit, and county zoning data, all free public sources (only Census needs a free key). Every composite score breaks down into raw value, percentile against the metro, direction, weight, and contribution, and the contributions add up to the score. Missing data is excluded and the weights rebalanced rather than counted as zero, and the retail profiles' default weights follow published site-selection research. The demo is a fixed study: a comic shop choosing a second location among three Las Vegas sites.",
    honestNote:
      "What is real: all four signal families score on real public data, with drive-time trade areas, six business profiles, a weight-sensitivity analysis, and the demo deployed. Where it stops: rent is left out because there is no free feed, zoning covers Clark County and the City of Las Vegas only, and orthodontist competitor counts are a floor because OpenStreetMap tagging is incomplete. The repo is private.",
    roleTags: ["Analytics Engineering", "Data Engineering"],
    featured: true,
    showcase: 6,
    screenshot: "/assets/screenshots/homestar.png",
  },
  {
    id: "guzzolene",
    title: "Guzzolene: Gas Economics Tracker",
    description:
      "Tracks personal gas purchase history for a Mazda 3 Sport to see whether fuel economy has measurably changed, and to put price swings in the context of geopolitical events. Plots cost per mile overlaid with WTI crude oil prices.",
    tech: ["Python", "Jupyter", "pandas", "Matplotlib"],
    github: "https://github.com/EvanWAppel/guzzolene",
    live: "https://guzzo-lene.com/",
    demo: "https://guzzo-lene.com/demo",
    method:
      "Built with Claude Code on the RECL loop, with pytest guarding the data and the pipeline. Public on GitHub.",
    proves:
      "Turning a personal logbook into analysis, plotting real fuel-economy and price data against world events and WTI crude oil.",
    detail:
      "Guzzolene is a personal fuel journal: over two hundred fill-ups for one Mazda 3 Sport, logged since 2018 and turned into a running read on the cost of driving. It plots price per gallon over time with real world events marked on the timeline, average fill-up cost and gallons per fill-up, and cost per mile set against WTI crude oil prices. The point is context. A single tank means little, but years of them, lined up against the wider economy, tell a story about the road and the world beyond the pump.",
    honestNote:
      "What is real: the data is my own driving record going back to 2018, and every chart is drawn from it. Where it is narrow: it is one car and one driver by design, a personal journal rather than a general fuel-tracking product.",
    roleTags: ["Data Engineering"],
    featured: true,
    showcase: 13,
    screenshot: "/assets/screenshots/guzzolene.gif",
    logo: "/assets/logos/projects/guzzolene.svg",
  },
  {
    id: "portfolio",
    title: "enki: Personal Website",
    description:
      "This site: a clean, data-driven portfolio built with Next.js App Router, Tailwind CSS v4, and TypeScript. Zero-config Vercel deployment.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    github: "https://github.com/EvanWAppel/enki",
    live: "https://evanappel.me/",
    method:
      "Designed and shipped with agentic tooling, with Vitest holding the components steady. Public.",
    proves:
      "A fast, accessible, data-driven site where every project, resume, and essay is one typed record rendered by shared components.",
    detail:
      "enki is this website: a clean, editorial portfolio built with the Next.js App Router, Tailwind CSS, and TypeScript, deployed on Vercel. Everything on it is data-driven. Projects, resumes, writing, and the how-I-work page are typed records in one place, rendered by shared components, so adding or reordering a project is a one-line change and the whole site stays consistent. Vitest holds the components and the data shape steady. It is designed to load fast, read well in light or dark mode, and get out of the way of the work it presents.",
    honestNote:
      "What is real: the site is live, the content is genuinely data-driven, and the component and data tests run in CI. Where it is modest: it is a personal site, so the scope is my own material rather than a general-purpose CMS.",
    roleTags: ["Full-Stack"],
    featured: true,
    showcase: 15,
    screenshot: "/assets/screenshots/portfolio.gif",
    logo: "/assets/logos/projects/enki.svg",
  },
  {
    id: "mccoy",
    title: "McCoy: Spotify Listening Dashboard",
    description:
      "A personal Spotify listening-habits dashboard with a DJ-style record-flipping playlist builder. Visualizes weekly listening trends and turns them into new playlists.",
    tech: ["Python", "Plotly Dash", "Spotify API", "Railway"],
    github: "https://github.com/EvanWAppel/mccoy",
    live: "https://mccoy.evanappel.me/",
    method:
      "Claude Code with external-API integration (Spotify), tested end to end.",
    proves:
      "External-API integration end to end, from an OAuth data pipeline to weekly snapshots and a live dashboard.",
    detail:
      "McCoy is a personal Spotify listening dashboard with a DJ-style, record-flipping playlist builder. It captures my real listening data on a weekly snapshot pipeline, visualizes the trends, and turns them into new playlists. It is my end-to-end external-API project: OAuth, a scheduled data pull, storage, and a live front end, tested through.",
    honestNote:
      "What is real: the OAuth integration, the weekly snapshots, and the live dashboard run on my own listening data. Where I was learning: it is single-user by design, built for one account rather than hardened for many.",
    roleTags: ["Full-Stack", "Forward Deployed"],
    featured: true,
    showcase: 10,
    screenshot: "/assets/screenshots/mccoy.gif",
    logo: "/assets/logos/projects/mccoy.png",
  },
  {
    id: "olympic",
    title: "Olympic: Health Tracker",
    description:
      "A personal health-tracking app that ingests data from multiple sources, including ResMed/CPAP therapy data, into one unified dashboard.",
    tech: ["Next.js", "TypeScript"],
    github: "https://github.com/EvanWAppel/olympic",
    live: "https://olympic.evanappel.me/",
    method:
      "Claude Code, multi-source data ingestion and visualization, verification-first.",
    proves:
      "A single dashboard that unifies several personal health sources into daily and weekly trends, streaks, and personal records.",
    detail:
      "Olympic is a personal health tracker that pulls several sources into one dashboard: a treadmill log, daily steps, weekly miles, and workout history. It shows the day's progress against a step goal, a streak of goal-hitting days, year-to-date miles, and charts for daily steps and weekly mileage, alongside personal records. The idea is a single, honest place to see whether the habits are actually moving, built on my own real data rather than a marketing dashboard.",
    honestNote:
      "What is real: it runs on my own multi-source health data, and the charts, streaks, and records are live. Where I was learning: it is single-user by design, built for my own tracking rather than hardened for many accounts.",
    roleTags: ["Full-Stack"],
    featured: true,
    showcase: 14,
    screenshot: "/assets/screenshots/olympic.gif",
    logo: "/assets/logos/projects/olympic.png",
  },
  {
    id: "elvis",
    title: "Elvis: dbt + DuckDB Portfolio",
    description:
      "Named after Las Vegas's most recognizable figure, this project explores free datasets about the Las Vegas Valley using dbt and DuckDB, surfaced through a Streamlit app. Built to learn analytics-engineering patterns: modular transformations, testing, and dimensional modeling.",
    tech: ["dbt", "DuckDB", "Streamlit", "SQL", "Python", "Railway"],
    github: "https://github.com/EvanWAppel/elvis",
    live: "https://elvis.evanappel.me/",
    method:
      "Claude Code, analytics-engineering patterns, with dbt tests on every model.",
    proves:
      "Production analytics engineering, an extract, load, model, test, and serve pipeline run the way a data team runs it.",
    detail:
      "Elvis takes free open data about the Las Vegas Valley, loads it into a DuckDB warehouse, models it with dbt, and serves it through a Streamlit app. Every number on every page is a dbt model queried live, so the whole thing runs on the same extract, load, model, test, and serve workflow a data team uses in production. I built it to learn analytics-engineering patterns by shipping them end to end: modular transformations, a test on every model, and dimensional modeling.",
    honestNote:
      "What is real: the pipeline runs, every model is tested, and the app is live. Where I was learning: this is portfolio work built to practice dbt patterns, not a system with production traffic behind it.",
    roleTags: ["Analytics Engineering", "Data Engineering"],
    featured: true,
    showcase: 2,
    screenshot: "/assets/screenshots/elvis.gif",
    logo: "/assets/logos/projects/elvis.svg",
  },
  {
    id: "groening",
    title: "Groening: Portland Open-Data Explorer",
    description:
      "An interactive, multi-page explorer over free public datasets about the Portland, OR metro (Multnomah, Washington, and Clackamas counties), surfaced as maps, charts, and searchable tables. A Portland port of Elvis: same architecture, a DuckDB warehouse modeled with dbt, different city.",
    tech: ["dbt", "DuckDB", "Streamlit", "Altair", "PyDeck", "Railway"],
    github: "https://github.com/EvanWAppel/groening",
    live: "https://groening.evanappel.me/",
    method:
      "Claude Code, a reproducible ELT-plus-dbt warehouse baked at build time, with the city-specific config isolated to one file.",
    proves:
      "A reproducible dbt warehouse baked fresh at build time, with the city-specific config isolated to one file.",
    detail:
      "Groening is a Portland port of Elvis: the same architecture, a DuckDB warehouse modeled with dbt, aimed at free public data for the Portland metro across Multnomah, Washington, and Clackamas counties. The design goal was reproducibility. The warehouse is baked fresh at build time, and everything city-specific is isolated to a single config file, so pointing the whole thing at a new city is a small, contained change.",
    honestNote:
      "What is real: the build is reproducible, and the config isolation actually holds, which is the point I was testing. Where I was learning: it reuses the Elvis pattern deliberately, so the novelty is in the portability, not a from-scratch design.",
    roleTags: ["Analytics Engineering", "Forward Deployed"],
    featured: true,
    showcase: 8,
    screenshot: "/assets/screenshots/groening.gif",
    // No graphical logo in repo yet; the card leads with the screenshot.
  },
  {
    id: "robbins",
    title: "Robbins: Seattle Open-Data Explorer",
    description:
      "An interactive, multi-page explorer over free public datasets about the Seattle metro (King County core, extending to Pierce and Snohomish), presented as maps, trends, and searchable tables. Ingests two access patterns, Socrata's SODA API and ArcGIS FeatureServers, into a DuckDB warehouse modeled with dbt.",
    tech: ["dbt", "DuckDB", "Streamlit", "Altair", "PyDeck", "Railway"],
    github: "https://github.com/EvanWAppel/robbins",
    live: "https://robbins.evanappel.me/",
    method:
      "Claude Code, multi-source ingestion across two public-data APIs, warehouse baked fresh on every deploy.",
    proves:
      "Multi-source ingestion and dimensional modeling, pulling two public-data APIs into one tested warehouse.",
    detail:
      "Robbins is a multi-page explorer over public data about the Seattle metro, from the King County core out to Pierce and Snohomish. The interesting part is ingestion: it pulls from two different access patterns, Socrata's SODA API and ArcGIS FeatureServers, and lands both in a DuckDB warehouse modeled with dbt. It is the same architecture as Elvis, pointed at a harder data-sourcing problem.",
    honestNote:
      "What is real: both ingestion paths work, and the warehouse is modeled and tested. Where I was learning: it is a portfolio build, so the emphasis is on covering the ingestion patterns cleanly rather than on scale.",
    roleTags: ["Analytics Engineering", "Data Engineering"],
    featured: true,
    showcase: 7,
    screenshot: "/assets/screenshots/robbins.gif",
    // No graphical logo in repo yet; the card leads with the screenshot.
  },
  {
    id: "spooky",
    title: "Spooky: X-Files Episode Explorer",
    description:
      "An episode data explorer for The X-Files, built around the fact that nobody agrees which episodes are 'mythology.' It stores three sources' verdicts per episode, derives a defensible label by vote, and renders the disagreement as a first-class feature with contested-episode badges and per-source breakdowns.",
    tech: ["Python", "Plotly Dash", "pandas", "Railway"],
    github: "https://github.com/EvanWAppel/spooky",
    live: "https://spooky.evanappel.me/",
    method:
      "Claude Code with TDD against recorded API payloads, plus legal-shape and provenance tests in CI.",
    proves:
      "Test-driven data work, with recorded-payload TDD plus provenance and legal-shape checks running in CI.",
    detail:
      "Spooky is an episode data explorer for The X-Files, built around the fact that nobody agrees which episodes count as 'mythology.' Instead of picking a side, it stores three sources' verdicts per episode, derives a defensible label by vote, and renders the disagreement itself as a feature, with contested-episode badges and per-source breakdowns. It was an exercise in modeling provenance honestly rather than flattening it away.",
    honestNote:
      "What is real: the provenance model, the vote logic, and the tests, built with TDD against recorded API payloads plus legal-shape and provenance checks in CI. Where I was learning: the subject is deliberately low-stakes so I could focus on the data-modeling and testing ideas.",
    roleTags: ["Data Engineering", "Developer Advocacy"],
    featured: true,
    showcase: 11,
    screenshot: "/assets/screenshots/spooky.gif",
    logo: "/assets/logos/projects/spooky.svg",
  },
  {
    id: "benten",
    title: "Benten: Music Workshop",
    description:
      "A personal music workshop named after the Japanese goddess of music: practice logs, theory notes, a riff library, and composition sketches, paired with an interactive app for playing chord progressions on a fretboard, recording and overdubbing takes, building effect chains, and searching tabs. Everything it writes stays clean, hand-editable Markdown.",
    tech: ["Python", "JavaScript", "Web Audio API", "Node", "Railway"],
    github: "https://github.com/EvanWAppel/benten",
    demo: "https://benten.evanappel.me/",
    method:
      "Claude Code, logic tested first with pytest and Node, then the interface, then a full walk through in a real browser.",
    proves:
      "An interactive full-stack build, Web Audio in the browser with logic tested first in pytest and Node.",
    detail:
      "Benten is a personal music workshop named after the Japanese goddess of music. Alongside practice logs, theory notes, and a riff library kept as clean Markdown, it has an interactive app for playing chord progressions on a fretboard, recording and overdubbing takes, building effect chains, and searching tabs, all in the browser with the Web Audio API. I built the logic first and tested it, then the interface, then walked the whole thing through in a real browser.",
    honestNote:
      "What is real: the audio tools work in the browser, and the logic is tested first in pytest and Node. Where I was learning: it is a personal tool built for how I practice, so it favors my own workflow over general-purpose polish.",
    roleTags: ["Full-Stack", "Developer Advocacy"],
    featured: true,
    showcase: 12,
    screenshot: "/assets/screenshots/benten.gif",
    // No graphical logo in repo yet; the card leads with the screenshot.
  },
  {
    id: "bourdain",
    title: "Bourdain: Attention-Budget Meal Planner",
    description:
      "A meal planner and recipe box that plans the week's dinners around an attention budget: how many minutes of a recipe need you hands-on, nearby, or just within earshot. It also builds lunches from leftovers, keeps a coffee journal, and makes one grocery list per trip to check off on a phone.",
    tech: ["Python", "FastAPI", "Jinja", "SQLite", "Cloudflare Access", "Railway"],
    demo: "https://bourdain-demo.evanappel.me/",
    method:
      "Claude Code through the ROCRLL loop: tests first, an adversarial review on every merge, and CI running lint, typecheck, and the suite on every pull request.",
    proves:
      "Turning a fuzzy everyday problem into a precise, testable domain model and a deterministic rule engine.",
    detail:
      "Bourdain plans dinners against an attention budget. Each recipe step carries minutes and a tier for how closely it needs watching (away, earshot, nearby, hands-on), and the weighted total, along with the critical-path clock time, decides which dinners fit a given evening. A seeded rule engine proposes the week, quick cook logs move recipes from candidate to trial to keeper, maybe, or never, and the next plan reacts: never-again dishes drop out and higher-rated keepers come first. There is no language model at runtime. Claude only drafted starter recipes, which were vetted by hand. The public demo runs on seed recipes and invented cook logs and resets on restart or once it passes 2,000 rows.",
    honestNote:
      "What is real: the planner, lunches, coffee journal, grocery lists, and phone interface are live behind Google sign-in, with a public demo on sample data. Still open: an Instacart integration is only a local spike, and a known pantry-matching bug (garlic cloves matching the spice cloves) is recorded as a failing test until the fix is decided. The repo is private.",
    roleTags: ["Full-Stack"],
    featured: true,
    showcase: 16,
    screenshot: "/assets/screenshots/bourdain.png",
  },
  {
    id: "todo-dashboard",
    title: "Todo Dashboard: One List Everywhere",
    description:
      "A personal todo list that stays the same on every device: a web dashboard installable on a phone, a native macOS menu-bar app with a quick-capture shortcut, and a command-line tool. It handles drag-to-reorder, natural-language quick add, and a week calendar for scheduling.",
    tech: ["Python", "FastAPI", "HTMX", "Neon Postgres", "Swift", "Vercel"],
    demo: "https://todo-dashboard-demo.evanappel.me/",
    method:
      "Claude Code through the ROCRLL loop: every change starts with a failing test, with a fresh-context adversarial review on every merge and CI on every pull request.",
    proves:
      "Sync-safe system design at small scale: a single cloud writer with compare-and-swap updates, race tests, and least-privilege tokens across web, phone, Mac, and command line.",
    detail:
      "Todo Dashboard keeps one list in one place and lets every surface edit it. The cloud copy is the only writer, and every save is a compare-and-swap on a single Postgres document, with race tests proving a phone edit survives a simultaneous command-line write. Other tools file todos through a machine API, and a separate read-only token is limited to an allowlist of routes. The Mac app wraps the dashboard in a native window with a global quick-capture shortcut, and a background job keeps a read-only markdown copy on disk. The public demo runs on invented todos held in memory and resets every 15 minutes.",
    honestNote:
      "What is real: the web app, phone install, Mac app, command-line tool, and machine API are built and deployed, backed by over 400 tests. Still open: sign-in is a shared password, with Cloudflare Access planned, and a finished redesign is waiting on visual sign-off. The repo is private.",
    roleTags: ["Full-Stack"],
    featured: true,
    showcase: 17,
    screenshot: "/assets/screenshots/todo-dashboard.png",
  },
  {
    id: "wordly",
    title: "Wordly: Private Word Game",
    description:
      "A private, invite-only word game in the Words With Friends style for a small circle of friends and family, with no ads, no paywalls, and no power-ups to buy. It is an installable web app: async turn-based play, a faithful 15 by 15 board and tile bag, live dictionary-checked scoring, and a ping when it is your turn.",
    tech: ["Next.js", "TypeScript", "Neon Postgres", "Drizzle ORM", "Resend", "Web Push", "Vercel"],
    github: "https://github.com/EvanWAppel/wordly",
    // No live link: the game sits behind Cloudflare Access. The demo has its own public host.
    demo: "https://wordly-demo.evanappel.me/",
    method:
      "Claude Code from a written PRD, with the game rules and scoring tested first, then magic-link auth, a Postgres data model, and email plus web-push notifications wired end to end.",
    proves:
      "A full-stack multiplayer app end to end, from magic-link auth and a Postgres data model to email and web-push notifications.",
    detail:
      "Wordly is a private, invite-only word game in the Words With Friends style, built so a small circle of friends and family can play with no ads, no paywalls, and no microtransactions, ever. It is an installable web app with async turn-based play, a faithful 15 by 15 board and 104-tile bag, live dictionary-checked scoring, and a turn notification by web push with an email fallback. New players join only by email invite from someone already in the game, so there is no public signup. Under it sits magic-link auth, a Neon Postgres store modeled with Drizzle, and Resend for mail.",
    honestNote:
      "What is real: v1 is shipped and played, with magic-link auth, the Postgres-backed game state, dictionary validation, and turn notifications all live. Where I was learning: it is invite-only by design and started as a single shared game, with concurrent games and wider invites the next step.",
    roleTags: ["Full-Stack"],
    featured: true,
    showcase: 18,
    screenshot: "/assets/screenshots/wordly.gif",
    logo: "/assets/logos/projects/wordly.svg",
  },
  {
    id: "mondaugen",
    title: "Mondaugen: A Personal Weather App",
    description:
      "A calm, ad-free personal weather app built around the two things a weather site is actually for: a 10-day forecast and live radar, over a dark, sky-reactive backdrop that animates with the current conditions and the time of day. It adds saved locations, a keyboard command palette, and an installable PWA. Every data source is keyless.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "MapLibre",
      "uPlot",
      "PWA",
      "Vercel",
    ],
    github: "https://github.com/EvanWAppel/mondaugen",
    live: "https://mondaugen.evanappel.me/",
    method:
      "Claude Code through a Requirements, Orchestrate, Check, Review loop from a PRD and task board: logic tested first, adversarially reviewed on every merge, with a unit and Playwright suite in CI and data from keyless public APIs (Open-Meteo, RainViewer).",
    proves:
      "A polished, accessible front end on keyless public APIs: an interactive radar map, forecast charts, a sky-reactive animated UI, favorites and a command palette, and an installable PWA, with nothing to configure.",
    detail:
      "Mondaugen is a personal weather app, a calm and ad-free take on the two features a weather site is actually for: a 10-day forecast (a current-conditions hero plus hourly trend charts) and an interactive precipitation radar (MapLibre over OpenStreetMap with RainViewer tiles). The signature is a dark glass UI over a sky-reactive backdrop that animates with the current conditions and the time of day, gated behind reduced-motion. It adds the conveniences of something you would open every morning: saved locations, a keyboard command palette, and sunrise and sunset times, plus a dynamic Open Graph share card and an installable PWA that falls back to your last forecast offline. The design constraint was keylessness: every data source (Open-Meteo forecast and geocoding, RainViewer radar) is public and needs no API key, so there is nothing to configure and no secret to leak.",
    honestNote:
      "What is real: the forecast, geocoding, animated radar, favorites, and offline fallback all run live off keyless public APIs, with a unit and Playwright suite green in CI. It began as an ad-free reproduction of Weather Underground's two best features, then was reframed as a personal weather app. The scope stays deliberately those two features, done well.",
    roleTags: ["Full-Stack"],
    featured: true,
    showcase: 1,
    screenshot: "/assets/screenshots/mondaugen.gif",
    logo: "/assets/logos/projects/mondaugen.svg",
  },
  {
    id: "boor",
    title: "Boor: AI Dungeons & Dragons Table",
    description:
      "A web-based virtual tabletop for running a persistent D&D campaign that keeps going when players cannot make it. When someone is absent, an AI plays their character in their voice and within limits they set in advance, so the party stays whole and the session happens as planned. The DM role is just as flexible: a human can run the game, or the AI can.",
    tech: [
      "Python",
      "FastAPI",
      "Claude API",
      "TypeScript",
      "Next.js",
      "Postgres",
      "WebSockets",
      "pytest",
    ],
    github: "https://github.com/EvanWAppel/boor",
    demo: "https://boor-demo.evanappel.me/",
    method:
      "Built with Claude Code from a written PRD on the RECL loop. The language model proposes each in-character action, a pure guardrail layer checks it against the player's red lines, and a deterministic 5e rules engine adjudicates the result. Model-mocked pytest plus an eval harness keep it honest.",
    proves:
      "A bounded LLM agent that takes real in-character actions through a deterministic rules engine, refuses actions that cross the player's stated red lines, and is graded by an eval harness for mechanical validity and persona fidelity.",
    detail:
      "Boor is a virtual tabletop for a persistent D&D campaign that keeps going when a player cannot make it. Mark a player absent and an AI stands in for their character, acting in that player's voice and inside limits they set in advance. The interesting part is the agent architecture. The language model never invents a die roll or bends a rule; it reasons about what the character would do and emits a structured tool call, and a separate deterministic 5e rules engine adjudicates the outcome. Between the two sits a pure, tested guardrail layer that checks every proposed action against the character's standing red lines, so a tempting but forbidden move, such as swinging at a charmed ally, is refused and logged rather than executed. An eval harness scores the stand-in on three axes: mechanical validity, red-line adherence, and, with an LLM as judge, whether it still reads like the character. That reasons-here, adjudicates-there split, wrapped in guardrails and evals, is the whole point. It is the shape of a production agent, built small enough to see end to end.",
    honestNote:
      "What is real: the 5e rules engine, the async SQLAlchemy and Postgres data layer, Clerk auth, and the AI stand-in slice (structured tool-calling, the guardrail refusal layer, and the eval harness) all exist and are covered by a real test suite. The screenshot is the actual offline demo, which runs on a scripted reasoner with no API key so the flow is reproducible; the live-model path exists behind an env-gated test. Where I am still building: the real-time multiplayer table is written but not yet deployed, so the only public link is the guest demo sandbox (AI off, reset daily), and the absent-player flow that hands live control to the AI mid-session is the next milestone.",
    roleTags: ["AI Engineering", "Full-Stack"],
    featured: true,
    showcase: 19,
    screenshot: "/assets/screenshots/boor.gif",
  },
  {
    id: "gregan",
    title: "Gregan: Glendora Open-Data Explorer",
    description:
      "An interactive, multi-page explorer over free public data about Glendora, California and its San Gabriel foothills setting, surfaced as maps, charts, and searchable tables. It ports the Elvis and Robbins engine to a new city, fetching city, county, state, and federal open data into a DuckDB warehouse modeled with dbt.",
    tech: ["dbt", "DuckDB", "Streamlit", "Altair", "PyDeck", "Railway"],
    github: "https://github.com/EvanWAppel/gregan",
    live: "https://gregan.evanappel.me/",
    method:
      "Claude Code on the RECL loop, a reproducible ELT-plus-dbt warehouse baked at build time, with dbt tests on the models.",
    proves:
      "Multi-source ingestion narrowed to one small city, pulling three access patterns (city ArcGIS, filtered county and federal files, and Socrata-style APIs) into one tested DuckDB and dbt warehouse.",
    detail:
      "Gregan is a Glendora, California open-data explorer built on the same Elvis, Robbins, and Groening engine: free public datasets fetched into a DuckDB warehouse, modeled with dbt, and served through a multi-page Streamlit app as maps, charts, and searchable tables. The interesting part is the sourcing. Glendora's data splits three ways, and that shape drives the warehouse: the city's own ArcGIS server for parks, street trees, and zoning; county, state, and federal files filtered down to Glendora for inspections, groundwater, air quality, and wildfire; and a logged DROP list for everything not machine-readable. It is the same reproducible pipeline pointed at a harder scope-a-region-to-one-city problem.",
    honestNote:
      "What is real: the ingestion patterns, the dbt models, and the live app all run on Railway. Where I was learning: it deliberately reuses the Elvis architecture, so the work is in the sourcing and the city-scoping, not a from-scratch design.",
    roleTags: ["Analytics Engineering", "Data Engineering"],
    featured: true,
    showcase: 9,
    screenshot: "/assets/screenshots/gregan.gif",
    // No graphical logo in repo yet; the card leads with the screenshot.
  },
  {
    id: "ansel",
    title: "Ansel: Resumable Photo Captioning CLI",
    description:
      "A macOS command-line tool for captioning and tagging your Photos library incrementally, in short sessions spread over months. Progress lives in a local SQLite database keyed by each photo's UUID, so you can quit at any time, including Ctrl-C, and pick up exactly where you left off.",
    tech: ["Python", "SQLite", "osxphotos", "photoscript", "uv"],
    github: "https://github.com/EvanWAppel/ansel",
    method:
      "Claude Code, test-first, with reads through osxphotos and writes through photoscript's AppleScript bridge so captions and keywords are real Photos edits.",
    proves:
      "A resumable, local-first batch tool built around interruptibility, with a UUID-keyed SQLite checkpoint so a months-long job survives quitting at any point.",
    detail:
      "Ansel captions and tags a macOS Photos library from the terminal, designed for a job too large to finish in one sitting. It reads photo metadata through osxphotos and writes captions and keywords back through photoscript's AppleScript bridge, so every edit is a real Photos edit that syncs with iCloud. The design centers on interruptibility: progress is a local SQLite database keyed by photo UUID, so quitting at any moment, including Ctrl-C, loses nothing and the next run resumes exactly where the last one stopped. It is a small, honest local-first tool built for how the work actually happens, a little at a time.",
    honestNote:
      "What is real: the resumable pipeline, the SQLite checkpoint, and the real Photos writes all work on my own library. Where it is narrow: it is a personal macOS CLI with no web front end, built for my own archive rather than packaged for general use.",
    roleTags: ["Developer Tooling"],
    featured: true,
    // Local CLI: no live link by nature; leads with the monogram fallback.
  },
  {
    id: "reactor-sim",
    title: "reactor-sim: Reactor Accident Simulator",
    description:
      "A browser simulator of five reactor accidents: Three Mile Island, Chernobyl, Fukushima, Windscale, and SL-1. Run each plant as it was meant to run, replay how it failed, take the controls at the moment it went wrong, and switch on the design change that would have saved it.",
    tech: ["JavaScript", "SVG", "node:test", "ESLint", "Cloudflare Pages"],
    github: "https://github.com/EvanWAppel/reactor-sim",
    live: "https://reactor-sim.evanappel.me/",
    method:
      "Claude Code through the ROCRLL loop: characterization tests that pin every replay, alternate action, and design fix, an adversarial review before launch, and each trade-off logged in a decision record.",
    proves:
      "Small, testable physics models built from published accident timelines, turned into something a non-specialist can run, break, and fix.",
    detail:
      "A flight simulator lets a pilot meet an engine fire at the worst possible moment, make the wrong call, and try again with nothing lost. reactor-sim does the same for five nuclear accidents. Each plant runs on a small teaching model that keeps only the feedback loops that mattered: steam that adds power in Chernobyl's graphite core, decay heat that keeps boiling Fukushima's water long after shutdown, stored energy that heats Windscale's graphite by itself. The constants are tuned so each replay follows the published timeline, and the gauges show what the control room was told next to what was actually happening, including the Three Mile Island valve light that reported the command rather than the valve. From the decisive moment you can take the controls, or switch on a fix such as redesigned control rods or generators on high ground and watch the same accident end quietly. A headless test suite runs every replay, alternate action, and fix, so a model cannot drift without a test failing.",
    honestNote:
      "What is real: five plants, each with a replay, a take-over point, three alternate actions, and design fixes, in plain JavaScript with no build step, plus tests that pin each model's behavior, such as Chernobyl's explosion arriving seconds after the shutdown button. Where it stops: these are simplified teaching models tuned to match the record, so agreeing with history is by construction rather than prediction, and the page says plainly not to use them for engineering. A smoke test boots the whole page against a stand-in DOM, but nothing yet runs it in a real browser. It began as a Claude artifact before moving into its own public repo.",
    featured: true,
    roleTags: ["Full-Stack", "Developer Advocacy"],
    showcase: 3,
    screenshot: "/assets/screenshots/reactor-sim.png",
  },
  {
    id: "power-mix",
    title: "Power Mix: Rebalancing America's Electricity",
    description:
      "An interactive radar chart of 2025 US electricity generation. Pull a source like coal or gas in, push wind, solar or nuclear out, and watch total power, the yearly running cost, the bill to build the replacements, and the land they take change as you go, every figure cited to EIA, Lazard, PJM and other public sources.",
    tech: ["JavaScript", "ES Modules", "SVG", "Vitest", "jsdom", "Cloudflare Workers"],
    github: "https://github.com/EvanWAppel/power-mix",
    live: "https://power-mix.evanappel.me/",
    method:
      "Began as a single-file Claude artifact, then went through the ROCRLL loop with Claude Code: a golden test froze the original's behavior before any refactoring, the code was split into tested modules against it, and every merge got an adversarial review.",
    proves:
      "Taking a working prototype to a maintainable, cited production site without changing a number, by pinning its behavior in tests before touching the code.",
    detail:
      "Power Mix works like a mixing board for the national grid. Each of eight sources is a fader on a radar chart, set to its share of the 4,425 TWh the US generated in 2025. Pull one toward the center and its plants close: power and running cost fall. Push another outward to fill the gap and the page prices the build, from new plants and grid hookups to the batteries needed when the replacement is less dependable at peak demand. It also tracks the land each mix takes, compared with the size of US states, and how far each source can grow before it runs out of suitable sites or fuel. A guide to the eight plant types covers how each one works, its environmental record, its economics, and how it could improve. The page began as a single-file Claude artifact. To make it maintainable without changing what it shows, a test harness first froze the original: it replays 41 user journeys (presets, drags, keyboard input, undo, saved state) and compares everything rendered, including focus and control state, against the frozen copy. Only then was the code split into plain ES modules, with the cost model pure and unit-tested, served by Cloudflare as static files under a strict content security policy.",
    honestNote:
      "What is real: every figure comes from a cited public source, and all of them are listed in a review file for checking against those sources by hand. Where it stops: it is a teaching model, not a grid simulation. Costs are averages and midpoints, fuel stays at 2025 prices, it does not model hour-by-hour supply or new transmission lines, and each source's reliability at peak demand is a single rating.",
    roleTags: ["Full-Stack", "Developer Advocacy"],
    featured: true,
    screenshot: "/assets/screenshots/power-mix.png",
  },
  {
    id: "fill-lake-mead",
    title: "Fill Lake Mead: Three Ways to Refill a Reservoir",
    description:
      "A what-if simulator that refills Lake Mead from about 7.1 to 26.12 million acre-feet three ways: rain on Las Vegas or across the Colorado River basin, a pipeline of desalinated Pacific water, or historic American floods borrowed between any two dates. Each shows rough costs and consequences, from terrain-simulated flood depths on public elevation data to a pipeline's emissions and land use.",
    tech: ["JavaScript", "ES Modules", "node:test", "ESLint", "Cloudflare Workers"],
    github: "https://github.com/EvanWAppel/fill-lake-mead",
    live: "https://fill-lake-mead.evanappel.me/",
    method:
      "Began as a Claude artifact, then shipped through the ROCRLL loop with Claude Code: a golden-master test recorded from the original inline code before the model math moved into its own module, with ESLint and type-checked JavaScript around it.",
    featured: true,
  },
  {
    id: "movie-money",
    title: "Movie Money: How Movies Get Paid For",
    description:
      "An interactive explainer on film finance: Terminator 3's money flow, four leaked budgets, Sahara's receipt, tax credits, the blockbuster box-office waterfall, and an indie-film recoupment calculator.",
    tech: ["HTML", "JavaScript", "pytest", "Cloudflare Workers"],
    github: "https://github.com/EvanWAppel/movie-money",
    live: "https://movie-money.evanappel.me/",
    method:
      "Began as a Claude artifact and shipped as-is through the ROCRLL loop with Claude Code, with an offline pytest suite that checks the page's structure, holds external assets to an allowlist, and confirms every budget and the box-office waterfall add up to their stated totals.",
    featured: true,
  },
  {
    id: "superfund",
    title: "Superfund: Western Cleanup Sites, Mapped",
    description:
      "An interactive map of 220 Superfund sites in California, Idaho, Nevada, Oregon and Washington: 166 on the National Priorities List, 7 proposed and 47 cleaned up enough to be removed. Filter by state, status, site type, contaminant, owner or free text, then open a site to read its history, hazard score, contaminants and dates, and how the program works and who pays for it.",
    tech: ["TypeScript", "D3", "TopoJSON", "Vite", "Vitest", "Cloudflare Workers"],
    github: "https://github.com/EvanWAppel/superfund",
    live: "https://superfund.evanappel.me/",
    method:
      "Began as a Claude artifact, then ported to TypeScript through the ROCRLL loop with Claude Code, with the original as the test oracle: a jsdom harness plays 98 scenarios on both pages side by side and the port has to match.",
    featured: true,
  },
  {
    id: "interior-design",
    title: "Swatchbook: A Field Guide to Interior Styles",
    description:
      "A field guide to 23 interior styles, from the Victorian parlor to Japandi, each shown in its own colors and a typeface from its world. Open one for its room drawing, palette, materials, the details that give it away and the styles it is mistaken for, or see on a timeline when the looks peaked.",
    tech: ["TypeScript", "SVG", "Vite", "Vitest", "Cloudflare Workers"],
    github: "https://github.com/EvanWAppel/interior-design",
    live: "https://interior-design.evanappel.me/",
    method:
      "Began as a Claude artifact, was ported to strict TypeScript through the ROCRLL loop with Claude Code, then redesigned as pre-rendered pages with no client JavaScript, with a content review listing every date, name and link for a human to check.",
    featured: true,
  },
  {
    id: "federal-budget",
    title: "Federal Budget: Balance It Yourself",
    description:
      "An interactive page that asks what it would take to balance the federal budget. It opens on fiscal 2026 actuals, $7.40 trillion spent and $5.40 trillion collected, and hands the reader the levers: tax rates, Social Security and Medicare reforms scored by CBO, cuts to every other program, and the interest rate on the debt.",
    tech: ["TypeScript", "Vite", "Vitest", "jsdom", "Cloudflare Workers"],
    github: "https://github.com/EvanWAppel/federal-budget",
    live: "https://federal-budget.evanappel.me/",
    method:
      "Began as a Claude artifact, then ported to TypeScript through the ROCRLL loop with Claude Code: the original page was the test oracle, driven through 128 fixed scenarios, and the port had to reproduce every number and string it showed before a redesign as an instrument panel.",
    featured: true,
  },
  {
    id: "roodle",
    title: "Roodle: Draw and Guess with Friends",
    description:
      "A small, private, ad-free drawing-and-guessing game, the Draw Something experience without the ads, coin shops, and upsells. A few friends take turns: one draws a word on a canvas, the others open the app later, watch the strokes replay, and guess by tapping letter tiles. Deliberately simple, cozy, and built for people who already know each other.",
    tech: ["Next.js", "TypeScript", "Postgres", "Drizzle ORM", "Canvas", "Railway"],
    github: "https://github.com/EvanWAppel/roodle",
    live: "https://roodle.evanappel.me/",
    method:
      "Claude Code from a written PRD, with the turn and scoring logic tested first, then magic-link auth, a Postgres data model, and vector stroke capture for the drawing replay.",
    proves:
      "An async multiplayer game end to end, from magic-link auth and a Postgres data model to canvas stroke capture, replay, and tile-based guessing.",
    detail:
      "Roodle is a small, private drawing-and-guessing game for a circle of friends, the Draw Something experience with no ads, no coin shops, and no upsells. Play is asynchronous: you draw a word on a canvas, every stroke captured as vector data, and a friend opens the app later, watches the drawing replay, and guesses by tapping letter tiles. Under it sits magic-link email auth, a Postgres store modeled with Drizzle, and friend invites by email. It is built to be cozy and low-friction: drop in when you have a moment, get nudged when it is your turn.",
    honestNote:
      "What is real: the core game is live and playable, with magic-link auth, the Postgres-backed game state, canvas capture, and drawing replay all working. Where I am still building: it is invite-only by design and a visual redesign is in progress, so the look will keep changing.",
    roleTags: ["Full-Stack"],
    featured: true,
    showcase: 20,
    screenshot: "/assets/screenshots/roodle.gif",
  },
  // --- Work in progress ---------------------------------------------------
  // Specs written and scaffolding up, but not yet shippable. These render in
  // the /projects Work-in-progress section and are kept off the homepage
  // carousel. No live/demo links until they actually ship.
  {
    id: "traffic-jam",
    title: "Traffic Jam: How Jams Start",
    description:
      "An animated explainer of why traffic jams with nothing in the way. Pick one of six scenarios (a phantom jam, an on-ramp, a closed lane, a crash, rubbernecking, a red light), watch simulated cars on a road seen from above with a scrolling trail of every car's last 90 seconds, tap a car to make it brake, and switch on the fix.",
    tech: ["TypeScript", "Vite", "Canvas", "Vitest", "jsdom", "Cloudflare Workers"],
    github: "https://github.com/EvanWAppel/traffic-jam",
    live: "https://traffic-jam.evanappel.me/",
    method:
      "Began as a single-file Claude artifact, then ported to TypeScript through the ROCRLL loop with Claude Code: the original page is the test oracle, run side by side with the port, and every merge got an adversarial review.",
    proves:
      "Porting a stochastic, canvas-drawn simulation to a typed codebase and proving it unchanged, step for step and draw call for draw call.",
    detail:
      "Every driver follows the Intelligent Driver Model, a standard research model: speed up to the limit, keep a time gap, brake for the car in front. Nothing in the code draws a jam, yet jams form, and the space-time trail under the road shows them as red bands rolling backward while the cars move forward. The page began as a Claude artifact. To rebuild it in TypeScript without changing what a reader sees, the original stays in the repo as the oracle. Its simulation runs in lockstep with the port under a seeded random generator across 28 scenarios, with every car's position, speed and lane compared exactly after every step. Both pages also boot in one test harness with a recording canvas, and 26 scenarios compare every drawing call. Breaking a single color digit or a single timer value fails a test that names the step or call that changed. Along the way the harness caught that V8 rounds one power operation differently on Apple and Intel chips, so the saved recordings are rounded while the side-by-side comparison stays exact.",
    honestNote:
      "What is real: six scenarios, sliders, tap-to-brake and a fix for each, served as a static site under a strict content security policy. Where it stops: the road is a few hundred metres, every vehicle is a car, and the drivers are tuned so jams form within a minute or two, so the patterns are real and the numbers illustrative. The tests run in a simulated browser; the real-browser check is a person looking.",
    roleTags: ["Full-Stack", "Developer Advocacy"],
  },
  {
    id: "macro-economics",
    title: "US Economy Levers: Pull a Lever",
    description:
      "An interactive model of the US economy printed like a two-color poster. Move eight levers, from the Fed's interest rate to federal spending, taxes, tariffs and oil, and watch nine linked measures (GDP, jobs, inflation, interest rates, the deficit and debt) respond quarter by quarter over five years against CBO's December 2026 forecast, with every effect's strength cited.",
    tech: ["TypeScript", "Vite", "SVG", "Vitest", "jsdom", "Cloudflare Workers"],
    github: "https://github.com/EvanWAppel/macro-economics",
    method:
      "Began as a single-file Claude artifact, then ported to TypeScript through the ROCRLL loop with Claude Code: the original page is the test oracle, run side by side with the port, and every merge got an adversarial review.",
    proves:
      "Porting an economic model and its whole interactive page to a typed codebase and proving it unchanged, number for number and element for element.",
    detail:
      "Blue ink is CBO's forecast and red ink is the reader's scenario; where they agree they overprint as one. Each lever runs through a small quarterly model on its own, at weak, central and strong settings drawn from the cited studies, so the page can split any change into the levers behind it, draw the range of estimates, and show when the Fed's rate hits zero. The page began as a Claude artifact. To rebuild it in TypeScript without changing what a reader sees, the original stays in the repo as the oracle. Its model runs in lockstep with the port across about 800 runs and must match exactly, and both pages boot in one test harness where 58 scenarios compare every element, style and chart path after every step, including frames in the middle of an animation. The harness also proves the rebuilt page writes no inline styles, so it can run under a strict content security policy.",
    honestNote:
      "What is real: eight levers, nine measures, presets, a Fed rule to switch off, and cited ranges, built as a static site to run under a strict content security policy. It is not deployed yet. Where it stops: it is a teaching model, not a forecast. It leaves out expectations, the dollar and asset prices, long-run supply effects and foreign retaliation, and its numbers date from December 2026. The tests run in a simulated browser; the real-browser check is a person looking.",
    roleTags: ["Full-Stack", "Developer Advocacy"],
    wip: true,
  },
  {
    id: "consumer-credit",
    title: "Consumer Credit: What a Loan Really Costs",
    description:
      "A simulator of six kinds of US consumer credit, from credit cards to pay-in-4 and payday loans. Set the amount, credit score, rate and repayment, see what the borrower pays in total next to what the issuer earns after its own costs, and drag a pointer along the timeline to see what default does to both sides.",
    tech: ["TypeScript", "Vite", "Vitest", "jsdom"],
    github: "https://github.com/EvanWAppel/consumer-credit",
    method:
      "Began as a Claude artifact and is being ported to TypeScript through the ROCRLL loop with Claude Code, with the original page as the test oracle and the loan model and IRR solver planned as pure, unit-tested modules.",
    wip: true,
  },
  {
    id: "grocery",
    title: "Grocery Store: Run a Supermarket on 2 Cents a Dollar",
    description:
      "A simulator of one supermarket that takes about $668,000 a week and keeps about 2 cents of each dollar. Set prices, store brands, fresh food, staff hours, pay, self-checkout and online orders, then watch the shelves, the checkout line, where each $100 goes and profit over time.",
    tech: ["TypeScript", "Vite", "SVG", "Vitest", "jsdom"],
    github: "https://github.com/EvanWAppel/grocery",
    method:
      "Began as a Claude artifact and is being ported to TypeScript through the ROCRLL loop with Claude Code, with the original page as the test oracle: its store model and its rendered page are both recorded, and the port has to match.",
    wip: true,
  },
  {
    id: "internet",
    title: "Internet: How Its Five Layers Work",
    description:
      "An animated explainer that follows one web request down through the internet's five layers, across the wire and back up at the server, drawn as nested colored squares. Demos let you stretch the round trip, drop packets, cut links and watch the route change, teach a switch its ports, and turn letters into bits.",
    tech: ["TypeScript", "Vite", "Canvas", "SVG", "Vitest", "jsdom"],
    github: "https://github.com/EvanWAppel/internet",
    method:
      "Began as a Claude artifact and is being ported to TypeScript through the ROCRLL loop with Claude Code, with the original page as the test oracle: every canvas call and every frame of the page is recorded across 27 scenarios, and the port has to match.",
    wip: true,
  },
  {
    id: "math",
    title: "Math: Trigonometry and Calculus from One Circle",
    description:
      "An explorable lesson that builds trigonometry and calculus from a single circle. Drag points and move sliders through radians, sine and cosine, tangent, waves, derivatives, integrals, the fundamental theorem and Taylor series, then try a six-question quiz, with cited sources.",
    tech: ["TypeScript", "Vite", "SVG", "MathML", "Vitest", "jsdom", "Cloudflare Workers"],
    github: "https://github.com/EvanWAppel/math",
    method:
      "Began as a Claude artifact, then ported to TypeScript through the ROCRLL loop with Claude Code: both pages run side by side under test, and every rendered element has to match after every interaction at three widths.",
    wip: true,
  },
  {
    id: "niu_ma",
    title: "niu_ma: Chinese-Standard Mahjong",
    description:
      "Async Chinese Official (Guobiao) mahjong for a fixed group of four friends, a drop-in web app where turns happen over hours and days and the game state persists between visits. The rules and scoring engine is a pure, deterministic core kept free of time and IO so it can be exhaustively unit-tested.",
    tech: ["Python", "FastAPI", "Postgres", "htmx", "Resend", "Railway"],
    github: "https://github.com/EvanWAppel/niu_ma",
    method:
      "Claude Code from a written PRD, with a pure deterministic rules-and-scoring engine tested first, then FastAPI, a Postgres store, magic-link auth, and email nudges.",
    wip: true,
  },
];
