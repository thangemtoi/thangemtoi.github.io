// Tạo audio nghe bằng Google Cloud Text-to-Speech (Chirp 3: HD) cho English Lab.
// Chạy trong GitHub Actions: khóa lấy từ secret GCP_TTS_KEY, không bao giờ in ra log.
// Đọc tts/queue.json → ghi MP3 vào static/english/audio-review/<batch>/ và manifest.json. Không động vào audio đang dùng.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { execFileSync } from 'node:child_process';
const ROOT = process.cwd(), KEY = process.env.GCP_TTS_KEY || '', MOCK = process.env.TTS_MOCK === '1';
const MONTH_LIMIT = +(process.env.TTS_MONTH_LIMIT || 950000);  // dưới hạn mức miễn phí 1 triệu ký tự/tháng của Chirp 3 HD
const RUN_LIMIT = +(process.env.TTS_RUN_LIMIT || 200000);
const SR = 24000;
const Q = JSON.parse(fs.readFileSync(path.join(ROOT, 'tts/queue.json'), 'utf8'));
const V = JSON.parse(fs.readFileSync(path.join(ROOT, 'tts/voices.json'), 'utf8'));
const DIR = Q.dir || 'audio-review', LIVE = DIR === 'audio';
const outDir = path.join(ROOT, 'static/english', DIR, Q.batch); fs.mkdirSync(outDir, {recursive: true});
const manPath = path.join(ROOT, 'static/english', DIR, 'manifest.json');
const man = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath, 'utf8')) : {items: {}};
const usePath = path.join(ROOT, 'tts/usage.json');
const usage = fs.existsSync(usePath) ? JSON.parse(fs.readFileSync(usePath, 'utf8')) : {};
const month = new Date().toISOString().slice(0, 7);
if (!KEY && !MOCK) { console.log('::notice::Chưa có secret GCP_TTS_KEY nên chưa tạo audio. Thầy thêm secret rồi chạy lại.'); process.exit(0); }
const voiceOf = (set, sp) => (V.sets[set] && V.sets[set][sp]) || V.sets.default[sp] || V.sets.default.N;
const hashOf = (it) => crypto.createHash('sha1').update(JSON.stringify([it.set || 'default', it.lines, V.rate, it.set ? V.sets[it.set] : null, V.sets.default])).digest('hex').slice(0, 12);
const fileOf = e => e.file || (DIR + '/' + e.f);
const todo = Q.items.filter(it => !(man.items[it.id] && (man.items[it.id].hash || man.items[it.id].h) === hashOf(it) && fs.existsSync(path.join(ROOT, 'static/english', fileOf(man.items[it.id])))));
const chars = todo.reduce((s, it) => s + it.lines.filter(l => l[0] !== 'PAUSE').reduce((a, l) => a + l[1].length, 0), 0);
console.log(`Hàng đợi ${Q.items.length} mục, cần tạo ${todo.length}, ${chars} ký tự. Tháng ${month} đã dùng ${usage[month] || 0}.`);
if (chars > RUN_LIMIT) { console.log(`::error::Lượt này ${chars} ký tự, vượt giới hạn mỗi lượt ${RUN_LIMIT}. Chia nhỏ hàng đợi.`); process.exit(1); }
if ((usage[month] || 0) + chars > MONTH_LIMIT) { console.log(`::error::Sẽ vượt ${MONTH_LIMIT} ký tự trong tháng ${month} (hạn mức miễn phí). Dừng để không tốn tiền.`); process.exit(1); }
function pcmFromWav(buf){ // tách khối 'data' của WAV LINEAR16
  if (buf.slice(0, 4).toString() !== 'RIFF') return buf;
  let p = 12; while (p < buf.length - 8) { const id = buf.slice(p, p + 4).toString(), n = buf.readUInt32LE(p + 4); if (id === 'data') return buf.slice(p + 8, p + 8 + n); p += 8 + n; }
  return Buffer.alloc(0);
}
const silence = s => Buffer.alloc(Math.round(SR * s) * 2);
async function synth(text, [lang, name]){
  if (MOCK) return silence(Math.max(0.4, text.length / 15)); // thử cục bộ: im lặng đúng độ dài ước tính
  const body = {input: {text}, voice: {languageCode: lang, name}, audioConfig: {audioEncoding: 'LINEAR16', sampleRateHertz: SR, speakingRate: V.rate}};
  for (let k = 0; k < 8; k++) {
    const r = await fetch('https://texttospeech.googleapis.com/v1/text:synthesize', {method: 'POST', headers: {'Content-Type': 'application/json; charset=utf-8', 'x-goog-api-key': KEY}, body: JSON.stringify(body)});
    if (r.ok) { const j = await r.json(); return pcmFromWav(Buffer.from(j.audioContent, 'base64')); }
    const t = (await r.text()).slice(0, 400);
    if (r.status === 429 || r.status >= 500) { await new Promise(s => setTimeout(s, 3000 * (k + 1))); continue; }
    throw new Error(`Google trả lỗi ${r.status} cho giọng ${name}: ${t}`);
  }
  throw new Error('Google bận, thử lại sau.');
}
let used = 0, fails = [];
async function one(it){
  const parts = [silence(0.3)]; let prev = null;
  try {
    for (const [sp, t] of it.lines) {
      if (sp === 'PAUSE') { parts.push(silence(+t)); prev = null; continue; }
      if (prev) parts.push(silence(prev === sp ? 0.35 : 0.7));
      parts.push(await synth(t, voiceOf(it.set, sp))); used += t.length; prev = sp;
    }
  } catch (e) { console.log('::warning::' + it.id + ': ' + e.message); fails.push(it.id); return; }
  parts.push(silence(0.5));
  const pcm = Buffer.concat(parts), raw = path.join(outDir, it.id + '.pcm'), mp3 = path.join(outDir, it.id + '.mp3');
  fs.writeFileSync(raw, pcm);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 's16le', '-ar', String(SR), '-ac', '1', '-i', raw, '-codec:a', 'libmp3lame', '-b:a', LIVE ? '48k' : '64k', mp3]);
  fs.unlinkSync(raw);
  const voices = [...new Set(it.lines.filter(l => l[0] !== 'PAUSE').map(l => l[0] + '=' + voiceOf(it.set, l[0])[1]))];
  if (LIVE) { man.items[it.id] = {f: Q.batch + '/' + it.id + '.mp3', s: Math.round(pcm.length / 2 / SR), h: hashOf(it)}; console.log('✓', it.id, it.title || ''); return; }
  man.items[it.id] = {title: it.title, group: it.group || '', file: 'audio-review/' + Q.batch + '/' + it.id + '.mp3', hash: hashOf(it), secs: Math.round(pcm.length / 2 / SR), chars: it.lines.filter(l => l[0] !== 'PAUSE').reduce((a, l) => a + l[1].length, 0), voices, lines: it.lines, at: new Date().toISOString()};
  console.log('✓', it.id, man.items[it.id].secs + 's');
}
const POOL = +(process.env.TTS_POOL || 6); let next = 0;
await Promise.all(Array.from({length: POOL}, async () => { while (next < todo.length) { const it = todo[next++]; await one(it); } }));
if (!MOCK) usage[month] = (usage[month] || 0) + used;
fs.writeFileSync(manPath, LIVE ? JSON.stringify(man) : JSON.stringify(man, null, 1));
if (!MOCK) fs.writeFileSync(usePath, JSON.stringify(usage, null, 1));
console.log(`Xong. Đã gửi ${used} ký tự cho Google; tháng ${month} tổng ${usage[month]}.` + (fails.length ? ' Lỗi: ' + fails.join(', ') : ''));
if (fails.length && fails.length === todo.length) process.exit(1);
