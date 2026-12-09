(function(){
  var q=document.getElementById("q"),out=document.getElementById("sonuc"),kok=q?q.dataset.kok||"":"",D=null,bekle=[];
  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[́̀]/g,"").normalize("NFC").replace(/ё/g,"е")}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]})}
  function yukle(cb){if(D)return cb();bekle.push(cb);if(bekle.length>1)return;var s=document.createElement("script");s.src=kok+"ara.js";s.onload=function(){D=window.ARA||[];bekle.forEach(function(f){f()});bekle=[]};document.head.appendChild(s)}
  function ara(){var n=norm(q.value.trim());if(!n){out.hidden=true;return}
    yukle(function(){var bas=[],ic=[];for(var i=0;i<D.length&&bas.length<30;i++){var r=D[i],ru=r[1]+" "+r[3];
      if(ru.indexOf(n)===0||(" "+r[3]).indexOf(" "+n)>=0)bas.push(r);else if(ru.indexOf(n)>0||norm(r[2]).indexOf(n)>=0)ic.push(r)}
      var L=bas.concat(ic).slice(0,30);
      out.innerHTML=L.length?L.map(function(r){return'<a href="'+kok+'k/'+encodeURIComponent(r[0])+'.html"><b lang="ru">'+esc(r[1])+'</b><small>'+esc(r[2])+'</small></a>'}).join(""):"<p>Bulunamadı. Yazımı kontrol edin ya da Türkçe deneyin.</p>";
      out.hidden=false})}
  if(q){q.addEventListener("input",ara);q.addEventListener("focus",function(){yukle(function(){})});
    document.addEventListener("click",function(e){if(!e.target.closest(".search"))out.hidden=true});
    q.addEventListener("keydown",function(e){if(e.key==="Enter"){var a=out.querySelector("a");if(a)location.href=a.href}})}
  var w=document.getElementById("wod");
  if(w){try{var G=JSON.parse(w.dataset.gun),g=G[Math.floor(Date.now()/864e5)%G.length];
    w.innerHTML='<p class="eyebrow">Günün kelimesi</p><a href="k/'+encodeURIComponent(g[0])+'.html" lang="ru">'+esc(g[1])+'</a><p class="mean">'+esc(g[2])+'</p>'}catch(e){}}
})();
/* Rusça telaffuz düğmesi: tarayıcının kendi Rusça sesiyle okur; Rusça ses yoksa düğme hiç çıkmaz */
(function(){
  if(!("speechSynthesis" in window))return;var S=window.speechSynthesis,kuruldu=false;
  function ses(){var v=S.getVoices()||[];return v.find(function(x){return/^ru[-_]?RU$/i.test(x.lang)})||v.find(function(x){return/^ru/i.test(x.lang)})||null}
  function oku(t,b){t=t.replace(/\u0301/g,"").trim();if(!t)return;S.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="ru-RU";u.rate=0.9;var v=ses();if(v)u.voice=v;
    b.classList.add("caliyor");u.onend=u.onerror=function(){b.classList.remove("caliyor")};S.speak(u)}
  function kur(){if(kuruldu||!ses())return;kuruldu=true;
    document.querySelectorAll("h1.word[lang=ru], .ex .r, .d-ex .s").forEach(function(el){
      var b=document.createElement("button");b.type="button";b.className="btn-ses";b.textContent="🔊";b.title="Dinle";
      b.setAttribute("aria-label","Rusça telaffuz: "+el.textContent);
      b.addEventListener("click",function(e){e.preventDefault();oku(el.textContent,b)});el.insertAdjacentElement("afterend",b)})}
  kur();if(!kuruldu&&"onvoiceschanged" in S)S.addEventListener("voiceschanged",kur);
})();
