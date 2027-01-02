"""Split exact, reviewed Grade 10 source into public prompt and post-submit key assets.
This is self-practice, not proctored exam security. Never deploy a fixture.
Usage: python scripts/build_vact_maths_bank.py SOURCE_JSON --out static/english/vact-maths-bank
"""
from pathlib import Path
import argparse,json,hashlib,re
def req(ok,msg):
    if not ok: raise ValueError(msg)
def string(v):return isinstance(v,str) and bool(v.strip())
def expected(n):
    for i,(lo,hi) in enumerate([(73,74),(75,76),(77,78),(79,81),(82,84),(85,87),(88,90)],1):
        if lo<=n<=hi:return f'p{i}'
    return None
def write(p,x):p.write_text(json.dumps(x,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
def build(src,out,fixture=False):
    b=json.loads(Path(src).read_text(encoding='utf-8'))
    tests=b if isinstance(b,list) else b.get('tests')
    req(isinstance(tests,list) and len(tests)==30,'Need all 30 complete tests')
    ids=[f'{i:02}' for i in range(1,31)]
    req([t.get('id') for t in tests]==ids,'Exact ordered IDs 01..30 required')
    req(not fixture or 'qa' in Path(out).parts,'Fixture output must be under a QA directory')
    req(fixture or not any('FIXTURE' in str(t.get('title','')).upper() for t in tests),'Fixture forbidden in production')
    for t in tests:
        tid=t['id'];p=t.get('passages');q=t.get('questions')
        req(string(t.get('title')),f'{tid} missing title')
        req(isinstance(p,list) and len(p)==7 and [x.get('id') for x in p]==[f'p{i}' for i in range(1,8)] and all(string(x.get('text')) for x in p),f'{tid} invalid shared contexts')
        req(isinstance(q,list) and len(q)==30,f'{tid} invalid question count')
        for i,x in enumerate(q):
            n=i+61;o=x.get('options')
            req(x.get('number')==n and string(x.get('stem')) and string(x.get('topic')) and 'passageId' in x and x['passageId']==expected(n),f'{tid} Q{n} invalid prompt/context/topic')
            req(isinstance(o,list) and len(o)==4 and all(string(y) for y in o) and len({y.strip() for y in o})==4,f'{tid} Q{n} invalid choices')
            req(type(x.get('answer')) is int and 0<=x['answer']<=3 and string(x.get('explanation')),f'{tid} Q{n} invalid key')
            req(not any(re.search(r'\\(?:frac|sqrt|begin|end)\b|<script\b',v,re.I) for v in [x['stem'],*o,x['explanation']]),f'{tid} Q{n} expected plain Unicode, no TeX/HTML')
    rev=hashlib.sha256(json.dumps(tests,ensure_ascii=False,sort_keys=True,separators=(',',':')).encode()).hexdigest()[:16]
    out=Path(out);ver=out/rev;ver.mkdir(exist_ok=True,parents=True)
    for t in tests:
        tid=t['id'];write(ver/f'q{tid}.json',{'id':tid,'revision':rev,'title':t['title'],'passages':[{k:p[k] for k in ('id','text')} for p in t['passages']],'questions':[{k:q[k] for k in ('number','stem','options','passageId','topic')} for q in t['questions']]})
        write(ver/f'a{tid}.json',{'id':tid,'revision':rev,'answers':[{k:q[k] for k in ('number','answer','explanation')} for q in t['questions']]})
    write(out/'index.json',{'version':'maths-1','revision':rev,'tests':[{'id':t['id'],'title':t['title']} for t in tests]})
    print('Validated 30 tests, 900 questions, 210 shared contexts; revision',rev)
    return rev
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('source');p.add_argument('--out',required=True);p.add_argument('--fixture',action='store_true');a=p.parse_args();build(a.source,a.out,a.fixture)
