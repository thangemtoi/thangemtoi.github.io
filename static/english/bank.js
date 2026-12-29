/* Ngân hàng đề mẫu theo đúng dạng thức đề thi (bản 29/12/2026).
   Ngữ liệu: bài do Na tự viết, hoặc chuyển thể từ VOA Learning English (phạm vi công cộng, ghi nguồn từng bài).
   Tranh, biểu đồ: Na tự vẽ bằng SVG, số liệu trong biểu đồ là số liệu minh họa. */
(function(){
const P = window.PRACTICE; if (!P) return;
const VOA = (title, url, date) => ({name:'VOA Learning English, "' + title + '" (' + date + '), chuyển thể', url, lic:'Phạm vi công cộng (public domain) theo tuyên bố bản quyền của VOA'});
const OWN = {name:'Na soạn cho Phòng luyện thi, bài viết mới', lic:'Dùng cho học tập'};

/* ---------- Tranh SVG ---------- */
const C = {skin:'#f2c9a0', skin2:'#c98e62', hair:'#2b2118', hair2:'#6b3f1f', blue:'#2340d8', red:'#ff5a36', teal:'#14a3a3', yel:'#f5b700', grey:'#8a93a6', light:'#eef1f8', wood:'#c58b52', green:'#3aa35b', dark:'#24324a'};
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
function person(x, y, o){ o = o || {}; const s = o.s || 1, sk = o.skin || C.skin, sh = o.shirt || C.blue, hr = o.hair || C.hair, pt = o.pants || C.dark;
  const arm = o.arm === 'up' ? `<path d="M${x+14*s} ${y+38*s} l${22*s} ${-26*s}" stroke="${sh}" stroke-width="${9*s}" stroke-linecap="round"/>` : o.arm === 'fwd' ? `<path d="M${x+14*s} ${y+40*s} l${26*s} ${8*s}" stroke="${sh}" stroke-width="${9*s}" stroke-linecap="round"/><circle cx="${x+42*s}" cy="${y+49*s}" r="${5*s}" fill="${sk}"/>` : `<path d="M${x+14*s} ${y+38*s} l${6*s} ${30*s}" stroke="${sh}" stroke-width="${9*s}" stroke-linecap="round"/>`;
  const legs = o.sit ? `<path d="M${x-6*s} ${y+80*s} h${30*s} v${30*s}" stroke="${pt}" stroke-width="${11*s}" fill="none" stroke-linecap="round"/>` : `<path d="M${x-5*s} ${y+80*s} l${-4*s} ${45*s} M${x+7*s} ${y+80*s} l${4*s} ${45*s}" stroke="${pt}" stroke-width="${11*s}" stroke-linecap="round"/>`;
  return `<g>${legs}<rect x="${x-16*s}" y="${y+28*s}" width="${32*s}" height="${56*s}" rx="${12*s}" fill="${sh}"/>${arm}<path d="M${x-14*s} ${y+38*s} l${-8*s} ${30*s}" stroke="${sh}" stroke-width="${9*s}" stroke-linecap="round"/><circle cx="${x}" cy="${y+12*s}" r="${15*s}" fill="${sk}"/><path d="M${x-15*s} ${y+10*s} q${15*s} ${(o.long ? -26 : -24)*s} ${30*s} 0 ${o.long ? `v${22*s} h${-6*s} v${-16*s} h${-18*s} v${16*s} h${-6*s}z` : 'z'}" fill="${hr}"/>${o.glasses ? `<path d="M${x-9*s} ${y+12*s} h${7*s} M${x+2*s} ${y+12*s} h${7*s}" stroke="#222" stroke-width="${2*s}"/>` : ''}</g>`;
}
const box = (x, y, w, h, f, extra) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra || ''}/>`;
const SC = {
  office: svg(480, 300, box(0,0,480,300,C.light)+box(300,30,150,110,'#cfe3ff','rx="6"')+`<path d="M375 30v110M300 85h150" stroke="#fff" stroke-width="5"/>`+box(40,190,300,14,C.wood,'rx="4"')+box(60,204,12,80,C.wood)+box(308,204,12,80,C.wood)+box(150,140,110,52,'#3a4256','rx="5"')+box(140,188,130,6,'#596179','rx="3"')+person(205,92,{sit:true,shirt:C.red,long:true,arm:'fwd'}).replace(/<g>/,'<g transform="translate(0,0)">')+`<rect x="70" y="160" width="24" height="30" rx="4" fill="${C.green}"/><path d="M82 160c-14-30 6-40 0-60 10 18 22 30 0 60z" fill="${C.green}"/>`, 'A woman is typing on a laptop at a desk in an office.'),
  meeting: svg(480, 300, box(0,0,480,300,'#f4f6fb')+box(150,25,180,95,'#fff','stroke="#ccd3e4" stroke-width="4" rx="4"')+`<polyline points="170,100 210,80 245,88 280,55 310,48" stroke="${C.blue}" stroke-width="5" fill="none"/>`+person(240,130,{shirt:C.teal,arm:'up',glasses:true})+`<ellipse cx="240" cy="262" rx="200" ry="30" fill="${C.wood}"/>`+person(90,170,{sit:true,shirt:C.red,s:.8})+person(390,170,{sit:true,shirt:C.yel,s:.8,long:true}), 'A man is pointing at a chart on a screen in front of colleagues at a meeting table.'),
  warehouse: svg(480, 300, box(0,0,480,300,'#eceef2')+box(0,250,480,50,'#b9bec9')+[30,130].map(x => box(x,60,80,190,'none','stroke="'+C.grey+'" stroke-width="6"')+[0,1,2].map(r => box(x+8,70+r*60,64,40,'#d7a35f','stroke="#a97a3d" stroke-width="2"')).join('')).join('')+box(270,170,110,60,C.yel,'rx="6"')+box(350,100,10,130,'#555')+box(330,200,60,8,'#555')+`<circle cx="295" cy="240" r="14" fill="#333"/><circle cx="360" cy="240" r="14" fill="#333"/>`+box(300,140,40,30,'#d7a35f','stroke="#a97a3d" stroke-width="2"')+person(430,128,{shirt:C.red,s:.95})+box(415,128,30,8,C.yel,'rx="3"'), 'A forklift is carrying a box in a warehouse with shelves of boxes.'),
  cafe: svg(480, 300, box(0,0,480,300,'#fbf3ea')+box(0,190,480,110,'#8b5a35')+box(0,180,480,14,'#5e3b22')+person(140,70,{shirt:'#5e3b22',arm:'fwd'})+'<g transform="translate(500,0) scale(-1,1)">'+person(250,72,{shirt:C.blue,arm:'fwd',long:true})+'</g>'+box(184,104,18,22,'#fff','rx="3" stroke="#8b5a35"')+box(60,120,50,60,'#b6b6b6','rx="6"')+`<text x="300" y="40" font-size="22" fill="${C.dark}" font-family="sans-serif">MENU</text>`, 'A server is handing a cup of coffee to a customer across a counter.'),
  airport: svg(480, 300, box(0,0,480,300,'#eef4fb')+box(30,40,420,40,C.dark,'rx="4"')+`<text x="45" y="67" font-size="18" fill="#ffd24a" font-family="monospace">DEPARTURES  10:45  HANOI  GATE 12</text>`+box(30,190,170,70,'#c9d2e3','rx="6"')+person(110,95,{shirt:C.teal,s:.9})+person(270,110,{shirt:C.red,s:.9,long:true})+person(340,110,{shirt:C.yel,s:.9})+person(410,110,{shirt:C.blue,s:.9})+box(290,200,34,48,'#555','rx="6"')+box(360,205,30,42,C.blue,'rx="6"'), 'Passengers are waiting in line at an airline check-in counter.'),
  factory: svg(480, 300, box(0,0,480,300,'#edf0f5')+box(20,190,440,24,'#59606f','rx="12"')+[60,160,260,360].map(x=>`<circle cx="${x}" cy="202" r="9" fill="#9aa1b0"/>`).join('')+[80,200,320].map(x=>box(x,160,50,30,'#d7a35f','stroke="#a97a3d" stroke-width="2"')).join('')+person(150,60,{shirt:C.teal,arm:'fwd'})+box(135,58,30,10,C.yel,'rx="4"')+person(330,60,{shirt:C.teal,arm:'fwd',long:true})+box(315,58,30,10,C.yel,'rx="4"'), 'Two workers are checking boxes on a conveyor belt in a factory.')
};
/* Biểu đồ */
function lineChart(o){ const W = 520, H = 320, L = 60, B = 260, T = 40, R = 490, xs = o.x, n = xs.length, max = o.max;
  const px = i => L + i * (R - L) / (n - 1), py = v => B - v / max * (B - T);
  const cols = [C.blue, C.red, C.teal, C.yel];
  let g = `<rect width="${W}" height="${H}" fill="#fff"/><text x="${W/2}" y="24" text-anchor="middle" font-size="15" font-family="sans-serif" fill="${C.dark}">${o.title}</text>`;
  for (let k = 0; k <= 4; k++) { const v = max * k / 4; g += `<line x1="${L}" x2="${R}" y1="${py(v)}" y2="${py(v)}" stroke="#e3e6ee"/><text x="${L-8}" y="${py(v)+4}" text-anchor="end" font-size="11" font-family="sans-serif" fill="#556">${v}</text>`; }
  xs.forEach((x, i) => g += `<text x="${px(i)}" y="${B+18}" text-anchor="middle" font-size="11" font-family="sans-serif" fill="#556">${x}</text>`);
  o.series.forEach(([name, vals], k) => { g += `<polyline points="${vals.map((v, i) => px(i) + ',' + py(v)).join(' ')}" fill="none" stroke="${cols[k]}" stroke-width="3"/>` + vals.map((v, i) => `<circle cx="${px(i)}" cy="${py(v)}" r="3.5" fill="${cols[k]}"/>`).join('') + `<rect x="${L + k * 120}" y="${H-28}" width="14" height="4" fill="${cols[k]}"/><text x="${L + 18 + k * 120}" y="${H-22}" font-size="11" font-family="sans-serif" fill="#334">${name}</text>`; });
  g += `<text x="16" y="${(T+B)/2}" font-size="11" font-family="sans-serif" fill="#556" transform="rotate(-90 16 ${(T+B)/2})" text-anchor="middle">${o.unit}</text>`;
  return svg(W, H, g, o.title);
}
function barChart(o){ const W = 520, H = 320, L = 60, B = 250, T = 40, R = 500, cats = o.cats, max = o.max, cols = [C.blue, C.red, C.teal];
  const gw = (R - L) / cats.length, bw = Math.min(28, (gw - 16) / o.series.length);
  let g = `<rect width="${W}" height="${H}" fill="#fff"/><text x="${W/2}" y="24" text-anchor="middle" font-size="15" font-family="sans-serif" fill="${C.dark}">${o.title}</text>`;
  for (let k = 0; k <= 4; k++) { const v = max * k / 4, y = B - v / max * (B - T); g += `<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="#e3e6ee"/><text x="${L-8}" y="${y+4}" text-anchor="end" font-size="11" font-family="sans-serif" fill="#556">${v}</text>`; }
  cats.forEach((c, i) => { const x0 = L + i * gw + (gw - bw * o.series.length) / 2; o.series.forEach(([, vals], k) => { const h = vals[i] / max * (B - T); g += `<rect x="${x0 + k * bw}" y="${B - h}" width="${bw - 3}" height="${h}" fill="${cols[k]}"/>`; }); g += `<text x="${L + i * gw + gw / 2}" y="${B + 18}" text-anchor="middle" font-size="11" font-family="sans-serif" fill="#556">${c}</text>`; });
  o.series.forEach(([name], k) => g += `<rect x="${L + k * 150}" y="${H-30}" width="12" height="12" fill="${cols[k]}"/><text x="${L + 18 + k * 150}" y="${H-20}" font-size="11" font-family="sans-serif" fill="#334">${name}</text>`);
  g += `<text x="16" y="${(T+B)/2}" font-size="11" font-family="sans-serif" fill="#556" transform="rotate(-90 16 ${(T+B)/2})" text-anchor="middle">${o.unit}</text>`;
  return svg(W, H, g, o.title);
}
function pieChart(o){ const W = 520, H = 300, cx = 160, cy = 160, r = 110, cols = [C.blue, C.red, C.teal, C.yel, C.grey];
  let a = -Math.PI / 2, g = `<rect width="${W}" height="${H}" fill="#fff"/><text x="${W/2}" y="24" text-anchor="middle" font-size="15" font-family="sans-serif" fill="${C.dark}">${o.title}</text>`;
  o.parts.forEach(([name, v], k) => { const b = a + v / 100 * 2 * Math.PI, big = b - a > Math.PI ? 1 : 0; g += `<path d="M${cx} ${cy} L${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)} A${r} ${r} 0 ${big} 1 ${cx + r * Math.cos(b)} ${cy + r * Math.sin(b)}Z" fill="${cols[k]}" stroke="#fff" stroke-width="2"/><rect x="310" y="${70 + k * 34}" width="16" height="16" fill="${cols[k]}"/><text x="334" y="${83 + k * 34}" font-size="13" font-family="sans-serif" fill="#334">${name}: ${v}%</text>`; a = b; });
  return svg(W, H, g, o.title);
}
function table(o){ const W = 520, rh = 30, H = 50 + rh * (o.rows.length + 1); const cw = (W - 20) / o.head.length;
  let g = `<rect width="${W}" height="${H}" fill="#fff"/><text x="${W/2}" y="26" text-anchor="middle" font-size="15" font-family="sans-serif" fill="${C.dark}">${o.title}</text>`;
  [o.head, ...o.rows].forEach((r, i) => { const y = 40 + i * rh; g += `<rect x="10" y="${y}" width="${W-20}" height="${rh}" fill="${i ? (i % 2 ? '#fff' : '#f3f5fa') : C.blue}" stroke="#dde2ee"/>` + r.map((c, j) => `<text x="${18 + j * cw}" y="${y + 20}" font-size="13" font-family="sans-serif" fill="${i ? '#223' : '#fff'}">${c}</text>`).join(''); });
  return svg(W, H, g, o.title);
}
function mindmap(center, branches){ const W = 520, H = 320, cx = 260, cy = 160;
  let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
  const pos = [[108,60],[412,60],[108,236],[412,236],[260,296]];
  branches.forEach((b, i) => { const [x, y] = pos[i]; g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${C.grey}" stroke-width="2"/><rect x="${x-98}" y="${y-18}" width="196" height="36" rx="18" fill="#eef1fb" stroke="${C.blue}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="13" font-family="sans-serif" fill="#223">${b}</text>`; });
  g += `<ellipse cx="${cx}" cy="${cy}" rx="120" ry="34" fill="${C.blue}"/><text x="${cx}" y="${cy+5}" text-anchor="middle" font-size="14" font-family="sans-serif" fill="#fff">${center}</text>`;
  return svg(W, H, g, center + ': ' + branches.join(', '));
}
const add = (exam, skill, sets) => { P[exam][skill] = sets.concat(P[exam][skill] || []); };
/* ================= IELTS ================= */
add('ielts', 'listening', [
{ id:'xil1', title:'Đề mẫu · Part 1 · Đăng ký khóa chứng chỉ ngắn hạn (10 câu)', plays:1, source:OWN,
  instr:'Như đề thật: có thời gian đọc câu hỏi trước mỗi phần, bài nghe phát một lần. Câu 1–6 viết KHÔNG QUÁ MỘT TỪ VÀ/HOẶC MỘT SỐ; câu 7–10 chọn A, B hoặc C.',
  script:[
    ['N','Part 1. You will hear a telephone conversation between a student and an adviser at Westbridge College about a short certificate course. First, you have some time to look at questions 1 to 6.'],['PAUSE',20],
    ['N','Now listen carefully and answer questions 1 to 6.'],
    ['W','Good afternoon, Westbridge College, Short Courses Office. Helen speaking.'],
    ['M','Hello. I saw your advertisement for professional certificates, and I would like some information about the data analytics course.'],
    ['W','Certainly. We run that course as a microcredential, so it is quite short. Can I take your name first?'],
    ['M','Yes. It is Daniel Okafor. That is O, K, A, F, O, R.'],
    ['W','Thank you, Daniel. And what is the best number to contact you on?'],
    ['M','It is oh seven nine five three, four four eight, two one six.'],
    ['W','Lovely. Now, the course runs for four weeks, not six, as it says on some of our older leaflets.'],
    ['M','Four weeks. Fine. Is it in the evening?'],
    ['W','We have an evening group on Mondays, but that one is full, I am afraid. There are still places in the Saturday morning group.'],
    ['M','Saturday suits me, actually.'],
    ['W','Good. Classes take place in the Harbour Building, in room two one four.'],
    ['M','And do I need any special software?'],
    ['W','All the software is free, so you just need to bring a laptop to every class.'],
    ['N','Before you hear the rest of the conversation, you have some time to look at questions 7 to 10.'],['PAUSE',20],
    ['N','Now listen and answer questions 7 to 10.'],
    ['M','Can I ask what the certificate is worth? Will a university accept it?'],
    ['W','That is a good question. The certificate is not issued by us. It is issued by the technology company that designed the course. Some universities give credit for it, but you would need to check with your own university.'],
    ['M','I see. And how is the course assessed? Is there a final exam?'],
    ['W','No, there is no exam. Instead, you complete a short project every week, and the last one is a presentation to the group.'],
    ['M','What happens if I miss a class?'],
    ['W','All the sessions are recorded, so you can watch them online. But you must attend at least three of the four live sessions to receive the certificate.'],
    ['M','Right. And how do I enrol? Should I post the form?'],
    ['W','You can come to the office in person, but the quickest way is online. The form only takes about ten minutes.'],
    ['M','Great. I will do it tonight. Thank you very much.'],
    ['N','That is the end of Part 1.']],
  qs:[
    {t:'h', text:'Questions 1–6', note:'Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.', box:['WESTBRIDGE COLLEGE · SHORT COURSE ENQUIRY','Course: Data analytics (microcredential)']},
    {t:'gap', q:'Surname: ______', a:['okafor'], why:'Người nói đánh vần O-K-A-F-O-R. Phần 1 IELTS thường kiểm tra đánh vần.'},
    {t:'gap', q:'Phone number: ______', a:['07953448216','07953 448216','07953 448 216','079 5344 8216'], why:'"Oh" trong số điện thoại là số 0: 07953 448216.'},
    {t:'gap', q:'Length of course: ______ weeks', a:['4','four'], why:'Bẫy: tờ rơi cũ ghi 6 tuần, người nói sửa lại là 4 tuần.'},
    {t:'gap', q:'Group: ______ morning', a:['saturday'], why:'Nhóm tối thứ Hai đã kín; còn chỗ nhóm sáng thứ Bảy.'},
    {t:'gap', q:'Room: Harbour Building, room ______', a:['214'], why:'"Two one four" = 214.'},
    {t:'gap', q:'Students must bring a ______', a:['laptop'], why:'Phần mềm miễn phí, chỉ cần mang laptop.'},
    {t:'h', text:'Questions 7–10', note:'Choose the correct letter, A, B or C.'},
    {t:'mcq', q:'Who issues the certificate?', o:['A  the college','B  the technology company','C  the student\'s university'], a:1, why:'"It is issued by the technology company that designed the course." Bẫy: trường đại học chỉ có thể công nhận tín chỉ.'},
    {t:'mcq', q:'How is the course assessed?', o:['A  a written exam','B  weekly projects','C  an online quiz'], a:1, why:'"No exam… you complete a short project every week."'},
    {t:'mcq', q:'To receive the certificate, students must attend', o:['A  all four live sessions','B  at least three live sessions','C  at least two live sessions'], a:1, why:'"At least three of the four live sessions."'},
    {t:'mcq', q:'The adviser says the quickest way to enrol is', o:['A  by post','B  in person','C  online'], a:2, why:'Có thể đến văn phòng, nhưng "the quickest way is online".'}
  ]},
{ id:'xil2', title:'Đề mẫu · Part 4 · Bài giảng: ghi nhớ từ vựng bằng hình ảnh (10 câu)', plays:1,
  source:VOA('Images Can Help You Retain Vocabulary','https://learningenglish.voanews.com/a/images-can-help-you-retain-vocabulary/5651046.html','11/3/2025'),
  instr:'Part 4 là bài nói học thuật một người, không có quãng nghỉ giữa bài. Đọc trước câu hỏi trong thời gian cho phép. Câu 1–8 viết KHÔNG QUÁ MỘT TỪ VÀ/HOẶC MỘT SỐ; câu 9–10 chọn A, B hoặc C.',
  script:[
    ['N','Part 4. You will hear a talk given to a group of language learners about remembering new vocabulary. First, you have some time to look at questions 1 to 10.'],['PAUSE',30],
    ['N','Now listen carefully and answer questions 1 to 10.'],
    ['M','Good morning, everyone. Suppose you hear the word borrow in a radio programme. You have met this word many times, but you have forgotten what it means, so you look up the translation. A few days later, you have forgotten it again. Why does this happen?'],
    ['M','Many learners simply blame their memory. But memory is not usually the problem. The real problem is that translating a word into its equivalent in your own language does not create strong connections in the brain, and strong connections are critical for remembering information. To really learn a word, you need to pay attention to it, and connect it with mental images, or with things you already know. Today, I would like to look at three methods that use images.'],
    ['M','The first method, and the most straightforward, is to use pictures as visual aids. One experienced teacher, who has taught in South Africa, Latvia and Mauritius, explains that humans think in images. When someone tells us about their day, we see pictures in our mind, not written sentences. Another teacher, who is based in California, suggests that learners make their own visual dictionary, by writing an English word next to a picture taken from the internet. If your goal is to review words you have already studied, put them in alphabetical order, and organise them into related groups.'],
    ['M','The second method is mnemonics. These are mental tools that help you recall information. One very useful tool is the keyword. Take the word bald, which means having little or no hair. It sounds like ball. So you imagine a ball with a face, and no hair on top, and you hold that picture in your mind for about fifteen seconds. The next time you need the word, the keyword brings back the meaning. A former national memory champion in the United States calls this the art of memory.'],
    ['M','The third method is the word map, which is also called a semantic map, or a word web. You write one word in the centre, for example sharp, and you connect it with lines to related words, such as knife, paper and scissors. Teachers stress that context really matters. Word maps work best after you have already discussed a topic and seen some pictures, so that the words are meaningful. Simply memorising long lists of words, they say, is a bad idea.'],
    ['N','That is the end of Part 4.']],
  qs:[
    {t:'h', text:'Questions 1–8', note:'Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.', box:['REMEMBERING NEW VOCABULARY']},
    {t:'gap', q:'Learners often blame their ______ when they forget a word.', a:['memory'], why:'"Many learners simply blame their memory."'},
    {t:'gap', q:'Translation does not build strong ______ in the brain.', a:['connections','connection'], why:'"…does not create strong connections in the brain."'},
    {t:'gap', q:'Method 1: use pictures as visual ______.', a:['aids','aid'], why:'"Use pictures as visual aids."'},
    {t:'gap', q:'Humans think in ______, not written sentences.', a:['images','pictures'], why:'"Humans think in images."'},
    {t:'gap', q:'To review words, put them in ______ order and related groups.', a:['alphabetical'], why:'"Put them in alphabetical order."'},
    {t:'gap', q:'Method 2: a mnemonic tool called the ______ links two words that sound similar.', a:['keyword','key word'], why:'Ví dụ bald – ball là kỹ thuật "keyword".'},
    {t:'gap', q:'Hold the mental picture for about ______ seconds.', a:['15','fifteen'], why:'"About fifteen seconds."'},
    {t:'gap', q:'Method 3: word maps are also called semantic maps or word ______.', a:['webs','web'], why:'"A semantic map, or a word web."'},
    {t:'h', text:'Questions 9–10', note:'Choose the correct letter, A, B or C.'},
    {t:'mcq', q:'According to the speaker, word maps work best', o:['A  at the very start of a new topic','B  after a topic has been discussed','C  when words are listed alphabetically'], a:1, why:'"Word maps work best after you have already discussed a topic and seen some pictures."'},
    {t:'mcq', q:'What does the speaker say about memorising long word lists?', o:['A  It suits beginners.','B  It is a bad idea.','C  It is the fastest method.'], a:1, why:'"Simply memorising long lists of words… is a bad idea."'}
  ]}
]);

