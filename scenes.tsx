import React from "react";
import {interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill} from "remotion";
import {Badge, Tag, FONT, at, useT, usePop, useFade, sceneList} from "./common";
import {Character, Sky, Ground, Snow, Tree, House, Lamp, SignBlue, Thought} from "./art";

const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: "absolute", inset: 0}}>{children}</svg>
);
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const KID = {skin: "#f2c29b", hair: "#3a2416", jacket: "#e0475b", pants: "#273044", hat: "#ffffff", kid: true, backpack: "#2b6fd6"} as const;

/* 0 — INTRO ---------------------------------------------------------- */
export const Intro: React.FC = () => {
  const t = useT();
  const kidX = interpolate(t, [0, 2.4], [-120, 330], clamp);
  return (
    <AbsoluteFill>
      <Svg>
        <Sky /><Tree x={90} y={1400} s={1.5} bare /><Tree x={980} y={1410} s={1.4} />
        <House x={250} y={1470} s={1.1} /><House x={820} y={1470} s={1.1} wall="#cfe1c6" roof="#3b6aa5" />
        <Ground top={1470} />
        <rect x={0} y={1470} width={1080} height={230} fill="#6c7078" /><rect x={0} y={1578} width={1080} height={10} fill="#e8e8e8" opacity={0.7} />
        <SignBlue x={540} y={1190} text="ПУСТОМИТИ" s={1.25} />
        <Character x={kidX} y={1700} scale={1.15} {...KID} walk={t < 2.4} mouth="smile" armL={t > 2.5 ? 150 : 10} />
        <Character x={880} y={1740} scale={1.1} jacket="#7a4fb0" scarf="#ffd24a" hairStyle="long" hair="#6b3b1d" armR={-150} mouth="open" phase={1} />
        <Snow />
      </Svg>
      <Badge text="НАРОДИВСЯ" />
      <Tag t0={3.88} x={540} y={760} variant="white" size={72}>ЧАСТИНА <span style={{color: "#222"}}>1</span></Tag>
    </AbsoluteFill>
  );
};

/* 1 — AGE ------------------------------------------------------------ */
export const Age: React.FC = () => {
  const t = useT();
  const T = {a: at(1, "НМТ"), b: at(1, "комунальні"), c: at(1, "екзистенційна"), d: at(1, "дізнаєшся")};
  const mood = t > T.d ? "sad" : "smile";
  return (
    <AbsoluteFill>
      <Svg>
        <Sky /><House x={170} y={1440} s={1.1} /><House x={900} y={1440} s={1.1} wall="#d9c7e6" roof="#6b4a8c" />
        <Tree x={540} y={1440} s={1.3} /><Ground top={1450} />
        <Character x={540} y={1760} scale={1.35} {...KID} mouth={mood} armL={t > T.d ? 25 : 10} />
        <Snow />
      </Svg>
      <Badge text="7 РОКІВ" />
      <Tag t0={T.a} x={290} y={620} variant="white" rot={-6} size={62}>НМТ</Tag>
      <Tag t0={T.b} x={760} y={760} variant="yellow" rot={5} size={54}>КОМУНАЛКА</Tag>
      <Tag t0={T.c} x={380} y={930} variant="dark" rot={-3} size={50}>ЕКЗИСТЕНЦІЙНА<br />КРИЗА</Tag>
      <Tag t0={T.d} x={700} y={1100} variant="red" rot={4} size={60}>СКОРО ДІЗНАЄШСЯ</Tag>
    </AbsoluteFill>
  );
};

