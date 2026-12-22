# GTA VI planner: research and implementation plan

Research date: 20 December 2026. Spoilers kept to a minimum.

## Important prototype audit

The existing planner is a visual prototype, not a reliable guide. Its missions, missables, endings, achievements, collectible types, locations, map and profile defaults contain invented example data. Its percentage is an invented formula, not the in-game 100% calculation. Video buttons lead to YouTube search results, not verified video guides. Existing imagery should be treated as illustrative rather than verified in-game screenshots. A prominent warning has been added to the app; do not rely on the prototype for gameplay decisions.

## What the sources say

- Rockstar announced the game was available on PS5 and Xbox Series X|S on 19 November 2026. Its launch post links its printable map and the official IGN guide. [Rockstar launch announcement](https://www.rockstargames.com/newswire/article/39akk424a9oo53/grand-theft-auto-vi-now-available)
- GTABase reports that the in-game 100% checklist appears after the story, but earlier progress counts. It says story contributes 50%, not the prototype's 60%; optional tasks contribute 6%, and gang operations 3%. It reports all 100% requirements remain achievable after the story. [GTABase 100% guide](https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist)
- Examples of GTABase's targets: 100 optional tasks, 39 gang operations, 15 of 18 card sets, 100 WAiNK locations, 33 underwater discoveries and 100 of 125 cocaine flamingos. These are requirements, not a complete database of individual locations. [GTABase 100% guide](https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist)
- PowerPyx describes optional missions that can be missed, including Shirley's Chapter 1 missions and the time-sensitive Race Against Yago. It states missable missions are not required for trophies or 100%; it advises completing hourglass missions promptly. [PowerPyx walkthrough](https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/), [GTABase Race Against Yago](https://www.gtabase.com/gta-6/strangers/race-against-yago)
- Sources differ on some specific missables and consequences. Do not conflate a missable mission with a permanently missable 100% requirement. For example, a secondary summary flags disagreement over Bad Driver!; resolve with direct primary guide comparisons and game testing before classifying it. [Missables comparison](https://gamertagmythras.com/blog/gta-6/gta-6-points-of-no-return-missables)
- IGN's guide describes mission walkthroughs, an interactive map and checklists. Rockstar links it as the official strategy guide. [IGN](https://www.ign.com/wikis/gta-6) (direct fetch returned 403 during research; summary based on search index and Rockstar's launch page).

## Next implementation milestones

1. Replace the invented sample dataset rather than quietly mixing it with real data. Keep previous progress isolated under a versioned key so placeholder completion cannot corrupt real tracking.
2. Build a sourced content model with source URLs, last verified date, confidence/status, spoiler level, platform/version, prerequisites, 100% relevance and separate missable/trophy flags. Mark unknown fields unknown.
3. Implement the actual weighted 100% checklist, using explicit category weights and counters. Cross-check rules with the game; avoid presenting a partial dataset as full game completion.
4. Add independently verified mission and missable records first; attach actual direct video URLs only after reviewing each video, otherwise label a YouTube search link as a search.
5. Use properly licensed or permissioned imagery and map assets. Secure rights before copying Rockstar, IGN or GTABase maps, images, text, pins or guides. Attribute sources and write original summaries. Until a map asset and positions are verified, label it as illustrative and don't imply marker precision.
6. Add spoiler opt-in, manual saves reminder, readable keyboard-accessible controls, search/filter, responsive layout, offline/local progress, export/import, and explicit clear/reset confirmation. The profile should start blank and be clearly user-entered, not inferred from the game.
7. Test data accuracy and user flows across desktop/mobile, then investigate actual endings and secrets with clear spoiler labels and source-by-source verification.

## Limitations

This is a research snapshot, not a complete verified game database. No map coordinates, full mission lists, actual endings, individual video guides or media rights have been verified in this pass. Guide claims may change with patches or corrections; record verification dates and versions.

## Audit pass — 20 December 2026

- Cross-checked PowerPyx's list of weapon variants marked MISSABLE against FieldGuide. Added Marabunta Grande Hobo encounter and retained explicit uncertainty about recurrence; the other named variants already have entries. PowerPyx reports Gil's practice safe can be completed before Chapter 3 ends, and a conditional later Monty pickup by the pool if Monty was killed there. The planner now shows these qualifications instead of implying a single certain window.
- Added Game8-sourced warnings for temporary free-roam lockout in Sunset and Three Plate Club gym access after VCIA Takedown, plus a conservative Cartel Heist warning. Linked warnings to mission accordions. Not an exhaustive independent audit of all mission choices, collectibles, and endings.
- Added a collapsed ending-planning panel with warnings that thresholds and outcome counts are disputed; no playthrough testing performed.
- Images: all 203 mission records had valid local 320×180 thumbnails. Replaced 51 with mission-page images at 640×360 or 960×540, recorded in `src/data/imageAudit.json`. The other 152 image-page requests returned HTTP 429; no attempt to bypass rate limiting. Existing lower-resolution thumbnails remain. Source image rights were not established.
- Linked two directly identified mission videos from search results. They have not been watched or independently validated; other mission video links remain clearly labeled searches.

## Continued audit — 20 December 2026

- Retried the 152 previously rate-limited image pages at a respectful sequential pace after access resumed. All 203 mission thumbnails now come from their linked mission pages at least 640×360 (most approximately 960×540); `src/data/imageAudit.json` records asset URLs. Artwork rights are not independently established. Image relevance was inferred from its mission page, not independently verified in gameplay.
- Added a manually tracked 55-entry achievement/trophy list, using PowerPyx's list and roadmap. PowerPyx reports no missable trophies and says the Chapter 1 balcony scene is not required for Positive Mental Attitude; this remains sourced, not independently playtested. Trophy grade reflects PS5, not Xbox points. Tracker data uses the existing backup's `done` record.
- Added actionable Clock Out and Halifax entries and mission-linked warnings; flagged Clock Out as missable based on PowerPyx's 4 p.m. deadline. Halifax trust-choice effects are disputed across guides; this is stated in-app.
- Compared GTABase and MetaForge endings: they disagree on whether shooting Méndez or taking his deal leads to the Rocco route. Both describe the high-relationship, Professional, $2 million and Shoot/Swim/Exit route for the reunion; presented as a reported route, not an independently validated guarantee.
- Added five more direct YouTube links identified through titles and descriptions. None of the seven direct videos has been watched; other links remain searches. Do not call these vetted guides.
- This is still not an exhaustive independent playthrough or complete mission-choice and collectible verification; images and video claims may be inaccurate or change.

## True-completion research — 20 December 2026

The in-game 100% target is a subset, not every discoverable item. PowerPyx reports 66 standard weapons and 130 variants, 277 base vehicles and 280 standout versions, and two unique playlists. IGN reports 281 standout vehicles; the actual total is therefore flagged as disputed, not asserted as a definitive count. IGN reports Wyman's Cars require the Ultimate Edition. Clothing, masks, and all soundtrack unlocks are not exhaustively indexed or verified in the app. Sources: https://www.powerpyx.com/gta-6-all-weapon-variants-locations/ ; https://www.powerpyx.com/gta-6-100-completion-checklist-guide/ ; https://www.ign.com/wikis/gta-6/Collectibles_and_Collections ; https://www.powerpyx.com/gta-6-all-unique-playlist-collectible-locations/ . Criminal-profile behavior and permanence are reported by https://www.gtabase.com/articles/gta-6/gta-6-criminal-profile-explained-professional-to-psycho . Ending data remains contested; compare GTABase and MetaForge rather than asserting a single definitive branch model.
