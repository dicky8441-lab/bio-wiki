#!/usr/bin/env python3
"""檢查概念問答庫每則筆記 A 層引用的 [[檔案#^anchor]] 是否真的存在於 400_Knowledge。
用法：python3 tools/check_anchors.py <概念問答庫/筆記 資料夾>
報告寫到上一層的 `_錨點檢查報告.md`。
"""
import sys, os, re, glob, subprocess, datetime
NOTES = os.path.abspath(sys.argv[1])
KROOT = NOTES[:NOTES.index("/400_Knowledge/") + len("/400_Knowledge")]
out = subprocess.run(["grep", "-rhoE", "--include=*.md", r"(^| )\^[^][|#[:space:]]+[[:space:]]*$", KROOT], capture_output=True, text=True).stdout
have = {x.strip()[1:] for x in out.split()}
rows, total, bad = [], 0, 0
for f in sorted(glob.glob(os.path.join(NOTES, "*.md"))):
    s = open(f, encoding="utf-8").read()
    refs = re.findall(r"\[\[[^\]|#]+#\^([^\s\]|#\\]+)", s)
    if not refs: continue
    miss = [r for r in dict.fromkeys(refs) if r not in have]
    total += 1
    if miss:
        bad += 1
        rows.append(f"| [[{os.path.basename(f)[:-3]}]] | {len(miss)}／{len(set(refs))} | {'、'.join(miss)} |")
rep = os.path.join(os.path.dirname(NOTES), "_錨點檢查報告.md")
open(rep, "w", encoding="utf-8").write(
    f"---\ntags: [概念問答庫, 品質檢查]\n---\n\n# 概念問答庫錨點檢查報告\n\n> 由 `bio-wiki/tools/check_anchors.py` 產生（{datetime.date.today().isoformat()}）。列出 A 層引用了、但原文書譯本中找不到對應 `^anchor` 的筆記；點連結會跳到檔案開頭而不是引用段落，網頁也無法回溯英文原文。修法：到來源檔對應段落尾端補上同名 `^anchor`。\n\n"
    f"共檢查 {total} 則有區塊連結的筆記，**{bad} 則**有遺失錨點。\n\n| 筆記 | 遺失／引用 | 遺失的錨點 |\n|---|---|---|\n" + "\n".join(rows) + "\n")
print(f"檢查 {total} 則，{bad} 則有遺失錨點 → {rep}")
