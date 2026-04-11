"use client";

import React from "react";

export type ArtworkView = "main" | "detail" | "room" | "signature";

interface Props {
  accent: string;
  type:   "tableau" | "sculpture";
  size?:  "sm" | "md" | "lg";
  view?:  ArtworkView;
}

/* ─── Tableau views ─────────────────────────────────────────── */

function TableauMain({ accent }: { accent: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      {/* Canvas frame */}
      <rect x="20" y="16" width="260" height="208" rx="1" stroke={accent} strokeWidth="0.8" opacity="0.3" />
      {/* Main star motif */}
      <polygon points="150,28 165,72 212,72 174,98 189,142 150,118 111,142 126,98 88,72 135,72"
        fill="none" stroke={accent} strokeWidth="1" opacity="0.55" />
      <polygon points="150,46 161,78 195,78 168,98 178,130 150,112 122,130 132,98 105,78 139,78"
        fill={accent} fillOpacity="0.07" stroke={accent} strokeWidth="0.6" opacity="0.4" />
      {/* Inner circle */}
      <circle cx="150" cy="120" r="24" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.35" />
      <circle cx="150" cy="120" r="10" fill={accent} opacity="0.22" />
      <circle cx="150" cy="120" r="4"  fill={accent} opacity="0.7" />
      {/* Dot ring */}
      {[0,45,90,135,180,225,270,315].map((deg, i) => {
        const r = deg * Math.PI / 180;
        return <circle key={i} cx={150 + 42 * Math.cos(r)} cy={120 + 42 * Math.sin(r)} r="2" fill={accent} opacity="0.35" />;
      })}
      {/* Corner ornaments */}
      <path d="M36 32 L52 32 M36 32 L36 48" stroke={accent} strokeWidth="0.8" opacity="0.4" strokeLinecap="round" />
      <path d="M264 32 L248 32 M264 32 L264 48" stroke={accent} strokeWidth="0.8" opacity="0.4" strokeLinecap="round" />
      <path d="M36 208 L52 208 M36 208 L36 192" stroke={accent} strokeWidth="0.8" opacity="0.4" strokeLinecap="round" />
      <path d="M264 208 L248 208 M264 208 L264 192" stroke={accent} strokeWidth="0.8" opacity="0.4" strokeLinecap="round" />
    </svg>
  );
}

function TableauDetail({ accent }: { accent: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      {/* Zoomed-in star center — brushstroke texture */}
      <circle cx="150" cy="120" r="88" fill={accent} fillOpacity="0.04" stroke={accent} strokeWidth="0.4" opacity="0.2" />
      {/* Layered star petals */}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => {
        const rad = deg * Math.PI / 180;
        const x2 = 150 + 80 * Math.cos(rad);
        const y2 = 120 + 80 * Math.sin(rad);
        return <line key={i} x1="150" y1="120" x2={x2} y2={y2} stroke={accent} strokeWidth={i % 3 === 0 ? "1.2" : "0.5"} opacity={i % 3 === 0 ? "0.5" : "0.2"} />;
      })}
      {/* Concentric detail rings */}
      {[18, 36, 54, 72].map((r, i) => (
        <circle key={i} cx="150" cy="120" r={r} fill="none" stroke={accent} strokeWidth="0.5" opacity={0.5 - i * 0.08} strokeDasharray={i % 2 === 0 ? "none" : "4 3"} />
      ))}
      {/* Pigment texture dots */}
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const rr = 28 + (i % 3) * 14;
        return <circle key={i} cx={150 + rr * Math.cos(angle)} cy={120 + rr * Math.sin(angle)} r={0.8 + (i % 4) * 0.4} fill={accent} opacity={0.3 + (i % 3) * 0.15} />;
      })}
      <circle cx="150" cy="120" r="10" fill={accent} opacity="0.35" />
      <circle cx="150" cy="120" r="4"  fill={accent} opacity="0.8" />
      {/* Canvas grain lines */}
      {[40, 80, 160, 200].map((x, i) => (
        <line key={i} x1={x} y1="16" x2={x} y2="224" stroke={accent} strokeWidth="0.3" opacity="0.08" />
      ))}
    </svg>
  );
}

