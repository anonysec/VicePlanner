import { useMemo, useState, useEffect } from "react";
import {
  LayoutDashboard, Crosshair, Package, AlertTriangle, Trophy, Ghost, Clapperboard,
  Map as MapIcon, UserRound, Search, Video, Check, ChevronRight, Flame, Star,
  Skull, DollarSign, Timer, Car, Swords, RotateCcw, Sparkles, Lock, Play, Info,
  Menu, X, ChevronDown, Flag, Medal, Compass,
} from "lucide-react";
import { MISSIONS, COLLECTIBLES, COLLECTIBLE_CATS, ACHIEVEMENTS, MISSABLES, SECRETS, ENDINGS, CHECKLIST_100, CHAPTERS, type Mission } from "./data/gameData";
import { useProgress } from "./hooks/useProgress";
import { Tip, ProgressRing, SectionTitle, Stars, Badge } from "./components/ui";
import MapView from "./components/MapView";

type Tab = "dash" | "missions" | "collect" | "miss" | "achieve" | "secrets" | "endings" | "map" | "profile";

const NAV: { id: Tab; label: string; icon: any; tip: string }[] = [
  { id: "dash", label: "Dashboard", icon: LayoutDashboard, tip: "Your 100% command center" },
  { id: "missions", label: "Missions", icon: Crosshair, tip: "Story, heists, hustles & side jobs" },
  { id: "map", label: "Leonida Map", icon: MapIcon, tip: "Prototype map with fictional locations" },
  { id: "collect", label: "Collectibles", icon: Package, tip: "Tapes, packages, murals & jumps" },
  { id: "miss", label: "Missables", icon: AlertTriangle, tip: "Things you can lose forever — read first!" },
  { id: "achieve", label: "Achievements", icon: Trophy, tip: "Trophies with step-by-step guides" },
  { id: "secrets", label: "Secrets & Eggs", icon: Ghost, tip: "Easter eggs, myths & references" },
  { id: "endings", label: "Endings", icon: Clapperboard, tip: "Example ending concepts — not verified game content" },
  { id: "profile", label: "Criminal Profile", icon: UserRound, tip: "Your stats, rank & wanted level" },
];

// ─── Criminal profile rank ───────────────────────────────────────────
const RANKS = [
  { min: 0, name: "Street Rat", desc: "Fresh out of Rockridge." },
  { min: 15, name: "Wheelman", desc: "The crew trusts your driving." },
  { min: 30, name: "Hustler", desc: "Calle Ocho knows your name." },
  { min: 50, name: "Shot Caller", desc: "You plan the scores now." },
  { min: 70, name: "Vice Legend", desc: "Feared from the Glades to the Keys." },
  { min: 90, name: "Kingpin of Leonida", desc: "The city is yours." },
];

interface Profile { name: string; cash: number; kills: number; headshots: number; heists: number; races: number; gators: number; hours: number; cars: number; style: string; wanted: number; }

const DEFAULT_PROFILE: Profile = { name: "Lucia & Jason", cash: 125400, kills: 342, headshots: 128, heists: 1, races: 2, gators: 4, hours: 37, cars: 9, style: "Ghost — stealth first", wanted: 3 };

function loadProfile(): Profile {
  try { const r = localStorage.getItem("vice-profile-v1"); return r ? { ...DEFAULT_PROFILE, ...JSON.parse(r) } : DEFAULT_PROFILE; }
  catch { return DEFAULT_PROFILE; }
}

