---
name: connect-whatsapp
description: Use when someone types /connect-whatsapp or /aio:connect-whatsapp, or wants Claude to read WhatsApp chats, draft WhatsApp replies, follow up missed calls or make a WhatsApp call (the WhatsApp demo from class), or asks about GOWA ("connect my WhatsApp", "连接 WhatsApp", "sambung WhatsApp"). Also use later for "who is waiting on WhatsApp", "follow up my missed calls", "call this customer on WhatsApp", or when WhatsApp stops working.
---

# Connect WhatsApp

GOWA is a free app that links one WhatsApp number to this laptop, like WhatsApp Web. Claude then uses it to:

1. List who is waiting for a reply, and draft answers from their price list.
2. List missed calls, and draft a WhatsApp follow-up for each.
3. Start a WhatsApp voice call (an early test feature).

You install GOWA, link their phone, connect it to this folder, and test it. Claude sends nothing and calls no one without a yes.

## Rules

- **Say this before anything else, and keep every word:** "GOWA isn't made by WhatsApp. WhatsApp's rules don't allow unofficial apps, so WhatsApp can block the number. Use a spare number, not your main business or personal number." Go on only after they say yes and have a spare number on a phone with them.
- Get GOWA only from `github.com/aldinokemal/go-whatsapp-web-multidevice`. Find the newest files at run time. Never use a version number from memory.
- Before you download, say each file name, where it comes from, and its size in MB. Ask "OK?" and wait for yes.
- Install it in a `gowa` folder in their home folder, never in the work folder.
- **The password is like a key.** You make it with a command, it goes into `gowa/.env` on this laptop, and you never print it, show it, or write it in a note or the chat. Don't print `.env` or `.mcp.json`.
- Every message: show the exact text and who it goes to, and send only after they say yes to that message. Every call: name the person and number, and call only after a yes.
- Record a call only when everyone on the call agrees.
- When you test, show only numbers. Never show names, numbers or message text: the screen may be shared in class.
- Tell them once: "The app will ask to allow each step. Click Allow."
- Plain words. Don't show the commands unless they ask. If a step fails twice, stop and give them one line to show the trainer: the step and the error.

## Step 1: What's there already

`<gowa>` is `$HOME\gowa` on Windows and `~/gowa` on a Mac.

- GOWA is installed if `<gowa>` has `gowa.exe` (Windows) or `gowa` (Mac), and `.env`.
- It's running if `http://127.0.0.1:3000/app/info` answers. Send the password with it: Windows `$cred = (Get-Content "$HOME\gowa\.env" | Where-Object { $_ -like 'APP_BASIC_AUTH=*' }) -replace '^APP_BASIC_AUTH=',''` then `Invoke-RestMethod http://127.0.0.1:3000/app/info -Headers @{ Authorization = 'Basic ' + [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes($cred)) }`. Mac: `curl -s -u "$(grep '^APP_BASIC_AUTH=' ~/gowa/.env | cut -d= -f2-)" http://127.0.0.1:3000/app/info`. Use the same way for every GOWA call below.
- It's connected to this folder if `.mcp.json` here has a `whatsapp` entry.

- The phone is linked if `GET /devices` shows a device that is logged in.

Start at the first step still missing: not installed, step 2. Installed but not running: run the start file from step 5. Phone not linked: step 6. No entry in `.mcp.json`: step 7. All there: step 8.

## Step 2: Find the files and ask

Read `https://api.github.com/repos/aldinokemal/go-whatsapp-web-multidevice/releases/latest` and take from `assets`:

- Windows: `whatsapp_<ver>_windows_amd64.zip` and `checksums.txt`.
- Mac: `whatsapp_<ver>_darwin_arm64.zip` (`uname -m` says `arm64`) or `_darwin_amd64.zip`, and `checksums-macos.txt`.

Ask, with the real names and sizes: "I'll download whatsapp_10.4.0_windows_amd64.zip (15 MB) from the GOWA page on GitHub. When it first starts, it fetches its own dashboard page and its voice-call part (about 7 MB) from the same author, and checks them. OK?"

## Step 3: Download, check, unpack