function TableauRoom({ accent }: { accent: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      {/* Room perspective — wall */}
      <rect x="0" y="0" width="300" height="240" fill={accent} fillOpacity="0.02" />
      {/* Floor line */}
      <line x1="0" y1="190" x2="300" y2="190" stroke={accent} strokeWidth="0.6" opacity="0.2" />
      {/* Wall corner lines */}
      <line x1="60" y1="0" x2="60" y2="190" stroke={accent} strokeWidth="0.4" opacity="0.1" />
      <line x1="240" y1="0" x2="240" y2="190" stroke={accent} strokeWidth="0.4" opacity="0.1" />
      {/* Artwork hanging on wall — framed painting */}
      <rect x="85" y="28" width="130" height="104" rx="1" fill={accent} fillOpacity="0.06" stroke={accent} strokeWidth="1.2" opacity="0.5" />
      {/* Frame moulding */}
      <rect x="91" y="34" width="118" height="92" rx="0.5" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.3" />
      {/* Artwork content inside frame */}
      <polygon points="150,44 160,72 190,72 166,88 174,116 150,100 126,116 134,88 110,72 140,72"
        fill="none" stroke={accent} strokeWidth="0.8" opacity="0.55" />
      <circle cx="150" cy="100" r="8" fill={accent} opacity="0.3" />
      {/* Hanging wire */}
      <path d="M150 28 Q135 18 120 20 M150 28 Q165 18 180 20" stroke={accent} strokeWidth="0.5" opacity="0.25" />
      {/* Small nail */}
      <circle cx="150" cy="19" r="2" fill={accent} opacity="0.4" />
      {/* Floor furniture suggestion */}
      <rect x="40" y="175" width="220" height="15" rx="1" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="0.5" opacity="0.3" />
      {/* Plant silhouette */}
      <ellipse cx="248" cy="155" rx="12" ry="20" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="0.5" opacity="0.3" />
      <line x1="248" y1="175" x2="248" y2="190" stroke={accent} strokeWidth="0.8" opacity="0.3" />
      {/* Light source — ceiling spot */}
      <path d="M150 0 L130 28 M150 0 L170 28" stroke={accent} strokeWidth="0.4" opacity="0.15" />
      <ellipse cx="150" cy="80" rx="55" ry="65" fill={accent} fillOpacity="0.03" />
    </svg>
  );
}

function TableauSignature({ accent }: { accent: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      {/* Canvas bottom-right corner — extreme close-up */}
      <rect x="0" y="0" width="300" height="240" fill={accent} fillOpacity="0.03" />
      {/* Canvas weave texture */}
      {Array.from({ length: 16 }).map((_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 16} x2="300" y2={i * 16} stroke={accent} strokeWidth="0.3" opacity="0.06" />
      ))}
      {Array.from({ length: 20 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 16} y1="0" x2={i * 16} y2="240" stroke={accent} strokeWidth="0.3" opacity="0.06" />
      ))}
      {/* Signature flourish — handwriting-style */}
      <path d="M60 160 C70 145 90 142 110 150 C130 158 140 148 155 140"
        stroke={accent} strokeWidth="1.4" opacity="0.65" strokeLinecap="round" fill="none" />
      <path d="M155 140 C168 133 178 136 185 145 C190 152 192 160 188 168"
        stroke={accent} strokeWidth="1.4" opacity="0.65" strokeLinecap="round" fill="none" />
      <path d="M62 168 L58 180" stroke={accent} strokeWidth="1" opacity="0.45" strokeLinecap="round" />
      {/* Year inscription */}
      <text x="200" y="185" fontFamily="serif" fontSize="13" fill={accent} opacity="0.5">2023</text>
      {/* Seal / stamp */}
      <circle cx="240" cy="140" r="22" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.35" strokeDasharray="3 2" />
      <circle cx="240" cy="140" r="16" fill={accent} fillOpacity="0.06" stroke={accent} strokeWidth="0.5" opacity="0.3" />
      <polygon points="240,126 244,136 255,136 246,143 249,154 240,148 231,154 234,143 225,136 236,136"
        fill="none" stroke={accent} strokeWidth="0.6" opacity="0.45" />
      {/* Frame edge visible */}
      <rect x="4" y="4" width="292" height="232" rx="1" fill="none" stroke={accent} strokeWidth="2" opacity="0.2" />
      <rect x="10" y="10" width="280" height="220" rx="0.5" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.15" />
      {/* Paint drip texture */}
      <path d="M80 200 C82 210 80 220 82 230" stroke={accent} strokeWidth="0.8" opacity="0.2" strokeLinecap="round" fill="none" />
      <path d="M120 205 C121 215 120 225 121 235" stroke={accent} strokeWidth="0.6" opacity="0.15" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ─── Sculpture views ────────────────────────────────────────── */

