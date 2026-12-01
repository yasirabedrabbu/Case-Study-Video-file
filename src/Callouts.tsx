import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { SpringConfig } from "remotion";
import { T, clamp } from "./theme";
import { Sfx } from "./fx";
import { TabIcon, type IconName } from "./icons";
import type { Callout } from "./data";

const plate: React.CSSProperties = { background: "rgba(7,8,10,0.6)" };
const shadow = "0 6px 30px rgba(0,0,0,.8)";

const useLife = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const out = interpolate(f, [durationInFrames - Math.round(0.17 * fps), durationInFrames], [1, 0], {
    ...clamp, easing: T.ease.in,
  });
  const spr = (delay = 0, config: Partial<SpringConfig> = T.spring.snap) =>
    spring({ frame: f - Math.round(delay * fps), fps, config });
  return { f, fps, out, spr, breathe: Math.sin((f / fps) * 1.6) * 3 };
};

const tabCard: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 14,
  background: "linear-gradient(135deg, rgba(12,13,17,0.42), rgba(12,13,17,0.20))",
  backdropFilter: "blur(20px) saturate(130%)",
  WebkitBackdropFilter: "blur(20px) saturate(130%)",
  border: "1px solid rgba(236,228,208,0.18)",
  borderRadius: 12,
  boxShadow: "0 18px 50px rgba(0,0,0,0.45), inset 0 1px 0 rgba(236,228,208,0.08)",
};

const iconChip: React.CSSProperties = {
  width: 52, height: 52, borderRadius: 10, flex: "0 0 auto",
  display: "flex", alignItems: "center", justifyContent: "center",
  background: "rgba(242,182,50,0.10)",
  border: "1px solid rgba(242,182,50,0.32)",
  color: T.color.amber,
};

// Compact icon-led "file tab". Same anchor and timing as before, new skin.
const DateStamp: React.FC<{ text: string; sub?: string; icon?: IconName }> = ({ text, sub, icon = "calendar" }) => {
  const { f, fps, out, spr, breathe } = useLife();
  const s = spr(0);
  const chip = spr(0.12, T.spring.pop);
  const per = Math.round(0.045 * fps);
  const n = Math.min(text.length, Math.floor(f / per));
  const done = n >= text.length;
  const subS = spr(text.length * 0.03 + 0.2);
  return (
    <div style={{ position: "absolute", left: 110, top: 100, ...tabCard, padding: "12px 26px 12px 12px",
      opacity: out * Math.min(1, s * 4), transform: `translateX(${(1 - s) * -26}px) translateY(${breathe * 0.4}px)` }}>
      <div style={{ ...iconChip, transform: `scale(${0.6 + 0.4 * chip})`, opacity: Math.min(1, chip * 3) }}>
        <TabIcon name={icon} />
      </div>
      <div>
        <div style={{ fontFamily: T.font.type, fontSize: 46, letterSpacing: 2, lineHeight: 1.05, color: T.color.paper,
          whiteSpace: "pre", textShadow: shadow }}>
          {text.slice(0, n)}
          <span style={{ display: "inline-block", width: 3, height: 34, background: T.color.amber, marginLeft: 4,
            verticalAlign: "-2px", opacity: done ? 0 : 1 }} />
        </div>
        {sub && (
          <div style={{ fontFamily: T.font.type, fontSize: 19, letterSpacing: 3, color: T.color.dim, marginTop: 4,
            opacity: subS, transform: `translateX(${(1 - subS) * -12}px)` }}>{sub}</div>
        )}
      </div>
    </div>
  );
};

const Tag: React.FC<{ text: string; sub?: string; icon?: IconName }> = ({ text, sub, icon = "file" }) => {
  const { out, spr, breathe } = useLife();
  const s = spr(0), chip = spr(0.12, T.spring.pop), t1 = spr(0.05), t2 = spr(0.22);
  return (
    <div style={{ position: "absolute", left: 110, top: 100, ...tabCard, padding: "12px 26px 12px 12px",
      opacity: out, transform: `translateX(${(1 - s) * -26}px) translateY(${breathe * 0.4}px)` }}>
      <div style={{ ...iconChip, transform: `scale(${0.6 + 0.4 * chip})`, opacity: Math.min(1, chip * 3) }}>
        <TabIcon name={icon} />
      </div>
      <div>
        <div style={{ fontFamily: T.font.display, fontSize: 50, letterSpacing: 2.5, lineHeight: 1, color: T.color.paper,
          textShadow: shadow, opacity: t1, transform: `translateX(${(1 - t1) * -16}px)` }}>{text}</div>
        {sub && (
          <div style={{ fontFamily: T.font.type, fontSize: 19, letterSpacing: 3, color: T.color.dim, marginTop: 4,
            opacity: t2, transform: `translateX(${(1 - t2) * -12}px)` }}>{sub}</div>
        )}
      </div>
    </div>
  );
};

