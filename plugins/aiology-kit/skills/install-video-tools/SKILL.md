---
name: install-video-tools
description: Use when someone types /install-video-tools or /aio:install-video-tools, or wants Claude to make or edit videos, reels or animations on their laptop (the reel demo from class), or asks to install HyperFrames, Node.js or FFmpeg ("帮我装做视频的工具", "pasang tools video").
---

# Install the video tools

Claude makes videos with HyperFrames. It needs three things on the laptop: Node.js, FFmpeg, and the HyperFrames skills. You install what's missing, check it works, and tell them how to start.

## Rules for this install

- Only from the official places below.
- Before installing, say in one line what you'll install and ask "OK?" Wait for yes: "I'll install Node.js and FFmpeg (free tools for running programs and handling video) and the HyperFrames video skills from HeyGen. It takes about 10 minutes. OK?" Name only the missing ones.
- Tell them once: "The app will ask to allow each step. Click Allow."
- Windows may ask "Do you want to allow this app to make changes?": tell them to click Yes. A Mac may ask for the laptop password in its own box: they type it there. Never ask for a password in the chat, and don't use one typed there.
- Plain words. Don't show the commands unless they ask.
- If a step fails, try once more. If it fails again, stop and give them one line to show the trainer: the step and the error.

**Windows: run the commands in PowerShell, and start every command with this line**, so a tool installed a minute ago is found without restarting the app:

```
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
```

## Step 1: What's there already

- Node.js: `node --version` must say 22.19 or newer.
- FFmpeg: `ffmpeg -version` answers.
- HyperFrames skills: a `hyperframes` folder in `~/.claude/skills` (Windows: `$HOME\.claude\skills`).

If all three are there, go to step 4.

## Step 2: Ask

Use the line from the rules, naming only what's missing.

## Step 3: Install what's missing

**Windows**

- Node.js: `winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements` (use `winget upgrade` with the same id if an old one is there)
- FFmpeg: `winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements`

**Mac**

- If `brew` works: `brew install node ffmpeg`.
- If not, they need Homebrew first, and only they can run its installer because it asks for their password. Open `https://brew.sh` for them and say: "Open the Terminal app, paste the line under Install Homebrew, press Enter, and type your laptop password when it asks. It's normal that nothing shows while you type. Tell me when it says done." Then run `brew install node ffmpeg`, trying `/opt/homebrew/bin/brew` if `brew` isn't found.

**Both**

- HyperFrames skills: `npx -y hyperframes@latest skills update`. This copies 6 video skills into their Claude skills folder.
- The browser it draws frames with: `npx -y hyperframes@latest browser ensure`.

## Step 4: Check it works

Run `npx -y hyperframes@latest doctor --json`. It's ready when the checks named Node.js, FFmpeg, FFprobe and Chrome all have `"ok": true`. Ignore the optional ones (whisper-cpp, Kokoro, MusicGen, Docker). If only Memory fails, tell them: "Close other apps before you make a video."

## Step 5: Finish

Reply with only this, in their language:

1. "The video tools are ready."
2. "Close the Claude app fully, then open it again. That loads the new video skills."
3. "Then start a new chat in your company folder and say what you want, for example: Make a 15-second reel from the clips in my Videos folder. Big captions, our colours."
4. "Keep your videos in their own folder, not in your company notes. Video files are big."
