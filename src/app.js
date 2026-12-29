/* ====== APLIKASI: inti, peta, modul, latihan ====== */
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LET='ABCDE';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* teks tepercaya + rumus $...$ dan $$...$$ menjadi tampilan matematika */
const _fc=new Map();
function tex(x,d){const k=(d?'D':'I')+x;let h=_fc.get(k);if(h===undefined){h=katex.renderToString(x,{displayMode:!!d,throwOnError:false,strict:'ignore'});if(_fc.size>6000)_fc.clear();_fc.set(k,h)}return h}
/* rumus ber-\qquad dipecah supaya bisa turun baris di layar sempit */
const texD=x=>{const p=x.split('\\qquad');const ok=p.length>1&&p.every(y=>(y.match(/\{/g)||[]).length===(y.match(/\}/g)||[]).length&&!/\\(begin|end|left|right)\b/.test(y));return ok?`<div class="fgrp">${p.map(y=>tex(y,1)).join('')}</div>`:tex(x,1)};
const fmt=s=>String(s).replace(/\$\$([\s\S]+?)\$\$/g,(m,x)=>texD(x)).replace(/\$([^$]+)\$/g,(m,x)=>tex(x,0));
const wrapTbl=h=>h.replace(/<table class="tbl">/g,'<div class="tblwrap"><table class="tbl">').replace(/<\/table>/g,'</table></div>');

const MOD=Object.fromEntries(MODS.map(m=>[m.id,m]));
const TH=b=>TAHAP.find(x=>x.b===b);
const modsOf=b=>MODS.filter(m=>m.th===b);
/* bank tetap: tiap pola soal dibuat 4 angka; id soal = modul.pola.benih, bisa dibuat ulang kapan saja */
const SEEDS=['1','2','3','4'];
const mkQ=(t,g,s)=>{const q=genQ(t,g,s);q.id=t+'.'+g+'.'+s;return q};
const Q=[];const QM={};
MODS.forEach(m=>GEN[m.id].forEach((G,g)=>{const seen=new Set;SEEDS.forEach(s=>{const q=mkQ(m.id,g,s);if(seen.has(q.q))return;seen.add(q.q);Q.push(q);QM[q.id]=q})}));
const qById=id=>{if(QM[id])return QM[id];const [t,g,...s]=String(id).split('.');try{return QM[id]=mkQ(t,+g,s.join('.'))}catch(e){return null}};
const QBY=t=>Q.filter(q=>q.t===t);
const NGEN=Object.values(GEN).reduce((a,x)=>a+x.length,0);
const rseed=()=>Math.random().toString(36).slice(2,8);
const newQ=(t,g)=>mkQ(t,g,rseed());
const LVN={1:'Dasar',2:'Menengah',3:'Penalaran'};
/* ambil n soal baru dari daftar modul; pola diputar supaya tidak menumpuk di satu jenis */
function draw(ts,n,lv){const P=[];ts.forEach(t=>GEN[t].forEach((G,g)=>{if(!lv||lv.includes(G.l))P.push([t,g])}));const out=[],seen=new Set;let bag=[];
  for(let k=0;out.length<n&&k<n*6&&P.length;k++){if(!bag.length)bag=shuffle(P);const [t,g]=bag.pop();const q=newQ(t,g);if(seen.has(q.q))continue;seen.add(q.q);out.push(q)}return out}

/* ---- progres (hanya di browser ini) ---- */
const KEY='matematikalab-v1';
let S={tq:{},wrong:{},drafts:{},labs:{},flash:{},err:[],day:{},goal:20,gate:{},up:{},rev:{},read:{}};
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const dISO=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addDay=n=>{const d=new Date();d.setDate(d.getDate()+n);return dISO(d)};
function record(q,ok){const t=S.tq[q.t]||(S.tq[q.t]={c:0,n:0});t.n++;if(ok){t.c++;delete S.wrong[q.id]}else S.wrong[q.id]=1;const k=dISO();S.day[k]=(S.day[k]||0)+1;save()}
const acc=t=>{const x=S.tq[t];return x&&x.n?Math.round(100*x.c/x.n):null};
const today=()=>S.day[dISO()]||0;
function streak(){let n=0;const d=new Date();if((S.day[dISO(d)]||0)<S.goal)d.setDate(d.getDate()-1);while((S.day[dISO(d)]||0)>=S.goal){n++;d.setDate(d.getDate()-1)}return n}
/* ulangan berkala: 1, 3, 7, 14, 30, 60 hari */
const REV=[1,3,7,14,30,60];
const revDue=()=>Object.keys(S.rev).filter(t=>MOD[t]&&S.rev[t].next<=dISO());
const nextMod=()=>MODS.find(m=>!S.up[m.id]);
/* tiga jenis kesalahan */
const ERR={konsep:['Salah konsep','Balik dulu ke teorinya. Baca lagi tahap 1 dan jelaskan dengan bahasamu sendiri sebelum mengerjakan soal lain.'],
  hitung:['Salah hitung','Konsepnya sudah benar. Perbanyak soal dasar supaya hitungannya otomatis.'],
  baca:['Salah baca soal','Biasakan menulis "diketahui" dan "ditanya" sebelum menghitung.']};

