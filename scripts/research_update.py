#!/usr/bin/env python3
"""Tự cập nhật mục Nghiên cứu (Research) từ hồ sơ ORCID công khai của Thầy.

Chạy mỗi tháng bằng GitHub Actions (.github/workflows/...research...).
- Đọc danh sách công trình công khai trên ORCID (API công khai, không cần khóa).
- Công trình nào chưa có trên trang (so theo DOI hoặc tên bài) thì thêm một tệp mới
  vào content/publications/ (đánh dấu auto: true). Không sửa, không xóa bài đã có.
- Bổ sung tác giả, tạp chí, số, trang từ Crossref khi bài có DOI.
- Đọc số trích dẫn và chỉ số h từ OpenAlex, chỉ lưu vào data/research.json;
  chỉ hiện trên trang nếu data/research_cfg.json đặt "show_openalex": true.
- An toàn: nếu ORCID không trả lời, trả về rỗng hoặc ít công trình hơn lần trước,
  thì không thay đổi gì.
- Bài Thầy tự xóa sẽ không bị thêm lại (ghi trong data/research.json "known").
  Muốn bỏ qua hẳn một bài trên ORCID: thêm tên bài vào "skip" trong data/research_cfg.json.
Không lấy dữ liệu từ Google Scholar hay ResearchGate (hai trang này chặn truy cập tự động).
Chỉ dùng thư viện chuẩn của Python.

Dùng: python3 scripts/research_update.py [--dry-run]
"""
import datetime as dt
import difflib
import json
import os
import re
import sys
import unicodedata
import urllib.parse
import urllib.request

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PUBS = os.path.join(ROOT, "content", "publications")
CFG = os.path.join(ROOT, "data", "research_cfg.json")
STATE = os.path.join(ROOT, "data", "research.json")
UA = "thangho.org-research-updater/1.0"
DRY = "--dry-run" in sys.argv
TODAY = dt.datetime.now(dt.timezone(dt.timedelta(hours=7))).date()

KIND = {
    "journal-article": "journal", "review": "journal", "data-paper": "journal",
    "book-chapter": "chapter", "book": "book", "edited-book": "book",
    "conference-paper": "conference", "conference-abstract": "conference",
    "conference-poster": "conference", "conference-presentation": "talk",
    "lecture-speech": "talk", "dissertation-thesis": "other",
}


def log(msg):
    print(msg, flush=True)


def warn(msg):
    print(f"::warning::{msg}", flush=True)


def get_json(url, headers=None, tries=3):
    h = {"User-Agent": UA, "Accept": "application/json"}
    h.update(headers or {})
    last = None
    for _ in range(tries):
        try:
            req = urllib.request.Request(url, headers=h)
            with urllib.request.urlopen(req, timeout=40) as r:
                return json.load(r)
        except Exception as e:  # noqa: BLE001
            last = e
    raise RuntimeError(f"{url}: {last}")


def norm(s):
    s = unicodedata.normalize("NFKD", s or "")
    s = "".join(c for c in s if not unicodedata.combining(c)).lower()
    s = s.replace("đ", "d")
    s = re.sub(r"<[^>]+>", " ", s)
    return " ".join(re.findall(r"[a-z0-9]+", s))


def same_title(a, b):
    a, b = norm(a), norm(b)
    if not a or not b:
        return False
    if a == b:
        return True
    short, long_ = sorted((a, b), key=len)
    if len(short) >= 40 and long_.startswith(short):
        return True  # một bên có thêm tiêu đề phụ
    return difflib.SequenceMatcher(None, a, b).ratio() >= 0.9


def norm_doi(d):
    d = (d or "").strip().lower()
    d = re.sub(r"^(https?://)?(dx\.)?doi\.org/", "", d)
    d = re.sub(r"^doi:\s*", "", d)
    return d


def read_front(path):
    with open(path, encoding="utf-8") as f:
        txt = f.read()
    m = re.match(r"---\n(.*?)\n---", txt, re.S)
    out = {}
    if m:
        for line in m.group(1).splitlines():
            mm = re.match(r"^([A-Za-z_]+):\s*(.*)$", line)
            if mm:
                v = mm.group(2).strip()
                if len(v) >= 2 and v[0] == v[-1] and v[0] in "\"'":
                    v = v[1:-1].replace('\\"', '"')
                out[mm.group(1)] = v
    return out


