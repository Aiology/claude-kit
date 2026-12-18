---
name: record-my-meeting
description: Use when someone types /record-my-meeting or /aio:record-my-meeting, or wants Claude to record, transcribe or take notes of a meeting, call, class or talk through the laptop mic, live or as it happens ("帮我记录会议", "rakam mesyuarat"), with Mistral or free without a key, or says "stop recording". Also for meeting minutes and to-dos from a recording it made.
---

# Record my meeting

You record the laptop mic in 30-second parts and write a live transcript into their folder. When they say stop, you write the minutes and to-dos.

Two ways to turn the talk into words:

| | Mistral | Free, on the laptop |
|---|---|---|
| Needs | Their Mistral key (from /install-voice-tools) | Nothing. A one-time download of about 600 MB |
| Cost | About RM1 an hour of meeting | Free. Works offline |
| Languages | English, Chinese and Malay, mixed in one meeting | One language per meeting |
| Quality | Best, also with accents and noise | Rougher. Older laptops may fall behind and finish after the meeting |

With a key, use Mistral unless they ask for free. Without one, offer both. The helper `meeting.mjs` sits in this skill's folder; use its full path as `<helper>`.

## Rules

- **Everyone in the room must know.** Before you start, say: "Tell everyone in the meeting you're recording it, before you start." Don't start until they say they have, or that they will.
- Never print the Mistral key.
- Ask "OK?" before installing or downloading anything, and wait for yes.
- Plain words. Don't show the commands unless they ask.
- It hears what the laptop mic hears. For an online call (Zoom, Meet, Teams), play the call through the laptop speakers, not headphones, or the other side won't be in the transcript.
- The transcript is rough. Names, numbers and prices can be wrong. Say so once.
- Mistral costs about RM1 an hour of meeting on their Mistral account. The free way costs nothing.

**Windows: run the commands in PowerShell, and start every command with this line**, so a tool installed a minute ago is found without restarting the app:

```
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
```

## Step 1: Check

Run `node <helper> check`.

- Node.js missing: ask "I'll install Node.js, a free tool for running programs. OK?", then Windows `winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements`, Mac `brew install node` (no `brew`: open `https://nodejs.org/en/download` for them and wait). Check again.
- `NO_ENGINE`: there is no Mistral key and the free way isn't installed. Ask: "Two ways to write down the meeting. Mistral: about RM1 an hour, best when people mix English and Chinese, needs a Mistral account. Free: runs on your laptop, no account, one language per meeting, a bit rougher. Which one?"
  - Mistral: "Type /install-voice-tools first. It sets up your Mistral key." Stop there.
  - Free: ask "I'll download the free speech-to-text. It's about 600 MB, so it takes a few minutes on good Wi-Fi. OK?", then run `node <helper> install-free`. It goes into a `.aio` folder in their home folder. Check again with `--free`.
- `FREE_NOT_INSTALLED` (they asked for free but have a key): same download as above.
- `BAD_KEY` or `NEEDS_BILLING`: their Mistral key doesn't work. Offer: fix it with /install-voice-tools, or use the free way now (`--free`, download as above).
- `NO_FFMPEG`: ask "I'll install FFmpeg, a free tool for recording sound. OK?", then Windows `winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements`, Mac `brew install ffmpeg`. Check again.
- `NO_MIC`: "Your laptop shows no microphone. Open the laptop lid or plug in a mic, then tell me." Check again.
- `OK engine: mistral | mics: ...` or `OK engine: free | mics: ...`: go to step 2.

**Free way only:** ask "Which language will the meeting be in: English, Chinese or Malay?" Add `--free --lang <english|chinese|malay>` to every `test` and `start` command below (`--free` only matters if they also have a key). If people will mix languages a lot, say the free way writes one language well and the rest roughly; Mistral handles the mix.

## Step 2: Test the mic (first time only, or when they change mic)

Say "Talk for 8 seconds after I start, like you would in the meeting." Run `node <helper> test`, or `test "<mic name>"` if they want a mic from the list.

- `HEARD (...)` shows what it heard. Ask if it's right.
- `SPEED` (free way): how long this laptop takes to write 30 seconds of talk. If it says "use --model base", add `--model base` to `start` from now on (faster, a little rougher; it downloads about 80 MB the first time). If it still says too slow, tell them the notes will finish a few minutes after the meeting.
- `MIC_SILENT`: Windows: open `ms-settings:privacy-microphone` for them and say "Turn on 'Let desktop apps access your microphone'." Mac: "Allow the microphone when the Mac asks, or turn it on for Claude in System Settings, Privacy & Security, Microphone." Test again.
- "quiet" in the level line: "Put the laptop in the middle of the table, or use a plug-in mic."

## Step 3: Record

1. Ask what the meeting is about, for the file name.
2. Make the notes file path: `<work folder>/1 My Work/Meetings/<YYYY-MM-DD> <topic>.md` (make `Meetings` if it isn't there; with no `1 My Work` folder, use `<work folder>/Meetings`).
3. Start `node <helper> start "<notes file>"` (add the mic name if they chose one, and the free-way options) **as a background task**, so it keeps running while you talk with them. It writes a new line every 30 seconds.
4. Say: "Recording now. The notes fill in every 30 seconds in the Meetings folder. Keep this app open and the laptop awake and plugged in. Say 'stop recording' when you're done." It stops by itself after 4 hours.
5. During the meeting they can ask you things ("what did Ahmad say about the price?"). Read the notes file and answer. Don't stop the recording.

## Step 4: Stop and write the minutes

When they say stop: run `node <helper> stop "<notes file>"`, then wait for the background task to finish (about a minute, it writes the last part; on the free way a slow laptop can take longer, and it says `CATCHING UP`).

Then read the whole transcript and add this at the top of the notes file, under the title, in their language:

- **Summary**: 3 to 5 lines.
- **Decisions**: what was agreed.
- **To-dos**: who does what, by when. Write "who?" or "when?" where nobody said.
- **Check these**: names, numbers and prices the transcript may have heard wrong.

Keep the transcript below it. Never invent what wasn't said. Show them the summary and to-dos, then ask: "Want me to draft a follow-up message to the people in the meeting? I won't send anything."

If a line says a part wasn't written, its audio is kept in `.meeting-audio` next to the notes. Tell them which minutes are missing.