function SculptureMain({ accent }: { accent: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      {/* Pedestal */}
      <rect x="105" y="180" width="90" height="16" rx="1" fill={accent} fillOpacity="0.15" stroke={accent} strokeWidth="0.8" opacity="0.5" />
      <rect x="118" y="172" width="64" height="10" rx="1" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="0.6" opacity="0.4" />
      {/* Main form */}
      <ellipse cx="150" cy="100" rx="36" ry="68" fill={accent} fillOpacity="0.08" stroke={accent} strokeWidth="1" opacity="0.5" />
      <ellipse cx="150" cy="80"  rx="24" ry="28" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="0.8" opacity="0.4" />
      {/* Head / top */}
      <circle cx="150" cy="52" r="18" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="1" opacity="0.55" />
      <circle cx="150" cy="52" r="8"  fill={accent} opacity="0.25" />
      {/* Light lines for depth */}
      <line x1="128" y1="70" x2="126" y2="168" stroke={accent} strokeWidth="0.6" opacity="0.25" />
      <line x1="172" y1="70" x2="174" y2="168" stroke={accent} strokeWidth="0.6" opacity="0.25" />
      {/* Shadow on pedestal */}
      <ellipse cx="150" cy="196" rx="38" ry="6" fill={accent} fillOpacity="0.12" />
      {/* Decorative base dots */}
      {[-30,-15,0,15,30].map((offset, i) => (
        <circle key={i} cx={150 + offset} cy={192} r="1.2" fill={accent} opacity="0.4" />
      ))}
    </svg>
  );
}

function SculptureDetail({ accent }: { accent: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      {/* Close-up of texture / surface */}
      <ellipse cx="150" cy="120" rx="100" ry="110" fill={accent} fillOpacity="0.05" />
      {/* Chisel marks / texture lines */}
      {Array.from({ length: 18 }).map((_, i) => {
        const y = 30 + i * 11;
        const offset = (i % 3) * 8 - 8;
        return <line key={i} x1={50 + offset} y1={y} x2={250 + offset} y2={y + 4} stroke={accent} strokeWidth={i % 4 === 0 ? "0.8" : "0.3"} opacity={i % 4 === 0 ? "0.35" : "0.12"} />;
      })}
      {/* Surface contour lines */}
      <path d="M60 60 C90 40 140 35 150 40 C160 35 210 40 240 60" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.4" />
      <path d="M50 100 C80 75 130 68 150 72 C170 68 220 75 250 100" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.4" />
      <path d="M55 140 C85 120 132 115 150 118 C168 115 215 120 245 140" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.35" />
      <path d="M65 175 C95 162 135 158 150 160 C165 158 205 162 235 175" fill="none" stroke={accent} strokeWidth="0.6" opacity="0.3" />
      {/* Highlight — reflected light */}
      <ellipse cx="125" cy="90" rx="14" ry="28" fill={accent} fillOpacity="0.1" />
      <ellipse cx="122" cy="88" rx="6" ry="14" fill={accent} fillOpacity="0.18" />
      {/* Material granularity dots */}
      {Array.from({ length: 30 }).map((_, i) => (
        <circle key={i} cx={70 + (i % 6) * 30 + (i % 3) * 5} cy={50 + Math.floor(i / 6) * 38 + (i % 4) * 4} r={0.6 + (i % 3) * 0.4} fill={accent} opacity={0.15 + (i % 4) * 0.08} />
      ))}
    </svg>
  );
}

