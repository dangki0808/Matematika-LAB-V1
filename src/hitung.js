/* ====== HITUNG CEPAT ====== */
const HC={
 tk:['Tambah dan kurang',r=>{const a=r.i(12,99),b=r.i(11,89);return r.f()<.5?[`${a} + ${b}`,a+b]:a>b?[`${a} − ${b}`,a-b]:[`${b+a} − ${b}`,a]}],
 kali:['Perkalian',r=>{const a=r.i(3,12),b=r.i(3,r.f()<.3?25:12);return[`${a} × ${b}`,a*b]}],
 bagi:['Pembagian',r=>{const a=r.i(3,12),b=r.i(3,12);return[`${a*b} : ${a}`,b]}],
 neg:['Bilangan negatif',r=>{const a=r.nz(-15,15),b=r.i(-15,-1),k=r.i(0,2);return k===0?[`${a} + (${b})`,a+b]:k===1?[`${a} − (${b})`,a-b]:[`${a} × (${b})`,a*b]}],
 pec:['Pecahan',r=>{const b=r.pick([2,3,4,5,6]),d=r.pick([2,3,4,5,6,8]),a=r.i(1,b-1),c=r.i(1,d-1),k=r.i(0,2);const v=k===0?[a*d+c*b,b*d]:k===1?[a*c,b*d]:[a*d,b*c];return[`$\\frac{${a}}{${b}}${['+','\\times',':'][k]}\\frac{${c}}{${d}}$`,v]}],
 per:['Persen',r=>{const p=r.pick([5,10,15,20,25,30,40,50,60,75]),n=r.pick([20,40,60,80,120,160,200,240,300,400]);return[`${p}% dari ${n}`,p*n/100]}],
 kua:['Kuadrat dan akar',r=>{const a=r.i(4,20);return r.f()<.5?[`$${a}^2$`,a*a]:[`$\\sqrt{${a*a}}$`,a]}],
 fk:['FPB dan KPK',r=>{const k=r.i(2,8),a=k*r.i(2,6),b=k*r.i(2,6);if(a===b)return null;return r.f()<.5?[`FPB(${a}, ${b})`,gcd(a,b)]:[`KPK(${a}, ${b})`,lcm(a,b)]}],
 sud:['Sudut istimewa',r=>{const[t,v]=r.pick([['\\sin30^\\circ',[1,2]],['\\cos60^\\circ',[1,2]],['\\tan45^\\circ',1],['\\sin90^\\circ',1],['\\cos0^\\circ',1],['\\cos90^\\circ',0],['\\sin150^\\circ',[1,2]],['\\cos120^\\circ',[-1,2]],['\\sin270^\\circ',-1],['\\cos180^\\circ',-1],['\\tan135^\\circ',-1],['\\sin210^\\circ',[-1,2]],['\\sin^230^\\circ',[1,4]],['\\cos^245^\\circ',[1,2]],['\\sin^260^\\circ',[3,4]],['\\tan^260^\\circ',3],['\\tan^230^\\circ',[1,3]],['\\cos240^\\circ',[-1,2]]]);return[`$${t}$`,v]}],
 eks:['Pangkat dan logaritma',r=>{const a=r.pick([2,3,5,10]),n=r.i(2,a===2?8:a===10?5:4);return r.f()<.5?[`$${a}^{${n}}$`,a**n]:[`$ {}^{${a}}\\!\\log ${a**n}$`,n]}]};
