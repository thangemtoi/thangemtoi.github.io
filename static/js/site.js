(function(){
  // Language switch (VI / EN), remembered on this device
  var b=document.body,bv=document.getElementById("lvi"),be=document.getElementById("len");
  var tVi=b.dataset.tvi||document.title,tEn=b.dataset.ten||document.title;
  function setL(l){
    b.dataset.l=l;document.documentElement.lang=l;
    if(bv){bv.setAttribute("aria-pressed",l==="vi");be.setAttribute("aria-pressed",l==="en");}
    document.title=l==="vi"?tVi:tEn;
    document.querySelectorAll("img[data-alt-en]").forEach(function(i){if(i.dataset.altVi===undefined)i.dataset.altVi=i.alt;i.alt=l==="en"?i.dataset.altEn:i.dataset.altVi});
    try{localStorage.setItem("hmt-lang",l)}catch(_){}
  }
  var start="vi";
  try{start=localStorage.getItem("hmt-lang")||((navigator.language||"vi").toLowerCase().indexOf("vi")===0?"vi":"en")}catch(_){}
  setL(start);
  if(bv){bv.addEventListener("click",function(){setL("vi")});be.addEventListener("click",function(){setL("en")});}

  // Copy buttons
  var msg=document.getElementById("copied");
  document.querySelectorAll(".copy").forEach(function(btn){
    btn.addEventListener("click",function(){
      var t=btn.dataset.c;
      if(navigator.clipboard){navigator.clipboard.writeText(t).then(function(){if(msg)msg.textContent=(b.dataset.l==="vi"?"Đã chép ":"Copied ")+t},function(){if(msg)msg.textContent=t})}
      else if(msg){msg.textContent=t}
    });
  });

  // Contact form: without a Formspree ID it opens the visitor's email app with the message filled in
  var f=document.getElementById("cform");
  if(f&&f.dataset.mailto){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var who=f.elements["who"].value,name=f.elements["name"].value,mail=f.elements["email"].value,txt=f.elements["message"].value;
      var subject="["+who+"] "+name;
      var body=txt+"\n\n— "+name+" ("+mail+")";
      window.location.href="mailto:"+f.dataset.mailto+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
    });
  }
})();

// Hành trình: lọc theo mảng
(function(){
  var btns=document.querySelectorAll(".tf");if(!btns.length)return;
  btns.forEach(function(b){b.addEventListener("click",function(){
    var f=b.dataset.f;btns.forEach(function(x){x.classList.toggle("on",x===b)});
    document.querySelectorAll(".tl-y").forEach(function(y){
      var any=false;
      y.querySelectorAll(".tl-i").forEach(function(i){var ok=f==="all"||i.dataset.c===f;i.hidden=!ok;if(ok)any=true});
      y.hidden=!any;
    });
  })});
})();

// Lịch: trạng thái theo thời gian thực (giờ Việt Nam)
(function(){
  var items=document.querySelectorAll(".le");if(!items.length)return;
  var vi=function(){return document.body.dataset.l==="vi"};
  function parse(s,end){
    if(s.length<=10)return new Date(s+(end?"T23:59:59":"T00:00:00")+"+07:00");
    return new Date(s+":00+07:00");
  }
  function days(ms){return Math.ceil(ms/86400000)}
  function fmt(d){return d.toLocaleDateString(vi()?"vi-VN":"en-GB",{day:"2-digit",month:"2-digit",timeZone:"Asia/Ho_Chi_Minh"})}
  function run(){
    var now=new Date(),cur=[],next=null;
    items.forEach(function(li){
      var s=parse(li.dataset.s,false),e=li.dataset.e.length<=10?parse(li.dataset.e,true):parse(li.dataset.e,false);
      if(li.dataset.s.length>10&&li.dataset.e===li.dataset.s)e=new Date(s.getTime()+3600000);
      var st=li.querySelector(".st");li.classList.remove("is-now","is-done","is-next");
      if(now>e){li.classList.add("is-done");st.className="st st-done";st.textContent=vi()?"Đã diễn ra":"Done"}
      else if(now>=s){li.classList.add("is-now");st.className="st st-now";st.textContent=vi()?"Đang diễn ra":"Happening now";cur.push(li)}
      else{var n=days(s-now);st.className="st st-soon";st.textContent=vi()?("Còn "+n+" ngày"):("In "+n+(n===1?" day":" days"));if(!next||s<next.s)next={li:li,s:s}}
    });
    if(next)next.li.classList.add("is-next");
    var title=function(li){var t=li.querySelector("strong "+(vi()?".v":".e"))||li.querySelector("strong");return t.textContent.trim()};
    var a=document.getElementById("live-now"),b=document.getElementById("live-next");
    if(cur.length){a.textContent=(vi()?"Đang diễn ra: ":"Now: ")+cur.map(title).join(" · ")}
    else{a.textContent=vi()?"Hiện không có sự kiện công khai nào đang diễn ra":"No public event is happening right now"}
    b.textContent=next?((vi()?"Tiếp theo: ":"Next: ")+title(next.li)+" ("+fmt(next.s)+")"):(vi()?"Không còn sự kiện nào trong năm.":"No more events this year.");
  }
  run();setInterval(run,60000);
  ["lvi","len"].forEach(function(id){var x=document.getElementById(id);if(x)x.addEventListener("click",function(){setTimeout(run,0)})});
})();