add('ielts', 'reading', [
{ id:'xir1', title:'Đề mẫu · Academic Reading · Microcredentials (12 câu, 20 phút)', source:VOA('Learn New Skills with Microcredentials','https://learningenglish.voanews.com/a/learn-new-skills-with-microcredentials-/7908673.html','7/1/2025'),
  instr:'Đọc bài và trả lời câu hỏi. Thời gian gợi ý 20 phút cho một bài đọc như đề thật.',
  passageTitle:'Learning new skills with microcredentials',
  passage:[
    {k:'A', p:'In today\'s workplace, what people learned in their usual college courses may not be very useful later in life. In the field of information technology, for example, workers may never use BASIC, a computer language that was widely taught in the 1990s, but they may need to know Python or SQL. For many students and workers, the answer is a professional certificate programme, known as a microcredential.'},
    {k:'B', p:'UNESCO, the United Nations agency for education, defines a microcredential as professional certification that centres on a set of learning outcomes in a narrow field. It is completed over a much shorter time than a traditional university programme, usually between a week and a month.'},
    {k:'C', p:'The most popular fields for microcredentials are data analytics, information technology support and cybersecurity. The courses are often developed by technology businesses such as Google, Salesforce, Meta, Intuit and IBM, and these businesses provide a certificate when a student finishes the course. A recent report by the online education service Coursera found that 51 percent of colleges in the United States that offer microcredentials also give academic credit for them, and more plan to do so in the next few years.'},
    {k:'D', p:'Some colleges now include courses leading to microcredentials in their usual programmes. At Hawaii Pacific University, school leaders say that adding professional certifications to the business programme has sharply increased the number of interested students.'},
    {k:'E', p:'Students who want to find the right microcredential can use Credential Finder, which allows them to search by field of study or by industry. A student of information science might choose a data analytics course, while a business administration student might take a course in project management. University advisors can also help students identify the best programmes for their area of study. Some governments run their own schemes: Ukraine, for instance, is trying to reduce its shortage of skilled workers through an initiative called ReSkill UA, which helps people find training and employment.'},
    {k:'F', p:'Many course providers allow learners to use the materials for free, but payment is required to earn the certification. Coursera, for example, charges a monthly fee of $59 or a yearly fee of $399 for its Coursera Plus membership. Courses are offered in languages including English, German, Spanish, French, Russian and Portuguese, and the service provides automatic translation of course materials into several more, among them Swedish, Thai and Kazakh.'}],
  qs:[
    {t:'h', text:'Questions 1–5', note:'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.'},
    {t:'mcq', q:'Microcredentials usually take longer to complete than a university degree.', o:['TRUE','FALSE','NOT GIVEN'], a:1, why:'Đoạn B: "completed over a much shorter time… between a week and a month" → trái với câu hỏi.'},
    {t:'mcq', q:'Data analytics is one of the most popular fields for microcredentials.', o:['TRUE','FALSE','NOT GIVEN'], a:0, why:'Đoạn C liệt kê data analytics trong nhóm phổ biến nhất.'},
    {t:'mcq', q:'Most microcredential courses are designed by universities.', o:['TRUE','FALSE','NOT GIVEN'], a:1, why:'Đoạn C: khóa học "often developed by technology businesses", không phải đại học.'},
    {t:'mcq', q:'About half of the US colleges that offer microcredentials give academic credit for them.', o:['TRUE','FALSE','NOT GIVEN'], a:0, why:'Đoạn C: 51 percent ≈ khoảng một nửa (paraphrase số liệu).'},
    {t:'mcq', q:'Employers in Ukraine pay higher salaries to workers with microcredentials.', o:['TRUE','FALSE','NOT GIVEN'], a:2, why:'Đoạn E chỉ nói ReSkill UA giúp tìm việc và đào tạo; không nhắc lương.'},
    {t:'h', text:'Questions 6–9', note:'Complete the sentences. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.'},
    {t:'gap', q:'Hawaii Pacific University added certifications to its ______ programme.', a:['business'], why:'Đoạn D: "the business programme".'},
    {t:'gap', q:'Students can search by field of study or industry using Credential ______.', a:['finder'], why:'Đoạn E: Credential Finder.'},
    {t:'gap', q:'A yearly Coursera Plus membership costs $______.', a:['399'], why:'Đoạn F. Bẫy: $59 là phí tháng.'},
    {t:'gap', q:'Learners may study the materials free of charge but must pay to earn the ______.', a:['certification','certificate'], why:'Đoạn F: "payment is required to earn the certification".'},
    {t:'h', text:'Questions 10–12', note:'Choose the correct letter, A, B or C.'},
    {t:'mcq', q:'The writer mentions BASIC and Python in paragraph A to show that', o:['A  programming languages are hard to learn','B  skills learned in college can become out of date','C  universities teach the wrong subjects'], a:1, why:'Ý đoạn A: điều học ở đại học có thể không còn hữu ích; ví dụ ngôn ngữ cũ và mới.'},
    {t:'mcq', q:'According to paragraph E, who can help students choose a programme?', o:['A  university advisors','B  technology companies','C  government officials'], a:0, why:'"University advisors can also help students identify the best programmes."'},
    {t:'mcq', q:'Automatic translation is provided for materials in', o:['A  German and Spanish','B  Swedish and Thai','C  English and French'], a:1, why:'Đoạn F: German, Spanish, English, French là ngôn ngữ khóa học; Swedish, Thai là dịch tự động.'}
  ]},
{ id:'xir2', title:'Đề mẫu · Academic Reading · Just-in-time và sản xuất tinh gọn (13 câu, 20 phút)', source:{name:'Na tự viết bài đọc theo kiến thức phổ thông về Hệ thống sản xuất Toyota (gắn với COB2 Unit 2 Operations)', lic:'Dùng cho học tập'},
  instr:'Dạng câu hỏi như đề thật: chọn tiêu đề cho đoạn, TRUE/FALSE/NOT GIVEN, điền tóm tắt từ hộp từ.',
  passageTitle:'Just in time: the rise and limits of lean production',
  passage:[
    {k:'A', p:'In the years after the Second World War, the Japanese car maker Toyota could not afford the huge factories and warehouses of its American rivals. Space was limited and money was short. Under these conditions, the company gradually developed a different way of organising work, later known as the Toyota Production System. Its central principle, usually credited to the engineer Taiichi Ohno, was to make only what is needed, when it is needed, and in the amount needed. This principle became known as just-in-time.'},
    {k:'B', p:'To make the idea work in practice, Toyota used a simple tool called kanban, a Japanese word for a signboard or card. A card travels with each container of parts. When the container is empty, the card is sent back to the previous stage of production as a signal to make or deliver exactly one more container. Ohno is often said to have been inspired by supermarkets, where shelves are refilled only after customers have taken goods.'},
    {k:'C', p:'The benefits were considerable. Because factories held very little stock, less money was tied up in unused parts and less space was needed for storage. Just as importantly, problems could no longer hide behind large piles of inventory. If a faulty part arrived, the line soon ran short, so the cause had to be found and fixed immediately. Workers were even encouraged to stop the production line when they noticed a defect.'},
    {k:'D', p:'From the 1980s, manufacturers in North America and Europe began to study Toyota\'s methods closely, and around 1990 researchers in the United States popularised the term "lean" to describe them. Today, lean ideas are used far beyond the car industry, in hospitals, software companies and even government offices.'},
    {k:'E', p:'However, a system with almost no spare stock is also fragile. When an earthquake struck Japan in 2011, and again during the COVID-19 pandemic, many factories around the world stopped because a single part could not be delivered. As a result, some companies have begun to keep larger safety stocks of critical components, a strategy that critics of pure just-in-time sometimes call "just-in-case".'}],
  qs:[
    {t:'h', text:'Questions 1–5', note:'Choose the correct heading for each paragraph from the list of headings.', box:['i   A signal borrowed from shopping','ii  Born out of shortage','iii The cost of building larger factories','iv  Hidden problems brought to the surface','v   A method that travelled the world','vi  When there is nothing to fall back on','vii Why workers disliked the new system']},
    {t:'mcq', q:'Paragraph A', o:['i','ii','iii','iv','v','vi','vii'], a:1, why:'Toyota thiếu không gian, thiếu vốn → ra đời từ sự thiếu thốn (ii). Bẫy iii: đoạn nói Toyota KHÔNG đủ tiền xây nhà máy lớn.'},
    {t:'mcq', q:'Paragraph B', o:['i','ii','iii','iv','v','vi','vii'], a:0, why:'Thẻ kanban được gợi ý từ cách siêu thị bổ sung hàng (i).'},
    {t:'mcq', q:'Paragraph C', o:['i','ii','iii','iv','v','vi','vii'], a:3, why:'"Problems could no longer hide behind large piles of inventory" (iv).'},
    {t:'mcq', q:'Paragraph D', o:['i','ii','iii','iv','v','vi','vii'], a:4, why:'Phương pháp lan sang Bắc Mỹ, châu Âu và các ngành khác (v).'},
    {t:'mcq', q:'Paragraph E', o:['i','ii','iii','iv','v','vi','vii'], a:5, why:'Hệ thống gần như không có hàng dự phòng nên dễ đứt gãy (vi).'},
    {t:'h', text:'Questions 6–9', note:'Do the following statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.'},
    {t:'mcq', q:'Toyota developed its production system in a short period of time.', o:['TRUE','FALSE','NOT GIVEN'], a:1, why:'"Gradually developed" → dần dần, không phải trong thời gian ngắn.'},
    {t:'mcq', q:'A kanban card asks the previous stage to supply exactly one more container.', o:['TRUE','FALSE','NOT GIVEN'], a:0, why:'Đoạn B: "make or deliver exactly one more container".'},
    {t:'mcq', q:'Toyota paid workers a bonus each time they stopped the line.', o:['TRUE','FALSE','NOT GIVEN'], a:2, why:'Bài chỉ nói công nhân được khuyến khích dừng dây chuyền; không nói tiền thưởng.'},
    {t:'mcq', q:'Lean methods are now used only in manufacturing.', o:['TRUE','FALSE','NOT GIVEN'], a:1, why:'Đoạn D: dùng cả ở bệnh viện, công ty phần mềm, cơ quan nhà nước.'},
    {t:'h', text:'Questions 10–13', note:'Complete the summary using the words in the box. Write ONE word for each answer.', box:['stock · supermarkets · defect · fragile · warehouses · bonus · faster']},
    {t:'gap', q:'Just-in-time reduces the money tied up in unused ______.', a:['stock'], why:'Đoạn C: factories held very little stock.'},
    {t:'gap', q:'Kanban was reportedly inspired by ______.', a:['supermarkets'], why:'Đoạn B.'},
    {t:'gap', q:'Workers could stop the line when they saw a ______.', a:['defect'], why:'Đoạn C: "when they noticed a defect".'},
    {t:'gap', q:'Critics say that a system with almost no spare parts is ______.', a:['fragile'], why:'Đoạn E: "also fragile".'}
  ]}
]);

