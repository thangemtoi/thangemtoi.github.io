(function(){
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const who = sp => sp === 'N' ? 'Người dẫn' : (sp[0] === 'W' ? 'Nữ' : 'Nam') + ({1:' (Mỹ)', 2:' (Anh)', 3:' (Úc)', 4:' (Canada)'}[sp[1]] || '');
  const box = document.getElementById('list');
  let tok = 0;
  function browserSay(lines, btn){
    if (!('speechSynthesis' in window)) { alert('Trình duyệt này không có giọng đọc.'); return; }
    speechSynthesis.cancel(); const my = ++tok; btn.textContent = '■ Dừng giọng trình duyệt';
    btn.onclick = () => { tok++; speechSynthesis.cancel(); reset(); };
    const reset = () => { btn.textContent = '▶ Giọng trình duyệt (bản đang dùng)'; btn.onclick = () => browserSay(lines, btn); };
    const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
    const pick = sp => { const acc = {1:/US/, 2:/GB/, 3:/AU/}[sp[1]] || (sp === 'N' || sp.length === 1 ? null : /US/); const pool = acc ? vs.filter(v => acc.test(v.lang)) : vs; return pool[sp[0] === 'W' ? 0 : Math.min(1, pool.length - 1)] || vs[0]; };
    (async () => {
      for (const [sp, t] of lines) {
        if (my !== tok) return;
        if (sp === 'PAUSE') { await new Promise(r => setTimeout(r, Math.min(3, +t) * 1000)); continue; }
        await new Promise(r => { const u = new SpeechSynthesisUtterance(t); const v = pick(sp); if (v) { u.voice = v; u.lang = v.lang; } u.pitch = sp[0] === 'W' ? 1.08 : 0.92; u.onend = u.onerror = r; speechSynthesis.speak(u); });
      }
      if (my === tok) reset();
    })();
  }
  fetch('../audio-review/manifest.json', {cache: 'no-store'}).then(r => r.ok ? r.json() : null).then(m => {
    const items = m && m.items ? Object.entries(m.items) : [];
    if (!items.length) { box.innerHTML = '<div class="card empty"><b>Chưa có audio để duyệt.</b><p>Audio sẽ xuất hiện ở đây sau khi Thầy thêm khóa Google Cloud vào kho và lượt tạo audio chạy xong.</p></div>'; return; }
    box.innerHTML = items.map(([id, it], k) => `<div class="card"><div class="muted" style="font-size:14px">${esc(it.group)}</div><h3 style="margin:.2em 0">${esc(it.title)}</h3>
      <audio controls preload="none" src="../${esc(it.file)}"></audio>
      <div><span class="tag">${Math.floor(it.secs / 60)}:${String(it.secs % 60).padStart(2, '0')}</span><span class="tag">${it.chars} ký tự</span>${it.voices.map(v => `<span class="tag">${esc(v.replace('Chirp3-HD-', ''))}</span>`).join('')}</div>
      <p><button data-k="${k}">▶ Giọng trình duyệt (bản đang dùng)</button></p>
      <details><summary>Lời thoại</summary>${it.lines.map(([sp, t]) => sp === 'PAUSE' ? `<p class="muted">[im lặng ${esc(t)} giây]</p>` : `<p><b>${who(sp)}:</b> ${esc(t)}</p>`).join('')}</details></div>`).join('');
    box.querySelectorAll('button[data-k]').forEach(b => b.onclick = () => browserSay(items[+b.dataset.k][1].lines, b));
  }).catch(() => { box.innerHTML = '<div class="card empty">Chưa tải được danh sách audio.</div>'; });
})();
