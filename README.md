# Claude Kit

Skills that set Claude up for your work (your business, your team or just you), and install the tools for the class examples. You type each one in Claude's message box, starting with `/`.

| Type this | When |
|---|---|
| `/install-obsidian` | First. Gets Obsidian, a free app for reading and changing your notes |
| `/set-me-up` | Next. Claude asks 8 easy questions and learns your work |
| `/connect-google` | Links your Gmail, Google Calendar and Google Drive, then tests each one |
| `/set-up-my-phone` | Lets your phone control Claude on this laptop, and makes a copy of your notes for Claude chat when the laptop is off |
| `/check-my-setup` | Whenever something isn't working. Claude checks 10 things and fixes them when you say yes |
| `/save-my-job` | After a job goes well, so you can repeat it with one line |
| `/get-practice-files` | Copies files from a made-up company into your folder, so you can practise without your own |
| `/install-video-tools` | Installs what Claude needs to make videos (Node.js, FFmpeg, HyperFrames) and checks it works |
| `/install-voice-tools` | Sets up Mistral voice: Node.js and your own Mistral key, then plays a test |
| `/copy-my-voice` | Copies your own voice from a 30-second recording and reads your scripts in it |
| `/free-voice` | Free voiceovers on your laptop with Kokoro: no key, no cost. Ready-made English voices, not your own |
| `/record-my-meeting` | Records a meeting through the laptop mic, writes the words down as it goes, then the minutes and to-dos. With your Mistral key (about RM1 an hour, best for mixed languages), or free on your laptop with no key (one language per meeting) |
| `/update-my-tools` | Updates the class tools already on your laptop (HyperFrames, FFmpeg, Obsidian) and says what changed. Set it as a weekly timed job |
| `/install-artcraft` | Installs free apps to open and change the files Claude makes: WordCraft (like Word), GridCraft (like Excel), PhotoCraft (like Photoshop), PdfCraft. Early versions: check files before you send them |
| `/connect-whatsapp` | Links a spare WhatsApp number (with GOWA, not made by WhatsApp), so Claude drafts replies, follows up missed calls and starts calls, each only after your yes |
| `/connect-metricool` | Connects Metricool, so Claude plans your Instagram and Facebook posts and saves them for you to check. Free plan: 20 scheduled posts a month |

You need the Claude desktop app and a paid Claude plan. You don't need a GitHub account.

## Get started (class way)

**1. Add the kit (once).**
1. Open [claude.ai/customize/plugins](https://claude.ai/customize/plugins) and sign in.
2. Click **Add**, then **Add marketplace**, and paste `Aiology/claude-kit`.
3. Find **aio** and click **Add**.

**2. Make your work folder.** In Documents, make a new folder named after your business, your team or yourself.

**3. Open it in Claude.** Open the Claude desktop app, click **Code**, choose **Local**, then **Open folder**, and pick that folder.

**4. Type `/install-obsidian`**, then open the same folder in Obsidian.

**5. Type `/set-me-up`** and answer the questions. Your notes appear in Obsidian as you go.

Type `/` in the message box to see every skill in the kit. In the list they show as `aio:set-me-up` and so on; typing the short name works too. Only if Claude says it doesn't know `/set-me-up`, type `/aio:set-me-up`.

## Or use the starter folder

The trainer can also hand out **My Company.zip**: a folder with the skills and the practice files already inside, where the skills run as plain names such as `/set-me-up`. Windows: right-click it, then **Extract All**. Mac: double-click it. Rename the folder to your company and open it in Claude's **Code** tab.

## Stay safe

- Keep IC numbers, bank details and customers' phone numbers out.
- Claude drafts. You check, and you send.
- Never type a password into the chat. If your laptop asks for one during an install, type it in the laptop's own box. Sign in to Google only on Google's own page.
- Your Mistral key goes in a file on your laptop (`.mistral-key` in your home folder), never in a chat.
- Only copy your own voice, or a voice you have written permission for.
- Tell everyone in a meeting before you record it.
- WhatsApp can block a number that uses an unofficial app like GOWA. Use a spare number, never your main one. Record a call only when everyone agrees.
- Only add skills from people you trust.

## For the trainer

`python3 make-starter.py` builds `dist/My Company.zip` from `plugins/aiology-kit/skills`, with the practice files from `get-practice-files/files`. In the zip the skills drop the `aio:` in front of their names.

---

## 中文

**开始（上课的方法）**：打开 claude.ai/customize/plugins，按 **Add** → **Add marketplace**，贴上 `Aiology/claude-kit`，再加 **aio**。在 Documents 里开一个新文件夹，用你的生意、团队或自己的名字。打开 Claude 桌面版，按 **Code** → **Local** → **Open folder**，选这个文件夹。先输入 **/install-obsidian**，用 Obsidian 打开同一个文件夹；再输入 **/set-me-up**，然后回答问题，你的笔记会出现在 Obsidian 里。

| 输入 | 什么时候用 |
|---|---|
| `/install-obsidian` | 第一步，安装免费的笔记软件 |
| `/set-me-up` | 第二步，Claude 认识你的工作 |
| `/connect-google` | 连接 Gmail、Google 日历和 Google Drive |
| `/set-up-my-phone` | 用手机控制电脑上的 Claude |
| `/install-video-tools` | 安装做视频的工具 |
| `/install-voice-tools` | 设置 Mistral 声音工具 |
| `/copy-my-voice` | 用你自己的声音读稿 |
| `/free-voice` | 免费读稿（Kokoro，在电脑上运行，只有英文现成声音） |
| `/record-my-meeting` | 用电脑麦克风录会议，边录边写下文字，结束后写会议记录和待办（用 Mistral，每小时约 RM1，适合中英混合；或在电脑上免费转写，不用 key，每场一种语言） |
| `/update-my-tools` | 更新课上装的工具（HyperFrames、FFmpeg、Obsidian），说明改了什么。可设成每周自动跑一次 |
| `/install-artcraft` | 安装免费软件，打开和修改 Claude 做的 Word、Excel 和图片（试用版，发出前要检查） |
| `/connect-whatsapp` | 连接一个备用 WhatsApp 号码，Claude 写回复、跟进未接电话，你同意才发 |
| `/connect-metricool` | 连接 Metricool，Claude 帮你安排 Instagram 和 Facebook 帖子，你检查后才排期 |
| `/check-my-setup` | 哪里不对的时候 |
| `/save-my-job` | 工作做得好，存起来下次再用 |
| `/get-practice-files` | 放一家虚构公司的练习文件进你的文件夹 |

**安全**：不要放身份证号码、银行资料和客户电话。Claude 写草稿，你检查，你来发。不要在对话里输入密码。