add('ielts', 'writing', [
{ id:'xiw1', title:'Đề mẫu · Writing Task 1 · Biểu đồ đường có hình (20 phút)', minutes:20, minWords:150,
  prompt:'The graph below shows the number of people who enrolled in online short certificate courses in three fields in one country between 2021 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  img: lineChart({title:'Enrolments in online certificate courses (thousands)', x:['2021','2022','2023','2024','2025'], max:100, unit:'thousand people', series:[['Data analytics',[20,32,45,61,78]],['IT support',[35,38,40,41,42]],['Cybersecurity',[10,14,22,36,55]]]}),
  imgAlt:'Line graph, thousands of enrolments 2021-2025. Data analytics: 20, 32, 45, 61, 78. IT support: 35, 38, 40, 41, 42. Cybersecurity: 10, 14, 22, 36, 55.',
  note:'Biểu đồ và số liệu do Na vẽ để luyện tập, không phải số liệu thật.'},
{ id:'xiw2', title:'Đề mẫu · Writing Task 1 · Biểu đồ tròn (20 phút)', minutes:20, minWords:150,
  prompt:'The pie charts below show how a logistics company spent its operating budget in 2015 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
  img: pieChart({title:'Operating budget 2015', parts:[['Fuel',38],['Staff',30],['Warehousing',20],['Technology',7],['Other',5]]}) + pieChart({title:'Operating budget 2025', parts:[['Fuel',29],['Staff',27],['Warehousing',14],['Technology',24],['Other',6]]}),
  imgAlt:'Two pie charts. 2015: Fuel 38%, Staff 30%, Warehousing 20%, Technology 7%, Other 5%. 2025: Fuel 29%, Staff 27%, Warehousing 14%, Technology 24%, Other 6%.',
  note:'Số liệu minh họa do Na soạn.'}
]);

