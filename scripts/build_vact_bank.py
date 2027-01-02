#!/usr/bin/env python3
"""Validate 30 complete original V-ACT English mock exams and split for static self-practice.

Usage: python3 scripts/build_vact_bank.py /path/to/approved-bank.json
No fixture, partial bank, or answer-free item can pass production validation.
The open-practice answer files are public assets but fetched by the UI only after final submission.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import tempfile

ROOT = Path(__file__).resolve().parents[1]
IDS = [f"{n:02}" for n in range(1,31)]

def fail(where, msg):
    raise ValueError(f"{where}: {msg}")

def nonempty(v):
    return isinstance(v,str) and bool(v.strip())

def norm(v):
    return re.sub(r"\s+"," ",v).strip().casefold()

def passages_expected(n):
    return None if n<46 else "p1" if n<53 else "p2"

def validate(bank):
    if not isinstance(bank,dict) or bank.get("version")!="1":
        fail("bank","version must be string '1'")
    if bank.get("fixture") or bank.get("draft"):
        fail("bank","fixture or draft cannot be used as production bank")
    tests=bank.get("tests")
    if not isinstance(tests,list) or len(tests)!=30:
        fail("bank","requires exactly 30 tests")
    if any(not isinstance(t,dict) for t in tests):
        fail("bank","test item must be an object")
    if sorted(str(t.get("id")) for t in tests)!=IDS:
        fail("bank","test IDs must be unique strings 01..30")
    prepared=[]
    unique_tests=set()
    unique_passages=set()
    for t in sorted(tests,key=lambda x:x["id"]):
        ident=t["id"]
        if ident not in IDS: fail("bank","IDs must be strings 01..30")
        title=t.get("title")
        if not nonempty(title) or re.search(r"\b(?:fixture|placeholder|draft|tbd)\b",title,re.I):
            fail(ident,"requires a non-placeholder title")
        ps=t.get("passages")
        if not isinstance(ps,list) or len(ps)!=2 or any(not isinstance(p,dict) for p in ps):
            fail(ident,"requires two passages")
        if [p.get("id") for p in ps]!=["p1","p2"]: fail(ident,"passage IDs must be p1, p2 in order")
        ps2=[]
        for p in ps:
            txt=p.get("text")
            if not nonempty(txt) or len(txt.split())<80:
                fail(f"{ident} {p['id']}","passage text missing or under 80 words")
            key=norm(txt)
            if key in unique_passages:fail(f"{ident} {p['id']}","exact duplicate reading passage")
            unique_passages.add(key)
            ps2.append({"id":p["id"],"text":txt.strip()})
        qs=t.get("questions")
        if not isinstance(qs,list) or len(qs)!=30 or any(not isinstance(q,dict) for q in qs):
            fail(ident,"requires exactly 30 questions")
        q2=[]; a2=[]; signatures=set()
        for i,q in enumerate(qs,31):
            at=f"{ident} Q{i}"
            if type(q.get("number")) is not int or q.get("number")!=i:fail(at,"number must be expected integer 31..60")
            if not nonempty(q.get("stem")):fail(at,"missing question stem")
            options=q.get("options")
            if not isinstance(options,list) or len(options)!=4 or any(not nonempty(o) for o in options) or len({norm(o) for o in options})!=4:
                fail(at,"requires four distinct nonempty options")
            answer=q.get("answer")
            if type(answer) is not int or not 0<=answer<=3:fail(at,"answer must use zero-based integer 0..3")
            exp=q.get("explanation")
            if not nonempty(exp):fail(at,"missing explanation")
            pp=q.get("passageId")
            if pp!=passages_expected(i):fail(at,"incorrect reading passage binding")
            sign=(pp,norm(q["stem"]),tuple(sorted(norm(o) for o in options)))
            if sign in signatures:fail(at,"duplicate question within the test")
            signatures.add(sign)
            q2.append({"number":i,"stem":q["stem"].strip(),"options":[o.strip() for o in options],"passageId":pp})
            a2.append({"number":i,"answer":answer,"explanation":exp.strip()})
        signature=json.dumps({"passages":ps2,"questions":q2},ensure_ascii=False,sort_keys=True)
        if signature in unique_tests:fail(ident,"duplicate test")
        unique_tests.add(signature)
        prepared.append((ident,title.strip(),ps2,q2,a2))
    return prepared

def encode(data):
    return (json.dumps(data,ensure_ascii=False,separators=(",",":"))+"\n").encode("utf-8")

def atomic(path,data):
    path.parent.mkdir(parents=True,exist_ok=True)
    with tempfile.NamedTemporaryFile(prefix=".vact-",dir=path.parent,delete=False) as f:
        f.write(data)
        temp=Path(f.name)
    os.replace(temp,path)

def build(source,out):
    data=json.loads(source.read_text(encoding="utf-8-sig"))
    tests=validate(data)
    # This digest identifies the exact validated questions AND answers, not names or submissions.
    revision=hashlib.sha256(encode(tests)).hexdigest()[:16]
    for ident,title,passages,qs,ans in tests:
        atomic(out/revision/f"q{ident}.json",encode({
            "id":ident,"revision":revision,"title":title,"passages":passages,"questions":qs
        }))
        atomic(out/revision/f"a{ident}.json",encode({
            "id":ident,"revision":revision,"answers":ans
        }))
    index={"version":"1","revision":revision,"tests":[{"id":ident,"title":title} for ident,title,*_ in tests]}
    # Index last ensures interrupted builds never point to incomplete revision.
    atomic(out/"index.json",encode(index))
    print(f"Complete bank: 30 tests, 900 questions, 60 original reading passages; revision {revision}")
    return revision

if __name__=="__main__":
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("bank",type=Path)
    ap.add_argument("--out",type=Path,default=ROOT/"static"/"english"/"vact-bank",help="Output folder; default production static/english/vact-bank")
    args=ap.parse_args()
    try:
        build(args.bank,args.out)
    except (ValueError,OSError) as e:
        ap.exit(2,f"ERROR: {e}\n")
