#!/usr/bin/env python3
"""依概念問答庫筆記 frontmatter（課本位置／層次／課本小組／biowiki）重建：
  1. index.html 的篩選膠囊與分類區（冊 → 章 → 節，保留原有卡片 HTML）
  2. site-nav.js 的 BIO_WIKI_CATEGORIES（全站側欄目錄，依章分組）
用法：python3 tools/build_chapter_index.py <概念問答庫/筆記 資料夾> [repo 路徑]
章節名稱與排序見 tools/chapters.json（龍騰 113 版）。
"""
import sys, os, re, json, glob, html, hashlib
import yaml

NOTES = sys.argv[1]
REPO = sys.argv[2] if len(sys.argv) > 2 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(REPO, "tools", "chapters.json"), encoding="utf-8"))
BOOK_ID = {"必修": "b0", "選修I": "b1", "選修II": "b2", "選修III": "b3", "選修IV": "b4"}
BOOK_ICON = {"必修": "📗", "選修I": "🧬", "選修II": "🌱", "選修III": "🫀", "選修IV": "🦠"}

# ---------- 讀筆記 ----------
notes = []
for f in glob.glob(os.path.join(NOTES, "*.md")):
    s = open(f, encoding="utf-8").read()
    if not s.startswith("---\n"):
        continue
    fm = yaml.safe_load(s[4:s.index("\n---", 4)]) or {}
    if not fm.get("課本位置") or not fm.get("biowiki"):
        continue
    exist = [h for h in fm["biowiki"] if os.path.exists(os.path.join(REPO, h))]
    if len(exist) < len(fm["biowiki"]):
        print("⚠️ 網頁檔不存在，暫不列入：", [h for h in fm["biowiki"] if h not in exist], "（", os.path.basename(f), "）")
    if not exist:
        continue
    fm["biowiki"] = exist
    body = s[s.index("\n---", 4) + 4:]
    lead = re.search(r"^# .*?\n+> (.+)$", body, re.M)
    notes.append(dict(name=os.path.basename(f)[:-3], pos=fm["課本位置"], level=fm.get("層次", ""),
                      group=fm.get("課本小組", ""), hrefs=fm["biowiki"], fm=fm,
                      related=fm.get("相關位置") or [], lead=(lead.group(1).strip() if lead else "")))

sec_order, sec_name, sec_chapter = {}, {}, {}
for ci, ch in enumerate(CFG["chapters"]):
    for si, sc in enumerate(ch["sections"]):
        sec_order[sc["code"]] = (ci, si)
        sec_name[sc["code"]] = sc["name"]
        sec_chapter[sc["code"]] = ch["chapter"]
lv = {k: i for i, k in enumerate(CFG["level_order"])}
for n in notes:
    assert n["pos"] in sec_order, f"未知課本位置 {n['pos']}（{n['name']}）"
notes.sort(key=lambda n: (sec_order[n["pos"]], lv.get(n["level"], 9), n["name"]))

# ---------- 既有卡片與側欄資料 ----------
idx_path = os.path.join(REPO, "index.html")
idx = open(idx_path, encoding="utf-8").read()
cards = {m.group(1): m.group(0) for m in re.finditer(r'<a class="post-card" href="([^"]+)".*?</a>', idx, re.S)}
nav_path = os.path.join(REPO, "site-nav.js")
nav = open(nav_path, encoding="utf-8").read()
navitems = {}
for m in re.finditer(r"href:\s*'([^']+)',\s*title:\s*'((?:[^'\\]|\\.)*)',\s*tag:\s*'((?:[^'\\]|\\.)*)'(?:,\s*series:\s*'(?:[^'\\]|\\.)*')?,\s*keywords:\s*'((?:[^'\\]|\\.)*)'", nav):
    navitems[m.group(1)] = dict(title=m.group(2), tag=m.group(3), keywords=m.group(4).split("｜課本 ")[0].strip())

def page_title(href):
    try:
        t = open(os.path.join(REPO, href), encoding="utf-8").read()
        m = re.search(r"<h1[^>]*>(.*?)</h1>", t, re.S) or re.search(r"<title>(.*?)</title>", t, re.S)
        return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", m.group(1))).strip() if m else href
    except OSError:
        return href