add('ielts', 'speaking', [
{ id:'xis1', title:'Đề mẫu · Part 2 + 3 · Người có công việc kinh doanh thành công', prep:60, resp:120,
  prompt:'Describe a person you know who runs a successful small business.', items:['who this person is','how you know him or her','what the business does','and explain why you think the business is successful']},
{ id:'xis2', title:'Đề mẫu · Part 3 · Kinh doanh và khởi nghiệp', prep:0, resp:300, prompt:'Discussion: business and start-ups.', items:['What makes some small businesses fail in their first year?','Should governments give financial support to young entrepreneurs? Why or why not?','How has social media changed the way small businesses find customers?','Do you think university should teach students how to start a business?']},
{ id:'xis3', title:'Đề mẫu · Part 1 · Học trực tuyến và công nghệ', prep:0, resp:240, prompt:'Answer each question in two to four sentences.', items:['Have you ever taken a course online?','What do you like or dislike about studying on a screen?','Which website or app do you use most for learning?','Would you pay for an online certificate? Why or why not?']}
]);
/* ================= TOEIC ================= */
const p1 = (n, opts) => [['N','Number ' + n + '. Look at the picture marked number ' + n + ' in your test book.'],['PAUSE',1], ...opts.map((t, k) => ['M', 'ABCD'[k] + '. ' + t])];
const p2 = (q, sq, opts) => [[sq, q],['PAUSE',0.6], ...opts.map((t, k) => [sq === 'W' ? 'M' : 'W', 'ABC'[k] + '. ' + t])];
add('toeic', 'listening', [
{ id:'xtl1', title:'Đề mẫu · Part 1 · Mô tả tranh (4 câu)', perItem:true, source:OWN,
  instr:'Như đề thật: bốn câu mô tả (A)–(D) chỉ được đọc, không in trong đề. Bấm ▶ Nghe ở từng câu, nhìn tranh và chọn câu mô tả đúng nhất. Tranh do Na tự vẽ.',
  qs:[
    {t:'mcq', img:SC.office, q:'Chọn câu mô tả đúng nhất bức tranh.', o:['A','B','C','D'], a:1, audio:p1(1, ['The woman is closing a window.','The woman is typing on a laptop.','The woman is watering a plant.','The woman is putting on a jacket.']), why:'(B) đúng: người phụ nữ đang gõ máy tính. Các câu khác nhắc vật có trong tranh (cửa sổ, cây) nhưng hành động sai.'},
    {t:'mcq', img:SC.warehouse, q:'Chọn câu mô tả đúng nhất bức tranh.', o:['A','B','C','D'], a:2, audio:p1(2, ['Some boxes are being loaded into a truck.','A worker is climbing a ladder.','A forklift is carrying a box.','The shelves are empty.']), why:'(C) đúng. (D) sai vì kệ đầy thùng; (A) không có xe tải.'},
    {t:'mcq', img:SC.cafe, q:'Chọn câu mô tả đúng nhất bức tranh.', o:['A','B','C','D'], a:0, audio:p1(3, ['A server is handing a cup to a customer.','Some chairs are stacked on a table.','A customer is reading a menu outside.','The counter is being cleaned.']), why:'(A) đúng. Bẫy (C): có chữ MENU nhưng không ai đang đọc ở bên ngoài.'},
    {t:'mcq', img:SC.airport, q:'Chọn câu mô tả đúng nhất bức tranh.', o:['A','B','C','D'], a:1, audio:p1(4, ['Passengers are boarding a plane.','Some people are waiting in line.','A man is lifting a suitcase onto a shelf.','A departure board is being repaired.']), why:'(B) đúng: hành khách xếp hàng ở quầy. Bảng giờ bay có trong tranh nhưng không ai đang sửa.'}
  ]},
{ id:'xtl2', title:'Đề mẫu · Part 2 · Hỏi – đáp (8 câu)', perItem:true, source:OWN,
  instr:'Như đề thật: câu hỏi và ba câu trả lời (A)–(C) chỉ được đọc một lần. Chú ý bẫy từ phát âm giống nhau và câu trả lời gián tiếp.',
  qs:[
    {t:'mcq', q:'Nghe và chọn câu trả lời phù hợp nhất.', o:['A','B','C'], a:1, audio:p2('When does the training session start?', 'W', ['In the main conference room.','At nine thirty tomorrow.','Yes, it was very useful.']), why:'Hỏi "When" → cần thời gian (B). (A) trả lời "Where"; (C) trả lời Yes/No.'},
    {t:'mcq', q:'Nghe và chọn câu trả lời phù hợp nhất.', o:['A','B','C'], a:0, audio:p2('Who is responsible for ordering office supplies?', 'M', ['Linda in Accounting handles that.','They are on the second shelf.','I ordered the salad.']), why:'"Who" → người (A). (C) lặp từ "order" để gây nhiễu.'},
    {t:'mcq', q:'Nghe và chọn câu trả lời phù hợp nhất.', o:['A','B','C'], a:1, audio:p2('Why was the shipment delayed?', 'W', ['By express mail.','There was a problem at the port.','About two hundred boxes.']), why:'"Why" → lý do (B).'},
    {t:'mcq', q:'Nghe và chọn câu trả lời phù hợp nhất.', o:['A','B','C'], a:0, audio:p2('Would you like me to send you the report, or will you print it yourself?', 'M', ['Please email it to me.','It is a quarterly report.','The printer is new.']), why:'Câu hỏi lựa chọn → chọn một phương án (A).'},
    {t:'mcq', q:'Nghe và chọn câu trả lời phù hợp nhất.', o:['A','B','C'], a:1, audio:p2('Have you met our new marketing director yet?', 'W', ['The meeting is at three.','No, but I am looking forward to it.','She directed the film.']), why:'(B) trả lời trực tiếp. (A) "meeting" gần âm "met"; (C) "directed" gần "director".'},
    {t:'mcq', q:'Nghe và chọn câu trả lời phù hợp nhất.', o:['A','B','C'], a:1, audio:p2('How much does it cost to rent a booth at the trade fair?', 'M', ['It is in Singapore this year.','Around fifteen hundred dollars.','For three days.']), why:'"How much" → giá tiền (B).'},
    {t:'mcq', q:'Nghe và chọn câu trả lời phù hợp nhất.', o:['A','B','C'], a:0, audio:p2('Let\'s ask the IT team to check the projector.', 'W', ['Good idea. I will call them now.','The project is almost finished.','No, I checked in yesterday.']), why:'Câu đề nghị → đồng ý (A). (B) "project" gần "projector"; (C) "checked in" gần "check".'},
    {t:'mcq', q:'Nghe và chọn câu trả lời phù hợp nhất.', o:['A','B','C'], a:1, audio:p2('The client wants to move the deadline to Friday.', 'M', ['I moved here last year.','That gives us two more days, at least.','Fried rice, please.']), why:'Câu trần thuật → phản hồi hợp lý (B). Bẫy âm "moved", "Fried".'}
  ]},
{ id:'xtl3', title:'Đề mẫu · Part 3 · Hội thoại, có bảng thông tin (6 câu)', plays:1, source:OWN,
  instr:'Hai đoạn hội thoại, mỗi đoạn 3 câu hỏi. Đề thật cho khoảng 8 giây sau mỗi câu hỏi; ở đây có khoảng lặng để đọc câu hỏi trước. Câu có bảng: nhìn bảng khi nghe.',
  script:[
    ['N','Questions 1 through 3 refer to the following conversation.'],['PAUSE',8],
    ['W','Hi Marcus, it is Jenna from the Riverside store. Our delivery of printer paper has not arrived. It was supposed to be here on Tuesday.'],
    ['M','I am sorry about that, Jenna. One of our trucks broke down near the highway, so all of this week\'s deliveries are running a day late.'],
    ['W','I see. The problem is, we are almost out of paper, and we have a big printing job for a client tomorrow morning.'],
    ['M','In that case, I can send ten boxes with a courier this afternoon, at no extra charge. The rest of your order will arrive on Thursday.'],
    ['W','That would be great. Thank you.'],
    ['N','Questions 4 through 6 refer to the following conversation and schedule.'],['PAUSE',10],
    ['M','Sandra, I have just had a call from the software company. Their trainer\'s flight has been delayed, so she will not get here in time for her session this afternoon.'],
    ['W','The one at three o\'clock in Room D? That is a pity. Twenty people signed up for it.'],
    ['M','She suggested doing it tomorrow at the same time instead. Room D is free then.'],
    ['W','OK, let\'s do that. I will email everyone about the change right away.']],
  qs:[
    {t:'h', text:'Questions 1–3'},
    {t:'mcq', q:'Why is the woman calling?', o:['(A) To place a new order','(B) To report a late delivery','(C) To cancel a printing job','(D) To ask for a refund'], a:1, why:'"Our delivery of printer paper has not arrived."'},
    {t:'mcq', q:'What caused the problem?', o:['(A) A vehicle broke down.','(B) A product was out of stock.','(C) An address was wrong.','(D) The weather was bad.'], a:0, why:'"One of our trucks broke down."'},
    {t:'mcq', q:'What does the man offer to do?', o:['(A) Give a discount','(B) Send part of the order today','(C) Contact the client','(D) Change the delivery company'], a:1, why:'"Send ten boxes with a courier this afternoon" = một phần đơn hàng hôm nay.'},
    {t:'h', text:'Questions 4–6', img:table({title:'Training Schedule — Thursday', head:['Room','Time','Session'], rows:[['Room A','9:00','Sales update'],['Room B','10:30','Safety training'],['Room C','1:00','Customer service'],['Room D','3:00','New software']]})},
    {t:'mcq', q:'Look at the graphic. Which session will be moved?', o:['(A) Sales update','(B) Safety training','(C) Customer service','(D) New software'], a:3, why:'"The one at three o\'clock in Room D" → bảng cho thấy 3:00, Room D là New software.'},
    {t:'mcq', q:'Why will the session be moved?', o:['(A) A room is being repaired.','(B) A trainer is delayed.','(C) Too few people signed up.','(D) The software is not ready.'], a:1, why:'"Their trainer\'s flight has been delayed."'},
    {t:'mcq', q:'What will the woman do next?', o:['(A) Book another room','(B) Call the airline','(C) Email the participants','(D) Print new handouts'], a:2, why:'"I will email everyone about the change right away."'}
  ]},
{ id:'xtl4', title:'Đề mẫu · Part 4 · Bài nói ngắn (6 câu)', plays:1, source:OWN,
  instr:'Hai bài nói (tin nhắn ghi âm, thông báo), mỗi bài 3 câu hỏi.',
  script:[
    ['N','Questions 1 through 3 refer to the following recorded message.'],['PAUSE',8],
    ['W','Thank you for calling Greenline Office Furniture. Our showroom is open Monday to Saturday, from nine a.m. to six p.m. Please note that from next month, we will also be open on Sundays, from ten to four. If you are calling about an existing order, please have your order number ready, and press one. To speak to our design team about furniture for a new office, press two. You can also book a free design consultation on our website.'],
    ['N','Questions 4 through 6 refer to the following announcement.'],['PAUSE',8],
    ['M','Good morning, and welcome to the second day of the Asia Logistics Forum. Before we begin, a few announcements. The keynote speech by Doctor Lena Park has been moved from the main hall to Hall B, because of a technical problem with the sound system. Lunch will be served on the terrace at twelve thirty. And please remember to scan the code on your badge at every session. This is how you will receive your certificate of attendance at the end of the forum.']],
  qs:[
    {t:'h', text:'Questions 1–3'},
    {t:'mcq', q:'What kind of business is Greenline?', o:['(A) A design school','(B) A furniture company','(C) A moving service','(D) A real estate agency'], a:1, why:'"Greenline Office Furniture… our showroom".'},
    {t:'mcq', q:'What will change next month?', o:['(A) The showroom will open on Sundays.','(B) Prices will increase.','(C) A new branch will open.','(D) Phone orders will stop.'], a:0, why:'"From next month, we will also be open on Sundays."'},
    {t:'mcq', q:'What can listeners do on the website?', o:['(A) Track an order','(B) Apply for a job','(C) Book a free consultation','(D) Download a catalog'], a:2, why:'"Book a free design consultation on our website."'},
    {t:'h', text:'Questions 4–6'},
    {t:'mcq', q:'Where is the announcement being made?', o:['(A) At a trade show','(B) At a conference','(C) On a ship','(D) At an airport'], a:1, why:'"The second day of the Asia Logistics Forum… keynote speech".'},
    {t:'mcq', q:'Why has the keynote speech been moved?', o:['(A) The speaker arrived late.','(B) The main hall is too small.','(C) There is a sound system problem.','(D) Lunch is being served there.'], a:2, why:'"Because of a technical problem with the sound system."'},
    {t:'mcq', q:'Why should listeners scan their badges?', o:['(A) To enter the terrace','(B) To get a certificate','(C) To vote for a speaker','(D) To order lunch'], a:1, why:'"This is how you will receive your certificate of attendance."'}
  ]}
]);

