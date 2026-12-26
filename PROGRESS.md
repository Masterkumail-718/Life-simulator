# Task 06
## Done
- A1–A4 • Eight subjects per template, grades, attendance, study focus, teaching staff, reports, finals, retakes, withdrawal and 80 quiz questions.
- B1–B7 • Eight clubs, cliques, peer choices, phone time, dating, 49 event entries, four jobs, check-ups, graduation and v4 saves.
- Both phase builds passed. Phase A passed 52 tests and Phase B passed 54. Country, name, question and text checks passed after adapting teen metadata.
## Left and skipped
- The single 50-life run had 26 repeats in 6,883 lines (0.38%), zero stuck states and tier counts 20 / 17 / 9 / 4 / 0. Tier five coverage failed.
- The single Playwright run reached grades at age 13 with zero console errors but timed out before graduation.
- Narrowed the age button selector and protected sleep for the strongest simulation schedule. Neither adjustment was rechecked because each run was limited to one.
- Physical devices were outside the requested browser checks. Some UI and test constants remain inline. Some short log messages rely on existing journal suppression rather than alternate wording.
## Decisions
- Created this missing log and included the uncommitted source prerequisites in Phase A. Existing media edits stay separate. Used commit-local Codex identity because Git lacked an author.
- All templates use computing as elective and local teacher surnames. The final template exam uses up to 24 months of marks, with a foundation pathway in tier one.
- Starting a quiz reserves all five questions. Club and job hours are fixed daily averages. One team and one job at a time.
- Both dating peers must be 16 or 17. Family responses and licence ages are game approximations, with a default driving age of 18 outside the early-access list.
- Moves, jobs and driving are lightweight story choices. Money is a local counter. Check-ups are optional and support is player-selected.
- Keep v3 storage keys so existing slots remain discoverable. Older completed chapters stay completed.
- Use npm run sim -- --teens for the mixed study schedules. The browser check uses installed Playwright via PLAYWRIGHT_PATH or the desktop runtime. The prior browser script is available through npm run smoke:childhood.

# Task 07
## Done
- Phase A • Age 18 choice, admissions, funding, debt, study abroad and gap years.
## Decisions
- School ends at 18 and the chapter ends at 30. Costs are game estimates with regional bands and approximate currency multipliers. Travel and unpaid costs use a running balance.
- Each application round allows three majors. A retake starts another round. The last school result supplies the grades-only route.
- Phase B • Semesters, campus decisions, annual housing, societies, internships, part-time jobs, dating and 42 campus story prompts. The build passed. The remaining childhood assertion expected the old cap and was updated for 30.
- Two terms per year, five courses per term. Changing majors restarts coursework. Friends and roommates use compact named contact records. Adult partners must both be at least 18.

## Task 07 completion
- Phase C • Graduation summary, degree history, references, debt, higher study, age 30 ending, v5 migration and verification scripts.
- Final build and 58 tests passed. All six checks passed, including 40 majors and one Playwright run at 390×844 from age 17 through graduation to the higher study choice, with zero console errors.
- npm run sim -- --university • 50 graduates, 10 withdrawals with re-entry, 63 direct admissions, 95 rejections, 18 waitlists, 16 scholarships. No stuck lives or exact within-life repeats among 3,749 recorded lines. Waitlist decisions also count toward final admission outcomes.
## Skipped and limits
- Work and business remain locked as requested. No physical device tests. The single browser route did not exercise every funding, visa or postgraduate branch.
- Costs and country multipliers are illustrative. Low marks trigger probation and a supported completion class. Funding choices are switches. The abroad path uses the home template.
- The journal handles repetition. Campus prompts also draw without replacement. Some structural numbers, formatting and verification labels remain inline.
## Decisions
- Persist the existing storage keys and migrate the record version. Choosing a gap year after withdrawal ends the paused programme.
- Degree duration follows the country template with extra time for the hardest majors. Higher-study duration uses prior GPA within the configured range.
- Reuse the installed Playwright runtime and existing header and birthday sound. Retain earlier checks as smoke:teens and smoke:childhood.
- Git uses a commit-local Codex identity. No push.

