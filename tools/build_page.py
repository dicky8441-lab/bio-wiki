#!/usr/bin/env python3
"""由概念問答庫筆記（/qa-note 格式）直接產生 Bio-Wiki 網頁。

用法：
  python3 tools/build_page.py <筆記.md> [--slug xxx.html] [--max-figs 4] [--no-frontmatter]

流程：
  1. 解析筆記：H1、破題、核心概念句、專有名詞、各節、教學提示、來源與延伸（A／B 層）。
  2. A 層每個 [[檔案#^anchor|顯示名]]：在 400_Knowledge 找到錨點段落，取繁中＋緊接的英文原文。
  3. 在錨點前後 30 行找原書圖（優先有「原文圖說」者），複製到 images/，產生圖卡。
     frontmatter `網頁圖片`（圖檔檔名清單）可指定要用哪幾張；`網頁圖片數` 可改上限。
  4. 套 tools/page_shell_head.html／page_shell_tail.html，寫出 <slug>.html。
  5. 若筆記沒有 `biowiki` 欄位，自動補上（--no-frontmatter 可關閉）。
完成後請執行 tools/build_chapter_index.py 重建首頁與側欄。
"""
import sys, os, re, json, glob, html, shutil, subprocess, argparse
import yaml, markdown

ap = argparse.ArgumentParser()
ap.add_argument("note"); ap.add_argument("--slug"); ap.add_argument("--max-figs", type=int, default=4)
ap.add_argument("--no-frontmatter", action="store_true")
A = ap.parse_args()
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NOTE = os.path.abspath(A.note)
KROOT = NOTE[:NOTE.index("/400_Knowledge/") + len("/400_Knowledge")]
e = html.escape

src = open(NOTE, encoding="utf-8").read()
end = src.index("\n---", 4)
fm = yaml.safe_load(src[4:end]) or {}
body = src[end + 4:]
slug = A.slug or ((fm.get("biowiki") or [None])[0]) or (re.sub(r"[^a-z0-9]+", "-", os.path.basename(NOTE).lower()).strip("-") + ".html")
if not re.fullmatch(r"[a-z0-9][a-z0-9-]*\.html", slug):
    sys.exit(f"slug 需為英文小寫 kebab-case：{slug}（請用 --slug 指定）")

# ---------- 錨點索引 ----------
def anchor_index():
    out = subprocess.run(["grep", "-rnE", "--include=*.md", r"(^| )\^[^][|#[:space:]]+[[:space:]]*$", KROOT], capture_output=True, text=True).stdout
    idx = {}
    for line in out.splitlines():
        m = re.match(r"(.+?):(\d+):(?:.*\s)?\^([^\s\]|#]+)\s*$", line)
        if m and "/_work/" not in m.group(1):
            idx.setdefault(m.group(3), (m.group(1), int(m.group(2))))
    return idx
AIDX = anchor_index()

def quote_at(f, n):
    L = open(f, encoding="utf-8").read().split("\n")
    if re.match(r"\s*\^[^\s\]|#]+\s*$", L[n - 1]):  # 錨點獨立成行：取上一個非空段落
        k = n - 2
        while k >= 0 and not L[k].strip(): k -= 1
        if k >= 0: n = k + 1
    tw = re.sub(r"\s\^[^\s\]|#]+\s*$", "", L[n - 1]).lstrip("->* ").strip()
    tw = tw.replace("**圖說**：", "").replace("**", "")
    en = ""
    for j in range(n, min(len(L), n + 6)):
        t = re.sub(r"^(>\s*)\*\*原文圖說\*\*[：:]\s*", r"\1", L[j].strip())
        if not t or t == ">" or re.match(r"\^[^\s\]|#]+$", t): continue
        if t.startswith(">") and re.search(r"[A-Za-z]{4}", t) and not re.search(r"[\u4e00-\u9fff]{4}", t):
            en = re.sub(r"^>\s*(\*\*原文圖說\*\*：)?", "", t).strip(); break
        if not t.startswith(">") or re.search(r"[\u4e00-\u9fff]{4}", t): 
            if not t.startswith(">"): break
    return tw, en

