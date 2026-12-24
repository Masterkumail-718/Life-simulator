# Life

A portrait-first life simulator from birth through age eighteen. The calendar plays automatically to age three, with small choices along the way. Later, spend time with family, build friendships at school, and shape a daily routine in the teen Planner. Each new life starts in a population-weighted country with a household, wealth band, culture, school system and seeded world. First Rain still opens as an interactive rainy-day scene.

## Run and verify

Use Node.js 22.12+, Node.js 24, or Node.js 26+.

```sh
npm ci
npm run dev
npm test
npm run check:countries
npm run check:names
npm run check:questions
npm run check:text
npm run check:browser
npm run build
npm run sim
```

Choose **Begin a life**, **Continue**, or **Settings** from the start menu. Your first button tap enables audio when sound is on. To test on an iPhone, run `npm run dev -- --host 0.0.0.0` and open Vite’s Network URL in Safari on the same local network. Use `npm run preview -- --host 0.0.0.0` to serve the production build.

In a dev browser console, run `await lifeDebug()` to simulate ten seeded lives and print the journal repeat rate. `npm run check:text` checks authored copy and the same ten-life journal sample. It counts exact repeated lines within each life, including entries that later leave the visible journal. `npm run sim` simulates 1,000 lives through age eighteen and writes its population, wealth, stats, sleep, planner, repeat-rate and save-size results to `reports/sim.md`. Use `npm run sim -- --lives 1000 --seed 1` to reproduce the default cohort with an explicit seed.

## Add content

| Content | Where to edit |
| --- | --- |
| Baby moment cards | [baby.ts](src/data/baby.ts) contains seven ordered age bands. Add a label, style, sensory detail and optional milestone to an age band. Each action uses four outcome patterns. Change prompt frequencies, response time, cooldown, age bands and effects in `task04.baby` in [config.ts](src/config.ts). |
| School actions | [campus.ts](src/data/campus.ts) defines actions, targets, timetable, interests, personality hints, reactions, clubs and games. Actions choose a tuning group in `task04.school.interaction`. The group sets age, Energy, cooldown, learning and relationship effects. [campus.ts](src/campus.ts) builds action descriptions by age band. |
| School template | Add a complete entry to [schoolTemplates.ts](src/data/schoolTemplates.ts), then map countries to its id in [countries.ts](src/data/countries.ts). Keep the age stages continuous from 3 through 22 and run `npm run check:countries`. |
| Name pool | Add an id to `NAME_POOL_IDS` and a pool with male, female and neutral names, surnames and surname style in [pools.ts](src/data/names/pools.ts). Point a country's `namePool` at it and run `npm run check:names`. |
| Festival | Add the id and month rule to [festivalCalendar.ts](src/data/festivalCalendar.ts), give it a name in [culture.ts](src/data/culture.ts), and map the id in the relevant country records. Festival events use four variants per age band and may use the child's regional food token. Run `npm run check:countries` and `npm run check:text`. |
| Events and chains | [events.ts](src/data/events.ts) defines core events. Add everyday observations or school choices in [extraEvents.ts](src/data/extraEvents.ts). Each sensory detail expands into five variant lines. Key arrivals such as First Rain can supply hand-written variants. Each event uses an explicit tuning entry or a default weight and effect group. In [journal.ts](src/journal.ts), `queueNext` schedules follow-ups using the configured month delay. |
| Activities and parent activities | [activities.ts](src/data/activities.ts) holds individual activities. [childhood.ts](src/data/childhood.ts) holds parent activities, milestones, and illness labels and care. Their thresholds and effects are in [config.ts](src/config.ts). |
| Trait | Add an id and display label to [traits.ts](src/data/traits.ts), then connect it to choices through `traitActionMap` or a context in `modifies`. `addTraitXp` records a reason and clamps scores. |
| Stat | Add the field to `Stats` and its initial value in [config.ts](src/config.ts); update baseline/drift handling in [stats.ts](src/sim/stats.ts), display labels in [screens.ts](src/screens.ts), and save validation/migration in [life.ts](src/life.ts). Add a clamping and migration test. |
| Feature | Add an id, unlock age, target and one-line hint to [features.ts](src/sim/features.ts), add the button badge and first-open handling in [screens.ts](src/screens.ts), and persist its seen flag through [life.ts](src/life.ts). |
| Quiz questions | [questions](src/data/questions) contains grade and subject JSON banks. Grade 0 means kindergarten. Keep IDs and prompts unique, provide four distinct options, and use a zero-based correct index with an explanation. Edit [question-facts.txt](scripts/question-facts.txt) or [math-questions.mjs](scripts/math-questions.mjs), then run `node scripts/generate-questions.mjs --write` to regenerate. Use `npm run check:questions` to verify the result. |
| Countries and birth culture | [countries.ts](src/data/countries.ts) maps country records to regional names, one of eight reusable school templates, a language, festivals and family norms. Population weights decide birth location by default. [pools.ts](src/data/names/pools.ts) supplies the regional name lists. Country data is approximate; see [SOURCES.md](src/data/SOURCES.md). Run `npm run check:countries` and `npm run check:names` after edits. |
| Traits, skills and teen routines | [traits.ts](src/data/traits.ts) and [skills.ts](src/data/skills.ts) define the tracked qualities. [teen.ts](src/data/teen.ts) contains age 10–18 quiet observations and events. Planner constraints, effects and day presets are in `task05.planner` in [config.ts](src/config.ts). |

