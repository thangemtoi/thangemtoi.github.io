#!/usr/bin/env python3
"""Đọc nguồn RSS công khai của các bảng Padlet ghi trong data/padlet.yaml
và ghi các bài ra data/padlet_posts.json cho góc "Cảm nhận của sinh viên".
Chỉ lấy những gì bảng đang hiển thị công khai (bài chờ duyệt không có trong RSS).
Không lấy tên tài khoản và ảnh của người viết. Chỉ dùng thư viện chuẩn của Python."""
import hashlib, html, json, os, re, sys, urllib.request
import xml.etree.ElementTree as ET

ROOT = os.path.join(os.path.dirname(__file__), "..")
CFG = os.path.join(ROOT, "data", "padlet.yaml")
OUT = os.path.join(ROOT, "data", "padlet_posts.json")
OWNER = "thangemtoi"

# Biệt danh ngẫu nhiên (không phải tên người thật), gán cố định cho từng bài
NICKS = [
 ("Cánh Diều","Kite"),("Hạt Tiêu","Peppercorn"),("Mây Hồng","Pink Cloud"),("Sóng Nhỏ","Little Wave"),
 ("Lá Me","Tamarind Leaf"),("Ánh Trăng","Moonbeam"),("Hoa Sứ","Frangipani"),("Chim Sẻ","Sparrow"),
 ("Trà Sữa","Milk Tea"),("Bong Bóng","Bubble"),("Cỏ May","Wild Grass"),("Sao Băng","Shooting Star"),
 ("Gió Nam","South Wind"),("Nắng Mai","Morning Sun"),("Phượng Đỏ","Flame Tree"),("Bánh Bò","Honeycomb Cake"),
 ("Mưa Phùn","Drizzle"),("Hướng Dương","Sunflower"),("Cà Phê Sữa","Iced Coffee"),("Đom Đóm","Firefly"),
 ("Dừa Xiêm","Coconut"),("Lúa Non","Young Rice"),("Biển Xanh","Blue Sea"),("Hải Âu","Seagull"),
 ("Cầu Vồng","Rainbow"),("Gấu Bông","Teddy"),("Mèo Mướp","Tabby Cat"),("Thỏ Ngọc","Moon Rabbit"),
 ("Sen Hồng","Lotus"),("Bút Chì","Pencil"),("Ngôi Sao","Little Star"),("Giọt Sương","Dewdrop"),
 ("Bánh Mì","Banh Mi"),("Xoài Chín","Ripe Mango"),("Rêu Xanh","Moss"),("Chuồn Chuồn","Dragonfly"),
 ("Hạt Dẻ","Chestnut"),("Mai Vàng","Apricot Blossom"),("Lồng Đèn","Lantern"),("Thuyền Giấy","Paper Boat"),
 ("Vỏ Ốc","Seashell"),("Tơ Hồng","Silk Thread"),("Măng Non","Bamboo Shoot"),("Ong Nhỏ","Little Bee"),
 ("Kẹo Dừa","Coconut Candy"),("Sơn Ca","Skylark"),("Bồ Công Anh","Dandelion"),("Trăng Non","New Moon"),
]

def assign_nicks(posts, old):
    keep = {p["id"]: p.get("nick") for p in old if p.get("nick")}
    used = set(keep.values())
    for p in sorted(posts, key=lambda p: p["id"]):
        if p["id"] in keep:
            p["nick"] = keep[p["id"]]; continue
        k = int(hashlib.sha1(p["id"].encode()).hexdigest(), 16) % len(NICKS)
        for step in range(len(NICKS)):
            cand = (k + step) % len(NICKS)
            if cand not in used or len(used) >= len(NICKS):
                break
        p["nick"] = cand; used.add(cand)
    for p in posts:
        p["nick_vi"], p["nick_en"] = NICKS[p["nick"]]

def board_ids():
    with open(CFG, encoding="utf-8") as f:
        return re.findall(r"^\s*-?\s*id:\s*([a-z0-9]{12,20})\s*$", f.read(), re.M)

def clean(desc):
    t = re.sub(r"<br\s*/?>", "\n", desc or "")
    t = re.sub(r"</(p|li|ul|ol|h\d)>", "\n", t)
    t = re.sub(r"<li>", "• ", t)
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    lines = [l.strip() for l in t.splitlines()]
    # bỏ dòng ký tên kiểu "Recap viết bởi: ..." để không lộ họ tên
    lines = [l for l in lines if l and not re.match(r"(?i)(recap\s+)?(viết|written)\s+(bởi|by)\b", l)]
    return "\n".join(lines)

def excerpt(text, limit=240):
    flat = re.sub(r"\s*\n\s*", " ", text).strip()
    if len(flat) <= limit:
        return flat
    cut = flat[:limit]
    m = list(re.finditer(r"[.!?…](\s|$)", cut))
    if m and m[-1].end() > 80:
        return cut[:m[-1].end()].strip()
    return cut.rsplit(" ", 1)[0].rstrip(",;:") + "…"

def fetch(bid):
    url = f"https://padlet.com/padlets/{bid}/exports/feed.xml"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (site padlet sync)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        root = ET.fromstring(r.read())
    for it in root.iter("item"):
        author = (it.findtext("author") or "").strip()
        if author == OWNER:
            continue  # bài của chính Thầy (đề bài, lời cảm ơn)
        title = html.unescape(it.findtext("title") or "").strip()
        text = clean(it.findtext("description"))
        body = text or title
        if len(re.sub(r"\W", "", body)) < 12:
            continue  # bài quá ngắn hoặc bài thử
        link = (it.findtext("link") or "").strip()
        pid = link.rstrip("/").rsplit("/", 1)[-1]
        yield {
            "id": pid,
            "board": bid,
            "date": (it.findtext("pubDate") or "")[:10],
            "title": title if text else "",
            "quote": excerpt(body),
            "long": len(body) > 240,
            "link": f"https://padlet.com/{OWNER}/{bid}/wish/{pid}",
        }

def main():
    posts, ok = [], 0
    for bid in board_ids():
        try:
            posts.extend(fetch(bid)); ok += 1
        except Exception as e:
            print(f"Không đọc được bảng {bid}: {e}", file=sys.stderr)
    if not ok:
        sys.exit("Không đọc được bảng nào, giữ nguyên dữ liệu cũ.")
    try:
        with open(OUT, encoding="utf-8") as f:
            old = json.load(f)
    except Exception:
        old = []
    assign_nicks(posts, old)
    posts.sort(key=lambda p: (p["date"], p["id"]), reverse=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(posts, f, ensure_ascii=False, indent=1)
    print(f"Đã ghi {len(posts)} bài từ {ok} bảng.")

if __name__ == "__main__":
    main()
