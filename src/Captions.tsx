import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { T, clamp } from "./theme";
import type { Cue } from "./lib";

const HOT =
  /^[("“]?(\$?\d[\d,.]*\+?|titanium|serial|bomb|fbi|evidence|tie|parachutes?|money|never|silence|cooper|dan)[.,?!)"”]*$/i;

// Rough spoken length of a word: characters plus a pause when it ends a clause.
const weightOf = (w: string) => {
  const letters = w.replace(/[^A-Za-z0-9$]/g, "").length;
  let pause = 0;
  if (/[,;:]$/.test(w)) pause = 4; // short breath
  else if (/[.!?]$/.test(w)) pause = 7; // full stop
  else if (/[—–-]$/.test(w)) pause = 3;
  return Math.max(1, letters) + 1 + pause;
};

export const Captions: React.FC<{ cues: Cue[] }> = ({ cues }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const cue = [...cues].reverse().find((c) => t >= c.start - 0.04 && t < c.end + 0.15);
  if (!cue) return null;

  const endF = Math.round(cue.end * fps);
  const words = cue.text.split(" ").filter(Boolean);

  // Split the cue's real duration across its words by spoken length. Each word
  // gets a [from, to] window in cue-time, so a word lights up exactly when the
  // voice reaches it instead of the whole line popping in at once.
  const weights = words.map(weightOf);
  const totalWeight = weights.reduce((n, w) => n + w, 0) || 1;
  const span = cue.end - cue.start;
  let acc = 0;
  const windows = words.map((_, i) => {
    const from = cue.start + (acc / totalWeight) * span;
    acc += weights[i];
    const to = cue.start + (acc / totalWeight) * span;
    return { from, to };
  });

  const out = interpolate(f, [endF, endF + Math.round(0.15 * fps)], [1, 0], { ...clamp, easing: T.ease.in });

  return (
    <div
      style={{
        position: "absolute", left: 0, right: 0, bottom: 92,
        display: "flex", justifyContent: "center",
        opacity: out, transform: `translateY(${(1 - out) * 14}px)`,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: 18, rowGap: 6, maxWidth: 1560 }}>
        {words.map((w, i) => {
          const win = windows[i];
          // Reveal at the word's own spoken time. Words still to come render
          // invisibly so the line keeps its final layout (no reflow/jitter).
          const since = f - Math.round(win.from * fps);
          const s = spring({ frame: since, fps, config: T.spring.snap });
          const active = t >= win.from && t < win.to;
          const spoken = t >= win.to;
          const visible = Math.min(1, Math.max(0, s) * 2.5);
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                fontFamily: T.font.ui, fontWeight: 800, fontSize: 68, lineHeight: 1.12,
                color: active || HOT.test(w) ? T.color.amber : T.color.paper,
                opacity: visible * (spoken ? 1 : 1),
                transform: `translateY(${(1 - s) * 26}px) scale(${(0.9 + 0.1 * s) * (active ? 1.07 : 1)})`,
                textShadow: "0 4px 24px rgba(0,0,0,.9)",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};