## Task 05 playthrough

The Life Log groups entries by year and keeps the most recent 300 entries searchable, with compact excerpts for older years. The Month/Year switch appears when baby autoplay ends at three. A Month press advances one month and a Year press advances twelve. Both call the same monthly simulation. Choice cards pause the current press and finishing the choice resumes the remaining months.

At thirteen, the Planner unlocks with fixed school time and adjustable sleep, daily tasks, study, family, social time, hobbies, rest and exercise. Sliders redistribute hours across the day and show the next monthly action point allocation. Changes take effect on the next tick. The profile shows stats, skills, languages and defining traits. At eighteen, the chapter card offers a replay of the same seed, a new life, or continued play at the chapter cap.

Settings include larger text, reduced motion and audio controls. For development only, tap the version label seven times to open the developer menu. It can set a new life’s country and wealth band, adjust the active life, change time scale and simulate months. The menu is omitted from production builds.

### Journal text

[journal.ts](src/journal.ts) combines opening and sensory atoms from [journal data](src/data/journal.ts). [descriptions.ts](src/data/descriptions.ts) supplies age-band phrasing and name tokens. Other tokens add weather, time of day, a child’s temperament, and favourite toys, foods or songs. Candidate lines get stable compact IDs from their resolved text. The journal prefers lines it hasn’t used before and blocks repeats in the most recent 40 entries. Each life stores its most recent 300 entries and a compact count and excerpt for each age with older entries. Event selection has an 18-month cooldown per event and downweights events seen in the previous 36 months.

### Saved lives

The index uses `life.slots.v3`. Each life has its own record under `life.lives.v3.*`; sound, Auto-play and prompt frequency use the global `life.global.v3` record. The previous single `life.save` migrates to the first slot, including completed milestones and First Rain, when available. **Switch life** saves the active life and opens the picker. **Let go** deletes only the named slot after confirmation. If storage fills up, the game keeps the latest state in memory and retries it when space is freed. With storage disabled, the slot picker and settings work for the open page.

### Replace placeholder art and sound

Keep the PNG and WAV filenames. [public/assets/ui](public/assets/ui) includes `life_portrait.png`, school and family portraits, `icon_school.png` and `icon_sick.png`. The life portrait and sickness indicator have drawn fallbacks. [public/assets/header](public/assets/header) lists optional layers and registration sizes. Missing header PNGs use the built-in drawing. Restart Vite after adding a new optional layer. First Rain uses its existing registered PNGs and M4A audio in [public/assets/first_rain](public/assets/first_rain). The Noto Serif Display font ships locally with its SIL Open Font License.

## Assumptions

- Automatic months take 2.5 seconds at 1×, with 2× and 4× speeds available. Year mode processes the twelve monthly ticks of a year in one turn.
- Baby prompts use real time at every speed and pause the calendar while open. **Off** suppresses scheduled prompts. **Do something** remains available on its own cooldown. A saved unanswered card can time out on return.
- School replaces the teacher and refreshes part of the class at each birthday after enrolment. A school friendship requires repeated contact, and some classmates remain acquaintances. Close friends who change school can stay in Relationships. For homeschool, the parent teaches and existing siblings or neighbours can count as classmates. Classes, clubs, status and habits belong to the current life.
- New favourites are picked each year and can turn up in the journal. Having no event or small observation is a valid quiet month. The debug percentage measures repetition inside each life, since two different players can experience the same event.
- The first chapter ends at age eighteen. A replay or a new life uses an available slot. Continuing holds the displayed age at eighteen and pauses new story and world outcomes. The stored month counter stops at 120 years. With unavailable storage, closing the page ends the memory-only session.
- Birth country selection uses rounded population weights. Uniform country weighting remains available for tests. Household wealth is sampled from a country-level illustrative spread and nudges starting conditions; it never fixes a life outcome.
- Country records use representative name pools, languages, school templates and festivals. The offline calendar computes movable months for Lunar New Year, Eid al-Fitr and Carnival. Diwali uses a month table through 2044 with a representative November fallback. Regional differences in festival observance and naming are simplified.
- All country, currency, demographic, school, festival, wealth, tax, healthcare and legal fields are approximate gameplay inputs, often regionalized. They are not real-world guidance; see [SOURCES.md](src/data/SOURCES.md).
- Stats are normalized from 0–1 in saves and calculations, then shown to players as 0–100. Trait and skill scores are stored directly on a 0–100 scale. This keeps existing stat math stable while extending the save model.
- The baby stage covers ages 0–2 and automated play ends at the third birthday. The chapter cap is eighteen; continued play keeps the displayed age at eighteen while the save and simulation model support data up to 120.
- The Balanced teen plan uses nine hours of sleep with six fixed school-and-travel hours. A school block is the only active fixed schedule in this task; job and university blocks are reserved for later tasks.
- The default game year uses the device's current calendar year. The seed selects a starting month. Festival months then follow the saved calendar year.
- Teen writing uses quiet observations and generic non-romantic events only. University, jobs, property, money systems, relationships and other later-life systems remain placeholders for their later task parts.
