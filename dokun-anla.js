/* Dodo Sözlük · dokun-anla okuma
   Ders sayfasındaki Rusça kelimeleri dokunulabilir yapar ve küçük bir pencerede
   sözlük bilgisini gösterir. Sunucu gerekmez; kartlar yalnız tarayıcıda saklanır.

   Sayfanın içinde şu veri bloğu olmalı (site üreticisi yazar):
   <script type="application/json" id="dodo-sozcukler">{ "вышла": [ {okunuş}, ... ], ... }  (script etiketiyle kapanır)
   Anahtar: vurgusuz, küçük harfli biçim (ё korunur).
   Her okunuş:  l  sözlük biçimi (vurgulu)          zorunlu
                t  tür (ör. "fiil · сов.")           zorunlu
                f  bu biçim (ör. "geçmiş zaman · dişil · tekil")
                m  anlamlar listesi                   zorunlu
                u  sözlük sayfasının adı (/k/<u>.html), yoksa bağlantı çıkmaz
                p  görünüş çifti, y  hal yönetimi, n  kısa not
   Bir kelime birden çok okunuşa sahipse hepsi gösterilir. Metinde belli bir
   okunuşu seçmek için kelimeyi <span data-da-r="1">…</span> içine almak yeterli.
*/
{
 const veriEl = document.getElementById("dodo-sozcukler");
 const SOZ = veriEl ? (() => { try { return JSON.parse(veriEl.textContent); } catch (e) { return {}; } })() : {};
 const ALAN = document.querySelector("[data-dokun-anla]") || document.querySelector("main") || document.body;
 const SOZLUK_ADRES = "/k/";
 const KART_ANAHTAR = window.DODO_KART_ANAHTAR || "dodo-kartlarim-v1";
 const VURGU = /́/g;
 const anahtar = s => s.replace(VURGU, "").toLowerCase();
 const vurgusuz = s => s.replace(VURGU, "");
 const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
 const ATLA = new Set(["A", "BUTTON", "SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "CODE", "PRE", "H1"]);
 const KELIME = /[А-Яа-яЁё́]+(?:-[А-Яа-яЁё́]+)*/g;

 const kartlar = () => { try { return JSON.parse(localStorage.getItem(KART_ANAHTAR)) || []; } catch (e) { return []; } };
 const kartKaydet = k => { try { localStorage.setItem(KART_ANAHTAR, JSON.stringify(k)); } catch (e) {} };
 const kartVar = l => kartlar().some(c => c.l === l);

 /* 1. Metindeki kelimeleri sar */
 const yurut = document.createTreeWalker(ALAN, NodeFilter.SHOW_TEXT, {
  acceptNode(n) {
   for (let p = n.parentElement; p && p !== ALAN.parentElement; p = p.parentElement) {
    if (ATLA.has(p.tagName) || p.classList.contains("da-w") || p.classList.contains("da-pop") || p.hasAttribute("data-da-atla")) return NodeFilter.FILTER_REJECT;
   }
   return /[А-Яа-яЁё]/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
  }
 });
 const dugumler = [];
 while (yurut.nextNode()) dugumler.push(yurut.currentNode);
 dugumler.forEach(n => {
  const t = n.nodeValue, parca = document.createDocumentFragment();
  let son = 0, m, var_ = false;
  KELIME.lastIndex = 0;
  while ((m = KELIME.exec(t))) {
   const k = anahtar(m[0]);
   if (!SOZ[k]) continue;
   var_ = true;
   if (m.index > son) parca.append(t.slice(son, m.index));
   const s = document.createElement("span");
   s.className = "da-w"; s.tabIndex = 0; s.setAttribute("role", "button");
   s.dataset.k = k; s.textContent = m[0];
   const ust = n.parentElement && n.parentElement.closest("[data-da-r]");
   s.dataset.r = ust ? ust.dataset.daR : 0;
   s.setAttribute("aria-label", vurgusuz(m[0]) + ": anlamını göster");
   parca.append(s);
   son = m.index + m[0].length;
  }
  if (!var_) return;
  if (son < t.length) parca.append(t.slice(son));
  n.replaceWith(parca);
 });

 /* 2. Açılır pencere */
 const pop = document.createElement("div");
 pop.className = "da-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-labelledby", "da-form"); pop.hidden = true;
 const arka = document.createElement("div"); arka.className = "da-backdrop";
 document.body.append(arka, pop);
 const sesVar = "speechSynthesis" in window;
 let acik = null;

 const okunus = o => {
  let h = `<dl>`;
  if (o.f) h += `<dt>Bu biçim</dt><dd>${esc(o.f)}</dd>`;
  h += `<dt>Anlamı</dt><dd>${o.m.length > 1 ? "<ol>" + o.m.map(x => `<li>${esc(x)}</li>`).join("") + "</ol>" : esc(o.m[0] || "")}</dd>`;
  if (o.y) h += `<dt>Yönetimi</dt><dd class="ru" lang="ru">${esc(o.y)}</dd>`;
  h += `</dl>`;
  if (o.n) h += `<p class="note">${esc(o.n)}</p>`;
  return h;
 };
 const basOkunus = o => `<p class="lemma">Sözlük biçimi: <b lang="ru">${esc(o.l)}</b> · ${esc(o.t)}${o.p ? ` · <span lang="ru">${esc(o.p)}</span>` : ""}</p>`;

 function ac(w) {
  kapat(false);
  const liste = SOZ[w.dataset.k], r = Math.min(+w.dataset.r || 0, liste.length - 1), o = liste[r];
  const kayitli = kartVar(o.l);
  let h = `<div class="head"><div class="form" id="da-form" lang="ru">${esc(w.textContent)}</div><button class="close" type="button" aria-label="Kapat">×</button></div>`;
  h += basOkunus(o) + okunus(o);
  liste.forEach((d, i) => { if (i !== r) h += `<details><summary>Aynı yazılan başka biçim</summary>${basOkunus(d)}${okunus(d)}</details>`; });
  h += `<div class="acts">`;
  if (o.u) h += `<a class="da-btn pri" href="${SOZLUK_ADRES + encodeURIComponent(o.u)}.html">Sözlükte aç</a>`;
  h += `<button class="da-btn" type="button" data-act="kart" aria-pressed="${kayitli}">${kayitli ? "Kartlarımda ✓" : "Kartlarıma ekle"}</button>`;
  if (kayitli) h += `<a class="da-btn da-kl" href="/yds-calis.html">Kartlarım →</a>`;
  if (sesVar) h += `<button class="da-btn" type="button" data-act="ses">Dinle</button>`;
  h += `</div>`;
  pop.innerHTML = h; pop.hidden = false;
  w.classList.add("on"); acik = { w, o };
  yerlestir(w); arka.classList.add("on");
  pop.querySelector(".close").focus({ preventScroll: true });
 }
 function yerlestir(w) {
  if (window.matchMedia && window.matchMedia("(max-width:640px)").matches) { pop.style.left = ""; pop.style.top = ""; return; }
  const r = w.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
  let x = r.left + window.scrollX + r.width / 2 - pw / 2;
  x = Math.max(window.scrollX + 12, Math.min(x, window.scrollX + document.documentElement.clientWidth - pw - 12));
  let y = r.bottom + window.scrollY + 8;
  if (r.bottom + ph + 16 > window.innerHeight && r.top - ph - 8 > 0) y = r.top + window.scrollY - ph - 8;
  pop.style.left = x + "px"; pop.style.top = y + "px";
 }
 function kapat(odak = true) {
  if (!acik) return;
  pop.hidden = true; arka.classList.remove("on"); acik.w.classList.remove("on");
  if (odak) acik.w.focus({ preventScroll: true });
  acik = null;
 }
 function isaretle() {
  const l = new Set(kartlar().map(c => c.l));
  ALAN.querySelectorAll(".da-w").forEach(w => { const s = SOZ[w.dataset.k]; w.classList.toggle("saved", l.has(s[Math.min(+w.dataset.r || 0, s.length - 1)].l)); });
 }

 ALAN.addEventListener("click", e => { const w = e.target.closest(".da-w"); if (w) { if (acik && acik.w === w) kapat(); else ac(w); } });
 ALAN.addEventListener("keydown", e => { const w = e.target.closest(".da-w"); if (w && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); ac(w); } });
 document.addEventListener("keydown", e => { if (e.key === "Escape") kapat(); });
 document.addEventListener("click", e => { if (acik && !pop.contains(e.target) && !e.target.closest(".da-w")) kapat(false); });
 window.addEventListener("resize", () => { if (acik) yerlestir(acik.w); });
 pop.addEventListener("click", e => {
  if (e.target.closest(".close")) { kapat(); return; }
  const b = e.target.closest("[data-act]"); if (!b || !acik) return;
  if (b.dataset.act === "kart") {
   let k = kartlar();
   if (kartVar(acik.o.l)) k = k.filter(c => c.l !== acik.o.l);
   else k.push({ l: acik.o.l, u: acik.o.u || null, m: acik.o.m[0] || "", t: acik.o.t, eklendi: new Date().toLocaleDateString("sv") });
   kartKaydet(k);
   const v = kartVar(acik.o.l);
   b.setAttribute("aria-pressed", v); b.textContent = v ? "Kartlarımda ✓" : "Kartlarıma ekle";
   const kl = pop.querySelector(".da-kl");
   if (v && !kl) b.insertAdjacentHTML("afterend", `<a class="da-btn da-kl" href="/yds-calis.html">Kartlarım →</a>`); else if (!v && kl) kl.remove();
   isaretle();
   document.dispatchEvent(new CustomEvent("dodo-kartlar-degisti"));
  }
  if (b.dataset.act === "ses") {
   try {
    const u = new SpeechSynthesisUtterance(vurgusuz(acik.w.textContent));
    u.lang = "ru-RU"; u.rate = 0.8;
    const ses = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("ru"));
    if (ses) u.voice = ses;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
   } catch (e) {}
  }
 });
 isaretle();
}
