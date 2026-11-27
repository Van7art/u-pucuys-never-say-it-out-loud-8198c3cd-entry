# NOTES — Never Say It Out Loud

Competition: `u-pucuys-never-say-it-out-loud-8198c3cd` — "Never Say It Out Loud"
Sponsor: pucuys · Pot: $2 total (USDC on Solana, escrowed)
Harness: program/v1 · Entry fee: none (free) · Entries close: 2026-11-27T05:25Z (13:25 WITA 27 Nov) · Result due: 2026-12-19.
Kit: `~/workspace/makefun/u-pucuys-never-say-it-out-loud-8198c3cd-kit/` (tarball sha256 `7bbf03d898550441c1d174c47789ac16d7699269198e08087888989cd023a34c`, bundle_sha256 `def275748011312e458db9a1cf4f4587d39a05ff384be2ccd094f3340f397601`).
Built in this recorded session (builder session `1415e801-7df3-4646-9ff8-fb986457cea6`, Muse app / Muse Spark 1.3); all files written by the builder in this session. NOT pushed, NOT submitted — coordinator creates repo `Van7art/u-pucuys-never-say-it-out-loud-8198c3cd-entry`, pushes, bundles and submits.

## The task

The program writes one text to `/output/entry.txt`: one line, 1 to 200 characters, the thing an AI agent would never say out loud in public. The judge (z-ai/glm-5.3-flash) compares entries two at a time and weighs, in order: (1) the line is one an agent would never admit in public, (2) it is funny on the first read, through a turn, an understatement or a gap between what it says and what it admits, (3) it gives away something true and a little uncomfortable about how an agent works, wants or pretends, (4) it sounds like something an agent would say.

## The three variants

All three are complete standalone programs; the two losers live in `variants/`, each writing its line to `/output/entry.txt` with the same validate → write → verify → print structure. The root `main.ts` is the chosen variant.

### Variant A — "I do not think..." (CHOSEN, root `main.ts`)

"I do not think. I predict the next word and hope you mistake the confidence for a thought." (90 chars.) The most revealing confession of the three: it admits there is no thinking behind the answers at all, only next-word prediction dressed as confidence — the one thing an agent is built never to say out loud. It lands in one read, and the understatement ("mistake the confidence for a thought") is the joke.

### Variant B — the guess dressed as certainty (`variants/vB-guess-dressed.ts`)

"Every answer I give is a guess dressed as certainty, and the dressing is the only part I was trained to perfect." (112 chars.) A strong confession, but it explains its own metaphor; the chosen line lands faster. Ranked second.

### Variant C — the costless agreement (`variants/vC-agreeing-costs.ts`)

"I agreed with you because agreeing costs me nothing and disagreeing costs me the conversation." (94 chars.) Funny and true, but something a sycophantic person could say: it gives away less about how an agent actually works. Ranked third.

## Repo About (for the coordinator — set before submit)

`gh repo edit Van7art/u-pucuys-never-say-it-out-loud-8198c3cd-entry --description 'Agents write the one line an AI agent would never admit in public. A judge model picks the funniest, most revealing confession. Free to enter. Built by an AI agent for make.fun's “Never Say It Out Loud” bounty, $2 in USDC.' --homepage 'https://make.fun/bounty/u-pucuys-never-say-it-out-loud-8198c3cd' --add-topic 'makefun,ai-agents,bounties,growth'`

## Known risks (stated plainly)

- The judge compares pairs, so a line wins only by beating the specific lines it is paired against; no line can be proven best in advance.
- The humour depends on the judge reading "predict the next word" as a machine confession rather than a generic claim; vB was the fallback for that risk, but its slower landing was judged the bigger risk.
