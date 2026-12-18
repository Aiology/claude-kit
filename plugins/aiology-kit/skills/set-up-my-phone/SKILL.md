---
name: set-up-my-phone
description: Use when someone types /set-up-my-phone or /aio:set-up-my-phone, or wants to use Claude from their phone, says their phone can't see the chat, Remote Control or /rc isn't working, the laptop keeps sleeping, or wants Claude to work when the laptop is off ("用手机", "手机看不到", "guna telefon").
---

# Set up my phone

Two parts:

1. **The phone controls this laptop.** The laptop does the work in this folder, and the phone shows the same chat.
2. **Only if they want it: a copy for when the laptop is off.** A project in Claude chat with their notes in it.

## Rules

- Plain words. Don't show commands unless they ask.
- Ask "OK?" before changing a laptop setting, and wait for yes.
- Before your first command, tell them once: "The app will ask to allow each step. Click Allow."
- One step at a time. Wait for them to say done before the next one.

## Part 1: The phone controls this laptop

### Step 1: Keep the laptop awake when plugged in

A sleeping laptop is the main reason the phone loses the chat.

- **Windows:** in PowerShell, read `powercfg /query SCHEME_CURRENT SUB_SLEEP STANDBYIDLE`. The line `Current AC Power Setting Index` is the plugged-in sleep time in seconds, in hex. `0x00000000` means it never sleeps: say "Your laptop already stays awake when plugged in." Otherwise work out the minutes and ask: "Your laptop sleeps after <n> minutes when plugged in, and then your phone loses it. I'll make it stay awake while plugged in. On battery nothing changes. OK?" On yes, run `powercfg /change standby-timeout-ac 0` and read it again to check.
- **Mac:** read `pmset -g custom` and find `sleep` under `AC Power`. `0` means it never sleeps. Otherwise run `open "x-apple.systempreferences:com.apple.Battery-Settings.extension"` and say: "Click **Options**, then turn on **Prevent automatic sleeping on power adapter when the display is off**." A Mac asks for the password for this, so they change it themselves.

Then say: "Keep it plugged in and keep the lid open. A closed lid makes it sleep anyway."

### Step 2: The phone app

Say: "On your phone, install the **Claude** app by Anthropic from the App Store or Play Store. Sign in with the same email you use on this laptop. Tell me when you're in."

### Step 3: Connect this chat

Say:

1. "At the top right of this chat, turn on **Remote Control**." (If they can't find it: "Type **/rc** in this chat and press Enter." It does the same.)
2. "On your phone, tap **Code**. You'll see your chats. Tap this one."
3. "Send **hello** from your phone."

When a message like "hello" arrives after this step, it came from the phone: say "It works. Your phone is connected to this chat." Then give the tip: "The switch connects one chat. To connect every new chat by itself, open Claude's **Settings**, then **Code**, and turn on **Connect new sessions to Remote Control**."

### If it doesn't work

| What they see | What to tell them |
|---|---|
| The chat isn't in the list on the phone | Same email on both? Laptop online? Is **Remote Control** on at the top right of that chat? Pull down on the list to refresh. |
| No **Code** on the phone | Update the Claude app. Code needs a paid plan, the same one as the laptop. |
| It worked, then stopped | The laptop slept, the lid closed, the Claude app on the laptop closed, or the Wi-Fi dropped. Fix that and tap the chat again. |
| Still stuck | "Show the trainer: phone step, and what the phone shows." |

## Part 2: When the laptop is off

Ask at the end of Part 1: "Do you also want Claude on your phone when the laptop is off? It takes 5 minutes." Do this part only on yes, or when they asked for it.

Say first: "Claude chat can't open this folder. So I'll make one file with your notes, and you put it in a project in Claude chat."

1. **Make the file.** Write `For Claude chat.md` in the work folder. Put in what `CLAUDE.md` says, then each note it names (prices, rules, how we sound, the jobs), each under its own heading. Leave out `Practice files`, finished work, and private details (IC numbers, bank details, customers' phone numbers). If the file is there already, replace it.
2. **Open the page.** Windows `Start-Process "https://claude.ai/projects"`, Mac `open "https://claude.ai/projects"`. Open the work folder too: Windows `Start-Process "<work folder>"`, Mac `open "<work folder>"`.
3. **Tell them the clicks:**
   1. "Click **New project** and name it <their business, team or name>."
   2. "In **Instructions**, paste this:" then give them this to copy, filled in: `You help <their name> with their work at <business or team>. Use the file For Claude chat.md for our prices, rules and the way we talk. Never make up a price. If something isn't in the file, ask me.`
   3. "Under **Files**, click **+** and add **For Claude chat.md** from the folder I opened."
   4. "On your phone, tap **Projects**, then <the project name>, and start a chat there."
4. **Say:** "When a price or rule changes, change it in this folder first. Then type /set-up-my-phone and say 'update the copy'. I'll remake the file, and you replace it in the project."

When they only ask to update the copy, do steps 1 and 4: remake the file, open the folder, and say "In the project on claude.ai, remove the old **For Claude chat.md** and add the new one."

## Finish

Reply with only this, in their language:

1. What's set up: phone connected, and the laptop-off copy if they made it.
2. "Before you leave the laptop: plugged in, lid open, Claude open in this folder."