const HK=Object.keys(HC);
const hS=()=>S.hitung||(S.hitung={best:{},daily:{}});
/* "3/4", "0,75", "-2", "1.200" */
function hcParse(s){s=s.trim().replace(/−/g,'-').replace(/\s+/g,'');if(!s)return NaN;const m=s.match(/^(-?\d+)\/(-?\d+)$/);if(m)return +m[2]?m[1]/m[2]:NaN;if(/^-?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');s=s.replace(',','.');return/^-?\d*\.?\d+$/.test(s)?+s:NaN}
const hcVal=v=>Array.isArray(v)?v[0]/v[1]:v,hcShow=v=>Array.isArray(v)?fmt('$'+fT(v[0],v[1])+'$'):idn(v);
function hcStreak(){const d=hS().daily;let n=0;const t=new Date();if(!d[dISO(t)])t.setDate(t.getDate()-1);while(d[dISO(t)]){n++;t.setDate(t.getDate()-1)}return n}
let HM={mode:'n10',ts:['tk','kali']};
function viewHitung(){const st=hS(),dn=st.daily[dISO()];
  app.innerHTML=`<p class="eyebrow">Latihan kelancaran</p><h1>Hitung Cepat</h1><p class="lead muted" style="max-width:66ch">Fondasi harus otomatis supaya otakmu bebas memikirkan soal yang sulit. Ketik jawabannya secepat mungkin, tetapi tetap tepat. Pecahan ditulis seperti <b>3/4</b>.</p>
  <div class="grid g2 section"><div class="card"><p class="eyebrow">Latihan harian</p><h3 style="margin:4px 0">10 soal campuran hari ini</h3><p class="muted">Soalnya sama sepanjang hari. Runtunan: <b>${hcStreak()} hari</b>.</p>${dn?`<p>Hasil hari ini: <b>${dn.c}/10</b> dalam ${n2(dn.s,1)} detik</p>`:''}<a class="btn primary" href="#hitung-harian">${dn?'Ulangi':'Mulai'} latihan harian</a></div>
  <div class="card"><p class="eyebrow">Mode</p><div class="row" style="gap:6px;margin:8px 0">${[['n10','10 soal'],['n20','20 soal'],['s60','Sprint 60 detik']].map(([k,l])=>`<button class="chip" data-hm="${k}" aria-pressed="${k===HM.mode}">${l}</button>`).join('')}</div><p class="muted">Rekor disimpan per topik. Skor sprint adalah banyak jawaban benar dalam satu menit.</p><a class="btn" href="#hitung-campur">Campur semua topik</a></div></div>
  <section class="section"><h2>Pilih topik</h2><div class="grid g3" style="margin-top:12px">${HK.map(k=>{const b=st.best[k];const e=HC[k][1](RG(mkRng('ex'+k)))||HC[k][1](RG(mkRng('ey'+k)));return`<a class="card modcard" href="#hitung-${k}"><h3>${HC[k][0]}</h3><span class="muted">Contoh: ${fmt(e[0])}</span>${b?`<span class="tag c34" style="align-self:flex-start">${n2(b.r,1)} soal/menit · ${b.a}%</span>`:'<span class="tag" style="align-self:flex-start">belum ada rekor</span>'}</a>`}).join('')}</div></section>`;
  $$('[data-hm]').forEach(b=>b.onclick=()=>{HM.mode=b.dataset.hm;$$('[data-hm]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
}
function viewHitungRun(k){
  const daily=k==='harian',mix=daily||k==='campur';if(!mix&&!HC[k]){location.hash='hitung';return}
  const mode=daily?'n10':HM.mode,N=mode==='n10'?10:mode==='n20'?20:999,r=RG(mkRng(daily?'hc'+dISO():rseed()));for(let i=0;i<4;i++)r.f();
  const mk=()=>{for(;;){const q=HC[mix?r.pick(HK):k][1](r);if(q)return q}};let q,i=0,c=0,t0=null,iv=null,last='',end=false,miss=[];
  const name=daily?'Latihan harian':mix?'Campuran':HC[k][0];
  app.innerHTML=`<p class="bc"><a href="#hitung">Hitung Cepat</a> / ${name}</p><div class="card hc section"><div class="row" style="justify-content:space-between"><span class="mono" id="hp"></span><span class="mono" id="ht">0 detik</span></div><div class="hcq" id="hq" aria-live="polite"></div><form id="hf" class="row" style="justify-content:center;flex-wrap:nowrap"><input id="hi" type="text" inputmode="text" autocomplete="off" autocapitalize="off" aria-label="Jawaban" placeholder="jawaban"><button class="btn primary">OK</button></form><p id="hb" class="hcfb" aria-live="polite">Waktu mulai saat kamu mengirim atau mengetik jawaban pertama.</p></div>`;
  const inp=$('#hi'),tm=()=>t0?(Date.now()-t0)/1000:0;
  const nx=()=>{do{q=mk()}while(q[0]===last);last=q[0];$('#hq').innerHTML=fmt(q[0].replace(/-(?=\d)/g,q[0].includes('$')?'-':'−'));inp.value='';$('#hp').textContent=mode==='s60'?`Benar ${c}`:`Soal ${i+1} dari ${N}`;inp.focus({preventScroll:true})};
  const fin=()=>{end=true;clearInterval(iv);const s=mode==='s60'?60:Math.max(.1,tm()),rate=c/s*60,a=i?Math.round(100*c/i):0,st=hS();let rec=false;if(daily){const o=st.daily[dISO()];if(!o||c>o.c||(c===o.c&&s<o.s))st.daily[dISO()]={c,s}}else if(!mix&&a>=80){const o=st.best[k];if(!o||rate>o.r){st.best[k]={r:rate,a,d:dISO()};rec=true}}S.day[dISO()]=(S.day[dISO()]||0)+Math.floor(c/5);save();
    app.innerHTML=`<p class="bc"><a href="#hitung">Hitung Cepat</a> / ${name}</p><div class="card section"><h1>${c} benar dari ${i}</h1><div class="stats section"><div><span class="eyebrow">Kecepatan</span><b>${n2(rate,1)}</b> soal/menit</div><div><span class="eyebrow">Ketepatan</span><b>${a}%</b></div><div><span class="eyebrow">Waktu</span><b>${n2(s,1)}</b> detik</div></div><p>${rec?'<b class="okc">Rekor baru.</b> ':''}${a<80?'Pelan dulu. Rekor hanya dicatat kalau ketepatan minimal 80%, karena cepat tapi salah tidak menolong.':rate<10?'Sudah tepat. Ulangi beberapa hari sampai terasa otomatis.':'Lancar. Fondasi ini sudah siap dipakai.'}</p>${miss.length?`<h3>Yang perlu diingat</h3><p>${miss.map(m=>`<span class="misq">${fmt(m[0])} = <b>${hcShow(m[1])}</b></span>`).join('')}</p>`:''}<p class="note">Setiap 5 jawaban benar dihitung sebagai 1 soal di target harian.</p><div class="row"><button class="btn primary" id="ha">Ulangi</button><a class="btn" href="#hitung">Pilih topik lain</a></div></div>`;$('#ha').onclick=()=>viewHitungRun(k)};
  const go=()=>{if(!t0){t0=Date.now();iv=setInterval(()=>{const s=tm();if(mode==='s60'&&s>=60){fin();return}const e=$('#ht');if(e)e.textContent=mode==='s60'?`${Math.ceil(60-s)} detik lagi`:`${Math.floor(s)} detik`},200)}};
  inp.oninput=go;$('#hf').onsubmit=e=>{e.preventDefault();if(end||!inp.value.trim())return;go();const v=hcParse(inp.value);if(Number.isNaN(v)){$('#hb').textContent='Tulis angka, misalnya 12, -3, 0,5, atau 3/4.';return}const ok=Math.abs(v-hcVal(q[1]))<1e-6;i++;if(ok)c++;else miss.push(q);$('#hb').innerHTML=ok?'<b class="okc">Benar</b>':`<b class="noc">Belum.</b> ${fmt(q[0])} = ${hcShow(q[1])}`;if(i>=N)fin();else nx()};
  cleanup=()=>clearInterval(iv);nx();
}