def figs_near(f, n):
    L = open(f, encoding="utf-8").read().split("\n")
    out = []
    for k in range(max(0, n - 30), min(len(L), n + 30)):
        for m in re.findall(r"!\[\[([^\]|]+)", L[k]):
            if not re.search(r"\.(png|jpe?g|gif|webp)$", m, re.I): continue
            p = os.path.join(os.path.dirname(f), m)
            if not os.path.exists(p):
                g = glob.glob(os.path.join(os.path.dirname(f), "**", os.path.basename(m)), recursive=True)
                if not g: continue
                p = g[0]
            tw = en = ""
            for j in range(k + 1, min(len(L), k + 8)):
                if "**圖說**" in L[j] and not tw: tw = L[j].split("**圖說**：", 1)[-1].strip()
                if "原文圖說" in L[j] and not en: en = L[j].split("：", 1)[-1].strip()
                if L[j].startswith("![["): break
            out.append(dict(path=p, tw=re.sub(r"\s\^[\w-]+$", "", tw), en=en, dist=abs(k - n), file=f))
    return out

# ---------- 解析筆記 ----------
h1 = re.search(r"^# (.+)$", body, re.M).group(1).strip()
lead = re.search(r"^# .+?\n+(?:!\[\[.*?\]\]\s*\n+)?> (.+)$", body, re.M)
lead = lead.group(1).strip() if lead else ""
secs = re.split(r"^## ", body, flags=re.M)[1:]
S = {}
order = []
for sct in secs:
    title, _, content = sct.partition("\n")
    S[title.strip()] = content.strip().rstrip("-").strip()
    order.append(title.strip())
core = ""
for k in order:
    if k.startswith("核心概念"):
        core = re.sub(r"^>\s?", "", S[k], flags=re.M).strip()

NOTE_DIR = os.path.dirname(NOTE)
def note_page(name):
    f = os.path.join(NOTE_DIR, name + ".md")
    if not os.path.exists(f): return None
    s = open(f, encoding="utf-8").read()
    m = re.search(r"^biowiki:\s*\[([^\],]+)", s, re.M)
    return m.group(1).strip() if m else None

_mdimg_n = [0]
def _mdimg(m):
    alt, src = m.group(1), m.group(2).strip()
    if re.match(r"https?://", src): return m.group(0)
    sp = os.path.normpath(os.path.join(NOTE_DIR, src))
    if not os.path.exists(sp): return ""
    _mdimg_n[0] += 1
    name = f"QA_{slug[:-5]}_{_mdimg_n[0]}{os.path.splitext(sp)[1].lower()}"
    shutil.copyfile(sp, os.path.join(REPO, "images", name)); os.chmod(os.path.join(REPO, "images", name), 0o644)
    return f'<figure class="figure-card"><div class="figure-img-wrap"><img src="images/{name}" alt="{e(alt)}" loading="lazy"></div><figcaption>{e(alt)}</figcaption></figure>'

def md2html(t):
    t = re.sub(r"!\[\[[^\]]+\]\]\s*", "", t)
    t = re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", _mdimg, t)
    # 清單前補空行（Obsidian 允許緊接段落，Python-Markdown 不允許）
    out = []
    for ln in t.split("\n"):
        if re.match(r"\s*(\d+\.|[-*])\s", ln) and out and out[-1].strip() and not re.match(r"\s*(\d+\.|[-*])\s|\s{2,}", out[-1]):
            out.append("")
        out.append(ln)
    t = "\n".join(out)
    def wl(m):
        tgt, disp = m.group(1), m.group(2) or m.group(1)
        tgt = tgt.split("#")[0]
        pg = note_page(tgt)
        disp = disp.split("_")[0] if not m.group(2) else disp
        return f'<a href="{pg}">{e(disp)}</a>' if pg and pg != slug else disp
    t = re.sub(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]", wl, t)
    # <details> 裡的 Markdown（連結、清單）也要轉換，否則會原樣顯示
    t = re.sub(r"<details( open)?>", r'<details\1 markdown="1">', t)
    h = markdown.markdown(t, extensions=["tables", "fenced_code", "sane_lists", "md_in_html"])
    # 表格 → resp-table
    def tbl(m):
        tb = m.group(0)
        heads = [re.sub(r"<[^>]+>", "", x).strip() for x in re.findall(r"<th[^>]*>(.*?)</th>", tb, re.S)]
        def row(r):
            i = [0]
            def td(c):
                lab = heads[i[0]] if i[0] < len(heads) else ""
                i[0] += 1
                return f'<td data-label="{e(lab or "項目")}"'
            return re.sub(r"<td(?=[ >])", lambda c: td(c), r.group(0))
        tb = re.sub(r"<tr>.*?</tr>", row, tb, flags=re.S)
        return tb.replace("<table>", '<table class="resp-table">', 1)
    h = re.sub(r"<table>.*?</table>", tbl, h, flags=re.S)
    # blockquote → callout
    def bq(m):
        inner = m.group(1).strip()
        warn = "⚠️" in inner[:40]
        return f'<div class="callout{" callout-warn" if warn else ""}">{inner}</div>'
    h = re.sub(r"<blockquote>(.*?)</blockquote>", bq, h, flags=re.S)
    h = h.replace("<pre><code", '<pre class="ro-pre"><code')
    return h

