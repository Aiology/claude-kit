---
name: install-voice-tools
description: Use when someone types /install-voice-tools or /aio:install-voice-tools, or wants Claude to read text aloud or make voiceovers with Mistral (the voice demo from class), or asks to set up Mistral, Voxtral or their Mistral key ("帮我设置声音", "pasang tools suara").
---

# Install the voice tools

Claude makes voiceovers with Mistral, a separate AI company. It needs Node.js on the laptop and the person's own Mistral key. You set both up, test it, and play them a sample.

If they don't want a paid account and a ready-made English voice is enough, offer /free-voice instead: free, no key, runs on the laptop.

## Rules for this install

- Only from the official places below.
- Ask "OK?" before installing anything, and wait for yes.
- Tell them once: "The app will ask to allow each step. Click Allow."
- **The key is like a password.** They paste it into a file on their laptop, never into the chat. Never print the key or show what's in the key file. Only run the helper's `check`. If they paste a key in the chat, tell them to delete that key on Mistral's site and make a new one.
- Mistral charges for voice. If it asks for a plan, a card or credit, they do that on Mistral's site themselves. Never type card details anywhere.
- Plain words. Don't show the commands unless they ask.
- If a step fails twice, stop and give them one line to show the trainer: the step and the error.

**Windows: run the commands in PowerShell, and start every command with this line**, so a tool installed a minute ago is found without restarting the app:

```
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
```

The helper is `voice.mjs` in the `copy-my-voice` skill folder, next to this skill's folder. Find its full path first and use it in every command below as `<helper>`.

## Step 1: Node.js

`node --version` must say 18 or newer. If not, ask "I'll install Node.js, a free tool for running programs. OK?", then:

- Windows: `winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements`
- Mac: `brew install node` if `brew` works. Otherwise open `https://nodejs.org/en/download` for them and tell them to download the macOS installer, open it and click through, typing their password in the Mac's own box. Tell me when it's done.

## Step 2: Their Mistral key

Run `node <helper> check`.

- `OK`: go to step 3.
- `NO_KEY` or `BAD_KEY`:
  1. Open `https://console.mistral.ai` for them (Windows `Start-Process`, Mac `open`). Say: "Sign up or sign in. Then click **API Keys**, click **Create new key**, and copy it."
  2. Make an empty key file only if it isn't there, then open it in a plain text app.
     - Windows: `$f="$HOME\.mistral-key"; if (!(Test-Path $f)) { New-Item $f | Out-Null }; notepad $f`
     - Mac: `touch ~/.mistral-key; open -e ~/.mistral-key`
  3. Say: "Paste your key into the window that just opened. Save, close it, and tell me when you're done. Don't paste it here in the chat."
  4. Run `node <helper> check` again.
- `NEEDS_BILLING`: "Mistral wants a plan or credit before it makes voices. Add it on Mistral's site under Billing, then tell me." Run `check` again after.

## Step 3: Test

Run `node <helper> say "Hello. This is a test of my new voice tools." "<work folder>/1 My Work/Finished work/voice-test.mp3"`, using the `1 My Work/Finished work` folder if it exists, otherwise the work folder. Then play it: Windows `Start-Process "<file>"`, Mac `open "<file>"`.

## Step 4: Finish

Reply with only this, in their language:

1. "The voice tools are ready. You just heard Mistral's ready-made voice."
2. "To make it sound like you, type /copy-my-voice. You'll need a quiet room for 30 seconds."
3. "Your key is saved on this laptop only. Never share it, and never paste it in a chat."
