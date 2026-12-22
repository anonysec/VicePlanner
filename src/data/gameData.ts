// ─── GTA VI: LEONIDA PLANNER — game data ─────────────────────────────
// Fan-made planning data inspired by official trailers & GTA tradition.
// Mark items complete to track your road to 100%.

export type MissionType = "Story" | "Heist" | "Strangers" | "Hustle" | "Side";
export type Rarity = "Common" | "Rare" | "Epic" | "Legendary";

export interface Mission {
  id: string;
  title: string;
  chapter: string;
  type: MissionType;
  giver: string;
  location: string;
  x: number; y: number; // map coords 0-100
  desc: string;
  objectives: string[];
  gold: string[];
  missable?: string;
  counts100: boolean;
  reward: string;
  difficulty: 1|2|3|4|5;
  video: string;
}

export interface Collectible {
  id: string;
  name: string;
  category: string;
  total: number;
  num: number;
  location: string;
  x: number; y: number;
  hint: string;
  rarity: Rarity;
  counts100: boolean;
  video: string;
}

export interface Achievement {
  id: string;
  name: string;
  pts: number;
  category: string;
  desc: string;
  secret: boolean;
  guide: string;
  video: string;
}

export interface Missable {
  id: string;
  title: string;
  lockPoint: string;
  chapter: string;
  desc: string;
  howTo: string;
  severity: "Critical" | "High" | "Medium";
  video: string;
}

export interface Secret {
  id: string;
  title: string;
  kind: "Easter Egg" | "Secret" | "Myth" | "Reference";
  location: string;
  x: number; y: number;
  desc: string;
  reference: string;
  video: string;
}

export interface Ending {
  id: string;
  title: string;
  codename: string;
  requirement: string;
  desc: string;
  outcome: string;
  tone: string;
  video: string;
}

