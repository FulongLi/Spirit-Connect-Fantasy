#!/usr/bin/env python3
"""Generate the reading pages of a book from its Chinese manuscript.

Reads novels_scripts/<manuscript>/zh_md/NN_标题.md and writes
novels/<slug>/zh_html/ (the text) and novels/<slug>/en_html/ (same file names).
English comes from novels_scripts/<manuscript>/en_md/ (same file names as zh_md).
A chapter that has no English file yet gets a short "translation in progress"
notice instead, so every chapter still has a language twin and the language
switch keeps working while a book is being translated.

It also rewrites the chapter list in novels/<slug>/index.html and fixes the
prev/next links of the copyright page and the shared author's note.

  python3 tools/import_manuscripts.py            # all books below
  python3 tools/import_manuscripts.py mystic-cat # one book
  python3 tools/import_manuscripts.py spacetime-labyrinth

Run tools/check_site.py afterwards.
"""
import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APPLE = "https://books.apple.com/gb/book/darkside-of-the-moon/id6757206984"

BOOKS = {
    "dark-moon": {
        "source": "novels_scripts/月球暗面_V3/zh_md",
        "nav": "dm",
        "offset": 2,  # file number = chapter number + offset (kept from the first edition)
        "front": [
            ("00_书名页与写作说明.html", "版权信息", "Copyright", "copyright"),
            ("01_作者序.html", "作者序", "Author's Note", "keep"),
            ("02_前言：吉姆的自述.html", "前言：吉姆的自述", "Prologue: Jim's Statement", "00"),
        ],
        "en_titles": [
            "Black Water and Awakening", "The Battlefield Beyond the Stone Gate",
            "The Sand Road, the Rice Field, and the Little Girl", "The Blue-Black Sphere", "The Spacetime Well",
            "June the Sixth", "The First to Wake", "The Monday Meeting", "Record One", "The Backup",
            "One Word Missing", "The Replica", "Perigee", "Three Days", "Professor Cross",
            "The Window", "The Application Form", "The Speed Bump", "Three and a Half Days", "Full Sun",
            "My Guess", "The Rice Field", "Not Finished Yet", "Two Knocks", "Eleven Lamps",
        ],
        "en_extra": f'<p>An earlier English edition of this book is available on <a href="{APPLE}">Apple Books</a>. It follows the previous version of the story and differs from the text on this site.</p>',
        "copyright_extra": {
            "zh": "<p>本站正文为 2026 年新版阅读稿，与已出版的英文电子版内容不同。</p>",
            "en": "<p>The text on this site is the 2026 revised reading draft. It differs from the published English e-book.</p>",
        },
    },
    "whale-fall": {
        "source": "novels_scripts/巨鲸陨落_V2/zh_md",
        "nav": "wf",
        "offset": 0,
        "front": [
            ("00_书名页与写作说明.html", "版权信息", "Copyright", "copyright"),
            ("作者序.html", "作者序", "Author's Note", "keep"),
        ],
        "en_titles": [
            "Countdown", "The Route Runner", "The Mechs", "People Without a Sea",
            "A Mountain Not on the Map", "The Sea Falls from the Sky", "The Ward", "The Sea Inside",
            "Quiet", "The War Tower", "The Fifth Planet", "The Vault Below", "The Fourth Patch",
            "Visiting Hours", "The Water Dome", "The Gate", "Six Portions", "The Rope",
            "The One Who Listens to the Sea", "The Twelfth Line", "The Sea", "A Short Rest", "One",
            "Many Cities",
        ],
    },
    "mystic-cat": {
        "source": "novels_scripts/灵猫_V1/zh_md",
        "nav": "wf",
        "offset": 0,
        "front": [
            ("00_书名页与写作说明.html", "版权信息", "Copyright", "copyright"),
            ("作者序.html", "作者序", "Author's Note", "keep"),
        ],
        "new_copyright": {
            "zh": ["书名：灵猫", "作者：李富龙", "版本：网络阅读稿（尚未正式出版）", "© 2026 李富龙", "版权所有，侵权必究。",
                   "未经作者书面许可，不得以任何形式复制、转载或传播本书内容。"],
            "en": ["Title: Mystic Cat", "Author: Fulong Li", "Edition: online reading draft (not yet formally published)",
                   "© 2026 Fulong Li", "All rights reserved.",
                   "No part of this book may be reproduced, distributed, or transmitted in any form without the author's written permission."],
        },
        "en_titles": [
            "Paper", "The New Student", "Six Hundred and Twelve Pages", "The Empty Bell", "The Other Party",
            "Left", "The Bridge", "Empty", "Written All Over", "The Small Ones", "Dark Inside the Hive",
            "Eleven Marks", "The Upright Road", "The One Who Reads", "The Tree by the Well", "Looking Back",
            "A Stranger's Face", "Half Each", "What Is in the Book", "Sand", "Bell Duty", "Something Missing",
            "Leaving", "A Little Lower", "One Circle", "At the Foot of the North Wall",
        ],
    },
    "spacetime-labyrinth": {
        "source": "novels_scripts/时空迷宫_V1/zh_md",
        "nav": "wf",
        "offset": 0,
        "front": [
            ("00_书名页与写作说明.html", "版权信息", "Copyright", "copyright"),
            ("作者序.html", "作者序", "Author's Note", "keep"),
        ],
        "new_copyright": {
            "zh": ["书名：时空迷宫", "作者：李富龙", "版本：网络阅读稿（尚未正式出版）", "© 2026 李富龙", "版权所有，侵权必究。",
                   "未经作者书面许可，不得以任何形式复制、转载或传播本书内容。"],
            "en": ["Title: Spacetime Labyrinth", "Author: Fulong Li", "Edition: online reading draft (not yet formally published)",
                   "© 2026 Fulong Li", "All rights reserved.",
                   "No part of this book may be reproduced, distributed, or transmitted in any form without the author's written permission."],
        },
        "en_titles": [
            "Late", "That Road", "The Round Hall", "Gunfire", "The Second Time", "Many Times",
            "Counting Seats", "One More Look", "Headache", "A-Wan", "The Empty Seat", "Late",
            "Under the Brim", "One Minute Short", "How Many Promises", "The Crossroads", "The Speech",
            "No More Hurrying", "The Last Afternoon", "What Time Is It Now", "The Last Sentence",
            "Streetlamps", "What Time Is It",
        ],
    },
}

