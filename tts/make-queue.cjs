// Dựng tts/queue.json từ các file đề trong static/english (chạy: node tts/make-queue.cjs pilot)
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '../static/english/'); global.window = {};
for (const f of ['ielts-mock.js', 'toeic-mock.js']) new Function('window', fs.readFileSync(D + f, 'utf8'))(window);
const batch = process.argv[2] || 'pilot', items = [];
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
fs.writeFileSync(path.join(__dirname, 'queue.json'), JSON.stringify({batch, made: new Date().toISOString(), items}, null, 1));
console.log(batch, items.length, 'mục,', items.reduce((s, it) => s + it.lines.filter(l => l[0] !== 'PAUSE').reduce((a, l) => a + l[1].length, 0), 0), 'ký tự');
