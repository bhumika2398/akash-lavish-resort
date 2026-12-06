// Builds web copies of the resort's own photos and videos into public/media.
// Originals in media-originals (outside public, so never deployed) are only read. Needs ffmpeg and ffprobe on PATH.
// Run: npm run media          (skips files that already exist; add --force to rebuild)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

const src = "media-originals";
const out = "public/media";
const force = process.argv.includes("--force");
const tmp = path.join(os.tmpdir(), "akash-media");
for (const d of [`${out}/photos`, `${out}/videos`, `${out}/posters`, tmp]) mkdirSync(d, { recursive: true });

const ffmpeg = (args) => execFileSync("ffmpeg", ["-y", "-v", "error", ...args], { stdio: ["ignore", "ignore", "inherit"] });
const isHdr = (file) => execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=color_transfer", "-of", "csv=p=0", file]).toString().includes("arib-std-b67");

// One restrained grade for stills and footage: slightly cooler shadows, calmer saturation.
const gradeVideo = "eq=saturation=0.95:contrast=1.02,colorbalance=bs=0.035:bm=0.012";
const grade = (img) => img.modulate({ saturation: 0.95 }).linear([0.985, 1, 1.02], [0, 1, 3]);
const toSdr = "zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv";
const chain = (file, w, h) => [`scale=${w}:${h}:force_original_aspect_ratio=increase`, `crop=${w}:${h}`, ...(isHdr(file) ? [toSdr] : []), gradeVideo, "fps=30", "format=yuv420p", "setsar=1"].join(",");

/** id: [source, seconds into the clip when the source is a video, share of the width to keep from the left] */
const photos = {
  "glass-hero": ["Glass House/20261203_172745.mp4", 0.9, 0.855],
  "cottage-night": ["Mangalore Cottages/20261203_183207.jpg"],
  "cottage-wide": ["Mangalore Cottages/20261203_182842.jpg"],
  "cottage-room": ["Mangalore Cottages/20261203_182726.jpg"],
  "cottage-fan": ["Mangalore Cottages/20261203_182622.jpg"],
  "cottage-corner": ["Mangalore Cottages/20261203_182942.jpg"],
  "cottage-bed": ["Mangalore Cottages/20261203_183036.jpg"],
  "cottage-table": ["Mangalore Cottages/20261203_183000.jpg"],
  "cottage-day": ["gallery/IMG_6172.HEIC"],
  "glass-loft": ["Glass House/20261203_174757.jpg"],
  "glass-interior": ["Glass House/20261203_174827.jpg"],
  "glass-bed": ["Glass House/20261203_174829.jpg"],
  "glass-table": ["Glass House/20261203_174859.jpg"],
  "glass-window": ["Glass House/20261203_174910.jpg"],
  "glass-bath": ["Glass House/20261203_174846.jpg"],
  "glass-front": ["Glass House/20261203_172807.mp4", 0.8],
  "glass-side": ["Glass House/20261203_172745.mp4", 1.1],
  "glass-far": ["gallery/IMG_6373.MOV", 1.2],
  "path-aframe": ["gallery/20261203_171251.jpg"],
  "path-grove": ["gallery/20261203_171545.jpg"],
  "court": ["gallery/20261203_174020.jpg"],
  "lake-dusk": ["gallery/IMG_6454.MOV", 2.5],
  "lake-evening": ["gallery/IMG_6455.MOV", 2.5],
  "lake-gold": ["gallery/20261203_173238.mp4", 1.1],
  "lake-pink": ["gallery/20261203_181329.mp4", 1.9],
  "lake-palms": ["gallery/IMG_6249.MOV", 1.4],
  "mango-grove": ["gallery/20261203_172938.mp4", 1.3],
  "orchard-wide": ["gallery/IMG_6209.MOV", 1.2],
  "coconut-grove": ["gallery/20261203_173041.mp4", 0.6],
  "rope-course": ["gallery/20261203_173317.mp4", 0.3],
  "stone-steps": ["gallery/20261203_173546.mp4", 0.4],
};

const meta = {};
for (const [id, [file, at, keep]] of Object.entries(photos)) {
  const target = `${out}/photos/${id}.jpg`;
  if (force || !existsSync(target)) {
    let input = `${src}/${file}`;
    if (/\.(mov|mp4)$/i.test(file)) {
      const frame = path.join(tmp, `${id}.png`);
      ffmpeg(["-ss", String(at), "-i", input, "-frames:v", "1", ...(isHdr(input) ? ["-vf", `${toSdr},format=rgb24`] : []), frame]);
      input = frame;
    } else if (/\.heic$/i.test(file)) {
      const frame = path.join(tmp, `${id}.png`);
      ffmpeg(["-i", input, "-frames:v", "1", frame]);
      input = frame;
    }
    let img = sharp(input).rotate();
    if (keep) {
      const size = await sharp(input).metadata();
      img = img.extract({ left: 0, top: 0, width: Math.round(size.width * keep), height: size.height });
    }
    const edge = keep ? 2880 : 2400;
    img = img.resize({ width: edge, height: edge, fit: "inside", withoutEnlargement: true });
    if (keep) img = img.sharpen({ sigma: 0.7 });
    await grade(img).jpeg({ quality: 82, mozjpeg: true }).toFile(target);
  }
  const { width, height } = await sharp(target).metadata();
  const blur = await sharp(target).resize(16).jpeg({ quality: 45 }).toBuffer();
  meta[id] = { src: `/media/photos/${id}.jpg`, width, height, blur: `data:image/jpeg;base64,${blur.toString("base64")}`, source: file };
  console.log("photo", id);
}

