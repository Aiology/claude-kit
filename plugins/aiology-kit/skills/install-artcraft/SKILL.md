---
name: install-artcraft
description: Use when someone types /install-artcraft or /aio:install-artcraft, or wants free apps to open and change the Word, Excel, picture or PDF files Claude makes (the quotation, receipt and ad picture examples from class), or asks to install WordCraft, GridCraft, PhotoCraft, PdfCraft or ArtCraft ("帮我装 WordCraft", "免费的 Word", "pasang ArtCraft").
---

# Install the ArtCraft apps

Claude makes the files itself: Word files for quotations, Excel files for receipts and bills, pictures for ads. The ArtCraft apps are free apps to open those files and change them by hand. You ask which apps they want, install them, check each file before it runs, and open the apps.

| App | Like | Used in class for |
|---|---|---|
| WordCraft | Word | Quotations and letters |
| GridCraft | Excel | Receipts and bills |
| PhotoCraft | Photoshop | Pictures for ads |
| PdfCraft (optional) | Acrobat | Reading and signing PDFs |

## Rules for this install

- Get them only from the ArtCraft team's own GitHub pages: `storytold/wordcraft`, `storytold/gridcraft`, `storytold/photocraft`, `storytold/pdfcraft`. Never from another website.
- Find the newest files at run time. Never use a version number from memory.
- Before you download, say each file name, that it comes from the ArtCraft team's GitHub page, and its size in MB. Ask "OK?" and wait for yes.
- Check every file's fingerprint (SHA-256) before you run it. If it doesn't match, delete it and don't run it.
- Tell them once: "The app will ask to allow each step. Click Allow."
- A Mac may ask for the laptop password in its own box: they type it there. Never ask for a password in the chat, and don't use one typed there.
- Plain words. Don't show the commands unless they ask.
- If a step fails, try once more. If it fails again, stop and give them one line to show the trainer: the step and the error.

## Step 1: Be honest first

Say this, in their language:

"These apps are free and new. They're early versions, so they can get a file wrong. Keep a copy of every file, and check it before you send it. If you already have Word, Excel or Photoshop, you can keep using those. You don't need these."

If you can see they have Office or Photoshop already (Windows: `Test-Path "HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\WINWORD.EXE"`, same for `EXCEL.EXE` and `Photoshop.exe`; Mac: `/Applications/Microsoft Word.app`, `Microsoft Excel.app`, or an `Adobe Photoshop` folder in `/Applications`), name them: "You already have Word and Excel."

## Step 2: Ask which ones, and check what's there

Ask: "Which do you want? 1 WordCraft (like Word), 2 GridCraft (like Excel), 3 PhotoCraft (like Photoshop), 4 PdfCraft (for PDFs). Say the numbers, or 'all'."

For each one they pick, check if it's installed (`<App>` is WordCraft, GridCraft, PhotoCraft or PdfCraft):

- Windows: a folder `$env:LOCALAPPDATA\Programs\ArtCraft\<App>` or `$env:ProgramFiles\ArtCraft\<App>` with an `.exe` in it.
- Mac: `/Applications/<App>.app` or `~/Applications/<App>.app`.

Skip the ones already there and say so: "PhotoCraft is already on your laptop."

## Step 3: Find the files and ask

For each app still needed, read `https://api.github.com/repos/storytold/<app in small letters>/releases/latest` and take two files from `assets`:

- Windows on a normal laptop: the name ending `-windows-x64.msi`. On an ARM laptop (`$env:PROCESSOR_ARCHITECTURE` is `ARM64`): `-windows-arm64.msi`.
- Mac: the name ending `-macos-universal.dmg`.
- Always: `SHA256SUMS.txt`.

Say one line per app with the real name and size, then ask: "I'll download these from the ArtCraft team's GitHub page: wordcraft-0.21.0-windows-x64.msi (130 MB), gridcraft-0.20.0-windows-x64.msi (48 MB). OK?" Wait for yes.

## Step 4: Download and check

Put the files in a new empty folder: Windows `$env:TEMP\artcraft-setup`, Mac `/tmp/artcraft-setup`. Download each installer and its app's `SHA256SUMS.txt` with `curl -L -o` (Windows: `curl.exe`).

Check the fingerprint. Find the line in `SHA256SUMS.txt` that ends with the exact file name, and compare its first word with:

- Windows: `(Get-FileHash <file> -Algorithm SHA256).Hash.ToLower()`
- Mac: `shasum -a 256 <file>`

They must match exactly. On Windows also check `(Get-AuthenticodeSignature <file>).Status` says `Valid`. If either check fails, delete the file, download it once more and check again. If it fails twice, stop: "The file didn't pass the safety check, so I didn't install it."

Tell them: "Checked. This is the real file from the ArtCraft team."

## Step 5: Install

**Windows**, for each checked `.msi`:

```
Start-Process msiexec.exe -ArgumentList '/i', "`"<file>`"", '/passive', '/norestart' -Wait
```

This installs for their account only, with no admin box. If it fails, open the checked file for them instead (`Start-Process "<file>"`) and say "Click Next until it finishes."

The files are signed, so Windows may show no warning at all. If a blue box says **Windows protected your PC**, say: "Click **More info** and tell me the App name it shows." Only if that is the exact file you just checked, say: "This is the file I checked. Click **Run anyway**." If the name is different, tell them to click **Don't run**, and stop.

**Mac**, for each checked `.dmg`:

```
hdiutil attach "<file>" -nobrowse -quiet -mountpoint /tmp/artcraft-dmg
cp -R /tmp/artcraft-dmg/*.app /Applications/ || cp -R /tmp/artcraft-dmg/*.app ~/Applications/
hdiutil detach /tmp/artcraft-dmg -quiet
```

The Mac apps are signed and checked by Apple, so they open normally.

Then delete the setup folder from step 4.

## Step 6: Check it worked, and open them

Run the check from step 2 again for each app. Then open each one once:

- Windows: `Start-Process` the `.exe` in the app's folder (the one named after the app, not a `-cli` one).
- Mac: `open -a <App>`

## Step 7: Finish

Reply with only this, in their language:

1. Which apps are installed and open.
2. "I make the files. These apps are for opening and changing them. Ask me, for example: Make a quotation for [customer] in Word. Then open it in WordCraft to check."
3. "To open a file in one of these apps: right-click the file, choose **Open with**, then the app." (Mac: "right-click, **Open With**.")
4. "These are early versions. Keep a copy of every file, and check every price and total before you send it."
5. "Your customer can open the files in Word or Excel as normal."