Make `<gowa>` and download both files into it with `curl -L -o` (Windows: `curl.exe`). Find the line in the checksums file that ends with the zip's exact name. Its first word must match Windows `(Get-FileHash <zip> -Algorithm SHA256).Hash.ToLower()` or Mac `shasum -a 256 <zip>`. If not, delete the zip, try once more, then stop.

Unpack it into `<gowa>` (Windows `Expand-Archive`, Mac `unzip -o`). Rename the program inside (named like `windows-amd64.exe` or `darwin-arm64`) to `gowa.exe` on Windows, `gowa` on a Mac, and on a Mac run `chmod +x`. Delete the zip and the checksums file.

## Step 4: Make the password and settings

Only if `<gowa>/.env` isn't there yet. Make a random password and write the file without showing it:

- Windows:
  ```
  $b = New-Object byte[] 18; [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
  $p = [Convert]::ToBase64String($b) -replace '[+/=]','x'
  [IO.File]::WriteAllLines("$HOME\gowa\.env", @('APP_HOST=127.0.0.1','APP_PORT=3000',"APP_BASIC_AUTH=claude:$p",'WHATSAPP_VOIP_ENABLED=true'))
  ```
- Mac:
  ```
  p=$(openssl rand -hex 16); printf 'APP_HOST=127.0.0.1\nAPP_PORT=3000\nAPP_BASIC_AUTH=claude:%s\nWHATSAPP_VOIP_ENABLED=true\n' "$p" > ~/gowa/.env; chmod 600 ~/gowa/.env
  ```

`APP_HOST=127.0.0.1` keeps GOWA on this laptop only, so no one else on the Wi-Fi can reach it. On Windows, if `ffmpeg` is installed (`(Get-Command ffmpeg -ErrorAction SilentlyContinue).Source`), add a line `GOWA_CALL_FFMPEG_PATH=<that path>` so calls can play a recording.

## Step 5: The start file, then start it

Make a start file in `<gowa>`:

- Windows `start-gowa.cmd`:
  ```
  @echo off
  cd /d "%~dp0"
  start "WhatsApp for Claude" /min gowa.exe rest
  ```
- Mac `start-gowa.command` (then `chmod +x` it):
  ```
  #!/bin/bash
  cd "$(dirname "$0")"
  nohup ./gowa rest > gowa.log 2>&1 &
  ```

Run it. Wait up to 30 seconds for `/app/info` to answer. If the `voip` part says `unavailable` or `failed`, carry on: messages still work, only calls don't.

Say: "GOWA runs in a small window called **WhatsApp for Claude**. Leave it open. If you close it or restart the laptop, double-click **start-gowa** in the gowa folder in your home folder, or type /connect-whatsapp and I'll start it."

Then ask: "Do you want it to start by itself when the laptop starts? OK?" Only on yes:

- Windows: put a shortcut to `start-gowa.cmd` in the Startup folder: `$s = (New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path ([Environment]::GetFolderPath('Startup')) 'WhatsApp for Claude.lnk')); $s.TargetPath = "$HOME\gowa\start-gowa.cmd"; $s.WorkingDirectory = "$HOME\gowa"; $s.Save()`
- Mac: write `~/Library/LaunchAgents/com.aiology.gowa.plist` with `ProgramArguments` = the full path of `gowa` and `rest`, `WorkingDirectory` = the full path of `~/gowa`, `RunAtLoad` true. Then `launchctl load` it.

## Step 6: Link the spare phone

1. Open the settings file for them: Windows `notepad "$HOME\gowa\.env"`, Mac `open -e ~/gowa/.env`. Say: "On the line APP_BASIC_AUTH, copy the part after **claude:**. That's the password for this laptop only. Don't change anything, and don't paste it here."
2. Open `http://localhost:3000` in their browser. Say: "A box asks for a username and password. Type **claude**, paste the password, and click Sign in. Then close the settings file without saving."
3. Say: "In the page, add a device if there's none, then choose to log in with a QR code. A square code appears."
4. Say: "On the spare phone, open WhatsApp. Tap **Settings** (iPhone) or the **⋮** menu (Android), then **Linked devices**, then **Link a device**, and point the phone at the code. Tell me when it says it's linked."

