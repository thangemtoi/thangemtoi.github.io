/* thangho.org/hoc-lieu/ · học liệu chỉ hiện sau khi đăng nhập (dùng chung tài khoản English Lab).
   Trang công khai không chứa đường link tài liệu nào. Link nằm trong bảng course_materials trên Supabase,
   chỉ người đã đăng nhập và có email trong danh sách lớp mới đọc được (chính sách RLS). */
(function () {
  'use strict';
  var CFG = window.EL_CONFIG || {};
  var gate = document.getElementById('hlGate');
  var body = document.getElementById('hlBody');
  if (!gate || !body) return;
  var sb = null, session = null, isGV = false;
  var LOCK = '<svg class="hl-lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1zm2 0h6V7a3 3 0 0 0-6 0v3z"/></svg>';
  var SLOT_NAMES = {slides: ['Slide bài giảng', 'Lecture slides'], readings: ['Tài liệu đọc và bài tập', 'Readings and exercises'], videos: ['Video bài giảng', 'Lecture videos'], other: ['Tài liệu khác', 'Other materials']};
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]; }); }
  function bi(v, e) { return '<span class="v">' + esc(v) + '</span><span class="e">' + esc(e) + '</span>'; }
  function norm(k) { return String(k || '').toLowerCase().replace(/[^a-z0-9]/g, ''); }
  function safeUrl(u) { return /^https:\/\/[^\s"'<>]+$/i.test(u || '') ? u : null; }

  // Only explicit supported video providers. Build a fresh HTTPS embed URL from
  // the validated identifier; never embed arbitrary HTML or an arbitrary host.
  // URLs originate exclusively in RLS-protected course_materials rows.
  function videoEmbed(u) {
    try {
      var x = new URL(u), host = x.hostname.toLowerCase(), id = '';
      if (x.protocol !== 'https:' || x.username || x.password || x.port) return null;
      if (host === 'youtu.be') id = x.pathname.split('/').filter(Boolean)[0] || '';
      else if (host === 'youtube.com' || host === 'www.youtube.com' || host === 'm.youtube.com' || host === 'www.youtube-nocookie.com') {
        if (x.pathname === '/watch') id = x.searchParams.get('v') || '';
        else { var y = x.pathname.match(/^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})\/?$/); id = y ? y[1] : ''; }
      } else if (host === 'drive.google.com') {
        var d = x.pathname.match(/^\/file\/d\/([A-Za-z0-9_-]{20,150})(?:\/view|\/preview)?\/?$/);
        if (d) return 'https://drive.google.com/file/d/' + d[1] + '/preview';
        return null;
      } else return null;
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? 'https://www.youtube-nocookie.com/embed/' + id : null;
    } catch (_) { return null; }
  }
  function clearMaterialDOM() {
    document.querySelectorAll('.hl-slotgrp').forEach(function (g) {
      if (g.dataset.empty !== undefined) g.innerHTML = g.dataset.empty;
      if (g.getAttribute('data-slot') === 'other') g.hidden = true;
    });
    document.querySelectorAll('.hl-add,#hlBar,#hlErr').forEach(function (el) { el.remove(); });
  }


  function showGate(html) { body.hidden = true; gate.hidden = false; gate.innerHTML = html; }

  function loginForm(msg) {
    showGate(
      '<form class="hl-login" id="hlForm">' +
      '<h2>' + LOCK + bi('Đăng nhập để xem học liệu', 'Sign in to see the materials') + '</h2>' +
      '<p class="hl-sub">' + bi('Dùng tài khoản English Lab: email đã đăng ký với Thầy và mật khẩu bạn đặt.', 'Use your English Lab account: the email registered with your teacher and your password.') + '</p>' +
      (msg ? '<p class="hl-bad">' + msg + '</p>' : '') +
      '<label for="hlE">Email</label><input id="hlE" type="email" autocomplete="email" required>' +
      '<label for="hlP">' + bi('Mật khẩu', 'Password') + '</label><input id="hlP" type="password" autocomplete="current-password" minlength="8" required>' +
      '<div class="hl-row"><button class="btn" type="submit">' + bi('Đăng nhập', 'Sign in') + '</button>' +
      '<a href="/english/">' + bi('Lần đầu? Tạo tài khoản ở English Lab', 'First time? Create your account in English Lab') + '</a></div>' +
      '<p class="hl-sub">' + bi('Quên mật khẩu: liên hệ Thầy để được đặt lại.', 'Forgot your password: ask your teacher to reset it.') + '</p>' +
      '<p class="hl-msg" id="hlM" aria-live="polite"></p></form>');
    document.getElementById('hlForm').onsubmit = async function (ev) {
      ev.preventDefault();
      var m = document.getElementById('hlM');
      m.innerHTML = bi('Đang đăng nhập…', 'Signing in…');
      var email = document.getElementById('hlE').value.trim().toLowerCase();
      var r = await sb.auth.signInWithPassword({email: email, password: document.getElementById('hlP').value});
      if (r.error) { m.innerHTML = bi('Sai email hoặc mật khẩu.', 'Wrong email or password.'); return; }
      session = r.data.session; afterAuth();
    };
  }

  function notListed() {
    showGate('<div class="hl-login"><h2>' + LOCK + bi('Tài khoản chưa có trong danh sách lớp', 'This account is not on a class list yet') + '</h2>' +
      '<p class="hl-sub">' + bi('Bạn đã đăng nhập bằng ', 'You are signed in as ') + '<b>' + esc(session.user.email) + '</b>. ' +
      bi('Nếu bạn học lớp của Thầy, hãy gửi email xin quyền truy cập kèm tên lớp.', 'If you are in one of the classes, email a request for access with your class name.') + '</p>' +
      '<div class="hl-row"><button class="btn" type="button" id="hlOut">' + bi('Đăng xuất', 'Sign out') + '</button></div></div>');
    document.getElementById('hlOut').onclick = signOut;
  }

  async function signOut() { clearMaterialDOM(); try { await sb.auth.signOut(); } catch (e) {} session = null; isGV = false; loginForm(); }

  function bar() {
    var b = document.getElementById('hlBar');
    if (!b) { b = document.createElement('div'); b.id = 'hlBar'; b.className = 'hl-bar'; body.insertBefore(b, body.firstChild); }
    b.innerHTML = '<span>' + bi('Đã đăng nhập: ', 'Signed in: ') + '<b>' + esc(session.user.email) + '</b>' + (isGV ? ' · ' + bi('chế độ giảng viên', 'teacher mode') : '') + '</span>' +
      '<button type="button" class="hl-ghost" id="hlOut2">' + bi('Đăng xuất', 'Sign out') + '</button>';
    document.getElementById('hlOut2').onclick = signOut;
  }

  function render(rows) {
    var by = {};
    rows.forEach(function (r) { var k = norm(r.course_key); (by[k] = by[k] || {}); (by[k][r.slot] = by[k][r.slot] || []).push(r); });
    document.querySelectorAll('.hl-slots[data-course]').forEach(function (box) {
      var ck = box.getAttribute('data-course'), nk = norm(ck);
      box.querySelectorAll('.hl-slotgrp').forEach(function (g) {
        var slot = g.getAttribute('data-slot'), list = (by[nk] && by[nk][slot]) || [], nm = SLOT_NAMES[slot];
        if (!g.dataset.empty) g.dataset.empty = g.innerHTML;
        var html = list.map(function (r) {
          var u = safeUrl(r.url); if (!u) return '';
          var embed = slot === 'videos' ? videoEmbed(u) : null;
          if (embed) return '<div class="hl-item hl-video-item"><details class="hl-video" data-embed="' + esc(embed) + '"><summary><span class="hl-play" aria-hidden="true">▶</span><span>' + esc(r.title || nm[0]) + '</span><span class="hl-video-action">' + bi('Xem bài giảng','Watch lesson') + '</span></summary><div class="hl-video-body"><div class="hl-player" aria-live="polite"></div><a class="hl-video-fallback" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer">' + bi('Mở video trong cửa sổ mới','Open video in a new window') + ' ↗</a><p class="hl-sub">' + bi('Bài giảng chỉ hiện khi bạn có quyền truy cập học liệu. Một số video Google Drive có thể yêu cầu đăng nhập Google được cấp quyền.','Lessons appear only when you have materials access. Some Google Drive videos may require an authorised Google sign-in.') + '</p></div></details>' + (isGV ? '<button type="button" class="hl-del" data-id="' + esc(r.id) + '" aria-label="Xóa">×</button>' : '') + '</div>';
          return '<div class="hl-item"><a class="hl-slot" href="' + esc(u) + '" target="_blank" rel="noopener">' + LOCK + '<span>' + esc(r.title || nm[0]) + '</span><span class="hl-go">↗</span></a>' +
            (isGV ? '<button type="button" class="hl-del" data-id="' + r.id + '" aria-label="Xóa">×</button>' : '') + '</div>';
        }).join('');
        if (html) { g.hidden = false; g.innerHTML = (list.length > 1 || slot === 'other' ? '<p class="hl-sl">' + bi(nm[0], nm[1]) + '</p>' : '') + html; }
        else { g.innerHTML = g.dataset.empty; g.hidden = slot === 'other'; }
      });
      if (isGV) addForm(box, ck);
    });
    document.querySelectorAll('.hl-video[data-embed]').forEach(function (d) {
      d.addEventListener('toggle', function () {
        var holder = d.querySelector('.hl-player');
        if (!d.open) { holder.replaceChildren(); return; }
        if (!session || body.hidden) { d.open = false; return; }
        // Lazy creation: no network embed requests before an authorised learner opens a lesson.
        var iframe = document.createElement('iframe');
        iframe.src = d.dataset.embed;
        iframe.title = d.querySelector('summary').innerText.trim();
        iframe.loading = 'lazy';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allow = 'fullscreen; encrypted-media; picture-in-picture';
        iframe.allowFullscreen = true;
        holder.replaceChildren(iframe);
      });
    });
    if (isGV) document.querySelectorAll('.hl-del').forEach(function (b) {
      b.onclick = async function () {
        if (!confirm('Xóa tài liệu này khỏi trang?')) return;
        var r = await sb.from('course_materials').delete().eq('id', +b.dataset.id);
        if (r.error) alert('Không xóa được: ' + r.error.message); else load();
      };
    });
  }

  function addForm(box, ck) {
    var f = box.parentNode.querySelector('.hl-add');
    if (!f) {
      f = document.createElement('details'); f.className = 'hl-add';
      f.innerHTML = '<summary>+ Thêm tài liệu</summary><form>' +
        '<select name="slot"><option value="slides">Slide bài giảng</option><option value="readings">Tài liệu đọc và bài tập</option><option value="videos">Video bài giảng</option><option value="other">Tài liệu khác</option></select>' +
        '<input name="title" placeholder="Tên hiển thị (vd: Unit 1 slides)" required>' +
        '<input name="url" type="url" placeholder="https://drive.google.com/..." pattern="https://.*" required>' +
        '<input name="classes" placeholder="Chỉ cho lớp (để trống = mọi lớp; vd: COB1-001, COB1-002)">' +
        '<button class="btn" type="submit">Lưu</button><p class="hl-msg"></p></form>';
      box.parentNode.insertBefore(f, box.nextSibling);
      f.querySelector('form').onsubmit = async function (ev) {
        ev.preventDefault();
        var fd = new FormData(ev.target), msg = ev.target.querySelector('.hl-msg');
        var cls = String(fd.get('classes') || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        var r = await sb.from('course_materials').insert({course_key: ck, slot: fd.get('slot'), title: String(fd.get('title')).trim(), url: String(fd.get('url')).trim(), classes: cls.length ? cls : null});
        if (r.error) { msg.textContent = 'Không lưu được: ' + r.error.message; return; }
        ev.target.reset(); msg.textContent = 'Đã lưu.'; load();
      };
    }
  }

  async function load() {
    var r = await sb.from('course_materials').select('id,course_key,slot,title,url,sort').order('sort').order('id');
    if (r.error) {
      var missing = /course_materials|relation|schema cache/i.test(r.error.message || '');
      body.hidden = false; bar();
      var n = document.getElementById('hlErr') || document.createElement('p');
      n.id = 'hlErr'; n.className = 'hl-bad';
      n.innerHTML = missing ? bi('Kho học liệu chưa được bật trên máy chủ. Thầy sẽ cập nhật sớm.', 'The materials store is not switched on yet.') : bi('Không tải được học liệu, hãy thử tải lại trang.', 'Could not load the materials; try reloading.');
      document.getElementById('hlBar').after(n);
      return;
    }
    var e = document.getElementById('hlErr'); if (e) e.remove();
    render(r.data || []);
  }

  async function afterAuth() {
    var email = session.user.email;
    var ok = false;
    try { var c = await sb.rpc('is_allowed_email', {e: email}); ok = !!c.data; } catch (e) {}
    if (!ok) { notListed(); return; }
    try { var g = await sb.rpc('my_class_code'); isGV = g.data === 'GV'; } catch (e) { isGV = false; }
    gate.hidden = true; gate.innerHTML = ''; body.hidden = false; bar(); load();
  }

  async function start() {
    if (!window.supabase || !CFG.supabaseUrl) { showGate('<p class="hl-bad">' + bi('Không kết nối được máy chủ đăng nhập.', 'Could not reach the sign-in server.') + '</p>'); return; }
    sb = window.supabase.createClient(CFG.supabaseUrl, CFG.supabaseKey);
    var s = await sb.auth.getSession();
    session = s.data.session;
    if (session) afterAuth(); else loginForm();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