def page_cover(href):
    try:
        t = open(os.path.join(REPO, href), encoding="utf-8").read()
    except OSError:
        return ""
    for m in re.finditer(r'<img[^>]+src="(images/[^"]+)"', t):
        src = m.group(1)
        if "_zhTW" in src or os.path.exists(os.path.join(REPO, src)):
            if os.path.exists(os.path.join(REPO, src)):
                return src
    return ""

def book_of(pos): return pos.split(" ")[0]

def md_inline(t):
    t = html.escape(t, quote=False)
    return re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)

def make_card(href, n):
    fm = n["fm"]
    title = fm.get("網頁標題") or html.escape(page_title(href))
    excerpt = fm.get("網頁摘要") or md_inline(n["lead"])
    icon = fm.get("網頁圖示") or "📄"
    tag = fm.get("網頁標籤") or n["level"]
    kw = fm.get("網頁關鍵字", "")
    cov = page_cover(href)
    covhtml = f'<div class="post-cover"><img src="{cov}" alt="" loading="lazy"></div>' if cov else '<div class="post-cover post-cover-empty"><span>📄</span></div>'
    badges = [f'<span class="post-badge chapter">龍騰 {html.escape(n["pos"])}</span>']
    if fm.get("網頁徽章"): badges.append(f'<span class="post-badge accent">{fm["網頁徽章"]}</span>')
    for b in [x.strip() for x in (fm.get("網頁來源") or "").split("｜") if x.strip()]:
        badges.append(f'<span class="post-badge">{b}</span>')
    bh = "\n            ".join(badges)
    return (f'<a class="post-card" href="{href}" data-keywords="{html.escape(kw)}">\n'
            f'        {covhtml}\n'
            f'        <div class="post-thumb">\n          <span class="post-thumb-icon">{icon}</span>\n'
            f'          <span class="post-thumb-tag">{tag}</span>\n        </div>\n'
            f'        <div class="post-content">\n          <h3 class="post-title">{title}</h3>\n'
            f'          <p class="post-excerpt">{excerpt}</p>\n'
            f'          <div class="post-meta">\n            {bh}\n          </div>\n        </div>\n      </a>')

# ---------- 組 index.html ----------
by_ch = {}
for n in notes:
    by_ch.setdefault(sec_chapter[n["pos"]], []).append(n)
book_cnt = {}
for n in notes:
    book_cnt[book_of(n["pos"])] = book_cnt.get(book_of(n["pos"]), 0) + len(n["hrefs"])
total = sum(book_cnt.values())

sections_html = []
toc = []
for ch in CFG["chapters"]:
    items = by_ch.get(ch["chapter"])
    if not items:
        continue
    book = book_of(items[0]["pos"])
    secs = []
    for sc in ch["sections"]:
        its = [n for n in items if n["pos"] == sc["code"]]
        if not its:
            continue
        groups = [("", its)]
        go = CFG["group_order"].get(sc["code"])
        if go:
            groups = [(g, [n for n in its if n["group"] == g]) for g in go]
            rest = [n for n in its if n["group"] not in go]
            if rest: groups.append(("其他", rest))
        parts = []
        for g, gi in groups:
            if not gi: continue
            cardshtml = "\n\n      ".join(make_card(h, n) for n in gi for h in n["hrefs"])
            gt = f'<h4 class="sub-group-title">{g}</h4>\n      ' if g else ""
            parts.append(f'{gt}<div class="post-list">\n      {cardshtml}\n      </div>')
        secs.append(f'    <div class="sub-group">\n      <h3 class="sub-title">{html.escape(sc["name"])}</h3>\n      ' + "\n      ".join(parts) + "\n    </div>")
    chn = re.search(r"Ch(\d+)", ch["chapter"]).group(1)
    cid = f"{BOOK_ID[book]}-ch{chn}"
    toc.append((cid, BOOK_ICON[book], ch["chapter"], sum(len(n["hrefs"]) for n in items)))
    sections_html.append(
        f'  <section class="category-section" id="{cid}" data-cat-section="{BOOK_ID[book]}">\n'
        f'    <div class="category-header">\n      <h2 class="category-title">{html.escape(ch["chapter"])}</h2>\n'
        f'      <div class="category-divider"></div>\n    </div>\n\n' + "\n\n".join(secs) + "\n  </section>")

pills = [f'<button class="filter-pill active" type="button" data-cat="all" onclick="selectCat(\'all\', this)">全部專題 ({total})</button>']
for b in CFG["book_order"]:
    if True:
        pills.append(f'<button class="filter-pill" type="button" data-cat="{BOOK_ID[b]}" onclick="selectCat(\'{BOOK_ID[b]}\', this)">{b} ({book_cnt.get(b, 0)})</button>')
