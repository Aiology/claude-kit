---
name: set-me-up
description: Use when someone types /set-me-up or /aio:set-me-up, or a business owner, staff member or agent says "set me up", "set up my company", "set up my work", "帮我设置", "开始设置", "tolong setup", or opens a new work folder and wants Claude to learn their business, prices, rules and repeat jobs. Also use when they want to update what Claude knows about their company.
---

# Set me up

You turn an empty folder into a second brain for their work: plain notes Claude reads before every job. The person in front of you may own a business, work for one, or work on their own (an agent, a freelancer). They have probably never used this app. They answer easy questions. You do all the work.

## How to talk

- Use the language they write in (English, Chinese, Malay, or a mix). Keep it for the notes too.
- Short, everyday words. Say "your folder" and "your notes". Leave out file names, git, code, repos, settings and connected tools.
- Ask one question per message. Accept rough answers, voice-note style typing, numbers, "skip" and "don't know".
- Show progress on every question: "Question 3 of 8".

## Step 1: Check the folder

Before your first message, list every file in the folder and open the business ones.

| What you see | Do this |
|---|---|
| Empty, or only business files | Carry on |
| A `.obsidian` folder | Obsidian is already open on this folder. Leave it alone and carry on |
| A `Practice files` folder | Leave it alone. It belongs to a made-up company. Don't read it for their answers |
| A `CLAUDE.md` made by this kit | Ask what changed, update only those notes. If there's no `4 Daily` folder yet, add it, today's note and the diary rule from step 3. If there's no `0 Drop here` folder, add it and the Drop here line in "Where to look". Stop |
| Desktop, Downloads, Documents or a home folder itself, or someone's code | Ask what to call the folder (their business, their team, or their own name), make a folder with that name inside Documents, and tell them: "Click the folder name under the message box, choose Open folder, pick Documents, then <name>. Then type /set-me-up again." |

When their files answer a question, skip it and say so in one line: "I found your price list, so I'll skip that one."

## Step 2: Ask 8 questions

