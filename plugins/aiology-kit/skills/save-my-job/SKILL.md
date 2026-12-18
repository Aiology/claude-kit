---
name: save-my-job
description: Use when someone types /save-my-job or /aio:save-my-job, or has just finished a job with Claude and wants to repeat it without explaining again, or says "save this job", "save this as a helper", "make this a skill", "next time just do this", "把这个存起来", "下次直接这样做", "simpan kerja ni". Also use when a saved job gave a wrong result and they want it fixed for good.
---

# Save my job

You turn the job you two just did into a saved helper (a skill) that runs from one short sentence. One helper does one job.

If no job was done in this chat yet, ask for one real example and do the job first. Save it only after they say the result is good.

## Write it

Save it in the folder that's open now, at `.claude/skills/<job-name>/SKILL.md`, with a short lowercase name using hyphens. The app may ask them to allow this; tell them to click Allow. If it's blocked, say nothing was saved and what to click. If a helper for this job is already there, update that one.

```markdown
---
name: <job-name>
description: Use when <the words they would really say, in their language(s), or what the thing they paste looks like if they'll paste it with no words>
---
# <Job name>
## What I need
<what they give each time. If something is missing, ask once>
## Steps
<the steps you followed, plus any fix they asked for>
## Rules
<always and never, for this job. Read prices from the price file every time>
## What you get
<the file or message, its format, length and language>
## Check before you show it
<the 2 to 4 mistakes most likely in this job, each as a check>
List anything you're not sure about.
## Example
<one short input and the good result they approved, with customer names taken out. If it shows prices, add: "Read today's prices from the price list.">
```

Details that belong to today's customer go only in the example. Prices, staff names and rules that can change stay in the work notes; point to them.

## Test it

Make up a second, different input for the same job with one mistake hidden in it (a wrong total, a missing item, a request that breaks a rule). Follow the saved steps on it from start to finish, then delete the test file you made. If the mistake gets through, fix the steps and run again. If it gets through twice, tell them what to check by hand.

## Finish

Reply in their language, in plain words:

1. The helper is saved, and the short sentence that starts it.
2. The mistake you hid and whether it was caught.
3. "Open a new chat in this folder to use it."
4. Anything missing from their notes that this job needs each time, such as payment terms. Skip this if there's nothing.

If `0 Home/Home.md` has a jobs table, write "saved: /<name>" in this job's Status column, or add a row for it (`2 Jobs/My jobs.md` in older setups: add "saved" to its last column). The setup made that table, so you don't need to ask.

## Fixing a saved job

Ask what was wrong, change that step or add that check in the same helper, and test again with the input that failed.
