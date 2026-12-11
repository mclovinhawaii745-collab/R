import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig, staticFile} from "remotion";
import {loadFont} from "@remotion/google-fonts/Montserrat";
import timings from "./timings.json";

export const {fontFamily: FONT} = loadFont("normal", {weights: ["700", "800", "900"], subsets: ["cyrillic", "latin"]});

export type W = {t: string; hl: boolean; s: number; e: number; sc: number; l: number};
export const words = timings.words as W[];
export const sceneList = timings.scenes;

/** Local seconds inside the current scene (use inside a <Sequence>). */
export const useT = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};

/** Local time (sec) at which a word starting with `prefix` is spoken within scene `sc`. */
export const at = (sc: number, prefix: string, nth = 0) => {
  const list = words.filter((w) => w.sc === sc && w.t.toLowerCase().startsWith(prefix.toLowerCase()));
  const w = list[nth] ?? list[0];
  return (w ? w.s : sceneList[sc].start) - sceneList[sc].start;
};

/** Pop-in scale 0→1 with overshoot starting at second `t0`. */
export const usePop = (t0: number, damping = 11) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: f - Math.round(t0 * fps), fps, config: {damping, stiffness: 160, mass: 0.7}});
};

export const useFade = (t0: number, dur = 0.3) => {
  const t = useT();
  return interpolate(t, [t0, t0 + dur], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
};

export const asset = (n: string) => staticFile(n);

/* ---------- UI pieces in the reference style ---------- */

export const Badge: React.FC<{text: string}> = ({text}) => {
  const p = usePop(0.05);
  return (
    <div
      style={{
        position: "absolute", right: 110, top: 205, transform: `scale(${p})`, transformOrigin: "right center",
        background: "#c0332b", color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 44,
        padding: "14px 38px", borderRadius: 18, border: "6px solid #7d1f1a", letterSpacing: 1,
        boxShadow: "0 8px 0 rgba(0,0,0,.25)",
      }}
    >
      {text}
    </div>
  );
};

type TagProps = {
  children: React.ReactNode; t0: number; variant?: "white" | "yellow" | "dark" | "red";
  x: number; y: number; rot?: number; size?: number; t1?: number;
};
export const Tag: React.FC<TagProps> = ({children, t0, variant = "white", x, y, rot = 0, size = 54, t1}) => {
  const p = usePop(t0);
  const t = useT();
  const out = t1 ? interpolate(t, [t1, t1 + 0.25], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) : 1;
  const st = {
    white: {bg: "#fff", fg: "#c0332b", bd: "#222"},
    yellow: {bg: "#ffe14a", fg: "#222", bd: "#222"},
    dark: {bg: "#1c1c26", fg: "#ff4a4a", bd: "#3a3a4a"},
    red: {bg: "#c0332b", fg: "#fff", bd: "#7d1f1a"},
  }[variant];
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${p * out})`,
        background: st.bg, color: st.fg, border: `5px solid ${st.bd}`, borderRadius: 22, padding: "18px 44px",
        fontFamily: FONT, fontWeight: 900, fontSize: size, textAlign: "center", lineHeight: 1.15,
        whiteSpace: "nowrap", boxShadow: "0 10px 0 rgba(0,0,0,.2)", opacity: out,
      }}
    >
      {children}
    </div>
  );
};

/** Voice-over subtitles: yellow highlighted keywords, white text with black outline. */
export const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  // build chunks of <=3 words per line
  const chunks: {s: number; e: number; ws: W[]}[] = [];
  const keys = Array.from(new Set(words.map((w) => `${w.sc}-${w.l}`)));
  keys.forEach((k) => {
    const lw = words.filter((w) => `${w.sc}-${w.l}` === k);
    for (let i = 0; i < lw.length; ) {
      let n = 3;
      const rest = lw.length - i;
      if (rest === 4) n = 2; else if (rest <= 4) n = rest;
      const ws = lw.slice(i, i + n);
      chunks.push({s: ws[0].s, e: ws[ws.length - 1].e, ws});
      i += n;
    }
  });
  chunks.forEach((c, i) => { const nx = chunks[i + 1]; c.e = nx ? Math.max(c.e, Math.min(nx.s, c.e + 0.35)) : c.e + 0.4; });
  const cur = chunks.find((c) => t >= c.s - 0.02 && t < c.e);
  if (!cur) return null;
  const pop = interpolate(t, [cur.s, cur.s + 0.12], [0.85, 1], {extrapolateRight: "clamp"});
  return (
    <div
      style={{
        position: "absolute", left: 60, right: 60, top: 1330, textAlign: "center", fontFamily: FONT, fontWeight: 900,
        fontSize: 78, lineHeight: 1.12, transform: `scale(${pop})`,
      }}
    >
      {cur.ws.map((w, i) => (
        <span
          key={i}
          style={{
            color: w.hl ? "#ffe14a" : "#fff", WebkitTextStroke: "14px #111", paintOrder: "stroke fill",
            textShadow: "0 6px 0 rgba(0,0,0,.35)", marginRight: 18, display: "inline-block",
            opacity: t >= w.s - 0.02 ? 1 : 0.0,
          }}
        >
          {w.t}
        </span>
      ))}
    </div>
  );
};