idx = re.sub(r'(<div class="filter-pills">).*?(\n      </div>)', lambda m: m.group(1) + "\n        " + "\n        ".join(pills) + m.group(2), idx, count=1, flags=re.S)

start = idx.index('<section class="book-overview"') if '<section class="book-overview"' in idx else idx.index('<section class="category-section"')
cstart = idx.rfind("<!--", 0, start)
if cstart != -1 and idx[cstart:start].strip().endswith("-->") and "\n" not in idx[cstart:start].strip()[:-3].split("-->")[0][-200:]:
    start = cstart
last = [m.end() for m in re.finditer(r'<section class="category-section".*?</section>', idx, re.S)][-1]
mm = re.compile(r'\s*<div class="book-empty".*?</p>\s*</div>', re.S)
while True:
    m2 = mm.match(idx, last)
    if not m2: break
    last = m2.end()
# ---------- 五冊主題總覽 ----------
ch_cnt = {}
for n in notes:
    k = (book_of(n["pos"]), "Ch" + n["pos"].split(" ")[1].split("-")[0])
    ch_cnt[k] = ch_cnt.get(k, 0) + len(n["hrefs"])
ov = ['  <section class="book-overview" id="book-overview">\n    <h2 class="book-overview-title">📚 五冊主題總覽</h2>\n    <p class="book-overview-desc">依龍騰 113 版列出每一冊的章與節；灰色的章尚無專題，點選有專題的章可直接跳到該區。</p>']
for bk in CFG["books"]:
    b = bk["book"]; rows = []
    for c in bk["chapters"]:
        k = ch_cnt.get((b, c["ch"]), 0)
        secs = "｜".join(html.escape(x) for x in c["sections"])
        label = f'<span><span class="ov-ch">{c["ch"]}</span> {html.escape(c["name"])}</span>'
        cnt = f'<span class="ov-count">{k} 篇</span>' if k else '<span class="ov-count ov-zero">尚無</span>'
        inner = f'<div class="ov-row-head">{label}{cnt}</div><div class="ov-secs">{secs}</div>'
        rows.append(f'      <a class="ov-row" href="#{BOOK_ID[b]}-ch{c["ch"][2:]}">{inner}</a>' if k else f'      <div class="ov-row ov-empty">{inner}</div>')
    tot = book_cnt.get(b, 0)
    ov.append(f'    <details class="book-overview-card" data-book="{BOOK_ID[b]}">\n      <summary><span>{BOOK_ICON[b]} {b}</span><span class="ov-sum-meta">{len(bk["chapters"])} 章 · {tot} 篇</span></summary>\n' + "\n".join(rows) + "\n    </details>")
ov.append("  </section>")
sections_html.insert(0, "\n".join(ov))
for b in CFG["book_order"]:
    if not book_cnt.get(b):
        sections_html.append(f'  <div class="book-empty" data-book="{BOOK_ID[b]}" style="display:none;">\n    <p>📭 {b}目前尚無已上站的專題，新增後會自動出現在這裡。</p>\n  </div>')
idx = idx[:start] + "<!-- 章節樹：由 tools/build_chapter_index.py 依筆記 frontmatter 產生，請勿手動編輯此區 -->\n" + "\n\n".join(sections_html) + idx[last:]