/* 2 — SCHOOL --------------------------------------------------------- */
export const School: React.FC = () => {
  const t = useT();
  const kx = interpolate(t, [0, 3], [-100, 470], clamp);
  const T = {first: at(2, "перший"), best: at(2, "найкращі"), believe: at(2, "віриш"), err: at(2, "перша")};
  return (
    <AbsoluteFill>
      <Svg>
        <Sky />
        <g>{/* school building */}
          <rect x={90} y={760} width={900} height={700} fill="#e9d6a8" stroke="rgba(0,0,0,.2)" strokeWidth={6} />
          <rect x={60} y={730} width={960} height={50} fill="#b5483a" />
          {[0, 1, 2, 3].map((i) => (<rect key={i} x={150 + i * 215} y={850} width={120} height={150} fill="#9fd0f0" stroke="#6b4a2d" strokeWidth={8} />))}
          {[0, 1, 2, 3].map((i) => (<rect key={i} x={150 + i * 215} y={1060} width={120} height={150} fill="#9fd0f0" stroke="#6b4a2d" strokeWidth={8} />))}
          <rect x={430} y={1250} width={220} height={210} fill="#7b4a2d" /><rect x={300} y={780} width={480} height={80} rx={14} fill="#1f55c4" stroke="#fff" strokeWidth={6} />
          <text x={540} y={840} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} fill="#fff">ЛІЦЕЙ №1</text>
        </g>
        <Ground top={1460} /><rect x={0} y={1460} width={1080} height={100} fill="#d4dde8" />
        <Character x={150} y={1790} scale={1.2} jacket="#2f8f83" hair="#222" hairStyle="short" armR={-150 + Math.sin(t * 6) * 10} mouth="open" phase={1} />
        <Character x={290} y={1800} scale={1.15} jacket="#d2653a" hairStyle="bun" hair="#7a3b1d" armR={-160 + Math.sin(t * 6 + 1) * 10} mouth="open" phase={2} />
        <Character x={kx + 360} y={1780} scale={1.25} {...KID} walk={t < 3} mouth="smile" />
        <Snow />
      </Svg>
      <Badge text="1 КЛАС" />
      <Tag t0={T.best} t1={T.believe - 0.1} x={540} y={520} variant="yellow" size={60}>НАЙКРАЩІ РОКИ ЖИТТЯ</Tag>
      <Tag t0={T.believe} x={540} y={520} variant="white" size={64}>ТИ ЇМ ВІРИШ 🙂</Tag>
      <Tag t0={T.err} x={540} y={640} variant="red" rot={-4} size={66}>ПЕРША ПОМИЛКА</Tag>
    </AbsoluteFill>
  );
};

/* 3 — BREAK + TEST --------------------------------------------------- */
const mmss = (min: number) => {
  const total = Math.max(0, Math.round(min * 60));
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
};
export const Break: React.FC = () => {
  const t = useT();
  const T = {ten: at(3, "десять"), enemy: at(3, "контрольна"), warn: at(3, "Твої")};
  const left = interpolate(t, [T.ten, T.enemy], [10, 0.4], clamp);
  const jump = (p: number) => -Math.abs(Math.sin(t * 5 + p)) * 40;
  const test = t >= T.enemy;
  const shake = test ? Math.sin(t * 40) * 3 : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <Sky /><rect x={0} y={640} width={1080} height={820} fill="#e6c98d" opacity={test ? 0 : 0.0} />
        <House x={120} y={1440} s={1} /><Tree x={940} y={1440} s={1.2} bare /><Ground top={1450} />
        <Character x={190} y={1740 + jump(0)} scale={1.1} {...KID} jacket="#2f8f83" mouth="open" armL={140} armR={-140} />
        <Character x={420} y={1760 + jump(1.5)} scale={1.1} {...KID} jacket="#e8a23a" hat="#e0475b" mouth="open" armL={150} armR={-60} phase={1} />
        <Character x={660} y={1740 + jump(3)} scale={1.1} {...KID} jacket="#8a5ad0" hairStyle="braid" hat="" mouth="open" armR={-140} phase={2} />
        <Character x={890} y={1770 + jump(4.5) + shake} scale={1.15} {...KID} jacket="#e0475b" mouth={test ? "sad" : "smile"} armL={test ? 30 : 120} armR={test ? -30 : -120} phase={3} />
        {test && (
          <g transform={`translate(540 760) rotate(${-4 + Math.sin(t * 3) * 2})`}>
            <rect x={-240} y={-170} width={480} height={340} rx={14} fill="#fffef6" stroke="#bbb" strokeWidth={6} />
            <text x={0} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} fill="#444">КОНТРОЛЬНА</text>
            <text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={72} fill="#1f55c4">7 × 8 = ?</text>
            <text x={0} y={100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={80} fill="#c0332b">?</text>
          </g>
        )}
        <Snow />
      </Svg>
      <Badge text={test ? "УРОК" : "ПЕРЕРВА"} />
      {!test && t >= T.ten && <Tag t0={T.ten} x={540} y={640} variant="dark" size={110}>{mmss(left)}</Tag>}
      <Tag t0={T.enemy + 0.1} x={540} y={1130} variant="white" rot={-3} size={50}>ГОЛОВНИЙ ВОРОГ</Tag>
      <Tag t0={T.warn} x={540} y={560} variant="yellow" size={50}>ТЕБЕ НЕ ПОПЕРЕДЖАЛИ</Tag>
    </AbsoluteFill>
  );
};

