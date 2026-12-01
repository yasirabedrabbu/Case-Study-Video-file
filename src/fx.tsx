import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { T } from "./theme";

export const BgMesh: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = f / fps;
  const a = (k: number) => Math.sin(t * k);
  return (
    <AbsoluteFill style={{ background: T.color.ink }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 70% at ${30 + a(0.21) * 12}% ${40 + a(0.17) * 12}%, #1c2b2f 0%, transparent 70%),
                               radial-gradient(50% 60% at ${72 + a(0.13) * 10}% ${65 + a(0.19) * 10}%, #2a1c10 0%, transparent 70%)`,

          translate: "-1px 0px"
        }}
      />
    </AbsoluteFill>
  );
};

export const Grade: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "linear-gradient(160deg, rgba(20,60,70,.30), rgba(90,45,10,.24))",
      mixBlendMode: "soft-light",
    }}
  />
);

export const Grain: React.FC = () => {
  const f = useCurrentFrame();
  const seed = Math.floor(f / 2) % 24; // 30 grain changes/sec
  return (
    <AbsoluteFill style={{ opacity: 0.15, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves={2} seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{ background: "radial-gradient(ellipse at center, transparent 52%, rgba(0,0,0,.78) 100%)" }}
  />
);

/** One-shot sound effect. `at` is seconds relative to the parent Sequence. */
export const Sfx: React.FC<{ name: string; at?: number; vol?: number }> = ({ name, at = 0, vol = 0.5 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.max(0, Math.round(at * fps))} layout="none">
      <Audio src={staticFile(`audio/${name}.wav`)} volume={vol} />
    </Sequence>
  );
};