/* ---- router ---- */
const app=$('#app');
let cleanup=null;
const NAVOF={m:'modul',ulang:'modul',tes:'peta',rp:'cerita'};
function route(){
  if(cleanup){try{cleanup()}catch(e){}cleanup=null}
  document.body.classList.remove('cbt-on');
  const h=decodeURIComponent((location.hash||'#peta').slice(1)),k=h.indexOf('-'),base=k<0?h:h.slice(0,k),arg=k<0?'':h.slice(k+1);
  const V={peta:viewHome,modul:viewModules,m:viewModule,ulang:viewReview,tes:viewPlacement,lab:a=>a?viewLab(a):viewLabHub(),'3d':a=>a?view3D(a):view3DHub(),hitung:a=>a?viewHitungRun(a):viewHitung(),
    tanya:viewTanya,latihan:a=>viewPractice(a||'all'),rumus:viewRumus,cbt:viewCBT,cerita:a=>a?viewCerita(a):viewCeritaList(),rencana:a=>a?viewRencanaSesi(+a):viewRencana()};
  const nv=V[base]?(NAVOF[base]||base):'peta';
  $$('.nav a').forEach(a=>{if(a.dataset.v===nv){a.setAttribute('aria-current','page');const n=a.parentNode;n.scrollLeft=a.offsetLeft-n.offsetLeft-60}else a.removeAttribute('aria-current')});
  (V[base]||viewHome)(arg);window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);

/* ---- kartu soal ---- */
function qWidget(q,{num,onAnswer,again}={}){
  const el=document.createElement('div');el.className='qcard';
  const order=shuffle(q.o.map((_,i)=>i));
  el.innerHTML=`<div class="row" style="justify-content:space-between"><span class="eyebrow">${num?esc(num)+' · ':''}${esc(MOD[q.t].t)}</span><span class="tag ${q.l===3?'c34':''}">${LVN[q.l]}</span></div>
  <p class="qstem">${fmt(q.q)}</p><div class="opts">${order.map((oi,k)=>`<button class="opt" data-o="${oi}"><span class="k">${LET[k]}</span><span>${fmt(q.o[oi])}</span></button>`).join('')}</div><div class="expl" hidden></div>`;
  $$('.opt',el).forEach(b=>b.onclick=()=>{
    const ok=+b.dataset.o===q.a;
    $$('.opt',el).forEach(x=>{x.disabled=true;if(+x.dataset.o===q.a)x.classList.add('correct')});
    if(!ok)b.classList.add('wrong');
    const ex=$('.expl',el);ex.hidden=false;
    ex.innerHTML=`<b class="${ok?'ok':'no'}">${ok?'Benar.':'Belum tepat.'}</b> ${fmt(q.e)}${ok?'':`<div class="errbox"><p>Salahnya di mana? Memilih jenisnya membantu kamu tahu apa yang harus diperbaiki.</p><div class="row" style="gap:6px">${Object.entries(ERR).map(([k,v])=>`<button class="chip" data-er="${k}" aria-pressed="false">${v[0]}</button>`).join('')}</div><p class="errtip" aria-live="polite"></p></div>`}`;
    record(q,ok);
    let logged=null;
    $$('[data-er]',ex).forEach(c=>c.onclick=()=>{$$('[data-er]',ex).forEach(x=>x.setAttribute('aria-pressed',x===c));if(logged)logged.k=c.dataset.er;else{logged={d:dISO(),t:q.t,q:q.id,k:c.dataset.er};S.err.push(logged);if(S.err.length>400)S.err.shift()}save();
      $('.errtip',ex).innerHTML=`${ERR[c.dataset.er][1]} ${c.dataset.er==='konsep'?`<a href="#m-${q.t}">Buka materi ${esc(MOD[q.t].t)}</a>`:c.dataset.er==='hitung'?`<a href="#latihan-${q.t}.1">Soal dasar ${esc(MOD[q.t].t)}</a>`:`<a href="#cerita">Latihan soal cerita</a>`}`});
    if(again){const b2=document.createElement('button');b2.className='btn sm';b2.style.marginTop='10px';b2.textContent='Soal serupa, angka lain';b2.onclick=()=>{const [t,g]=q.id.split('.');el.replaceWith(qWidget(newQ(t,+g),{num,onAnswer,again}))};ex.appendChild(b2)}
    onAnswer&&onAnswer(ok);
  });
  return el;
}
/* rangkaian tes singkat: semua soal tampil, nilai di akhir */
function quizRun(box,qs,{pass=70,done,title='Tes'}={}){
  box.innerHTML='';let a=0,c=0;const bar=document.createElement('p');bar.className='mono';box.appendChild(bar);const up=()=>bar.textContent=`Terjawab ${a}/${qs.length} · benar ${c}`;up();
  const g=document.createElement('div');g.className='grid';box.appendChild(g);
  qs.forEach((q,i)=>g.appendChild(qWidget(q,{num:`Soal ${i+1}`,onAnswer:ok=>{a++;if(ok)c++;up();if(a===qs.length){const p=Math.round(100*c/qs.length),r=document.createElement('div');r.className='card';r.style.marginTop='12px';r.innerHTML=`<h3>${title}: ${p}% · <span class="${p>=pass?'okc':'noc'}">${p>=pass?'lulus':'belum lulus'}</span></h3><div class="qres"></div>`;box.appendChild(r);done&&done(p,p>=pass,$('.qres',r));r.scrollIntoView({block:'nearest'})}}})));
}