export default function App() {
  const [tab, setTab] = useState<Tab>("dash");
  const [query, setQuery] = useState("");
  const [missionFilter, setMissionFilter] = useState<string>("All");
  const [collectFilter, setCollectFilter] = useState<string>("All");
  const [achFilter, setAchFilter] = useState<string>("All");
  const [chapterFilter, setChapterFilter] = useState<string>("All");
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);
  const [mobileNav, setMobileNav] = useState(false);
  const [profile, setProfile] = useState<Profile>(loadProfile);
  const { done, toggle, reset, stats, isDone } = useProgress();

  useEffect(() => { try { localStorage.setItem("vice-profile-v1", JSON.stringify(profile)); } catch {} }, [profile]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [tab]);

  const rank = [...RANKS].reverse().find(r => stats.pct >= r.min) ?? RANKS[0];
  const nextRank = RANKS.find(r => r.min > stats.pct);

  const filteredMissions = useMemo(() => MISSIONS.filter(m => {
    const q = query.toLowerCase();
    const matchQ = !q || (m.title + m.giver + m.location + m.desc).toLowerCase().includes(q);
    const matchT = missionFilter === "All" || m.type === missionFilter || (missionFilter === "100%" && m.counts100);
    const matchC = chapterFilter === "All" || m.chapter === chapterFilter;
    return matchQ && matchT && matchC;
  }), [query, missionFilter, chapterFilter]);

  const filteredCollect = useMemo(() => COLLECTIBLES.filter(c => {
    const q = query.toLowerCase();
    return (!q || (c.name + c.location + c.hint).toLowerCase().includes(q)) && (collectFilter === "All" || c.category === collectFilter);
  }), [query, collectFilter]);

  const filteredAch = useMemo(() => ACHIEVEMENTS.filter(a => {
    const q = query.toLowerCase();
    return (!q || (a.name + a.desc).toLowerCase().includes(q)) && (achFilter === "All" || a.category === achFilter);
  }), [query, achFilter]);

  const filteredSecrets = useMemo(() => SECRETS.filter(s => {
    const q = query.toLowerCase();
    return !q || (s.title + s.location + s.desc + s.reference).toLowerCase().includes(q);
  }), [query]);

  const nextMission = MISSIONS.find(m => !done[m.id]);
  const urgentMissables = MISSABLES.filter(m => !done[m.id]).slice(0, 3);

  const setP = (k: keyof Profile, v: number | string) => setProfile(p => ({ ...p, [k]: v }));

  return (
    <div className="min-h-screen grid-bg">
      {/* ═══ TOP TICKER ═══ */}
      <div className="bg-gradient-to-r from-fuchsia-700 via-purple-700 to-cyan-600 text-[12px] font-semibold overflow-hidden whitespace-nowrap py-1.5 relative z-40">
        <div className="inline-flex gap-10 animate-marquee px-4">
          {[0,1].map(i => (
            <span key={i} className="flex gap-10">
              <span>🌴 FAN-MADE GTA VI PLANNER — LEONIDA AWAITS</span><span>★ TRACK 100% • MISSIONS • COLLECTIBLES • ENDINGS</span>
              <span>⚠️ PROTOTYPE DATA IS FICTIONAL — DO NOT USE AS A GAME GUIDE</span><span>🗺️ MAP AND MARKERS ARE PLACEHOLDERS</span>
              <span>🔎 SEE THE RESEARCH NOTES FOR SOURCED INFORMATION</span>
            </span>
          ))}
        </div>
      </div>

      <div role="note" className="px-5 py-3 bg-amber-950 text-amber-100 text-sm text-center border-b border-amber-700"><strong>Prototype only:</strong> Missions, missables, endings, map markers, stats and percentages below are fictional examples, not verified GTA VI data. <a className="underline font-semibold" href="https://www.gtabase.com/articles/gta-6/gta-6-100-completion-guide-interactive-checklist" target="_blank" rel="noreferrer">See the sourced completion guide</a>.</div>
      <div className="flex max-w-[1500px] mx-auto">
        {/* ═══ SIDEBAR ═══ */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 sticky top-0 h-screen p-4 gap-1 overflow-y-auto border-r border-[#1e1e33] bg-[#0a0a14]/80">
          <button onClick={() => setTab("dash")} className="flex items-center gap-3 px-2 py-3 mb-2">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-fuchsia-500 via-purple-600 to-cyan-400 flex items-center justify-center font-display text-2xl shadow-[0_0_25px_rgba(255,45,149,.5)]">VI</div>
            <div className="text-left">
              <div className="font-display text-2xl leading-none">VICE<span className="sunset-text">PLANNER</span></div>
              <div className="text-[10px] font-mono text-zinc-500 tracking-widest">LEONIDA • 100% TRACKER</div>
            </div>
          </button>
          {NAV.map(n => (
            <Tip key={n.id} label={n.tip} side="left">
              <button onClick={() => setTab(n.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13.5px] font-semibold transition-all ${tab === n.id ? "bg-gradient-to-r from-fuchsia-600/90 to-purple-600/90 text-white shadow-[0_4px_24px_rgba(255,45,149,.35)]" : "text-zinc-400 hover:text-white hover:bg-white/5"}`}>
                <n.icon size={17} />
                {n.label}
                {n.id === "miss" && <span className="ml-auto text-[10px] font-black bg-red-500/90 text-white rounded-full w-5 h-5 flex items-center justify-center">{MISSABLES.filter(m => !done[m.id]).length}</span>}
                {n.id === "map" && <span className="ml-auto text-[9px] font-black bg-cyan-400 text-black rounded px-1.5 py-0.5">DEMO</span>}
              </button>
            </Tip>
          ))}
          <div className="mt-4 rounded-2xl border border-[#26263c] bg-[#101020] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">Completion</span>
              <Tip label="Prototype calculation only — not the in-game completion percentage"><Info size={13} className="text-zinc-500" /></Tip>
            </div>
            <div className="flex items-center gap-3">
              <ProgressRing pct={stats.pct} size={86} stroke={9} />
              <div className="text-[12px] space-y-1 text-zinc-300">
                <div><b className="text-lime-300">{stats.mDone}/{stats.mTotal}</b> story</div>
                <div><b className="text-cyan-300">{stats.cDone}/{stats.cTotal}</b> collect</div>
                <div><b className="text-amber-300">{stats.ach}/{stats.achTotal}</b> trophies</div>
              </div>
            </div>
            <Tip label="Erase ALL progress (cannot be undone)">
              <button onClick={() => { if (confirm("Reset all progress?")) reset(); }} className="mt-3 w-full text-[11px] font-semibold text-zinc-500 hover:text-red-400 flex items-center justify-center gap-1.5 py-1.5 rounded-lg hover:bg-red-500/10 transition">
                <RotateCcw size={12} /> Reset progress
              </button>
            </Tip>
          </div>
        </aside>

        {/* ═══ MAIN ═══ */}
        <main className="flex-1 min-w-0 px-4 md:px-8 pb-24 lg:pb-12">
          {/* mobile header */}
          <div className="lg:hidden sticky top-0 z-40 -mx-4 px-4 py-3 glass border-b border-[#26263c] flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-cyan-400 flex items-center justify-center font-display text-lg">VI</div>
            <div className="font-display text-xl flex-1">VICE<span className="sunset-text">PLANNER</span></div>
            <div className="font-mono text-[12px] text-fuchsia-300 font-bold">{stats.pct}%</div>
            <button onClick={() => setMobileNav(v => !v)} className="w-10 h-10 rounded-xl border border-[#34345a] flex items-center justify-center">{mobileNav ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
          {mobileNav && (
            <div className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" onClick={() => setMobileNav(false)}>
              <div className="absolute right-0 top-0 bottom-0 w-72 bg-[#0e0e1a] border-l border-[#26263c] p-4 space-y-1 overflow-y-auto" onClick={e => e.stopPropagation()}>
                <div className="font-display text-2xl px-2 py-2">NAVIGATE</div>
                {NAV.map(n => (
                  <button key={n.id} onClick={() => { setTab(n.id); setMobileNav(false); }}
                    className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold ${tab === n.id ? "bg-gradient-to-r from-fuchsia-600 to-purple-600" : "text-zinc-400"}`}>
                    <n.icon size={17} /> {n.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* search bar */}
          {tab !== "map" && tab !== "dash" && (
            <div className="sticky top-0 lg:top-0 z-30 pt-4 pb-3 bg-gradient-to-b from-[#07070f] via-[#07070f] to-transparent">
              <div className="relative">
                <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder={`Search ${NAV.find(n => n.id === tab)?.label.toLowerCase()}… try “vault”, “gator”, “lighthouse”…`}
                  className="w-full bg-[#121222] border border-[#2a2a45] rounded-2xl pl-11 pr-4 py-3.5 text-sm outline-none focus:border-fuchsia-500/70 focus:shadow-[0_0_0_3px_rgba(255,45,149,.12)] transition placeholder:text-zinc-600" />
              </div>
            </div>
          )}

          {/* ═══════════ DASHBOARD ═══════════ */}
          {tab === "dash" && (
            <div className="pt-5 space-y-6 animate-pop-in">
              {/* HERO */}
              <div className="relative rounded-3xl overflow-hidden border border-[#2a2a45] min-h-[340px] flex items-end">
                <img src="/images/hero.jpg" alt="Vice City neon skyline" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070f] via-[#07070f]/55 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-fuchsia-600/25 to-cyan-500/20" />
                <div className="relative p-6 md:p-10 w-full flex flex-col md:flex-row md:items-end gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge color="#c8ff2e"><Sparkles size={11} /> FAN-MADE • SPOILER-SAFE MODE</Badge>
                      <Badge color="#ff2d95"><Flame size={11} /> LEONIDA</Badge>
                    </div>
                    <h1 className="font-display text-5xl md:text-7xl leading-[0.95]">OWN VICE CITY.<br /><span className="sunset-text neon-pink">TRACK 100%.</span></h1>
                    <p className="text-sm md:text-[15px] text-zinc-300 mt-3 max-w-xl leading-relaxed">Every mission, missable, collectible, trophy, secret & ending — with tooltips, pro hints and video guides. Check things off; your progress saves automatically.</p>
                    <div className="flex flex-wrap gap-2.5 mt-4">
                      <button onClick={() => setTab("missions")} className="flex items-center gap-2 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 font-bold text-sm px-5 py-3 rounded-2xl shadow-[0_8px_30px_rgba(255,45,149,.4)] transition"><Play size={15} /> Start planning</button>
                      <button onClick={() => setTab("map")} className="flex items-center gap-2 glass border border-cyan-400/40 hover:border-cyan-300 font-bold text-sm px-5 py-3 rounded-2xl transition"><MapIcon size={15} /> Open Leonida map</button>
                    </div>
                  </div>
                  <div className="glass border border-white/10 rounded-3xl p-5 flex items-center gap-5 shrink-0">
                    <ProgressRing pct={stats.pct} size={130} stroke={11} label="complete" />
                    <div className="space-y-1.5 text-[13px]">
                      <div className="font-display text-lg tracking-wide text-zinc-300">ROAD TO 100%</div>
                      <div className="flex items-center gap-2"><Crosshair size={13} className="text-lime-300" /> {stats.mDone}/{stats.mTotal} story missions</div>
                      <div className="flex items-center gap-2"><Package size={13} className="text-cyan-300" /> {stats.cDone}/{stats.cTotal} collectibles</div>
                      <div className="flex items-center gap-2"><Ghost size={13} className="text-fuchsia-300" /> {stats.sec}/{stats.secTotal} secrets found</div>
                      <div className="text-[11px] text-zinc-500 font-mono pt-1">RANK: {rank.name.toUpperCase()}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* missable alert */}
              <div className="rounded-2xl border border-red-500/40 bg-gradient-to-r from-red-600/15 to-orange-500/10 p-4 md:p-5 flex flex-col md:flex-row md:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center shrink-0" style={{ animation: "pulse-glow 2s infinite" }}>
                  <AlertTriangle size={22} className="text-red-400" />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-[15px]">⚠️ {urgentMissables.length ? `${MISSABLES.filter(m => !done[m.id]).length} missables still unprotected` : "All missables secured — nice!"} </div>
                  <p className="text-[13px] text-zinc-400">Things you can lose <b className="text-red-300">forever</b> — weapons, achievements, whole questlines. Knock these out before “Empire of Sand”.</p>
                </div>
                <button onClick={() => setTab("miss")} className="flex items-center gap-1.5 bg-red-500/90 hover:bg-red-500 font-bold text-sm px-5 py-2.5 rounded-xl transition shrink-0">Secure them <ChevronRight size={16} /></button>
              </div>

              {/* duo banner + next mission */}
              <div className="grid md:grid-cols-5 gap-4">
                <div className="md:col-span-3 relative rounded-3xl overflow-hidden border border-[#2a2a45] min-h-[220px] flex items-end group">
                  <img src="/images/duo.jpg" alt="Lucia and Jason" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="relative p-5 w-full">
                    <div className="text-[10px] font-black tracking-[0.25em] text-fuchsia-300">CONTINUE YOUR STORY</div>
                    {nextMission ? (
                      <>
                        <div className="font-display text-3xl mt-1">{nextMission.title}</div>
                        <div className="text-[12px] text-zinc-300">{nextMission.chapter} • {nextMission.giver} • {nextMission.location}</div>
                        <button onClick={() => { setTab("missions"); setSelectedMission(nextMission); }} className="mt-3 text-[13px] font-bold bg-white text-black px-4 py-2 rounded-xl hover:bg-fuchsia-200 transition">Open mission briefing →</button>
                      </>
                    ) : <div className="font-display text-3xl mt-1 text-lime-300">ALL MISSIONS COMPLETE 🏆</div>}
                  </div>
                </div>
                <div className="md:col-span-2 rounded-3xl border border-[#2a2a45] bg-[#0e0e1a] p-5">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-display text-2xl">100% CHECKLIST</h3>
                    <Tip label="How GTA games calculate 100%: weighted categories, not raw item counts"><Info size={14} className="text-zinc-500" /></Tip>
                  </div>
                  <div className="space-y-2.5">
                    {CHECKLIST_100.map(c => {
                      const fill = c.name === "Story Missions" ? (stats.mDone / stats.mTotal) * 100
                        : c.name === "Collectibles" ? (stats.cDone / stats.cTotal) * 100
                        : c.name === "Ending (any)" ? (done["m14"] ? 100 : 0) : Math.min(95, stats.pct * 0.8);
                      return (
                        <Tip key={c.name} label={`${c.need}. ${c.tip}`}>
                          <div>
                            <div className="flex justify-between text-[12px] mb-1"><span className="font-semibold text-zinc-300">{c.name}</span><span className="font-mono text-zinc-500">{Math.round(fill)}% • {c.weight}%</span></div>
                            <div className="h-2 rounded-full bg-[#1c1c30] overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 transition-all duration-700" style={{ width: `${fill}%` }} /></div>
                          </div>
                        </Tip>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* category cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { t: "missions", icon: Crosshair, n: `${stats.storyMissions}/${stats.storyTotal}`, l: "Missions", c: "#c8ff2e", d: "Story • Heists • Hustles" },
                  { t: "collect", icon: Package, n: `${stats.cDone}/${stats.cTotal}`, l: "Collectibles", c: "#22e6ff", d: "Tracked in this guide" },
                  { t: "achieve", icon: Trophy, n: `${stats.ach}/${stats.achTotal}`, l: "Achievements", c: "#ff9a3d", d: "1,000 Gamerscore path" },
                  { t: "secrets", icon: Ghost, n: `${stats.sec}/${stats.secTotal}`, l: "Secrets", c: "#f472b6", d: "Myths • Eggs • Refs" },
                ].map(c => (
                  <button key={c.t} onClick={() => setTab(c.t as Tab)} className="card-glow text-left rounded-2xl border border-[#26263c] bg-[#0e0e1a] p-4 transition group">
                    <c.icon size={20} style={{ color: c.c }} />
                    <div className="font-display text-3xl mt-2">{c.n}</div>
                    <div className="text-[13px] font-bold">{c.l}</div>
                    <div className="text-[11px] text-zinc-500">{c.d}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ═══════════ MISSIONS ═══════════ */}
          {tab === "missions" && (
            <div className="pt-5 animate-pop-in">
              <SectionTitle kicker="Story • Heists • Hustles" title="MISSION PLANNER" sub="Tap any mission for the full briefing: objectives, gold-medal requirements, missable warnings and video guide." />
              <div className="flex flex-wrap gap-2 mb-3">
                {["All", "Story", "Heist", "Strangers", "Hustle", "Side", "100%"].map(f => (
                  <button key={f} onClick={() => setMissionFilter(f)} className={`text-[12px] font-bold px-3.5 py-2 rounded-xl border transition ${missionFilter === f ? "bg-fuchsia-600 border-fuchsia-500 text-white" : "border-[#2c2c46] text-zinc-400 hover:text-white hover:border-fuchsia-500/50"}`}>{f === "100%" ? "✓ Counts to 100%" : f}</button>
                ))}
              </div>
              <div className="flex gap-2 mb-5 overflow-x-auto no-scrollbar pb-1">
                {["All", ...CHAPTERS].map(c => (
                  <button key={c} onClick={() => setChapterFilter(c)} className={`whitespace-nowrap text-[12px] font-semibold px-3 py-1.5 rounded-full border transition ${chapterFilter === c ? "border-cyan-400/70 text-cyan-300 bg-cyan-400/10" : "border-[#2c2c46] text-zinc-500 hover:text-white"}`}>{c}</button>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {filteredMissions.map((m, i) => {
                  const d = isDone(m.id);
                  return (
                    <div key={m.id} onClick={() => setSelectedMission(m)}
                      className={`card-glow cursor-pointer rounded-2xl border p-4 transition text-left ${d ? "border-emerald-500/30 bg-emerald-500/[0.04]" : "border-[#26263c] bg-[#0e0e1a]"} ${m.missable ? "relative" : ""}`}>
                      <div className="flex items-start gap-3">
                        <button onClick={e => { e.stopPropagation(); toggle(m.id); }}
                          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition ${d ? "bg-emerald-500 border-emerald-500 text-black" : "border-zinc-600 hover:border-fuchsia-400"}`}>
                          {d && <Check size={15} strokeWidth={3.5} />}
                        </button>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <span className="font-mono text-[10px] text-zinc-500">#{String(i + 1).padStart(2, "0")}</span>
                            <Badge color={m.type === "Heist" ? "#ff9a3d" : m.type === "Story" ? "#c8ff2e" : m.type === "Strangers" ? "#8b5cf6" : "#22e6ff"}>{m.type}</Badge>
                            {m.counts100 && <Tip label="Required for 100% completion"><span><Badge color="#22e6ff">100%</Badge></span></Tip>}
                            {m.missable && <Tip label={m.missable}><span><Badge color="#ff4d4d"><AlertTriangle size={10} /> Missable</Badge></span></Tip>}
                          </div>
                          <h3 className={`font-display text-2xl leading-none ${d ? "line-through text-zinc-500" : ""}`}>{m.title}</h3>
                          <div className="text-[11.5px] text-zinc-400 mt-1">{m.chapter} • {m.giver} • 📍 {m.location}</div>
                          <p className="text-[12.5px] text-zinc-400 mt-1.5 line-clamp-2 leading-relaxed">{m.desc}</p>
                          <div className="flex items-center gap-3 mt-2.5 text-[11px]">
                            <Stars n={m.difficulty} />
                            <span className="text-zinc-500">💰 {m.reward}</span>
                            <a href={m.video} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="ml-auto flex items-center gap-1 font-bold text-red-400 hover:text-red-300"><Video size={13} /> Guide</a>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {filteredMissions.length === 0 && <div className="text-center py-16 text-zinc-500">No missions match “{query}”. <button className="text-fuchsia-400 underline" onClick={() => { setQuery(""); setMissionFilter("All"); setChapterFilter("All"); }}>Clear filters</button></div>}
            </div>
          )}

          {/* ═══════════ MAP ═══════════ */}
          {tab === "map" && (
            <div className="pt-5 animate-pop-in">
              <SectionTitle kicker="GTABase-style • interactive" title="LEONIDA MAP" sub="Every mission start, collectible and secret plotted. Drag to explore, filter layers, tap markers for hints + video guides." />
              <MapView done={done} toggle={toggle} />
            </div>
          )}

          {/* ═══════════ COLLECTIBLES ═══════════ */}
          {tab === "collect" && (
            <div className="pt-5 animate-pop-in">
              <SectionTitle kicker={`${COLLECTIBLES.filter(c => done[c.id]).length}/${COLLECTIBLES.length} tracked found`} title="COLLECTIBLES" sub="Key locations for every category — open the Leonida Map to see them plotted, or browse hints below." />
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-5">
                {[{ name: "All", icon: "🗺️", color: "#fff", desc: "", total: 0 }, ...COLLECTIBLE_CATS].map(c => {
                  const found = COLLECTIBLES.filter(x => x.category === c.name && done[x.id]).length;
                  const catTotal = COLLECTIBLES.filter(x => x.category === c.name).length;
                  return (
                    <Tip key={c.name} label={c.desc || "Show everything"}>
                      <button onClick={() => setCollectFilter(c.name)}
                        className={`w-full text-left rounded-2xl border p-3 transition ${collectFilter === c.name ? "border-fuchsia-500/70 bg-fuchsia-500/10" : "border-[#26263c] bg-[#0e0e1a] hover:border-fuchsia-500/40"}`}>
                        <div className="text-2xl">{c.icon}</div>
                        <div className="text-[12.5px] font-bold mt-1 leading-tight">{c.name}</div>
                        {c.name !== "All" && <div className="text-[11px] font-mono text-zinc-400 mt-0.5">{found}/{catTotal} tracked • {c.total} in-game</div>}
                      </button>
                    </Tip>
                  );
                })}
              </div>
              <div className="space-y-2.5">
                {filteredCollect.map(c => {
                  const d = isDone(c.id);
                  const cat = COLLECTIBLE_CATS.find(x => x.name === c.category);
                  return (
                    <div key={c.id} className={`rounded-2xl border p-4 flex gap-3.5 transition ${d ? "border-emerald-500/30 bg-emerald-500/[0.04]" : "border-[#26263c] bg-[#0e0e1a]"}`}>
                      <button onClick={() => toggle(c.id)} className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition ${d ? "bg-emerald-500 border-emerald-500 text-black" : "border-zinc-600 hover:border-fuchsia-400"}`}>
                        {d && <Check size={15} strokeWidth={3.5} />}
                      </button>
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0" style={{ background: (cat?.color ?? "#fff") + "18", border: `1px solid ${(cat?.color ?? "#fff")}44` }}>{cat?.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className={`font-bold text-[14.5px] ${d ? "line-through text-zinc-500" : ""}`}>{c.name}</h3>
                          <Badge color={c.rarity === "Legendary" ? "#ff9a3d" : c.rarity === "Epic" ? "#8b5cf6" : c.rarity === "Rare" ? "#22e6ff" : "#71717a"}>{c.rarity}</Badge>
                          {c.counts100 && <Badge color="#22e6ff">100%</Badge>}
                        </div>
                        <div className="text-[12px] text-zinc-400 mt-0.5">📍 {c.location} • #{c.num} of {c.total}</div>
                        <p className="text-[12.5px] text-zinc-300 mt-1">💡 {c.hint}</p>
                      </div>
                      <div className="flex flex-col gap-1.5 shrink-0">
                        <a href={c.video} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[11.5px] font-bold bg-red-600/90 hover:bg-red-500 px-3 py-2 rounded-xl transition"><Video size={13} /> Video</a>
                        <Tip label="Jump to this spot on the map"><button onClick={() => setTab("map")} className="text-[11.5px] font-bold border border-cyan-500/40 text-cyan-300 px-3 py-2 rounded-xl hover:bg-cyan-500/10 transition">Map 📍</button></Tip>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ═══════════ MISSABLES ═══════════ */}
          {tab === "miss" && (
            <div className="pt-5 animate-pop-in">
              <SectionTitle kicker="Read before you play" title="MISSABLES" sub="Miss it once, miss it forever (or until a new playthrough). Secure each one, then check it off." />
              <div className="rounded-2xl border border-red-500/40 bg-red-500/5 p-4 mb-5 flex gap-3 items-start">
                <Skull size={20} className="text-red-400 shrink-0 mt-0.5" />
                <p className="text-[13px] text-zinc-300 leading-relaxed"><b className="text-red-300">Golden rule:</b> manual-save before every mission marked <Badge color="#ff4d4d"><AlertTriangle size={10} /> Missable</Badge> — and finish <b>all</b> side content before starting <b>“Empire of Sand”</b>, the point of no return.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {MISSABLES.filter(m => !query || (m.title + m.desc).toLowerCase().includes(query.toLowerCase())).map(m => {
                  const d = isDone(m.id);
                  const sev = m.severity === "Critical" ? "#ff4d4d" : m.severity === "High" ? "#ff9a3d" : "#c8ff2e";
                  return (
                    <div key={m.id} className={`rounded-2xl border p-4 ${d ? "border-emerald-500/30 bg-emerald-500/[0.04]" : "border-[#26263c] bg-[#0e0e1a]"}`}>
                      <div className="flex items-start gap-3">
                        <button onClick={() => toggle(m.id)} className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition ${d ? "bg-emerald-500 border-emerald-500 text-black" : "border-zinc-600 hover:border-emerald-400"}`}>
                          {d && <Check size={15} strokeWidth={3.5} />}
                        </button>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <Badge color={sev}>{m.severity}</Badge>
                            <span className="text-[11px] font-mono text-zinc-500">{m.chapter} • locks: {m.lockPoint}</span>
                          </div>
                          <h3 className={`font-bold text-[15px] ${d ? "line-through text-zinc-500" : ""}`}>{m.title}</h3>
                          <p className="text-[12.5px] text-zinc-400 mt-1">{m.desc}</p>
                          <div className="mt-2 rounded-xl bg-lime-400/5 border border-lime-400/20 p-2.5 text-[12.5px]"><b className="text-lime-300">✅ How to keep it: </b><span className="text-zinc-300">{m.howTo}</span></div>
                          <a href={m.video} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[12px] font-bold text-red-400 hover:text-red-300 mt-2"><Video size={14} /> Watch video guide</a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ═══════════ ACHIEVEMENTS ═══════════ */}
          {tab === "achieve" && (
            <div className="pt-5 animate-pop-in">
              <SectionTitle kicker={`${ACHIEVEMENTS.filter(a => done[a.id]).reduce((s, a) => s + a.pts, 0)} / ${ACHIEVEMENTS.reduce((s, a) => s + a.pts, 0)} gamerscore`} title="ACHIEVEMENTS" sub="Every trophy with the fastest unlock method. Secret ones are hidden until you tap them." />
              <div className="flex flex-wrap gap-2 mb-5">
                {["All", ...Array.from(new Set(ACHIEVEMENTS.map(a => a.category)))].map(f => (
                  <button key={f} onClick={() => setAchFilter(f)} className={`text-[12px] font-bold px-3.5 py-2 rounded-xl border transition ${achFilter === f ? "bg-amber-500/90 border-amber-400 text-black" : "border-[#2c2c46] text-zinc-400 hover:text-white"}`}>{f}</button>
                ))}
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {filteredAch.map(a => {
                  const d = isDone(a.id);
                  const [revealed, setRevealed] = [true, (_: boolean) => {}]; // secrets shown with blur toggle below
                  void revealed; void setRevealed;
                  return (
                    <div key={a.id} className={`rounded-2xl border p-4 flex gap-3.5 ${d ? "border-emerald-500/30 bg-emerald-500/[0.04]" : "border-[#26263c] bg-[#0e0e1a]"}`}>
                      <button onClick={() => toggle(a.id)} className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition ${d ? "bg-gradient-to-br from-amber-400 to-orange-500 border-amber-300 text-black" : "border-[#34345a] bg-[#141425] text-zinc-500 hover:text-amber-300 hover:border-amber-500/50"}`}>
                        {a.secret && !d ? <Lock size={19} /> : d ? <Check size={20} strokeWidth={3} /> : <Trophy size={19} />}
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className={`font-bold text-[14.5px] ${d ? "line-through text-zinc-500" : ""}`}>{a.secret && !d ? "??? Secret Trophy ???" : a.name}</h3>
                          <span className="text-[11px] font-black bg-amber-400/15 text-amber-300 border border-amber-400/30 rounded-full px-2 py-0.5">{a.pts}G</span>
                        </div>
                        <p className={`text-[12.5px] mt-0.5 ${a.secret && !d ? "blur-[3px] select-none" : "text-zinc-400"}`}>{a.desc}</p>
                        <p className={`text-[12.5px] mt-1 ${a.secret && !d ? "blur-[3px] select-none" : ""}`}><b className="text-cyan-300">How: </b><span className="text-zinc-300">{a.guide}</span></p>
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="text-[11px] font-mono text-zinc-500">{a.category}</span>
                          <a href={a.video} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-[12px] font-bold text-red-400 hover:text-red-300"><Video size={13} /> Guide</a>
                          {a.secret && !d && <span className="text-[11px] text-zinc-500 italic">complete / tap ✓ to reveal</span>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ═══════════ SECRETS ═══════════ */}
          {tab === "secrets" && (
            <div className="pt-5 animate-pop-in">
              <div className="relative rounded-3xl overflow-hidden border border-[#2a2a45] mb-6 min-h-[190px] flex items-end">
                <img src="/images/swamp.jpg" alt="Glades at night" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07070f] via-[#07070f]/60 to-transparent" />
                <div className="relative p-6">
                  <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-fuchsia-400">Myths • Easter Eggs • References</div>
                  <h2 className="font-display text-4xl md:text-5xl mt-1">SECRETS OF LEONIDA</h2>
                  <p className="text-[13px] text-zinc-300 mt-1 max-w-xl">Skunk apes, sunken UFOs, Vercetti's hotel room… tap a card to mark it discovered. Spoilers ahead, obviously. 👻</p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-3">
                {filteredSecrets.map(s => {
                  const d = isDone(s.id);
                  const kc = s.kind === "Myth" ? "#ff4d4d" : s.kind === "Secret" ? "#8b5cf6" : s.kind === "Easter Egg" ? "#c8ff2e" : "#22e6ff";
                  return (
                    <div key={s.id} className={`rounded-2xl border p-4 transition ${d ? "border-emerald-500/30 bg-emerald-500/[0.04]" : "border-[#26263c] bg-[#0e0e1a] card-glow"}`}>
                      <div className="flex items-start gap-3">
                        <button onClick={() => toggle(s.id)} className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition ${d ? "bg-emerald-500 border-emerald-500 text-black" : "border-zinc-600 hover:border-fuchsia-400"}`}>
                          {d && <Check size={15} strokeWidth={3.5} />}
                        </button>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1">
                            <Badge color={kc}>{s.kind}</Badge>
                            <span className="text-[11px] text-zinc-500">📍 {s.location}</span>
                          </div>
                          <h3 className={`font-display text-2xl leading-none ${d ? "line-through text-zinc-500" : ""}`}>{s.title}</h3>
                          <p className="text-[12.5px] text-zinc-300 mt-1.5 leading-relaxed">{s.desc}</p>
                          <p className="text-[12px] text-zinc-500 mt-1.5 italic border-l-2 border-fuchsia-500/40 pl-2.5">“{s.reference}”</p>
                          <div className="flex gap-2 mt-2.5">
                            <a href={s.video} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-[12px] font-bold text-red-400 hover:text-red-300"><Video size={14} /> Watch it</a>
                            <button onClick={() => setTab("map")} className="text-[12px] font-bold text-cyan-300 hover:text-cyan-200">Show on map 📍</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ═══════════ ENDINGS ═══════════ */}
          {tab === "endings" && (
            <div className="pt-5 animate-pop-in">
              <SectionTitle kicker="Choose wisely" title="DIFFERENT ENDINGS" sub="Three fates await Lucia & Jason. The true ending demands everything — here's the exact roadmap." />
              <div className="grid lg:grid-cols-3 gap-4">
                {ENDINGS.map((e, i) => {
                  const d = isDone(e.id);
                  return (
                    <div key={e.id} className={`rounded-3xl border overflow-hidden ${i === 2 ? "border-fuchsia-500/50 lg:scale-[1.02] shadow-[0_0_40px_rgba(255,45,149,.2)]" : "border-[#26263c]"} bg-[#0e0e1a]`}>
                      <div className={`h-2 ${i === 0 ? "bg-gradient-to-r from-orange-500 to-red-500" : i === 1 ? "bg-gradient-to-r from-cyan-400 to-lime-300" : "shine-bar"}`} />
                      <div className="p-5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] tracking-widest text-zinc-500">{e.codename}</span>
                          <button onClick={() => toggle(e.id)} className={`text-[11px] font-bold px-3 py-1.5 rounded-full border transition ${d ? "border-emerald-500/60 text-emerald-300 bg-emerald-500/10" : "border-[#34345a] text-zinc-400 hover:border-fuchsia-500/60 hover:text-white"}`}>
                            {d ? "✓ Seen" : "Mark seen"}
                          </button>
                        </div>
                        <h3 className="font-display text-3xl mt-1 leading-none">{e.title}</h3>
                        <div className="text-[12px] mt-1.5"><Badge color={i === 2 ? "#ff2d95" : "#22e6ff"}>{e.tone}</Badge></div>
                        <div className="mt-3 rounded-xl bg-white/[0.04] border border-white/10 p-3 text-[12.5px]">
                          <div className="text-[10px] font-black tracking-widest text-zinc-500 mb-1">REQUIREMENT</div>
                          <span className="text-zinc-200">{e.requirement}</span>
                        </div>
                        <p className="text-[13px] text-zinc-300 mt-3 leading-relaxed">{e.desc}</p>
                        <p className="text-[12.5px] text-zinc-400 mt-2"><b className="text-zinc-200">Aftermath: </b>{e.outcome}</p>
                        <a href={e.video} target="_blank" rel="noreferrer" className="mt-3 w-full flex items-center justify-center gap-2 text-[13px] font-bold bg-red-600/90 hover:bg-red-500 py-2.5 rounded-xl transition"><Video size={15} /> Full ending video</a>
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* secret ending roadmap */}
              <div className="mt-5 rounded-3xl border border-fuchsia-500/30 bg-gradient-to-br from-fuchsia-600/10 to-purple-600/10 p-5 md:p-6">
                <h3 className="font-display text-3xl">🗺️ SECRET ENDING ROADMAP <span className="sunset-text">— “THIRD TIDE”</span></h3>
                <div className="grid md:grid-cols-5 gap-2.5 mt-4">
                  {[
                    { s: "1", t: "Spare the traitor", d: "In 'Heat Wave' — choose SPARE", done: done["m06"] },
                    { s: "2", t: "Right target", d: "White suit + silver case in 'Vice Assassination'", done: done["m11"] },
                    { s: "3", t: "Reach 100%", d: "This planner tracks it all", done: stats.pct >= 100 },
                    { s: "4", t: "3:33 AM lighthouse", d: "Hear the ghost broadcast", done: done["s04"] },
                    { s: "5", t: "Third option", d: "A new marker appears at the finale", done: done["eC"] },
                  ].map(st => (
                    <div key={st.s} className={`rounded-2xl border p-3.5 ${st.done ? "border-emerald-500/50 bg-emerald-500/5" : "border-white/10 bg-black/30"}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${st.done ? "bg-emerald-500 text-black" : "bg-white/10 text-white"}`}>{st.done ? <Check size={16} strokeWidth={3} /> : st.s}</div>
                      <div className="font-bold text-[13px] mt-2">{st.t}</div>
                      <div className="text-[11.5px] text-zinc-400 mt-0.5">{st.d}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ═══════════ CRIMINAL PROFILE ═══════════ */}
          {tab === "profile" && (
            <div className="pt-5 animate-pop-in">
              <SectionTitle kicker="Your legend, quantified" title="CRIMINAL PROFILE" sub="GTA-style stats card. Tweak the numbers to match your save — rank and title update live." />
              <div className="grid lg:grid-cols-3 gap-4">
                {/* ID card */}
                <div className="rounded-3xl border border-[#2a2a45] overflow-hidden bg-[#0e0e1a]">
                  <div className="relative h-36">
                    <img src="/images/duo.jpg" alt="profile" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1a] to-transparent" />
                    <div className="absolute bottom-2 left-4 right-4 flex items-end justify-between">
                      <div>
                        <input value={profile.name} onChange={e => setP("name", e.target.value)} className="bg-transparent font-display text-3xl outline-none border-b border-transparent focus:border-fuchsia-500 w-full" />
                        <div className="text-[11px] font-mono text-zinc-400 tracking-widest">LEONIDA MOST WANTED • FILE #V1-0626</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[10px] font-black tracking-widest text-zinc-500">CURRENT RANK</div>
                        <div className="font-display text-3xl sunset-text">{rank.name.toUpperCase()}</div>
                        <div className="text-[12px] text-zinc-400 italic">“{rank.desc}”</div>
                      </div>
                      <Medal size={40} className="text-amber-400" />
                    </div>
                    {nextRank && (
                      <div className="mt-3">
                        <div className="flex justify-between text-[11px] text-zinc-400 mb-1"><span>Next: {nextRank.name}</span><span className="font-mono">{stats.pct}/{nextRank.min}%</span></div>
                        <div className="h-2.5 rounded-full bg-[#1c1c30] overflow-hidden"><div className="h-full rounded-full shine-bar" style={{ width: `${Math.min(100, (stats.pct / nextRank.min) * 100)}%` }} /></div>
                      </div>
                    )}
                    {/* wanted */}
                    <div className="mt-4 rounded-2xl border border-white/10 bg-black/40 p-3.5">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-black tracking-widest text-zinc-400">WANTED LEVEL</span>
                        <Tip label="Just for fun — set your fantasy heat level"><Info size={13} className="text-zinc-600" /></Tip>
                      </div>
                      <div className="flex gap-1.5">
                        {[1, 2, 3, 4, 5].map(s => (
                          <button key={s} onClick={() => setP("wanted", s)}>
                            <Star size={30} className={s <= profile.wanted ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,.7)]" : "text-zinc-700"} />
                          </button>
                        ))}
                      </div>
                      <div className="text-[11.5px] text-zinc-500 mt-1.5">{["", "Jaywalking energy.", "Patrol cars incoming.", "NOOSE teams + chopper.", "Army on speed dial.", "The entire state of Leonida."][profile.wanted]}</div>
                    </div>
                    <div className="mt-3">
                      <label className="text-[11px] font-black tracking-widest text-zinc-500">PLAYSTYLE</label>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {["Ghost — stealth first", "Loud & proud", "Wheelman getaway", "Completionist", "Chaos goblin"].map(s => (
                          <button key={s} onClick={() => setP("style", s)} className={`text-[11.5px] font-semibold px-2.5 py-1.5 rounded-lg border transition ${profile.style === s ? "border-fuchsia-500/70 text-fuchsia-300 bg-fuchsia-500/10" : "border-white/10 text-zinc-500 hover:text-white"}`}>{s}</button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* stat editors */}
                <div className="lg:col-span-2 rounded-3xl border border-[#2a2a45] bg-[#0e0e1a] p-5">
                  <h3 className="font-display text-2xl mb-1">RAP SHEET <span className="text-sm font-sans font-normal text-zinc-500">— tap +/- to match your in-game stats</span></h3>
                  <div className="grid sm:grid-cols-2 gap-2.5 mt-3">
                    {[
                      { k: "cash" as const, icon: DollarSign, l: "Cash held", v: `$${profile.cash.toLocaleString()}`, step: 5000, c: "#c8ff2e", tip: "In-game wallet cash — $5M unlocks 'Penny Pincher No More'" },
                      { k: "kills" as const, icon: Skull, l: "Total kills", v: profile.kills, step: 1, c: "#ff4d4d", tip: "All-time takedowns across both protagonists" },
                      { k: "headshots" as const, icon: Crosshair, l: "Headshots", v: profile.headshots, step: 1, c: "#ff9a3d", tip: "Needed for several gold-medal requirements" },
                      { k: "heists" as const, icon: Flag, l: "Heists completed", v: profile.heists, step: 1, c: "#8b5cf6", tip: "Major scores incl. the finale" },
                      { k: "races" as const, icon: Car, l: "Races won", v: profile.races, step: 1, c: "#22e6ff", tip: "Street + circuit victories" },
                      { k: "gators" as const, icon: Swords, l: "Gators tagged", v: profile.gators, step: 1, c: "#4ade80", tip: "'Alligator Alley' hustle progress" },
                      { k: "hours" as const, icon: Timer, l: "Hours in Leonida", v: `${profile.hours}h`, step: 1, c: "#f472b6", tip: "Your total playtime — touch grass occasionally 🌴" },
                      { k: "cars" as const, icon: Car, l: "Cars in garage", v: profile.cars, step: 1, c: "#22e6ff", tip: "Include the missable Comet S2!" },
                    ].map(s => (
                      <Tip key={s.k} label={s.tip}>
                        <div className="rounded-2xl border border-white/10 bg-black/30 p-3.5 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: s.c + "1a", border: `1px solid ${s.c}44` }}>
                            <s.icon size={18} style={{ color: s.c }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-[11px] text-zinc-500 font-semibold uppercase tracking-wide">{s.l}</div>
                            <div className="font-display text-2xl leading-none">{typeof s.v === "number" ? s.v.toLocaleString() : s.v}</div>
                          </div>
                          <div className="flex flex-col gap-1">
                            <button onClick={() => setP(s.k, Math.max(0, (profile[s.k] as number) + s.step))} className="w-7 h-6 rounded-md bg-white/10 hover:bg-fuchsia-600 text-sm font-black leading-none">+</button>
                            <button onClick={() => setP(s.k, Math.max(0, (profile[s.k] as number) - s.step))} className="w-7 h-6 rounded-md bg-white/10 hover:bg-white/20 text-sm font-black leading-none">−</button>
                          </div>
                        </div>
                      </Tip>
                    ))}
                  </div>
                  {/* auto-derived */}
                  <h3 className="font-display text-2xl mt-5 mb-2">AUTO-TRACKED <span className="text-sm font-sans font-normal text-zinc-500">— from your checklist</span></h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { l: "Completion", v: `${stats.pct}%`, c: "#ff2d95" },
                      { l: "Missions", v: `${stats.storyMissions}/${stats.storyTotal}`, c: "#c8ff2e" },
                      { l: "Trophies", v: `${stats.ach}/${stats.achTotal}`, c: "#ff9a3d" },
                      { l: "Secrets", v: `${stats.sec}/${stats.secTotal}`, c: "#22e6ff" },
                    ].map(a => (
                      <div key={a.l} className="rounded-2xl border border-white/10 bg-black/30 p-3 text-center">
                        <div className="font-display text-2xl" style={{ color: a.c }}>{a.v}</div>
                        <div className="text-[11px] text-zinc-500 font-semibold uppercase">{a.l}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ═══ FOOTER ═══ */}
          <footer className="mt-12 rounded-3xl border border-[#26263c] bg-[#0b0b16] p-6 text-center">
            <div className="font-display text-2xl">VICE<span className="sunset-text">PLANNER</span></div>
            <p className="text-[12px] text-zinc-500 mt-2 max-w-2xl mx-auto leading-relaxed">
              Unofficial fan-made planner. Not affiliated with Rockstar Games or Take-Two Interactive.
              Mission names & details blend official trailer info with community expectations — content updates as the game launches.
              Progress saves in your browser (localStorage). Video buttons open YouTube guide searches.
            </p>
            <div className="flex items-center justify-center gap-2 mt-3 text-[11px] font-mono text-zinc-600">
              <Compass size={12} /> MADE FOR THE 100% CLUB • LEONIDA, 2026
            </div>
          </footer>
        </main>
      </div>

      {/* ═══ MISSION DETAIL DRAWER ═══ */}
      {selectedMission && (
        <div className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm flex justify-end" onClick={() => setSelectedMission(null)}>
          <div className="w-full sm:w-[480px] h-full bg-[#0e0e1a] border-l border-[#2c2c46] overflow-y-auto animate-pop-in" onClick={e => e.stopPropagation()}>
            <div className="relative h-44">
              <img src={selectedMission.type === "Heist" ? "/images/duo.jpg" : "/images/hero.jpg"} alt="" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1a] via-[#0e0e1a]/40 to-transparent" />
              <button onClick={() => setSelectedMission(null)} className="absolute top-4 right-4 w-9 h-9 rounded-xl glass border border-white/20 flex items-center justify-center hover:border-red-400"><X size={17} /></button>
              <div className="absolute bottom-3 left-5 right-5">
                <div className="flex flex-wrap gap-1.5 mb-1.5">
                  <Badge color="#c8ff2e">{selectedMission.type}</Badge>
                  <Badge color="#8b5cf6">{selectedMission.chapter}</Badge>
                  {selectedMission.counts100 && <Badge color="#22e6ff">100%</Badge>}
                </div>
                <h2 className="font-display text-4xl leading-none">{selectedMission.title}</h2>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 text-[12.5px] text-zinc-400">
                <span>👤 {selectedMission.giver}</span><span>📍 {selectedMission.location}</span>
              </div>
              <p className="text-[13.5px] text-zinc-300 leading-relaxed">{selectedMission.desc}</p>
              <div className="flex items-center gap-2 text-[13px]"><span className="text-zinc-500 font-semibold">Difficulty:</span><Stars n={selectedMission.difficulty} /><span className="ml-auto text-zinc-400">💰 {selectedMission.reward}</span></div>
              {selectedMission.missable && (
                <div className="rounded-2xl border border-red-500/40 bg-red-500/5 p-3.5 flex gap-2.5">
                  <AlertTriangle size={18} className="text-red-400 shrink-0 mt-0.5" />
                  <p className="text-[12.5px] text-zinc-200"><b className="text-red-300">MISSABLE WARNING: </b>{selectedMission.missable}</p>
                </div>
              )}
              <div>
                <h4 className="font-display text-xl mb-2 tracking-wide text-cyan-300">OBJECTIVES</h4>
                <div className="space-y-1.5">
                  {selectedMission.objectives.map((o, i) => (
                    <div key={i} className="flex gap-2.5 text-[13px] text-zinc-300 bg-white/[0.03] border border-white/5 rounded-xl px-3 py-2">
                      <span className="font-mono text-fuchsia-400 font-bold">{i + 1}</span> {o}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-display text-xl mb-2 tracking-wide text-amber-300">🥇 GOLD MEDAL</h4>
                <div className="space-y-1.5">
                  {selectedMission.gold.map((g, i) => (
                    <div key={i} className="flex gap-2.5 text-[13px] text-zinc-300 bg-amber-400/[0.05] border border-amber-400/15 rounded-xl px-3 py-2">
                      <Medal size={15} className="text-amber-400 shrink-0 mt-0.5" /> {g}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sticky bottom-4">
                <button onClick={() => { toggle(selectedMission.id); }}
                  className={`font-bold text-sm py-3 rounded-2xl transition ${isDone(selectedMission.id) ? "border border-emerald-500/60 text-emerald-300 bg-emerald-500/10" : "bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 shadow-[0_8px_30px_rgba(255,45,149,.4)]"}`}>
                  {isDone(selectedMission.id) ? "✓ Done — undo" : "Mark complete"}
                </button>
                <a href={selectedMission.video} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 font-bold text-sm py-3 rounded-2xl bg-red-600 hover:bg-red-500 transition"><Video size={16} /> Video guide</a>
              </div>
              <button onClick={() => { setSelectedMission(null); setTab("map"); }} className="w-full text-[13px] font-bold border border-cyan-500/40 text-cyan-300 py-2.5 rounded-2xl hover:bg-cyan-500/10 transition">📍 Show start point on map</button>
            </div>
          </div>
        </div>
      )}

      {/* ═══ MOBILE BOTTOM NAV ═══ */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 glass border-t border-[#26263c] px-2 py-2 flex justify-around">
        {[
          { id: "dash" as Tab, icon: LayoutDashboard, l: "Home" },
          { id: "missions" as Tab, icon: Crosshair, l: "Missions" },
          { id: "map" as Tab, icon: MapIcon, l: "Map" },
          { id: "collect" as Tab, icon: Package, l: "Loot" },
          { id: "profile" as Tab, icon: UserRound, l: "Profile" },
        ].map(n => (
          <button key={n.id} onClick={() => setTab(n.id)} className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[10px] font-bold ${tab === n.id ? "text-fuchsia-300" : "text-zinc-500"}`}>
            <n.icon size={19} />{n.l}
          </button>
        ))}
      </nav>

      {/* more-tabs FAB for mobile */}
      <div className="lg:hidden fixed bottom-[76px] right-4 z-40">
        <Tip label="Missables • Trophies • Secrets • Endings" side="left">
          <button onClick={() => { const order: Tab[] = ["miss", "achieve", "secrets", "endings"]; const cur = order.indexOf(tab); setTab(order[(cur + 1 + order.length) % order.length]); }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-fuchsia-600 to-purple-600 flex items-center justify-center shadow-[0_8px_30px_rgba(255,45,149,.5)]">
            <ChevronDown size={20} className="-rotate-90" />
          </button>
        </Tip>
      </div>
    </div>
  );
}