/* Góc cảm nhận sinh viên: 3 cột, mỗi cột một lớp; cả 3 cột đổi thẻ cùng lúc mỗi 8 giây, dừng khi rê chuột hoặc chạm */
(function(){
  var box=document.querySelector('[data-rot]'); if(!box) return;
  var cols=[].map.call(box.querySelectorAll('.vcol'),function(col){
    var cs=col.querySelectorAll('.vcard'); return {c:+col.getAttribute('data-c'),cards:cs,i:Math.floor(Math.random()*cs.length)};
  });
  if(!cols.length) return;
  var r=0, t=null, still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var many=cols.some(function(o){return o.cards.length>1;});
  box.classList.add('on');
  function paint(){ cols.forEach(function(o,k){ var cd=o.cards[o.i]; cd.className=cd.className.replace(/\bt[0-5]\b/,'t'+(((r+2*k)%6+6)%6)); cd.classList.add('cur'); }); }
  function step(d){ r+=d; cols.forEach(function(o){ if(o.cards.length<2) return; o.cards[o.i].classList.remove('cur'); o.i=(o.i+d+o.cards.length)%o.cards.length; }); paint(); }
  function play(){ if(still||!many) return; stop(); t=setInterval(function(){step(1)},8000); }
  function stop(){ if(t){clearInterval(t); t=null;} }
  paint();
  if(!many){ box.querySelector('.vnav').style.display='none'; return; }
  box.querySelector('.vprev').addEventListener('click',function(){step(-1);play();});
  box.querySelector('.vnext').addEventListener('click',function(){step(1);play();});
  box.addEventListener('mouseenter',stop); box.addEventListener('mouseleave',play);
  box.addEventListener('focusin',stop); box.addEventListener('focusout',play);
  var x0=null; box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;stop();},{passive:true});
  box.addEventListener('touchend',function(e){ if(x0===null) return; var dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>40) step(dx<0?1:-1); x0=null; play(); },{passive:true});
  play();
})();

/* Bóng chữ "Xin chào" quanh ảnh: mỗi bóng lần lượt chào bằng ngôn ngữ các nước Thầy đã đến; bóng nới rộng theo chữ */
(function(){
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var F="system-ui,'Noto Sans','Noto Sans Thai','Noto Sans Myanmar','Noto Sans Tamil','Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic','Leelawadee UI','Myanmar Text','Nirmala UI',sans-serif";
  [].forEach.call(document.querySelectorAll('.hb'),function(g,k){
    var w=(g.getAttribute('data-g')||'').split('|'), L=(g.getAttribute('data-l')||'').split('|'); if(w.length<2) return;
    var t=g.querySelector('.ht'), r=g.querySelector('.hr'), sh=g.querySelector('.hs');
    var x0=+r.getAttribute('x'), w0=+r.getAttribute('width'), f0=t.getAttribute('font-family'), fs0=+t.getAttribute('font-size'), i=0;
    t.style.transition='opacity .35s'; 
    function set(n){
      var txt=w[n]; t.textContent=txt; t.setAttribute('lang',L[n]||'');
      t.setAttribute('font-family',n===0?f0:F); t.setAttribute('font-size',fs0);
      var tw=t.getComputedTextLength(), max=210;
      if(tw+40>max){ t.setAttribute('font-size',Math.floor(fs0*(max-40)/tw)); tw=t.getComputedTextLength(); }
      var bw=Math.max(w0,Math.ceil(tw)+40);
      [r,sh].forEach(function(e){e.setAttribute('width',bw);}); t.setAttribute('x',x0+bw/2);
    }
    setTimeout(function(){ setInterval(function(){
      t.style.opacity=0; setTimeout(function(){ i=(i+1)%w.length; set(i); t.style.opacity=1; },350);
    },3600); }, 900*k+1500);
  });
})();

/* Dòng thời gian 2027: vạch "hôm nay" và tô trạng thái từng thanh */
(function(){
  var g=document.querySelector('.tl-grid'); if(!g) return;
  var y=+g.dataset.y, n=+g.dataset.n;
  function d(s,end){ return new Date((s.length<=10? s+(end?"T23:59:59":"T00:00:00") : s+":00")+"+07:00"); }
  function run(){
    var now=new Date(), t=g.querySelector('.tl-today'), y0=d(y+"-01-01",false), y1=d(y+"-12-31",true);
    if(now>=y0&&now<=y1){ var p=(now-y0)/(y1-y0)*100; t.hidden=false; t.style.left="calc((100% - var(--lw)) * "+(p/100)+")"; } else t.hidden=true;
    [].forEach.call(g.querySelectorAll('.tb'),function(b){
      var s=d(b.dataset.s,false), e=d(b.dataset.e,b.dataset.e.length<=10);
      b.classList.toggle('is-done',now>e); b.classList.toggle('is-now',now>=s&&now<=e);
    });
  }
  run(); setInterval(run,60000);
  /* Trên điện thoại, cuộn sẵn tới tháng hiện tại */
  var sc=g.parentNode, now=new Date();
  if(now.getFullYear()===y && sc.scrollWidth>sc.clientWidth){ sc.scrollLeft=Math.max(0,(g.scrollWidth-128)*(now.getMonth()/12)-40); }
})();

/* Bộ lọc bản tin UEH (trang News); chuyển từ script nội tuyến sang đây để dùng được CSP */
(function(){var r=document.getElementById('ban-tin-ueh');if(!r)return;
var bs=r.querySelectorAll('.un-f button');
bs.forEach(function(b){b.addEventListener('click',function(){
 bs.forEach(function(x){x.classList.toggle('on',x===b)});var f=b.dataset.f;
 r.querySelectorAll('.un-i').forEach(function(li){var ok=f==='all'||(f==='named'&&li.dataset.n==='1')||li.dataset.u===f;li.hidden=!ok});
 r.querySelectorAll('.un-y').forEach(function(s){s.hidden=!s.querySelector('.un-i:not([hidden])')});
})});})();