/* =================== PETA =================== */
const RULES=[['Jangan lompat materi','Alatnya dulu, baru materinya. Kalau materi baru terasa mustahil, biasanya ada anak tangga di bawahnya yang belum kuat.','#modul','Lihat urutannya'],
 ['Satu materi, tiga tahap','Paham konsepnya, lihat contoh, lalu kerjakan sendiri. Amati, tiru, modifikasi. Tiap modul di sini memakai tiga tahap itu.','#m-pec','Coba di Pecahan'],
 ['Bedakan jenis kesalahan','Salah konsep, salah hitung, dan salah baca soal punya obat yang berbeda. Tandai jenisnya setiap kali salah.','#latihan','Mulai latihan'],
 ['Ukur dari soal yang beres','Bukan dari jam duduk. Tentukan target soal harian, lalu berhenti kalau sudah tercapai dengan paham.','#rencana','Atur target'],
 ['Paham dulu, hafal belakangan','Rumus akan menempel karena dipakai. Ulangi materi lama secara berkala, karena otak lupa hal yang tidak dipakai.','#rumus','Buka rumus']];
const CHANNELS=[['Legurules','SD–SMP','https://www.youtube.com/@legurules'],['BIG Course','SMA','https://www.youtube.com/@BIGCourse'],['The Organic Chemistry Tutor','SMP–SMA, bahasa Inggris','https://www.youtube.com/@TheOrganicChemistryTutor']];
function viewHome(){
  const tot=Object.values(S.tq).reduce((a,x)=>({c:a.c+x.c,n:a.n+x.n}),{c:0,n:0}),up=Object.keys(S.up).length,due=revDue(),nx=nextMod(),lastCBT=(S.cbtHist||[]).slice(-1)[0];
  const td=today(),gp=Math.min(100,Math.round(100*td/S.goal));
  const ec={konsep:0,hitung:0,baca:0};S.err.forEach(e=>ec[e.k]++);const en=S.err.length;const emax=en?Object.keys(ec).sort((a,b)=>ec[b]-ec[a])[0]:null;
  const worst={};S.err.forEach(e=>worst[e.t]=(worst[e.t]||0)+1);const wl=Object.entries(worst).sort((a,b)=>b[1]-a[1]).slice(0,3);
  app.innerHTML=`
  <section class="hero">
    <div><p class="eyebrow">Matematika SD sampai SMA · belajar mandiri</p>
    <h1>Matematika itu tangga. Naik satu per satu.</h1>
    <p class="lead">22 materi disusun berurutan, dari pecahan sampai kalkulus. Tiap materi punya tiga tahap: paham konsepnya, lihat contoh, kerjakan sendiri. Kalau tandanya sudah terpenuhi, kamu boleh naik.</p>
    <div class="row" style="margin-top:14px">${nx?`<a class="btn primary" href="#m-${nx.id}">${up?'Lanjut':'Mulai'}: ${esc(nx.t)}</a>`:'<a class="btn primary" href="#cbt">Semua anak tangga selesai, coba CBT</a>'}<a class="btn" href="#tes">Tes penempatan</a><a class="btn" href="#rencana">Rencana belajar</a><a class="btn" href="#lab">Lab interaktif</a><a class="btn" href="#tanya">Tanya AI</a></div></div>
    <div class="count"><p class="eyebrow">Target hari ini</p><div class="num">${td}<span style="font-size:1.1rem;font-weight:600"> / ${S.goal} soal</span></div>
      <div class="bar" style="margin:10px 0"><i style="width:${gp}%"></i></div>
      <label class="muted goal">Target harian <select id="goal" aria-label="Target soal harian">${[5,10,15,20,30,40,60].map(n=>`<option ${n===S.goal?'selected':''}>${n}</option>`).join('')}</select> soal</label>
      <p class="muted" style="font-size:.9rem">Runtunan: <b>${streak()} hari</b> mencapai target</p></div>
  </section>
  <div class="stats section">
    <div><span class="eyebrow">Anak tangga dinaiki</span><b>${up}/${MODS.length}</b></div>
    <div><span class="eyebrow">Soal dijawab</span><b>${idn(tot.n)}</b></div>
    <div><span class="eyebrow">Akurasi</span><b>${tot.n?Math.round(100*tot.c/tot.n)+'%':'–'}</b></div>
    <div><span class="eyebrow">Waktunya diulang</span><b>${due.length}</b></div>
    <div><span class="eyebrow">CBT terakhir</span><b>${lastCBT?lastCBT.pct+'%':'–'}</b></div>
  </div>
  ${due.length?`<section class="section card" style="border-left:4px solid var(--orange)"><h2>Waktunya mengulang</h2><p class="muted">Materi ini sudah kamu kuasai, tetapi ingatannya mulai pudar. Cukup 5 soal per materi.</p><div class="row" style="gap:8px">${due.map(t=>`<a class="btn" href="#ulang-${t}">${esc(MOD[t].t)}</a>`).join('')}</div></section>`:''}
  <section class="section"><h2>Tangga matematika</h2><p class="muted" style="max-width:70ch">Mulai dari anak tangga paling kiri. ✓ berarti lulus tes naik tangga, titik oranye berarti langkahmu berikutnya. Semua materi tetap bisa dibuka kalau hanya ingin mengulang.</p>
  <div class="stairs">${TAHAP.map(b=>{const ms=modsOf(b.b),dn=ms.filter(m=>S.up[m.id]).length;return`<div class="stair card" style="--h:${b.b};--c:var(--r${[0,1,2,4,5,7][b.b]})"><div class="row" style="justify-content:space-between;gap:6px"><span class="bnum">${b.b}</span><span class="tag">${b.j}</span></div><h3>${esc(b.t)}</h3><div class="bbar"><i style="width:${100*dn/ms.length}%"></i></div>${ms.map(m=>`<a href="#m-${m.id}" class="bmod${nx===m?' now':''}">${S.up[m.id]?'✓ ':''}${m.no}. ${esc(m.t)}</a>`).join('')}</div>`}).join('')}</div></section>
  <section class="section"><h2>Lima aturan belajar</h2><div class="grid g3" style="margin-top:12px">${RULES.map((r,i)=>`<div class="card modcard"><span class="no">ATURAN ${i+1}</span><h3>${r[0]}</h3><span class="muted" style="font-size:.92rem">${r[1]}</span><a href="${r[2]}" style="margin-top:auto">${r[3]}</a></div>`).join('')}</div></section>
  <section class="section grid g2">
    <div class="card"><h2>Jenis kesalahanmu</h2>${en?`${Object.entries(ERR).map(([k,v])=>`<div class="tbar"><span>${v[0]}</span><div class="bar"><i style="width:${100*ec[k]/en}%"></i></div><span class="mono">${ec[k]}</span></div>`).join('')}<p>Paling sering: <b>${ERR[emax][0].toLowerCase()}</b>. ${ERR[emax][1]}</p>${wl.length?`<p class="muted">Paling banyak di: ${wl.map(([t,n])=>`<a href="#m-${t}">${esc(MOD[t].t)}</a> (${n})`).join(', ')}</p>`:''}`:`<p class="muted">Belum ada catatan. Setiap kali jawabanmu salah, pilih jenisnya: salah konsep, salah hitung, atau salah baca soal. Rangkumannya muncul di sini.</p><a class="btn" href="#latihan">Mulai latihan</a>`}</div>
    <div class="card"><h2>Penjelasan video tambahan</h2><p class="muted">Kanal YouTube yang disarankan untuk menemani tahap "paham konsep".</p>${CHANNELS.map(c=>`<p style="margin:10px 0"><a href="${c[2]}" target="_blank" rel="noopener"><b>${c[0]}</b></a><br><span class="muted">${c[1]}</span></p>`).join('')}<p class="note">Tautan membuka YouTube dan perlu internet. Bagian lain aplikasi ini berjalan tanpa internet.</p></div>
  </section>
  <section class="section card row" style="justify-content:space-between"><div><h3>Isi aplikasi</h3><p class="muted" style="margin:0">${MODS.length} modul · ${NGEN} pola soal dengan angka yang selalu berganti · ${LABS.length} lab interaktif · ${Object.keys(SC3).length} model 3D · ${RUMUS.length} rumus dan istilah · ${CERITA.length} soal cerita</p></div><button class="btn sm" id="rst">Hapus semua progres</button></section>`;
  $('#goal').onchange=e=>{S.goal=+e.target.value;save();viewHome()};
  $('#rst').onclick=e=>{if(e.target.dataset.c!=='1'){e.target.dataset.c='1';e.target.textContent='Yakin? Semua progres hilang';return}try{localStorage.removeItem(KEY)}catch(x){}location.hash='peta';location.reload()};
}