Check: `GET /devices` shows one device, logged in. If not, ask them to scan again; codes expire after a minute.

## Step 7: Connect it to this folder

Add a `whatsapp` entry to `.mcp.json` in the work folder. If the file is there, keep every other entry. Write the entry with the word `GOWA_AUTH` in place of the password:

```json
{
  "mcpServers": {
    "whatsapp": {
      "type": "http",
      "url": "http://localhost:3000/mcp",
      "headers": { "Authorization": "GOWA_AUTH" }
    }
  }
}
```

Then swap in the real value without showing it:

- Windows: `$a = 'Basic ' + [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes($cred)); $f = "$PWD\.mcp.json"; [IO.File]::WriteAllText($f, ((Get-Content $f -Raw) -replace 'GOWA_AUTH', $a))`, in the same command as the `$cred` line from step 1
- Mac: `a="Basic $(printf '%s' "$(grep '^APP_BASIC_AUTH=' ~/gowa/.env | cut -d= -f2-)" | base64)"; sed -i '' "s|GOWA_AUTH|$a|" .mcp.json`

Add this rule under "Our rules" in CLAUDE.md, and tell them you did: "WhatsApp: draft first. Send a message, or start a call, only after I say yes to it."

Then say: "Click **+ New** to start a new chat in this folder, and type /connect-whatsapp again. I'll test it. If the app asks whether to use the **whatsapp** server from this folder, click Allow." Say why: "I only see connections that were there when this chat started."

## Step 8: Test (in the new chat)

- The WhatsApp tools are there, and the app status says logged in.
- Count chats where the last message isn't from them. Reply with only the number: "WhatsApp works. 6 chats are waiting for a reply."

If the tools aren't there: check GOWA is running (step 1), then that `.mcp.json` has the entry, then start one more new chat.

## Doing the jobs (any later chat)

**1. Who is waiting.** List chats, keep the ones where the last message isn't from them, and read each. Draft a reply for each from the notes in `1 My Work/Basics` (`1 Basics` in older setups) and what `1 My Work/Customers` says about that person (prices only from the price list; leave a blank for anything not in it). Show each draft with the person's name. Send one only after a yes to that draft.

**2. Missed calls.** The call list isn't in the WhatsApp tools, so ask GOWA directly: `GET /call/logs?limit=50`. Keep calls in, not from them (`is_from_me` false), from the last day. GOWA doesn't mark which were missed, and only sees calls while it's running: count a call as missed if nobody on this side sent a message or made a call back to them after it, and ask them to confirm the list. Draft a short WhatsApp follow-up for each. Send only after a yes to each.

**3. A call (early test feature).** Calls aren't in the WhatsApp tools either. After a yes to the name and number:

- `POST /call/start` with `{"target":"+60123456789"}`. Check `GET /call/status`; end it with `POST /call/hangup` and `{"call_id":"<id>"}`.
- Claude can't talk on the call. Without sound, the other person hears silence. To play a recording (WAV or MP3, up to 2 minutes), start with `"media_control": true`, keep the `media_token`, and send `POST /call/media` with `action` `play` and the file as `audio`, the token in the `X-Call-Token` header. Keep the token out of the chat.
- To talk yourself: in the dashboard at `http://localhost:3000`, click the phone icon. Use headphones.
- Record only after everyone on the call says yes. Then use `action` `start_recording` with `"consent": true`.
- Calls may not work on some Wi-Fi (school or office networks often block them). Messages still work.

## Finish

Reply with only this, in their language:

1. "WhatsApp is connected on your spare number."
2. Three things to try:
   - "Who is waiting for a reply on WhatsApp? Draft answers from our price list."
   - "Which calls did I miss today? Draft a follow-up for each."
   - "Call [customer] on WhatsApp." (an early test feature)
3. "I ask before every message and every call. Nothing goes out without your yes."
4. "WhatsApp can block numbers that use unofficial apps. Keep using a spare number."
5. "To unlink: on the spare phone, open **Linked devices**, tap this laptop, and tap **Log out**."
