#!/usr/bin/env node
// Claude Kit voice helper: Mistral Voxtral speech and voice copies. Needs Node 18 or newer, nothing else.
// The Mistral key comes from MISTRAL_API_KEY, or from the file .mistral-key in your home folder.
// This script never prints the key.
//
//   node voice.mjs check                         does the key work?
//   node voice.mjs voices                        list the voices you can use
//   node voice.mjs copy <recording> "<name>"     copy a voice from a 30-second recording, and remember it
//   node voice.mjs say <text or .txt> <out.mp3> [--voice <id>]   read text aloud (your saved voice by default)
//   node voice.mjs forget [<id>]                 delete a copied voice from Mistral
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const HOME = os.homedir();
const KEYFILE = path.join(HOME, ".mistral-key");
const VOICEFILE = path.join(HOME, ".mistral-voice");
const API = "https://api.mistral.ai/v1/audio";
const MODEL = "voxtral-mini-tts-3-0"; // not "-latest": that alias reads tags aloud

function die(msg) { console.error(msg); process.exit(1); }

function key() {
  // Notepad sometimes saves as .mistral-key.txt, so accept that too.
  const file = [KEYFILE, KEYFILE + ".txt"].find((f) => fs.existsSync(f));
  const k = (process.env.MISTRAL_API_KEY || (file ? fs.readFileSync(file, "utf8") : "")).trim();
  if (!k) die(`NO_KEY: no Mistral key yet. Paste it into ${KEYFILE} and save.`);
  return k;
}

async function call(method, url, body) {
  let r;
  try {
    r = await fetch(url, {
      method,
      headers: { Authorization: `Bearer ${key()}`, "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (e) { die(`NO_INTERNET: couldn't reach Mistral (${e.cause?.code || e.message}).`); }
  const text = await r.text();
  if (!r.ok) {
    if (r.status === 401) die("BAD_KEY: Mistral didn't accept the key. Copy it again from Mistral's site.");
    if (r.status === 402 || /credit|billing|payment|subscription|plan/i.test(text)) die(`NEEDS_BILLING: Mistral needs a plan or credit on this account (${r.status}).`);
    if (r.status === 429) die("TOO_FAST: Mistral says too many requests. Wait a minute and try again.");
    die(`ERROR ${r.status}: ${text.slice(0, 300)}`);
  }
  return text ? JSON.parse(text) : {};
}

const listOf = (d) => d.items || d.data || d.voices || (Array.isArray(d) ? d : []);
const idOf = (v) => v.id || v.voice_id || v.slug;
const saved = () => (fs.existsSync(VOICEFILE) ? fs.readFileSync(VOICEFILE, "utf8").trim() : "");

async function voices(limit = 100) {
  return listOf(await call("GET", `${API}/voices?limit=${limit}`));
}

const [cmd, ...args] = process.argv.slice(2);

if (cmd === "check") {
  await voices(1);
  console.log("OK: the Mistral key works.");
  if (saved()) console.log(`Saved voice: ${saved()}`);
} else if (cmd === "voices") {
  const mine = saved();
  for (const v of await voices()) {
    console.log(`${idOf(v)}\t${v.name || ""}\t${v.kind || v.type || ""}${idOf(v) === mine ? "\t(your saved voice)" : ""}`);
  }
} else if (cmd === "copy") {
  const [file, name] = args;
  if (!file || !name) die('Use: node voice.mjs copy <recording> "<name>"');
  if (!fs.existsSync(file)) die(`NO_FILE: ${file} isn't there.`);
  const bytes = fs.readFileSync(file);
  if (bytes.length > 20 * 1024 * 1024) die("TOO_BIG: use a recording under 20 MB (30 seconds is enough).");
  const d = await call("POST", `${API}/voices`, {
    name,
    sample_audio: bytes.toString("base64"),
    sample_filename: path.basename(file),
    retention_notice: 365,
  });
  const id = idOf(d);
  if (!id) die(`ERROR: Mistral answered without a voice id: ${JSON.stringify(d).slice(0, 200)}`);
  fs.writeFileSync(VOICEFILE, id);
  console.log(`SAVED: voice "${name}" is ${id}. It's now the default for "say".`);
} else if (cmd === "say") {
  const [textArg, out] = args;
  if (!textArg || !out) die("Use: node voice.mjs say <text or file.txt> <out.mp3> [--voice <id>]");
  const text = (fs.existsSync(textArg) ? fs.readFileSync(textArg, "utf8") : textArg).trim();
  if (!text) die("NO_TEXT: there's nothing to read.");
  const flag = args.indexOf("--voice");
  let voice = flag >= 0 ? args[flag + 1] : saved();
  if (!voice) {
    const all = await voices();
    const first = all.find((v) => /pvc|preset/i.test(v.kind || v.type || "")) || all.find((v) => idOf(v));
    if (!first) die("NO_VOICE: no voices found. Copy one first.");
    voice = idOf(first);
    console.log(`Using the voice "${first.name || voice}".`);
  }
  const fmt = path.extname(out).slice(1).toLowerCase() || "mp3";
  const d = await call("POST", `${API}/speech`, { model: MODEL, input: text, voice_id: voice, response_format: fmt });
  if (!d.audio_data) die(`ERROR: no audio came back: ${JSON.stringify(d).slice(0, 200)}`);
  fs.writeFileSync(out, Buffer.from(d.audio_data, "base64"));
  console.log(`WROTE: ${out} (${Math.round(fs.statSync(out).size / 1024)} KB)`);
} else if (cmd === "forget") {
  const id = args[0] || saved();
  if (!id) die("NO_VOICE: tell me which voice to delete.");
  await call("DELETE", `${API}/voices/${id}`);
  if (id === saved()) fs.rmSync(VOICEFILE);
  console.log(`DELETED: ${id} is gone from Mistral.`);
} else {
  die("Commands: check, voices, copy, say, forget. Open this file to read how to use them.");
}
