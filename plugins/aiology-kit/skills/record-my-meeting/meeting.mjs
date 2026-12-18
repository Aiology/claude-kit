#!/usr/bin/env node
// Claude Kit meeting helper: records the laptop mic in 30-second parts and writes a live transcript.
// Two ways to turn speech into words:
//   Mistral (default when there is a key): best for mixed English and Chinese, about US$0.24 an hour.
//     Key from /install-voice-tools (MISTRAL_API_KEY, or the file .mistral-key in your home folder).
//   Free, on this laptop (Whisper, no key, works offline after one download): used when there is no key,
//     or with --free. One language per meeting (--lang english|chinese|malay), weaker on accents and noise.
// Needs Node 18+ and FFmpeg. This script never prints the key.
//
//   node meeting.mjs check [--free]                    FFmpeg, a way to transcribe, and a mic all there?
//   node meeting.mjs install-free [--model base]       install the free one (about 600 MB, once)
//   node meeting.mjs mics                              list the mics
//   node meeting.mjs test ["<mic>"]                    record 8 seconds and show what it heard
//   node meeting.mjs start "<notes.md>" ["<mic>"]      record until stop (or 4 hours), writing into notes.md
//   node meeting.mjs stop "<notes.md>"                 ask a running recording to finish
//
// Options for test and start: --free  --lang english|chinese|malay  --model small|base (base = faster, rougher)
// --input <audio file> stands in for the mic (plays the file in real time); used to test this script.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const KEYFILE = path.join(os.homedir(), ".mistral-key");
const URL = "https://api.mistral.ai/v1/audio/transcriptions";
const MODEL = "voxtral-small-transcribe-3-0";
const FREE = path.join(os.homedir(), ".aio", "free-voice");   // shared with /free-voice
const FREE_PKG = "@huggingface/transformers@3.8.1";
const FREE_MODELS = { small: "onnx-community/whisper-small", base: "onnx-community/whisper-base" };
const LANGS = { english: "english", en: "english", chinese: "chinese", zh: "chinese", mandarin: "chinese", malay: "malay", ms: "malay", bm: "malay" };
const PART = 30;            // seconds per part
const STALL = 20;           // no new sound data for this long = the mic froze; restart it
const MAX_HOURS = 4;
const QUIET_DB = -60;       // parts quieter than this are skipped (speech models invent words on silence)
// Cut rumble, then even out and lift quiet voices (a mic in the middle of a table).
const BOOST = "highpass=f=80,dynaudnorm=f=250:g=15:p=0.95:m=100";
// Phrases speech models invent on faint or noisy audio.
const NOISE = [
  /(okay\.?\s*)?thank you( very much| so much)?( for watching)?[.!]?/gi,
  /thanks for watching[.!]?/gi,
  /please (like and )?subscribe[^.。]*[.。]?/gi,
  /(谢谢(大家|观看|收看|你们)?[。！!，,]?\s*)+$/g,
  /感谢(大家)?(观看|收看)[。！!]?/g,
  /字幕[^。]{0,20}提供[。]?/g,
];

const out = (s) => process.stdout.write(s + "\n");
const die = (s) => { out(s); process.exit(1); };

function keyOrEmpty() {
  const file = [KEYFILE, KEYFILE + ".txt"].find((f) => fs.existsSync(f));
  return (process.env.MISTRAL_API_KEY || (file ? fs.readFileSync(file, "utf8") : "")).trim();
}

const freeInstalled = () => fs.existsSync(path.join(FREE, "node_modules", "@huggingface", "transformers", "package.json"));

// Which way to transcribe: Mistral if there is a key (unless --free), else the free one if installed.
function engine() {
  const k = opt.free ? "" : keyOrEmpty();
  if (k) return { name: "mistral", key: k, label: "Mistral" };
  if (freeInstalled()) return { name: "free", label: `free, on this laptop, ${opt.lang}` };
  die(opt.free ? "FREE_NOT_INSTALLED" : "NO_ENGINE: no Mistral key and the free one isn't installed.");
}