add('toeic', 'reading', [
{ id:'xtr1', title:'Đề mẫu · Part 5 · Hoàn thành câu (10 câu, 6 phút)', source:OWN, instr:'Chọn từ hoặc cụm từ đúng nhất. Đề thật có 30 câu; nên làm mỗi câu dưới 30 giây.',
  qs:[
    {t:'mcq', q:'Ms. Tran will ______ the new procedures at Monday\'s meeting.', o:['(A) explain','(B) explanation','(C) explanatory','(D) explained'], a:0, why:'Sau "will" cần động từ nguyên mẫu.'},
    {t:'mcq', q:'All employees must complete the safety course ______ the end of March.', o:['(A) by','(B) until','(C) since','(D) during'], a:0, why:'"By + thời điểm" = trước hạn chót. "Until" dùng cho hành động kéo dài.'},
    {t:'mcq', q:'The quarterly report was ______ than we expected.', o:['(A) long','(B) longer','(C) longest','(D) length'], a:1, why:'Có "than" → so sánh hơn.'},
    {t:'mcq', q:'Please submit your expense claims ______ through the online system.', o:['(A) direct','(B) directly','(C) direction','(D) directed'], a:1, why:'Bổ nghĩa cho động từ "submit" → trạng từ.'},
    {t:'mcq', q:'______ the heavy rain, the outdoor product launch went ahead as planned.', o:['(A) Although','(B) Despite','(C) Because','(D) However'], a:1, why:'Sau chỗ trống là cụm danh từ → "Despite". "Although" cần mệnh đề.'},
    {t:'mcq', q:'The supplier has agreed to ______ the delivery deadline by two days.', o:['(A) extend','(B) expend','(C) extent','(D) expense'], a:0, why:'"Extend a deadline" = gia hạn. Các từ còn lại gần hình thức nhưng khác nghĩa.'},
    {t:'mcq', q:'Neither the manager ______ her assistant was available for comment.', o:['(A) or','(B) and','(C) nor','(D) but'], a:2, why:'Cặp "neither… nor".'},
    {t:'mcq', q:'Our customer service team ______ over 500 calls since the campaign began.', o:['(A) receives','(B) has received','(C) receiving','(D) will receive'], a:1, why:'"Since + mốc quá khứ" → hiện tại hoàn thành.'},
    {t:'mcq', q:'Applicants ______ have at least two years of sales experience are encouraged to apply.', o:['(A) whose','(B) which','(C) who','(D) whom'], a:2, why:'Đại từ quan hệ làm chủ ngữ, chỉ người → "who".'},
    {t:'mcq', q:'The company\'s profits rose ______ after it entered the Thai market.', o:['(A) significant','(B) significance','(C) significantly','(D) signify'], a:2, why:'Bổ nghĩa cho động từ "rose" → trạng từ.'}
  ]},
{ id:'xtr2', title:'Đề mẫu · Part 6 · Hoàn thành đoạn văn (4 câu)', source:{name:'Na viết, dựa trên ý của VOA Learning English, "How to Write a Good Email" (4/2/2025)', url:'https://learningenglish.voanews.com/a/how-to-write-a-good-email/5649722.html', lic:'Ý gốc thuộc phạm vi công cộng'},
  instr:'Đọc thư nội bộ và chọn đáp án cho từng chỗ trống, kể cả chỗ trống điền cả câu như đề thật.',
  passage:['To: All staff','From: Office Manager','Subject: Writing clearer emails','Starting next month, all departments will follow a few simple rules for internal email. First, every message must have a clear subject line. Words such as "Important" or "Urgent" on their own do not tell the reader (1) ______ the email is about.','Second, put the most important information in the first two sentences. (2) ______','Third, keep messages short but polite. (3) ______ you need a quick decision, say so and give a deadline. Finally, check names and attachments before you click "Send".','Thank you for your (4) ______.'],
  qs:[
    {t:'mcq', q:'(1)', o:['(A) that','(B) what','(C) which','(D) whose'], a:1, why:'"Tell the reader what the email is about" – mệnh đề danh từ, "what" = cái gì.'},
    {t:'mcq', q:'(2)', o:['(A) This saves readers time and makes your request clear.','(B) Our office will be closed next Monday.','(C) Please return your laptop to the IT team.','(D) The new printers have finally arrived.'], a:0, why:'Câu chèn phải giải thích lý do của quy tắc vừa nêu.'},
    {t:'mcq', q:'(3)', o:['(A) Unless','(B) If','(C) Whether','(D) Despite'], a:1, why:'Điều kiện thông thường → "If". "Unless" sai nghĩa.'},
    {t:'mcq', q:'(4)', o:['(A) cooperate','(B) cooperative','(C) cooperation','(D) cooperatively'], a:2, why:'Sau tính từ sở hữu "your" cần danh từ.'}
  ]},
{ id:'xtr3', title:'Đề mẫu · Part 7 · Đọc hiểu đơn và kép (7 câu)', source:OWN,
  instr:'Đọc thông báo (câu 1–3), sau đó đọc thư và lịch học (câu 4–7) rồi trả lời. Câu kép yêu cầu kết hợp thông tin hai văn bản.',
  passage:['NOTICE — Halvorsen Logistics, Staff Development','Halvorsen Logistics will pay the full certification fee for employees who complete an approved online certificate course between 1 March and 30 June. Approved courses include Project Management, Data Analytics and Supply Chain Fundamentals. To apply, submit the online form on the staff portal at least two weeks before your course begins. Employees who have worked for the company for less than six months are not eligible. Questions should be sent to the Training Team.','———','E-MAIL · To: Training Team · From: Minh Anh Le, Warehouse Supervisor · Date: 25 February · Subject: Course application','I joined Halvorsen two years ago and would like to take the Supply Chain Fundamentals course. I see from the schedule that there are two start dates. Because I work night shifts throughout April, I would prefer the earlier group. Could you also tell me whether the course has a final exam?','———','COURSE SCHEDULE','Project Management · starts 4 March · 6 weeks · final project','Data Analytics · starts 11 March · 8 weeks · online exam','Supply Chain Fundamentals · starts 18 March or 15 April · 5 weeks · weekly quizzes'],
  qs:[
    {t:'h', text:'Questions 1–3 refer to the notice.'},
    {t:'mcq', q:'What is the purpose of the notice?', o:['(A) To announce a training benefit','(B) To advertise a new job','(C) To explain a change in salaries','(D) To introduce a new manager'], a:0, why:'Công ty trả phí chứng chỉ cho nhân viên → phúc lợi đào tạo.'},
    {t:'mcq', q:'What must employees do at least two weeks before a course begins?', o:['(A) Pay a deposit','(B) Submit a form','(C) Take a test','(D) Meet a manager'], a:1, why:'"Submit the online form… at least two weeks before".'},
    {t:'mcq', q:'Who is NOT eligible?', o:['(A) Part-time staff','(B) Staff working night shifts','(C) Staff with less than six months at the company','(D) Staff who already have a degree'], a:2, why:'"Less than six months… not eligible."'},
    {t:'h', text:'Questions 4–7 refer to the e-mail and schedule.'},
    {t:'mcq', q:'What is Ms. Le\'s job?', o:['(A) Training manager','(B) Warehouse supervisor','(C) Data analyst','(D) Delivery driver'], a:1, why:'Chữ ký thư: Warehouse Supervisor.'},
    {t:'mcq', q:'When will Ms. Le most likely start her course?', o:['(A) On 4 March','(B) On 11 March','(C) On 18 March','(D) On 15 April'], a:2, why:'Câu kép: cô chọn nhóm sớm hơn của Supply Chain Fundamentals → 18 March (lịch học).'},
    {t:'mcq', q:'What answer will Ms. Le most likely receive to her question?', o:['(A) The course ends with an online exam.','(B) There is no final exam; there are weekly quizzes.','(C) She must complete a final project.','(D) The exam takes place in April.'], a:1, why:'Lịch học: Supply Chain Fundamentals đánh giá bằng weekly quizzes.'},
    {t:'mcq', q:'In the e-mail, the word "prefer" is closest in meaning to', o:['(A) like better','(B) delay','(C) offer','(D) require'], a:0, why:'Prefer = thích hơn, ưu tiên chọn.'}
  ]}
]);