def yq(s):
    s = re.sub(r"\s+", " ", str(s or "")).strip()
    return '"' + s.replace("\\", "\\\\").replace('"', '\\"') + '"'


def slug(title):
    w = norm(title).split()[:7]
    return "-".join(w) or "cong-trinh"


def initials(given):
    parts = re.split(r"[\s\-]+", (given or "").strip())
    return " ".join(p[0].upper() + "." for p in parts if p)


def apa_authors(names):
    names = [n for n in names if n]
    if not names:
        return ""
    if len(names) == 1:
        return names[0]
    return ", ".join(names[:-1]) + ", & " + names[-1]


def crossref(doi):
    try:
        d = get_json("https://api.crossref.org/works/" + urllib.parse.quote(doi))["message"]
    except Exception as e:  # noqa: BLE001
        warn(f"Crossref không đọc được {doi}: {e}")
        return {}
    names = []
    for a in d.get("author", []):
        if a.get("family"):
            names.append(f"{a['family']}, {initials(a.get('given', ''))}".rstrip(", "))
        elif a.get("name"):
            names.append(a["name"])
    venue = (d.get("container-title") or [""])[0]
    vol, iss, pg = d.get("volume"), d.get("issue"), d.get("page") or d.get("article-number")
    if venue and vol:
        venue += f", {vol}" + (f"({iss})" if iss else "")
    if venue and pg:
        venue += f", {pg.replace('-', '–')}"
    out = {"authors": apa_authors(names), "venue": venue}
    t = (d.get("title") or [""])[0]
    if t:
        out["title"] = re.sub(r"<[^>]+>", "", t)
    return out


def orcid_works(orcid):
    base = f"https://pub.orcid.org/v3.0/{orcid}"
    groups = get_json(base + "/works").get("group", [])
    works = []
    for g in groups:
        s = (g.get("work-summary") or [{}])[0]
        ids = {}
        for e in (g.get("external-ids") or {}).get("external-id", []):
            ids.setdefault(e.get("external-id-type"), e.get("external-id-value"))
        pd = s.get("publication-date") or {}
        year = ((pd.get("year") or {}).get("value")) if pd else None
        works.append({
            "put": s.get("put-code"),
            "title": ((s.get("title") or {}).get("title") or {}).get("value", ""),
            "year": int(year) if year else None,
            "type": s.get("type", ""),
            "journal": (s.get("journal-title") or {}).get("value", "") if s.get("journal-title") else "",
            "doi": norm_doi(ids.get("doi", "")),
            "url": (s.get("url") or {}).get("value", "") if s.get("url") else "",
        })
    return groups, works


def orcid_detail(orcid, puts):
    """Tác giả và đường dẫn cho các bài không có DOI (gọi theo lô 50 bài)."""
    out = {}
    for i in range(0, len(puts), 50):
        chunk = ",".join(str(p) for p in puts[i:i + 50])
        try:
            d = get_json(f"https://pub.orcid.org/v3.0/{orcid}/works/{chunk}")
        except Exception as e:  # noqa: BLE001
            warn(f"Không đọc được chi tiết ORCID: {e}")
            continue
        for b in d.get("bulk", []):
            w = b.get("work") or {}
            names = [((c.get("credit-name") or {}).get("value") or "").strip()
                     for c in (w.get("contributors") or {}).get("contributor", [])]
            out[w.get("put-code")] = {
                "authors": apa_authors([n for n in names if n]),
                "url": (w.get("url") or {}).get("value", "") if w.get("url") else "",
            }
    return out


def openalex(orcid):
    try:
        a = get_json(f"https://api.openalex.org/authors/orcid:{orcid}")
    except Exception as e:  # noqa: BLE001
        warn(f"OpenAlex không đọc được: {e}")
        return None
    st = a.get("summary_stats") or {}
    return {"cited_by": a.get("cited_by_count"), "works": a.get("works_count"),
            "h_index": st.get("h_index"), "i10_index": st.get("i10_index"),
            "date": TODAY.strftime("%d/%m/%Y")}


