import { useMemo, useRef, useState } from "react";
import { Eye, EyeOff, LocateFixed, Minus, Plus, Video, Check, X } from "lucide-react";
import { MISSIONS, COLLECTIBLES, SECRETS, REGIONS, COLLECTIBLE_CATS } from "../data/gameData";
import { Tip } from "./ui";

interface Props {
  done: Record<string, boolean>;
  toggle: (id: string) => void;
}

type Layer = "Missions" | "Sugar Tapes" | "Hidden Packages" | "Street Art" | "USB Dead-Drops" | "Bounty Posters" | "Stunt Jumps" | "Secrets";

const LAYER_COLORS: Record<Layer, string> = {
  "Missions": "#c8ff2e",
  "Sugar Tapes": "#ff2d95",
  "Hidden Packages": "#22e6ff",
  "Street Art": "#c8ff2e",
  "USB Dead-Drops": "#8b5cf6",
  "Bounty Posters": "#ff9a3d",
  "Stunt Jumps": "#ff4d4d",
  "Secrets": "#f472b6",
};

const LAYER_ICON: Record<Layer, string> = {
  "Missions": "★",
  "Sugar Tapes": "▮",
  "Hidden Packages": "▣",
  "Street Art": "✦",
  "USB Dead-Drops": "◆",
  "Bounty Posters": "◎",
  "Stunt Jumps": "▲",
  "Secrets": "?",
};