tl = '      <a href="#book-overview">📚 五冊主題總覽</a>\n' + "\n".join(f'      <a href="#{c}">{i} {html.escape(t)}（{k} 篇）</a>' for c, i, t, k in toc)
idx = re.sub(r"(<div class=\"ro-drawer-list\" onclick=\"roCloseDrawer\('roTocDrawer'\)\">).*?(\n    </div>)", lambda m: m.group(1) + "\n" + tl + m.group(2), idx, count=1, flags=re.S)
idx = idx.replace("七大主題分類跳轉", "課本章節跳轉").replace("主題分類跳轉", "課本章節跳轉")
css = """
  /* 章節樹（build_chapter_index.py） */
  .sub-group { margin: 0 0 26px; }
  .sub-title { font-size: 1.02rem; font-weight: 800; color: var(--text-primary); margin: 18px 0 10px; padding-left: 10px; border-left: 4px solid var(--accent); }
  .sub-group-title { font-size: 0.92rem; font-weight: 700; color: var(--text-muted); margin: 14px 0 8px; }
  .book-empty { text-align: center; padding: 40px 16px; color: var(--text-muted); font-size: 16px; border: 1px dashed var(--border-color); border-radius: 16px; margin: 24px 0; }
  .book-overview { margin: 8px 0 34px; }
  .book-overview-title { font-size: 1.3rem; font-weight: 800; color: var(--text-primary); margin: 0 0 6px; }
  .book-overview-desc { color: var(--text-muted); font-size: 15px; margin: 0 0 14px; }
  .book-overview-card { background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 16px; margin-bottom: 10px; overflow: hidden; }
  .book-overview-card summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; align-items: center; padding: 13px 16px; font-weight: 800; font-size: 17px; color: var(--text-primary); }
  .book-overview-card summary::-webkit-details-marker { display: none; }
  .book-overview-card summary::after { content: "▸"; color: var(--text-muted); margin-left: 10px; transition: transform .18s; }
  .book-overview-card[open] summary::after { transform: rotate(90deg); color: var(--accent); }
  .ov-sum-meta { margin-left: auto; font-size: 13px; font-weight: 700; color: var(--text-muted); }
  .ov-row { display: block; padding: 10px 16px; border-top: 1px dashed var(--border-color); text-decoration: none !important; color: var(--text-body) !important; }
  a.ov-row:hover { background: var(--bg-tag); }
  .ov-row-head { display: flex; justify-content: space-between; gap: 10px; font-weight: 700; font-size: 15.5px; color: var(--text-primary); }
  .ov-ch { color: var(--primary); margin-right: 4px; }
  .ov-count { flex-shrink: 0; font-size: 12px; font-weight: 700; padding: 1px 8px; border-radius: 999px; background: var(--primary-light); color: var(--primary); }
  .ov-zero { background: var(--bg-tag); color: var(--text-muted); }
  .ov-secs { font-size: 13.5px; color: var(--text-muted); margin-top: 3px; line-height: 1.6; }
  .ov-empty .ov-row-head, .ov-empty .ov-ch { color: var(--text-muted); }
  .post-badge.chapter { background: var(--primary-light); color: var(--primary); border-color: var(--primary-border); font-weight: 700; }
"""
css2 = "\n".join(l for l in css.splitlines() if "book-overview" in l or ".ov-" in l) + "\n"
if "/* 章節樹" in idx and ".book-overview {" not in idx:
    idx = idx.replace("  /* 章節樹（build_chapter_index.py） */", "  /* 章節樹（build_chapter_index.py） */\n" + css2, 1)
if "/* 章節樹" not in idx:
    idx = idx.replace("</style>", css + "</style>", 1)
js_old = "      sec.style.display = secVisible > 0 ? 'block' : 'none';"
js_new = ("      sec.querySelectorAll('.sub-group, .post-list').forEach(function(g) {\n"
          "        var any = Array.prototype.some.call(g.querySelectorAll('.post-card'), function(c) { return c.style.display !== 'none'; });\n"
          "        g.style.display = any ? '' : 'none';\n"
          "      });\n" + js_old)
js_be_old = "    document.getElementById('emptyState').style.display = totalVisible === 0 ? 'block' : 'none';"
js_be_new = ("    var bookEmpty = null;\n"
             "    document.querySelectorAll('.book-empty').forEach(function(el) {\n"
             "      var on = (el.getAttribute('data-book') === activeCategory);\n"
             "      el.style.display = on ? 'block' : 'none';\n"
             "      if (on) bookEmpty = el;\n"
             "    });\n"
             "    document.getElementById('emptyState').style.display = (totalVisible === 0 && !bookEmpty) ? 'block' : 'none';")
js_ov = ("    var qq = (document.getElementById('searchInput').value || '').trim();\n"
         "    var ovSec = document.getElementById('book-overview');\n"
         "    if (ovSec) ovSec.style.display = qq ? 'none' : '';\n"
         "    document.querySelectorAll('.book-overview-card').forEach(function(el) {\n"
         "      var b = el.getAttribute('data-book');\n"
         "      el.style.display = (activeCategory === 'all' || activeCategory === b) ? '' : 'none';\n"
         "      if (activeCategory === b) el.open = true;\n"
         "    });\n")
if "book-overview-card" not in idx.split("<script>")[-1] and js_be_old in idx:
    js_be_new = js_ov + js_be_new
