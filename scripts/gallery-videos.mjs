// Web copies of the resort's own clips for the gallery: a small silent preview, a full copy with sound and a poster.
// Run: node scripts/gallery-videos.mjs   (part of `npm run media`; skips files that already exist)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const src = "media-originals", out = "public/media/clips";
const force = process.argv.includes("--force");
mkdirSync(out, { recursive: true });
const ffmpeg = (a) => execFileSync("ffmpeg", ["-y", "-v", "error", ...a], { stdio: ["ignore", "ignore", "inherit"] });
const probe = (file, entries) => execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", entries, "-of", "csv=p=0", file]).toString().trim();
const toSdr = "zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv";

/** [id, file, category, caption] */
const clips = [
  ["v-glass-garden", "20261203_172745.mp4", "glassHouse", "The A-frame from the garden"],
  ["v-glass-front", "Glass House/20261203_172807.mp4", "glassHouse", "The glass gable"],
  ["v-glass-path", "IMG_6373.MOV", "glassHouse", "Walking up to the A-frame"],
  ["v-glass-palms", "IMG_6371.MOV", "glassHouse", "The A-frame between palms"],
  ["v-cottage-yard", "IMG_6178.MOV", "cottages", "A cottage and its yard"],
  ["v-cottage-leaves", "IMG_6239.MOV", "cottages", "The cottage through the leaves"],
  ["v-rope", "20261203_173317.mp4", "activities", "The rope bridge"],
  ["v-lake-gold", "20261203_173238.mp4", "views", "Gold on the water"],
  ["v-lake-pink", "20261203_181329.mp4", "views", "Pink sky over the ridge"],
  ["v-lake-dusk", "IMG_6455.MOV", "views", "The lake at dusk"],
  ["v-lake-still", "IMG_6454.MOV", "views", "Still water, long hill"],
  ["v-lake-palms", "IMG_6249.MOV", "views", "Palms against the lake"],
  ["v-lake-shore", "IMG_6259.MOV", "views", "The shore"],
  ["v-palm-dusk", "20261203_181146.mp4", "views", "Palm silhouettes"],
  ["v-orchard", "20261203_172934.mp4", "views", "Mango orchard"],
  ["v-orchard-rows", "20261203_172938.mp4", "views", "Down the rows"],
  ["v-orchard-shade", "IMG_6216.MOV", "views", "Shade under the mangoes"],
  ["v-orchard-sky", "IMG_6209.MOV", "views", "Under the canopy"],
  ["v-orchard-eve", "IMG_6217.MOV", "views", "Evening in the orchard"],
  ["v-orchard-low", "IMG_6196.MOV", "views", "Low branches"],
  ["v-palms-water", "20261203_173032.mp4", "views", "Palms and water"],
  ["v-palm-slope", "20261203_173041.mp4", "views", "Coconut slope"],
  ["v-steps", "20261203_173546.mp4", "views", "Stone steps"],
  ["v-grounds", "IMG_6329.MOV", "views", "Across the grounds"],
  ["v-grove", "IMG_6334.MOV", "views", "The coconut grove"],
];

const list = [];
for (const [id, file, category, caption] of clips) {
  const input = `${src}/${file.includes("/") ? file : `gallery/${file}`}`;
  const vf = (long, fps) => [`scale='if(gt(iw,ih),${long},-2)':'if(gt(iw,ih),-2,${long})'`, ...(probe(input, "stream=color_transfer").includes("arib-std-b67") ? [toSdr] : []), "eq=saturation=0.95:contrast=1.02", `fps=${fps}`, "format=yuv420p"].join(",");
  const full = `${out}/${id}.mp4`, preview = `${out}/${id}-preview.mp4`, poster = `${out}/${id}.jpg`;
  if (force || !existsSync(full)) ffmpeg(["-i", input, "-map", "0:v:0", "-map", "0:a:0?", "-vf", vf(1280, 30), "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-c:a", "aac", "-b:a", "96k", "-ac", "2", "-movflags", "+faststart", full]);
  if (force || !existsSync(preview)) ffmpeg(["-i", full, "-an", "-vf", "scale='if(gt(iw,ih),560,-2)':'if(gt(iw,ih),-2,560)',fps=24", "-c:v", "libx264", "-preset", "veryfast", "-crf", "31", "-movflags", "+faststart", preview]);
  if (force || !existsSync(poster)) ffmpeg(["-ss", "0.4", "-i", full, "-frames:v", "1", "-q:v", "4", "-pix_fmt", "yuvj420p", poster]);
  const { width, height } = await sharp(poster).metadata();
  const tiny = await sharp(poster).resize(16).jpeg({ quality: 45 }).toBuffer();
  list.push({ id, category, caption, width, height, poster: `/media/clips/${id}.jpg`, preview: `/media/clips/${id}-preview.mp4`, src: `/media/clips/${id}.mp4`, blur: `data:image/jpeg;base64,${tiny.toString("base64")}`, source: file });
  console.log(id);
}
writeFileSync("data/clips.generated.json", JSON.stringify(list, null, 1));
console.log("clips", list.length);
