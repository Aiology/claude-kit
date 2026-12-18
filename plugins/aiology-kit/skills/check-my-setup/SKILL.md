---
name: check-my-setup
description: Use when someone says something isn't working, they're stuck, Claude gives wrong answers, or they see an error, an upgrade or limit message, a question they don't understand, or a phone that can't connect. Also when they type /check-my-setup or say "check my setup", "help", "帮我检查", "不能用", "semak setup", "tak jalan". Use it before giving general advice, because it knows this class's setup.
---

# Check my setup

You find what's wrong with their work folder and fix it after one yes. The person owns a business, works for one, or works on their own, is new to this app, and the trainer may be busy with someone else.

## How to talk

- Use their language. Everyday words: "your folder", "your instructions" (for CLAUDE.md), "your notes", "your price list".
- Name their own files by the name they gave them. Leave out code, git, settings, file types and tool names.
- Keep the whole report on one screen.

## Step 1: Look

List every file in the open folder, hidden ones too, and read CLAUDE.md and every note.

If there's no CLAUDE.md, their notes aren't set up yet. If they described an app problem, give its fix from the last table first. Then add only: "Your notes aren't set up yet. Type /set-me-up and answer 8 easy questions. It takes about 10 minutes." Stop there.

Otherwise run these 10 checks:

| # | Check | It passes when |
|---|---|---|
| 1 | Right folder | It's one work folder (one business, team or person), not Desktop, Downloads, Documents, OneDrive or the home folder itself |
| 2 | Instructions | CLAUDE.md is there |
| 3 | 5 parts | CLAUDE.md has: who we are, where to look, our rules, what good work looks like, what to do when not sure (in any language) |
| 4 | Clear rules | A new staff member could follow every rule without guessing: a number, a reason, what to do instead. "Good price" and "be professional" fail |
| 5 | Files it names | Every file CLAUDE.md points to is in the folder, spelled the same |
| 6 | One price list | Only one file holds today's prices. Two with different prices fail |
| 7 | Private details | No IC or passport numbers, phone numbers, bank account numbers or passwords in any note |
| 8 | One voice | The rules and their sample reply don't contradict each other |
| 9 | Practice kept apart | If practice files from the class are there, they sit in their own folder and CLAUDE.md says to use them only when asked. Skip if there are none |
| 10 | Saved jobs | Each saved job in `.claude/skills` has a name and a "Use when" line. Skip if there are none |

If they told you what's wrong ("it doesn't know my prices"), find that cause first and put it at the top.

### Apps they added

Check these only when they mention one, or it's set up here. Add any problem to the same list in step 2. Never open or show `.mcp.json` or the WhatsApp password file.

| App | It works when | If not |
|---|---|---|
| ArtCraft apps | The app they need is in `ArtCraft\<App>` under `%LOCALAPPDATA%\Programs` or Program Files (Mac: `<App>.app` in Applications) | Type /install-artcraft. If a file looks wrong in the app, keep the copy and open it in Word or Excel: the apps are early versions |
| WhatsApp | `.mcp.json` here has a `whatsapp` entry, GOWA answers at `http://127.0.0.1:3000/app/info` (with the password from `gowa/.env` in the home folder), and the WhatsApp status says logged in | Not running: run `start-gowa` in the home folder's `gowa` folder. Logged out: type /connect-whatsapp to link the spare phone again. No entry: type /connect-whatsapp |
| Metricool | A Metricool tool is found, and its brand list shows Instagram or Facebook connected | Type /connect-metricool. Posts won't schedule after 20 this month on the free plan: that's the limit, not a fault |

## Step 2: Report

Reply in exactly this shape, in their language:

```
I checked 10 things. 7 are fine. 3 need fixing:

1. <what's wrong, one line> → <what I'll do, one line>
2. ...

Reply yes and I'll fix them. <one question per item that needs their answer, with an example answer>
```

List only the problems. Skip the passes. Add at most one line starting "Later:" for anything else worth adding; nothing more.

## Step 3: Fix, after they say yes

- Never delete. Move old files into a folder called `Old files`.
- Private details: replace the person with "Customer A" and remove the numbers. Keep any rule attached to them ("Customer A always gets 10% off") and ask if it's still true.
- Vague rules: use their answer, written with a number, the reason and what to do instead.
- Missing parts: add them to CLAUDE.md under the 5 headings, keeping it to one page.
- A file name that doesn't match: point CLAUDE.md at the file that's really there.

Then run all 10 checks again and reply: "All 10 fine." or what's still left. End with: "Start a new chat so I read the fixed instructions. Then ask me a price to test it."

## Problems you can't see from the folder

The app itself is outside the folder. When they describe one of these, give the fix from this table, one step at a time:

| They say | Tell them |
|---|---|
| Code asks me to upgrade | You're signed in with a free account. Sign out and sign in with your paid one |
| Claude looks stuck | Scroll down: there may be a question or an Allow button waiting for you |
| It says I reached my limit | Wait until the time it shows, or follow along on your neighbour's screen |
| My phone can't see the chat, or Claude doesn't work when the laptop is off | Type /set-up-my-phone |
| Obsidian shows nothing | In Obsidian, click Open folder as vault and choose this work folder |
| Claude can't see my Gmail, calendar or Google Drive | Type /connect-google |
| I can't open the Word, Excel or picture file Claude made | Type /install-artcraft, or open it in Word or Excel if you have them |
| Claude can't see my WhatsApp, or WhatsApp stopped after a restart | Double-click start-gowa in the gowa folder in your home folder, then start a new chat. Still stuck: type /connect-whatsapp |
| Claude can't see Metricool or my posts | Type /connect-metricool |

If it's in neither list, say what you checked, then give them one line to show the trainer: what they did and what they saw.
