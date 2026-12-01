import fs from "fs";
import path from "path";

["public/images", "public/audio", "public/srt"].forEach((d) =>
  fs.mkdirSync(d, { recursive: true })
);

// collect every file under ./assets (recursive); extract zips too if any exist
const files = []; // {name, data}
const walk = async (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (/\.zip$/i.test(e.name)) {
      const { default: AdmZip } = await import("adm-zip");
      new AdmZip(p).getEntries().filter((x) => !x.isDirectory)
        .forEach((x) => files.push({ name: path.basename(x.entryName), data: x.getData() }));
    } else files.push({ name: e.name, data: fs.readFileSync(p) });
  }
};
await walk("assets");

const slug = (name) =>
  name
    .replace(/\.[^.]+$/, "")
    .replace(/#U[0-9A-Fa-f]{4}/g, "")
    .replace(/[^\x00-\x7F]/g, "")
    .replace(/_[0-9a-f]{8}$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const seen = new Map(); // slug -> sizes already written
const list = [];
let nAudio = 0, nSrt = 0;

files.sort((a, b) => a.name.localeCompare(b.name)).forEach(({ name, data }) => {
  if (/\.(jpe?g|png)$/i.test(name)) {
    let s = slug(name);
    const sizes = seen.get(s) ?? [];
    if (sizes.includes(data.length)) return; // same image found twice, skip
    seen.set(s, [...sizes, data.length]);
    if (sizes.length) s = `${s}_${sizes.length + 1}`;
    fs.writeFileSync(`public/images/${s}.jpg`, data);
    list.push(s);
  } else if (/voice\s*(\d)/i.test(name) && /\.mp3$/i.test(name)) {
    fs.writeFileSync(`public/audio/voice${name.match(/voice\s*(\d)/i)[1]}.mp3`, data);
    nAudio++;
  } else if (/voice\s*(\d)/i.test(name) && /\.srt$/i.test(name)) {
    fs.writeFileSync(`public/srt/voice${name.match(/voice\s*(\d)/i)[1]}.srt`, data);
    nSrt++;
  }
});

fs.writeFileSync(
  "src/manifest.ts",
  `export const IMAGES: readonly string[] = ${JSON.stringify(list, null, 1)};\n`
);
console.log(`${list.length} images, ${nAudio} voice mp3, ${nSrt} srt`);