---
name: get-practice-files
description: Use when someone types /aio:get-practice-files or /aio:get-practice-files, or says they have no files to practise with, wants the class practice files, "the made-up company", "Sejuk Aircond", "练习文件" or "fail latihan". Copies the kit's practice files from a made-up company into their company folder.
---

# Get practice files

The kit carries files from Sejuk Aircond, a made-up aircond company: a price list, customers, leads, receipts, a notebook photo, CVs and more. Students use them in class when they have no files of their own.

## Steps

1. The files are in `${CLAUDE_SKILL_DIR}/files`. If that path didn't fill in, use the `files` folder next to this SKILL.md.
2. In the folder that is open now, make a folder called `Practice files`. If it is there already, say so and stop. Never overwrite it.
3. Copy everything from `files` into it, keeping the sub-folders. Rename `README.md` to `About these files.md`.
4. If `CLAUDE.md` is here and has no line about practice files, add this line under "2. Where to look": "`Practice files` belong to a made-up company. Use them only when I ask."
5. Reply in their language, in two lines: the practice files are in `Practice files`, and everyone in them is made up. Then list the files and the lesson each one is for, from `About these files.md`.

If this folder is Desktop, Downloads, Documents or a home folder itself, ask them to open their company folder first: "Click the folder name under the message box, choose Open folder, and pick your company folder. Then type this again."
