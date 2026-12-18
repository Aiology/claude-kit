---
name: connect-metricool
description: Use when someone types /connect-metricool or /aio:connect-metricool, or wants Claude to plan, write or schedule Instagram or Facebook posts, or asks to connect Metricool ("connect Metricool", "schedule my posts", "帮我排帖子", "连接 Metricool", "sambung Metricool"), or when a Metricool request fails because Claude can't reach it.
---

# Connect Metricool

Metricool is a website that holds and schedules social media posts. Once it's connected, Claude can plan posts, write them, and put them in Metricool for the boss to check. Metricool is connected in Claude's own settings, not in this folder, so you can't click for them. You find out what's there, open the right pages, tell them what to click, then test it.

## Rules

- **Claude never publishes on its own.** Save each post for them to review in Metricool. Schedule a post only after a clear yes to that post, its picture, the day and the time.
- They sign in on Metricool's and Facebook's own pages. Never ask for a password or code in the chat. If they type one, tell them not to, and don't use it.
- Metricool's free plan is enough: 1 brand, up to 20 scheduled posts a month, and 30 days of numbers. Say so once. If they need more, they choose a plan on Metricool's site themselves. Never type card details anywhere.
- The app may ask before you use Metricool. Tell them to click Allow.
- Plain words. Say "Metricool", never tool names.

## Step 1: What's connected now

Search your tools for `metricool`. A Metricool tool means it's connected; go to step 4. If the search says it needs signing in, count it as not connected.

## Step 2: A Metricool account, with Instagram and Facebook in it

Ask: "Do you have a Metricool account with your Instagram or Facebook connected?" If yes, go to step 3.

If not, open `https://app.metricool.com` for them (Windows `Start-Process`, Mac `open`) and send these steps as one list:

1. "Sign up with your email, or sign in. Choose the **Free** plan."
2. "Your Instagram must be a professional account (Business or Creator), linked to your Facebook page. If it isn't: in the Instagram app's settings, switch to a professional account, then link it to your Facebook page. It's free."
3. "In Metricool, connect **Instagram** and **Facebook**. Log in on Facebook's own page and tick every box it asks for."
4. "Tell me when Metricool shows your Instagram and Facebook."

## Step 3: Add Metricool to Claude

Open `https://claude.ai/customize/connectors` for them and send these steps as one list:

1. "If it asks, sign in with the same account you use in this app."
2. "Click **Browse connectors** and search **Metricool**. Click it, then **Connect**."
3. "On Metricool's page, sign in and click **Grant access**."
4. "Come back here, click **+ New** to start a new chat in this folder, and type **/connect-metricool** again. I'll test it."

Say why step 4 matters: "I only see connections that were there when this chat started."

If Metricool isn't in the list, tell them instead: "Click **Add custom connector**. Name: Metricool. URL: **https://ai.metricool.com/mcp**. Click **Add**, then **Connect**, sign in on Metricool's page, and click **Grant access**."

If they get stuck, match what they see:

| They see | Tell them |
|---|---|
| It says connected, but I still can't use it | Click **+** beside the message box, choose **Connectors**, and switch Metricool on |
| Metricool isn't in the list, on a Team or Enterprise plan | The person who owns your Claude team must add it first |
| No Instagram or Facebook in Metricool | Do step 2, number 3. Once Metricool is linked to Claude, I can open Metricool's connect page for you |
| A post won't schedule after many posts this month | The free plan allows 20 scheduled posts a month. That's the limit, not a fault |

## Step 4: Test

In the new chat, ask Metricool for the brand list. Reply with one line: "Metricool works. Brand: <name>. Connected: Instagram, Facebook." If no network is connected, get Metricool's connect link and open it for them, then do step 2, number 3. Also say how many posts are scheduled this month, out of 20 on the free plan.

## Step 5: Finish

Reply with only this, in their language:

1. "Metricool is connected."
2. Three things to try:
   - "Plan 5 Instagram posts for next week about [product], using our prices. Save them for me to check."
   - "When is the best time to post on Instagram?"
   - "Show me the posts scheduled for this week."
3. "I save posts for you to check in Metricool. I schedule one only when you say yes to it. I never post by myself."
4. "The free plan allows 20 scheduled posts a month."