let asr = null;   // the free model, loaded once
async function freeModel() {
  if (asr) return asr;
  const req = createRequire(path.join(FREE, "package.json"));
  const M = await import(pathToFileURL(req.resolve("@huggingface/transformers")).href);
  const pipeline = M.pipeline ?? M.default.pipeline;
  asr = await pipeline("automatic-speech-recognition", FREE_MODELS[opt.model], { dtype: "q8", device: "cpu" });
  return asr;
}

function hasFfmpeg() {
  return spawnSync("ffmpeg", ["-version"], { stdio: "ignore", shell: false }).status === 0;
}

function mics() {
  if (process.platform === "win32") {
    const r = spawnSync("ffmpeg", ["-hide_banner", "-list_devices", "true", "-f", "dshow", "-i", "dummy"], { encoding: "utf8" });
    return [...(r.stderr || "").matchAll(/"([^"]+)"\s*\(audio\)/g)].map((m) => m[1]);
  }
  if (process.platform === "darwin") {
    const r = spawnSync("ffmpeg", ["-hide_banner", "-f", "avfoundation", "-list_devices", "true", "-i", ""], { encoding: "utf8" });
    const text = (r.stderr || "").split(/audio devices:/i)[1] || "";
    return [...text.matchAll(/\]\s*\[(\d+)\]\s*(.+)/g)].map((m) => m[2].trim());
  }
  return ["default"];
}

function inputArgs(mic, file) {
  if (file) return ["-re", "-i", file];
  if (process.platform === "win32") return ["-f", "dshow", "-audio_buffer_size", "50", "-i", `audio=${mic}`];
  if (process.platform === "darwin") {
    const i = Math.max(0, mics().indexOf(mic));
    return ["-f", "avfoundation", "-i", `:${i}`];
  }
  return ["-f", "pulse", "-i", "default"];
}

function pickMic(asked) {
  const list = mics();
  if (asked) {
    const hit = list.find((m) => m.toLowerCase() === asked.toLowerCase()) || list.find((m) => m.toLowerCase().includes(asked.toLowerCase()));
    if (!hit) die(`NO_SUCH_MIC: "${asked}". The mics are: ${list.join(" | ") || "none"}`);
    return hit;
  }
  if (!list.length) die("NO_MIC: the laptop shows no microphone. Plug one in, or open the laptop lid, then try again.");
  // Prefer a plugged-in mic or headset over the laptop's own.
  return list.find((m) => /usb|boya|rode|jabra|headset|external/i.test(m)) || list[0];
}

// The samples of a 16-bit mono WAV as numbers from -1 to 1 (finds the data chunk, whatever the header holds).
function samples(file) {
  const b = fs.readFileSync(file);
  let i = 12, start = 44, end = b.length;
  while (i + 8 <= b.length) {
    const id = b.toString("ascii", i, i + 4), size = b.readUInt32LE(i + 4);
    if (id === "data") { start = i + 8; end = Math.min(b.length, start + (size || b.length)); break; }
    i += 8 + size + (size % 2);
  }
  const n = Math.max(0, Math.floor((end - start) / 2));
  const a = new Float32Array(n);
  for (let j = 0; j < n; j++) a[j] = b.readInt16LE(start + j * 2) / 32768;
  return a;
}

// Loudness of a part, in dB (0 = loudest).
function level(file) {
  const a = samples(file);
  if (a.length < 500) return -Infinity;
  let sum = 0;
  for (const v of a) sum += v * v;
  return 10 * Math.log10(sum / a.length || 1e-12);
}

function clean(text) {
  for (const re of NOISE) text = text.replace(re, "");
  text = text.replace(/(.{1,8}?)\1{7,}/g, "$1…").replace(/(.{9,30}?)\1{3,}/g, "$1…");
  text = text.trim().replace(/^[\s，,。.]+|[\s，,]+$/g, "");
  if (text.length < 3) return "";
  if (text.length > 900) return "_[a garbled part was left out]_";
  return text;
}

