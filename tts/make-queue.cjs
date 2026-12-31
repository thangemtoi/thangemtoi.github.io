// Dựng tts/queue.json từ các file đề trong static/english (chạy: node tts/make-queue.cjs pilot)
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '../static/english/'); global.window = {};
for (const f of ['practice.js', 'bank.js', 'ielts-mock.js', 'ielts-read.js', 'ielts-speak.js', 'toeic-mock.js', 'vstep-mock.js', 'toefl-mock.js', 'final-mock.js', 'vocab.js', 'vocab-ueh.js', 'cob1.js', 'ctd1.js']) new Function('window', fs.readFileSync(D + f, 'utf8'))(window);
const {elNorm, elAudioKey} = require('./keys.cjs');
const batch = process.argv[2] || 'pilot', items = [];
let dir = 'audio-review';
const isLine = x => Array.isArray(x) && x.length >= 2 && typeof x[0] === 'string' && (typeof x[1] === 'string' || x[0] === 'PAUSE') && /^(M|W|N)\d?$|^PAUSE$/.test(x[0]);
function scripts(o, out = []){ if (!o || typeof o !== 'object') return out; if (Array.isArray(o) && o.length && o.every(isLine)) { out.push(o); return out; } for (const k in o) scripts(o[k], out); return out; }
const seen = new Set();
const addFull = (lines, set, title) => { lines = elNorm(lines); const id = elAudioKey(lines); if (seen.has(id)) return; seen.add(id); items.push({id, title, set, lines}); };
if (batch !== 'pilot') dir = 'audio';
if (batch === 'ielts') window.IELTS_MOCK.forEach(t => t.parts.forEach((p, i) => addFull(p.script, 'ielts', t.title + ' Part ' + (i + 1))));
if (batch === 'vstep') window.VSTEP_MOCK.forEach(t => scripts(t.L).forEach((s, i) => addFull(s, 'default', t.title + ' Nghe ' + (i + 1))));
if (batch === 'toefl') window.TOEFL_MOCK.forEach(t => scripts(t.L).forEach((s, i) => addFull(s, 'default', t.title + ' Listening ' + (i + 1))));
if (batch === 'other') {
  for (const ex in window.PRACTICE) scripts(window.PRACTICE[ex].listening || []).forEach((s, i) => addFull(s, ex === 'ielts' ? 'ielts' : 'default', 'Bài lẻ ' + ex + ' ' + (i + 1)));
  for (const k in window.FINAL_MOCK) { const L = window.FINAL_MOCK[k].listening; ['p1', 'p2'].forEach(p => addFull([['N', L[p].intro], ['PAUSE', p === 'p1' ? 20 : 30]].concat(L[p].script), 'default', k.toUpperCase() + ' cuối kỳ ' + p)); }
}
if (batch === 'toeic1' || batch === 'toeic2') {
  // Dựng kịch bản đúng như tBuild trong app.js (lấy nguyên mã từ app.js để không lệch)
  const app = fs.readFileSync(D + 'app.js', 'utf8');
  const grab = re => { const m = app.match(re); if (!m) throw new Error('Không tìm thấy ' + re); return m[0]; };
  const code = grab(/const LET = [^\n]+/) + '\n' + grab(/const TDIR = \[[\s\S]*?\];/) + '\n' + grab(/function tBuild\(t\)\{[\s\S]*?\n\}/) + '\nreturn {TDIR, tBuild};';
  const {TDIR, tBuild} = new Function(code)();
  if (batch === 'toeic1') TDIR.forEach((d, i) => addFull([['N', d]], 'default', 'TOEIC hướng dẫn Part ' + (i + 1)));
  if (batch === 'toeic1') addFull([['N', 'This is the end of the listening test. Turn to Part 5 in your test book.']], 'default', 'TOEIC kết thúc phần nghe');
  (batch === 'toeic1' ? window.TOEIC_MOCK.slice(0, 5) : window.TOEIC_MOCK.slice(5)).forEach(t => tBuild(t).parts.slice(0, 4).forEach(p => p.groups.forEach(g => addFull(g.script, 'default', t.title + ' · ' + (g.intro || ('câu ' + g.qs[0]._n)))))) ;
}
if (batch === 'pilot') {
  const I = window.IELTS_MOCK[0];
  items.push({id: 'ielts-01-p1', group: 'IELTS Listening', title: 'IELTS ' + I.title + ' · Part 1 (' + I.parts[0].ctx + ')', set: 'ielts', lines: I.parts[0].script});
  const T = window.TOEIC_MOCK[0]; let n = 31;
  T.L3.slice(0, 2).forEach((x, k) => {
    const a = n + 1, b = n + x.q.length; n = b;
    const three = new Set(x.s.map(l => l[0])).size > 2;
    const lines = [['N', 'Questions ' + a + ' through ' + b + ' refer to the following ' + (x.k || 'conversation') + (three ? ' with three speakers' : '') + (x.gk ? ' and ' + x.gk : '') + '.'], ...x.s,
      ...x.q.flatMap((q, i) => [['N', 'Number ' + (a + i) + '. ' + q[0]], ['PAUSE', x.g ? 12 : 8]])];
    items.push({id: 'toeic-01-p3-' + (k + 1), group: 'TOEIC Part 3', title: 'TOEIC ' + T.title + ' · Part 3 · câu ' + a + '–' + b, lines});
  });
  const S = [['N', 'Narrator, American English.'], ['W1', 'Female voice one, American English.'], ['M1', 'Male voice one, American English.'], ['W2', 'Female voice two, British English.'], ['M2', 'Male voice two, British English.'], ['W3', 'Female voice three, Australian English.'], ['M3', 'Male voice three, Australian English.'], ['W4', 'Female voice four, used for Canadian speakers.'], ['M4', 'Male voice four, used for Canadian speakers.']];
  items.push({id: 'voices-default', group: 'Mẫu giọng', title: 'Mẫu các giọng dùng cho TOEIC, TOEFL, VSTEP (mỗi giọng một câu)', lines: S.flatMap(l => [l, ['PAUSE', 0.6]])});
  items.push({id: 'voices-ielts', group: 'Mẫu giọng', title: 'Mẫu giọng dùng cho IELTS (giọng Anh)', set: 'ielts', lines: [['N', 'This is the narrator for the IELTS listening tests.'], ['PAUSE', 0.6], ['W', 'This is the female speaker, with a British accent.'], ['PAUSE', 0.6], ['M', 'And this is the male speaker, also with a British accent.']]});
}