const YT = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent("GTA 6 " + q)}`;

// ─── MISSIONS ────────────────────────────────────────────────────────
export const CHAPTERS = ["Prologue", "Ch.1 — Vice & Virtue", "Ch.2 — Heat Wave", "Ch.3 — King Tides", "Ch.4 — Empire of Sand", "Finale"];

export const MISSIONS: Mission[] = [
  { id:"m01", title:"Welcome to Leonida", chapter:"Prologue", type:"Story", giver:"Lucia Caminos", location:"Rockridge Penitentiary", x:44, y:30,
    desc:"Lucia walks free after her sentence. A reunion with Jason on the outside goes sideways when an old debt collector shows up.",
    objectives:["Leave Rockridge with Jason","Drive to the safehouse in Port Vice","Lose the tail without raising wanted level","Stash the duffel bag"],
    gold:["Finish in under 8:00","No wanted stars raised","Keep the car damage under 20%"],
    counts100:true, reward:"Safehouse unlocked", difficulty:1, video:YT("Welcome to Leonida mission walkthrough gold medal") },
  { id:"m02", title:"Neon Repossession", chapter:"Ch.1 — Vice & Virtue", type:"Story", giver:"Jason Duval", location:"Ocean Drive, Vice Beach", x:80, y:44,
    desc:"Jason's repo job: steal back two jet-skis from a party mansion on Starfish Island. Loud or quiet — your call.",
    objectives:["Infiltrate the mansion party","Recover both Seasharks","Escape by water through the canals","Deliver to the Boatyard"],
    gold:["Stealth take — no alarms","Finish in under 10:30","Perform 3 wave jumps on the escape"],
    counts100:true, reward:"$4,500 + Boatyard asset", difficulty:2, video:YT("Neon Repossession gold medal guide") },
  { id:"m03", title:"Gator Bait", chapter:"Ch.1 — Vice & Virtue", type:"Story", giver:"Lucia Caminos", location:"Sera-Glades Swamp", x:18, y:62,
    desc:"Collect a hidden stash from an airboat camp deep in the Glades. The locals — and the gators — are not friendly.",
    objectives:["Ride the airboat to the camp","Find the stash in the stilt house","Defend against the ambush","Escape through the sawgrass maze"],
    gold:["12 headshots","Take less than 40% damage","Escape in under 3:00 after ambush"],
    missable:"Grab the unique 'Gator Tooth Knife' melee weapon in the stilt house — it never respawns.",
    counts100:true, reward:"$7,200 + Gator Tooth Knife", difficulty:3, video:YT("Gator Bait mission hidden weapon") },
  { id:"m04", title:"Vice Inspection", chapter:"Ch.1 — Vice & Virtue", type:"Story", giver:"Det. R. Vance", location:"Downtown Vice City", x:62, y:36,
    desc:"A crooked VCPD detective offers to wipe Lucia's record — for a price. Plant evidence in a rival crew's warehouse.",
    objectives:["Steal a VCPD cruiser","Plant the evidence undetected","Photograph the ledger","Return the cruiser before shift change"],
    gold:["Zero detections","Photograph all 3 ledger pages","Finish in under 9:00"],
    counts100:true, reward:"Wanted cooldown reduced", difficulty:2, video:YT("Vice Inspection stealth guide") },
  { id:"m05", title:"The Malibu Score", chapter:"Ch.2 — Heat Wave", type:"Heist", giver:"Planning Board", location:"Malibu Club", x:74, y:50,
    desc:"Your first real heist: rob the Malibu Club's underground casino vault during a hurricane evacuation party.",
    objectives:["Complete setup: Getaway Cutter","Complete setup: Sewer Schematics","Infiltrate via the storm drains","Crack the vault & escape by boat"],
    gold:["Vault cracked in under 2:30","Crew takes less than 25% damage","Elite: finish with 0 deaths"],
    missable:"Choosing the loud approach locks out the 'Ghost of the Malibu' achievement permanently.",
    counts100:true, reward:"Up to $380,000", difficulty:4, video:YT("Malibu Score heist best approach elite challenge") },
  { id:"m06", title:"Heat Wave", chapter:"Ch.2 — Heat Wave", type:"Story", giver:"Jason Duval", location:"Little Havana", x:55, y:52,
    desc:"A deal on Calle Ocho goes bad at high noon. Shoot your way out through the Domino Park street festival.",
    objectives:["Survive the ambush","Protect Jason's contact","Chase the traitor on motorcycle","Choice: Spare or execute"],
    gold:["Finish with 70%+ accuracy","10 kills from a moving vehicle","Complete chase in under 4:00"],
    missable:"Your Spare/Execute choice changes which Strangers missions unlock in Chapter 4.",
    counts100:true, reward:"Contact: Smuggler routes", difficulty:3, video:YT("Heat Wave spare or kill choice consequences") },
  { id:"m07", title:"Storm Surge", chapter:"Ch.2 — Heat Wave", type:"Story", giver:"Lucia Caminos", location:"Leonida Keys Bridge", x:46, y:88,
    desc:"Drive a hurricane-relief truck that's secretly full of contraband across the Seven Mile bridge — in the middle of the storm.",
    objectives:["Keep the cargo above 80% condition","Push through 3 roadblocks","Outrun the twister event","Deliver to the Keys drop"],
    gold:["Cargo above 90%","No civilian casualties","Finish in under 12:00"],
    counts100:true, reward:"$12,000 + Keys safehouse", difficulty:3, video:YT("Storm Surge hurricane driving guide") },
  { id:"m08", title:"High Rollers", chapter:"Ch.3 — King Tides", type:"Strangers", giver:"? — The Concierge", location:"Hotel Harrison, Vice Beach", x:82, y:38,
    desc:"A mysterious concierge hires you to rig high-stakes poker games across three casinos without being caught.",
    objectives:["Win the rigged hand at Harrison","Swap the decks at El Casino","Escape the cheaters' basement","Collect the blackmail tapes"],
    gold:["Win all 3 hands","Never detected swapping","Finish in under 11:00"],
    counts100:false, reward:"$25,000 + Casino outfits", difficulty:2, video:YT("High Rollers strangers mission guide") },
  { id:"m09", title:"Port of No Return", chapter:"Ch.3 — King Tides", type:"Heist", giver:"Planning Board", location:"Port of Leonida", x:66, y:60,
    desc:"Hijack a cartel container ship at the port using a stolen tugboat and a lot of nerve.",
    objectives:["Setup: Steal the tugboat","Setup: Bribe the harbormaster","Board the freighter at night","Escape with the manifest"],
    gold:["Board undetected","Find all 4 bonus manifests","Elite: under 14:00, 0 deaths"],
    counts100:true, reward:"Up to $650,000", difficulty:5, video:YT("Port of No Return heist elite guide") },
  { id:"m10", title:"Alligator Alley", chapter:"Ch.3 — King Tides", type:"Hustle", giver:"Bubba D.", location:"Ekanfinaka Reserve", x:26, y:74,
    desc:"Wrestle, tag, and relocate monster gators for a cash-hungry wildlife show. Bigger gator = bigger payout.",
    objectives:["Tag 3 bull gators","Survive the 'Big Bertha' encounter","Deliver footage to the producer"],
    gold:["Tag all gators without tranquilizer","Ride Big Bertha for 10 seconds","No health packs used"],
    counts100:false, reward:"$9,000 per gator + TV fame", difficulty:3, video:YT("Alligator Alley Big Bertha guide") },
  { id:"m11", title:"The Vice Assassination", chapter:"Ch.4 — Empire of Sand", type:"Story", giver:"Mr. Blank", location:"Downtown Skyscraper", x:60, y:33,
    desc:"A rooftop sniper contract that will reshape the Leonida underworld — and both protagonists' futures.",
    objectives:["Reach the vantage point","Identify the correct target","Take the shot through the storm","Exfiltrate via wingsuit"],
    gold:["Correct target, first shot","No alerts raised","Land the wingsuit on the marker"],
    missable:"The target you choose determines which of the two mid-endings becomes available.",
    counts100:true, reward:"$60,000", difficulty:4, video:YT("Vice Assassination who to kill choice") },
  { id:"m12", title:"King Tide", chapter:"Ch.4 — Empire of Sand", type:"Story", giver:"Lucia & Jason", location:"Flooded Vice Beach", x:78, y:55,
    desc:"A record king tide floods Ocean Drive. Rob the evacuated luxury stores by jetski while the city drowns.",
    objectives:["Loot 5 luxury stores","Outrun the VCPD marine unit","Rescue the stranded civilian (optional)","Escape to high ground"],
    gold:["Loot all 5 in under 9:00","Rescue the civilian","No jetski damage"],
    counts100:true, reward:"$45,000 in goods", difficulty:3, video:YT("King Tide all luxury stores locations") },
  { id:"m13", title:"Empire of Sand", chapter:"Ch.4 — Empire of Sand", type:"Story", giver:"Lucia Caminos", location:"Mount Kalda Observatory", x:50, y:12,
    desc:"The crew's final meeting at the observatory. Old betrayals surface. Someone isn't walking back down.",
    objectives:["Confront the traitor","Survive the observatory shootout","Chase down the fleeing helicopter","Make the final choice"],
    gold:["80%+ accuracy","Finish in under 13:00","Save both crew members"],
    missable:"POINT OF NO RETURN — all Strangers & Hustles lock after this. Finish missables first!",
    counts100:true, reward:"Unlocks Finale", difficulty:5, video:YT("Empire of Sand point of no return warning") },
  { id:"m14", title:"Sunset or Sunrise (Finale)", chapter:"Finale", type:"Story", giver:"—", location:"Vice City International", x:58, y:44,
    desc:"The ending heist: empty the Federal Reserve vault under VCX airport, then decide what the outlaw life was all for.",
    objectives:[" Breach the reserve vault","Escape the airport lockdown","Reach the final choice point","Live with your ending"],
    gold:["Elite: under 20:00","Crew survival 100%","Take: over $2,000,000"],
    counts100:true, reward:"Ending unlocked", difficulty:5, video:YT("GTA 6 finale all endings explained") },
  { id:"m15", title:"Bounty: The Ghost of Glades", chapter:"Ch.3 — King Tides", type:"Side", giver:"Bail Bonds Office", location:"The Glades", x:20, y:50,
    desc:"Track a bail-jumper who faked his death and lives off-grid in a gator-infested shanty town.",
    objectives:["Find 3 clues in the swamp","Capture the target alive","Deliver without damage"],
    gold:["Alive bonus","No clues missed","Under 8:00"],
    counts100:false, reward:"$15,000 alive / $6,000 dead", difficulty:2, video:YT("Ghost of Glades bounty alive capture") },
  { id:"m16", title:"Street Kings: South Beach GP", chapter:"Ch.2 — Heat Wave", type:"Side", giver:"Nitro Nena", location:"South Beach Circuit", x:84, y:60,
    desc:"Win the illegal South Beach Grand Prix — 3 laps against Leonida's fastest street racers.",
    objectives:["Qualify in the top 3","Win the Grand Prix","Lose the cops after the race"],
    gold:["1st place","Win without crashing","Lose cops in under 1:30"],
    counts100:false, reward:"$20,000 + Pfister Comet S2 Cabrio", difficulty:3, video:YT("South Beach GP best car tune") },
];

// ─── COLLECTIBLES ────────────────────────────────────────────────────
export const COLLECTIBLE_CATS = [
  { name:"Sugar Tapes", icon:"📼", color:"#ff2d95", desc:"30 lost VHS tapes of Vice City's wildest TV moments. Collect all to unlock the Retro Filter + a secret Strangers mission.", total:30 },
  { name:"Hidden Packages", icon:"📦", color:"#22e6ff", desc:"50 packages sunk, buried and stashed across Leonida. Each gives cash; all 50 unlocks the Kraken Mini-Sub.", total:50 },
  { name:"Street Art", icon:"🎨", color:"#c8ff2e", desc:"40 murals honoring Vice legends. Photograph each with your phone to complete the Vice Gallery.", total:40 },
  { name:"USB Dead-Drops", icon:"💾", color:"#8b5cf6", desc:"25 hacker USB sticks hidden on rooftops and towers. Unlocks the 'Ghost Mode' getaway hack.", total:25 },
  { name:"Bounty Posters", icon:"🤠", color:"#ff9a3d", desc:"20 escaped-convict posters. Tear down to reveal their hideout bounties.", total:20 },
  { name:"Stunt Jumps", icon:"💥", color:"#ff4d4d", desc:"30 unique stunt jumps. Land them all clean for the 100% checklist.", total:30 },
];

export const COLLECTIBLES: Collectible[] = [
  // Sugar Tapes (sample 8)
  { id:"c-t01", name:"Sugar Tape #01 — Malibu Nights", category:"Sugar Tapes", total:30, num:1, location:"Malibu Club rooftop", x:74, y:48, hint:"Behind the rooftop AC units, next to the neon sign junction box.", rarity:"Common", counts100:true, video:YT("Sugar Tape 1 Malibu Nights location") },
  { id:"c-t02", name:"Sugar Tape #07 — Gator Wrestlerz", category:"Sugar Tapes", total:30, num:7, location:"Sera-Glades gift shop", x:22, y:66, hint:"On a shelf behind the counter — crouch to grab it during shop hours.", rarity:"Common", counts100:true, video:YT("Sugar Tape 7 location") },
  { id:"c-t03", name:"Sugar Tape #13 — VCPR Lost Episode", category:"Sugar Tapes", total:30, num:13, location:"VCPR radio tower", x:52, y:20, hint:"Climb the maintenance ladder; tape is in the engineer's lunchbox.", rarity:"Rare", counts100:true, video:YT("Sugar Tape 13 VCPR tower") },
  { id:"c-t04", name:"Sugar Tape #21 — Hurricane '92", category:"Sugar Tapes", total:30, num:21, location:"Keys shipwreck", x:38, y:90, hint:"Dive! Inside the beached freighter's captain cabin, Keys shallows.", rarity:"Epic", counts100:true, video:YT("Sugar Tape 21 shipwreck dive") },
  { id:"c-t05", name:"Sugar Tape #30 — The Lost Pilot", category:"Sugar Tapes", total:30, num:30, location:"Observatory basement", x:50, y:11, hint:"Final tape. Basement archive, behind the film projector. Spawns after collecting 29.", rarity:"Legendary", counts100:true, video:YT("Sugar Tape 30 final tape observatory") },
  // Hidden Packages (sample 8)
  { id:"c-p01", name:"Package #01 — Starfish Fountain", category:"Hidden Packages", total:50, num:1, location:"Starfish Island", x:70, y:42, hint:"Under the mansion fountain ledge, north side.", rarity:"Common", counts100:true, video:YT("Hidden Package 1 Starfish Island") },
  { id:"c-p02", name:"Package #12 — Sewer Grate", category:"Hidden Packages", total:50, num:12, location:"Downtown storm drains", x:60, y:38, hint:"Enter via the canal stairs; package glows behind the second grate.", rarity:"Common", counts100:true, video:YT("Hidden Package 12 sewer") },
  { id:"c-p03", name:"Package #23 — Lighthouse Rock", category:"Hidden Packages", total:50, num:23, location:"Keys Lighthouse", x:32, y:92, hint:"At the base of the lighthouse, behind the rocks. Watch the tide.", rarity:"Rare", counts100:true, video:YT("Hidden Package 23 lighthouse") },
  { id:"c-p04", name:"Package #34 — Crane Top", category:"Hidden Packages", total:50, num:34, location:"Port of Leonida", x:67, y:62, hint:"Climb the tallest container crane — package in the operator cab.", rarity:"Epic", counts100:true, video:YT("Hidden Package 34 crane") },
  { id:"c-p05", name:"Package #50 — The Vault", category:"Hidden Packages", total:50, num:50, location:"Sunken galleon", x:88, y:80, hint:"Deep dive east of Vice Beach. Bring full lung capacity + scuba.", rarity:"Legendary", counts100:true, video:YT("Hidden Package 50 sunken galleon") },
  // Street Art (sample 6)
  { id:"c-a01", name:"Mural #01 — Lucia Libre", category:"Street Art", total:40, num:1, location:"Little Havana alley", x:54, y:54, hint:"Big pink mural behind the Domino Park.", rarity:"Common", counts100:true, video:YT("Street Art mural 1 Lucia Libre") },
  { id:"c-a02", name:"Mural #11 — Neon Gator", category:"Street Art", total:40, num:11, location:"Glades highway underpass", x:30, y:58, hint:"Under the Route 41 overpass, eastbound pillar.", rarity:"Common", counts100:true, video:YT("Street Art mural 11 Neon Gator") },
  { id:"c-a03", name:"Mural #25 — Vercetti '86", category:"Street Art", total:40, num:25, location:"Ocean Drive hotel wall", x:81, y:47, hint:"Faded 1986 mural on the side of the Harrison Hotel parking garage.", rarity:"Epic", counts100:true, video:YT("Street Art Vercetti mural reference") },
  { id:"c-a04", name:"Mural #40 — The King Tide", category:"Street Art", total:40, num:40, location:"Flood barrier wall", x:76, y:58, hint:"Painted on the flood barrier — only visible at low tide.", rarity:"Legendary", counts100:true, video:YT("Street Art mural 40 King Tide") },
  // USB Dead-Drops (sample 5)
  { id:"c-u01", name:"USB #01 — Rooftop AC", category:"USB Dead-Drops", total:25, num:1, location:"Downtown Hyman Tower", x:61, y:34, hint:"Taped under the AC unit on the helipad level.", rarity:"Rare", counts100:false, video:YT("USB dead drop 1 Hyman Tower") },
  { id:"c-u02", name:"USB #09 — Crane Signal", category:"USB Dead-Drops", total:25, num:9, location:"Port cranes", x:68, y:63, hint:"Magnetic-stuck to the crane's signal box.", rarity:"Rare", counts100:false, video:YT("USB dead drop 9 port") },
  { id:"c-u03", name:"USB #25 — Ghost Server", category:"USB Dead-Drops", total:25, num:25, location:"Abandoned radar station", x:14, y:22, hint:"Inside the decommissioned radar dome, NW map corner.", rarity:"Legendary", counts100:false, video:YT("USB dead drop 25 ghost server") },
  // Bounty Posters (sample 4)
  { id:"c-b01", name:"Poster #01 — 'Filthy' Phil", category:"Bounty Posters", total:20, num:1, location:"Port Vice motel", x:64, y:46, hint:"On the motel office window.", rarity:"Common", counts100:false, video:YT("Bounty poster 1 Filthy Phil") },
  { id:"c-b02", name:"Poster #10 — The Twins", category:"Bounty Posters", total:20, num:10, location:"Calle Ocho market", x:55, y:56, hint:"Nailed to the fruit stand post.", rarity:"Rare", counts100:false, video:YT("Bounty poster 10 twins") },
  // Stunt Jumps (sample 6)
  { id:"c-s01", name:"Jump #01 — Beach Ramp", category:"Stunt Jumps", total:30, num:1, location:"Vice Beach boardwalk", x:83, y:52, hint:"Wooden ramp at the boardwalk end — hit at full speed.", rarity:"Common", counts100:true, video:YT("Stunt jump 1 beach ramp") },
  { id:"c-s02", name:"Jump #08 — Drainage Mega-Ramp", category:"Stunt Jumps", total:30, num:8, location:"Storm drains", x:58, y:40, hint:"The big metal ramp inside the drains. Needs a fast muscle car.", rarity:"Rare", counts100:true, video:YT("Stunt jump 8 drainage") },
  { id:"c-s03", name:"Jump #17 — Keys Drawbridge", category:"Stunt Jumps", total:30, num:17, location:"Keys drawbridge", x:44, y:84, hint:"Jump the raised drawbridge gap — time it with the boat schedule.", rarity:"Epic", counts100:true, video:YT("Stunt jump 17 drawbridge") },
  { id:"c-s04", name:"Jump #30 — Observatory Leap", category:"Stunt Jumps", total:30, num:30, location:"Mount Kalda", x:50, y:13, hint:"The legendary cliff ramp behind the observatory. Parachute recommended.", rarity:"Legendary", counts100:true, video:YT("Stunt jump 30 observatory leap") },
];

// ─── ACHIEVEMENTS ────────────────────────────────────────────────────
export const ACHIEVEMENTS: Achievement[] = [
  { id:"a01", name:"Welcome to Vice", pts:20, category:"Story", desc:"Complete the Prologue.", secret:false, guide:"Automatic story progression.", video:YT("Welcome to Vice achievement") },
  { id:"a02", name:"Ghost of the Malibu", pts:50, category:"Heist", desc:"Complete the Malibu Score without triggering a single alarm.", secret:false, guide:"Choose the stealth approach, use suppressed weapons, crack vault fast.", video:YT("Ghost of the Malibu achievement guide") },
  { id:"a03", name:"King Tide Rider", pts:30, category:"World", desc:"Jetski through all 5 flooded luxury stores in one run.", secret:false, guide:"During 'King Tide' — plan a loop route, ignore cops until last store.", video:YT("King Tide Rider achievement") },
  { id:"a04", name:"Gator Wrangler", pts:30, category:"Hustles", desc:"Ride Big Bertha for 10 seconds.", secret:false, guide:"In 'Alligator Alley' — jump on her back when she charges. Mash the button!", video:YT("Gator Wrangler Big Bertha ride") },
  { id:"a05", name:"One Shot, One Tide", pts:60, category:"Story", desc:"Complete the Vice Assassination with the first bullet.", secret:false, guide:"Account for wind + storm sway. Wait for the lightning flash — zero sway moment.", video:YT("One Shot One Tide achievement") },
  { id:"a06", name:"Full Tape Deck", pts:80, category:"Collectibles", desc:"Collect all 30 Sugar Tapes.", secret:false, guide:"See Collectibles tab — final tape spawns after 29 collected.", video:YT("all Sugar Tapes locations") },
  { id:"a07", name:"Deep Salvage", pts:60, category:"Collectibles", desc:"Recover Hidden Package #50 from the sunken galleon.", secret:false, guide:"Buy scuba gear, max lung capacity, dive east of Vice Beach.", video:YT("Hidden Package 50 guide") },
  { id:"a08", name:"Vice Legend", pts:100, category:"Completion", desc:"Reach 100% game completion.", secret:false, guide:"Finish all 100%-checklist items tracked in this planner!", video:YT("100 percent completion checklist") },
  { id:"a09", name:"Sunset…", pts:50, category:"Endings", desc:"Choose Ending A — Sunset.", secret:true, guide:"At the finale choice, walk to the LEFT marker (airfield gate).", video:YT("Ending A Sunset explained") },
  { id:"a10", name:"…or Sunrise", pts:50, category:"Endings", desc:"Choose Ending B — Sunrise.", secret:true, guide:"At the finale choice, walk to the RIGHT marker (docks gate). Requires 75%+ completion.", video:YT("Ending B Sunrise secret requirements") },
  { id:"a11", name:"Third Tide (Secret)", pts:100, category:"Endings", desc:"Unlock the secret third ending.", secret:true, guide:"Spare the traitor in 'Heat Wave' + correct target in 'Vice Assassination' + 100% completion, then visit the lighthouse at 3:33 AM.", video:YT("secret third ending Third Tide") },
  { id:"a12", name:"Storm Chaser", pts:30, category:"World", desc:"Drive through the eye of the hurricane.", secret:false, guide:"During 'Storm Surge' — stop on the bridge center when the eye passes.", video:YT("Storm Chaser achievement") },
  { id:"a13", name:"Social Media Menace", pts:20, category:"Fun", desc:"Go viral with 1M views on a single in-game video post.", secret:false, guide:"Film a 5-star wanted escape with the phone, add trending audio, post.", video:YT("Social Media Menace viral guide") },
  { id:"a14", name:"Untouchable", pts:70, category:"Skill", desc:"Survive 10 minutes at 5-star wanted level.", secret:false, guide:"Use the storm drains + armor + snacks. Cops lose you in tunnels.", video:YT("Untouchable 5 star survival") },
  { id:"a15", name:"Apex Predator", pts:40, category:"World", desc:"Photograph all 12 exotic animals.", secret:false, guide:"Everglades panther is the rarest — dawn, near the radar station.", video:YT("all exotic animals locations") },
  { id:"a16", name:"Penny Pincher No More", pts:30, category:"Money", desc:"Hold $5,000,000 cash at once.", secret:false, guide:"Save finale heist + invest in BAWSAQ-style fruit stocks pre-assassination.", video:YT("5 million money guide") },
];

// ─── MISSABLES ───────────────────────────────────────────────────────
export const MISSABLES: Missable[] = [
  { id:"x01", title:"Gator Tooth Knife", lockPoint:"After 'Gator Bait'", chapter:"Ch.1", desc:"Unique melee weapon hidden in the stilt house during the mission.", howTo:"During 'Gator Bait', search the upstairs bedroom before triggering the ambush cutscene.", severity:"High", video:YT("Gator Tooth Knife missable weapon") },
  { id:"x02", title:"Ghost of the Malibu achievement", lockPoint:"Choosing loud approach", chapter:"Ch.2", desc:"Stealth-only achievement locked out forever if you go loud.", howTo:"Pick the stealth plan on the heist board. Quicksave before the vault.", severity:"Critical", video:YT("Ghost of the Malibu missable warning") },
  { id:"x03", title:"Spare/Execute choice branch", lockPoint:"End of 'Heat Wave'", chapter:"Ch.2", desc:"Determines which 3 Strangers missions appear in Chapter 4.", howTo:"SPARE the traitor for the smuggler questline (recommended for 100%).", severity:"Critical", video:YT("Heat Wave choice consequences spare kill") },
  { id:"x04", title:"VCPD undercover uniform", lockPoint:"After 'Vice Inspection'", chapter:"Ch.1", desc:"Wearable cop outfit that makes 2-star wanted levels ignore you on foot.", howTo:"Park the stolen cruiser in your safehouse garage instead of returning it — uniform stays in wardrobe.", severity:"Medium", video:YT("VCPD uniform glitch outfit") },
  { id:"x05", title:"The Concierge's tapes", lockPoint:"After 'High Rollers'", chapter:"Ch.3", desc:"Blackmail tapes unlock a secret $100k payout phone call later.", howTo:"Pick up ALL tapes in the basement — one hides behind the wine rack.", severity:"Medium", video:YT("High Rollers all tapes") },
  { id:"x06", title:"Correct assassination target", lockPoint:"Taking the shot", chapter:"Ch.4", desc:"Wrong target locks the best finale approach + secret ending path.", howTo:"Target wears the WHITE suit and carries a silver briefcase. Verify with the scope zoom.", severity:"Critical", video:YT("Vice Assassination correct target") },
  { id:"x07", title:"All Strangers & Hustles", lockPoint:"Starting 'Empire of Sand'", chapter:"Ch.4", desc:"POINT OF NO RETURN — unfinished side content locks until post-game (some forever).", howTo:"Finish every Strangers/Side/Hustle mission before the observatory. This planner flags them!", severity:"Critical", video:YT("point of no return warning all missables") },
  { id:"x08", title:"Nitro Nena's Comet S2", lockPoint:"After the race", chapter:"Ch.2", desc:"Unique pre-tuned race car, only obtainable by winning the GP.", howTo:"Win 1st place, then drive it to your garage BEFORE losing the cops.", severity:"High", video:YT("Comet S2 missable car") },
];

// ─── SECRETS ─────────────────────────────────────────────────────────
export const SECRETS: Secret[] = [
  { id:"s01", title:"The Glades Skunk Ape", kind:"Myth", location:"Deep Glades, fog nights", x:15, y:45, desc:"A tall hairy figure roams the fog between 1–4 AM. It flees if you aim a weapon — photograph it for a secret achievement.", reference:"Bigfoot myth carried over from GTA V — Rockstar's longest-running gag.", video:YT("Skunk Ape location myth") },
  { id:"s02", title:"Vercetti's Locker", kind:"Easter Egg", location:"Ocean View Hotel, room 101", x:82, y:49, desc:"Room 101 of the Ocean View Hotel is preserved exactly as 1986 — Hawaiian shirt, chainsaw receipt, and a cassette labeled 'T. Vercetti'.", reference:"Direct nod to Tommy Vercetti, GTA: Vice City protagonist.", video:YT("Vercetti Easter egg room 101") },
  { id:"s03", title:"Sunken UFO", kind:"Secret", location:"Offshore trench, far east", x:93, y:68, desc:"A crashed UFO rests in the trench east of Vice Beach, guarded by armed 'Men in Black' divers at night.", reference:"GTA V's sunken UFO returns — serial number matches the Mt. Chiliad craft.", video:YT("sunken UFO location") },
  { id:"s04", title:"The 3:33 AM Lighthouse", kind:"Secret", location:"Keys Lighthouse", x:32, y:92, desc:"Visit the lighthouse at exactly 3:33 AM with 100% completion to hear a ghost broadcast — the first step of the secret ending.", reference:"The number 33 appears across all GTA VI trailers (33 palm trees, 33 seconds...).", video:YT("333 lighthouse secret ending step") },
  { id:"s05", title:"Chiliad Mural Callback", kind:"Easter Egg", location:"Observatory dome interior", x:50, y:11, desc:"A familiar eye-and-UFO mural is painted inside the observatory dome — with a NEW panel showing Leonida.", reference:"GTA V Mt. Chiliad mystery mural continuation.", video:YT("Chiliad mural Leonida observatory") },
  { id:"s06", title:"Love Fist Reunion Poster", kind:"Reference", location:"Malibu Club backstage", x:74, y:49, desc:"A tour poster: 'LOVE FIST — 40th Anniversary Reunion, Vice City'. The dates are all… 1986.", reference:"Love Fist, the hair-metal band from Vice City (2002).", video:YT("Love Fist poster Easter egg") },
  { id:"s07", title:"Ghost Galleon", kind:"Myth", location:"Keys shallows, storm nights", x:40, y:93, desc:"During hurricanes, a burning 1700s galleon sails the shallows and vanishes. Cannon fire can sink YOUR boat.", reference:"Folklore of the real Florida Keys treasure fleets.", video:YT("ghost galleon hurricane event") },
  { id:"s08", title:"The Altruist's Bunker", kind:"Secret", location:"Under the radar dome", x:14, y:21, desc:"A hatch under the abandoned radar station leads to a bunker with… a live cult broadcast. Bring armor.", reference:"Callback to GTA V's Altruist Cult — same robes, new swamp.", video:YT("radar bunker secret cult") },
  { id:"s09", title:"Jason's High School Trophy", kind:"Easter Egg", location:"Duffel bag (prologue)", x:44, y:30, desc:"Zoom into the prologue duffel bag: a 'Duvall County Wrestling 2nd Place' medal. Jason canonically never won.", reference:"Community meme from Trailer 2's frame-by-frame analysis.", video:YT("Jason wrestling medal detail") },
  { id:"s10", title:"Vice City 1986 Filter Room", kind:"Secret", location:"Film studio basement", x:57, y:47, desc:"Collect all Sugar Tapes to unlock a CRT room that replays the city in full 1986 PS2-style graphics.", reference:"Playable nostalgia mode — the ultimate collector reward.", video:YT("1986 filter room unlock") },
];

// ─── ENDINGS ─────────────────────────────────────────────────────────
export const ENDINGS: Ending[] = [
  { id:"eA", title:"Ending A — Sunset", codename:"THE SCORE", requirement:"Always available at the finale choice",
    desc:"Take the money and run. Lucia and Jason split the Reserve take and disappear — separately — as the sun sets on Vice Beach.",
    outcome:"Rich but alone. Post-game: solo free-roam per character, no crew hangouts.", tone:"Bittersweet", video:YT("Ending A Sunset full ending") },
  { id:"eB", title:"Ending B — Sunrise", codename:"THE CREW", requirement:"Requires 75%+ completion + both crew members saved",
    desc:"Give up half the take to buy everyone's freedom. The crew watches the sunrise together from the Keys bridge — broke, free, family.",
    outcome:"Less cash, full crew. Post-game: crew hangouts, bonus Strangers missions, unique safehouse.", tone:"Hopeful", video:YT("Ending B Sunrise full ending") },
  { id:"eC", title:"Ending C — Third Tide (Secret)", codename:"THE TRUTH", requirement:"Spare traitor + correct target + 100% + 3:33 AM lighthouse visit",
    desc:"The lighthouse broadcast reveals who REALLY set up the finale heist. A hidden third option appears at the choice point… and nothing is what it seemed.",
    outcome:"True ending. Post-game: everything + secret observatory mission + 'Vice Legend' outfit.", tone:"Mind-bending", video:YT("secret Ending C Third Tide true ending") },
];

// ─── 100% CHECKLIST ──────────────────────────────────────────────────
export const CHECKLIST_100 = [
  { name:"Story Missions", need:"All 14 story/heist missions", weight:45, tip:"Every mission flagged 100% in the Missions tab." },
  { name:"Strangers & Freaks-style quests", need:"Finish available side quests", weight:10, tip:"Finish before the Chapter 4 point of no return!" },
  { name:"Collectibles", need:"Tapes + Packages + Murals + Jumps", weight:20, tip:"150 items total across 4 categories." },
  { name:"Hustles & Races", need:"Win all side hustles", weight:10, tip:"Gator hustle, street races, bounties." },
  { name:"Random Events & Stunts", need:"Unique encounters", weight:10, tip:"Hurricane events, viral fame, survival." },
  { name:"Ending (any)", need:"Complete the finale", weight:5, tip:"Any ending counts — but go for the Third Tide!" },
];

export const REGIONS = [
  { name:"Vice Beach", x:80, y:48, desc:"Neon strip, hotels, boardwalk" },
  { name:"Downtown Vice", x:61, y:35, desc:"Skyscrapers, heists, uniforms" },
  { name:"Little Havana", x:55, y:54, desc:"Street culture, murals, deals" },
  { name:"Port of Leonida", x:67, y:62, desc:"Docks, cranes, smuggling" },
  { name:"The Glades", x:20, y:55, desc:"Swamp, myths, gators" },
  { name:"Leonida Keys", x:38, y:90, desc:"Bridges, dives, lighthouse" },
  { name:"Mount Kalda", x:50, y:12, desc:"Observatory, finale path" },
];