if "var qq" not in idx and "    var bookEmpty = null;" in idx:
    idx = idx.replace("    var bookEmpty = null;", js_ov + "    var bookEmpty = null;", 1)
if "book-empty" not in idx.split("<script>")[-1] and js_be_old in idx:
    idx = idx.replace(js_be_old, js_be_new, 1)
if "sub-group, .post-list" not in idx:
    assert js_old in idx
    idx = idx.replace(js_old, js_new, 1)
idx = re.sub(r'(<p class="intro-desc">.*?)(\s*</p>)', lambda m: m.group(0) if "龍騰課本冊、章、節" in m.group(1) else m.group(1) + "全站依<strong>龍騰課本冊、章、節</strong>順序排列，同一節內由定義、機制到延伸。" + m.group(2), idx, count=1, flags=re.S)

# ---------- 電腦版格狀檢視 ----------
toggle = ('<div class="view-toggle" role="group" aria-label="切換檢視方式">'
          '<button type="button" class="view-btn" data-view="list" onclick="setView(\'list\')">☰ 列表</button>'
          '<button type="button" class="view-btn" data-view="grid" onclick="setView(\'grid\')">▦ 格狀</button></div>')
idx = re.sub(r'\s*<div class="view-toggle".*?</div>', "", idx, count=1, flags=re.S)
idx = re.sub(r'(<div class="filter-pills">.*?\n      </div>)', lambda m: m.group(1) + "\n      " + toggle, idx, count=1, flags=re.S)
gcss = """
  /* 格狀檢視（build_chapter_index.py） */
  .post-cover { display: none; }
  .view-toggle { display: none; }
  @media (min-width: 900px) {
    .view-toggle { display: inline-flex; gap: 4px; margin-top: 12px; padding: 3px; border-radius: 999px; background: var(--bg-primary); border: 1px solid var(--border-color); }
    .view-btn { appearance: none; border: none; background: transparent; color: var(--text-muted); font-weight: 700; font-size: 13.5px; padding: 6px 14px; border-radius: 999px; cursor: pointer; }
    .view-btn.active { background: var(--primary); color: #181614; }
    html[data-theme="light"] .view-btn.active { color: #ffffff; }
    body.grid-view .container { max-width: 1240px; }
    body.grid-view .intro-hero, body.grid-view .book-overview { max-width: 820px; margin-left: auto; margin-right: auto; }
    body.grid-view .post-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
    body.grid-view .post-card { flex-direction: column; align-items: stretch; gap: 0; padding: 0; overflow: hidden; height: 100%; }
    body.grid-view .post-card:hover { transform: translateY(-2px); }
    body.grid-view .post-cover { display: flex; width: 100%; align-items: center; justify-content: center; height: 168px; background: #f8fafc; border-bottom: 1px solid var(--border-color); overflow: hidden; }
    body.grid-view .post-cover img { width: 100%; height: 100%; object-fit: contain; padding: 8px; }
    body.grid-view .post-cover-empty { background: var(--bg-pillbar); font-size: 40px; }
    body.grid-view .post-thumb { display: none; }
    body.grid-view .post-content { padding: 14px 16px 16px; display: flex; flex-direction: column; flex: 1; }
    body.grid-view .post-title { font-size: 16.5px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    body.grid-view .post-excerpt { font-size: 14px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    body.grid-view .post-meta { margin-top: auto; }
    body.grid-view .post-badge:not(.chapter):not(.accent) { display: none; }
    body.grid-view .sub-title { font-size: 1.08rem; }
  }
  /* 格狀檢視 end */
"""
idx = re.sub(r"\n  /\* 格狀檢視（build_chapter_index.py） \*/.*?(?:/\* 格狀檢視 end \*/\n|\n  }\n(?=</style>))", "", idx, count=1, flags=re.S)
idx = idx.replace("</style>", gcss + "</style>", 1)
gjs = """
  // 格狀／列表檢視（記住使用者選擇）
  function setView(v) {
    document.body.classList.toggle('grid-view', v === 'grid');
    document.querySelectorAll('.view-btn').forEach(function(b) { b.classList.toggle('active', b.getAttribute('data-view') === v); });
    try { localStorage.setItem('biowikiView', v); } catch (e) {}
  }
  (function() {
    var v = 'list';
    try { v = localStorage.getItem('biowikiView') || (window.innerWidth >= 1200 ? 'grid' : 'list'); } catch (e) {}
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', function() { setView(v); }); } else { setView(v); }
  })();
"""
if "function setView" not in idx:
    idx = idx.replace("  function selectCat(cat, btn) {", gjs + "\n  function selectCat(cat, btn) {", 1)
