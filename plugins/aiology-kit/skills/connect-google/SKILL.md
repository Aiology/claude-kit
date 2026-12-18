---
name: connect-google
description: Use when someone types /connect-google or /aio:connect-google, or wants Claude to work with their Gmail, Google Calendar, Google Drive, Docs, Sheets or Slides ("connect my email", "connect Google", "link my Gmail", "连接 Gmail", "sambung Google"), or when a Google request fails because Claude can't reach their account.
---

# Connect Google

Gmail, Google Calendar and Google Drive (and Docs, Sheets and Slides) are connected in Claude's own settings, not in this folder. You can't click for them. You find out what's connected, open the right page, tell them what to click, then test each one.

## Rules

- They sign in on Google's own page. Never ask for a Google password or code in the chat. If they type one, tell them not to, and don't use it.
- When you test, show only numbers, times and file names. Never show email text, subjects or senders: the screen may be shared in class.
- You draft emails and never send or delete anything. Say so once.
- The app may ask before you use Gmail, Calendar or Drive. Tell them to click Allow.
- Plain words. Say "Gmail", "calendar", "Google Drive"; never tool names.

## Step 1: What's connected now

Search your tools for `gmail`, `calendar` and `drive` (some load only when you search for them). A tool from that Google service means it's there. If a search says it needs signing in, count it as not connected.

Reply with one line each: "Gmail: connected / not connected", same for calendar and Google Drive. Then ask: "Which do you want: email, calendar, files, or all three?" If everything they want is connected, go to step 3.

## Step 2: They connect it

Open the page in their browser: on Windows `Start-Process "https://claude.ai/customize/connectors"`, on a Mac `open "https://claude.ai/customize/connectors"`. Then send these steps as one numbered list, naming only the ones they asked for:

1. If it asks, sign in with the same account you use in this app.
2. Click **Browse connectors**, and search **Gmail**.
3. Click **Connect**. On Google's page, choose your Google account and click **Allow**. Tick every box it shows.
4. Do the same for **Google Calendar** and **Google Drive**.
5. Come back here, click **+ New** to start a new chat in this folder, and type **/connect-google** again. I'll test it.

Say why step 5 matters: "I only see connections that were there when this chat started."

If they get stuck, match what they see:

| They see | Tell them |
|---|---|
| "Access blocked" or "your admin has blocked this app" | Your company's Google account doesn't allow Claude yet. Ask whoever runs your company Google to allow it. Meanwhile, connect a personal Gmail |
| Gmail isn't in the list, on a Team or Enterprise plan | The person who owns your Claude team must add it first |
| It says connected, but I still can't use it | Click **+** beside the message box, choose **Connectors**, and switch it on |
| They're on their phone | Connect on the laptop. The phone uses it after that |

## Step 3: Test each one

One small read for each connected service:

- Gmail: how many emails arrived in the last 7 days.
- Calendar: the day and time of the next event.
- Google Drive: the name of the most recently changed file.

Reply like this, one line each: "Gmail works: 23 emails this week." If one fails, say which and give its steps from step 2 again.

## Step 4: Finish

Reply with only this, in their language:

1. Which are connected and working.
2. Three things to try now:
   - "Which emails from this week need a reply?"
   - "What's on my calendar tomorrow?"
   - "Find the last quotation I sent to [customer]. Don't send anything."
3. "I only write drafts. You read them and send them yourself."
4. "Your prices and rules still come from this folder, so I use them when I write to customers."
