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
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                fontFamily: T.font.ui, fontWeight: 800, fontSize: 68, lineHeight: 1.12,
                color: HOT.test(w) ? T.color.amber : T.color.paper,
                opacity: Math.min(1, s * 2.5),
                transform: `translateY(${(1 - s) * 26}px) scale(${0.9 + 0.1 * s})`,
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