// Free voice helper for the Aiology kit: Kokoro TTS, runs on the laptop, no key.
// node kokoro.mjs check | install | voices | say <text or .txt file> <out.wav> [voice] [speed]
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const TOOL = join(homedir(), ".aio", "free-voice");
const VERSION = "1.2.1";
const MODEL = "onnx-community/Kokoro-82M-v1.0-ONNX";

const VOICES = {
  af_heart: "US woman, warm (default)",
  af_bella: "US woman, bright",
  af_nicole: "US woman, soft and close",
  am_michael: "US man, calm",
  am_fenrir: "US man, deeper",
  bf_emma: "UK woman, clear",
  bm_george: "UK man, steady",
  bm_fable: "UK man, storyteller",
};

const say = (s) => process.stdout.write(s + "\n");
const fail = (s) => { say(s); process.exit(1); };

function installed() {
  return existsSync(join(TOOL, "node_modules", "kokoro-js", "package.json"));
}

async function load() {
  if (!installed()) fail("NOT_INSTALLED");
  const req = createRequire(join(TOOL, "package.json"));
  const entry = req.resolve("kokoro-js");
  const mjs = join(dirname(entry), "kokoro.js");
  const lib = await import(pathToFileURL(existsSync(mjs) ? mjs : entry).href);
  const tts = await lib.KokoroTTS.from_pretrained(MODEL, { dtype: "q8", device: "cpu" });
  return { tts, Splitter: lib.TextSplitterStream };
}

function wav(samples, rate) {
  const data = Buffer.alloc(samples.length * 2);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    data.writeInt16LE(Math.round(v * 32767), i * 2);
  }
  const h = Buffer.alloc(44);
  h.write("RIFF", 0); h.writeUInt32LE(36 + data.length, 4); h.write("WAVE", 8);
  h.write("fmt ", 12); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22);
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34);
  h.write("data", 36); h.writeUInt32LE(data.length, 40);
  return Buffer.concat([h, data]);
}

const [cmd, ...args] = process.argv.slice(2);

if (cmd === "check") {
  const [major] = process.versions.node.split(".").map(Number);
  if (major < 18) fail("OLD_NODE");
  say(installed() ? "OK" : "NOT_INSTALLED");
} else if (cmd === "install") {
  mkdirSync(TOOL, { recursive: true });
  const pkg = join(TOOL, "package.json");
  if (!existsSync(pkg)) writeFileSync(pkg, JSON.stringify({ name: "aio-free-voice", private: true }, null, 2));
  const r = spawnSync(`npm install kokoro-js@${VERSION} --no-audit --no-fund --loglevel=error`,
    { cwd: TOOL, stdio: "inherit", shell: true });
  if (r.status !== 0 || !installed()) fail("INSTALL_FAILED");
  say("INSTALLED");
} else if (cmd === "voices") {
  for (const [id, d] of Object.entries(VOICES)) say(`${id}  ${d}`);
} else if (cmd === "say") {
  const [input, out, voice = "af_heart", speed = "1"] = args;
  if (!input || !out) fail("USAGE: say <text or .txt file> <out.wav> [voice] [speed]");
  let text = input;
  try { if (statSync(input).isFile()) text = readFileSync(input, "utf8"); } catch {}
  text = text.trim();
  if (!text) fail("EMPTY_TEXT");
  if (!VOICES[voice]) fail(`UNKNOWN_VOICE ${voice}`);
  const { tts, Splitter } = await load();
  // Pass a closed splitter: given a plain string, kokoro-js 1.2.1 never ends its stream.
  const split = new Splitter();
  split.push(text);
  split.close();
  const parts = [];
  let rate = 24000;
  for await (const { audio } of tts.stream(split, { voice, speed: Number(speed) || 1 })) {
    parts.push(audio.audio);
    rate = audio.sampling_rate;
    parts.push(new Float32Array(Math.round(rate * 0.15)));
  }
  const total = parts.reduce((n, p) => n + p.length, 0);
  const all = new Float32Array(total);
  let o = 0;
  for (const p of parts) { all.set(p, o); o += p.length; }
  mkdirSync(dirname(resolve(out)), { recursive: true });
  writeFileSync(out, wav(all, rate));
  say(`SAVED ${resolve(out)} ${(total / rate).toFixed(1)}s`);
} else {
  say("node kokoro.mjs check | install | voices | say <text or .txt file> <out.wav> [voice] [speed]");
}