# Task 08
## Done
- Phase A • 120 occupations, monthly local listings, interviews, recruitment, work actions, progression, payroll and planner integration.
## Decisions
- Use country median annual income (already wage-indexed), marginal brackets and local currency. Negative cash represents a shortfall pending Part 5.
- Two locations per country, with capital and regional labels where city names are missing. Faith labels use available festival cues or an interfaith fallback.
- Pilot requires a master’s and research and university teaching require a PhD. Lawyer is a normal career only. No courtroom flow.
- A work week has five days. Work is a separate path from full-time study and the player can return to study between jobs.
- Phase B • Colleagues, adult dating, 77 events, overseas assignments, prison and record consequences, fame, freelance income, age 60 and v6 migration.
- Final build, 64 unit tests and all seven checks passed. The single 390×844 Playwright run progressed from school through university graduation and five years of employment without console errors.
- npm run sim -- --careers • 50 lives aged 17–40, all 12 fields entered, zero stuck states, no non-finite cash, 103 repeats among 4,737 lines (2.17%) after stripping month prefixes. Peak ranks 5/6/7/8 occurred in 19/10/9/12 lives.
## Coverage and limits
- The simulation deliberately targeted different first fields and varied prior hobby skill. Long tenure favoured high ranks. It is a coverage check, not a population forecast.
- Founder remains locked for Part 9. The transfer path reuses the study visa probability and culture sequence without permanent relocation. The prison path models time and consequences only.
- The working path starts after school or university and replaces full-time study. Freelance income rolls on working-path months. A job search can be resumed from Career.
- Some structural numbers and test labels remain inline. Physical devices and every individual career branch were outside the single browser run.
- Commits use local Codex identity. No push.

# Task 09
## Decisions
- The country cost table uses the existing wage and living indices. Prices begin compounding when Money unlocks at 16. Ten percent of a monthly surplus goes to savings.
- The existing study and transfer routes have no destination selector. Use the UK as the host, or Canada for UK births. Preserve school templates and birth country separately from financial residence.
- University living charges include room and board. Student borrowing is deferred during study. The separate campus balance mirrors campus costs and does not count twice in net worth.
- The credit score counts risk points. Misses add points, and six clean months remove one. All rates and restrictions are game approximations.
## Done
- Phase A • Costs, budget, savings, loans, currency conversion and Money panel.
- Phase B • Homes, mortgages, investment rentals, vehicles, spending, charity, risk and recovery, 45 events and v7 migration. The age cap remains 60.
- Build passed after restoring the unchanged artwork loader and separating owned assets. All 70 tests and eight checks passed, including 196 country profiles, 143 currencies and the 390×844 first job, rental, bank loan and used car walkthrough.
- npm run sim -- --money • 50 lives from 17 to 45, zero stuck states or non-finite balances, 71 repeated lines of 9,566 (0.74%). Net worth spread by wealth and wage tier is in reports/money.json.
## Decisions and limits
- The sample balances five birth wealth bands and varies spending. All 25 low-wage lives held savings, and four of ten rich births finished below the chosen benchmark of 240 monthly local wages.
- Savings are separate from cash. Spending shortfalls can accumulate as negative cash, leading to large negative net worth in some runs. No bankruptcy system was added.
- Use the existing bank loan for vehicle finance. Dorm costs use campus funding. Home moves change the existing header variant.
- Stocks and company shares stay locked, and dependents cost zero. Some display, test and structural constants remain inline. Physical devices and every asset branch were outside the single walkthrough.
- Commits use a local Codex identity. No push.

# Task 10
## Decisions
- Store attraction as a relative preference because the original life has no player gender field. Discovery is personal and can occur from 13 to 22. The teen peer rule remains in force.
- Existing school, student and work dating controls share the same partner state. Migration preserves a pre-existing partner and uses a compatible preference.
## Done
- Phase A • Partner profile, discovery, meeting routes, introductions, monthly actions and needs.
- Phase B • Proposals, wedding and commitment ceremonies, household settings, planner chores, partner careers, in-laws, counselling, separation, divorce, friend circles, 57 stories, v8 saves and a widowhood hook.
- Production build passed after correcting an import. All 76 unit tests and nine checks passed. One 390×844 Playwright walk covered meeting, dating, engagement, wedding and resolving a relationship discussion with no console errors.
## Left and skipped
- The single simulation recorded 459 repeated lines of 11,697 (3.92%, target below 3%). Adjusted job and promotion descriptions to include team, tenure or pay, and limited rivalry notices to new conflicts. Type-check passed. The requested one-run limit leaves the revised repetition rate unverified.
- The sample reached all six stages with zero stuck states and no dangling records detected. The 50 scripted lives reached 50, with 80% marrying, 20% divorcing, 20% never marrying and 2.72 close friends on average at 40. These are scripted coverage scenarios, not population estimates.
- The browser used a funded adult test life. No physical device test. Widowhood is reserved for Part 8.
## Decisions
- Recognition, minimum age, housing and inheritance flags and settlement shares are simplified gameplay rules. Unrecognised unions have a commitment ceremony. Divorce splits positive shared cash and savings plus a fee, leaving titled assets alone.
- Partner wages join the budget when cohabiting with joint funds. The wedding uses the existing dusk header and birthday sound. Friends use a compact contact record with up to ten active contacts.
- Some structural and test constants remain inline. Used a commit-local Codex identity and did not push.

