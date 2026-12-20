#!/usr/bin/env python3
"""依概念卡內的摘錄引文，把遺失的 ^anchor 補回原文書譯本段落。
用法：python3 tools/repair_anchors.py <概念問答庫/筆記> [--apply] [--min 0.55]
- 每個遺失錨點：在連結目標檔（同檔名；多個時用顯示名稱中的書名判斷）找與筆記引文字元雙字組重疊最高的段落行。
- 相似度 ≥ --min 且該行尚無錨點 → 在行尾補 ` ^anchor`。該行已有別的錨點 → 改寫筆記連結指向既有錨點。
- 不加 --apply 只列出結果。結果另寫入 `_錨點修復紀錄.md`。
"""
import sys, os, re, glob, argparse, datetime, subprocess
ap = argparse.ArgumentParser(); ap.add_argument("notes"); ap.add_argument("--apply", action="store_true"); ap.add_argument("--min", type=float, default=0.55); ap.add_argument("--skip", default="", help="以逗號分隔、不自動處理的錨點")
A = ap.parse_args()
NOTES = os.path.abspath(A.notes)
KROOT = NOTES[:NOTES.index("/400_Knowledge/") + len("/400_Knowledge")]
allmd = [p for p in glob.glob(KROOT + "/**/*.md", recursive=True) if "/_work/" not in p and "/概念問答庫/筆記/" not in p]
by_base = {}
for p in allmd: by_base.setdefault(os.path.basename(p)[:-3], []).append(p)
out = subprocess.run(["grep", "-rhoE", "--include=*.md", r"(^| )\^[^][|#[:space:]]+[[:space:]]*$", KROOT], capture_output=True, text=True).stdout
have = {x.strip()[1:] for x in out.split()}
def grams(t):
    t = re.sub(r"[\s>*「」『』（）()，。、：；！？…—\-\[\]\"'`]+", "", t)
    return {t[i:i+2] for i in range(len(t) - 1)}
cache = {}
def lines(p):
    if p not in cache: cache[p] = open(p, encoding="utf-8").read().split("\n")
    return cache[p]
results, edits_src, edits_note = [], {}, {}
for nf in sorted(glob.glob(os.path.join(NOTES, "*.md"))):
    s = open(nf, encoding="utf-8").read()
    for m in re.finditer(r"\[\[([^\]|#]+)#\^([^\s\]|#\\]+)(\|[^\]]+)?\]\][^\n]*\n(?:[ \t]*\n)?((?:>[^\n]*\n?)*)", s):
        tgt, anc, disp, q = m.group(1), m.group(2), (m.group(3) or "")[1:], m.group(4) or ""
        if anc in have: continue
        if anc in A.skip.split(","):
            results.append((os.path.basename(nf)[:-3], anc, "人工處理（已排除）", 0, "", "")); continue
        quote = re.sub(r"^>\s?", "", q, flags=re.M).replace("**", "").strip()
        frags = [x for x in re.split(r"……|\.\.\.|…", quote) if len(x.strip()) >= 6]
        qg = set().union(*[grams(x) for x in frags]) if frags else set()
        cands = by_base.get(tgt.split("/")[-1], [])
        if len(cands) > 1 and disp:
            toks = [t for t in re.split(r"[\s_]+", disp) if re.match(r"[A-Za-z]{3,}|\d+e", t)]
            narrowed = [c for c in cands if any(t.lower() in c.lower() for t in toks)]
            cands = narrowed or cands
        best = (0, None, None)
        if qg:
            for c in cands:
                for k, l in enumerate(lines(c)):
                    if len(l) < 8 or l.startswith("![["): continue
                    lg = grams(l)
                    if not lg: continue
                    ov = len(qg & lg)
                    sc = ov / len(qg)
                    prec = ov / len(lg)
                    if prec < 0.12: sc = min(sc, 0.5)   # 長段落只碰巧部分重疊，不採用
                    if sc > best[0]: best = (sc, c, k)
        sc, c, k = best
        status = "未找到"
        if not cands: status = "找不到目標檔"
        elif not qg: status = "筆記無引文可比對"
        elif sc >= A.min:
            l = lines(c)[k]
            ex = re.search(r"\s\^([^\s\]|#]+)\s*$", l)
            if ex:
                status = f"改連結→^{ex.group(1)}"
                edits_note.setdefault(nf, []).append((f"#^{anc}", f"#^{ex.group(1)}"))
            elif (c, k) in edits_src:
                status = f"改連結→^{edits_src[(c, k)]}"
                edits_note.setdefault(nf, []).append((f"#^{anc}", f"#^{edits_src[(c, k)]}"))
            else:
                edits_src[(c, k)] = anc; status = "補錨點"
        results.append((os.path.basename(nf)[:-3], anc, status, round(sc, 2), os.path.relpath(c, KROOT) if c else "", (k + 1) if k is not None else ""))
if A.apply:
    for (c, k), anc in edits_src.items():
        L = lines(c); L[k] = L[k].rstrip() + f" ^{anc}"
    for c in {c for c, _ in edits_src}:
        open(c, "w", encoding="utf-8").write("\n".join(lines(c)))
    for nf, reps in edits_note.items():
        s = open(nf, encoding="utf-8").read()
        for a, b in reps: s = s.replace(a, b)
        open(nf, "w", encoding="utf-8").write(s)
from collections import Counter
cnt = Counter(r[2].split("→")[0] for r in results)
rep = os.path.join(os.path.dirname(NOTES), "_錨點修復紀錄.md")
open(rep, "w", encoding="utf-8").write(
    f"---\ntags: [概念問答庫, 品質檢查]\n---\n\n# 錨點修復紀錄（{datetime.date.today().isoformat()}{'，已寫入' if A.apply else '，試跑未寫入'}）\n\n"
    f"門檻：字元雙字組重疊 ≥ {A.min}。結果：{dict(cnt)}\n\n| 筆記 | 錨點 | 處理 | 相似度 | 來源檔 | 行 |\n|---|---|---|---|---|---|\n" +
    "\n".join(f"| [[{a}]] | {b} | {c} | {d} | {e} | {f} |" for a, b, c, d, e, f in results) + "\n")
print(dict(cnt), "→", rep)