/* =================== TES PENEMPATAN =================== */
function viewPlacement(){
  app.innerHTML=`<p class="bc"><a href="#peta">Peta</a> / Tes penempatan</p><h1 style="margin-top:12px">Kamu mulai dari anak tangga mana?</h1><p class="lead muted" style="max-width:62ch">15 soal, 3 dari tiap tahap, dari yang termudah. Kerjakan tanpa kalkulator. Kalau satu tahap belum kuat, tes berhenti di situ dan itulah titik mulaimu.</p><button class="btn primary" id="pgo">Mulai tes</button><div id="pbox" class="section"></div>`;
  const box=$('#pbox');$('#pgo').onclick=()=>{$('#pgo').hidden=true;const sc={};
    const stage=b=>{const qs=draw(modsOf(b).map(m=>m.id),3,b<=2?[1,2]:[1]);box.innerHTML=`<h2>${TH(b).n}: ${esc(TH(b).t)}</h2><div id="pq" class="section"></div>`;window.scrollTo(0,0);
      let i=0,c=0;const show=()=>{const p=$('#pq');p.innerHTML='';p.appendChild(qWidget(qs[i],{num:`Soal ${i+1} dari 3`,onAnswer:ok=>{if(ok)c++;const n=document.createElement('button');n.className='btn primary';n.style.marginTop='12px';n.textContent='Lanjut';n.onclick=()=>{i++;if(i<3)return show();sc[b]=c;c>=2&&b<5?stage(b+1):fin(c>=2?6:b)};p.appendChild(n);n.focus()}}))};show()};
    const fin=b=>{const st=b>5?5:b,ms=modsOf(st),w=ms.find(m=>!S.up[m.id])||ms[0];S.start=st;save();
      box.innerHTML=`<div class="card"><p class="eyebrow">Hasil</p><h2>${b>5?'Fondasimu kuat di semua tahap':`Mulai dari ${TH(st).n}: ${esc(TH(st).t)}`}</h2><p>${Object.entries(sc).map(([k,v])=>`Tahap ${k}: ${v}/3`).join(' · ')}</p><p>${b>5?'Kamu bisa langsung ke kalkulus atau mengasah diri lewat CBT penalaran.':st>1?`Tahap 1 sampai ${st-1} cukup diulang lewat tes naik tangga. Tenaga utamanya di tahap ${st}.`:'Tidak apa-apa. Justru di sinilah semuanya dimulai, dan tahap ini cepat selesai kalau dikerjakan rutin.'}</p><p class="note">Tiga soal per tahap hanya memberi gambaran kasar. Kalau terasa terlalu mudah atau sulit, pindah saja.</p><div class="row"><a class="btn primary" href="#m-${w.id}">Buka ${esc(w.t)}</a><a class="btn" href="#rencana">Buat rencana dari tahap ini</a><button class="btn" id="pre">Ulangi tes</button></div></div>`;$('#pre').onclick=()=>viewPlacement();window.scrollTo(0,0)};
    stage(1)};
}