const Stamp: React.FC<{ title: string; sub?: string }> = ({ title, sub }) => {
  const { f, fps, out, spr } = useLife();
  const s = spr(0, T.spring.pop);
  const shakeLen = 0.2 * fps;
  const shake = f < shakeLen ? Math.sin(f * 2.1) * 8 * (1 - f / shakeLen) : 0;
  const subS = spr(0.35);
  return (
    <div style={{ position: "absolute", left: "50%", top: "36%", opacity: Math.min(1, s * 4) * out,
      transform: `translate(-50%,-50%) translate(${shake}px, ${shake * 0.6}px) rotate(${-7 + (1 - s) * 10}deg) scale(${interpolate(s, [0, 1], [2.6, 1])})`,
      textAlign: "center" }}>
      <div style={{ display: "inline-block", border: `10px solid ${T.color.red}`, padding: "6px 46px",
        background: "rgba(7,8,10,.5)", fontFamily: T.font.display, fontSize: 168, letterSpacing: 8,
        color: T.color.red, whiteSpace: "nowrap" }}>{title}</div>
      {sub && (
        <div style={{ fontFamily: T.font.type, fontSize: 36, letterSpacing: 6, color: T.color.paper, textShadow: shadow,
          marginTop: 18, opacity: subS, transform: `translateY(${(1 - subS) * 16}px) rotate(7deg)` }}>{sub}</div>
      )}
    </div>
  );
};

const Stat: React.FC<{ prefix?: string; value: number; suffix?: string; label: string }> = ({
  prefix = "", value, suffix = "", label,
}) => {
  const { f, fps, out, spr, breathe } = useLife();
  const s = spr(0);
  const p = interpolate(f, [0, Math.round(1.6 * fps)], [0, 1], { ...clamp, easing: T.ease.out });
  const n = Math.round(value * p);
  const l = spr(0.3);
  return (
    <div style={{ position: "absolute", right: 110, top: 100, textAlign: "right", opacity: out * Math.min(1, s * 3),
      transform: `translateX(${(1 - s) * 90}px) translateY(${breathe}px)` }}>
      <div style={{ fontFamily: T.font.display, fontSize: 250, lineHeight: 1, color: T.color.paper, textShadow: shadow }}>
        {prefix}{n.toLocaleString("en-US")}{suffix}
      </div>
      <div style={{ height: 6, width: 420 * l, background: T.color.red, marginLeft: "auto", marginTop: 6 }} />
      <div style={{ ...plate, display: "inline-block", fontFamily: T.font.type, fontSize: 28, letterSpacing: 4,
        color: T.color.paper, padding: "10px 16px", marginTop: 12, opacity: l }}>{label}</div>
    </div>
  );
};

const Big: React.FC<{ lines: string[]; delays?: number[] }> = ({ lines, delays }) => {
  const { out, spr, breathe } = useLife();
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: "34%", transform: `translateY(${breathe}px)`,
      textAlign: "center", opacity: out }}>
      {lines.map((ln, i) => {
        const s = spr(delays?.[i] ?? i * 0.35);
        return (
          <div key={i} style={{ overflow: "hidden", lineHeight: 1.02 }}>
            <div style={{ display: "inline-block", fontFamily: T.font.display, fontSize: 172, letterSpacing: 4,
              color: T.color.paper, textShadow: "0 8px 40px rgba(0,0,0,.95)",
              transform: `translateY(${(1 - s) * 115}%) scale(${0.94 + 0.06 * s})` }}>{ln}</div>
          </div>
        );
      })}
    </div>
  );
};

const Swap: React.FC<{ from: string; to: string }> = ({ from, to }) => {
  const { out, spr } = useLife();
  const inn = spr(0), strike = spr(2.1), sw = spr(2.9);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: "34%", textAlign: "center", opacity: out }}>
      <div style={{ position: "relative", display: "inline-block", fontFamily: T.font.display, fontSize: 210,
        letterSpacing: 6, textShadow: shadow,
        color: T.color.paper, opacity: Math.min(1, inn * 3) * (1 - sw),
        transform: `translateY(${(1 - inn) * 60 - sw * 80}px)` }}>
        {from}
        <div style={{ position: "absolute", left: -20, right: -20, top: "52%", height: 14, background: T.color.red,
          transformOrigin: "left", transform: `scaleX(${strike}) rotate(-2deg)` }} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, fontFamily: T.font.display, fontSize: 210,
        letterSpacing: 6, color: T.color.amber, textShadow: shadow, opacity: sw,
        transform: `translateY(${(1 - sw) * 90}px)` }}>{to}</div>
    </div>
  );
};