# ---------- 來源 ----------
srcsec = next((S[k] for k in order if k.startswith("來源")), "")
alayer = srcsec.split("### B")[0]
blayer = srcsec.split("### B", 1)[1] if "### B" in srcsec else ""
quotes, figs = [], []
missing = []
for m in re.finditer(r"\*\*[^*\n]*?\*\*\s*[—-]+\s*\[\[([^\]|#]+)(?:#(\^?[^\]|]+))?(?:\|([^\]]+))?\]\][^\n]*\n((?:>[^\n]*\n?)*)", alayer):
    tgt, anc, disp, nq = m.group(1), m.group(2) or "", (m.group(3) or m.group(1)), m.group(4) or ""
    is_block = anc.startswith("^"); anc = anc.lstrip("^")
    if anc in (fm.get("網頁排除引文") or []): continue
    note_q = re.sub(r"^>\s?", "", nq, flags=re.M).strip().replace("**", "")
    if is_block and anc in AIDX:
        f, n = AIDX[anc]
        tw, en = quote_at(f, n)
        quotes.append(dict(book=disp.strip(), tw=tw, en=en, file=f))
        figs += figs_near(f, n)
    else:
        if is_block: missing.append(anc)
        if note_q:
            quotes.append(dict(book=disp.strip(), tw=note_q, en="", file=""))
if missing:
    print("⚠️ 筆記引用但原文書找不到的錨點：" + "、".join(missing))
want = fm.get("網頁圖片") or []
maxf = int(fm.get("網頁圖片數") or A.max_figs)
seen, chosen = set(), []
pool = sorted(figs, key=lambda x: (not x["en"], x["dist"]))
if want:
    pool = [x for w in want for x in figs if os.path.basename(x["path"]) == w]
for x in pool:
    if x["path"] in seen or not x["tw"] and not x["en"]: continue
    seen.add(x["path"]); chosen.append(x)
    if len(chosen) >= maxf: break

def safe_name(x):
    rel = os.path.relpath(x["path"], KROOT)
    book = rel.split("/")[2] if rel.startswith("_原文書翻譯/") and len(rel.split("/")) > 2 else rel.split("/")[0]
    book = re.sub(r"[^A-Za-z0-9]+", "", book) or "Vault"
    base = re.sub(r"[^A-Za-z0-9._-]+", "_", os.path.basename(x["path"]))
    return f"{book}_{base}"

# ---------- 組頁面 ----------
def sec(i, sid, title, inner):
    return f'\n  <section id="{sid}">\n    <h2><span class="sec-num">{i:02d}</span> {e(title)}</h2>\n{inner}\n  </section>\n'
parts = []
parts.append(f'''  <section id="sec-tldr">
    <div class="tldr-card">
      <div class="tldr-label">⚡ 一句話核心結論</div>
      {md2html(core)}
    </div>
  </section>
''')
i = 0
skip = ("核心概念", "來源", "教學提示")
for k in order:
    if k.startswith(skip): continue
    i += 1
    title = re.sub(r"^[一二三四五六七八九十]+、", "", k)
    parts.append(sec(i, f"sec-{i}", title, md2html(S[k])))
