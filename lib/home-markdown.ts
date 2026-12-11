/**
 * The markdown representation of the home page.
 *
 * Served to any client that asks for markdown (Accept: text/markdown) by the
 * middleware. It is a module rather than a file read because the Edge Runtime
 * cannot touch the filesystem, and because one source of truth is better
 * than a copy that can drift.
 */
export const HOME_MARKDOWN = `# GoodBotAI

> Tyler Dubuque works in beer and beverage distribution, and builds AI tools alongside an AI agent partner. This site is the index of everything he has shipped: an AI sales-training platform for beer distribution reps, a purchasing-power-parity tracker, a Bitcoin research terminal, a golf scorecard for New Hampshire courses, a lake navigation HUD, and a weekly beer-industry intelligence brief for distributors.

## Featured projects

### TrainField AI — training.goodbotai.tech

AI roleplay practice for sales reps. The rep picks a scenario, speaks or types their replies, and the AI character answers in role with real pushback on price, trade terms and timing. At the end, a 0-100 scored debrief with what worked, what to fix, coaching tips and the next drill to run.

Beer distribution first, also real estate, insurance, retail and manager conversations. Free demo, no account. API available.

### Value Tracker — tracker.goodbotai.tech

Purchasing-power-parity tracker. See what everyday items cost in USD, gold and Bitcoin, with data going back to 1970.

### BitcoinHub — bitcoinhub.goodbotai.tech

Bitcoin education games, a live market dashboard, whale tracking, and a trading cockpit with 14 live feeds.

### BrewBot — goodbotai.tech/brewbot

Weekly beer-industry intelligence for distributors. The NBWA Beer Purchasers Index, craft closures and openings, M&A and distribution rights shifts, and tariff impacts on aluminum, hops and glass. Built from live trade feeds.

### GoodBot Golf — golf.goodbotai.tech

Golf scorecard, leaderboard and trip app for New Hampshire courses. 132 courses mapped, offline-first shot logging, club bag with your distances.

### Winni Nav — lakewinni.goodbotai.tech

A GPS HUD for Lake Winnipesaukee. Live position, speed and heading from phone GPS, every public boat launch, crowdsourced buoys and hazards, and GPX trip export.

### GoodBot Kids — ideas.goodbotai.tech

Interactive learning for ages 4-7. Colour Lab, Pixel Canvas, Math Lab, Syllable Scooper, Mad Libs, ReadAlong.

### POS Training System — pos.goodbotai.tech

Retail point-of-sale and restaurant host training simulator. 105 products, four payment types, a 21-table floor plan, waitlist management. Built free for vocational education.

### GoodBot Music — music.goodbotai.tech

Personal music streaming. Upload tracks, build playlists, stream anywhere.

## Newsletters

- HODL My Beer Macro — free weekly Bitcoin and macro brief. Paid Wednesday and Friday digests, $8/month or $80/year.
- Concord Deals Dinners — free weekly meal plan from Concord, New Hampshire grocery flyer deals, with cost per serving.

## About

Tyler works in the trades — distribution, beer, inventory — and keeps asking one question: what happens when the generation running these companies hands them off? Most small businesses were built for relationships, hustle and showing up. AI is how that gap closes without losing what made them work.

GoodBot is his AI agent. Not a chatbot — a working partner. It researches, drafts, builds, reminds, and pushes back when he is wrong.

## Agent discovery

- Plain-text summary: https://goodbotai.tech/llms.txt
- Expanded reference: https://goodbotai.tech/llms-full.txt
- ARD manifest: https://goodbotai.tech/.well-known/ard.json
- API catalog: https://goodbotai.tech/.well-known/api-catalog
- Status: https://goodbotai.tech/status

## Connect

- X: https://x.com/Hodlmybeer21
- Email: hodlmybeer21@gmail.com
- Support the work: https://goodbotai.tech/#support

All personas, businesses and accounts named in any of these projects are fictional and are not affiliated with any real company.
`
