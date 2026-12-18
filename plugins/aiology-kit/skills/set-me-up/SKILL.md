---
name: set-me-up
description: Use when someone types /set-me-up or /aio:set-me-up, or a business owner, staff member or agent says "set me up", "set up my company", "set up my work", "帮我设置", "开始设置", "tolong setup", or opens a new work folder and wants Claude to learn their business, prices, rules and repeat jobs. Also use when they want to update what Claude knows about their company.
---

# Set me up

You turn an empty folder into a second brain for their work: plain notes Claude reads before every job. The person in front of you may own a business, work for one, or work on their own (an agent, a freelancer). They have probably never used this app. They answer easy questions. You do all the work.

## How to talk

- Use the language they write in (English, Chinese, Malay, or a mix). Keep it for the notes too.
- Short, everyday words. Say "your folder" and "your notes". Folder names like `0 Inbox` are fine; leave out other file names, git, code, repos, settings and connected tools.
- Ask one question per message. Accept rough answers, voice-note style typing, numbers, "skip" and "don't know".
- Show progress on every question: "Question 3 of 8".

## Step 1: Check the folder

Before your first message, list every file in the folder and open the business ones. Note whether a `.obsidian` folder was there before you started: Step 5 needs it, and Step 3 makes one.

| What you see | Do this |
|---|---|
| Empty, or only business files | Carry on |
| A `.obsidian` folder | Obsidian is already open on this folder. Leave it alone (except `daily-notes.json` in Step 3) and carry on |
| A `Practice files` folder | Leave it alone. It belongs to a made-up company. Don't read it for their answers |
| A `CLAUDE.md` made by this kit, and a `0 Home` folder | Ask what changed, update only those notes. Stop |
| A `CLAUDE.md` made by this kit, and a `1 Basics` folder (the old layout) | Say: "Your notes use the old folders. I'll move them into the new ones. Nothing gets deleted. OK?" After a yes, see "Moving the old layout" below. Stop |
| Desktop, Downloads, Documents or a home folder itself, or someone's code | Ask what to call the folder (their business, their team, or their own name), make a folder with that name inside Documents, and tell them: "Click the folder name under the message box, choose Open folder, pick Documents, then <name>. Then type /set-me-up again." |

When their files answer a question, skip it and say so in one line: "I found your price list, so I'll skip that one."

## Step 2: Ask 8 questions

