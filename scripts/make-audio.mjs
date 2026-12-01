import fs from "fs";
const SR = 44100;
fs.mkdirSync("public/audio", { recursive: true });

let seed = 1337;
const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const nz = () => rnd() * 2 - 1;
const buf = (s) => new Float32Array(Math.floor(s * SR));
const TAU = Math.PI * 2;

const norm = (b, p = 0.9) => {
  let m = 1e-9;
  for (const v of b) m = Math.max(m, Math.abs(v));
  for (let i = 0; i < b.length; i++) b[i] = (b[i] / m) * p;
  return b;
};
const add = (dst, src, at, g = 1) => {
  const o = Math.floor(at * SR);
  for (let i = 0; i < src.length && o + i < dst.length; i++) dst[o + i] += src[i] * g;
};
const save = (name, b) => {
  const n = b.length;
  const o = Buffer.alloc(44 + n * 2);
  o.write("RIFF", 0); o.writeUInt32LE(36 + n * 2, 4); o.write("WAVEfmt ", 8);
  o.writeUInt32LE(16, 16); o.writeUInt16LE(1, 20); o.writeUInt16LE(1, 22);
  o.writeUInt32LE(SR, 24); o.writeUInt32LE(SR * 2, 28); o.writeUInt16LE(2, 32);
  o.writeUInt16LE(16, 34); o.write("data", 36); o.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++)
    o.writeInt16LE(Math.round(Math.max(-1, Math.min(1, b[i])) * 32767), 44 + i * 2);
  fs.writeFileSync(`public/audio/${name}.wav`, o);
};

const whoosh = (s, p = 0.8) => {
  const b = buf(s); let a = 0, c = 0;
  for (let i = 0; i < b.length; i++) {
    const sw = Math.sin((Math.PI * i) / b.length);
    a += (nz() - a) * (0.01 + 0.45 * sw * sw);
    c += (a - c) * 0.02;
    b[i] = (a - c) * Math.pow(sw, 1.4);
  }
  return norm(b, p);
};
const hit = (s = 1.8) => {
  const b = buf(s); let ph = 0, lp = 0;
  for (let i = 0; i < b.length; i++) {
    const t = i / SR;
    ph += (TAU * (34 + 120 * Math.exp(-t * 9))) / SR;
    lp += (nz() - lp) * 0.08;
    b[i] = Math.sin(ph) * Math.exp(-t * 2.6) + lp * Math.exp(-t * 18) * 0.8;
  }
  return norm(b, 0.95);
};
const stamp = (s = 0.7) => {
  const b = buf(s); let ph = 0;
  for (let i = 0; i < b.length; i++) {
    const t = i / SR;
    ph += (TAU * (55 + 130 * Math.exp(-t * 28))) / SR;
    b[i] = Math.sin(ph) * Math.exp(-t * 9) + nz() * Math.exp(-t * 90) * 0.6;
  }
  return norm(b, 0.95);
};
const clickBurst = (len, f0) => {
  const c = buf(len); let prev = 0;
  for (let i = 0; i < c.length; i++) {
    const x = nz(); const hp = x - prev; prev = x;
    c[i] = (hp * 0.7 + Math.sin((TAU * (f0 + rnd() * 900) * i) / SR) * 0.4) * Math.exp((-i / SR) * 120);
  }
  return c;
};
const typing = (s = 1.8) => {
  const b = buf(s);
  for (let t = 0.02; t < s - 0.1; t += 0.055 + rnd() * 0.07)
    add(b, clickBurst(0.05, 1400), t, 0.5 + rnd() * 0.5);
  return norm(b, 0.7);
};
const count = (s = 1.5) => {
  const b = buf(s), N = 24;
  for (let k = 0; k < N; k++) add(b, clickBurst(0.03, 2200), (s - 0.1) * Math.pow(k / N, 0.6), 0.5 + (k / N) * 0.5);
  return norm(b, 0.7);
};
const riser = (s = 3) => {
  const b = buf(s); let a = 0, ph = 0;
  for (let i = 0; i < b.length; i++) {
    const t = i / b.length;
    a += (nz() - a) * (0.02 + 0.5 * t);
    ph += (TAU * (180 + 1400 * t * t)) / SR;
    b[i] = (a * 0.8 + Math.sin(ph) * 0.35) * t * t;
  }
  return norm(b, 0.8);
};
const ding = (s = 1.4) => {
  const b = buf(s);
  for (let i = 0; i < b.length; i++) {
    const t = i / SR;
    b[i] = [[1, 1, 3], [2.76, 0.5, 5], [5.4, 0.25, 8]].reduce(
      (v, [m, a, d]) => v + a * Math.sin(TAU * 1046 * m * t) * Math.exp(-t * d), 0);
  }
  return norm(b, 0.7);
};

// seamless 32 s music loop: every partial completes an integer number of cycles
const music = () => {
  const L = 32, m = new Float32Array(L * SR);
  const q = (f) => Math.round(f * L) / L;
  const lfo = (t, per, ph) => 0.5 + 0.5 * Math.sin((TAU * t) / per + ph);
  const drones = [[55, 0.5], [82.41, 0.3], [110, 0.28], [130.81, 0.14]];
  const pads = [[220, 0.07, 16, 0], [261.63, 0.06, 32, 1.5], [329.63, 0.05, 16, 3], [246.94, 0.04, 32, 4]];
  for (let i = 0; i < m.length; i++) {
    const t = i / SR; let v = 0;
    for (const [f, a] of drones) v += a * (Math.sin(TAU * q(f) * t) + 0.6 * Math.sin(TAU * (q(f) + 0.125) * t));
    for (const [f, a, per, ph] of pads) v += a * lfo(t, per, ph) * Math.sin(TAU * q(f) * t);
    const tb = t % 2;
    v += 0.7 * Math.exp(-tb * 14) * Math.sin(TAU * 52 * tb);
    if (tb > 0.3) v += 0.5 * Math.exp(-(tb - 0.3) * 16) * Math.sin(TAU * 46 * (tb - 0.3));
    const tk = t % 1;
    v += 0.05 * Math.sin(TAU * 2400 * tk) * Math.exp(-tk * 90);
    m[i] = v;
  }
  return norm(m, 0.85);
};

save("music", music());
save("whoosh", whoosh(1.1, 0.9));
save("swish", whoosh(0.4, 0.6));
save("hit", hit());
save("stamp", stamp());
save("typing", typing());
save("count", count());
save("riser", riser());
save("ding", ding());
console.log("Audio kit written to public/audio");