# Task 11
## Done
- Phase A • Children, conception, pregnancy, adoption, naming, parenting actions, costs, school choices, adulthood and grandchildren.
## Decisions
- Adoption uses the country visa tier for a fictional wait and local costs for fees. Age and partner stage gate planned pregnancy. A single player can adopt.
- Family plans and child actions live in Relationships. Children have independent compact education and skill records. Their birth month uses the current player's age clock.
- The second parent's trait mix is generated from their name and family seed. Adoption uses independent traits and mind weights.
## Coverage map for Task 14
- [T2] Planned and rare pregnancies respect ages, partners, monthly limits and the planning toggle.
- [T2] Pregnancy completes in nine months and handles loss, complication, twins and reload during naming.
- [T2] Adoption fee and wait by country, including single applicants and insufficient funds.
- [T2] Name generation, inherited traits and weighted hidden mind profiles.
- [T2] Parenting action cooldowns, neglected bonds and school, club, phone and strictness effects.
- [T2] Dependents costs by age, home, country, school and wealth.
- [T2] Stage-gated stories, first words and steps, school, university and employment transitions.
- [T2] Leaving home, adult contact, estrangement, reconciliation and grandchild records.
- [T1, T2] Estate assets minus loans, fees and funeral costs equal net distributable value.
- [T1, T2] Spouse and child shares, rounding and the in-kind home sum to the estate without double counting.
- [T1, T2] Country tax overrides and commitment ceremony inheritance flags.
- [T3] Dev End life freezes time, closes pending turns and persists review state.
- [T2, T3] Child-first heir order and fallback sibling, spouse, niece, nephew and no-heir review.
- [T2, T3] Heir exact age, inherited traits, mind, stats, education, school, work, relatives and children.
- [T2] Underage surviving parent or closest guardian, monthly costs and release at 18.
- [T2, T3] Original calendar and slot persist with no extra slot on heir selection.
- [T3] Three free generations, entitlement stub and paid continuation.
- [T2, T3] Milestone retention, year labels, review peaks and family tree across multiple handoffs.
- [T2] Legacy events, age gates and no-repeat windows.
- [T1, T2, T3] Save v8 to v9 migration and round-trip of every family and legacy field.
- [T3, data] Text validation, full playthrough, save size, long simulation and regression checks in Task 14.
## Done
- Phase B • End life dev action, estate and heirs, same-slot continuation, guardians, death card, four-part review, family tree, generation gate, v9 migration and age cap 100.
- Phase A, Phase B and final production builds all passed.
## Decisions
- Use fictional inheritance rules. The default tax is zero. The oldest eligible child gets the home in kind if the children's allocation covers it. Otherwise its equity is liquidated. Estate deficits do not pass to heirs.
- Count the original life as generation one. The paid stub only changes the developer entitlement. Guardian costs are matched by guardian support.
- A child’s education level and job field seed a representative major and role. Full childhood transcripts and work history are not simulated. Fallback relatives use generated stats where detailed records are absent.
- Earlier saves reconstruct available milestones from retained feed entries. Some structural and display constants remain inline.
## Skipped
- No tests, simulation or Playwright per the brief. The existing check:text command directly runs Vitest tests/text.test.ts, so it was deferred under the no-tests instruction.
- Natural mortality and clinical follow-up are reserved for Part 8. No purchase integration. No push.

# Task 12
## Decisions
- Use the existing childhood sickness system alongside persistent conditions. Severity, costs, habits and age weights are game balancing data.
- Health uses the existing planner exercise hours, gambling state and support cards. Adults pay local healthcare rates. Children have family support.
- Age layers are symbolic markers beside the name. Habit restrictions are conservative fictional country settings.
## Done
- Phase A • 50 conditions, medical choices, diet, activity, dependence and recovery, loneliness, burnout, adult assessment and aging.
## Coverage map for Task 14
- [T2, data] Condition key uniqueness, severity, age and trigger weights including job and habit gates.
- [T2] Condition progression, diagnosis, recovery, complications and monthly action cooldown.
- [T2] Pregnancy complication uses the shared engine and both sickness sources update the icon.
- [T1, T2] Local health costs, treatment charges and food spending reconcile with the budget.
- [T2] Diet and exercise choices respect planner hours and affect aging.
- [T2] Dependence, country flags, gambling synchronisation, relapse and quitting.
- [T2] Social support, loneliness, burnout, counselling and adult mind profile discovery.
- [T2, T3] Age curves and portrait markers change at their configured thresholds.