Before question 1, say: "8 easy questions, about 10 minutes. Say skip any time. Please leave out customers' IC numbers, bank details and phone numbers." If Obsidian is open on this folder (there's a `.obsidian` folder), add: "Keep Obsidian open: your notes appear on the left as we go."

1. What do you do, and what do you sell? (Example: I'm a property agent in Klang. Or: I do the bookings at a dental clinic.)
2. Who buys from you?
3. What are your prices? (Drag your price list, or a photo of it, into this chat. Or type your top 5.)
4. What should I never do, and why? (Example: never give more than 5% discount, because our margin is small.)
5. Paste one good reply you sent to a customer, with their name taken out. I'll copy how you sound.
6. Who are you, who else works on these jobs, and what do you want from your work this year? (Example: I'm Aina, I run it with my sister. This year I want 20 more regular customers.)
7. Which jobs do you repeat every week? List as many as you can.
8. For each job: how many times a week, how many minutes each time, how many people?

For questions 2, 4 and 7, give 4 numbered choices under the question, made to fit what they said in question 1. Choice 4 is always "Not sure. Show me an example." Say "Type a number, a few numbers, or your own words." For example, for a property agent:

> Question 2 of 8: Who buys from you?
> 1. First-time home buyers
> 2. Investors
> 3. Landlords looking for tenants
> 4. Not sure. Show me an example.

If they type 4, give one example answer for their kind of work, then show the same question and choices again, with choice 4 now "My own words". Questions 1, 3, 5, 6 and 8 stay open, each with the example shown.

If they give several answers at once, take them all and move to the next unanswered question. Ask each question once. If the reply answers something else, keep it, note the gap, and move on.

## Step 3: Build the notes

Make exactly this in the current folder:

```
CLAUDE.md                          how to work for them (template below)
About me.md                        who they are, who they work with, what they want this year
0 Home/Home.md                     the start page: links to every note, and their jobs table
0 Inbox/Inbox.md                   quick thoughts, one line each. Starts with only the title
0 Inbox/Daily/<YYYY-MM-DD>.md      the daily diary: one note a day, one line for each job
1 My Work/Basics/About.md          what they do and sell, who buys
1 My Work/Basics/Prices.md         the price list, or a line pointing to their own file
1 My Work/Basics/Rules.md          always and never
1 My Work/Basics/How we sound.md   their sample reply, and 3 to 5 things you noticed in it
1 My Work/Customers/Customers.md   a table: name, what they bought, when, notes. Header only, unless they named customers
1 My Work/SOPs/                    how each job is done, step by step. Empty for now
1 My Work/Finished work/<YYYY-MM>/ what you make, in a folder for each month. Make this month's now
2 Me/                              their own goals and plans. Empty for now
3 Learning/                        what they save from books, videos and posts, by topic. Empty for now
_templates/Daily note.md           text below
_templates/Meeting note.md         text below
```

Name today's note by the laptop's date, for example `0 Inbox/Daily/2026-12-22.md`. Make it from the Daily note template, and add one line under `## Done today`: `- <HH:MM> · Set up my notes. Not done: <what they skipped, or "nothing">`.

So Obsidian's "today" button opens this diary: write `.obsidian/daily-notes.json` (make the `.obsidian` folder if needed) with exactly `{"folder":"0 Inbox/Daily","format":"YYYY-MM-DD","template":"_templates/Daily note","autorun":false}`. If the file is there already, set those four keys and keep the others.

Leave their own files where they are. If they sent the price list in the chat, write it into Prices.md. Write only what they told you. If they skipped anything, add a "Still to fill in" list at the end of About me.md; leave it out when nothing was skipped.

`_templates/Daily note.md`:

```markdown
# {{date:YYYY-MM-DD}}

## Done today
```

`_templates/Meeting note.md`:

```markdown
# {{title}}
Date: {{date:YYYY-MM-DD}}
Who was there:

## Notes

## Decisions

## To-dos (who, what, by when)
```

`0 Home/Home.md` (this text; drop a link only if that note wasn't made):

```markdown
# Home

- [[About me]]
- My work: [[About]] · [[Prices]] · [[Rules]] · [[How we sound]]
- [[Customers]]
- Quick thoughts: [[Inbox]]
- Today's diary: click the calendar button on the left

## My jobs
| Job | Times a week | Minutes | People | Hours a week | RM a month | Status |
|---|---|---|---|---|---|---|
```

`CLAUDE.md` is this, filled in and kept under 50 lines. Keep the five headings, translated if the notes are in another language:

```markdown
# <Business, team or their name>: how to work for us
<!-- aiology-kit -->

## 1. Who we are
<"We are", or "I am" if they work alone> <what they do>, for <who buys>. You help <who uses this> with <the writing jobs they repeat>. Talk to me in <language>, in plain words.

## 2. Where to look
- `1 My Work/Basics`: read these notes before every job, and any file I put there (a brochure, a menu, an old quotation I liked). Prices come only from <Prices.md or their file>. Copy our way of talking from `How we sound.md`.
- `1 My Work/Customers`: who our customers are and what they bought. Check it before you write to one.
- `1 My Work/SOPs`: how we do each job. Follow them. When I explain a job, offer to save the steps there.
- `0 Inbox`: today's files (photos, receipts, CVs, a customer's chat). Use them when I say "use the files in the inbox", or when a job needs papers I didn't paste.
- `About me.md`: who I am and what I want this year.
<only if a Practice files folder is here:> `Practice files` belong to a made-up company. Use them only when I ask.

## 3. Our rules
<their rules, word for word, each with the reason they gave, and what to offer instead if they said>

## 4. What good work looks like
- Finished work goes in `1 My Work/Finished work/<YYYY-MM>` as a file that opens with a double-click: Word for letters, quotes and SOPs, Excel for tables and sums. Messages to customers go in the chat, ready to copy.
- Word files look ready to send: one page when it fits, a wide item column, amounts lined up on the right, totals under the amounts, no blanks for the customer to see. Ask me for anything missing.
- Check before you show me: every price matches our list and every total adds up.
- Draft messages. I send them myself.

## 5. When you're not sure
- If it isn't in our notes, say so and ask me. Leave a blank in a draft message for any price, date or time slot you don't know.
- End each job with what you're not sure about.

## Looking after these notes
- After each job, even a quick one, add one line under `## Done today` (or at the end) of today's note in `0 Inbox/Daily` (`YYYY-MM-DD.md`; make it from `_templates/Daily note.md` if it isn't there): `- HH:MM · <the job>: <what's done>. Not done: <what's left>`. Add lines, never change old ones or mine. Never say something was sent or paid unless I said so.
- After a job that used files from `0 Inbox`, move them into the same month folder as what you made, and say so. Leave `Inbox.md` and `Daily` where they are.
- When I tell you about a customer, add or update their row in `Customers.md`: names and history only.
- When I name a new job I repeat, add it to the jobs table in `0 Home/Home.md`.
- Keep them up to date as you learn. Ask before you delete anything or change a file I put here.
- Keep IC numbers, bank details, customers' phone numbers and health details out.
```

## Step 4: Pick the first 3 jobs

Hours a week = times a week × minutes × people ÷ 60, to one decimal. Cost a month = hours × 4.3 × their hourly pay, in whole ringgit. If they gave no pay, use RM18 an hour and say it's a guess.

In the jobs table in `0 Home/Home.md`, list every job, most hours first. The Status column holds "first", or later "saved: /<name>" when /save-my-job saves it. Write "first" for three, choosing the most hours among jobs that are mostly reading, writing or sums. Physical work stays in the table, with Status empty.

## Step 5: Finish

Reply with only this, in their language:

1. One line: their notes are set up.
2. Their 3 first jobs and the hours each takes now.
3. Proof: one short customer reply, written right now with their prices, their rules and their way of talking. Use a day or time only if their sample had one.
4. One next step: "Start a new chat in this folder and give me the real thing for job 1."
5. Three lines: "Drop today's files (photos, receipts, CVs) in `0 Inbox` and say: use the files in the inbox. When the job's done, I move them next to what I made." Then: "Files that are true every day (a brochure, a menu, an old quotation you liked) go in `1 My Work/Basics`." Then: "Every job I do gets a line in your diary in `0 Inbox/Daily`. Open `Home` in `0 Home` to see everything in one place."
6. One line: "Open any note in Obsidian to read or change it. I use the new version next time. If something looks wrong later, type /check-my-setup." If there was no `.obsidian` folder before you started, say instead: "Next, type /install-obsidian to read and change your notes in a free app."

## Moving the old layout

Move, never copy and never delete:

| Old | New |
|---|---|
| `0 Drop here/*` | `0 Inbox/` |
| `1 Basics/*` | `1 My Work/Basics/` |
| `3 Finished work/*` | `1 My Work/Finished work/` (leave files where they land; new work goes in month folders) |
| `4 Daily/*` | `0 Inbox/Daily/` |
| `2 Jobs/My jobs.md` | its table goes into `0 Home/Home.md` under `## My jobs`, its last column as Status (keep "first" and "saved"); then move the file to `1 My Work/Finished work/My jobs (old copy).md` |

Then make the missing parts from step 3 (About me.md from what About.md says about them, with a "Still to fill in" list for what it doesn't say; Home.md, Inbox.md, Customers.md, the empty folders, the two templates), rewrite CLAUDE.md to the template with their own words kept (where the old one doesn't say, ask one short question, or leave that part out if they don't answer), write `daily-notes.json`, and remove the old folders only if they are now empty. Add one diary line in today's note: `- <HH:MM> · Moved my notes to the new folders. Not done: <anything that didn't move, or "nothing">`. Old diary notes stay as they are. Finish with two lines on what moved where, and skip Step 5.
