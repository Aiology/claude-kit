---
name: update-my-tools
description: Use when someone types /update-my-tools or /aio:update-my-tools, when a scheduled job asks to update their tools, or when they ask to update HyperFrames, the video tools, Node.js, FFmpeg or Obsidian, or to check whether their class tools are out of date ("帮我更新工具", "kemas kini tools").
---

# Update my tools

The class tools get new versions every few weeks. You update only what is already on this laptop, check it still works, and say in a few lines what changed. You never install anything new here: for that, the person types the install skill from class.

This often runs as a scheduled job with nobody watching. So don't ask questions in the middle. Do the steps, then report.

## Rules

- Update only what step 1 finds. Never install a tool that isn't there.
- Only from the official places below, the same ones the install skills use.
- Never ask for a password. If an update needs one (a Mac box asking for the laptop password), skip it and say so in the report.
- If an update fails, try it once more. If it fails again, leave the old version, and put the step and the error in the report.
- Don't touch the free voice tool in `~/.aio/free-voice`: its version is fixed on purpose.
- Don't touch WhatsApp (GOWA): an update can break the link to the phone. Leave it for the trainer.
- Plain words in the report. Don't show the commands unless they ask.

**Windows: run the commands in PowerShell, and start every command with this line**, so a tool updated a minute ago is found:

```
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
```

## Step 1: What's on this laptop

Note the version of each one that answers. Skip the ones that don't.

| Tool | How to check | Used for |
|---|---|---|
| Node.js | `node --version` | Video, voice, meeting notes |
| FFmpeg | `ffmpeg -version` (first line) | Video, meeting notes |
| HyperFrames | a folder starting with `hyperframes` in `~/.claude/skills` (Windows: `$HOME\.claude\skills`) | Video |
| Obsidian | Windows: `winget list --id Obsidian.Obsidian -e`. Mac: `/Applications/Obsidian.app` | Reading your notes |

If none of them is there, say: "None of the class tools are on this laptop yet, so there's nothing to update." Stop.

## Step 2: Update

Windows:

- Node.js: only if `node --version` is older than 22.19. Its update makes Windows ask "Do you want to allow this app to make changes?", which stops a timed job. So if nobody is watching, skip it and put in the report: "Node.js needs an update. Type /update-my-tools while you're at the laptop and click Yes when Windows asks." If they're watching, tell them to click Yes, then run `winget upgrade --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements`.
- FFmpeg: `winget upgrade --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements`
- Obsidian: `winget upgrade --id Obsidian.Obsidian -e --accept-source-agreements --accept-package-agreements`

Mac, only if `brew` works:

- FFmpeg: `brew upgrade ffmpeg`. Node.js: `brew upgrade node`, only if it's older than 22.19
- Obsidian: `brew upgrade --cask obsidian`

If `brew` isn't there on a Mac, skip these and put in the report: "Node.js, FFmpeg and Obsidian weren't updated, because Homebrew isn't on this Mac."

winget saying "No available upgrade found" or "No newer package versions" means it's already the newest. That isn't an error.

HyperFrames, on both:

1. `npx -y hyperframes@latest skills update`
2. `npx -y hyperframes@latest browser ensure`

## Step 3: Check it still works

- Run the step 1 checks again and note the new versions.
- If HyperFrames is there: `npx -y hyperframes@latest doctor --json`. It's fine when the checks named Node.js, FFmpeg, FFprobe and Chrome all have `"ok": true`. Ignore the optional ones.

## Step 4: Report

Reply with only this, in their language:

1. **Updated:** each tool with its old and new version, for example "HyperFrames skills: updated. Node.js: 22.19 to 22.21."
2. **Already the newest:** the names, in one line.
3. **Not done:** anything skipped or failed, with one line to show the trainer.
4. Only if HyperFrames was updated: "Start a new chat before you make your next video, so Claude reads the new video skills."
5. One line: "Our ArtCraft apps don't update here. To get their newest version, type /install-artcraft."

If the folder has a `0 Inbox/Daily` folder (`4 Daily` in older setups), add one line to today's note there (`YYYY-MM-DD.md`; make it from `_templates/Daily note.md` if it isn't there), under `## Done today` when that heading is there: `HH:MM · Updated my tools: <what changed>. Not done: <what failed, or nothing>`.
