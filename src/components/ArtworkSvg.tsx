"use client";

import React from "react";

export type ArtworkView = "main" | "detail" | "room" | "signature";

interface Props {
  accent: string;
  type: "tableau" | "sculpture";
  size?: "sm" | "md" | "lg";
  view?: ArtworkView;
}

function Painting({ accent, view }: { accent: string; view: ArtworkView }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#f2ecdf" />
        </linearGradient>
        <linearGradient id="frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d8b15b" />
          <stop offset="100%" stopColor="#9c7423" />
        </linearGradient>
        <linearGradient id="canvas" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde9cb" />
          <stop offset="45%" stopColor="#e7d6ff" />
          <stop offset="100%" stopColor="#cdeeff" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="300" height="240" fill="url(#wall)" />
      <rect x="44" y="20" width="212" height="184" rx="3" fill="url(#frame)" opacity="0.95" />
      <rect x="54" y="30" width="192" height="164" rx="1.5" fill="#f9f5ec" stroke={accent} strokeOpacity="0.25" />
      <rect x="60" y="36" width="180" height="152" fill="url(#canvas)" />

      {view !== "signature" && (
        <>
          <path d="M66 150 C95 110 125 100 148 126 C168 148 186 154 234 118" stroke="#6db0d9" strokeWidth="22" opacity="0.45" strokeLinecap="round" />
          <path d="M70 128 C94 90 122 92 144 106 C170 122 200 104 230 86" stroke="#e28f6a" strokeWidth="18" opacity="0.5" strokeLinecap="round" />
          <path d="M68 88 C90 76 110 68 134 74 C156 82 182 74 230 64" stroke="#d8b25b" strokeWidth="14" opacity="0.55" strokeLinecap="round" />
          <path d="M82 168 L116 124 L142 152 L168 114 L220 168 Z" fill="#fff7dc" fillOpacity="0.5" />
        </>
      )}

      {view === "detail" && (
        <>
          <circle cx="150" cy="112" r="34" stroke={accent} strokeOpacity="0.35" strokeDasharray="4 4" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={112 + i * 7} y1="84" x2={92 + i * 9} y2="152" stroke={accent} strokeOpacity="0.25" />
          ))}
        </>
      )}

      {view === "room" && (
        <>
          <rect x="18" y="186" width="264" height="18" fill="#e8decd" />
          <ellipse cx="150" cy="196" rx="76" ry="7" fill="#b19156" opacity="0.16" />
        </>
      )}

      {view === "signature" && (
        <>
          <path d="M146 170 C160 158 170 158 178 170 C184 178 194 178 204 172" stroke={accent} strokeWidth="2" opacity="0.7" fill="none" />
          <text x="208" y="182" fontSize="10" fill={accent} opacity="0.65">2026</text>
        </>
      )}
    </svg>
  );
}

function Sculpture({ accent, view }: { accent: string; view: ArtworkView }) {
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none">
      <defs>
        <linearGradient id="sc-wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="100%" stopColor="#f3ecdf" />
        </linearGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d4c2a5" />
          <stop offset="100%" stopColor="#9c8565" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="300" height="240" fill="url(#sc-wall)" />
      <rect x="96" y="166" width="108" height="28" rx="2" fill="#efe8da" stroke={accent} strokeOpacity="0.25" />
      <ellipse cx="150" cy="194" rx="64" ry="8" fill="#8f7441" opacity="0.2" />

      <path d="M150 48 C172 48 184 64 182 90 C180 108 170 124 170 140 C170 154 162 166 150 166 C138 166 130 154 130 140 C130 124 120 108 118 90 C116 64 128 48 150 48 Z"
        fill="url(#stone)" stroke={accent} strokeOpacity="0.35" />
      <ellipse cx="150" cy="66" rx="16" ry="18" fill="#f5ead6" opacity="0.55" />
      <path d="M136 122 C146 116 154 116 164 122" stroke="#7b6142" strokeOpacity="0.6" />

      {view === "detail" && (
        <>
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M${124 + i * 6} ${78 + (i % 3) * 12} C${130 + i * 6} ${84 + (i % 3) * 12} ${134 + i * 6} ${90 + (i % 3) * 12} ${140 + i * 6} ${96 + (i % 3) * 12}`}
              stroke="#7d6446" strokeOpacity="0.24" />
          ))}
        </>
      )}

      {view === "room" && (
        <>
          <line x1="0" y1="196" x2="300" y2="196" stroke="#d5c8b3" />
          <path d="M150 4 L124 48 L176 48 Z" fill={accent} fillOpacity="0.09" />
        </>
      )}

      {view === "signature" && (
        <>
          <text x="108" y="182" fontSize="10" fill={accent} opacity="0.7">1/8 · Atelier Maroc</text>
          <circle cx="196" cy="179" r="10" stroke={accent} strokeOpacity="0.4" />
        </>
      )}
    </svg>
  );
}

export default function ArtworkSvg({ accent, type, view = "main" }: Props) {
  return type === "tableau"
    ? <Painting accent={accent} view={view} />
    : <Sculpture accent={accent} view={view} />;
}