open(idx_path, "w", encoding="utf-8").write(idx)

# ---------- 組 site-nav.js ----------
def js(s): return s.replace("\\", "\\\\").replace("'", "\\'")
cats = []
for ch in CFG["chapters"]:
    items = by_ch.get(ch["chapter"])
    if not items: continue
    book = book_of(items[0]["pos"])
    chn = re.search(r"Ch(\d+)", ch["chapter"]).group(1)
    short = f'{book.replace("選修", "選")} Ch{chn}'
    entries = []
    for n in items:
        for h in n["hrefs"]:
            fm = n["fm"]
            t = fm.get("網頁側欄標題") or re.sub(r"<[^>]+>", "", fm.get("網頁標題", "")).replace("《", "").replace("》", "：").strip("：") or page_title(h)
            title = js(t)
            kw = js(fm.get("網頁關鍵字", "")) + " ｜課本 " + js(n["pos"]) + " " + js(sec_name[n["pos"]])
            tag = n["pos"].split(" ")[1]
            entries.append(f"        {{\n          href: '{h}',\n          title: '{title}',\n          tag: '{tag}',\n          keywords: '{kw.strip()}'\n        }}")
    cid = f"{BOOK_ID[book]}-ch{chn}"
    cats.append(f"    {{\n      id: '{cid}',\n      icon: '{BOOK_ICON[book]}',\n      name: '{js(ch['chapter'])}',\n      shortName: '{js(short)}',\n      items: [\n" + ",\n".join(entries) + "\n      ]\n    }")
arr = "var BIO_WIKI_CATEGORIES = [\n" + ",\n".join(cats) + "\n  ];"
nav = re.sub(r"var BIO_WIKI_CATEGORIES = \[.*?\n  \];", lambda m: arr, nav, count=1, flags=re.S)
nav = nav.replace("expandedGroups['operon'] = true;", "expandedGroups[BIO_WIKI_CATEGORIES[0].id] = true;")
nav = nav.replace("首頁預設展開第一個分類（操縱組）", "首頁預設展開第一個分類").replace("首頁：主題分類總覽", "首頁：課本章節總覽")
open(nav_path, "w", encoding="utf-8").write(nav)


# ---------- 每頁底部：課本章節導覽（相關位置＋上一篇／下一篇）＋全站共用樣式 ----------
def nav_title(n):
    fm = n["fm"]
    return fm.get("網頁側欄標題") or re.sub(r"<[^>]+>", "", fm.get("網頁標題", "")).replace("《", "").replace("》", "：").strip("：") or page_title(n["hrefs"][0])