/* 4 — SHOP ----------------------------------------------------------- */
export const Shop: React.FC = () => {
  const t = useT();
  const T = {go: at(4, "«Рукавичку"), budget: at(4, "бюджет"), buy: at(4, "Купуєш"), done: at(4, "першу")};
  const kx = interpolate(t, [0, 3.5], [-100, 360], clamp);
  const back = t > T.buy + 2.6;
  const x = back ? interpolate(t, [T.buy + 2.6, T.buy + 5], [360, 1300], clamp) : kx;
  return (
    <AbsoluteFill>
      <Svg>
        <Sky />
        <rect x={40} y={700} width={1000} height={760} fill="#e9eef3" stroke="rgba(0,0,0,.2)" strokeWidth={6} />
        <rect x={20} y={640} width={1040} height={130} fill="#c0332b" />
        <text x={560} y={735} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill="#fff">РУКАВИЧКА</text>
        <path d="M110 740 q-20 -50 10 -70 q30 -10 30 30 l10 -20 q20 0 10 30 l10 -10 q20 10 0 40 q-10 30 -40 30 z" fill="#ffe14a" />
        <rect x={120} y={820} width={840} height={560} fill="#cfe6f5" stroke="#555" strokeWidth={8} />
        {[0, 1, 2].map((r) => (
          <g key={r}><rect x={130} y={920 + r * 150} width={820} height={14} fill="#8a8f99" />
            {Array.from({length: 11}).map((_, i) => (<rect key={i} x={150 + i * 72} y={870 + r * 150} width={50} height={50} rx={8} fill={["#e0475b", "#ffd24a", "#2f8f83", "#8a5ad0"][(i + r) % 4]} />))}
          </g>
        ))}
        <Ground top={1460} /><rect x={0} y={1460} width={1080} height={110} fill="#d4dde8" />
        <Character x={x} y={1780} scale={1.25} {...KID} walk={t < 3.5 || back} mouth={t > T.budget && !back ? "sad" : "smile"} armR={t > T.budget && !back ? -120 : -8} />
        <Snow count={40} />
      </Svg>
      <Badge text="ОБІД" />
      <Tag t0={T.go - 0.2} x={540} y={470} variant="yellow" size={52}>ПЕРШІ ГРОШІ НА ОБІД</Tag>
      <Tag t0={T.go} x={820} y={1000} variant="dark" size={70}>20 ₴</Tag>
      <Tag t0={T.budget} t1={T.buy - 0.1} x={540} y={470} variant="white" rot={-3} size={50}>БЮДЖЕТ ≠ АМБІЦІЇ</Tag>
      <Tag t0={T.done} x={540} y={470} variant="red" size={50}>ФІНАНСОВА ОПЕРАЦІЯ №1 ✔</Tag>
    </AbsoluteFill>
  );
};