add('toeic', 'speaking', [
{ id:'xts1', title:'Đề mẫu · Speaking Q1–2 · Đọc to đoạn văn', prep:45, resp:45, prompt:'Read the text aloud. You have 45 seconds to prepare and 45 seconds to read.', items:[],
  read:'Email is one of the most important ways through which we communicate. The subject line is what the receiver will read first, so it should be short, but it should contain enough details for the receiver to recognize the subject. In the body, put the most important information first, and keep your message short, but polite.',
  note:'Đoạn đọc chuyển thể từ VOA Learning English (phạm vi công cộng).'},
{ id:'xts2', title:'Đề mẫu · Speaking Q3–4 · Mô tả tranh', prep:45, resp:30, prompt:'Describe the picture in as much detail as you can. You have 45 seconds to prepare and 30 seconds to speak.', items:[], img:SC.meeting,
  imgAlt:'A meeting room. A man with glasses in a teal shirt stands and points at a screen showing a rising line chart. Two colleagues sit at a wooden table, a man in red on the left and a woman in yellow on the right.'},
{ id:'xts3', title:'Đề mẫu · Speaking Q5–7 · Trả lời câu hỏi', prep:3, resp:60, prompt:'Imagine that a training company is doing research in your area. You have agreed to a telephone interview about online courses.', items:['How often do you take online courses, and what subjects do you study?','How long is a typical online course you would take, and why?','What would make you choose one online course over another?']},
{ id:'xts4', title:'Đề mẫu · Speaking Q11 · Bày tỏ quan điểm', prep:45, resp:60, prompt:'Do you agree or disagree with the following statement? "Companies should pay for employees to earn professional certificates." Give reasons and examples.', items:[]}
]);
add('toeic', 'writing', [
{ id:'xtw1', title:'Đề mẫu · Writing Q1–5 · Viết câu theo tranh', minutes:2, minWords:5, prompt:'Write ONE sentence that is based on the picture. You must use the two words below. You can change the forms of the words and use them in any order.\n\nforklift / carry', img:SC.warehouse,
  imgAlt:'Warehouse with shelves full of boxes; a yellow forklift carries a box; a worker in red stands on the right.'},
{ id:'xtw2', title:'Đề mẫu · Writing Q6–7 · Trả lời yêu cầu bằng email', minutes:10, minWords:60, prompt:'Read the e-mail.\n\nFrom: Training Team\nTo: All staff\nSubject: Online certificate courses\n\nThe company will pay for staff to complete one online certificate course this year. Please reply and tell us which course you would like to take and how it will help you in your job.\n\nDirections: Respond to the e-mail as if you are an employee. In your e-mail, give TWO reasons for your choice and ask ONE question.'}
]);
/* ================= TOEFL iBT (dạng thức từ 21/01/2026) ================= */
const rs = (q, sq, opts) => [[sq, q]];
add('toefl', 'listening', [
{ id:'xfl1', title:'Đề mẫu · Listen and Choose a Response (6 câu)', perItem:true, source:OWN,
  instr:'Dạng câu mới của TOEFL iBT 2026: nghe một câu nói ngắn trong đời sống đại học, chọn câu đáp lại phù hợp nhất (các phương án hiện trên màn hình).',
  qs:[
    {t:'mcq', q:'Nghe và chọn câu đáp lại phù hợp nhất.', audio:[['W','Do you know if the library is open late during exam week?']], o:['(A) Yes, it stays open until midnight.','(B) I borrowed three books last week.','(C) The exam was easier than I expected.','(D) It is on the second floor.'], a:0, why:'Hỏi giờ mở cửa → (A).'},
    {t:'mcq', q:'Nghe và chọn câu đáp lại phù hợp nhất.', audio:[['M','I missed the lecture this morning. Could I borrow your notes?']], o:['(A) The lecture hall is very large.','(B) Sure, I will send you a copy tonight.','(C) I usually take the bus.','(D) No, the professor was not late.'], a:1, why:'Lời nhờ vả → đồng ý và nói cách làm (B).'},
    {t:'mcq', q:'Nghe và chọn câu đáp lại phù hợp nhất.', audio:[['W','The deadline for the research proposal has been moved to Friday.']], o:['(A) Great, that gives me two more days to finish.','(B) I moved into the dorm on Friday.','(C) The proposal was approved last year.','(D) Research is my favourite subject.'], a:0, why:'Phản hồi tự nhiên với thông tin hạn nộp mới (A). (B) bẫy từ "moved".'},
    {t:'mcq', q:'Nghe và chọn câu đáp lại phù hợp nhất.', audio:[['M','Are you going to sign up for the career fair, or are you too busy?']], o:['(A) The fair is in the main gym.','(B) I have already registered, actually.','(C) It was a busy weekend.','(D) Careers advice is free.'], a:1, why:'Câu hỏi lựa chọn → trả lời gián tiếp nhưng rõ ý (B).'},
    {t:'mcq', q:'Nghe và chọn câu đáp lại phù hợp nhất.', audio:[['W','Why didn\'t you join the study group yesterday?']], o:['(A) In the student centre.','(B) I had a part-time shift at the café.','(C) About ten people.','(D) Yes, I joined it.'], a:1, why:'"Why" → lý do (B).'},
    {t:'mcq', q:'Nghe và chọn câu đáp lại phù hợp nhất.', audio:[['M','This printer keeps jamming. Who should I tell about it?']], o:['(A) Try the help desk in the computer lab.','(B) I printed it in colour.','(C) It costs ten cents a page.','(D) No, it is not my printer.'], a:0, why:'"Who should I tell" → chỉ nơi/người giải quyết (A).'}
  ]},
{ id:'xfl2', title:'Đề mẫu · Listen to a Conversation (3 câu)', plays:1, source:OWN,
  instr:'Hội thoại giữa sinh viên và nhân viên trường. Nghe một lần, sau đó trả lời.',
  script:[
    ['N','Listen to a conversation between a student and a librarian.'],
    ['M','Hi. I am writing a paper on supply chains, and I need some recent data, but the articles I find online all ask me to pay.'],
    ['W','You should not have to pay. As a student, you can access most journals for free through the library website. You just need to log in with your student account first.'],
    ['M','Oh, I did not know that. I was searching on a general search engine.'],
    ['W','That is a common mistake. Also, if a journal is not in our collection, you can request the article through interlibrary loan. It usually arrives by email within three days.'],
    ['M','Three days is fine. My paper is due next week.'],
    ['W','Then you have time. And if you would like help choosing search terms, our research workshop is on Thursday afternoon.']],
  qs:[
    {t:'mcq', q:'What is the student\'s problem?', o:['(A) He cannot find a topic for his paper.','(B) Online articles ask him to pay.','(C) His student account is locked.','(D) The library is closed this week.'], a:1, why:'"The articles I find online all ask me to pay."'},
    {t:'mcq', q:'What does the librarian say about interlibrary loan?', o:['(A) It costs a small fee.','(B) Articles usually arrive within three days.','(C) It is only for teachers.','(D) Books must be collected in person.'], a:1, why:'"It usually arrives by email within three days."'},
    {t:'mcq', q:'Why does the librarian mention the workshop?', o:['(A) To help the student choose search terms','(B) To invite him to give a presentation','(C) To explain a new library rule','(D) To recommend a part-time job'], a:0, why:'"If you would like help choosing search terms…"'}
  ]},
{ id:'xfl3', title:'Đề mẫu · Listen to an Academic Talk · Hiệu ứng ôn giãn cách (4 câu)', plays:1, source:{name:'Na viết bài giảng theo kiến thức tâm lý học phổ thông (đường cong quên của Ebbinghaus)', lic:'Dùng cho học tập'},
  instr:'Bài giảng ngắn kiểu lớp học đại học, có ngắt nghỉ tự nhiên. Ghi chú khi nghe.',
  script:[
    ['N','Listen to part of a talk in a psychology class.'],
    ['W','Today I want to talk about something every student can use: the spacing effect. In the eighteen eighties, the German psychologist Hermann Ebbinghaus tested his own memory by learning lists of nonsense syllables. He found that he forgot most of the material surprisingly quickly, within the first day or so. We now call this pattern the forgetting curve.'],
    ['W','But Ebbinghaus also noticed something encouraging. When he reviewed the lists again, at intervals, the forgetting slowed down. Each review made the memory more durable. In other words, studying something four times spread over a week works better than studying it four times in one evening, even though the total time is the same.'],
    ['W','So why do students still cram the night before an exam? Partly because cramming feels effective. Right after a long session, the material seems familiar, and familiarity is easily mistaken for real learning. Spaced practice, by contrast, often feels harder, because you have to work to recall things. That effort, however, is exactly what strengthens memory.']],
  qs:[
    {t:'mcq', q:'What is the talk mainly about?', o:['(A) The life of a German psychologist','(B) Why spreading out study sessions helps memory','(C) How to write nonsense syllables','(D) The best time of day to study'], a:1, why:'Chủ đề: spacing effect – ôn giãn cách.'},
    {t:'mcq', q:'According to the professor, what did Ebbinghaus find first?', o:['(A) People remember lists better in the evening.','(B) Most material is forgotten quickly.','(C) Nonsense syllables are easy to learn.','(D) Memory improves with age.'], a:1, why:'"He forgot most of the material surprisingly quickly."'},
    {t:'mcq', q:'Why does the professor compare four sessions in a week with four sessions in one evening?', o:['(A) To show that total study time matters most','(B) To show that spacing is more effective','(C) To criticise Ebbinghaus\'s method','(D) To recommend shorter exams'], a:1, why:'Cùng tổng thời gian nhưng giãn cách hiệu quả hơn.'},
    {t:'mcq', q:'Why does cramming feel effective, according to the professor?', o:['(A) Familiar material is mistaken for real learning.','(B) It uses less total time.','(C) Teachers recommend it.','(D) It reduces stress before exams.'], a:0, why:'"Familiarity is easily mistaken for real learning."'}
  ]}
]);
add('toefl', 'reading', [
{ id:'xfr1', title:'Đề mẫu · Read in Daily Life (5 câu)', source:OWN, instr:'Đọc văn bản thường gặp ở trường và trả lời. Dạng câu mới của TOEFL iBT 2026.',
  passage:['CAMPUS NOTICE — Career Centre','Professional Certificate Week, 10–14 March','Free one-hour workshops introduce short online certificates in data analytics, project management and cybersecurity. Workshops are held in Room 204 of the Student Centre at 4 p.m. each day. Places are limited to 30 students, so registration on the Career Centre website is required. Students who attend three or more workshops will receive a voucher that covers the exam fee for one certificate.','———','TEXT MESSAGE from Tom: Hey, I signed us both up for Tuesday and Wednesday. The Thursday one is full already. Can you get there early on Tuesday? I\'ll be coming straight from the lab.'],
  qs:[
    {t:'mcq', q:'What is the main purpose of the notice?', o:['(A) To announce free career workshops','(B) To advertise a new degree programme','(C) To change the location of a class','(D) To recruit Career Centre staff'], a:0, why:'Thông báo các buổi workshop miễn phí.'},
    {t:'mcq', q:'What must students do before attending?', o:['(A) Pay a small fee','(B) Register online','(C) Take a placement test','(D) Bring a laptop'], a:1, why:'"Registration on the Career Centre website is required."'},
    {t:'mcq', q:'How can a student get an exam voucher?', o:['(A) By attending at least three workshops','(B) By arriving early','(C) By writing a report','(D) By studying cybersecurity'], a:0, why:'"Students who attend three or more workshops…"'},
    {t:'mcq', q:'Why can Tom and his friend not attend on Thursday?', o:['(A) Tom has a lab class.','(B) The workshop is full.','(C) The room has changed.','(D) The workshop was cancelled.'], a:1, why:'"The Thursday one is full already."'},
    {t:'mcq', q:'Based on the messages, how many workshops have the two students registered for?', o:['(A) One','(B) Two','(C) Three','(D) Five'], a:1, why:'Tuesday và Wednesday = 2 buổi. Suy luận: chưa đủ 3 để nhận voucher.'}
  ]},
{ id:'xfr2', title:'Đề mẫu · Read an Academic Passage · Phương pháp từ khóa (5 câu)', source:VOA('Images Can Help You Retain Vocabulary','https://learningenglish.voanews.com/a/images-can-help-you-retain-vocabulary/5651046.html','11/3/2025'),
  instr:'Bài học thuật ngắn khoảng 200 từ, như dạng bài đọc học thuật mới của TOEFL.',
  passageTitle:'The keyword method',
  passage:['Many language learners try to memorise new words by translating them into their first language. Researchers and teachers point out that this rarely produces lasting results, because a translation does not create strong connections in the brain. Memory depends heavily on such connections.','One technique designed to build them is the keyword method, a type of mnemonic. The learner finds a familiar word that sounds similar to the new word and then creates a vivid mental image that links the two. To remember "bald", meaning having little or no hair, a learner might picture a ball with a face and no hair on top, holding the image for around fifteen seconds.','Memory competitors have long relied on similar strategies; one former United States memory champion describes them as "the art of memory". Teachers add an important condition, however: images and word maps work best when the words already have meaning for the learner, for example after a topic has been discussed. Lists memorised without context are quickly lost.'],
  qs:[
    {t:'mcq', q:'Why does the author mention translation in paragraph 1?', o:['(A) To present it as the most effective method','(B) To explain a common approach that often fails','(C) To describe how memory champions train','(D) To compare two languages'], a:1, why:'Dịch nghĩa là cách phổ biến nhưng ít hiệu quả lâu dài.'},
    {t:'mcq', q:'The word "vivid" in paragraph 2 is closest in meaning to', o:['(A) clear and strong','(B) short and simple','(C) old and familiar','(D) written'], a:0, why:'Vivid = sống động, rõ nét.'},
    {t:'mcq', q:'In the keyword method, the learner links the new word to', o:['(A) its translation','(B) a similar-sounding familiar word','(C) a word with the opposite meaning','(D) a list of related words'], a:1, why:'"A familiar word that sounds similar".'},
    {t:'mcq', q:'What condition do teachers add?', o:['(A) Images must be drawn on paper.','(B) Words should already be meaningful to the learner.','(C) Learners should study alone.','(D) Only beginners should use images.'], a:1, why:'"Work best when the words already have meaning for the learner".'},
    {t:'mcq', q:'What can be inferred about lists memorised without context?', o:['(A) They are useful in exams.','(B) They are not retained for long.','(C) They are preferred by teachers.','(D) They improve pronunciation.'], a:1, why:'"Lists memorised without context are quickly lost."'}
  ]}
]);
add('toefl', 'writing', [
{ id:'xfw1', title:'Đề mẫu · Write for an Academic Discussion (10 phút)', minutes:10, minWords:100,
  prompt:'Your professor is teaching a class on business and education. Write a post responding to the professor\'s question. In your response, express and support your opinion and make a contribution to the discussion in your own words.\n\nPROFESSOR: Many companies now accept short online certificates as evidence of skills. Should employers treat these certificates as equal to a university degree when hiring? Why or why not?\n\nANNA: I think certificates show practical, up-to-date skills, which is what employers really need. A degree from ten years ago may say less about what someone can do today.\n\nKHANG: I disagree. A degree shows that a person can commit to a long programme and think critically across many subjects. A four-week course cannot show that.'}
]);
add('toefl', 'speaking', [
{ id:'xfs1', title:'Đề mẫu · Take an Interview · Thói quen học tập (4 câu, mỗi câu 45 giây)', prep:0, resp:180, prompt:'An interviewer is asking students about how they learn. Answer each question. Speak for about 45 seconds per question.', items:['Tell me about a skill you have recently started learning.','Do you prefer to learn new skills alone or with other people? Why?','Some people say that online courses will replace traditional classes. What is your opinion?','What advice would you give a new student who wants to improve their English quickly?']}
]);

