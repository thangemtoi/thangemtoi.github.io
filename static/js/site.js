(function(){
  // Language switch (VI / EN), remembered on this device
  var b=document.body,bv=document.getElementById("lvi"),be=document.getElementById("len");
  var tVi=b.dataset.tvi||document.title,tEn=b.dataset.ten||document.title;
  function setL(l){
    b.dataset.l=l;document.documentElement.lang=l;
    if(bv){bv.setAttribute("aria-pressed",l==="vi");be.setAttribute("aria-pressed",l==="en");}
    document.title=l==="vi"?tVi:tEn;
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