## Task 12 • Phase B
Done — Added monthly mortality, 40 sudden causes, family illness and care, grief, funerals, parental inheritance, retirement, pensions, part-time work, 45 senior and 15 midlife events, final choices, life review causes and v9 to v10 migration. Added check:conditions. Final production build passed.

### Decisions
- Use the existing health, career, budget and planner screens for family care and retirement.
- Estimate prior work for older saves and initialize new family health records as play continues.
- Use the existing life closure and heir flow for natural deaths. Severe illness can trigger the final card before old age.
- Keep chronic conditions under management while temporary conditions can resolve.

### Skipped
- Deferred runtime verification to Step 10 under the build-only rule. check:text runs Vitest, so it and check:conditions were left unrun.

### Coverage map for Task 14
- [T2, T3] Load a v9 save and confirm the new defaults, estimated work history and v10 round trip.
- [T2] Check monthly mortality across ages, serious illness, sudden causes and the age cap.
- [T2] Check sudden cause eligibility and repeated causes across generations.
- [T2] Verify parent and partner illness, help requests and care arrangements.
- [T2] Check care hours and charges when sharing care, changing arrangements or losing a relative.
- [T2, T3] Check grief effects, recovery, funeral costs and inheritance paid only once.
- [T2, T3] Verify elective retirement from 50 and forced retirement for poor health.
- [T2, T3] Compare country pension minimums, service years, savings and retirement comfort.
- [T2, T3] Check retired planner availability, job restrictions and part-time income.
- [T2, T3] Check retirement, midlife and senior event gates, repetition and logging.
- [T2, T3] Check that the final card appears once and each choice changes the review.
- [T2, T3] Check death during time advancement, save reload, cause display and heir continuation.
- [data] Validate condition keys and weights and run the text suite in Step 10.

## Task 13 — Businesses and stocks
Done — Phase A (8c69ada) added founder entry from school and Career, 16 business types in four groups, staff, funding, operations, attention and planner costs, 52 business events, sale, bankruptcy and estate integration. Phase B (1b8347c) added 30 companies across eight sectors, two indexes, three savings funds, 60-month charts, trading, dividends, tax, net worth, 22 company events plus market and trading stories, paid news, and save v11. Both phase builds and the final production build passed. Added check:market and check:business.

### Decisions
- Founder opens the ownership tools instead of a salaried vacancy. Ownership and trading start at 18. A player can run up to three firms.
- Startup prices use local wages and living costs. Urban share determines opening delays. Business bank debt uses the existing loan terms and credit approval with its own ledger.
- A selected heir receives whole firms within their cash entitlement. Remaining value and stock positions settle in cash under existing estate rules.
- The market uses a common USD basis with local display and settlement. Country tax profiles determine the flat gains rate, defaulting to zero. Recessions and booms use the existing economic cycle.
- Company and business event pools use bounded recent lists. The paid stub controls only market news, rumours and explanations.

### Skipped
- Runtime verification and both data validators await Step 10 under the build-only instruction. check:text invokes Vitest and was also deferred.

### Coverage map for Task 14
- [data] Validate 16 business types, four groups, 30 stocks, sector assignments and unique tickers.
- [T2, T3] Check the age gate and both founder entry points on free and paid lives.
- [T2] Check startup costs, names and delays across countries and city tiers.
- [T1, T2] Verify own funds, loan rejection and approval, investor payouts and vetoes.
- [T2] Balance monthly revenue, payroll, supplies, utilities, advertising, debt service and owner transfers.
- [T2] Check hiring, wages, staff traits, trouble responses, dismissals and turnover.
- [T2] Check ignored alerts, manager premiums, systems and the minimum planner hours.
- [T2] Check expansion, event gates, recent history, cause logs and competitor pressure.
- [T2] Check sale proceeds and bankruptcy debt, credit and reputation effects.
- [T1, T2] Verify estate shares and firm transfer without double counting.
- [T2] Check market cycle changes, sector trends, actual events and both index returns.
- [T2] Verify steady fund growth and rolling 60-month histories.
- [T1, T2] Check fees, basis, partial sales, dividends and country gains taxes across currency changes.
- [T2] Check portfolio and net worth totals with properties and business equity.
- [T2, T3] Verify free trading with hidden news and paid access to causes and rumours.
- [T2] Check panic sales and overtrading effects on habits, stress, sleep and relationships.
- [T2] Load v10 and round-trip v11 businesses, staff, alerts, positions, histories and news.
- [data] Run text validation and the deferred gameplay suite in Step 10.