/* 5 — MUSIC SCHOOL --------------------------------------------------- */
export const Music: React.FC = () => {
  const t = useT();
  const T = {double: at(5, "навчальні"), n37: at(5, "тридцять"), neighbor: at(5, "сусід"), metro: at(5, "метроном"), end: at(5, "кар’єра")};
  const count = Math.round(interpolate(t, [T.n37 - 3.2, T.n37 + 0.9], [1, 37], clamp));
  const sw = Math.sin(t * 6) * 28;
  const keysAnim = Math.sin(t * 14) > 0;
  return (
    <AbsoluteFill>
      <Svg>
        <rect width={1080} height={1920} fill="#d9b78a" />
        <rect y={1450} width={1080} height={470} fill="#8a5a3a" />
        <rect y={1440} width={1080} height={16} fill="#6a4228" />
        <rect x={730} y={620} width={260} height={320} rx={14} fill="#9fd0f0" stroke="#6b4a2d" strokeWidth={12} />
        {t > T.neighbor && <Character x={860} y={940} scale={0.55} jacket="#4a6a3a" hair="#888" hairStyle="bald" mouth="sad" armL={-20} armR={20} glasses />}
        <g transform="translate(300 1450)">
          <rect x={-250} y={-260} width={500} height={90} rx={12} fill="#1d1d24" /><rect x={-230} y={-170} width={460} height={20} fill="#fafafa" />
          {Array.from({length: 11}).map((_, i) => (<rect key={i} x={-230 + i * 42} y={-170} width={38} height={100 + (keysAnim && i % 3 === 0 ? -10 : 0)} fill="#fff" stroke="#333" strokeWidth={3} />))}
          <rect x={-250} y={-72} width={20} height={72} fill="#1d1d24" /><rect x={230} y={-72} width={20} height={72} fill="#1d1d24" />
          <rect x={-260} y={-300} width={520} height={50} rx={10} fill="#2a2a33" />
        </g>
        <Character x={300} y={1770} scale={1.2} {...KID} backpack="#ffd24a" mouth={t > T.metro ? "flat" : "sad"} armL={-60} armR={60} />
        <g transform="translate(820 1450)">
          <path d="M-90 0 L-50 -380 H50 L90 0Z" fill="#6b4a2d" stroke="#3a2616" strokeWidth={6} />
          <g transform={`rotate(${sw} 0 -60)`}><rect x={-4} y={-380} width={8} height={330} fill="#ddd" /><rect x={-20} y={-310 + Math.sin(t) * 6} width={40} height={30} rx={6} fill="#ffd24a" /></g>
        </g>
        {[0, 1, 2, 3, 4].map((i) => {
          const p = ((t * 0.4 + i * 0.2) % 1);
          return <text key={i} x={120 + i * 170} y={1250 - p * 520} fontSize={80} opacity={1 - p} fill="#2a2a33">{["♪", "♫", "♩", "♬", "♪"][i]}</text>;
        })}
      </Svg>
      <Badge text="МУЗИЧНА ШКОЛА" />
      <Tag t0={T.double} x={540} y={470} variant="yellow" size={52}>2 ШКОЛИ = 2× ДЗ</Tag>
      {t >= T.n37 - 3.2 && <Tag t0={T.n37 - 3.2} x={540} y={640} variant="dark" size={64}>ПОВТОР №{count}</Tag>}
      <Tag t0={T.metro} x={820} y={820} variant="white" rot={4} size={44}>МЕТРОНОМ 😡</Tag>
    </AbsoluteFill>
  );
};

/* 6 — OUTRO ---------------------------------------------------------- */
export const Outro: React.FC = () => {
  const t = useT();
  const p = usePop(0.2);
  const pulse = 1 + Math.sin(t * 6) * 0.05;
  const likeT = at(6, "лайк");
  const subT = at(6, "Підпишіться");
  const lp = usePop(likeT);
  return (
    <AbsoluteFill>
      <Svg><Sky night /><Snow count={90} /><Ground top={1500} color="#c9d6ea" />
        <Character x={540} y={1760} scale={1.3} {...KID} mouth="open" armL={150} armR={-150} /></Svg>
      <Tag t0={0.2} x={540} y={620} variant="white" size={78}>ЧАСТИНА <span style={{color: "#222"}}>2</span></Tag>
      <Tag t0={0.5} x={540} y={780} variant="yellow" size={54}>СКОРО</Tag>
      <div style={{position: "absolute", left: 540, top: 1000, transform: `translate(-50%,-50%) scale(${usePop(subT) * pulse})`, background: "#c0332b", color: "#fff", fontFamily: FONT, fontWeight: 900, fontSize: 60, padding: "22px 54px", borderRadius: 60, border: "6px solid #7d1f1a", opacity: t >= subT ? 1 : 0}}>ПІДПИСАТИСЬ 🔔</div>
      <div style={{position: "absolute", left: 540, top: 1150, transform: `translate(-50%,-50%) scale(${lp * pulse})`, fontSize: 150, opacity: t >= likeT ? 1 : 0}}>❤️</div>
    </AbsoluteFill>
  );
};
