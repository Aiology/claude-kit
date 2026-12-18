---
name: free-voice
description: Use when someone types /free-voice or /aio:free-voice, or wants Claude to read a script aloud or make a voiceover for free, without a key, card or paid account, or asks about Kokoro ("免费的声音", "suara percuma"). Ready-made English voices only; to sound like themselves they need /copy-my-voice.
---

# Free voice (Kokoro)

Kokoro is a free voice tool that runs on the laptop itself. No key, no account, no cost. It reads English scripts in ready-made voices. It can't copy their own voice and doesn't speak Chinese or Malay; for that, point them to /install-voice-tools and /copy-my-voice (Mistral, paid).

The helper `kokoro.mjs` sits in this skill's folder. Find its full path first and use it as `<helper>` below.

## Rules

- Ask "OK?" before installing anything, and wait for yes.
- Tell them once: "The app will ask to allow each step. Click Allow."
- Plain words. Don't show the commands unless they ask.
- If a step fails twice, stop and give them one line to show the trainer: the step and the error.

**Windows: run the commands in PowerShell, and start every command with this line**, so a tool installed a minute ago is found without restarting the app:

```
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
```

## Step 1: Check

Run `node <helper> check`.

- Node.js missing, or `OLD_NODE`: ask "I'll install Node.js, a free tool for running programs. OK?", then:
  - Windows: `winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements`
  - Mac: `brew install node` if `brew` works. Otherwise open `https://nodejs.org/en/download` for them and tell them to download the macOS installer and click through it. Wait until they say it's done.
- `NOT_INSTALLED`: ask "I'll download the free voice tool. It's about 400 MB, so it takes a few minutes on good Wi-Fi. OK?", then run `node <helper> install`. It goes into a `.aio` folder in their home folder, not into their work folder.
- `OK`: go to step 2.

## Step 2: Pick a voice

Run `node <helper> voices` and show the list in plain words. `af_heart` is the default and sounds the most natural. If they can't decide, use it.

## Step 3: Write and read the script

1. Ask what it's for and how long, or take the script they gave you.
2. If you write it: short sentences, written to be spoken, about 150 words for a minute. Write numbers and prices as words ("one hundred and twenty ringgit"). Spell local names the way they sound ("Seh-jook" for Sejuk) so the voice says them right. Show it and wait for their OK.
3. Save the script as a .txt file in this month's folder in `1 My Work/Finished work` (for example `2026-12`), or in the work folder if there's no `1 My Work`.
4. Run `node <helper> say "<script file>" "<folder>/voiceover.wav" <voice>`. Add a speed after the voice if they want it faster or slower (`1.1` or `0.9`).
5. The first time, it downloads the voice model (about 90 MB) before it starts. After that it works without internet. A one-minute script takes about a minute or two to make.
6. Play it: Windows `Start-Process "<file>"`, Mac `open "<file>"`.
7. Say: "Listen to the whole thing. Are the names and prices said right? If a word sounds wrong, I'll spell it differently and make it again."

## Step 4: Finish

Reply with only this, in their language:

1. "Your voiceover is saved in <folder>. It cost nothing and was made on this laptop."
2. "Next time, just say: read this script aloud."
3. "Want it to sound like you instead? Type /copy-my-voice. That uses Mistral and costs a few sen."