/* ================= VSTEP (B1–C1, Thông tư 09/2026) ================= */
const ann = (t) => [['N', t]];
add('vstep', 'listening', [
{ id:'xvl1', title:'Đề mẫu · Part 1 · 8 thông báo ngắn (8 câu)', perItem:true, source:OWN,
  instr:'Như đề VSTEP: mỗi câu nghe một thông báo hoặc hướng dẫn ngắn, chọn A, B, C hoặc D. Đề thật nghe một lần; câu hỏi và phương án in sẵn.',
  qs:[
    {t:'mcq', q:'1. What time will the library close today?', audio:ann('Attention, please. Because of a staff meeting, the university library will close early today, at four thirty, instead of the usual time of eight p.m. Normal opening hours will return tomorrow.'), o:['A. 4:30 p.m.','B. 4:00 p.m.','C. 8:00 p.m.','D. 8:30 p.m.'], a:0, why:'"Close early today, at four thirty".'},
    {t:'mcq', q:'2. Where should passengers for Da Nang go?', audio:ann('Passengers on flight VN one two six to Da Nang, please note that your departure gate has changed from gate five to gate eleven. Boarding will begin in twenty minutes.'), o:['A. Gate 5','B. Gate 11','C. Gate 12','D. Gate 20'], a:1, why:'Đổi từ cổng 5 sang cổng 11.'},
    {t:'mcq', q:'3. What should students bring to the exam?', audio:ann('For tomorrow\'s English test, please bring your student card and two pencils. Mobile phones and dictionaries are not allowed in the exam room.'), o:['A. A dictionary and a pen','B. A mobile phone','C. A student card and pencils','D. A laptop'], a:2, why:'"Bring your student card and two pencils."'},
    {t:'mcq', q:'4. Why is the swimming pool closed?', audio:ann('The campus swimming pool will be closed this weekend for cleaning and repairs to the heating system. We apologise for any inconvenience.'), o:['A. For a competition','B. For cleaning and repairs','C. Because of bad weather','D. Because of a holiday'], a:1, why:'"For cleaning and repairs".'},
    {t:'mcq', q:'5. How much is the discount for students?', audio:ann('This month, the city museum is offering a special price for students. Just show your student card at the ticket office and you will receive thirty percent off the normal entrance fee.'), o:['A. 13%','B. 20%','C. 30%','D. 50%'], a:2, why:'"Thirty percent off".'},
    {t:'mcq', q:'6. What are listeners asked to do?', audio:ann('Good morning, everyone. Before the presentation starts, please switch your phones to silent mode, and make sure you have signed the attendance sheet at the door.'), o:['A. Turn off the lights','B. Sign an attendance sheet','C. Ask questions now','D. Leave their bags outside'], a:1, why:'Hai yêu cầu: để điện thoại im lặng và ký danh sách; chỉ (B) có trong phương án.'},
    {t:'mcq', q:'7. When will the bus leave?', audio:ann('Students joining the field trip to the factory, the bus will leave from the main gate at seven fifteen, not seven o\'clock as written on the poster. Please arrive ten minutes early.'), o:['A. 7:00','B. 7:05','C. 7:15','D. 7:50'], a:2, why:'Bẫy: tấm áp phích ghi 7:00; giờ đúng là 7:15.'},
    {t:'mcq', q:'8. What is the speaker mainly talking about?', audio:ann('The Student Support Office now offers free one-to-one sessions on writing professional emails and CVs. Each session lasts thirty minutes, and you can book a time on the university website.'), o:['A. A new library rule','B. Free writing support sessions','C. A job interview','D. A website problem'], a:1, why:'Chủ đề: các buổi hỗ trợ viết email và CV miễn phí.'}
  ]},
{ id:'xvl2', title:'Đề mẫu · Part 2 + Part 3 · Hội thoại và bài giảng (9 câu)', plays:1,
  source:{name:'Bài giảng Part 3 chuyển thể từ VOA Learning English, "How to Write a Good Email" (4/2/2025); hội thoại Part 2 do Na viết', url:'https://learningenglish.voanews.com/a/how-to-write-a-good-email/5649722.html', lic:'Phần VOA thuộc phạm vi công cộng'},
  instr:'Part 2: một hội thoại, 4 câu hỏi. Part 3: một bài nói, 5 câu hỏi. Có thời gian đọc câu hỏi trước như đề thật; nghe một lần.',
  script:[
    ['N','Part 2. You will hear a conversation between two students, Lan and Peter, about a group project. You have twenty seconds to read questions 1 to 4.'],['PAUSE',20],
    ['W','Peter, have you finished the survey questions for our marketing project?'],
    ['M','Almost. I have written fifteen questions, but I think it is too many. People will not answer a long survey.'],
    ['W','I agree. Let\'s keep it to ten. Our teacher said the survey should take less than five minutes.'],
    ['M','OK. And how are we going to collect the answers? On paper, or online?'],
    ['W','Online is easier. We can share the link in the class group chat and on the faculty page.'],
    ['M','Good idea. When should we send it out?'],
    ['W','How about Monday morning? Then we have the whole week to analyse the results before the presentation on Friday.'],
    ['N','Part 3. You will hear a talk about writing good emails. You have twenty seconds to read questions 5 to 9.'],['PAUSE',20],
    ['M','Email is one of the most important ways through which we communicate, and writing a good one can mean the difference between someone writing back, and someone ignoring your message. An email has four parts: the subject line, the opening, the body, and the closing.'],
    ['M','The subject line is what the receiver reads first, and it is usually the most important part. It should be short, but detailed enough for the receiver to recognise the subject. Writing only the word important does not give enough information. A better subject line would be: meeting tomorrow at ten to discuss new changes.'],
    ['M','The opening depends on how formal the relationship is. For a friend or a colleague, hello and the person\'s name is fine. In a formal situation, when you know the person\'s name, use dear, followed by their title and family name.'],
    ['M','In the body, put the most important information first. If the reader does not know you, introduce yourself in the first few lines. Keep the message short, but polite. Finally, the closing is usually one or two words, such as kind regards, followed by your name, and where you work.']],
  qs:[
    {t:'h', text:'Part 2 · Questions 1–4'},
    {t:'mcq', q:'1. What is the problem with Peter\'s survey?', o:['A. It has too many questions.','B. It is not finished at all.','C. It is written in Vietnamese.','D. It is too difficult.'], a:0, why:'"Fifteen questions… too many".'},
    {t:'mcq', q:'2. How many questions do they decide to include?', o:['A. Five','B. Ten','C. Fifteen','D. Twenty'], a:1, why:'"Let\'s keep it to ten."'},
    {t:'mcq', q:'3. How will they collect the answers?', o:['A. On paper','B. By phone','C. Online','D. In interviews'], a:2, why:'"Online is easier."'},
    {t:'mcq', q:'4. When is their presentation?', o:['A. Monday','B. Wednesday','C. Thursday','D. Friday'], a:3, why:'"Before the presentation on Friday". Bẫy: thứ Hai là ngày gửi khảo sát.'},
    {t:'h', text:'Part 3 · Questions 5–9'},
    {t:'mcq', q:'5. According to the speaker, which part of an email is usually the most important?', o:['A. The opening','B. The subject line','C. The body','D. The closing'], a:1, why:'"Usually the most important part".'},
    {t:'mcq', q:'6. Why is "important" a poor subject line?', o:['A. It is too long.','B. It sounds rude.','C. It does not give enough information.','D. It is too formal.'], a:2, why:'"Does not give enough information."'},
    {t:'mcq', q:'7. When should you use "Dear" + title + family name?', o:['A. When writing to a friend','B. In a formal situation when you know the name','C. When you do not know the name','D. Only when writing to teachers'], a:1, why:'"In a formal situation, when you know the person\'s name".'},
    {t:'mcq', q:'8. What should come first in the body of an email?', o:['A. A joke','B. The closing','C. The most important information','D. A list of attachments'], a:2, why:'"Put the most important information first."'},
    {t:'mcq', q:'9. What should the closing include, apart from one or two words?', o:['A. Your name and where you work','B. A new subject line','C. The date and time','D. A question'], a:0, why:'"Followed by your name, and where you work."'}
  ]}
]);
add('vstep', 'reading', [
{ id:'xvr1', title:'Đề mẫu · Reading · Học kỹ năng mới với chứng chỉ ngắn (10 câu, 15 phút)', source:VOA('Learn New Skills with Microcredentials','https://learningenglish.voanews.com/a/learn-new-skills-with-microcredentials-/7908673.html','7/1/2025'),
  instr:'Như một bài đọc VSTEP: 10 câu gồm ý chính, chi tiết, từ vựng trong ngữ cảnh, quy chiếu đại từ và suy luận. Đề thật có 4 bài đọc trong 60 phút.',
  passage:['(1) In today\'s workplace, what you learned in your usual college courses may not be very useful later in life. In information technology, for example, workers might never use BASIC, a computer language taught in the 1990s, but they might need to know Python or SQL. For many students and workers, the answer is a professional certificate programme, called a microcredential.','(2) UNESCO defines a microcredential as professional certification that centres on a set of learning outcomes in a narrow field. It is completed over a shorter time than a traditional university programme, from a week to a month.','(3) The most popular fields are data analytics, information technology support and cybersecurity. The courses are often developed by technology businesses, which provide a certificate when a student finishes. A recent report says that 51 percent of colleges in the United States that offer microcredentials also give school credit for them, and more plan to do so.','(4) For students, a tool called Credential Finder offers a way to search by field of study or industry. University advisors can also help. In Ukraine, the government is trying to meet its shortage of skilled workers with an initiative that helps people find training and employment.','(5) Many providers let learners use the materials for free, but payment is required to earn a certification. One provider charges $59 a month or $399 a year. For courses that universities offer for credit, the price depends on the school.'],
  qs:[
    {t:'mcq', q:'1. What is the passage mainly about?', o:['A. The history of computer languages','B. Short professional certificate programmes','C. Studying in the United States','D. Unemployment in Ukraine'], a:1, why:'Toàn bài nói về microcredentials.'},
    {t:'mcq', q:'2. Why does the writer mention BASIC and Python?', o:['A. To show that some college skills become out of date','B. To recommend learning BASIC','C. To compare two universities','D. To explain how to write code'], a:0, why:'Ví dụ cho ý câu đầu đoạn 1.'},
    {t:'mcq', q:'3. The word "narrow" in paragraph 2 is closest in meaning to', o:['A. wide','B. limited','C. difficult','D. new'], a:1, why:'Narrow field = lĩnh vực hẹp, giới hạn.'},
    {t:'mcq', q:'4. How long does a microcredential usually take?', o:['A. Less than a day','B. From a week to a month','C. About a year','D. Four years'], a:1, why:'Đoạn 2.'},
    {t:'mcq', q:'5. The word "which" in paragraph 3 refers to', o:['A. fields','B. courses','C. technology businesses','D. students'], a:2, why:'"Technology businesses, which provide a certificate…"'},
    {t:'mcq', q:'6. According to paragraph 3, what percentage of US colleges offering microcredentials give credit?', o:['A. 15%','B. 41%','C. 51%','D. 59%'], a:2, why:'51 percent. Bẫy: 59 là phí tháng.'},
    {t:'mcq', q:'7. Which of the following is NOT mentioned as a way to find the right course?', o:['A. Credential Finder','B. University advisors','C. Asking employers directly','D. Searching by industry'], a:2, why:'Bài không nhắc việc hỏi nhà tuyển dụng.'},
    {t:'mcq', q:'8. Why is Ukraine mentioned?', o:['A. As an example of a government training initiative','B. Because it has the most microcredentials','C. To show that courses are expensive','D. Because the report was written there'], a:0, why:'Ví dụ về sáng kiến của chính phủ.'},
    {t:'mcq', q:'9. What can be inferred from paragraph 5?', o:['A. All microcredentials are free.','B. Learners may study for free but pay for the certificate.','C. Universities never charge for courses.','D. Monthly payment is cheaper over a year.'], a:1, why:'"Use the materials for free, but payment is required to earn a certification."'},
    {t:'mcq', q:'10. Which is the best title for the passage?', o:['A. Why College Is a Waste of Time','B. Microcredentials: Short Courses for New Skills','C. How to Become a Programmer','D. Free Courses from Universities'], a:1, why:'Tiêu đề bao quát nội dung.'}
  ]}
]);
add('vstep', 'speaking', [
{ id:'xvs1', title:'Đề mẫu · Part 2 · Thảo luận giải pháp (4 phút)', prep:60, resp:180, prompt:'Situation: Your class has to choose ONE activity to improve students\' English speaking skills this semester. Three options are suggested: (1) an English club every Friday, (2) an online speaking app with AI feedback, (3) a weekly conversation exchange with international students. Which option do you think is the best? Give reasons and explain why you did not choose the other options.', items:[]},
{ id:'xvs2', title:'Đề mẫu · Part 3 · Phát triển chủ đề có sơ đồ ý (5 phút)', prep:60, resp:240, prompt:'Topic: Short online certificates are a good way for university students to prepare for work. Use the ideas in the mind map and your own ideas. Then answer the follow-up questions.', items:['Follow-up: Would you pay for an online certificate? Why or why not?','Follow-up: Should universities give credit for these certificates?','Follow-up: What are the disadvantages of studying only online?'],
  img: mindmap('Online certificates for students', ['up-to-date skills','short and flexible','cost of the exam','recognition by employers','your own idea…']),
  imgAlt:'Mind map. Centre: Online certificates for students. Branches: up-to-date skills; short and flexible; cost of the exam; recognition by employers; your own idea.'}
]);
add('vstep', 'writing', [
{ id:'xvw1', title:'Đề mẫu · Task 1 · Email trả lời (20 phút, ≥ 120 từ)', minutes:20, minWords:120, prompt:'You received an email from your friend Mai:\n\n"Hi! I\'m thinking of taking a short online certificate course in data analytics this summer, but I\'m not sure if it\'s worth the money or if I will have enough time with my part-time job. You took one last year, right? What was it like? What advice can you give me?"\n\nWrite an email to reply to Mai. You should write at least 120 words. Do not include your real name or address.'}
]);
})();