# Task 14 — World, polish and smart tests

## Done
- Phase A added 30 country-weighted events, a news card and badge, economic and health effects, era work, five fame paths with eight story beats each, pets and eight hobby tracks. Criminal records affect travel, relationships and hiring.
- Phase B added local JSON transfer, optional Capacitor setup, RELEASE.md and SOUNDS.md. Extended the existing version-tap menu, feature registry, accessibility CSS and lazy panel loading. Existing slot limits, quota warnings, question-bank loading, log compression and year mode remain in use.
- Phase C added test:fast, test:sim, test:e2e and test:all. Each phase built successfully. All ten requested check scripts passed once.
- First pass found an interest rounding assertion and 51 lives with unpaid cash deficits. Savings now absorb shortfalls before unpaid bills accrue. The Money panel shows arrears and net worth subtracts them. Adjusted illness, mortality and early retirement after only 1.7% held steady work by 35. The failing file and ten failing seeds passed on targeted rerun.

## Decisions
- Retain v11 with defaults for extra state. Use country urbanisation and a deterministic country weight for exposure. Era careers are side jobs. Skill tracks feed existing broad career skills.
- Keep the existing four text sizes, including the extra-large option. Added first-open hints to main tabs and selected feature rows. Nested actions are not all individually badged.
- Use optional local Capacitor tooling to keep web dependencies unchanged. Native sync, device builds and Xcode were not run. Original audio licences require confirmation.
- T1 means fast math and schema coverage. T2 means monthly invariant sampling. T3 means browser flow. Data means a related validator. Earlier coverage maps group scenarios by nearest tier, not exhaustive assertions. Specific branches such as paid entitlements, all disease variants, every heir fallback and exact historical save versions remain unverified.
- T1 passed 12 cases. T2 ran two full fixed-seed sets plus the targeted rerun. Each had 20 lives per country across India, Brazil and the US. Five round trips compared serialized state. Repetition counts exact feed lines within the prior 12 entries. Stable means holding one job for at least 12 months at age 35.
- T3 used one 390 × 844 Playwright session. Start, birth, auto-play, Settings, export and developer access used the app. Later stages used accelerated in-page fixtures and game functions, including rendered quiz, planner, heir and review screens. Zero console errors. One screenshot saved as life-review.png.

## Final simulation before the last hiring adjustment
| Lives | Repeat | Avg months | Death ages | Stable | Married | Children | Business | Crime | Failures |
|---|---|---|---|---|---|---|---|---|---|
|60|0.00%|863|11–91|51.7%|63.3%|53.3%|36.7%|1.7%|0|

| Starting band | Minimum net USD | Maximum net USD |
|---|---:|---:|
|Poor|−10,395,151|5,334,506|
|Middle|−5,844,714|13,423,953|
|Rich|−6,676,374|22,165,074|

| Career field | Share | Career field | Share |
|---|---:|---|---:|
|Technology, engineering and science|1.7%|Medicine, health and care|13.3%|
|Business, finance and law|8.3%|Creative|23.3%|
|Education and public service|18.3%|Trades and manufacturing|26.7%|
|Agriculture, food and retail|35%|Transport and public safety|23.3%|
|Sports and entertainment|13.3%|Self-employed and freelance|23.3%|
|Faith and community|23.3%|Crime|1.7%|

## Remaining
- The last measured stable employment rate was below 55–65%. Raised baseline interview odds and reduced layoffs after that run. Built successfully but did not run a third full simulation. Large negative wealth tails need further balancing.
- Year mode reduces age presses. A 4–6 hour real playthrough has not been timed. The scripted simulation samples systems and does not prove every UI path, native save transfer or accessibility setting.
- No store submission or Xcode activity.

## Task 15 — Interface redesign
Added the five-tab paper shell, summary cards, grouped rows, floating controls, Me, theme settings, illustrated events, quiz styling and expandable feed entries. All 80 icons and 24 event files are present. The single 390 × 844 browser pass visited every tab, Me, Settings, Planner, year mode, dark mode and a forced event without console errors. Eleven unreviewed screenshots are in screenshots/ui/. Unit tests and simulation were skipped as requested.