def main():
    cfg = json.load(open(CFG, encoding="utf-8"))
    orcid = cfg["orcid"]
    state = json.load(open(STATE, encoding="utf-8")) if os.path.exists(STATE) else {}
    known = set(state.get("known", []))
    skip = [norm(t) for t in cfg.get("skip", [])]

    try:
        groups, works = orcid_works(orcid)
    except Exception as e:  # noqa: BLE001
        warn(f"ORCID không trả lời, giữ nguyên trang: {e}")
        return 0
    prev = int(state.get("orcid_count") or 0)
    if not works:
        warn("ORCID trả về 0 công trình, giữ nguyên trang.")
        return 0
    if len(groups) < prev:
        warn(f"ORCID chỉ có {len(groups)} công trình, ít hơn lần trước ({prev}); giữ nguyên trang.")
        return 0
    log(f"ORCID: {len(works)} công trình.")

    site = []
    for fn in sorted(os.listdir(PUBS)):
        if fn.endswith(".md") and fn != "_index.md":
            fm = read_front(os.path.join(PUBS, fn))
            site.append({"file": fn, "title": fm.get("title", ""), "doi": norm_doi(fm.get("doi", ""))})

    new = []
    for w in works:
        key = w["doi"] or norm(w["title"])
        hit = next((p for p in site if (w["doi"] and p["doi"] == w["doi"]) or same_title(p["title"], w["title"])), None)
        if hit:
            log(f"  đã có: {w['title'][:70]}  ->  {hit['file']}")
            known.add(key)
            continue
        if key in known:
            log(f"  đã xử lý trước đây (có thể Thầy đã xóa), bỏ qua: {w['title'][:70]}")
            continue
        if norm(w["title"]) in skip:
            log(f"  nằm trong danh sách bỏ qua: {w['title'][:70]}")
            continue
        if not w["year"] or not w["title"].strip():
            warn(f"Bỏ qua công trình thiếu năm hoặc tên: {w['title'][:70]}")
            continue
        if any(same_title(n["title"], w["title"]) or (w["doi"] and n["doi"] == w["doi"]) for n in new):
            continue  # trùng ngay trong ORCID
        new.append(w)

    if new:
        detail = orcid_detail(orcid, [w["put"] for w in new if not w["doi"]])
    for w in new:
        info = crossref(w["doi"]) if w["doi"] else {}
        d = detail.get(w["put"], {}) if not w["doi"] else {}
        title = w["title"].strip() or info.get("title", "")
        authors = info.get("authors") or d.get("authors", "")
        venue = info.get("venue") or w["journal"]
        link = "" if w["doi"] else (w["url"] or d.get("url", ""))
        fn = f"{w['year']}-{slug(title)}.md"
        n = 2
        while os.path.exists(os.path.join(PUBS, fn)):
            fn = f"{w['year']}-{slug(title)}-{n}.md"
            n += 1
        body = "\n".join([
            "---",
            f"title: {yq(title)}",
            f"year: {w['year']}",
            f"kind: {KIND.get(w['type'], 'other')}",
            f"authors: {yq(authors)}",
            f"venue: {yq(venue)}",
            f"doi: {yq(w['doi'])}",
            f"link: {yq(link)}",
            "featured: false",
            "auto: true",
            f"added: {yq(TODAY.isoformat())}",
            "---",
            "",
        ])
        log(f"  THÊM MỚI: {fn}\n{body}")
        if not DRY:
            with open(os.path.join(PUBS, fn), "w", encoding="utf-8") as f:
                f.write(body)
        known.add(w["doi"] or norm(w["title"]))

    state.update({
        "checked": TODAY.strftime("%d/%m/%Y"),
        "checked_iso": TODAY.isoformat(),
        "orcid_count": len(groups),
        "known": sorted(known),
    })
    if new:
        state["last_added"] = TODAY.strftime("%d/%m/%Y")
        state["last_added_count"] = len(new)
    oa = openalex(orcid)
    if oa:
        state["openalex"] = oa
    log(f"Thêm {len(new)} công trình mới. OpenAlex: {oa}")
    if DRY:
        log("Chạy thử: không ghi tệp nào.")
        return 0
    with open(STATE, "w", encoding="utf-8") as f:
        json.dump(state, f, ensure_ascii=False, indent=1)
        f.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
