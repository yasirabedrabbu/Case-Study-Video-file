import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { T, clamp } from "./theme";
import type { Cue } from "./lib";

const HOT =
  /^[("“]?(\$?\d[\d,.]*\+?|titanium|serial|bomb|fbi|evidence|tie|parachutes?|money|never|silence|cooper|dan)[.,?!)"”]*$/i;

export const Captions: React.FC<{ cues: Cue[] }> = ({ cues }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const cue = [...cues].reverse().find((c) => t >= c.start - 0.04 && t < c.end + 0.15);
  if (!cue) return null;

  const startF = Math.round(cue.start * fps);
  const endF = Math.round(cue.end * fps);
  const local = f - startF;
  const words = cue.text.split(" ");

  // Karaoke: spread the cue across its words by character length, then move a
  // progress value from 0 → 1 over the cue. The word being spoken lights up
  // and the ones still to come stay dimmed.
  const weights = words.map((w) => w.length + 2);
  const totalWeight = weights.reduce((n, w) => n + w, 0) || 1;
  let acc = 0;
  const bounds = words.map((_, i) => {
    const from = acc / totalWeight;
    acc += weights[i];
    return [from, acc / totalWeight] as const;
  });
  const progress = interpolate(t, [cue.start, cue.end], [0, 1], clamp);

  const stagger = Math.max(1, Math.min(5, Math.floor((0.35 * (endF - startF)) / words.length)));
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
          const s = spring({ frame: local - i * stagger, fps, config: T.spring.snap });
          const active = progress >= bounds[i][0] && progress < bounds[i][1];
          const spoken = active || progress >= bounds[i][1];
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                fontFamily: T.font.ui, fontWeight: 800, fontSize: 68, lineHeight: 1.12,
                color: active || HOT.test(w) ? T.color.amber : T.color.paper,
                opacity: Math.min(1, s * 2.5) * (spoken ? 1 : 0.45),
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