### Decisions
- Theme and row discovery use separate browser preferences. Existing feed records derive categories from causes. Game rules and save version are unchanged.
- Me shows birth month and year because the game records no exact day. Health and Life Log open their existing panels.
- Before Money unlocks the tab shows an introduction. Teen pocket money and savings keep their original age gate. The four existing accessibility sizes remain available.
- Chips require actual cost or risk metadata. Handmade milestone scenes remain in use.
- Shared panels cover school and quizzes, university and higher study, jobs, founder and retirement (Career), savings, loans and tax or pension (Money), properties (Housing), family, partner, friends, children, classmates, tree and dating (People), health actions (Health), play, learn, parents, hobbies, pets and exploration (Activities). Trips uses Explore. A further selection may be needed in these panels.
- The browser check uses an isolated adult fixture. It does not verify every age gate, shortcut or visual detail. Final energy icon and pulse adjustments were build checked only.


## Task 17 - Playtest fixes
- Done - Updated floating controls, age feed, mobile layout, text sizing, icon transparency, theme colors, pay display, relationship lists and row navigation.
- Done - Added Career and Money summaries, quick actions and housing, vehicle and property cards.
- Decision - Reuse the existing game actions and deeper panels behind titled row views to preserve rules.
- Decision - Use residence currency for monthly pay and the existing autoplay setting for Auto/Hold.
- Checks - All three part builds passed. One mobile Playwright run produced Life, Career and Money screenshots in screenshots/fixes, left unviewed.
- Left - Final run output truncated. Verify every row title, ten menu cycles with one Month toggle, console errors and visual contrast by hand. Some secondary links open shared panels.

### Task 17 follow-up
- Added staff incident explanations, consequences and four existing responses on the business page. Added zero chips for absent costs in tuned event changes.
- Decision - The save tracks one staff index. Use the next roster member as the other participant in conflict copy, or the owner for solo staff. Preserve promotion in the staff list.
- Decision - Include a senior profile and compact browser output for coverage.
- Build passed. One 390 x 844 run checked 49 titles, 10 menu cycles and one toggle with zero errors. Saved three screenshots without viewing.
- Left - Full problem detail across other event categories and measured contrast remain incomplete. Titles do not verify content isolation on deeper shared pages.

## Task 18
### Decisions
- Use planner pools from age 13 and energy before then, with pocket money before adulthood and personal cash after.
- Keep existing skills and journal history. Show companion choices within each People category.
- Engine build passed. Catalog batches pending.

- Batch A completed with 52 childhood activities plus six shared choices. Family outings for young children are covered by their caregivers.

- Fixed the group-name collision in the row renderer.

- Batch B added. Work activities start at 16 and the night walk starts at 18.

### Task 18 status
- Batch C added. A, B and C catalog files complete. Skip regeneration on subsequent runs.
- Decisions: Counts use source batch, including cross-stage entries. Six shared records are separate. Added upper limits to all 19 legacy activities.
| Batch | Outings | Shopping | Nature | Home | Creative | Sports | Social | Learning | Wellbeing | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| childhood | 6 | 0 | 8 | 18 | 5 | 3 | 6 | 5 | 1 | 52 |
| young | 12 | 2 | 4 | 6 | 5 | 7 | 5 | 10 | 3 | 54 |
| adult | 12 | 2 | 3 | 15 | 4 | 4 | 8 | 8 | 4 | 60 |
| Shared | 0 | 0 | 0 | 0 | 0 | 0 | 6 | 0 | 0 | 6 |
- Final build passed. One mobile check failed on startup due to a missing outdoors icon. Replaced it with trips and verified all 172 unique catalog rows load with valid icons via Vite. No screenshots. Next run resume browser verification with scripts/activities-check.mjs.
- Remaining polish includes person-specific detail pages beyond People category lists, richer individual outcomes, and deeper cultural and stage filters. Existing non-catalog care actions retain their own feedback.

## Task 19
### Decisions
- Keep the location tier separate from maturity. Map older firms by site count, systems and staff while retaining cash and personnel.
- Use sales volume in local wage units as a customer estimate until the operations engine supplies customer counts. Complexity increases overhead and event risk.
- Keep existing manager automation. Sustained losses reduce maturity without deleting sites or staff.
### Status
- Part 1 committed locally. Ten stage definitions, thresholds, progress, complexity, planning and prototype actions, shrinkage and initial legacy defaults. Production build passed.
- Resume at Part 2. Current site purchases are temporary. Wire international, listed and handedOver flags in Parts 2, 4 and 5. Later stage unlock descriptions are previews until their systems ship.
- Parts 2–8, all five content batches, version migration and final checks pending. No simulation or browser check yet.