css_ver = hashlib.md5(open(os.path.join(REPO, "site-common.css"), "rb").read()).hexdigest()[:8] if os.path.exists(os.path.join(REPO, "site-common.css")) else ""
seq = [n for n in notes]
for k, n in enumerate(seq):
    h = n["hrefs"][0]
    hp = os.path.join(REPO, h)
    t = open(hp, encoding="utf-8").read()
    prev_n = seq[k - 1] if k > 0 else None
    next_n = seq[k + 1] if k + 1 < len(seq) else None
    rel = []
    for m in notes:
        if m is n: continue
        if (m is prev_n or m is next_n) and m["pos"] == n["pos"]: continue
        why = ""
        if m["pos"] in n["related"]: why = f"相關：{m['pos']}"
        elif n["pos"] in m["related"]: why = f"延伸自 {m['pos']}"
        elif m["pos"] == n["pos"]: why = f"同節 {m['pos']}"
        if why: rel.append((0 if why.startswith(("相關", "延伸")) else 1, why, m))
    rel = sorted(rel, key=lambda x: (x[0], sec_order[x[2]["pos"]]))[:6]
    ch = sec_chapter[n["pos"]]
    bk = book_of(n["pos"]); chn = re.search(r"Ch(\d+)", ch).group(1)
    pv = f'<a class="prev" href="{prev_n["hrefs"][0]}"><small>← 上一篇 · {html.escape(prev_n["pos"])}</small>{html.escape(nav_title(prev_n))}</a>' if prev_n else '<span class="bw-cn-empty"></span>'
    nx = f'<a class="next" href="{next_n["hrefs"][0]}"><small>下一篇 · {html.escape(next_n["pos"])} →</small>{html.escape(nav_title(next_n))}</a>' if next_n else '<span class="bw-cn-empty"></span>'
    rl = "".join(f'<a href="{m["hrefs"][0]}"><small>{html.escape(why)}</small>{html.escape(nav_title(m))}</a>' for _, why, m in rel)
    block = (f'<!-- chapter-nav:start（build_chapter_index.py 產生，請勿手改） -->\n<nav class="bw-chapter-nav" aria-label="課本章節導覽">\n'
             f'  <div class="bw-cn-head"><span class="bw-cn-title">📖 課本章節導覽</span>'
             f'<a class="bw-cn-pos" href="index.html#{BOOK_ID[bk]}-ch{chn}">龍騰 {html.escape(n["pos"])}｜{html.escape(sec_name[n["pos"]])}</a></div>\n'
             f'  <div class="bw-cn-pn">{pv}{nx}</div>\n'
             + (f'  <div class="bw-cn-rel-title">相關章節的文章</div>\n  <div class="bw-cn-rel">{rl}</div>\n' if rl else "")
             + '</nav>\n<!-- chapter-nav:end -->\n')
    t = re.sub(r"<!-- chapter-nav:start.*?<!-- chapter-nav:end -->\n?", "", t, flags=re.S)
    for anchor in ("</main>", "<footer", "</body>"):
        if anchor in t:
            pos = t.rindex(anchor) if anchor == "</main>" else t.index(anchor)
            t = t[:pos] + block + t[pos:]
            break
    # 頁首標題區：與首頁卡片同源（網頁標題＝大標、網頁摘要＝導言，概念名縮為上方小字）
    fm = n["fm"]
    if fm.get("網頁標題"):
        q = html.unescape(re.sub(r"<[^>]+>", "", fm["網頁標題"])).strip()
        summ = fm.get("網頁摘要", "").strip()
        concept = n["name"].split("_")[0]
        concept = re.sub(r"([\u4e00-\u9fff])([A-Za-z0-9])", r"\1 \2", concept)
        concept = re.sub(r"([A-Za-z0-9])([\u4e00-\u9fff])", r"\1 \2", concept)
        hero = ('<!-- hero-title:start（build_chapter_index.py 依筆記 frontmatter 產生，請勿手改） -->\n'
                f'    <p class="hero-eyebrow">{html.escape(concept)}</p>\n'
                f'    <h1>{html.escape(q)}</h1>\n'
                + (f'    <p class="subtitle">{summ}</p>\n' if summ else "")
                + '    <!-- hero-title:end -->')
        if "<!-- hero-title:start" in t:
            t = re.sub(r"<!-- hero-title:start.*?<!-- hero-title:end -->", lambda m: hero, t, count=1, flags=re.S)
        else:
            t = re.sub(r'<h1[^>]*>.*?</h1>(\s*<p class="subtitle">.*?</p>)?', lambda m: hero, t, count=1, flags=re.S)
        t = re.sub(r"<title>.*?</title>", lambda m: f"<title>{html.escape(q)}｜Bio-Wiki</title>", t, count=1, flags=re.S)
    link = f'<link rel="stylesheet" href="site-common.css?v={css_ver}">'
    t = re.sub(r'<link rel="stylesheet" href="site-common\.css[^"]*">\n?', "", t)
    t = t.replace("</head>", link + "\n</head>", 1)
    open(hp, "w", encoding="utf-8").write(t)

# ---------- 快取版本號：site-nav.js 內容一變，各頁引用的 ?v= 就跟著變 ----------
ver = hashlib.md5(nav.encode("utf-8")).hexdigest()[:8]
for hp in glob.glob(os.path.join(REPO, "*.html")):
    t = open(hp, encoding="utf-8").read()
    t2 = re.sub(r'src="site-nav\.js(?:\?v=[0-9a-f]+)?"', f'src="site-nav.js?v={ver}"', t)
    if t2 != t:
        open(hp, "w", encoding="utf-8").write(t2)
print("site-nav.js 版本：", ver)
print(f"筆記 {len(notes)} 則、頁面 {total} 個、章 {len(cats)} 個；書：{book_cnt}")
missing = sorted(set(os.path.basename(p) for p in glob.glob(os.path.join(REPO, "*.html"))) - {"index.html"} - {h for n in notes for h in n["hrefs"]})
print("未納入章節樹的頁面：", missing)
