import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { T, clamp } from "./theme";

const KINDS = ["fade", "wipeL", "whip", "blur", "flash", "iris", "wipeUp"] as const;
const PANS = [[-34, -16], [34, -12], [-26, 18], [28, 16]] as const;

export const Shot: React.FC<{ src: string; index: number; length: number; trans: number; dark?: number }> = ({
  src, index, length, trans, dark = 0.14,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kind = KINDS[index % KINDS.length];
  const fast = kind === "flash" || kind === "whip" ? Math.round(trans * 0.7) : trans;
  const p = interpolate(f, [0, fast], [0, 1], { ...clamp, easing: T.ease.out });
  const k = interpolate(f, [0, length], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });

  const [px, py] = PANS[index % 4];
  const scale = index % 2 === 0 ? 1.04 + 0.09 * k : 1.13 - 0.09 * k;
  const x = px * (k - 0.5) + Math.sin((f / fps) * 0.9 + index) * 3; // handheld breathing
  const y = py * (k - 0.5) + Math.cos((f / fps) * 0.7 + index) * 2;

  const box: React.CSSProperties = {};
  switch (kind) {
    case "fade": box.opacity = p; box.transform = `scale(${1 + (1 - p) * 0.12})`; break;
    case "wipeL": box.clipPath = `inset(0 ${(1 - p) * 100}% 0 0)`; break;
    case "whip": box.transform = `translateX(${(1 - p) * 100}%)`; box.filter = `blur(${(1 - p) * 26}px)`; break;
    case "blur": box.opacity = p; box.filter = `blur(${(1 - p) * 28}px)`; break;
    case "flash": box.filter = `brightness(${1 + (1 - p) * 1.8})`; break;
    case "iris": box.clipPath = `circle(${p * 80}% at 50% 50%)`; break;
    case "wipeUp": box.clipPath = `inset(${(1 - p) * 100}% 0 0 0)`; break;
  }

  return (
    <AbsoluteFill style={box}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%", height: "100%", objectFit: "cover",
          transform: `translate(${x}px, ${y}px) scale(${scale})`,
          filter: `contrast(1.08) saturate(0.86) brightness(${1 - dark})`,
        }}
      />
      {kind === "flash" && <AbsoluteFill style={{ background: "#fff", opacity: (1 - p) * 0.85 }} />}
    </AbsoluteFill>
  );
};