### Task 19 continuation decisions
- Expansion reserves the whole budget on approval. Chain projects open regional clusters, and acquisitions and mergers use external businesses.
Part 2 - Replace instant expansion with funded projects and milestone outcomes
- Task 19 supersedes zero-hour delegation. Both managers keep operations automatic with a half-hour oversight floor.
Part 3 - Connect operating decisions and staffing to business performance
Part 4 - Add rolling accounts, taxes, group reporting and equity actions
Part 5 - Add family council, heir training, estate handover and review score
Part 6 batch 1 - Food and retail
Part 6 batch 2 - Services and trades
Part 6 batch 3 - Tech and creative
Part 6 batch 4 - Large industries
Part 6 batch 5 - Generate 160 tasks, 256 sector incidents and 60 late-stage scenarios
Part 7 - Add business dashboard, separate action screens and change chips
- Sector events combine type-specific incidents and contexts. Corporate tax estimates use local brackets. Legacy firms retain their city and receive default operating records.
Part 8 - Migrate v11 and legacy firms and account for overdrafts

## Task 19 final checkpoint
### Decisions
- The no-repeat history now covers 260 journal entries. The existing 3% target remains unchanged.
- Track standards and oversight per site, with consolidated staff, payroll, stock and supplier contracts. Local turnover is estimated from equal sales shares. Acquisitions and mergers represent outside sites, not transfers of another playable firm's full books.
- Stage 9+ firms with a named living child successor bypass the generation limit. A professional CEO prepares the handover. Family role appointments currently cover children.
- Content uses type-specific data plus shared templates. Each type has ten stage tasks, sixteen incident variants, four paths and five or six roles. Shared late-stage events use ten conflicts across six stages. Response actions share costs and effects.
### Checks
- Parts 1–8 and five content batches implemented. Production build, check:business and check:text passed (294 repeats / 10,037 journal lines, 2.93%). V11 migration checked with a simulated firm.
- One Playwright run at 390 × 844 created a restaurant, advanced three stages, opened all eight actions and funded an expansion. Zero console errors. Ten screenshots saved without viewing. The per-site screen addition came after the browser run.
- sim:business runs 100 owners over up to 480 months with scripted hiring, investment, maintenance, decisions and handover. Most have ample starting capital and max sector skill. The scenario invokes the handover function directly, not the complete end-of-life UI.

| Types | Peak stages in order |
|---|---|
| Cafe, restaurant, grocery, clothing | 10, 10, 10, 10 |
| Salon, repair, cleaning, tutoring | 10, 10, 10, 10 |
| App, design, online shop, games | 10, 10, 10, 10 |
| Factory, farm, real estate, import/export | 10, 8, 7, 7 |
| Aggregate | 1–10 reached, 19 bankruptcies, 99% reached stage 5 |
| Integrity | 0 invalid balances, 0 dangling references detected, 0 repeats in a six-line window across 14,068 emitted entries |

Remaining depth: independent branch ledgers, detailed cross-border tax rules, negotiation with individual rival firms, full extended-family staffing and exhaustive result chips for nested actions. Hand-check a live older save and full estate succession before publishing.

## Task 20
### Decisions
- Retain legacy career metadata for pay and interview matching. Use structured gates for entry and promotion. Country work-age restrictions remain in force.
Part 1 - Model alternative career entry and promotion gates
Part 2 - Add education registry, career guide, route planner and study alongside employment
Part 3 - Add career profile format, professional development, tasks and workplace decisions
Batch 1 checkpoint - Software developer tasks, paths, workplace and events

### Task 20 resume
- [x] software_developer
- Technology batch 1 in progress. Next mechanical_engineer. 119 profiles remain across 12 fields.
- Existing catalog check passed. Part 5 validation, migration review, simulation and Playwright remain pending.
- Legal exposure affects reputation. Workplace risk rolls run monthly.
Show task details on touch screens and apply monthly workplace risks

