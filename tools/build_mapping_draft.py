#!/usr/bin/env python3
"""依概念卡 frontmatter 產生 `概念問答庫/_課本章節對應草稿.md`（龍騰章節對應總表）。
用法：python3 tools/build_mapping_draft.py <概念問答庫/筆記 資料夾>
輸出到筆記資料夾的上一層；原檔中「## 定稿說明」到「**層次**」那一段會保留。
"""
import sys, os, re, glob, json, datetime
import yaml
NOTES = sys.argv[1]
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(REPO, "tools", "chapters.json"), encoding="utf-8"))
OUT = os.path.join(os.path.dirname(NOTES.rstrip("/")), "_課本章節對應草稿.md")
LV = {k: i for i, k in enumerate(CFG["level_order"])}
notes, skipped = [], []
for f in sorted(glob.glob(os.path.join(NOTES, "*.md"))):
    s = open(f, encoding="utf-8").read()
    name = os.path.basename(f)[:-3]
    fm = yaml.safe_load(s[4:s.index("\n---", 4)]) if s.startswith("---\n") else {}
    fm = fm or {}
    if not fm.get("課本位置"):
        skipped.append(name); continue
    notes.append(dict(name=name, pos=fm["課本位置"], level=fm.get("層次", ""), group=fm.get("課本小組", ""),
                      types="、".join(fm.get("筆記類型") or []), related="、".join(fm.get("相關位置") or []),
                      online=any(os.path.exists(os.path.join(REPO, h)) for h in (fm.get("biowiki") or []))))
order = {}
for ci, ch in enumerate(CFG["chapters"]):
    for si, sc in enumerate(ch["sections"]):
        order[sc["code"]] = (ci, si)
unknown = [n["name"] for n in notes if n["pos"] not in order]
keep = ""
if os.path.exists(OUT):
    old = open(OUT, encoding="utf-8").read()
    m = re.search(r"## 定稿說明.*?\*\*層次\*\*[^\n]*\n", old, re.S)
    keep = m.group(0) if m else ""
L = ["---\ntags: [生物教學, 概念問答庫, Bio-Wiki, 整理規劃]\ncreated: 2026-12-20\n---\n",
     "# 概念問答庫 × 龍騰課本章節對應草稿\n",
     f"> [!info] 用途\n> 本表由 `bio-wiki/tools/build_mapping_draft.py` 依各筆記 frontmatter（`課本位置`、`相關位置`、`層次`、`課本小組`、`筆記類型`、`biowiki`）自動產生，**請改筆記 frontmatter，不要手改本表**。\n> 共 {len(notes)} 則；已上站 {sum(n['online'] for n in notes)} 則。最後產生：{datetime.date.today().isoformat()}。\n"]
if keep: L.append(keep)
if unknown: L.append("> [!warning] 課本位置不在 chapters.json：" + "、".join(unknown) + "\n")
for ch in CFG["chapters"]:
    L.append(f"## {ch['chapter']}\n")
    for sc in ch["sections"]:
        items = sorted([n for n in notes if n["pos"] == sc["code"]], key=lambda n: (LV.get(n["level"], 9), n["name"]))
        L.append(f"### {sc['name']}　`{sc['code']}`\n")
        if not items:
            L.append("（尚無筆記）\n"); continue
        go = CFG["group_order"].get(sc["code"])
        groups = [(g, [n for n in items if n["group"] == g]) for g in go] if go else [("", items)]
        if go:
            rest = [n for n in items if n["group"] not in go]
            if rest: groups.append(("其他", rest))
        for g, its in groups:
            if not its: continue
            if g: L.append(f"#### {g}\n")
            L.append("| 筆記 | 層次 | 類型 | 相關位置 | 上站 |\n|---|---|---|---|---|")
            for n in its:
                L.append(f"| [[{n['name']}]] | {n['level']} | {n['types']} | {n['related']} | {'✓' if n['online'] else ''} |")
            L.append("")
L.append("## 未掛章節的筆記\n")
L.append("、".join(f"[[{x}]]" for x in skipped) + "\n" if skipped else "（無）\n")
open(OUT, "w", encoding="utf-8").write("\n".join(L) + "\n")
print(f"寫入 {OUT}：{len(notes)} 則，上站 {sum(n['online'] for n in notes)} 則，未掛章節 {len(skipped)} 則")
