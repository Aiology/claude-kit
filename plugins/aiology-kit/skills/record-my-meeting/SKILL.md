---
name: record-my-meeting
description: Use when someone types /record-my-meeting or /aio:record-my-meeting, or wants Claude to record, transcribe or take notes of a meeting, call, class or talk through the laptop mic, live or as it happens ("帮我记录会议", "rakam mesyuarat"), or says "stop recording". Also for meeting minutes and to-dos from a recording it made.
---

# Record my meeting

You record the laptop mic in 30-second parts and write a live transcript into their folder with Mistral. When they say stop, you write the minutes and to-dos. The helper `meeting.mjs` sits in this skill's folder; use its full path as `<helper>`.

## Rules

- **Everyone in the room must know.** Before you start, say: "Tell everyone in the meeting you're recording it, before you start." Don't start until they say they have, or that they will.
- Never print the Mistral key.
- Plain words. Don't show the commands unless they ask.
- It hears what the laptop mic hears. For an online call (Zoom, Meet, Teams), play the call through the laptop speakers, not headphones, or the other side won't be in the transcript.
- The transcript is rough. Names, numbers and prices can be wrong. Say so once.
- It costs about RM1 an hour of meeting on their Mistral account.

**Windows: run the commands in PowerShell, and start every command with this line**, so a tool installed a minute ago is found without restarting the app:

```
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
```

## Step 1: Check

Run `node <helper> check`.

- Node.js missing: "Type /install-voice-tools first. It sets up Node.js and your Mistral key." Stop there.
- `NO_KEY`, `BAD_KEY` or `NEEDS_BILLING`: same answer, /install-voice-tools. Stop there.
- `NO_FFMPEG`: ask "I'll install FFmpeg, a free tool for recording sound. OK?", then Windows `winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements`, Mac `brew install ffmpeg`. Check again.
- `NO_MIC`: "Your laptop shows no microphone. Open the laptop lid or plug in a mic, then tell me." Check again.
- `OK mics: ...`: go to step 2.

## Step 2: Test the mic (first time only, or when they change mic)

Say "Talk for 8 seconds after I start, like you would in the meeting." Run `node <helper> test`, or `test "<mic name>"` if they want a mic from the list.

- `HEARD:` shows what it heard. Ask if it's right.
- `MIC_SILENT`: Windows: open `ms-settings:privacy-microphone` for them and say "Turn on 'Let desktop apps access your microphone'." Mac: "Allow the microphone when the Mac asks, or turn it on for Claude in System Settings, Privacy & Security, Microphone." Test again.
- "quiet" in the level line: "Put the laptop in the middle of the table, or use a plug-in mic."

## Step 3: Record

1. Ask what the meeting is about, for the file name.
2. Make the notes file path: `<company folder>/Meetings/<YYYY-MM-DD> <topic>.md` (make `Meetings` if it isn't there).
3. Start `node <helper> start "<notes file>"` (add the mic name if they chose one) **as a background task**, so it keeps running while you talk with them. It writes a new line every 30 seconds.
4. Say: "Recording now. The notes fill in every 30 seconds in Meetings. Keep this app open and the laptop awake and plugged in. Say 'stop recording' when you're done." It stops by itself after 4 hours.
5. During the meeting they can ask you things ("what did Ahmad say about the price?"). Read the notes file and answer. Don't stop the recording.

## Step 4: Stop and write the minutes

When they say stop: run `node <helper> stop "<notes file>"`, then wait for the background task to finish (about a minute, it writes the last part).

Then read the whole transcript and add this at the top of the notes file, under the title, in their language:

- **Summary**: 3 to 5 lines.
- **Decisions**: what was agreed.
- **To-dos**: who does what, by when. Write "who?" or "when?" where nobody said.
- **Check these**: names, numbers and prices the transcript may have heard wrong.

Keep the transcript below it. Never invent what wasn't said. Show them the summary and to-dos, then ask: "Want me to draft a follow-up message to the people in the meeting? I won't send anything."

If a line says a part wasn't written, its audio is kept in `.meeting-audio` next to the notes. Tell them which minutes are missing.
