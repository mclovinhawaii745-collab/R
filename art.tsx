import React from "react";
import {useCurrentFrame, useVideoConfig} from "remotion";
import {FONT} from "./common";

/* ------------------------------------------------------------------ */
/* Flat cartoon character, feet at (0,0), ~520 units tall              */
/* ------------------------------------------------------------------ */
export type CharProps = {
  x: number; y: number; scale?: number; flip?: boolean;
  skin?: string; hair?: string; hairStyle?: "short" | "long" | "bun" | "bald" | "braid";
  jacket?: string; pants?: string; hat?: string; scarf?: string; backpack?: string;
  mouth?: "smile" | "open" | "flat" | "sad"; armL?: number; armR?: number;
  bob?: number; phase?: number; glasses?: boolean; kid?: boolean; walk?: boolean;
};

export const Character: React.FC<CharProps> = ({
  x, y, scale = 1, flip, skin = "#f2c29b", hair = "#2b1d14", hairStyle = "short", jacket = "#2f8f83", pants = "#273044",
  hat, scarf, backpack, mouth = "smile", armL = 8, armR = -8, bob = 6, phase = 0, glasses, kid, walk,
}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const b = Math.sin(t * 5 + phase) * bob;
  const sw = walk ? Math.sin(t * 8 + phase) * 18 : 0;
  const k = kid ? 0.78 : 1;
  const mouthEl =
    mouth === "open" ? <ellipse cx={0} cy={-418} rx={11} ry={14} fill="#7a2230" /> :
    mouth === "flat" ? <rect x={-10} y={-420} width={20} height={4} rx={2} fill="#7a2230" /> :
    mouth === "sad" ? <path d="M-12 -410 Q0 -424 12 -410" stroke="#7a2230" strokeWidth={5} fill="none" strokeLinecap="round" /> :
    <path d="M-14 -422 Q0 -402 14 -422" stroke="#7a2230" strokeWidth={5} fill="none" strokeLinecap="round" />;
  return (
    <g transform={`translate(${x} ${y + b * 0.4}) scale(${(flip ? -1 : 1) * scale * k} ${scale * k})`}>
      <ellipse cx={0} cy={4} rx={80} ry={14} fill="rgba(0,0,0,.14)" />
      {backpack && <rect x={-72} y={-370} width={50} height={150} rx={22} fill={backpack} stroke="rgba(0,0,0,.25)" strokeWidth={4} />}
      {/* legs */}
      <g transform={`rotate(${sw} -22 -230)`}><rect x={-40} y={-230} width={36} height={200} rx={12} fill={pants} /><ellipse cx={-26} cy={-22} rx={34} ry={16} fill="#3a2a26" /></g>
      <g transform={`rotate(${-sw} 22 -230)`}><rect x={4} y={-230} width={36} height={200} rx={12} fill={pants} /><ellipse cx={26} cy={-22} rx={34} ry={16} fill="#3a2a26" /></g>
      {/* torso */}
      <rect x={-62} y={-390} width={124} height={190} rx={42} fill={jacket} stroke="rgba(0,0,0,.18)" strokeWidth={4} />
      {scarf && <rect x={-48} y={-402} width={96} height={30} rx={15} fill={scarf} />}
      {/* arms */}
      <g transform={`rotate(${armL + sw * 0.6} -60 -365)`}><rect x={-96} y={-372} width={36} height={170} rx={18} fill={jacket} stroke="rgba(0,0,0,.18)" strokeWidth={4} /><circle cx={-78} cy={-200} r={20} fill={skin} /></g>
      <g transform={`rotate(${armR - sw * 0.6} 60 -365)`}><rect x={60} y={-372} width={36} height={170} rx={18} fill={jacket} stroke="rgba(0,0,0,.18)" strokeWidth={4} /><circle cx={78} cy={-200} r={20} fill={skin} /></g>
      {/* head */}
      <g transform={`translate(0 ${b * 0.3})`}>
        {hairStyle === "long" && <rect x={-66} y={-500} width={132} height={150} rx={50} fill={hair} />}
        {hairStyle === "bun" && <circle cx={0} cy={-520} r={30} fill={hair} />}
        {hairStyle === "braid" && <rect x={44} y={-470} width={28} height={140} rx={14} fill={hair} />}
        <circle cx={0} cy={-440} r={64} fill={skin} stroke="rgba(0,0,0,.12)" strokeWidth={4} />
        {hairStyle !== "bald" && <path d="M-66 -450 Q-60 -520 0 -516 Q60 -520 66 -450 Q30 -482 -10 -474 Q-44 -470 -66 -450Z" fill={hair} />}
        <circle cx={-24} cy={-444} r={9} fill="#1a1a1a" /><circle cx={24} cy={-444} r={9} fill="#1a1a1a" />
        <circle cx={-21} cy={-447} r={3} fill="#fff" /><circle cx={27} cy={-447} r={3} fill="#fff" />
        {glasses && <g fill="none" stroke="#333" strokeWidth={4}><circle cx={-24} cy={-444} r={17} /><circle cx={24} cy={-444} r={17} /><path d="M-7 -444 H7" /></g>}
        <circle cx={-40} cy={-418} r={9} fill="#ff8f8f" opacity={0.45} /><circle cx={40} cy={-418} r={9} fill="#ff8f8f" opacity={0.45} />
        {mouthEl}
        {hat && <g><path d="M-68 -468 Q-64 -540 0 -540 Q64 -540 68 -468Z" fill={hat} /><rect x={-72} y={-478} width={144} height={22} rx={11} fill={hat} stroke="rgba(0,0,0,.2)" strokeWidth={3} /><circle cx={0} cy={-546} r={16} fill={hat} /></g>}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Scenery                                                             */
/* ------------------------------------------------------------------ */
export const Sky: React.FC<{night?: boolean}> = ({night}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs>
        <linearGradient id="skyD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcd9f2" /><stop offset="1" stopColor="#eaf4fb" /></linearGradient>
        <linearGradient id="skyN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2257" /><stop offset="1" stopColor="#4a4a8c" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill={`url(#${night ? "skyN" : "skyD"})`} />
      {!night && [0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${((f * (0.4 + i * 0.2) + i * 420) % 1500) - 250} ${180 + i * 160})`} opacity={0.95}>
          <ellipse cx={0} cy={0} rx={110} ry={34} fill="#fff" /><ellipse cx={-50} cy={-22} rx={60} ry={32} fill="#fff" /><ellipse cx={40} cy={-30} rx={70} ry={36} fill="#fff" />
        </g>
      ))}
    </g>
  );
};

export const Ground: React.FC<{top?: number; color?: string}> = ({top = 1480, color = "#dfe8f3"}) => (
  <g>
    <rect x={0} y={top} width={1080} height={1920 - top} fill={color} />
    <rect x={0} y={top} width={1080} height={14} fill="rgba(255,255,255,.8)" />
  </g>
);

export const Snow: React.FC<{count?: number}> = ({count = 70}) => {
  const f = useCurrentFrame();
  return (
    <g fill="#fff" opacity={0.9}>
      {Array.from({length: count}).map((_, i) => {
        const sp = 1.5 + (i % 5) * 0.7;
        const xx = ((i * 197) % 1080) + Math.sin((f + i * 13) / 25) * 24;
        const yy = ((i * 331 + f * sp * 2) % 2000) - 40;
        return <circle key={i} cx={xx} cy={yy} r={3 + (i % 4)} />;
      })}
    </g>
  );
};

export const Tree: React.FC<{x: number; y: number; s?: number; bare?: boolean}> = ({x, y, s = 1, bare}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {bare ? (
      <g stroke="#4a3a35" strokeWidth={12} strokeLinecap="round" fill="none"><path d="M0 0 V-260" /><path d="M0 -120 L-70 -210" /><path d="M0 -160 L60 -250" /><path d="M0 -220 L-40 -300" /></g>
    ) : (
      <g><rect x={-12} y={-50} width={24} height={50} fill="#5b3f33" /><path d="M-90 -40 L0 -200 L90 -40Z" fill="#2f7a4f" /><path d="M-70 -130 L0 -280 L70 -130Z" fill="#37905c" /><path d="M-40 -200 L-0 -280 L40 -200Z" fill="#eaf4fb" opacity={0.8} /></g>
    )}
  </g>
);

export const House: React.FC<{x: number; y: number; s?: number; wall?: string; roof?: string}> = ({x, y, s = 1, wall = "#f0d9b5", roof = "#b5483a"}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-170} width={220} height={170} fill={wall} stroke="rgba(0,0,0,.15)" strokeWidth={4} />
    <path d="M-135 -170 L0 -270 L135 -170Z" fill={roof} />
    <path d="M-135 -170 L0 -270 L135 -170 L120 -170 L0 -255 L-120 -170Z" fill="#f4f8fb" opacity={0.9} />
    <rect x={-70} y={-120} width={50} height={60} fill="#ffe9a0" stroke="#6b4a2d" strokeWidth={5} />
    <rect x={30} y={-110} width={50} height={110} fill="#7b4a2d" />
  </g>
);

export const Lamp: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-60 0 L-130 -520 L60 -520Z" fill="#fff6c0" opacity={0.12} />
    <rect x={-6} y={-520} width={12} height={520} fill="#3d3d46" />
    <rect x={-26} y={-548} width={52} height={28} rx={8} fill="#ffe9a0" />
  </g>
);

export const SignBlue: React.FC<{x: number; y: number; text: string; s?: number}> = ({x, y, text, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-8} y={-10} width={16} height={200} fill="#555" />
    <rect x={-190} y={-110} width={380} height={110} rx={10} fill="#1f55c4" stroke="#fff" strokeWidth={6} />
    <text x={0} y={-36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={56} fill="#fff">{text}</text>
  </g>
);

export const Thought: React.FC<{x: number; y: number; w?: number; h?: number; children?: React.ReactNode}> = ({x, y, w = 220, h = 120, children}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={-w / 2 + 20} cy={h / 2 + 34} r={9} fill="#fff" stroke="#999" strokeWidth={3} />
    <circle cx={-w / 2 + 40} cy={h / 2 + 12} r={14} fill="#fff" stroke="#999" strokeWidth={3} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#fff" stroke="#999" strokeWidth={4} />
    {children}
  </g>
);