if chosen:
    i += 1
    cards = []
    for n_, x in enumerate(chosen, 1):
        name = safe_name(x)
        shutil.copyfile(x["path"], os.path.join(REPO, "images", name)); os.chmod(os.path.join(REPO, "images", name), 0o644)
        book = next((q["book"] for q in quotes if q["file"] == x["file"]), "")
        cards.append(f'''    <div class="figure-card">
      <div class="figure-img-wrap">
        <img src="images/{name}" alt="{e(book)} 原書圖 {n_}">
        <span class="zoom-hint">點擊圖片放大查看細節</span>
      </div>
      <div class="figure-body">
        <div class="figure-title">圖 {n_}｜{e(book)}</div>
        <div class="figure-caption">{e(x["tw"])}</div>
        {f'<div class="figure-caption-en">{e(x["en"])}</div>' if x["en"] else ""}
      </div>
    </div>''')
    parts.append(sec(i, "sec-figures", "經典教科書原圖解析", "    <p>以下原書圖取自本頁引用段落所在章節，點擊圖片可全螢幕放大。</p>\n" + "\n".join(cards)))
if quotes:
    i += 1
    qb = []
    for q in quotes:
        en = f'\n        <div class="quote-en">{e(q["en"])}</div>' if q["en"] else ""
        qb.append(f'''    <div class="source-card">
      <div class="source-header"><span class="source-book">{e(q["book"])}</span></div>
      <div class="quote-block">{en}
        <div class="quote-tw">{e(q["tw"])}</div>
      </div>
    </div>''')
    bl = md2html(re.sub(r"^[^\n]*\n", "", blayer, count=1)) if blayer else ""
    bnd = f'\n    <div class="callout"><div class="callout-title">🧭 證據邊界</div>{bl}</div>' if bl else ""
    parts.append(f'''
  <section id="sec-sources">
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
      <h2 style="margin:0;"><span class="sec-num">{i:02d}</span> 經典教科書原始文獻考證（中英對照）</h2>
      <button id="toggleEnBtn" class="ro-theme-btn" type="button" onclick="toggleEnglish()">精簡：隱藏英文原文</button>
    </div>
{chr(10).join(qb)}{bnd}
  </section>
''')
tk = next((k for k in order if k.startswith("教學提示")), None)
if tk:
    i += 1
    parts.append(sec(i, "sec-teaching", "教學提示與出題角度", md2html(S[tk])))

books = len({q["book"].split(" Ch")[0].split(" 圖")[0] for q in quotes})
topic = (fm.get("主題") or ["生物"])[0]
badges = [topic, f'龍騰 {fm.get("課本位置", "")}'.strip(), f"{books} 部來源 · {len(chosen)} 張原圖"]
bhtml = "".join(f'\n      <span class="{"meta-pill" if j == 0 else "meta-pill-muted"}">{e(b)}</span>' for j, b in enumerate(badges))
title_plain = re.sub(r"[（(][A-Za-z ,/&.-]+[)）]\s*$", "", h1).strip()
head = open(os.path.join(REPO, "tools", "page_shell_head.html"), encoding="utf-8").read().replace("{{TITLE}}", e(title_plain))
tail = open(os.path.join(REPO, "tools", "page_shell_tail.html"), encoding="utf-8").read()
main = f'''<main class="container" id="top">

  <header class="hero">
    <div class="meta-line">{bhtml}
    </div>
    <h1>{e(h1)}</h1>
    <p class="subtitle">{e(lead)}</p>
  </header>

{"".join(parts)}
'''
open(os.path.join(REPO, slug), "w", encoding="utf-8").write(head + main + tail)
if not A.no_frontmatter and not fm.get("biowiki"):
    s2 = src[:end] + f"\nbiowiki: [{slug}]" + src[end:]
    open(NOTE, "w", encoding="utf-8").write(s2)
print(f"✅ {slug}：{i} 節、{len(quotes)} 段引文（{sum(1 for q in quotes if q['en'])} 段有英文）、{len(chosen)} 張圖")