/* =================== MODUL =================== */
const labsOf=id=>LABS.filter(l=>l.m.includes(id)),s3of=id=>Object.keys(SC3).filter(k=>SC3[k].m.includes(id));
function viewModules(){
  const nx=nextMod();
  app.innerHTML=`<p class="eyebrow">22 materi dalam ${MODS.length} modul · kalkulus dibagi tiga</p><h1>Modul</h1><p class="lead muted" style="max-width:64ch">Urutannya mengikuti anak tangga. Tiap modul berisi penjelasan konsep, contoh yang dibuka langkah demi langkah beserta alasannya, soal yang angkanya selalu baru, dan tes naik tangga.</p>
  ${TAHAP.map(b=>`<section class="section"><div class="row" style="gap:8px"><h2>${b.n} · ${esc(b.t)}</h2><span class="tag">${b.j}</span></div><p class="muted" style="max-width:70ch">${b.d}</p><div class="grid g3" style="margin-top:12px">${modsOf(b.b).map(m=>`<a class="card modcard" href="#m-${m.id}"><span class="no">MATERI ${m.no} · ${m.jen}</span><h3>${esc(m.t)}</h3><span class="muted" style="font-size:.9rem">${m.d}</span><div class="row" style="margin-top:auto;justify-content:space-between"><span class="tag">${GEN[m.id].length} pola soal</span>${S.up[m.id]?'<span class="done">✓ sudah naik</span>':nx===m?'<span class="tag c34">berikutnya</span>':acc(m.id)!==null?`<span class="tag">${acc(m.id)}% benar</span>`:''}</div></a>`).join('')}</div></section>`).join('')}`;
}
function viewModule(arg){
  const [id,tab0]=arg.split('-');const m=MOD[id];if(!m){location.hash='modul';return}
  const i=MODS.indexOf(m),prev=MODS[i-1],next=MODS[i+1],ls=labsOf(id),s3=s3of(id);
  const tabs=[['materi','1 Paham konsep'],['contoh','2 Lihat contoh'],['kerja','3 Kerjakan sendiri'],...(ls.length?[['lab',`Lab (${ls.length})`]]:[]),...(s3.length?[['m3d',`Model 3D (${s3.length})`]]:[]),['naik','Tes naik tangga']];
  const weak=i&&prev&&!S.up[prev.id];
  app.innerHTML=`<p class="bc"><a href="#modul">Modul</a> / ${TH(m.th).n} · ${esc(TH(m.th).t)}</p>
  <p class="eyebrow" style="margin-top:14px">Materi ${m.no} · ${m.jen}${S.up[id]?` · <span class="okc">✓ lulus ${S.up[id].p}%</span>`:''}</p><h1 style="font-size:clamp(1.8rem,4vw,2.6rem)">${esc(m.t)}</h1><p class="muted">${m.d}</p>
  ${weak?`<p class="note">Anak tangga sebelumnya, <a href="#m-${prev.id}">${esc(prev.t)}</a>, belum kamu lewati. Tetap boleh lanjut, tetapi kalau tersendat mundurlah satu langkah.</p>`:''}
  <div class="tabs" role="tablist">${tabs.map(([k,l])=>`<button class="chip" data-mt="${k}" aria-pressed="false">${l}</button>`).join('')}</div><div id="mbody"></div>
  <section class="section row" style="justify-content:space-between">${prev?`<a class="btn" href="#m-${prev.id}">← ${esc(prev.t)}</a>`:'<span></span>'}${next?`<a class="btn" href="#m-${next.id}">${esc(next.t)} →</a>`:'<span></span>'}</section>`;
  const body=$('#mbody');let lc=null;cleanup=()=>lc&&lc();
  const goBtn=(k,l)=>`<section class="section"><button class="btn primary" data-go="${k}">${l}</button></section>`;
  const show=k=>{if(lc){lc();lc=null}if(!tabs.some(t=>t[0]===k))k='materi';$$('[data-mt]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mt===k));
    if(k==='materi'){S.read[id]=1;save();body.innerHTML=`<section class="grid g2" style="margin-top:6px"><div class="callout mn"><p class="eyebrow">Mulai dari sini</p><h3 style="margin-top:4px">${fmt(m.story[0])}</h3><p style="margin:.4em 0 0">${fmt(m.story[1])}</p></div><div class="card"><p class="eyebrow">Setelah modul ini kamu bisa</p><ul style="padding-left:1.1em;margin:.4em 0 0">${m.obj.map(t=>`<li>${fmt(t)}</li>`).join('')}</ul></div></section>
      <section class="section bridge prose"><p class="eyebrow">Kenapa materi ini penting</p><p>${fmt(m.vid)}</p>${m.ke.length?`<p class="muted">Dipakai lagi di: ${m.ke.map(t=>`<a href="#m-${t}">${esc(MOD[t].t)}</a>`).join(', ')}</p>`:''}</section>
      <section class="section prose">${wrapTbl(fmt(m.core))}</section>
      <section class="section grid g3"><div class="callout hi"><h3>Pegang ini</h3><ul style="padding-left:1.1em;margin:0">${m.high.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></div>
      <div class="callout trap"><h3>Jebakan umum</h3><ul style="padding-left:1.1em;margin:0">${m.trap.map(x=>`<li>${fmt(x)}</li>`).join('')}</ul></div>
      <div class="callout mn"><h3>Cara mengingat</h3><p style="margin:0">${fmt(m.mn)}</p></div></section>
      <section class="section card"><h3>Jelaskan dengan bahasamu sendiri</h3><p class="muted">Tutup materinya, lalu tulis seolah menjelaskan ke adikmu. Kalau macet, itu bagian yang perlu dibaca lagi.</p><textarea id="fey" rows="4" aria-label="Penjelasanmu tentang ${esc(m.t)}" placeholder="${esc(m.t)} adalah …">${esc(S.drafts['f'+id]||'')}</textarea><p class="note">Tersimpan otomatis di browser ini.</p></section>${goBtn('contoh','Lanjut ke tahap 2: lihat contoh')}`;
      $('#fey').oninput=e=>{S.drafts['f'+id]=e.target.value;save()}}
    else if(k==='contoh'){body.innerHTML=`<p class="muted" style="max-width:68ch">Coba tebak langkah berikutnya sebelum membukanya. Yang penting bukan jawabannya, tetapi <b>kenapa</b> langkahnya begitu.</p><div class="grid" id="exs"></div>${goBtn('kerja','Lanjut ke tahap 3: kerjakan sendiri')}`;
      m.ex.forEach((x,j)=>{const c=document.createElement('div');c.className='card';c.innerHTML=`<p class="eyebrow">Contoh ${j+1}</p><p class="qstem">${fmt(x.q)}</p><ol class="steps">${x.s.map(s=>`<li hidden><div>${fmt(s[0])}</div><div class="why"><b>Kenapa?</b> ${fmt(s[1])}</div></li>`).join('')}</ol><div class="mdf" hidden><b>Modifikasi.</b> ${fmt(x.m)}</div><div class="row" style="gap:8px"><button class="btn primary sm" data-n>Buka langkah 1</button><button class="btn sm" data-all>Buka semua</button></div>`;
        const li=$$('li',c);let n=0;const up=()=>{li.forEach((e,z)=>e.hidden=z>=n);$('.mdf',c).hidden=n<li.length;const b=$('[data-n]',c);b.textContent=n<li.length?`Buka langkah ${n+1}`:'Tutup lagi';$('[data-all]',c).hidden=n>=li.length};
        $('[data-n]',c).onclick=()=>{n=n<li.length?n+1:0;up()};$('[data-all]',c).onclick=()=>{n=li.length;up()};$('#exs').appendChild(c)})}
    else if(k==='kerja'){let lv=0;const paint=()=>{const qs=draw([id],5,lv?[lv]:null);const g=$('#mq');g.innerHTML='';let c=0,a=0;qs.sort((x,y)=>x.l-y.l).forEach((q,z)=>g.appendChild(qWidget(q,{num:`Soal ${z+1}`,again:true,onAnswer:ok=>{a++;if(ok)c++;$('#mqs').textContent=`Benar ${c} dari ${a}`}})));$('#mqs').textContent=''};
      body.innerHTML=`<p class="muted" style="max-width:68ch">Kerjakan di kertas, baru pilih jawabannya. Angkanya dibuat baru setiap kali, jadi kamu bisa berlatih sampai lancar.</p><div class="row" style="justify-content:space-between"><div class="row" style="gap:6px">${[[0,'Campur'],[1,'Dasar'],[2,'Menengah'],[3,'Penalaran']].map(([v,l])=>`<button class="chip" data-lv="${v}" aria-pressed="${!v}">${l}</button>`).join('')}</div><button class="btn sm" id="mnew">5 soal baru</button></div><p class="mono" id="mqs" aria-live="polite"></p><div class="grid" id="mq"></div>${goBtn('naik','Siap? Tes naik tangga')}`;
      $$('[data-lv]',body).forEach(b=>b.onclick=()=>{lv=+b.dataset.lv;$$('[data-lv]',body).forEach(x=>x.setAttribute('aria-pressed',x===b));paint()});$('#mnew').onclick=()=>{paint();window.scrollTo(0,0)};paint()}
    else if(k==='lab'){body.innerHTML=`${ls.length>1?`<div class="tabs">${ls.map((l,j)=>`<button class="chip" data-lb="${j}" aria-pressed="${!j}">${esc(l.t)}</button>`).join('')}</div>`:''}<p class="muted" id="ld"></p><div id="lbox"></div>`;
      const open=j=>{if(lc){lc();lc=null}$$('[data-lb]',body).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.lb===j));$('#ld').textContent=ls[j].d;lc=mountLab($('#lbox'),ls[j])};$$('[data-lb]',body).forEach(b=>b.onclick=()=>open(+b.dataset.lb));open(0)}
    else if(k==='m3d'){body.innerHTML=`${s3.length>1?`<div class="tabs">${s3.map((x,j)=>`<button class="chip" data-sb="${j}" aria-pressed="${!j}">${esc(SC3[x].t)}</button>`).join('')}</div>`:''}<div id="m3box"></div>`;
      const open=j=>{if(lc){lc();lc=null}$$('[data-sb]',body).forEach(b=>b.setAttribute('aria-pressed',+b.dataset.sb===j));lc=mount3D($('#m3box'),s3[j])};$$('[data-sb]',body).forEach(b=>b.onclick=()=>open(+b.dataset.sb));open(0)}
    else{const G=S.gate[id]||(S.gate[id]={});
      body.innerHTML=`<div class="grid g2"><div class="card"><h3>Tanda kamu boleh naik</h3><p class="muted">Jujur pada diri sendiri. Centang kalau memang sudah bisa.</p>${m.gate.map((g,j)=>`<label class="gate"><input type="checkbox" data-g="${j}" ${G[j]?'checked':''}><span>${fmt(g)}</span></label>`).join('')}</div>
      <div class="card"><h3>Tes 10 soal, lulus 80%</h3><p class="muted">Soalnya campuran dasar sampai penalaran dan tidak akan sama dengan latihanmu.${S.up[id]?` Nilai terbaikmu ${S.up[id].p}%.`:''}</p><button class="btn primary" id="ngo">${S.up[id]?'Tes lagi':'Mulai tes'}</button></div></div><div id="nbox" class="section"></div>`;
      $$('[data-g]',body).forEach(c=>c.onchange=()=>{G[c.dataset.g]=c.checked?1:0;save()});
      $('#ngo').onclick=()=>{$('#ngo').hidden=true;quizRun($('#nbox'),draw([id],10).sort((a,b)=>a.l-b.l),{pass:80,title:'Tes naik tangga',done:(p,ok,r)=>{$('#ngo').hidden=false;$('#ngo').textContent='Tes lagi';
        if(ok){const o=S.up[id];S.up[id]={p:Math.max(p,o?o.p:0),d:dISO()};if(!S.rev[id])S.rev[id]={n:0,next:addDay(REV[0])};save()}
        r.innerHTML=ok?`<p>Kamu naik satu anak tangga. Materi ini akan muncul lagi untuk diulang besok, lalu 3, 7, 14, dan 30 hari berikutnya.</p>${next?`<a class="btn primary" href="#m-${next.id}">Naik ke ${esc(next.t)}</a>`:'<a class="btn primary" href="#cbt">Sampai di puncak. Coba CBT</a>'}`:`<p>Belum sampai 80%. Lihat jenis kesalahanmu di atas, ulangi tahap yang sesuai, lalu coba lagi. Tidak ada batas percobaan.</p><button class="btn" id="nb1">Ulangi konsep</button> <button class="btn" id="nb3">Latihan lagi</button>`;
        const b1=$('#nb1'),b3=$('#nb3');if(b1){b1.onclick=()=>{show('materi');window.scrollTo(0,0)};b3.onclick=()=>{show('kerja');window.scrollTo(0,0)}}}})}}
    $$('[data-go]',body).forEach(b=>b.onclick=()=>{show(b.dataset.go);window.scrollTo(0,0)})};
  $$('[data-mt]').forEach(b=>b.onclick=()=>show(b.dataset.mt));show(tab0||'materi');
}
function viewReview(id){
  const m=MOD[id];if(!m){location.hash='peta';return}
  app.innerHTML=`<p class="bc"><a href="#peta">Peta</a> / Ulangan berkala</p><h1 style="margin-top:12px">Ulang: ${esc(m.t)}</h1><p class="lead muted" style="max-width:62ch">Sebelum mulai, coba ingat isi materinya tanpa membuka catatan: ${m.high.slice(0,1).map(fmt).join('')}. Lalu kerjakan 5 soal.</p><div id="rvb" class="section"></div>`;
  quizRun($('#rvb'),draw([id],5),{pass:80,title:'Ulangan',done:(p,ok,r)=>{const v=S.rev[id]||(S.rev[id]={n:0});if(ok)v.n=Math.min(REV.length-1,(v.n||0)+1);else v.n=0;v.next=addDay(REV[v.n]);save();const d=revDue().filter(t=>t!==id);
    r.innerHTML=`<p>${ok?`Masih ingat. Materi ini diulang lagi ${REV[v.n]} hari lagi.`:'Mulai pudar. Baca lagi bagian konsep, lalu ulangi besok.'}</p><div class="row">${ok?'':`<a class="btn primary" href="#m-${id}">Buka materi</a>`}${d.length?`<a class="btn" href="#ulang-${d[0]}">Berikutnya: ${esc(MOD[d[0]].t)}</a>`:''}<a class="btn" href="#peta">Kembali ke peta</a></div>`}});
}

