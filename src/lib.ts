export type Cue = { start: number; end: number; text: string };
export type ChapterData = { audioDur: number; cues: Cue[] };
export type MainProps = { chapters: ChapterData[] };

export const INTRO_SEC = 4.5;
export const TAIL_SEC = [1, 1, 1, 4.5]; // silence after each voice (last = end card room)
export const WIPE_SEC = 0.5;

const toS = (h: string, m: string, s: string, ms: string) => +h * 3600 + +m * 60 + +s + +ms / 1000;

export const parseSrt = (raw: string): Cue[] => {
  const cues: Cue[] = [];
  for (const block of raw.replace(/\r/g, "").trim().split(/\n\n+/)) {
    const lines = block.split("\n");
    const m = lines[1]?.match(/(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)/);
    if (!m) continue;
    const text = lines
      .slice(2)
      .join(" ")
      .trim()
      .replace(/\bcooper\b/g, "Cooper");
    const start = toS(m[1], m[2], m[3], m[4]);
    const end = toS(m[5], m[6], m[7], m[8]);
    const prev = cues[cues.length - 1];
    // fold tiny dangling fragments ("cooper.", "tie?") into the previous caption
    if (prev && text.length <= 9 && start - prev.end < 0.06) {
      prev.text += " " + text;
      prev.end = end;
    } else cues.push({ start, end, text });
  }
  return cues;
};

export const layout = (chapters: ChapterData[], fps: number) => {
  const intro = Math.round(INTRO_SEC * fps);
  let cur = intro;
  const ch = chapters.map((c, i) => {
    const dur = Math.ceil((c.audioDur + TAIL_SEC[i]) * fps);
    const o = { from: cur, dur, voiceEnd: cur + Math.ceil(c.audioDur * fps) };
    cur += dur;
    return o;
  });
  return { intro, ch, total: Math.max(cur, fps) };
};