const Choice: React.FC<{ head?: string; a: string; b: string; aAt: number; bAt: number }> = ({ head, a, b, aAt, bAt }) => {
  const { out, spr, breathe } = useLife();
  const h = spr(0), sa = spr(aAt), sb = spr(bAt);
  const card = (txt: string, s: number, side: number, color: string) => (
    <div style={{ ...plate, borderLeft: `10px solid ${color}`, padding: "20px 44px", fontFamily: T.font.display,
      fontSize: 92, letterSpacing: 3, color: T.color.paper, textShadow: shadow, opacity: Math.min(1, s * 3),
      transform: `translateX(${(1 - s) * side * 140}px)` }}>{txt}</div>
  );
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: "20%", display: "flex", flexDirection: "column",
      alignItems: "center", gap: 22, opacity: out, transform: `translateY(${breathe}px)` }}>
      {head && (
        <div style={{ fontFamily: T.font.type, fontSize: 38, letterSpacing: 10, color: T.color.paper,
          opacity: h, transform: `translateY(${(1 - h) * -20}px)`, textShadow: shadow }}>{head}</div>
      )}
      {card(a, sa, -1, T.color.amber)}
      {card(b, sb, 1, T.color.red)}
    </div>
  );
};

const Cta: React.FC = () => {
  const { f, fps, spr } = useLife();
  const veil = interpolate(f, [0, Math.round(0.6 * fps)], [0, 0.8], { ...clamp, easing: T.ease.out });
  const name = "UNSEALED ARCHIVE".split("");
  const tag = spr(1.3), btn = spr(1.9, T.spring.pop), nxt = spr(3.2);
  const wob = Math.sin(f / fps * 9) * 10 * Math.max(0, 1 - ((f / fps) - 2.4) * 0.5);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: `rgba(7,8,10,${veil})` }} />
      <div style={{ position: "absolute", left: 130, top: 250 }}>
        <div style={{ display: "flex" }}>
          {name.map((c, i) => {
            const s = spr(0.3 + i * 0.06);
            return (
              <span key={i} style={{ fontFamily: T.font.display, fontSize: 150, letterSpacing: 4,
                color: i < 8 ? T.color.paper : T.color.amber, opacity: s, whiteSpace: "pre",
                transform: `translateY(${(1 - s) * 60}px)` }}>{c}</span>
            );
          })}
        </div>
        <div style={{ fontFamily: T.font.type, fontSize: 38, letterSpacing: 6, color: T.color.paper, marginTop: 6,
          opacity: tag, transform: `translateY(${(1 - tag) * 16}px)` }}>EVIDENCE FIRST. RUMORS LAST.</div>
        <div style={{ marginTop: 44, display: "inline-flex", alignItems: "center", gap: 20, background: T.color.red,
          padding: "20px 44px", borderRadius: 18, opacity: Math.min(1, btn * 3), transform: `scale(${btn})`,
          transformOrigin: "left center" }}>
          <span style={{ fontFamily: T.font.ui, fontWeight: 800, fontSize: 48, color: "#fff", letterSpacing: 2 }}>SUBSCRIBE</span>
          <svg width="52" height="52" viewBox="0 0 24 24" style={{ transform: `rotate(${wob}deg)` }}>
            <path fill="#fff" d="M12 2a6 6 0 0 0-6 6v4l-2 3h16l-2-3V8a6 6 0 0 0-6-6zm0 20a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22z" />
          </svg>
        </div>
        <div style={{ fontFamily: T.font.type, fontSize: 34, letterSpacing: 4, color: T.color.dim, marginTop: 34, opacity: nxt }}>
          SEE YOU IN THE NEXT FILE.
        </div>
      </div>
      {/* end-screen space is reserved by layout only; no visible border */}
      <div style={{ position: "absolute", right: 110, top: 250, width: 760, height: 428 }} />
    </>
  );
};

export const CalloutView: React.FC<{ c: Callout }> = ({ c }) => {
  switch (c.kind) {
    case "date": return <><DateStamp text={c.text} sub={c.sub} icon={c.icon} /><Sfx name="typing" vol={0.3} /></>;
    case "tag": return <><Tag text={c.text} sub={c.sub} icon={c.icon} /></>;
    case "stamp": return <><Stamp title={c.title} sub={c.sub} /><Sfx name="stamp" vol={0.6} /></>;
    case "stat": return <><Stat {...c} /><Sfx name="count" vol={0.35} /></>;
    case "big": return <><Big lines={c.lines} delays={c.delays} /><Sfx name="hit" vol={0.3} /></>;
    case "swap": return <><Swap from={c.from} to={c.to} /><Sfx name="stamp" at={2.1} vol={0.5} /><Sfx name="ding" at={2.9} vol={0.3} /></>;
    case "choice": return <><Choice {...c} /></>;
    case "cta": return <><Cta /><Sfx name="ding" at={1.9} vol={0.4} /></>;
  }
};