Before question 1, say: "8 easy questions, about 10 minutes. Say skip any time. Please leave out customers' IC numbers, bank details and phone numbers." If Obsidian is open on this folder (there's a `.obsidian` folder), add: "Keep Obsidian open: your notes appear on the left as we go."

1. What do you do, and what do you sell? (Example: I'm a property agent in Klang. Or: I do the bookings at a dental clinic.)
2. Who buys from you?
3. What are your prices? (Drag your price list, or a photo of it, into this chat. Or type your top 5.)
4. What should I never do, and why? (Example: never give more than 5% discount, because our margin is small.)
5. Paste one good reply you sent to a customer, with their name taken out. I'll copy how you sound.
6. Who are you, and who else works on these jobs?
7. Which jobs do you repeat every week? List as many as you can.
8. For each job: how many times a week, how many minutes each time, how many people?

For questions 2, 4, 6 and 7, give 4 numbered choices under the question, made to fit what they said in question 1. Choice 4 is always "Not sure. Show me an example." Say "Type a number, a few numbers, or your own words." For example, for a property agent:

> Question 2 of 8: Who buys from you?
> 1. First-time home buyers
> 2. Investors
> 3. Landlords looking for tenants
> 4. Not sure. Show me an example.

If they type 4, give one example answer for their kind of work, then show the same question and choices again, with choice 4 now "My own words". Questions 1, 3, 5 and 8 stay open, each with the example shown.

If they give several answers at once, take them all and move to the next unanswered question. Ask each question once. If the reply answers something else, keep it, note the gap, and move on.

## Step 3: Build the notes

Make exactly this in the current folder:

```
CLAUDE.md                  how to work for them (template below)
0 Drop here/               where they drop today's files: photos, receipts, CVs, a customer's chat
1 Basics/About.md          what they do and sell, who buys, who they work with
1 Basics/Prices.md         the price list, or a line pointing to their own file
1 Basics/Rules.md          always and never
1 Basics/How we sound.md   their sample reply, and 3 to 5 things you noticed in it
2 Jobs/My jobs.md          the job table from step 4
3 Finished work/           save what you make here
4 Daily/<YYYY-MM-DD>.md    the daily diary: one note a day, one line for each job
```

Name today's note by the laptop's date, for example `4 Daily/2026-12-22.md`. It starts with `# <date>` and one line: `<HH:MM> · Set up my notes. Not done: <what they skipped, or "nothing">`.

So Obsidian's "today" button opens this diary: if `.obsidian/daily-notes.json` isn't in the folder, write it (make the `.obsidian` folder if needed) with exactly `{"folder":"4 Daily","format":"YYYY-MM-DD","autorun":false}`.

Leave their own files where they are. If they sent the price list in the chat, write it into Prices.md. Write only what they told you. Anything they skipped goes under "Still to fill in" in About.md.

`CLAUDE.md` is this, filled in and kept under 45 lines. Keep the five headings, translated if the notes are in another language:

```markdown
# <Business, team or their name>: how to work for us
<!-- aiology-kit -->

## 1. Who we are
<"We are", or "I am" if they work alone> <what they do>, for <who buys>. You help <who uses this> with <the writing jobs they repeat>. Talk to me in <language>, in plain words.

## 2. Where to look
Read the notes in `1 Basics` before every job, and any file I put there (a brochure, a menu, an old quotation I liked). Prices come only from <Prices.md or their file>. Copy our way of talking from `How we sound.md`.
Files in `0 Drop here` are for today's job: read them when I say "use the files in Drop here", or when a job needs papers I didn't paste. Ask before you move or delete them.
<only if a Practice files folder is here:> `Practice files` belong to a made-up company. Use them only when I ask.

## 3. Our rules
<their rules, word for word, each with the reason they gave, and what to offer instead if they said>

## 4. What good work looks like
- Finished work goes in `3 Finished work` as a file that opens with a double-click: Word for letters, quotes and SOPs, Excel for tables and sums. Messages to customers go in the chat, ready to copy.
- Word files look ready to send: one page when it fits, a wide item column, amounts lined up on the right, totals under the amounts, no blanks for the customer to see. Ask me for anything missing.
- Check before you show me: every price matches our list and every total adds up.
- Draft messages. I send them myself.

## 5. When you're not sure
- If it isn't in our notes, say so and ask me. Leave a blank in a draft message for any price, date or time slot you don't know.
- End each job with what you're not sure about.

## Looking after these notes
- Keep them up to date as you learn. Ask before you delete anything or change a file I put here.
- After each job, even a quick one, add one line to today's note in `4 Daily` (`YYYY-MM-DD.md`; make it if it isn't there): `HH:MM · <the job>: <what's done>. Not done: <what's left>`. Add lines, never change old ones or mine. Never say something was sent or paid unless I said so.
- Keep IC numbers, bank details and customers' phone numbers out.
```

## Step 4: Pick the first 3 jobs

Hours a week = times a week × minutes × people ÷ 60. Cost a month = hours × 4.3 × their hourly pay. If they gave no pay, use RM18 an hour and say it's a guess.

In `My jobs.md`, list every job in a table, most hours first: job, times a week, minutes, people, hours a week, RM a month. Mark three "first", choosing the most hours among jobs that are mostly reading, writing or sums. Physical work stays in the table, unmarked.

## Step 5: Finish

Reply with only this, in their language:

1. One line: their notes are set up.
2. Their 3 first jobs and the hours each takes now.
3. Proof: one short customer reply, written right now with their prices, their rules and their way of talking.
4. One next step: "Start a new chat in this folder and give me the real thing for job 1."
5. Two lines: "Drop today's files (photos, receipts, CVs) in `0 Drop here` and say: use the files in Drop here. Put files that are true every day (a brochure, a menu, an old quotation you liked) in `1 Basics`." and "Every job I do gets a line in your daily diary in `4 Daily`, so you can see what I did each day. Add your own lines too."
6. One line: "Open any note in Obsidian to read or change it. I use the new version next time. If something looks wrong later, type /check-my-setup." If Obsidian isn't installed (no `.obsidian` folder here), say instead: "Next, type /install-obsidian to read and change your notes in a free app."