export default function MapView({ done, toggle }: Props) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [layers, setLayers] = useState<Record<Layer, boolean>>({
    "Missions": true, "Sugar Tapes": true, "Hidden Packages": true, "Street Art": true,
    "USB Dead-Drops": true, "Bounty Posters": true, "Stunt Jumps": true, "Secrets": true,
  });
  const [hideDone, setHideDone] = useState(false);
  const [selected, setSelected] = useState<{ id: string; title: string; sub: string; desc: string; video: string; color: string } | null>(null);
  const [hoverRegion, setHoverRegion] = useState<string | null>(null);
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const markers = useMemo(() => {
    const arr: { id: string; x: number; y: number; layer: Layer; title: string; sub: string; desc: string; video: string }[] = [];
    MISSIONS.forEach(m => arr.push({ id: m.id, x: m.x, y: m.y, layer: "Missions", title: m.title, sub: `${m.chapter} • ${m.giver}`, desc: m.desc, video: m.video }));
    COLLECTIBLES.forEach(c => arr.push({ id: c.id, x: c.x, y: c.y, layer: c.category as Layer, title: c.name, sub: `${c.location} • #${c.num}/${c.total}`, desc: c.hint, video: c.video }));
    SECRETS.forEach(s => arr.push({ id: s.id, x: s.x, y: s.y, layer: "Secrets", title: s.title, sub: `${s.kind} • ${s.location}`, desc: s.desc, video: s.video }));
    return arr;
  }, []);

  const visible = markers.filter(m => layers[m.layer] && (!hideDone || !done[m.id]));

  const onDown = (e: React.MouseEvent) => { drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y }; };
  const onMove = (e: React.MouseEvent) => {
    if (!drag.current) return;
    setPan({ x: drag.current.px + (e.clientX - drag.current.x), y: drag.current.py + (e.clientY - drag.current.y) });
  };
  const onUp = () => { drag.current = null; };

  const counts = (l: Layer) => {
    const all = markers.filter(m => m.layer === l);
    return `${all.filter(m => done[m.id]).length}/${all.length}`;
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* Filter panel — GTABase style */}
      <aside className="lg:w-64 shrink-0 rounded-2xl border border-[#26263c] bg-[#0e0e1a] p-4 h-fit">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-xl tracking-wide">MAP LEGEND</h3>
          <Tip label="Hide markers you've already completed">
            <button onClick={() => setHideDone(v => !v)}
              className={`flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg border transition ${hideDone ? "border-fuchsia-500/60 text-fuchsia-300 bg-fuchsia-500/10" : "border-[#34345a] text-zinc-400 hover:text-white"}`}>
              {hideDone ? <Eye size={13} /> : <EyeOff size={13} />} {hideDone ? "Showing all" : "Hide done"}
            </button>
          </Tip>
        </div>
        <div className="space-y-1.5">
          {(Object.keys(layers) as Layer[]).map(l => (
            <button key={l} onClick={() => setLayers(p => ({ ...p, [l]: !p[l] }))}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl border text-left transition ${layers[l] ? "border-[#34345a] bg-[#141425]" : "border-transparent opacity-40 hover:opacity-70"}`}>
              <span className="w-6 h-6 rounded-lg flex items-center justify-center text-[13px] font-bold shrink-0"
                style={{ background: LAYER_COLORS[l] + "22", color: LAYER_COLORS[l], border: `1px solid ${LAYER_COLORS[l]}55` }}>
                {LAYER_ICON[l]}
              </span>
              <span className="text-[13px] font-medium flex-1">{l}</span>
              <span className="text-[11px] font-mono text-zinc-400">{counts(l)}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/5 p-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1">How to use</div>
          <p className="text-[12px] text-zinc-400 leading-relaxed">Drag to pan • scroll buttons to zoom • click any marker for the hint + video guide. Toggle layers like GTABase.</p>
        </div>
        {/* category totals */}
        <div className="mt-3 space-y-2">
          {COLLECTIBLE_CATS.slice(0, 4).map(c => (
            <div key={c.name} className="text-[12px]">
              <div className="flex justify-between text-zinc-400 mb-1"><span>{c.icon} {c.name}</span><span className="font-mono">0/{c.total}</span></div>
              <div className="h-1.5 rounded-full bg-[#1c1c30] overflow-hidden">
                <div className="h-full rounded-full" style={{ width: `${(markers.filter(m => m.layer === c.name && done[m.id]).length / COLLECTIBLES.filter(x => x.category === c.name).length) * 100 || 0}%`, background: c.color }} />
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Map canvas */}
      <div className="flex-1 relative rounded-2xl border border-[#26263c] overflow-hidden map-water min-h-[560px] lg:min-h-[640px] select-none"
        onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp} style={{ cursor: drag.current ? "grabbing" : "grab" }}>
        {/* grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
          <defs>
            <pattern id="mgrid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M48 0H0V48" fill="none" stroke="#22e6ff" strokeOpacity="0.12" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mgrid)" />
        </svg>

        <div className="absolute inset-0" style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: "center", transition: drag.current ? "none" : "transform .2s" }}>
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#182b3d" /><stop offset="55%" stopColor="#14273a" /><stop offset="100%" stopColor="#101f31" />
              </linearGradient>
              <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2b2b4a" /><stop offset="100%" stopColor="#1c2c40" />
              </linearGradient>
              <filter id="landGlow"><feDropShadow dx="0" dy="0" stdDeviation="0.6" floodColor="#22e6ff" floodOpacity="0.5" /></filter>
            </defs>
            {/* MAINLAND (west/center) */}
            <g filter="url(#landGlow)">
              <path d="M8,18 Q20,8 38,10 L58,12 Q70,14 68,26 L64,40 Q60,44 62,52 L66,64 Q64,72 54,70 L40,66 Q30,70 22,64 L10,52 Q6,40 8,30 Z" fill="url(#land)" stroke="#22e6ff" strokeOpacity=".45" strokeWidth=".35" vectorEffect="non-scaling-stroke" />
              {/* Vice beach barrier island */}
              <path d="M72,30 Q78,28 84,32 L90,44 Q92,56 88,66 L84,72 Q78,74 74,68 L70,56 Q69,42 72,30 Z" fill="url(#sand)" stroke="#ff2d95" strokeOpacity=".55" strokeWidth=".35" vectorEffect="non-scaling-stroke" />
              {/* Starfish island */}
              <ellipse cx="70" cy="42" rx="2.4" ry="1.8" fill="#1b2f45" stroke="#ff2d95" strokeOpacity=".4" strokeWidth=".3" vectorEffect="non-scaling-stroke" />
              {/* Keys chain */}
              <g fill="#1b2f45" stroke="#22e6ff" strokeOpacity=".4" strokeWidth=".3" vectorEffect="non-scaling-stroke">
                <ellipse cx="46" cy="82" rx="3" ry="1.6" /><ellipse cx="40" cy="88" rx="3.4" ry="1.8" />
                <ellipse cx="33" cy="92" rx="2.6" ry="1.6" /><ellipse cx="52" cy="78" rx="2.2" ry="1.4" />
              </g>
              {/* Mt Kalda */}
              <path d="M42,4 Q50,0 58,4 L56,12 Q50,14 44,12 Z" fill="#1b2f45" stroke="#8b5cf6" strokeOpacity=".5" strokeWidth=".3" vectorEffect="non-scaling-stroke" />
              {/* roads */}
              <g stroke="#c8ff2e" strokeOpacity=".28" strokeWidth=".3" fill="none" vectorEffect="non-scaling-stroke">
                <path d="M14,50 Q30,44 46,40 Q60,36 70,42" />
                <path d="M46,40 Q48,28 50,12" />
                <path d="M40,66 Q44,74 40,88" />
                <path d="M76,34 Q80,48 78,68" />
                <path d="M30,58 Q46,60 62,56" />
              </g>
              {/* airport runway */}
              <rect x="55" y="43" width="7" height="1.4" rx=".5" fill="#22e6ff" opacity=".35" />
              {/* swamp texture dots */}
              <g fill="#22e6ff" opacity=".18">
                {[[16,48],[20,52],[14,58],[24,58],[18,64],[26,48],[12,44],[22,44]].map(([x,y],i) => <circle key={i} cx={x} cy={y} r=".7" />)}
              </g>
            </g>
          </svg>

          {/* region labels */}
          {REGIONS.map(r => (
            <button key={r.name} onClick={() => setHoverRegion(hoverRegion === r.name ? null : r.name)}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${r.x}%`, top: `${r.y}%` }}>
              <span className="font-display text-[13px] md:text-sm tracking-[0.2em] text-white/35 group-hover:text-white/90 transition whitespace-nowrap drop-shadow-[0_0_8px_rgba(34,230,255,.6)]">
                {r.name.toUpperCase()}
              </span>
            </button>
          ))}
          {hoverRegion && (
            <div className="absolute left-1/2 top-3 -translate-x-1/2 glass border border-[#34345a] rounded-xl px-4 py-2 text-center pointer-events-none">
              <div className="font-display text-lg">{hoverRegion}</div>
              <div className="text-[11px] text-zinc-400">{REGIONS.find(r => r.name === hoverRegion)?.desc}</div>
            </div>
          )}

          {/* markers */}
          {visible.map(m => {
            const isDone = done[m.id];
            const color = LAYER_COLORS[m.layer];
            return (
              <button key={m.id} onClick={(e) => { e.stopPropagation(); setSelected({ id: m.id, title: m.title, sub: m.sub, desc: m.desc, video: m.video, color }); }}
                className={`map-marker absolute -translate-x-1/2 -translate-y-1/2 ${isDone ? "done" : ""}`}
                style={{ left: `${m.x}%`, top: `${m.y}%` }} title={m.title}>
                <span className="flex w-6 h-6 rounded-full items-center justify-center text-[11px] font-black border-2"
                  style={{ background: "#0b0b16", borderColor: color, color, boxShadow: `0 0 12px ${color}88` }}>
                  {isDone ? <Check size={12} strokeWidth={3.5} /> : LAYER_ICON[m.layer]}
                </span>
              </button>
            );
          })}
        </div>

        {/* zoom controls */}
        <div className="absolute right-4 top-4 flex flex-col gap-2">
          <Tip label="Zoom in" side="left"><button onClick={() => setZoom(z => Math.min(2.6, +(z + 0.25).toFixed(2)))} className="w-10 h-10 rounded-xl glass border border-[#34345a] flex items-center justify-center hover:border-fuchsia-500/60 transition"><Plus size={17} /></button></Tip>
          <Tip label="Zoom out" side="left"><button onClick={() => setZoom(z => Math.max(0.7, +(z - 0.25).toFixed(2)))} className="w-10 h-10 rounded-xl glass border border-[#34345a] flex items-center justify-center hover:border-fuchsia-500/60 transition"><Minus size={17} /></button></Tip>
          <Tip label="Reset view" side="left"><button onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} className="w-10 h-10 rounded-xl glass border border-[#34345a] flex items-center justify-center hover:border-fuchsia-500/60 transition"><LocateFixed size={16} /></button></Tip>
        </div>

        {/* compass */}
        <div className="absolute left-4 top-4 glass border border-[#34345a] rounded-xl px-3 py-2 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border border-fuchsia-500/50 flex items-center justify-center font-display text-fuchsia-400" style={{ animation: "floaty 4s ease-in-out infinite" }}>N</div>
          <div><div className="font-display leading-none">LEONIDA</div><div className="text-[10px] text-zinc-400 font-mono">{visible.length} markers • {zoom.toFixed(2)}x</div></div>
        </div>

        {/* selected popup */}
        {selected && (
          <div className="absolute left-4 bottom-4 right-4 sm:right-auto sm:max-w-sm glass border rounded-2xl p-4 animate-pop-in" style={{ borderColor: selected.color + "66" }}>
            <button onClick={() => setSelected(null)} className="absolute top-3 right-3 text-zinc-500 hover:text-white"><X size={16} /></button>
            <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: selected.color }}>{selected.sub}</div>
            <h4 className="font-display text-2xl leading-tight mt-0.5 pr-6">{selected.title}</h4>
            <p className="text-[13px] text-zinc-300 mt-1 leading-relaxed">{selected.desc}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => toggle(selected.id)}
                className={`flex-1 text-[12px] font-bold px-3 py-2 rounded-xl border transition ${done[selected.id] ? "border-emerald-500/60 text-emerald-300 bg-emerald-500/10" : "border-fuchsia-500/60 text-white bg-fuchsia-600/80 hover:bg-fuchsia-600"}`}>
                {done[selected.id] ? "✓ Completed — undo" : "Mark complete"}
              </button>
              <a href={selected.video} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-[12px] font-bold px-3 py-2 rounded-xl bg-red-600 hover:bg-red-500 transition">
                <Video size={15} /> Guide
              </a>
            </div>
          </div>
        )}

        {/* scale bar */}
        <div className="absolute right-4 bottom-4 glass border border-[#34345a] rounded-lg px-3 py-1.5 font-mono text-[10px] text-zinc-400">
          GTABase-style • fan-made Leonida
        </div>
      </div>
    </div>
  );
}
