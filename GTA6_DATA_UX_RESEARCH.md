# GTA VI Planner: data and UX research

**Research snapshot:** 20 December 2026 · **Purpose:** guide the next development phases, not certify the game data or declare the app ready for publication.

## Executive summary

The strongest direction is **one calm companion for the player’s current objective**, not another crowded encyclopedia or another map. Keep the four existing top-level destinations—Story, Explore, Map and My plan—but make them share a single, reliable content and progress model. A player should be able to find a missable, open its mission or location, understand its deadline, and mark it complete without wondering which counter changed.

The biggest opportunity is a carefully sourced **Everything catalog**: item-level weapons, vehicles, outfits, masks, music, collectibles and secrets that explicitly goes beyond the game’s 100% requirement. The biggest risks today are incomplete coverage, uncertain information presented too confidently, separate map progress, small mobile controls, and publication rights.

**Urgent research findings:**

1. **1010 murals / Cheetah:** Several guides report that the Snapmatic post needed to start the hunt can disappear. The exact cutoff is disputed, and players have reported finding it later. The current planner does not appear to give a linked Chapter 3 warning. Treat this as **possibly missable; investigate and warn early**, not as a proven fixed deadline. [1](https://rarethief.com/gta-vi-1010-murals-and-free-grotti-cheetah-guide/) [5](https://www.gamebrief.net/gta-6/gta-6-1010-murals-missable-snapmatic-post-not-showing-up)
2. **Credit Check masks:** Multiple guides report a choice between two mask sets with only the selected set retained. The current `Credit Check` in-app steps do not mention the choice. The lockout claim is community-reported and needs verification; show the choice before the decision and preserve the uncertainty. [1](https://gamerant.com/gta-6-old-people-or-caricature-masks-credit-check-grand-theft-auto-6/) [5](https://gta6.house/guides/gta-6-all-masks-locations)
3. **Standout-vehicle counts conflict:** PowerPyx’s current database says **281**; another community guide reports **280**. Do not turn either into an unquestioned completion denominator until the difference is resolved by version and item identity. [1](https://www.powerpyx.com/gta-6-collectible-guide-progress-database/) [2](https://thegameswiki.com/gta6/wiki/collectibles)
4. **Progress may not follow the user into the map’s full-screen tab.** GTAVIMap is a separate origin and browser privacy policies may partition or block embedded storage. The app’s backup does not include the map’s own progress. Test this in Safari, Firefox and Chromium; explain separate export rather than promising sync. [2](https://jeanropke.github.io/GTAVIMap/) [1](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) [3](https://developer.mozilla.org/en-US/docs/Web/API/Storage_Access_API)

---

## 1. What the product should actually mean by completion

There are at least four different goals. Combining them into one unlabeled percentage would be misleading.

| Goal | Meaning | Recommended UI |
|---|---|---|
| **Story** | Missions, optional scenes, choices and missables on a particular playthrough | Chapter list with independent mission checkboxes; warnings before decisions |
| **In-game 100%** | The game’s own weighted checklist, which accepts partial sets in several categories | Existing target checklist; keep it separate from any exhaustive catalog |
| **Achievements** | Platform trophies/achievements, some with different requirements | Existing trophy list; distinguish PS grade from Xbox Gamerscore if verified |
| **Everything / collector goals** | A user-defined catalog of tracked and untracked items, variants, lore, one-time rewards and encounters | Category-by-category coverage, item states and explicit exclusions; do **not** claim a universal true percentage |

GTABase and PowerPyx describe 100% as a subset: for example, any 15 of 18 card sets, 100 of 125 flamingos, and 50 of 66 standard weapons. GTABase says checklist requirements remain achievable after the story; that does **not** mean all optional missions, variants or collectibles are unmissable. [1](https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist) [3](https://www.powerpyx.com/gta-6-100-completion-checklist-guide/)

### Why “everything” cannot simply mean one number

- **Choice-exclusive rewards:** if two masks are mutually exclusive on one save, a total of 100% for both would be impossible on that save. Support **not chosen / unavailable on this save**, not just checked/unchecked.
- **Platform and edition:** Wyman’s Cars are reported as Ultimate Edition exclusive; filter by edition without deleting the entries or silently counting them as unfinished. [3](https://www.ign.com/wikis/gta-6/Collectibles_and_Collections)
- **Duplicate locations:** the same collectible may have multiple world locations. One unique collectible and two pickup sites must not become two unique collectibles.
- **Versions and disputed totals:** show a source and version/date; preserve alternative counts until reconciled.
- **Not every cosmetic is a Progress Database entry.** Clothing, mask variants and music listings may not have an authoritative universal count. Mark a category as **in progress / unknown total** rather than inventing completeness.

**Recommendation:** make the default display category progress such as “12 of 130 indexed variants”; only show an “everything” aggregate when its scope is explicitly selected, the denominator is documented and mutually exclusive items are handled. A catalog can have “known,” “verified,” “needs review,” and “not yet indexed” counts without showing a misleading single percentage.

---

## 2. Current-app audit: what exists and what does not

Based on workspace inspection, not on a live playthrough:

- 203 mission/associated entries, with 136 original story/optional guidance records and 67 side-guide records. Having a record is **not** proof every branch, step or missable is verified.
- 55 manually tracked PS-style trophy records; current data is a sourced summary, not a game connection.
- Six collection strands with 73 named clues. These are useful leads, **not** all cards, weapons, clothing, vehicles, animals, music, masks or locations.
- Ending tool supports manual profiles, relationship, savings and a few goals. It does not model all endings, decision prerequisites, alternate profiles or conflicts.
- Story cards and some detail views use 203 sourced mission images; rights and mission-by-mission relevance have not been independently cleared. Local images total roughly 95 MB plus 6.9 MB of responsive thumbnails.
- Embedded GTAVIMap supplies a far broader map experience, including its own search, categories, tracking and save import. It is **not** the planner’s synchronized database.
- Planner progress is local with JSON backup/import; no account sync. Existing `localStorage` writes catch and suppress errors while the header still says “saved on this device.” This can falsely reassure the player if saving fails.
- Search currently operates only in the selected chapter and returns a mix of source links and local warnings; it does not yet find the wider catalog.
- Navigation is now four main areas, but deeper states are mostly component state, not bookmarkable URLs; browser Back, refresh and sharing need a deliberate navigation model.

### High-risk wording / data fixes

1. Add the potentially missable **1010 post** and **Credit Check mask choice** to the mission and chapter warnings once the facts are reviewed. Do not imply a specific 1010 percentage cutoff is proven.
2. Review the ending planner’s “Jason takes the fall” checklist: it currently treats **Professional for both** as the desired state, while MetaForge also reports Hardened can qualify. Make it clear that this is a conservative target, **not a necessary condition**, and disclose disagreement. [8](https://metaforge.app/gta-6/gta-6-endings-how-to-get-every-ending)
3. Keep the difference between a **location**, **a collectible item**, and an **in-game total** visible. A map marker count is not necessarily a unique-item count.
4. Verify that mission thumbnails actually depict their mission; do not imply generic/illustrative images show an exact item or place.
5. When a category is partial, say how many entries have usable directions, rather than merely showing a category card.

---

## 3. Data research: what a real completionist catalog needs

### Source-backed coverage targets (not promises of verified completeness)

| Domain | Illustrative source-reported scope | What the app should store |
|---|---|---|
| Cards | 480 unique cards in 18 sets | Set, unique card/variant, alternate locations, acquisition and found state |
| WAiNK | Several categories of scans; total requires reconciliation | Scan target vs location, requirements, category and source |
| Flamingos | 125 reported, 100 needed for in-game 100% | Individual collectible, location, photo/directions and found state |
| Weapons | 66 standard weapons plus 130 variants reported | Base weapon, variant, mission-exclusive risk, method and alternate availability |
| Vehicles | 277 base models plus 280 **or** 281 standout variants | Base vs standout, scan vs ownership, garage/registration and version disagreement |
| Animals | 255 reported | Species/breed, encounter region, study vs hunt and conditions |
| Exploration | 33 underwater discoveries; publications and book swaps; 2 unique playlists | Unique record vs map marker; character/gear/time prerequisites |
| Cosmetics | 79 reported discovered styles; watches also appear in map categories; many additional clothing/mask items | Character, wardrobe state, edition, acquisition, one-time/mutually-exclusive choices; unknown total where necessary |
| Activities | 397 reported stunts; 42 drone races; other sports and challenges | Individual location/event vs unique completion goal; route and optional video |
| Secrets / lore | No reliable universal total | Discovery, evidence, location, spoiler level, source and confidence; avoid invented completion percentages |

PowerPyx’s Progress Database outline is a useful research **index**, not permission to copy its articles, images or complete proprietary data. IGN describes the differences between standard weapons, variants, standalone vehicle versions, and discovered styles. [1](https://www.powerpyx.com/gta-6-collectible-guide-progress-database/) [3](https://www.ign.com/wikis/gta-6/Collectibles_and_Collections)

### Masks and clothing

The research surfaced shop masks and several named free or encounter rewards, including a reported Credit Check choice. Treat individual shop inventories, prices, exact location names, edition restrictions and exclusivity as leads to cross-check against a second independent guide or gameplay before labeling **verified**. The sources disagree in places and derivative pages are not necessarily independent confirmations. [3](https://gta6.house/guides/gta-6-all-masks-locations) [4](https://gamerant.com/gta-6-old-people-or-caricature-masks-credit-check-grand-theft-auto-6/)

### Music: separate unlocks from song discovery

Two unique playlists are described as in-game unlocks, but a tracklist is a reference database—not automatically a collectible or an owned track. Sources count stations and credits differently; VICE’s station-listing count and The Games Wiki’s soundtrack totals use different boundaries. Store **station, track title, credited artist, appearance/source, and unlock status** separately. Don’t promise playback, reproduce audio or imply each song can be collected. [1](https://www.vice.com/en/article/gta-6-radio-songs-list/) [4](https://thegameswiki.com/gta6/wiki/soundtrack)

### Choices and endings

Build a **choice → consequence → evidence** model, not just a list of labels:

- character, mission, chapter, event trigger, choices, known/possible consequence, affected profile/relationship/reward, time limit, prerequisites, mutually exclusive rewards and source;
- differentiate **temporary**, **permanent**, **unknown** and **conflicting** effects;
- keep endings behind explicit spoiler controls; let the user enter their own stats and intended route;
- show conservative guidance as such, not as a verified requirement. For disputed branches, offer a side-by-side source comparison rather than declaring a winner.

Guides disagree on some details, including Halifax timing and finale branches; consensus is not a replacement for playthrough verification. [1](https://www.powerpyx.com/gta-6-dubious-provenance-visit-the-antique-store-walkthrough/) [3](https://gamersuniverse.eu/en/gta-6-should-you-trust-halifax-dubious-provenance) [8](https://metaforge.app/gta-6/gta-6-endings-how-to-get-every-ending)

### Proposed record model

Use stable IDs rather than titles or array indices. Suggested separate entities:

- `Item`: canonical ID, category, name, variants, character, edition, spoiler level, 100%-requirement relationship, status and coverage.
- `Occurrence`: stable ID, item ID, source-specific location/coordinates, entry requirements, instructions, media and map link. Many occurrences can refer to one item.
- `Mission` and `Choice`: stable IDs, order/chapter, conditions, consequences, mutually-exclusive alternatives, risk and source claims.
- `Claim` / `Source`: URL, publisher, author if known, access date, original publication/update date, version/platform, evidence type, license/permission status and caveats. Claims can have opposing sources.
- `Progress`: profile/save ID + stable item or choice ID + state (`unknown`, `todo`, `done`, `missed`, `not available`, `not applicable`) and optional user notes. Personal map marks remain separate unless explicitly linked.

Make the content database versioned, validate it on build, and maintain redirects/aliases for renamed or merged IDs. A source URL alone is not proof; do not copy text or imagery just because it is easy to scrape.

---

## 4. UX research and recommendations

### Keep the interface simple without hiding the important parts

NN/g’s progressive-disclosure guidance recommends showing primary decisions first, revealing secondary information on demand, and avoiding deep nesting that leaves people lost. Its research also favors visible core navigation over hiding everything behind a hamburger. This supports the current four destinations and phone bottom bar, but **our particular labels and structure still need testing with actual players**. [1](https://www.nngroup.com/articles/progressive-disclosure/) [4](https://www.nngroup.com/articles/hamburger-menus/)

### Recommended information architecture

1. **Story** — current chapter, single-column illustrated mission list, checkboxes, expandable guide; keep critical warnings visible inside the relevant mission. No pagination.
2. **Explore** — start with a search and a few recognizable categories: Collectibles, Gear & style, Vehicles, Wildlife, Music, Secrets. Each opens an item list with an image, name, status and one important badge; details expand only when requested.
3. **Map** — existing GTAVIMap integration and link to its own full-screen view; explain separate progress and backup in one concise line with a help expansion.
4. **My plan** — ending/profile planner, missables, in-game 100%, achievements and backups. Provide a prominent “Everything catalog” entry that links back to Explore rather than introducing another main nav item.
5. **Search** — accessible from the header and, on desktop, a keyboard shortcut only after its discoverability and conflicts are tested. Search across names, item aliases, missions, categories and locations; provide chapter/spoiler controls, with clear type labels.

### Key flows to design and test

- **Resume:** choose Chapter 3 → find Credit Check by image/name → see mask warning → mark mission complete without opening it.
- **Collect:** search for a named weapon or card → see whether it is unique, where to get it, whether it is missable, and its source → mark the item (not just a location) complete.
- **Plan an ending:** enter current stats → choose an ending → inspect spoiler-gated conditions and unresolved claims → make a save; no promise that entered stats guarantee an outcome.
- **Recover:** export planner backup and GTAVIMap backup separately → clear data in a test browser → import both in the correct place → verify nothing silently disappears.
- **Spoiler control:** default to current chapter for story-specific content; let users intentionally reveal later material. Do not treat spoiler-sensitive data as invisible to accessibility tools while it is visually hidden.

### Interaction details

- Retain one independent mission-level checkbox and accordion per row; never put checkboxes on individual walkthrough steps.
- Add actual history/deep links for section, item and chapter without placing private progress in URLs. Browser Back should return to the prior section/card; reload and share should open the same public content.
- Mobile: retain visible labels on the four-item bottom bar; avoid an additional row of competing top-level tabs. Preserve space above the bottom bar and safe-area inset; keep the full map’s controls reachable.
- Long category lists: responsive search and sensible filters with item counts, **no pagination on chapters**. Use incremental rendering/windowing only if measurements demonstrate a need; preserve keyboard access, screen-reader structure and searchability.
- Empty states should say what to do next, not imply a category is finished. Display source and uncertainty at the point of use, with full citations one tap away.
- Keep short descriptive labels and meaningful images; decorative images can have empty alt text, while evidence screenshots need a useful description.

### Accessibility audit priorities

WCAG 2.2 AA target-size minimum is generally **24 × 24 CSS px**, subject to specified exceptions; **44 × 44** is a useful enhanced target for important touch controls, not the AA minimum. Normal text generally needs 4.5:1 contrast and large text 3:1, with exceptions. Focus must not be hidden behind fixed UI. [1](https://www.w3.org/TR/WCAG22/) [3](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)

A quick 390px DOM inspection found a **23 × 23px** collection found button and a **15 × 15px** mission help button. The mission checkbox itself measured 20 × 20px, but its surrounding clickable label measured 31 × 44px, so the effective target and spacing need proper evaluation—not an automatic failure claim. Check all controls, 200%/400% zoom, keyboard-only navigation, focus visibility above the bottom bar, screen readers, reduced motion, contrast and horizontal scrolling. Follow WAI’s accordion pattern and test real assistive technologies, not only automated rules. [1](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/) [2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)

### Real usability testing

Recruit a small mix of story-first, completionist and phone-first players. In separate 20–30 minute sessions, ask the five tasks above without telling participants where to click. Record confusion, unexpected navigation, missed warnings and accidental progress changes. Iterate, then retest. Five participants can be a useful start for **qualitative issue discovery**, not evidence that a population-level success percentage is established. No independent user study has yet been run for this app. [1](https://www.nngroup.com/articles/5-test-users-qual-quant/) [5](https://www.nngroup.com/articles/usability-101-introduction-to-usability/jn/)

---

## 5. Map strategy: build around GTAVIMap, not a competing clone

The user specifically selected GTAVIMap. Keep it as a separately maintained map; don’t replace it or claim that the planner controls its data. GTAVIMap describes categories, found tracking, export, route tools and save-progress import. It says its collected data may be reused subject to game-owner rights, but its original source code requires author permission for reuse/redistribution. This is **not** a blanket license for game art, code or every linked asset. [2](https://jeanropke.github.io/GTAVIMap/)

**Useful product patterns to borrow as ideas, not copy code/art:** category lists, direct links to a marker where officially supported, hide-found, compact item details, map filters, route planning, and per-save profiles. MapGenie shows categories, measurement/radius tools and an embed option; GTAVIMap already has many discovery/route features. [1](https://mapgenie.io/grand-theft-auto-6/maps/leonida)

**Before integration work:**

1. Check documented deep links and test them. Do not assume a query parameter or invent coordinates.
2. Confirm whether the map owner offers a supported API or postMessage contract before attempting shared progress. Do not use scraping hacks to manipulate the embedded UI.
3. If no supported sync exists, provide two clearly labeled export/import instructions and avoid an inaccurate unified count.
4. Test privacy modes and storage partitioning. A mark in the embedded map may not be the same storage as in a top-level map tab; actual behavior is browser-dependent. [1](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) [3](https://developer.mozilla.org/en-US/docs/Web/API/Storage_Access_API)
5. Be honest that the embedded external map needs network and can change independently. A later offline planner shell would **not** make this third-party map offline.

---

## 6. Performance, storage and reliability

### Already improved

Responsive 320/640 WebP list images preserve original high-resolution JPEGs for opened mission details. In a local Chromium comparison, mission-image response bytes on the initial Story view dropped from about 23.32 MB to 0.329 MB at 1440px and 24.60 MB to 0.343 MB at 390px. These are one local run’s image responses only, **not** field Core Web Vitals or a guarantee for every device.

### Next technical improvements

- **Storage truthfulness first:** replace silent `catch {}` on progress writes with a visible “couldn’t save” state and an immediate export/retry option. Handle unavailable/private storage and quota errors.
- Use **IndexedDB** for a larger versioned item catalog and per-item progress if scale warrants it; migrate old localStorage transactionally, keep a pre-migration export, test old backup versions and rollback on failure. Do not migrate simply to claim speed.
- Keep backups versioned, validate strictly, preview import changes, offer replace/merge only when semantics are safe, and never silently import/overwrite third-party map data.
- Request persistent storage only after explaining why; browser permission and eviction rules vary, and users can still clear site data. Keep export available regardless. [1](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) [4](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Basic_Terminology)
- Load large databases per category when requested; reserve image dimensions, use responsive variants, avoid loading original images in list views, and limit expensive map/3D work on constrained devices. Preserve full images for viewing if rights allow.
- Consider an installable PWA and offline **planner** only after defining cache boundaries, update/rollback behavior and offline tests. Cache the app and chosen content, not all ~100 MB of images or third-party maps by default. Do not equate installability with working offline. [5](https://developer.chrome.com/blog/update-install-criteria?hl=en) [4](https://developer.chrome.com/docs/workbox/service-worker-overview)
- Measure with Lighthouse/DevTools on representative phones and field data if a privacy-appropriate measurement approach is later chosen. Web.dev’s good targets at the 75th percentile are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1. They are goals, not measured results for this project. [2](https://web.dev/articles/vitals)

---

## 7. Publication: permission, privacy and quality gates

**Rights are a release blocker, not solved by attribution.** Rockstar’s policy generally describes occasional non-commercial fan use but reserves takedown rights, addresses spoiler restrictions and expressly says its policy does not apply to certain digital publishing uses; seek permission or advice for this project’s exact distribution, monetization and spoiler presentation. GTABase mission images, copied icons or third-party map assets may have separate owners and terms. Being able to download an image does not establish a license. [1](https://support.rockstargames.com/articles/7bNaeoMFTV0iUDGhStTXvz/policy-on-posting-copyrighted-rockstar-games-material) [2](https://www.rockstargames.com/legal?_gl=1*13y86e1*_gcl_au*NTU5OTQxNjE5LjE3ODcyNzM1MzA.*_ga*MjEwNjQ0MTEwOS4xNzg3MjY5ODQ1*_ga_PJQ2JYZDQC*czE3ODcyNjk4NDQkbzEkZzEkdDE3ODcyNzM1OTAkajMyJGwwJGgw)

Prepare an asset registry: owner, origin, license or written permission, scope, expiry, attribution and replacement plan. Use approved imagery or original assets when rights are unclear. Do not host soundtrack audio without proper rights.

For a public site, review hosting, analytics, logs and embedded third parties with qualified privacy/legal advice appropriate to the deployment. Provide a clear privacy notice, data retention/deletion procedures and honest descriptions of local vs third-party storage. Do not promise privacy or regulatory compliance without review.

Release gate checklist:

- rights/attribution reviewed; sources and content-update process documented;
- no critical false certainty or knowingly missing high-risk chapter warning;
- keyboard, touch, screen-reader, zoom, contrast and reduced-motion testing completed;
- desktop Chrome/Firefox/Safari and iOS/Android browser testing, including actual GTAVIMap storage behavior;
- backup export/import, malformed input, storage denial/quota, refresh, browser Back, offline and update/rollback tested;
- error reporting, dependency security audit, HTTPS, hosting/recovery and privacy review;
- representative usability testing; realistic performance measurements;
- clearly labeled incomplete catalog, external map and community-reported data.

---

## 8. Recommended implementation sequence

### Phase 1 — protect the player

- Add source-linked **1010** and **Credit Check masks** warnings with uncertainty, linked directly to the relevant missions and chapter view.
- Fix false “saved” status on storage failure; add an obvious backup entry to My plan and explain separate map backup.
- Make controls easier to tap; review focus and bottom-bar overlap.
- Acceptance: warnings visible at the right decision points; no false fixed 1010 cutoff; saving failure simulated and displayed; existing progress and backups retained.

### Phase 2 — make data trustworthy

- Create a versioned source/claim registry and canonical item/occurrence model.
- Build a review queue for contradictions, screenshots, edition and update version. Migrate by stable ID with a rollback path.
- Acceptance: no duplicate unique items from alternate locations; source and confidence available on every new item; backup migrations tested.

### Phase 3 — ship complete categories, one at a time

- Start with 130 weapon variants and mission-only risk; then cards, playlists, vehicles and masks/clothing.
- Each category must have a documented denominator, individual records, methods, source/rights review, status tracking and explicit gaps before it is called complete.
- Acceptance: source-by-source reconciliation, unique-item vs location tests, independent review of a sample, no content presented as game-tested unless it was.

### Phase 4 — endings and profiles

- Expand choices and branching through sourced claim records, include conflicting conditions, optional spoiler reveal, and save-specific mutually exclusive rewards.
- Acceptance: users can compare goals without losing current stats; uncertainty is obvious; no automatic guarantee from manually entered data.

### Phase 5 — publishable experience

- Add global search, URL/history navigation, accessibility improvements, PWA/offline planner decision and responsive-performance budgets.
- Run the usability sessions and publication gates above. Only then decide on accounts or cross-device sync.

**Estimated scope:** an item-complete, independently checked catalog is a substantial ongoing content project, not a single UI pass. The practical definition of “done” should be set category by category, with provenance and current gaps visible.
