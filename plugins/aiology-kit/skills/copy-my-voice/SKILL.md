---
name: copy-my-voice
description: Use when someone types /copy-my-voice or /aio:copy-my-voice, or wants a voiceover in their own voice, wants Claude to copy or clone a voice, or wants to read a script aloud in a copied voice ("用我的声音", "guna suara saya"). Also when they want a copied voice deleted.
---

# Copy my voice

You copy their voice with Mistral from a 30-second recording, then read their scripts aloud in it. The helper `voice.mjs` sits in this skill's folder; use its full path as `<helper>`.

## Rules

- **Only their own voice**, or the voice of someone who said yes in writing and knows what it's for. Ask once: "Is this your own voice?" If it's someone else without written permission, a famous person, or a voice to trick someone, say no and stop.
- If listeners could be misled, they should say the voice is made with AI.
- Never print the Mistral key.
- Malay isn't supported yet. English works best.
- Plain words. Don't show the commands unless they ask.

**Windows: run the commands in PowerShell, and start every command with this line:**

```
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
```

## Step 1: Check

Run `node <helper> check`. If Node.js is missing or it says `NO_KEY`, `BAD_KEY` or `NEEDS_BILLING`, say: "Type /install-voice-tools first. It takes about 10 minutes. If you only need a voiceover and don't mind a ready-made English voice, /free-voice is free and needs no key." Stop there.

If the reply shows a saved voice and they only want a script read, go to step 4.

## Step 2: Record 30 seconds

Open the recorder for them: Windows `Start-Process "shell:AppsFolder\Microsoft.WindowsSoundRecorder_8wekyb3d8bbwe!App"`, Mac `open -a "Voice Memos"`. Then say:

- "Find a quiet room. Hold the laptop or phone at the same distance the whole time."
- "Read this out loud the way you'd explain something to a customer. Not like reading a speech."
- Give them about 80 words to read, in their language, about their own business. Use their notes if they're in this folder.
- "Don't use a WhatsApp voice note. WhatsApp makes the sound worse."
- "When you're done, drag the recording into this chat." (Windows saves it in Documents, Sound Recordings.)

## Step 3: Copy it

Run `node <helper> copy "<recording>" "<their name> voice"`. Say: "Mistral keeps your copied voice for one year. Say 'delete my voice' any time to remove it."

## Step 4: Write and read the script

1. Ask what it's for and how long, or take the script they gave you.
2. If you write it: their words where you have them, short sentences, written to be spoken, about 150 words for a minute. No brackets, tags or quote marks. Show it and wait for their OK.
3. Save the script in this month's folder in `1 My Work/Finished work` (for example `2026-12`), or in the work folder if there's no `1 My Work`.
4. Make 3 versions: `node <helper> say "<script file>" "<folder>/voice 1.mp3"`, then `voice 2` and `voice 3`. Open the folder for them.
5. Say: "Listen to all 3 and keep the one that sounds most like you. If one sentence sounds wrong, I'll make the whole thing again. I don't patch single lines."

## Deleting a voice

When they ask to delete their voice, run `node <helper> forget` and tell them it's gone from Mistral.