// Written now as well as at the end, so the site compiles while the slower video work runs.
writeFileSync("data/media.generated.json", JSON.stringify(meta, null, 1));

/** Background loops. Each entry is a list of [source, start, length] joined with soft cross-fades. */
const videos = {
  hero: [["gallery/IMG_6455.MOV", 0.4, 4], ["gallery/IMG_6373.MOV", 0, 2.4], ["gallery/20261203_181329.mp4", 0, 3.6], ["Glass House/20261203_172745.mp4", 0, 2.2], ["gallery/IMG_6454.MOV", 0.5, 4]],
  lake: [["gallery/IMG_6454.MOV", 0, 5.4]],
  glasshouse: [["gallery/IMG_6371.MOV", 0, 2.7], ["Glass House/20261203_172807.mp4", 0, 1.6]],
  grounds: [["gallery/IMG_6334.MOV", 0, 3.5], ["gallery/20261203_173317.mp4", 0, 3.2], ["gallery/IMG_6196.MOV", 0, 2.7]],
};
const FADE = 0.5;

for (const [id, clips] of Object.entries(videos)) {
  for (const [label, w, h, crf] of [["1080", 1920, 1080, 25], ["720", 1280, 720, 27]]) {
    const mp4 = `${out}/videos/${id}-${label}.mp4`;
    if (force || !existsSync(mp4)) {
      const inputs = [], filters = [];
      clips.forEach(([file, start, length], i) => {
        inputs.push("-ss", String(start), "-t", String(length), "-i", `${src}/${file}`);
        filters.push(`[${i}:v]${chain(`${src}/${file}`, w, h)}[v${i}]`);
      });
      let last = "v0", elapsed = clips[0][2];
      for (let i = 1; i < clips.length; i++) {
        filters.push(`[${last}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${(elapsed - FADE - 0.05).toFixed(2)}[x${i}]`);
        last = `x${i}`;
        elapsed += clips[i][2] - FADE - 0.05;
      }
      ffmpeg([...inputs, "-filter_complex", filters.join(";"), "-map", `[${last}]`, "-an", "-c:v", "libx264", "-preset", "medium", "-crf", String(crf), "-movflags", "+faststart", mp4]);
      console.log("video", mp4);
    }
    const webm = `${out}/videos/${id}-${label}.webm`;
    if (force || !existsSync(webm)) {
      ffmpeg(["-i", mp4, "-an", "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", label === "1080" ? "36" : "38", "-row-mt", "1", "-cpu-used", "3", webm]);
      console.log("video", webm);
    }
  }
  const poster = `${out}/posters/${id}.jpg`;
  if (force || !existsSync(poster)) ffmpeg(["-i", `${out}/videos/${id}-1080.mp4`, "-frames:v", "1", "-q:v", "4", poster]);
  await sharp(poster).resize({ width: 960 }).jpeg({ quality: 62, mozjpeg: true }).toFile(poster.replace(".jpg", "-small.jpg"));
  const blur = await sharp(poster).resize(16).jpeg({ quality: 45 }).toBuffer();
  meta[`poster-${id}`] = { src: `/media/posters/${id}.jpg`, width: 1920, height: 1080, blur: `data:image/jpeg;base64,${blur.toString("base64")}`, source: clips.map((c) => c[0]).join(", ") };
}

// Scroll-scrubbed footage needs frequent keyframes so that seeking stays smooth.
const scrub = `${out}/videos/glasshouse-scrub.mp4`;
if (force || !existsSync(scrub)) ffmpeg(["-i", `${out}/videos/glasshouse-720.mp4`, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "28", "-g", "5", "-movflags", "+faststart", scrub]);

// Optional ambience, taken from the sound of the resort's own evening clips by the water.
mkdirSync(`${out}/audio`, { recursive: true });
const ambient = `${out}/audio/lake-evening.m4a`;
if (force || !existsSync(ambient)) ffmpeg([...["gallery/IMG_6455.MOV", "gallery/IMG_6454.MOV", "gallery/20261203_181329.mp4"].flatMap((f) => ["-i", `${src}/${f}`]), "-filter_complex", "[0:a:0][1:a:0]acrossfade=d=1[a];[a][2:a:0]acrossfade=d=1,highpass=f=90,loudnorm=I=-30:TP=-6,afade=t=in:d=0.6,areverse,afade=t=in:d=0.6,areverse", "-vn", "-ac", "2", "-ar", "44100", "-c:a", "aac", "-b:a", "96k", ambient]);

writeFileSync("data/media.generated.json", JSON.stringify(meta, null, 1));
rmSync(tmp, { recursive: true, force: true });
JSON.parse(readFileSync("data/media.generated.json", "utf8"));
console.log("done", Object.keys(meta).length);