WORDS = {"zh": ("上一章", "目录", "下一章"), "en": ("Previous", "Index", "Next")}
PENDING = (
    "<p>The English translation of this edition is in progress.</p>\n"
    "<p>This chapter is available in Chinese for now. Use the 中文 button at the top of the page to read it.</p>"
)


def nav(style, lang, prev, nxt):
    p, i, n = WORDS[lang]
    if style == "dm":
        a = f'<a href="{prev}">{p}</a>' if prev else f'<span class="disabled">{p}</span>'
        b = f'<a href="{nxt}">{n}</a>' if nxt else f'<span class="disabled">{n}</span>'
        return f'<nav class="chapter-nav">\n{a}\n<a href="../index.html">{i}</a>\n{b}\n</nav>'
    a = f'<span><a href="{prev}">{p}</a></span>' if prev else "<span>&nbsp;</span>"
    b = f'<span><a href="{nxt}">{n}</a></span>' if nxt else "<span>&nbsp;</span>"
    return f'<nav class="nav">{a}<span><a href="../index.html">{i}</a></span>{b}</nav>'


def page(lang, title, body, navhtml):
    return (
        f'<!doctype html>\n<html lang="{"zh-CN" if lang == "zh" else "en"}">\n<head>\n'
        '  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n'
        f"  <title>{html.escape(title, quote=False)}</title>\n"
        '  <link rel="stylesheet" href="../assets/style.css">\n</head>\n<body><main>\n'
        f"<h1>{html.escape(title, quote=False)}</h1>\n{body}\n{navhtml}\n"
        '</main><script src="../assets/reader.js"></script>\n</body>\n</html>\n'
    )


