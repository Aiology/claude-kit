"""Build dist/My Company.zip: a company folder with the kit's skills and the practice files inside.

Students unzip it, rename it to their company and open it in Claude's Code tab.
The skills then run as plain /names, such as /set-me-up.
Run: python3 make-starter.py
"""
import pathlib, zipfile

ROOT = pathlib.Path(__file__).resolve().parent
SKILLS = ROOT / "plugins/aiology-kit/skills"
PRACTICE = SKILLS / "get-practice-files/files"
OUT = ROOT / "dist/My Company.zip"

START = """START HERE

1. Rename this folder to your company's name.
2. Open the Claude app and click Code.
3. Open this folder.
4. Type /set-me-up and answer the questions.

Other things you can type:
  /check-my-setup     when something isn't working
  /install-obsidian   gets the free app for reading your notes
  /connect-google     links your Gmail, calendar and Google Drive
  /set-up-my-phone    use Claude from your phone
  /save-my-job        after a job went well, so you can repeat it

For video and voice:
  /install-video-tools   /install-voice-tools   /copy-my-voice
  /free-voice   free English voiceovers, no key needed
  /record-my-meeting   writes down a meeting as it happens, then the minutes
  /record-my-meeting   writes down a meeting as it happens, then the minutes

More apps:
  /install-artcraft    free apps to open the Word, Excel and picture files
  /connect-whatsapp    WhatsApp on a spare number (you say yes to every message)
  /connect-metricool   plan and schedule your Instagram and Facebook posts

Practice files: a made-up company, for when you have no files of your own.

------------------------------------------------------------

从这里开始

1. 把这个文件夹改成你公司的名字。
2. 打开 Claude 桌面版，按 Code。
3. 打开这个文件夹。
4. 输入 /set-me-up，然后回答问题。

其他指令：
  /check-my-setup     哪里不对的时候
  /install-obsidian   安装免费的笔记软件
  /connect-google     连接 Gmail、Google 日历和 Google Drive
  /set-up-my-phone    用手机使用 Claude
  /save-my-job        工作做得好，存起来下次再用

视频和声音：
  /install-video-tools   /install-voice-tools   /copy-my-voice
  /free-voice   免费英文读稿，不用 key
  /record-my-meeting   录会议，写下文字和会议记录
  /record-my-meeting   录会议，写下文字和会议记录

其他软件：
  /install-artcraft    免费软件，打开 Word、Excel 和图片
  /connect-whatsapp    用备用号码连接 WhatsApp（每条信息你同意才发）
  /connect-metricool   安排 Instagram 和 Facebook 帖子

Practice files：一家虚构的公司，没有自己的文件时用来练习。
"""

def main():
    OUT.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
        # No top folder: Windows "Extract All" already makes one named after the zip.
        z.writestr("START HERE.txt", START.replace("\n", "\r\n").encode("utf-8-sig"))
        for f in sorted(SKILLS.rglob("*")):
            if f.is_file() and "get-practice-files" not in f.parts:
                arc = ".claude/skills/" + f.relative_to(SKILLS).as_posix()
                if f.suffix == ".md":
                    # in the folder the skills run as plain /names
                    z.writestr(arc, f.read_text(encoding="utf-8").replace("/aio:", "/"))
                else:
                    z.write(f, arc)
        for f in sorted(PRACTICE.rglob("*")):
            if f.is_file():
                name = "About these files.md" if f.name == "README.md" else f.relative_to(PRACTICE).as_posix()
                z.write(f, "Practice files/" + name)
    with zipfile.ZipFile(OUT) as z:
        names = z.namelist()
    print(f"{OUT} ({OUT.stat().st_size // 1024} KB, {len(names)} files)")
    for n in names:
        print("  " + n)

if __name__ == "__main__":
    main()
