import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { T, clamp } from "./theme";
import { BgMesh, Grade, Grain, Sfx, Vignette } from "./fx";
import { Shot } from "./Shots";
import { Captions } from "./Captions";
import { CalloutView } from "./Callouts";
import { CALLOUTS, CHAPTERS, SHOTS, resolveImage } from "./data";
import { ChapterData, MainProps, WIPE_SEC, layout } from "./lib";

/** Dark panel with a glowing edge. mode "in" reveals the scene, "out" covers it. */
const Wipe: React.FC<{ mode: "in" | "out"; start: number }> = ({ mode, start }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = Math.round(WIPE_SEC * fps);
  const p = interpolate(f, [start, start + n], [0, 1], { ...clamp, easing: T.ease.inOut });
  if (mode === "in" && p >= 1) return null;
  if (mode === "out" && p <= 0) return null;
  const x = mode === "in" ? p * 100 : (p - 1) * 100;
  const edge = mode === "in" ? { left: 0 } : { right: 0 };
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}%)`, background: T.color.ink }}>
      <div style={{ position: "absolute", top: 0, bottom: 0, width: 6, background: T.color.amber,
        boxShadow: `0 0 60px 12px ${T.color.amber}`, ...edge }} />
    </AbsoluteFill>
  );
};

const ChapterCard: React.FC<{ n: number; title: string }> = ({ n, title }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f - Math.round(0.7 * fps), fps, config: T.spring.snap });
  const out = interpolate(f, [Math.round(3.4 * fps), Math.round(3.6 * fps)], [1, 0], { ...clamp, easing: T.ease.in });
  return (
    <div style={{ position: "absolute", right: 110, top: 100, textAlign: "right", opacity: Math.min(1, s * 3) * out,
      transform: `translateX(${(1 - s) * 60}px)` }}>
      <div style={{ fontFamily: T.font.type, fontSize: 28, letterSpacing: 8, color: T.color.dim }}>
        FILE {String(n).padStart(2, "0")} / 04
      </div>
      <div style={{ fontFamily: T.font.display, fontSize: 84, letterSpacing: 4, color: T.color.paper,
        textShadow: "0 6px 30px rgba(0,0,0,.8)" }}>{title}</div>
    </div>
  );
};

const Intro: React.FC = () => {
  const f = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const title = "D.B. COOPER".split("");
  const sub = "EVIDENCE NEVER FOUND";
  const nSub = Math.min(sub.length, Math.max(0, Math.floor((f - Math.round(2.7 * fps)) / Math.round(0.04 * fps))));
  const bar = spring({ frame: f - Math.round(2.4 * fps), fps, config: T.spring.snap });
  const top = spring({ frame: f - Math.round(0.4 * fps), fps, config: T.spring.snap });
  return (
    <AbsoluteFill>
      <Shot src={resolveImage("spotlight_illuminating_archive_box")} index={0} length={durationInFrames} trans={Math.round(0.8 * fps)} dark={0.45} />
      <Grade />
      <Grain />
      <Vignette />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(7,8,10,.15), rgba(7,8,10,.85))" }} />
      <div style={{ position: "absolute", top: 90, left: 0, right: 0, textAlign: "center", fontFamily: T.font.type,
        fontSize: 30, letterSpacing: 12, color: T.color.dim, opacity: top, transform: `translateY(${(1 - top) * -20}px)` }}>
        UNSEALED ARCHIVE · CASE FILE 305
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330, display: "flex", justifyContent: "center" }}>
        {title.map((c, i) => {
          const s = spring({ frame: f - Math.round((1.2 + i * 0.06) * fps), fps, config: T.spring.pop });
          return (
            <span key={i} style={{ fontFamily: T.font.display, fontSize: 310, letterSpacing: 6, whiteSpace: "pre",
              color: T.color.paper, opacity: Math.min(1, s * 3), textShadow: "0 10px 60px rgba(0,0,0,.9)",
              transform: `translateY(${(1 - s) * 140}px) scale(${0.8 + 0.2 * s})` }}>{c}</span>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: "50%", top: 660, width: 1040, height: 8, background: T.color.red,
        transform: `translateX(-50%) scaleX(${bar})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontFamily: T.font.type,
        fontSize: 64, letterSpacing: 10, color: T.color.amber }}>{sub.slice(0, nSub)}</div>
      <Wipe mode="out" start={durationInFrames - Math.round(WIPE_SEC * fps)} />
      <Sfx name="hit" at={2.7} vol={0.7} />
    </AbsoluteFill>
  );
};