async function transcribe(file, eng) {
  const boosted = file.replace(/\.wav$/, ".boost.wav");
  spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", file, "-af", BOOST, "-ac", "1", "-ar", "16000", boosted]);
  const src = fs.existsSync(boosted) ? boosted : file;
  if (eng.name === "free") {
    try {
      const model = await freeModel();
      const r = await model(samples(src), { task: "transcribe", language: opt.lang, chunk_length_s: 30 });
      return clean(r.text || "");
    } finally { fs.rmSync(boosted, { force: true }); }
  }
  const k = eng.key;
  let err = "";
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const fd = new FormData();
      fd.append("file", new Blob([fs.readFileSync(src)], { type: "audio/wav" }), path.basename(src));
      fd.append("model", MODEL);
      const r = await fetch(URL, { method: "POST", headers: { Authorization: `Bearer ${k}` }, body: fd });
      const body = await r.text();
      if (r.ok) { fs.rmSync(boosted, { force: true }); return clean(JSON.parse(body).text || ""); }
      if (r.status === 401) throw new Error("BAD_KEY");
      if (r.status === 402 || /credit|billing|payment/i.test(body)) throw new Error("NEEDS_BILLING");
      err = `HTTP ${r.status}`;
    } catch (e) {
      if (e.message === "BAD_KEY" || e.message === "NEEDS_BILLING") throw e;
      err = e.cause?.code || e.message;
    }
    await new Promise((res) => setTimeout(res, 3000 * (attempt + 1)));
  }
  throw new Error(err);
}

const hhmm = (d) => d.toTimeString().slice(0, 5);
const hhmmss = (d) => d.toTimeString().slice(0, 8);
const argv = process.argv.slice(2);
const take = (name) => (argv.includes(name) ? argv.splice(argv.indexOf(name), 2)[1] || "" : "");
const flag = (name) => (argv.includes(name) ? (argv.splice(argv.indexOf(name), 1), true) : false);
const fileOpt = take("--input");
const opt = { free: flag("--free"), lang: take("--lang") || "english", model: take("--model") || "small" };
opt.lang = LANGS[opt.lang.toLowerCase()] || die(`UNKNOWN_LANGUAGE: ${opt.lang}. Use english, chinese or malay.`);
if (!FREE_MODELS[opt.model]) die(`UNKNOWN_MODEL: ${opt.model}. Use small or base.`);
const [cmd, ...args] = argv;