if (batch === 'speak') {
  const app = fs.readFileSync(D + 'app.js', 'utf8');
  const grab = re => { const m = app.match(re); if (!m) throw new Error('Không tìm thấy ' + re); return m[0]; };
  const {smockSteps, vsSteps} = new Function(grab(/function smockSteps\(t\)\{[\s\S]*?\n\}/) + '\n' + grab(/function vsSteps\(t\)\{[\s\S]*?\n\}/) + '\nreturn {smockSteps, vsSteps};')();
  window.IELTS_SPEAK.forEach(t => smockSteps(t).forEach(st => addFull([['W', st.say || st.q]], 'ielts', 'IELTS Nói ' + t.title)));
  window.VSTEP_MOCK.forEach(t => vsSteps(t).forEach(st => addFull([['W2', st.say || st.q]], 'default', 'VSTEP Nói ' + t.title)));
  window.TOEFL_MOCK.forEach(t => { const P = t.S; addFull([['W1', P.rep.scene]], 'default', 'TOEFL Nói ' + t.title); P.rep.lines.forEach(l => addFull([['W2', l]], 'default', 'TOEFL nhắc lại')); addFull([['W1', P.int.intro]], 'default', 'TOEFL phỏng vấn'); P.int.qs.forEach(q => addFull([['M2', q]], 'default', 'TOEFL phỏng vấn')); });
  for (const ex in window.PRACTICE) (window.PRACTICE[ex].speaking || []).forEach(t => { if (!t.prompt) return; const items = t.items || []; addFull([t.prompt, ...items.filter(x => !/^(Tranh|Gợi ý)/.test(x))].join(' ... '), ex === 'ielts' ? 'ielts' : 'default', 'Bài Nói lẻ ' + ex); items.forEach(x => addFull(x, ex === 'ielts' ? 'ielts' : 'default', 'Bài Nói lẻ ' + ex)); });
  addFull([['M1', 'This is an American voice.'], ['W2', 'This is a British voice.'], ['M3', 'And this is an Australian voice.']], 'default', 'TOEIC thử giọng');
}
if (batch === 'words') {
  const W = (sp, set, w, title) => { if (w && w.trim()) addFull([[sp, w]], set, title); };
  [window.COB1, window.CTD1].forEach((U, ci) => (U || []).forEach(u => { u.C.forEach(c => W('W', 'default', c[0], 'Từ ' + (ci ? 'CTD1' : 'COB1'))); u.W.forEach(w => W('W', 'default', w[0], 'Từ ' + (ci ? 'CTD1' : 'COB1'))); }));
  window.VOCAB.forEach(v => W('M', 'default', v[0], 'Từ vựng'));
  [['IELTS_MOCK', 'W', 'ielts'], ['IELTS_READ', 'W', 'ielts'], ['TOEIC_MOCK', 'W1', 'default'], ['VSTEP_MOCK', 'W2', 'default'], ['TOEFL_MOCK', 'W1', 'default']].forEach(([k, sp, set]) => (window[k] || []).forEach(t => (t.vocab || []).forEach(v => W(sp, set, v[0], 'Từ vựng ' + k))));
}

fs.writeFileSync(path.join(__dirname, 'queue.json'), JSON.stringify({batch, dir, made: new Date().toISOString(), items}));
console.log(batch, items.length, 'mục,', items.reduce((s, it) => s + it.lines.filter(l => l[0] !== 'PAUSE').reduce((a, l) => a + l[1].length, 0), 0), 'ký tự');