const Chapter: React.FC<{ idx: number; data: ChapterData }> = ({ idx, data }) => {
  const { fps, durationInFrames: dur } = useVideoConfig();
  const trans = Math.round(0.45 * fps);
  const wipeF = Math.round(WIPE_SEC * fps);
  const last = idx === CHAPTERS.length - 1;
  const shots = SHOTS[idx].map(([t, key], j, arr) => ({
    from: j === 0 ? 0 : Math.round(t * fps),
    to: j < arr.length - 1 ? Math.round(arr[j + 1][0] * fps) : dur,
    src: resolveImage(key),
  }));
  const f = useCurrentFrame();
  const fadeEnd = last ? interpolate(f, [dur - Math.round(1.2 * fps), dur], [0, 1], { ...clamp, easing: T.ease.inOut }) : 0;

  return (
    <AbsoluteFill>
      {shots.map((s, j) => (
        <Sequence key={j} from={s.from} durationInFrames={s.to - s.from + trans}>
          <Shot src={s.src} index={idx * 100 + j} length={s.to - s.from + trans} trans={trans} />
        </Sequence>
      ))}
      {/* grade/grain/vignette sit on the footage layer only, below all text */}
      <Grade />
      <Grain />
      <Vignette />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.35) 0%, transparent 28%, transparent 52%, rgba(0,0,0,.78) 100%)" }} />
      {CALLOUTS[idx].map((c, i) => (
        <Sequence key={i} from={Math.round(c.at * fps)} durationInFrames={Math.round(c.dur * fps)}>
          <CalloutView c={c} />
        </Sequence>
      ))}
      <Captions cues={data.cues} />
      <ChapterCard n={idx + 1} title={CHAPTERS[idx].title} />
      <Audio src={staticFile(CHAPTERS[idx].audio)} volume={1} />
      <Wipe mode="in" start={0} />
      {!last && <Wipe mode="out" start={dur - wipeF} />}
      {last && <AbsoluteFill style={{ background: "#000", opacity: fadeEnd }} />}
    </AbsoluteFill>
  );
};

export const Main: React.FC<MainProps> = ({ chapters }) => {
  const { fps } = useVideoConfig();
  const L = layout(chapters, fps);

  // music ducks under narration, swells in the gaps, fades in/out
  const musicVol = (f: number) => {
    const ducks = chapters.map((_, i) =>
      interpolate(f, [L.ch[i].from - fps * 0.5, L.ch[i].from, L.ch[i].voiceEnd, L.ch[i].voiceEnd + fps * 0.7], [1, 0, 0, 1], clamp)
    );
    const open = ducks.length ? Math.min(...ducks) : 1;
    const fade = interpolate(f, [0, fps * 2, L.total - fps * 2.5, L.total], [0, 1, 1, 0], clamp);
    return (0.1 + 0.24 * open) * fade;
  };

  return (
    <AbsoluteFill>
      <BgMesh />
      <Sequence durationInFrames={L.intro}><Intro /></Sequence>
      {chapters.map((c, i) => (
        <Sequence key={i} from={L.ch[i].from} durationInFrames={L.ch[i].dur}>
          <Chapter idx={i} data={c} />
        </Sequence>
      ))}
      {/* "extend" keeps the volume curve on the composition clock. Without it,
          the callback frame resets every 32s loop, so ducking breaks and the
          music dips to silence at every loop boundary. */}
      <Audio
        src={staticFile("audio/music.wav")}
        loop
        loopVolumeCurveBehavior="extend"
        volume={musicVol}
      />
    </AbsoluteFill>
  );
};