if (cmd === "check") {
  if (!hasFfmpeg()) die("NO_FFMPEG");
  const eng = engine();
  if (eng.name === "mistral") {
    const r = await fetch("https://api.mistral.ai/v1/models", { headers: { Authorization: `Bearer ${eng.key}` } }).catch(() => null);
    if (!r) die("NO_INTERNET");
    if (r.status === 401) die("BAD_KEY");
  }
  const list = mics();
  if (!list.length) die("NO_MIC");
  out(`OK engine: ${eng.name} | mics: ${list.join(" | ")}`);
} else if (cmd === "install-free") {
  const [maj] = process.versions.node.split(".").map(Number);
  if (maj < 18) die("OLD_NODE");
  fs.mkdirSync(FREE, { recursive: true });
  const pkg = path.join(FREE, "package.json");
  if (!fs.existsSync(pkg)) fs.writeFileSync(pkg, JSON.stringify({ name: "aio-free-voice", private: true }, null, 2));
  if (!freeInstalled()) {
    out("Installing the free speech-to-text (a few minutes)...");
    const r = spawnSync(`npm install ${FREE_PKG} --no-audit --no-fund --loglevel=error`, { cwd: FREE, stdio: "inherit", shell: true });
    if (r.status !== 0 || !freeInstalled()) die("INSTALL_FAILED");
  }
  out(`Downloading the ${opt.model} speech model (once)...`);
  try { await freeModel(); } catch (e) { die(`DOWNLOAD_FAILED: ${e.message}`); }
  out("OK free speech-to-text ready");
} else if (cmd === "mics") {
  if (!hasFfmpeg()) die("NO_FFMPEG");
  const list = mics();
  out(list.length ? list.join("\n") : "NO_MIC");
} else if (cmd === "test") {
  if (!hasFfmpeg()) die("NO_FFMPEG");
  const eng = engine();
  const mic = fileOpt ? "file" : pickMic(args[0]);
  const tmp = path.join(os.tmpdir(), `aio-mic-test-${process.pid}.wav`);
  out(`Listening on: ${mic} (8 seconds, talk now)`);
  spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...inputArgs(mic, fileOpt), "-t", "8", "-ac", "1", "-ar", "16000", tmp]);
  const db = level(tmp);
  if (!(db > -90)) die("MIC_SILENT: the mic sent no sound. Check the laptop lets apps use the microphone.");
  out(`Level: ${db.toFixed(0)} dB${db < -50 ? " (quiet: move closer or use a plug-in mic)" : ""}`);
  try {
    out(`HEARD (${eng.label}): ${(await transcribe(tmp, eng)) || "(no words)"}`);
    if (eng.name === "free") {
      // Time one full 30-second part (the 8 seconds, repeated) to see if this laptop keeps up.
      const clip = samples(tmp), part = new Float32Array(16000 * PART);
      for (let i = 0; i < part.length && clip.length; i++) part[i] = clip[i % clip.length];
      const t0 = Date.now();
      await (await freeModel())(part, { task: "transcribe", language: opt.lang, chunk_length_s: 30 });
      const per30 = (Date.now() - t0) / 1000;
      out(`SPEED: 30 seconds of talk takes about ${Math.max(1, Math.round(per30))} second${Math.round(per30) > 1 ? "s" : ""} to write on this laptop` +
        (per30 > 25 ? (opt.model === "small" ? ". Too slow to keep up: use --model base." : ". Too slow to keep up: it will finish writing after the meeting.") : "."));
    }
  }
  catch (e) { die(e.message === "BAD_KEY" || e.message === "NEEDS_BILLING" ? e.message : `ERROR ${e.message}`); }
  finally { fs.rmSync(tmp, { force: true }); }
} else if (cmd === "stop") {
  if (!args[0]) die("USAGE: stop <notes.md>");
  fs.writeFileSync(path.resolve(args[0]) + ".stop", "");
  out("STOPPING (the last part is written within a minute)");
} else if (cmd === "start") {
  if (!args[0]) die("USAGE: start <notes.md> [mic]");
  if (!hasFfmpeg()) die("NO_FFMPEG");
  const eng = engine();
  if (eng.name === "free") await freeModel();
  const notes = path.resolve(args[0]);
  const stopFile = notes + ".stop";
  fs.rmSync(stopFile, { force: true });
  const mic = fileOpt ? `file ${path.basename(fileOpt)}` : pickMic(args[1]);
  const begun = new Date();
  const audio = path.join(path.dirname(notes), ".meeting-audio", begun.toISOString().slice(0, 19).replace(/[:T]/g, "-"));
  fs.mkdirSync(audio, { recursive: true });
  if (!fs.existsSync(notes)) {
    fs.writeFileSync(notes, `# Meeting, ${begun.toDateString()}, ${hhmm(begun)}\n\n` +
      `Live transcript from the laptop mic. Rough text: check names, numbers and prices before you use them.\n\n## Transcript\n\n`);
  }
  const queue = [];
  let writing = false, failed = 0;
  const append = (s) => fs.appendFileSync(notes, s);
  async function drain() {
    if (writing) return;
    writing = true;
    while (queue.length) {
      const { file, at } = queue.shift();
      try {
        if (level(file) < QUIET_DB) { fs.rmSync(file, { force: true }); continue; }
        const text = await transcribe(file, eng);
        if (text) append(`**${hhmmss(at)}** ${text}\n\n`);
        fs.rmSync(file, { force: true });
        failed = 0;
      } catch (e) {
        append(`_[${hhmmss(at)}: this part wasn't written (${e.message}); its audio is kept in ${path.relative(path.dirname(notes), audio)}]_\n\n`);
        if (e.message === "BAD_KEY" || e.message === "NEEDS_BILLING") out(e.message);
        if (++failed >= 3) out("WARNING: 3 parts in a row failed. Check the internet.");
      }
    }
    writing = false;
  }

  let run = 0, stopping = false;
  out(`RECORDING from ${mic} into ${notes} (${eng.label})`);
  append(`_Recording started ${hhmm(begun)} (${mic}; speech to text: ${eng.label})_\n\n`);
  const deadline = Date.now() + MAX_HOURS * 3600e3;

  while (!stopping) {
    run++;
    const dir = path.join(audio, `run${run}`);
    fs.mkdirSync(dir);
    const runStart = new Date();
    const ff = spawn("ffmpeg", ["-hide_banner", "-loglevel", "error", ...inputArgs(mic, fileOpt), "-ac", "1", "-ar", "16000",
      "-f", "segment", "-segment_time", String(PART), "-reset_timestamps", "1", path.join(dir, "%05d.wav")],
      { stdio: ["pipe", "ignore", "pipe"] });
    let ffErr = "";
    ff.stderr.on("data", (d) => { ffErr = (ffErr + d).slice(-400); });
    let exited = false;
    ff.on("exit", () => { exited = true; });
    let lastSize = -1, lastGrow = Date.now();
    const handed = new Set();
    const parts = () => fs.readdirSync(dir).filter((f) => /^\d{5}\.wav$/.test(f)).sort();
    // Written parts are deleted, so remember parts by name, not by their place in the folder.
    const hand = (names) => {
      for (const f of names.filter((n) => !handed.has(n))) {
        handed.add(f);
        queue.push({ file: path.join(dir, f), at: new Date(runStart.getTime() + PART * 1000 * Number(f.slice(0, 5))) });
      }
      drain();
    };
    while (true) {
      await new Promise((res) => setTimeout(res, 2000));
      const list = parts();
      const size = list.length ? fs.statSync(path.join(dir, list.at(-1))).size + 1e9 * list.length : 0;
      if (size !== lastSize) { lastSize = size; lastGrow = Date.now(); }
      hand(list.slice(0, -1));                       // a part is finished once the next one exists
      if (fs.existsSync(stopFile) || Date.now() > deadline) {
        stopping = true;
        try { ff.stdin.write("q"); } catch {}
        for (let i = 0; i < 20 && !exited; i++) await new Promise((res) => setTimeout(res, 500));
        if (!exited) ff.kill();
        hand(parts());
        break;
      }
      if (exited || Date.now() - lastGrow > STALL * 1000) {
        if (!exited) ff.kill();
        hand(parts());
        if (fileOpt) { stopping = true; break; }      // the test file has ended
        append(`_(the mic stopped sending sound at ${hhmm(new Date())}; restarted it${ffErr ? ": " + ffErr.trim().split("\n").at(-1) : ""})_\n\n`);
        if (run >= 20) { append("_Recording stopped: the mic kept failing._\n"); stopping = true; break; }
        break;
      }
    }
  }
  if (queue.length > 1) out(`CATCHING UP: ${queue.length} parts still to write`);
  while (writing || queue.length) { await drain(); await new Promise((res) => setTimeout(res, 500)); }
  append(`_Recording stopped ${hhmm(new Date())}_\n`);
  fs.rmSync(stopFile, { force: true });
  // Remove the audio folders that are now empty; folders still holding a failed part stay.
  const rmEmpty = (d) => { try { if (!fs.readdirSync(d).length) fs.rmdirSync(d); } catch {} };
  for (const r of fs.readdirSync(audio)) rmEmpty(path.join(audio, r));
  rmEmpty(audio);
  rmEmpty(path.dirname(audio));
  out(`STOPPED. Transcript: ${notes}`);
} else {
  out("node meeting.mjs check | install-free | mics | test [mic] | start <notes.md> [mic] | stop <notes.md>  (--free --lang --model)");
}