/* =================== LATIHAN =================== */
function viewPractice(f){
  const nW=Object.keys(S.wrong).length;let [t,lv]=f.split('.');lv=+lv||0;
  const thm=/^t[1-5]$/.test(t),ts=MOD[t]?[t]:thm?modsOf(+t[1]).map(m=>m.id):MODS.map(m=>m.id),wrong=t==='wrong';
  if(!MOD[t]&&!thm&&!wrong)t='all';
  const chip=(k,l,c)=>`<a class="chip" href="#latihan-${k}${lv&&k!=='wrong'?'.'+lv:''}" aria-pressed="${k===t}">${esc(l)}${c!==undefined&&c!==null?` <small>${c}</small>`:''}</a>`;
  app.innerHTML=`<p class="eyebrow">${NGEN} pola soal · angka selalu baru · pembahasan langsung</p><h1>Latihan soal</h1>
  <div class="row section" style="gap:6px;margin-top:16px">${chip('all','Semua materi')}${chip('wrong','Soal yang salah',nW)}${TAHAP.map(b=>chip('t'+b.b,b.n)).join('')}</div>
  <details class="pind" ${MOD[t]?'open':''} style="margin-top:10px"><summary>Pilih per materi</summary><div class="row" style="gap:6px;margin-top:8px">${MODS.map(m=>chip(m.id,m.no+' '+m.t,acc(m.id)!==null?acc(m.id)+'%':null)).join('')}</div></details>
  ${wrong?'':`<div class="row" style="gap:6px;margin-top:12px"><span class="muted">Tingkat:</span>${[[0,'Campur'],[1,'Dasar'],[2,'Menengah'],[3,'Penalaran']].map(([v,l])=>`<a class="chip" href="#latihan-${t}${v?'.'+v:''}" aria-pressed="${v===lv}">${l}</a>`).join('')}</div>`}
  <div class="row section" style="justify-content:space-between"><span class="mono muted" id="tally"></span><span class="mono muted" id="tgt"></span></div><div id="qbox" style="margin-top:12px"></div>`;
  let i=0,c=0;const box=$('#qbox');let wq=wrong?shuffle(Object.keys(S.wrong)).map(qById).filter(Boolean):null,bag=[];
  const nxq=()=>{if(wrong)return wq.pop();if(!bag.length)bag=draw(ts,12,lv?[lv]:null);return bag.pop()};
  const st=()=>{$('#tally').textContent=`Benar ${c} dari ${i}`;$('#tgt').textContent=`Target hari ini ${today()}/${S.goal} soal`};
  const show=()=>{st();box.innerHTML='';const q=nxq();if(!q){box.innerHTML=`<div class="card"><p>${i?'Semua soal yang salah sudah kamu ulang.':'Belum ada soal yang salah. Kerjakan latihan dulu.'}</p><a class="btn" href="#latihan">Ke semua materi</a></div>`;return}
    box.appendChild(qWidget(q,{num:`Soal ${i+1}`,onAnswer:ok=>{i++;if(ok)c++;st();const n=document.createElement('button');n.className='btn primary';n.style.marginTop='12px';n.textContent='Soal berikutnya →';n.onclick=show;box.appendChild(n);if(today()===S.goal){const p=document.createElement('p');p.className='callout hi';p.innerHTML='<b>Target hari ini tercapai.</b> Boleh berhenti di sini, atau lanjut kalau masih segar.';box.appendChild(p)}n.focus({preventScroll:true})}}))};
  show();
}
