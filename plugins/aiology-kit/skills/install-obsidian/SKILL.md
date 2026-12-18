---
name: install-obsidian
description: Use when someone types /install-obsidian or /aio:install-obsidian, or asks to install, download or get Obsidian, or wants to read and change their work notes in an app ("帮我装 Obsidian", "pasang Obsidian").
---

# Install Obsidian

Obsidian is a free app that shows the notes in their work folder, so they can read and change them. You install it, check it worked, and tell them the 3 clicks that open their folder in it.

## Rules for this install

- Get it only from the official places below. Never from another website.
- Before you install, say in one line what you'll install and where it comes from, and ask "OK?" Wait for yes.
- Tell them once: "The app will ask to allow each step. Click Allow."
- Windows may show a box asking "Do you want to allow this app to make changes?": tell them to click Yes. A Mac may ask for the laptop password in its own box: they type it there. Never ask for a password in the chat. If they type one in the chat, tell them not to, and don't use it.
- Talk in plain words. Don't show the commands unless they ask.
- If a step fails, try the backup once. If that fails too, stop. Give them one line to show the trainer: what failed and the error.

## Step 1: Is it already there?

- Windows: `%LOCALAPPDATA%\Programs\Obsidian\Obsidian.exe` exists, or `winget list --id Obsidian.Obsidian -e` lists it.
- Mac: `/Applications/Obsidian.app` or `~/Applications/Obsidian.app` exists.

If it's there, say "Obsidian is already on your laptop" and go to step 4.

## Step 2: Ask

"I'll install Obsidian, the free notes app, from its official download. OK?"

## Step 3: Install

**Windows**

```
winget install --id Obsidian.Obsidian -e --accept-source-agreements --accept-package-agreements
```

Backup, if winget is missing or fails: open `https://obsidian.md/download` in their browser and tell them to click the Windows download, open the file, and come back when it's done.

**Mac**

If `brew` works: `brew install --cask obsidian`.

Otherwise, take the `.dmg` link from `https://api.github.com/repos/obsidianmd/obsidian-releases/releases/latest` (the file ending in `.dmg`, without `arm64` or `AppImage`), then:

```
curl -L -o /tmp/Obsidian.dmg "<that link>"
hdiutil attach /tmp/Obsidian.dmg -nobrowse -quiet -mountpoint /tmp/obsidian-dmg
cp -R /tmp/obsidian-dmg/Obsidian.app /Applications/ || cp -R /tmp/obsidian-dmg/Obsidian.app ~/Applications/
hdiutil detach /tmp/obsidian-dmg -quiet; rm /tmp/Obsidian.dmg
```

Backup: open `https://obsidian.md/download` for them, as on Windows.

## Step 4: Check it worked, and open it

Check the file from step 1 exists now.

If this is their work folder (not Desktop, Downloads, Documents or the home folder itself) and there's no `.obsidian/daily-notes.json`, write that file (make the `.obsidian` folder if needed) with exactly `{"folder":"0 Inbox/Daily","format":"YYYY-MM-DD","template":"_templates/Daily note","autorun":false}`. It makes Obsidian's "today" button open the daily diary that /set-me-up keeps in `0 Inbox/Daily`. Don't change other files in `.obsidian`.

Then open the app:

- Windows: `Start-Process "$env:LOCALAPPDATA\Programs\Obsidian\Obsidian.exe"`
- Mac: `open -a Obsidian`

## Step 5: Finish

Reply with only this, in their language, with the real path of the folder that's open now:

1. "Obsidian is installed and open."
2. "To see your notes: click **Open folder as vault**, choose **<the full path of this folder>**, then click **Open**."
3. "Change a note in Obsidian and I'll use the new version next time."
4. "To see what I did today, click the calendar button on the left (**Open today's daily note**)." If this folder was already open in Obsidian before you wrote the diary setting, add: "Close Obsidian and open it again first."

If this folder has no `CLAUDE.md` yet, add: "Next, type /set-me-up. Keep Obsidian open next to me: your notes appear on the left as we go."
