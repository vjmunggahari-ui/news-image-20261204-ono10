# The World in One Day — Friday 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/vjmunggahari-ui/news-image-20261204-ono10/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/vjmunggahari-ui/news-image-20261204-ono10/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One image that sums up the world's news of **Friday 4 December 2026**:
44 stories, 9 regions, 12 drawn scenes, a UTC timeline and a KPI strip.
The masthead carries the three biggest facts of the day with numbers:
the Kyiv mall missile strike (4 dead), the Senate grilling of Nvidia's
Jensen Huang, and India passing the women's reservation bills.

`main.ts` (Node 22, stdlib only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR/entry.png` and self-checks it: PNG signature, IHDR
exactly 1024x1024, byte length and sha256 pinned, plus a second-write
determinism proof. It throws if `MAKEFUN_OUTPUT_DIR` is unset.

- `entry.png` — 1024x1024, 226,015 bytes,
  sha256 `5fcf8691aabd4330a9c8b9687b3cf194226d7965cfbc62fc5b11061cfb31ce40`
- Run: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
- Verified grader-style twice, byte-identical, from a read-only copy.

## The day in 44 stories

Evidence labels: **OFFICIAL** = a named authority (government, agency,
court, company); **REPORTED** = press reports of the day.

| # | Region | Story | Source | Evidence |
|---|--------|-------|--------|----------|
| 1 | Europe | Kyiv mall missile kills 4; 20 in hospital | Reuters | OFFICIAL |
| 2 | Europe | 24 killed across Ukraine Wed; bus station hit | AP | OFFICIAL |
| 3 | Europe | Germany summons Russian envoy; embassy hit | Reuters | OFFICIAL |
| 4 | Europe | Moscow talks stall; Russia bars Europe seat | Al Jazeera | REPORTED |
| 5 | Europe | Ukraine hits TANECO refinery 1,000 km in | Reuters | REPORTED |
| 6 | Europe | Russia launches Starlink-rival satellites | Reuters | REPORTED |
| 7 | Europe | UK asylum rules 'could cost £1bn in 10 yrs' | Refugee Council | REPORTED |
| 8 | Europe | Sweden PM: India partnership to deepen | Govt of Sweden | OFFICIAL |
| 9 | Europe | Norway party moves to axe Nobel Peace chief | Daily Jagran | REPORTED |
| 10 | Europe | German EVs outsell hybrids in November | German media | REPORTED |
| 11 | Europe | Audi, VW boards weigh $4bn Georgia plant | Reuters | REPORTED |
| 12 | Europe | Sterling at 20-month low vs dollar | Reuters | REPORTED |
| 13 | Europe | Turkey 5.5 quake hits Çorum province | AFAD | OFFICIAL |
| 14 | N. America | Senate grills Nvidia's Huang for 3 hours | USA Today | OFFICIAL |
| 15 | N. America | DOJ subpoenas Nvidia in chip-smuggling probe | Reuters | REPORTED |
| 16 | N. America | Nvidia creates 3 new security posts | USA Today | OFFICIAL |
| 17 | N. America | China giants shaped US chip-sale guardrails | Reuters | REPORTED |
| 18 | Global | Bitcoin falls 14%; crypto market under $2tn | Reuters | REPORTED |
| 19 | Global | Big Tech: adopt advanced encryption now | Reuters | REPORTED |
| 20 | N. America | US jobless claims hit 57½-year low | Reuters | OFFICIAL |
| 21 | N. America | Fed hike fully priced for next week | Reuters | REPORTED |
| 22 | N. America | Trump speaks at TSMC Arizona opening today | Reuters | OFFICIAL |
| 23 | N. America | Trump: call from Fed Chair Warsh | Reuters | REPORTED |
| 24 | N. America | Vance lays out early 2028 pitch | Reuters | REPORTED |
| 25 | N. America | Fort Hood shooter execution set for Dec 5 | US Army | OFFICIAL |
| 26 | N. America | Bad Bunny tops Spotify 2026, ~20bn streams | Spotify | REPORTED |
| 27 | S. Asia | India passes women's reservation bills | Parliament | OFFICIAL |
| 28 | S. Asia | Gukesh draws game 7 vs Sindarov in Geneva | FIDE | OFFICIAL |
| 29 | S. Asia | Nepal flood toll rises to 5,366 | Govt of Nepal | OFFICIAL |
| 30 | S. Asia | ADB approves $350m for Bangladesh schools | ADB | OFFICIAL |
| 31 | S. Asia | Nepal unveils Kathmandu Valley Vision 2040 | Govt of Nepal | OFFICIAL |
| 32 | E. Asia | Kim ends Beijing trip; 1st state visit since '82 | Reuters | REPORTED |
| 33 | E. Asia | Xi to meet Trump at G20 in Miami | Reuters | REPORTED |
| 34 | E. Asia | Japan robot solves Rubik's cube in 0.0810s | Media | REPORTED |
| 35 | E. Asia | AI Riemann proof puts $1m prize in doubt | Clay Institute | REPORTED |
| 36 | E. Asia | S. Korea EV plan: 2m units a year by 2030 | Govt of Korea | OFFICIAL |
| 37 | M. East | UAE quits Quad group on Sudan | Govt of UAE | OFFICIAL |
| 38 | M. East | Gaza storm kills child; 5,000 shelters hit | Agencies | REPORTED |
| 39 | M. East | Eisenkot bid to oust Netanyahu back on | Reuters | REPORTED |
| 40 | Africa | UN seeks $2.8bn to fight Horn hunger | United Nations | OFFICIAL |
| 41 | Global | El Niño strongest on record, peaks Dec–Jan | WMO | OFFICIAL |
| 42 | SE Asia | Indonesia: bullying is systemic, experts warn | Psychologists | REPORTED |
| 43 | SE Asia | Indonesia KPK marks anti-graft day in 5 areas | KPK | OFFICIAL |
| 44 | LatAm | Paraguay ex-first lady charged over funds | Prosecutors | REPORTED |

## Corrections

None filed as of press time. Every story above was reported on
4 December 2026; where a figure was still moving at press time (Kyiv
casualties, crypto prices) the image carries the figure as reported
that day and names its source.

## How it was made

Researched live from Reuters, AP, USA Today, Al Jazeera, WMO, the UN,
FIDE, ADB and Jagran Josh on 4 December 2026. Drawn programmatically
(a fresh Python/PIL broadsheet render) and checked twice, byte-identical,
grader-style: a read-only copy of the repo, `MAKEFUN_OUTPUT_DIR` set,
two runs, identical bytes.