### Technology and science profiles
- [x] mechanical_engineer
- [x] civil_engineer
- [x] electrical_engineer
- [x] data_analyst
- [x] cybersecurity_analyst
- [x] lab_scientist
- [x] environmental_scientist
- [x] it_technician
- [x] research_scientist
Batch 1 - Complete technology engineering and science profiles
- [x] doctor
- [x] nurse
- [x] dentist
- [x] pharmacist
- [x] paramedic
- [x] physiotherapist
- [x] psychologist
- [x] care_worker
- [x] lab_technician
- [x] public_health_officer
Batch 2 - Complete medicine health and care profiles
- [x] accountant
- [x] bank_clerk
- [x] financial_analyst
- [x] marketing_manager
- [x] hr_officer
- [x] sales_rep
- [x] lawyer
- [x] paralegal
- [x] consultant
- [x] insurance_agent
Batch 3 - Complete business finance and law profiles
- [x] graphic_designer
- [x] illustrator
- [x] animator
- [x] musician
- [x] game_designer
- [x] photographer
- [x] writer
- [x] journalist
- [x] video_editor
- [x] architect
Batch 4 - Complete creative profiles
- [x] teacher
- [x] professor
- [x] civil_servant
- [x] social_worker
- [x] librarian
- [x] tax_officer
- [x] diplomat
- [x] urban_planner
- [x] school_administrator
- [x] customs_officer
Batch 5 - Complete education and public service profiles
- [x] electrician
- [x] plumber
- [x] carpenter
- [x] welder
- [x] mechanic
- [x] factory_worker
- [x] construction_worker
- [x] machine_operator
- [x] tailor
- [x] site_foreman
Batch 6 - Complete trades and manufacturing profiles
- [x] farmer
- [x] fisher
- [x] chef
- [x] waiter
- [x] hotel_staff
- [x] barista
- [x] shop_assistant
- [x] store_manager
- [x] baker
- [x] grocer
Batch 7 - Complete agriculture hospitality food and retail profiles
- [x] bus_driver
- [x] taxi_driver
- [x] truck_driver
- [x] pilot
- [x] flight_attendant
- [x] train_driver
- [x] soldier
- [x] police_officer
- [x] firefighter
- [x] ship_crew
Batch 8 - Complete transport and public safety profiles
- [x] footballer
- [x] athlete
- [x] coach
- [x] actor
- [x] comedian
- [x] streamer
- [x] influencer
- [x] dj
- [x] model
- [x] presenter
Batch 9 - Complete sports and entertainment profiles
- [x] freelancer
- [x] content_creator
- [x] tutor
- [x] handyman
- [x] translator
- [x] event_planner
- [x] solo_app_developer
- [x] driver_for_apps
- [x] photographer_for_hire
- [x] founder
Batch 10 - Complete independent and freelance profiles
- [x] faith_leader
- [x] charity_worker
- [x] volunteer_coordinator
- [x] community_organiser
- [x] counsellor
- [x] youth_worker
- [x] aid_worker
- [x] fundraiser
- [x] place_of_worship_caretaker
- [x] chaplain
Batch 11 - Complete faith and community profiles
- [x] petty_thief
- [x] shoplifter_ring_runner
- [x] scammer
- [x] smuggler
- [x] gang_member
- [x] burglar
- [x] fraudster
- [x] hacker_for_hire
- [x] enforcer
- [x] crime_boss
Batch 12 - Complete crime profiles and preserve heat detention and colleague consequences

### Decisions
- Use the first branch when migrating unbranched jobs. Preserve rank and credit the corresponding minimum professional skills.
- Credit historical trade credentials for existing work, leave new optional courses unearned and preserve saved degree history.
Part 5 - Migrate existing workers and qualifications, improve career task cards and rank requirements

### Task 20 final check
- Done 12/12 fields, 120/120 careers, 960 job tasks, 1,440 decisions and 360 paths. Nothing outstanding on the career list.
- Build, check:careers including v12 electrician migration, and check:text passed. Text suite repetition 2.93%.
- Mobile 390x844 passed with zero console errors after bypassing the school exam in the temporary developer fixture. Captures in screenshots/careers. In development press Alt+J to open the developer menu.
- Decisions. After detention, prior convictions and previous stints can unlock later consequence events. This fixed the initial coverage gap for 10 illegal roles.
- Simulation uses an adult with strong health and study stats and a large cash reserve, comparing course costs and practising skills. It exercises work months, retraining and rehire, excluding wider life events. First branch varies by country for test coverage. Not an affordability test.

| Country | Reached | Mean qualification years | Mean peak rank | First branch | Invalid | Stuck | Repeated lines |
|---|---|---|---|---|---|---|---|
| Ethiopia | 120 | 2.07 | 5.39 | 1 | 0 | 0 | 0.63% |
| Oman | 120 | 2.07 | 5.41 | 2 | 0 | 0 | 0.55% |
| Switzerland | 120 | 2.10 | 5.40 | 3 | 0 | 0 | 0.67% |

- All careers reached at least 80% event coverage across the three runs. First manual check recommended with an existing worker, study alongside employment and review the next promotion gates.
