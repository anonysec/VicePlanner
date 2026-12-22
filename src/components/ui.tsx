import React from "react";

// Simple hover tooltip (CSS-driven, see .tip in index.css)
export function Tip({ label, children, side }: { label: string; children: React.ReactNode; side?: "left" }) {
  return <span className={`tip ${side === "left" ? "tip-left" : ""}`} data-tip={label}>{children}</span>;
}

export function ProgressRing({ pct, size = 120, stroke = 10, label }: { pct: number; size?: number; stroke?: number; label?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c - (pct / 100) * c;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff2d95" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#22e6ff" />
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={r} stroke="#26263c" strokeWidth={stroke} fill="none" />
        <circle cx={size/2} cy={size/2} r={r} stroke="url(#ringGrad)" strokeWidth={stroke} fill="none"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off}
          style={{ transition: "stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)", filter: "drop-shadow(0 0 8px rgba(255,45,149,.6))" }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl leading-none">{pct}%</span>
        {label && <span className="text-[10px] uppercase tracking-widest text-zinc-400 mt-1">{label}</span>}
      </div>
    </div>
  );
}

export function SectionTitle({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="mb-5">
      <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-fuchsia-400">{kicker}</div>
      <h2 className="font-display text-4xl md:text-5xl mt-1">{title}</h2>
      {sub && <p className="text-sm text-zinc-400 mt-1 max-w-2xl">{sub}</p>}
    </div>
  );
}

export function Stars({ n }: { n: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n} star difficulty`}>
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= n ? "text-amber-400" : "text-zinc-700"}>★</span>
      ))}
    </span>
  );
}

export function Badge({ children, color = "#22e6ff" }: { children: React.ReactNode; color?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold border"
      style={{ borderColor: color + "55", color, background: color + "14" }}>
      {children}
    </span>
  );
}