def paragraphs(md):
    blocks = [b.strip() for b in md.strip().split("\n\n")]
    assert blocks[0].startswith("# "), blocks[0][:30]
    out = []
    for b in blocks[1:]:
        if not b:
            continue
        b = re.sub(r"^#{2,}\s*", "", b)  # section labels inside a chapter are plain lines on the site
        assert "*" not in b, f"unconverted emphasis: {b[:40]}"
        out.append("<p>" + html.escape(b, quote=False) + "</p>")
    return "\n".join(out)


def build(slug):
    cfg = BOOKS[slug]
    book = ROOT / "novels" / slug
    src = ROOT / cfg["source"]
    mds = {p.name[:2]: p for p in sorted(src.glob("*.md"))}
    en_mds = {p.name[:2]: p for p in sorted((src.parent / "en_md").glob("*.md"))}
    chapters = sorted(k for k in mds if k != "00" or not any(f[3] == "00" for f in cfg["front"]))
    assert len(chapters) == len(cfg["en_titles"]), (slug, len(chapters), len(cfg["en_titles"]))

    # (file, zh title, en title, display number, kind)
    items = [(f, zh, en, "", kind) for f, zh, en, kind in cfg["front"]]
    for k, en in zip(chapters, cfg["en_titles"]):
        zh = mds[k].stem[3:]
        items.append((f"{int(k) + cfg['offset']:02d}_{zh}.html", zh, en, k, k))

    for lang in ("zh", "en"):
        folder = book / f"{lang}_html"
        folder.mkdir(parents=True, exist_ok=True)
        keep = {it[0] for it in items}
        for old in folder.glob("*.html"):
            if old.name not in keep:
                old.unlink()
        for i, (name, zh, en, num, kind) in enumerate(items):
            prev = items[i - 1][0] if i else None
            nxt = items[i + 1][0] if i + 1 < len(items) else None
            navhtml = nav(cfg["nav"], lang, prev, nxt)
            title = (num + " " if num else "") + (zh if lang == "zh" else en)
            target = folder / name
            if kind in ("keep", "copyright") and not (kind == "copyright" and "new_copyright" in cfg):
                text = target.read_text(encoding="utf-8")
                text = re.sub(r"<nav.*?</nav>", lambda m: navhtml, text, flags=re.S)
                extra = cfg.get("copyright_extra", {}).get(lang) if kind == "copyright" else None
                if extra and extra not in text:
                    text = text.replace("<nav", extra + "\n<nav", 1)
                target.write_text(text, encoding="utf-8")
                continue
            if kind == "copyright":
                body = "\n".join(f"<p>{html.escape(l, quote=False)}</p>" for l in cfg["new_copyright"][lang])
            elif lang == "zh":
                body = paragraphs(mds[kind].read_text(encoding="utf-8"))
            elif kind in en_mds:
                body = paragraphs(en_mds[kind].read_text(encoding="utf-8"))
            else:
                body = PENDING + ("\n" + cfg["en_extra"] if cfg.get("en_extra") else "")
            target.write_text(page(lang, title, body, navhtml), encoding="utf-8")

    index = book / "index.html"
    text = index.read_text(encoding="utf-8")
    rows = "\n".join(
        f'        <li><span>{num}</span><a href="zh_html/{name}">{html.escape(zh, quote=False)}</a>'
        f'<a href="en_html/{name}">{html.escape(en, quote=False)}</a></li>'
        for name, zh, en, num, _ in items
    )
    text, n = re.subn(r'(<ol class="chapter-list">\n).*?(\n      </ol>)', lambda m: m.group(1) + rows + m.group(2), text, flags=re.S)
    assert n == 1, f"{slug}: chapter list not found"
    index.write_text(text, encoding="utf-8")
    done = sum(1 for k in chapters if k in en_mds)
    print(f"{slug}: {len(items)} pages per language, {len(chapters)} chapters, {done} with English")


if __name__ == "__main__":
    for slug in sys.argv[1:] or BOOKS:
        build(slug)
