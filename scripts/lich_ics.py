#!/usr/bin/env python3
"""Đọc lịch Google (địa chỉ iCal bí mật lưu trong biến môi trường LICH_ICS_URL)
và ghi các sự kiện ra data/lich_ics.json để website hiển thị.
Quy ước tiêu đề song ngữ: "Tiêu đề tiếng Việt | English title".
Đặt [UEH], [Cá nhân] hoặc [Công khai] ở đầu tiêu đề để chọn hàng trên dòng thời gian.
Sự kiện có tiêu đề bắt đầu bằng [riêng] hoặc đặt chế độ Riêng tư sẽ bị bỏ qua.
Chỉ dùng thư viện chuẩn của Python."""
import json, os, re, sys, urllib.request
from datetime import datetime, date, timedelta, timezone

VN = timezone(timedelta(hours=7))
OUT = os.path.join(os.path.dirname(__file__), "..", "data", "lich_ics.json")

def unfold(text):
    return re.sub(r"\r?\n[ \t]", "", text)

def unesc(v):
    return v.replace("\\n", " ").replace("\\,", ",").replace("\\;", ";").replace("\\\\", "\\").strip()

def parse_dt(params, value):
    if "VALUE=DATE" in params or re.fullmatch(r"\d{8}", value):
        return datetime.strptime(value, "%Y%m%d").date()
    if value.endswith("Z"):
        return datetime.strptime(value, "%Y%m%dT%H%M%SZ").replace(tzinfo=timezone.utc).astimezone(VN)
    # TZID hoặc giờ địa phương: coi là giờ Việt Nam (lịch đặt múi giờ Asia/Ho_Chi_Minh)
    return datetime.strptime(value[:15], "%Y%m%dT%H%M%S").replace(tzinfo=VN)

def events(text):
    for block in re.findall(r"BEGIN:VEVENT(.*?)END:VEVENT", unfold(text), re.S):
        ev = {}
        for line in block.strip().splitlines():
            if ":" not in line:
                continue
            key, value = line.split(":", 1)
            name, _, params = key.partition(";")
            ev.setdefault(name.upper(), (params.upper(), value))
        yield ev

def expand(ev, start, end):
    """Mở rộng lặp lại đơn giản: DAILY/WEEKLY với COUNT hoặc UNTIL."""
    rule = ev.get("RRULE", ("", ""))[1]
    if not rule:
        return [(start, end)]
    p = dict(x.split("=", 1) for x in rule.split(";") if "=" in x)
    step = {"DAILY": 1, "WEEKLY": 7}.get(p.get("FREQ"))
    if not step:
        return [(start, end)]
    step *= int(p.get("INTERVAL", "1"))
    count = int(p.get("COUNT", "60"))
    until = None
    if "UNTIL" in p:
        u = p["UNTIL"]
        until = parse_dt("", u)
        if isinstance(until, datetime):
            until = until.date()
    out, s, e = [], start, end
    for _ in range(min(count, 200)):
        sd = s.date() if isinstance(s, datetime) else s
        if until and sd > until:
            break
        out.append((s, e))
        s += timedelta(days=step); e += timedelta(days=step)
    return out

def category(title):
    """Đoán nhóm hiển thị từ tiêu đề: giảng dạy, hội thảo, hợp tác; còn lại là lịch công tác."""
    t = title.lower()
    if re.search(r"giảng dạy|teaching|lớp |\bclass", t):
        return "gd"
    if re.search(r"hội nghị|hội thảo|conference|symposium|forum|webinar|nghiên cứu|research", t):
        return "nc"
    if re.search(r"hợp tác|mou|ký kết|partnership|đối tác|partner", t):
        return "hq"
    if re.search(r"chương trình|programme|program|trại|camp", t):
        return "ct"
    return "lich"

LANE_TAGS = {"ueh": "ueh", "cá nhân": "cn", "ca nhan": "cn", "cn": "cn", "personal": "cn",
             "công khai": "cc", "cong khai": "cc", "public": "cc"}

def lane(title, cat):
    """Hàng trên dòng thời gian: cn = cá nhân, ueh = công việc ở UEH, cc = sự kiện công khai.
    Đặt [UEH], [Cá nhân] hoặc [Công khai] ở đầu tiêu đề để chọn hàng; nếu không, đoán theo nhóm."""
    m = re.match(r"\s*\[([^\]]+)\]\s*", title)
    if m and m.group(1).strip().lower() in LANE_TAGS:
        return LANE_TAGS[m.group(1).strip().lower()], title[m.end():]
    if cat == "nc":
        return "cc", title
    if cat in ("gd", "hq") or re.search(r"\bueh\b", title.lower()):
        return "ueh", title
    return "cn", title

def iso(v):
    return v.isoformat() if isinstance(v, date) and not isinstance(v, datetime) else v.strftime("%Y-%m-%dT%H:%M")

def main():
    url = os.environ.get("LICH_ICS_URL", "").strip()
    if not url:
        print("Chưa có LICH_ICS_URL, giữ nguyên dữ liệu cũ.")
        return 0
    req = urllib.request.Request(url, headers={"User-Agent": "lich-website/1.0"})
    text = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
    if "BEGIN:VCALENDAR" not in text:
        print("Không đọc được lịch (không phải định dạng iCal).", file=sys.stderr)
        return 1
    year = datetime.now(VN).year
    lo, hi = date(year - 1, 1, 1), date(year + 2, 1, 1)
    out = []
    for ev in events(text):
        if "DTSTART" not in ev:
            continue
        if ev.get("CLASS", ("", ""))[1].upper() in ("PRIVATE", "CONFIDENTIAL"):
            continue
        if ev.get("STATUS", ("", ""))[1].upper() == "CANCELLED":
            continue
        title = unesc(ev.get("SUMMARY", ("", ""))[1])
        if not title or title.lower().startswith("[riêng]"):
            continue
        s = parse_dt(*ev["DTSTART"])
        e = parse_dt(*ev["DTEND"]) if "DTEND" in ev else s
        allday = not isinstance(s, datetime)
        if allday and e > s:
            e = e - timedelta(days=1)  # iCal: ngày kết thúc là ngày kế tiếp
        cat = category(title)
        ln, title = lane(title, cat)
        vi, _, en = title.partition("|")
        where = unesc(ev.get("LOCATION", ("", ""))[1])
        for a, b in expand(ev, s, e):
            ad = a.date() if isinstance(a, datetime) else a
            if not (lo <= ad < hi):
                continue
            out.append({"start": iso(a), "end": iso(b), "vi": vi.strip(), "en": (en.strip() or vi.strip()),
                        "where": where, "where_en": where, "c": cat, "lane": ln, "status": "xn", "auto": True})
    out.sort(key=lambda x: x["start"])
    new = json.dumps(out, ensure_ascii=False, indent=1)
    old = open(OUT, encoding="utf-8").read() if os.path.exists(OUT) else ""
    if new.strip() != old.strip():
        open(OUT, "w", encoding="utf-8").write(new + "\n")
        print(f"Đã cập nhật {len(out)} sự kiện.")
    else:
        print("Lịch không thay đổi.")
    return 0

if __name__ == "__main__":
    sys.exit(main())