function SculptureRoom({ accent }: { accent: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      {/* Gallery room perspective */}
      <rect x="0" y="0" width="300" height="240" fill={accent} fillOpacity="0.02" />
      {/* Floor */}
      <path d="M0 190 L300 190 L300 240 L0 240 Z" fill={accent} fillOpacity="0.04" />
      {/* Floor tiles */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <rect key={`${row}-${col}`} x={col * 75} y={190 + row * 17} width="75" height="17" fill="none" stroke={accent} strokeWidth="0.3" opacity="0.12" />
        ))
      )}
      {/* Pedestal in room */}
      <rect x="112" y="155" width="76" height="35" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="0.8" opacity="0.4" />
      <rect x="108" y="188" width="84" height="4" rx="0.5" fill={accent} fillOpacity="0.15" stroke={accent} strokeWidth="0.5" opacity="0.4" />
      {/* Sculpture on pedestal */}
      <ellipse cx="150" cy="110" rx="28" ry="44" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1" opacity="0.5" />
      <circle cx="150" cy="70" r="16" fill={accent} fillOpacity="0.12" stroke={accent} strokeWidth="0.8" opacity="0.5" />
      <circle cx="150" cy="70" r="6" fill={accent} opacity="0.3" />
      {/* Spotlight cone from ceiling */}
      <path d="M150 0 L118 66 L182 66 Z" fill={accent} fillOpacity="0.04" />
      <line x1="150" y1="0" x2="118" y2="66" stroke={accent} strokeWidth="0.4" opacity="0.12" />
      <line x1="150" y1="0" x2="182" y2="66" stroke={accent} strokeWidth="0.4" opacity="0.12" />
      {/* Shadow on floor */}
      <ellipse cx="150" cy="193" rx="30" ry="5" fill={accent} fillOpacity="0.15" />
      {/* Wall label tag */}
      <rect x="175" y="148" width="48" height="24" rx="1" fill={accent} fillOpacity="0.06" stroke={accent} strokeWidth="0.5" opacity="0.3" />
      <line x1="181" y1="156" x2="213" y2="156" stroke={accent} strokeWidth="0.5" opacity="0.25" />
      <line x1="181" y1="162" x2="205" y2="162" stroke={accent} strokeWidth="0.5" opacity="0.15" />
    </svg>
  );
}

function SculptureSignature({ accent }: { accent: string }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      {/* Close-up of base / edition mark */}
      <rect x="0" y="0" width="300" height="240" fill={accent} fillOpacity="0.03" />
      {/* Stone/clay texture */}
      {Array.from({ length: 12 }).map((_, i) => {
        const x = 20 + (i % 4) * 70;
        const y = 20 + Math.floor(i / 4) * 75;
        return <ellipse key={i} cx={x + 10} cy={y + 10} rx={20 + (i % 3) * 8} ry={14 + (i % 2) * 6} fill="none" stroke={accent} strokeWidth="0.3" opacity="0.08" />;
      })}
      {/* Base of sculpture — pedestal top */}
      <rect x="40" y="158" width="220" height="28" rx="1" fill={accent} fillOpacity="0.1" stroke={accent} strokeWidth="1" opacity="0.45" />
      <rect x="44" y="162" width="212" height="20" rx="0.5" fill="none" stroke={accent} strokeWidth="0.5" opacity="0.25" />
      {/* Engraved edition text */}
      <text x="80" y="178" fontFamily="serif" fontSize="11" fill={accent} opacity="0.55" letterSpacing="2">1/8 — 2023</text>
      {/* Artist stamp */}
      <circle cx="244" cy="172" r="14" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.4" strokeDasharray="2 1.5" />
      <circle cx="244" cy="172" r="9" fill={accent} fillOpacity="0.06" />
      <polygon points="244,163 247,170 255,170 249,174 251,181 244,177 237,181 239,174 233,170 241,170"
        fill="none" stroke={accent} strokeWidth="0.5" opacity="0.4" />
      {/* Hammer / chisel marks on base */}
      <path d="M50 190 C55 186 62 188 65 192" stroke={accent} strokeWidth="0.6" opacity="0.25" fill="none" />
      <path d="M75 188 C80 184 87 186 90 190" stroke={accent} strokeWidth="0.6" opacity="0.2" fill="none" />
      {/* Authenticity engraving */}
      <path d="M55 170 C65 155 80 148 95 152 C110 156 118 148 130 142"
        stroke={accent} strokeWidth="1.2" opacity="0.55" strokeLinecap="round" fill="none" />
      <path d="M130 142 C142 137 152 140 158 148"
        stroke={accent} strokeWidth="1.2" opacity="0.55" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ─── Main export ────────────────────────────────────────────── */

export default function ArtworkSvg({ accent, type, size = "md", view = "main" }: Props) {
  if (type === "tableau") {
    if (view === "detail")    return <TableauDetail accent={accent} />;
    if (view === "room")      return <TableauRoom accent={accent} />;
    if (view === "signature") return <TableauSignature accent={accent} />;
    return <TableauMain accent={accent} />;
  }
  // sculpture
  if (view === "detail")    return <SculptureDetail accent={accent} />;
  if (view === "room")      return <SculptureRoom accent={accent} />;
  if (view === "signature") return <SculptureSignature accent={accent} />;
  return <SculptureMain accent={accent} />;
}
