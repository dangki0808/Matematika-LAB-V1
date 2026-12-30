/* ====== COMPUTER BASED TEST ====== */
const idsBy=f=>MODS.filter(f).map(m=>m.id);
/* paket berjenjang: komposisi tingkat dibagi rata antarmodul */
const mixQ=(ts,n,w=[.3,.45,.25])=>{const a=draw(ts,Math.round(n*w[0]),[1]),b=draw(ts,Math.round(n*w[1]),[2]);return shuffle([...a,...b,...draw(ts,n-a.length-b.length,[3])])};
function cbtPackages(){
  const P=(id,n,d,ts,k,min,w)=>({id,n,d:`${k} soal. ${d}`,min,build:()=>mixQ(ts,k,w)});
  return[
   P('tryout','Try out lengkap SD sampai SMA','Campuran 50 bab, dari dasar sampai penalaran.',CORE.map(m=>m.id),60,100),
   P('nalar','Penalaran matematika','Hampir semuanya soal penalaran dan soal cerita, gaya seleksi masuk perguruan tinggi.',CORE.map(m=>m.id),30,55,[0,.25,.75]),
   P('sd','Tingkat SD','Seluruh Tahap 1, ditambah sudut, bangun datar, dan data.',[...idsBy(m=>m.th===1),'sudut','datar','ruang','stat'],30,45,[.45,.4,.15]),
   P('smp','Tingkat SMP','Geometri, aljabar, dan peluang: Tahap 2 sampai 4.',idsBy(m=>m.th>=2&&m.th<=4),40,70),
   P('sma','Tingkat SMA','Fungsi, trigonometri, vektor, statistika, sampai kalkulus: Tahap 5 sampai 7.',idsBy(m=>m.th>=5&&m.th<8),40,80),
   ...TAHAP.map(b=>P('t'+b.b,`${b.n}: ${b.t}`,`${modsOf(b.b).length} bab: ${modsOf(b.b).map(m=>m.t).join(', ')}.`,modsOf(b.b).map(m=>m.id),b.b===5?30:20,b.b<=2?25:b.b===5?55:35)),
   {id:'custom',n:'Paket buatan sendiri',d:'Pilih materi, tingkat, jumlah soal, dan waktu.',min:0,custom:true}]}

let CBT=null;const cbtSave=()=>{S.cbt=CBT;save()};
function viewCBT(){
  document.body.classList.remove('cbt-on');
  if(S.cbt&&S.cbt.qids&&!S.cbt.done){CBT=S.cbt;
    app.innerHTML=`<p class="eyebrow">Simulasi Computer Based Test</p><h1>CBT</h1><div class="card section" style="max-width:640px"><h2>Ujian belum selesai</h2><p>${esc(CBT.pkgName)} · ${Object.keys(CBT.ans).length}/${CBT.qids.length} terjawab · ${esc(CBT.name)}</p><p class="muted">${CBT.end>Date.now()?'Sisa waktu '+Math.ceil((CBT.end-Date.now())/60000)+' menit. Waktu terus berjalan selama ditinggalkan, seperti CBT sungguhan.':'Waktu sudah habis. Jawaban akan dinilai sekarang.'}</p><div class="row"><button class="btn primary" id="cres">${CBT.end>Date.now()?'Lanjutkan ujian':'Lihat hasil'}</button><button class="btn" id="cabd">Batalkan ujian ini</button></div></div>`;
    $('#cres').onclick=()=>CBT.end>Date.now()?cbtRoom():cbtFinish();$('#cabd').onclick=e=>{if(e.target.dataset.c!=='1'){e.target.dataset.c='1';e.target.textContent='Yakin batalkan? Jawaban hilang';return}S.cbt=null;CBT=null;save();viewCBT()};return}
  const P=cbtPackages();const hist=S.cbtHist||[];
  app.innerHTML=`<p class="eyebrow">Simulasi Computer Based Test · bukan sistem ujian resmi</p><h1>CBT</h1><p class="lead muted" style="max-width:66ch">Latihan dengan tampilan dan aturan seperti ujian CBT: login peserta, waktu berjalan, tanda ragu-ragu, lembar rumus, ukuran huruf, jawaban tersimpan otomatis, dan analisis hasil per materi. Soalnya dibuat baru setiap kali paket dibuka.</p>
  <div class="grid g3 section">${P.map(p=>`<div class="card" style="display:flex;flex-direction:column;gap:8px"><span class="no mono" style="font-size:.78rem;color:var(--accent)">${p.custom?'ATUR SENDIRI':p.min+' MENIT'}</span><h3>${esc(p.n)}</h3><p class="muted" style="font-size:.9rem;margin:0">${esc(p.d)}</p><button class="btn primary" style="margin-top:auto;align-self:flex-start" data-p="${p.id}">Pilih paket</button></div>`).join('')}</div>
  ${hist.length?`<section class="section card"><h2>Riwayat CBT</h2><div class="tblwrap"><table class="tbl"><tr><th>Tanggal</th><th>Paket</th><th>Skor</th><th>Waktu</th><th>Ragu-ragu benar</th></tr>${hist.slice(-10).reverse().map(h=>`<tr><td class="mono">${esc(h.date)}</td><td>${esc(h.pkg)}</td><td class="mono">${h.c}/${h.n} (${h.pct}%)</td><td class="mono">${h.dur} mnt</td><td class="mono">${h.rb}/${h.rt}</td></tr>`).join('')}</table></div></section>`:''}`;
  $$('[data-p]').forEach(b=>b.onclick=()=>cbtLogin(P.find(p=>p.id===b.dataset.p)));
}
function cbtLogin(p){
  const tok=Math.random().toString(36).slice(2,7).toUpperCase();
  const topics=MODS.filter(m=>GEN[m.id].length);
  app.innerHTML=`<p class="bc"><a href="#cbt">CBT</a> / ${esc(p.n)}</p><div class="card section" style="max-width:620px;margin-inline:auto"><p class="eyebrow">Login peserta</p><h2 style="margin:4px 0 12px">${esc(p.n)}</h2>
  <form id="clog" class="ctrl"><label>Nama peserta<input type="text" id="cnm" required value="${esc(S.cbtName||'')}" autocomplete="name"></label><label>Kelas atau nomor peserta (opsional)<input type="text" id="cnim" value="${esc(S.cbtNim||'')}"></label>
  ${p.custom?`<div><p class="eyebrow" style="margin-bottom:6px">Topik</p><div class="row" style="gap:6px">${topics.map(m=>`<label class="chip"><input type="checkbox" data-t="${m.id}" checked style="margin:0"> ${esc(m.t)}</label>`).join('')}</div></div><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px"><label>Tingkat<select id="clv"><option value="0">Campur</option><option value="1">Dasar</option><option value="2">Menengah</option><option value="3">Penalaran</option></select></label><label>Jumlah soal<select id="ccn"><option>10</option><option selected>20</option><option>40</option><option>60</option></select></label><label>Waktu per soal<select id="cps"><option value="1.75" selected>105 detik (standar)</option><option value="1.2">72 detik (cepat)</option><option value="2.5">150 detik (santai)</option></select></label></div>`:''}
  <div class="formula">Token ujian: <b>${tok}</b></div><label>Masukkan token<input type="text" id="ctok" required autocomplete="off" style="text-transform:uppercase"></label>
  <details><summary>Tata tertib ujian</summary><ol class="steps" style="margin-top:8px"><li>Waktu berjalan sejak tombol Mulai ditekan dan tidak berhenti meskipun halaman ditinggalkan.</li><li>Soal dan urutan pilihan diacak. Setiap soal memiliki satu jawaban paling tepat.</li><li>Gunakan tanda <b>Ragu-ragu</b> untuk soal yang ingin ditinjau ulang; soal ragu-ragu yang sudah dijawab tetap dinilai.</li><li>Jawaban tersimpan otomatis. Ujian berakhir saat kamu menekan Selesai atau waktu habis.</li><li>Pintasan papan ketik: A–E memilih jawaban, ← → berpindah soal, R menandai ragu-ragu.</li></ol></details>
  <label class="row" style="gap:8px;flex-wrap:nowrap"><input type="checkbox" id="cagree" required> Saya sudah membaca tata tertib dan siap memulai.</label>
  <p id="cerr" class="note" style="color:var(--bad)"></p><button class="btn primary">Mulai ujian</button></form></div>`;
  $('#clog').onsubmit=e=>{e.preventDefault();if($('#ctok').value.trim().toUpperCase()!==tok){$('#cerr').textContent='Token tidak sesuai. Salin token di atas.';return}
    let qs,min=p.min;if(p.custom){const ts=$$('[data-t]').filter(c=>c.checked).map(c=>c.dataset.t);if(!ts.length){$('#cerr').textContent='Pilih minimal satu topik.';return}const n=+$('#ccn').value;qs=(+$('#clv').value?draw(ts,n,[+$('#clv').value]):mixQ(ts,n));min=Math.max(5,Math.round(qs.length*+$('#cps').value))}else qs=p.build();
    S.cbtName=$('#cnm').value.trim();S.cbtNim=$('#cnim').value.trim();
    CBT={pkg:p.id,pkgName:p.n,name:S.cbtName,nim:S.cbtNim,qids:qs.map(q=>q.id),ord:qs.map(q=>shuffle([0,1,2,3,4].slice(0,q.o.length))),ans:{},flag:{},visit:{0:1},cur:0,start:Date.now(),end:Date.now()+min*60000,min,fs:1,done:false,warned:{}};cbtSave();cbtRoom()};
}
function cbtRoom(){
  const C=CBT,QS=C.qids.map(qById);document.body.classList.add('cbt-on');window.scrollTo(0,0);
  app.innerHTML=`<div class="cbt-head"><div><b>Simulasi CBT Matematika</b><span class="note" style="display:block">${esc(C.pkgName)}</span></div><div class="cbt-id"><span>${esc(C.name)}</span><span class="note">${esc(C.nim||'')}</span></div><div class="cbt-clock"><span class="note">Sisa waktu</span><b class="timer" id="ctm"></b></div></div>
  <div class="cbt-body" style="--cfs:${C.fs}"><section class="cbt-q card" id="cq"></section>
  <aside class="cbt-side"><div class="card"><div class="row" style="justify-content:space-between"><b>Nomor soal</b><span class="mono note" id="cprog"></span></div><div class="navgrid" id="cng" style="margin-top:10px"></div>
  <div class="cbt-legend"><span><i class="lg a"></i>Dijawab</span><span><i class="lg f"></i>Ragu-ragu</span><span><i class="lg"></i>Belum</span></div></div>
  <div class="card cbt-tools"><button class="btn sm" id="tref">Lembar rumus</button><div class="row" style="gap:4px"><button class="btn sm" id="tfm" aria-label="Perkecil huruf">A−</button><button class="btn sm" id="tfp" aria-label="Perbesar huruf">A+</button></div><button class="btn sm" id="tfs">Layar penuh</button><button class="btn sm ghost" id="tout">Keluar sementara</button></div>
  <button class="btn primary" id="cdone" style="width:100%">Selesai ujian</button></aside></div>
  <div class="cbt-modal" id="cmod" hidden><div class="card cbt-mbox" role="dialog" aria-modal="true"><div class="row" style="justify-content:space-between"><h3 id="cmt"></h3><button class="btn sm ghost" id="cmx" aria-label="Tutup">✕</button></div><div id="cmb" style="margin-top:10px"></div></div></div>
  <div class="cbt-toast" id="ctoast" hidden></div>`;
  const toast=m=>{const t=$('#ctoast');t.textContent=m;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,4000)};
  const modal=(title,html)=>{$('#cmt').textContent=title;$('#cmb').innerHTML=html;$('#cmod').hidden=false;$('#cmx').focus()};
  $('#cmx').onclick=()=>$('#cmod').hidden=true;$('#cmod').onclick=e=>{if(e.target.id==='cmod')$('#cmod').hidden=true};
  const draw=()=>{const k=C.cur,q=QS[k];C.visit[k]=1;
    $('#cq').innerHTML=`<div class="row" style="justify-content:space-between"><b class="mono">Soal ${k+1} dari ${QS.length}</b><label class="row cbt-flag" style="gap:6px;flex-wrap:nowrap"><input type="checkbox" id="cfl" ${C.flag[k]?'checked':''}> Ragu-ragu</label></div>
    <p class="cbt-stem">${fmt(q.q)}</p><div class="opts" role="radiogroup">${C.ord[k].map((oi,j)=>`<button class="opt ${C.ans[k]===oi?'sel':''}" role="radio" aria-checked="${C.ans[k]===oi}" data-o="${oi}"><span class="k">${LET[j]}</span><span>${fmt(q.o[oi])}</span></button>`).join('')}</div>
    <div class="row" style="justify-content:space-between;margin-top:18px"><button class="btn" id="cpv" ${k?'':'disabled'}>← Sebelumnya</button>${C.ans[k]!==undefined?'<button class="btn sm ghost" id="cclr">Hapus jawaban</button>':'<span></span>'}<button class="btn ${k<QS.length-1?'primary':''}" id="cnx" ${k<QS.length-1?'':'disabled'}>Berikutnya →</button></div>`;
    $$('#cq .opt').forEach(b=>b.onclick=()=>{C.ans[k]=+b.dataset.o;cbtSave();draw()});
    $('#cfl').onchange=e=>{C.flag[k]=e.target.checked;cbtSave();nav()};$('#cpv').onclick=()=>{C.cur--;cbtSave();draw()};$('#cnx').onclick=()=>{C.cur++;cbtSave();draw()};const cl=$('#cclr');if(cl)cl.onclick=()=>{delete C.ans[k];cbtSave();draw()};nav()};
  const nav=()=>{$('#cng').innerHTML=QS.map((_,j)=>`<button class="${C.flag[j]?'flg2':C.ans[j]!==undefined?'ans':''} ${j===C.cur?'cur':''}" data-j="${j}" aria-label="Soal ${j+1}${C.ans[j]!==undefined?', dijawab':''}${C.flag[j]?', ragu-ragu':''}">${j+1}</button>`).join('');$$('#cng button').forEach(b=>b.onclick=()=>{C.cur=+b.dataset.j;cbtSave();draw()});
    const a=Object.keys(C.ans).length;$('#cprog').textContent=`${a}/${QS.length}`};
  const tick=()=>{const s=Math.max(0,Math.round((C.end-Date.now())/1000)),el=$('#ctm');if(!el)return;el.textContent=`${String(Math.floor(s/3600)).padStart(2,'0')}:${String(Math.floor(s%3600/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;el.classList.toggle('low',s<300);
    [[600,'Sisa waktu 10 menit.'],[300,'Sisa waktu 5 menit. Periksa soal yang masih kosong.'],[60,'Sisa waktu 1 menit.']].forEach(([lim,m])=>{if(s<=lim&&s>lim-5&&!C.warned[lim]&&C.min*60>lim){C.warned[lim]=1;toast(m)}});if(s<=0){toast('Waktu habis.');cbtFinish()}};
  const iv=setInterval(tick,1000);tick();
  const key=e=>{if(!$('#cmod').hidden){if(e.key==='Escape')$('#cmod').hidden=true;return}if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName))return;const L=e.key.toUpperCase();const j='ABCDE'.indexOf(L);
    if(j>=0&&j<C.ord[C.cur].length){C.ans[C.cur]=C.ord[C.cur][j];cbtSave();draw()}else if(e.key==='ArrowRight'&&C.cur<QS.length-1){C.cur++;draw()}else if(e.key==='ArrowLeft'&&C.cur>0){C.cur--;draw()}else if(L==='R'){C.flag[C.cur]=!C.flag[C.cur];cbtSave();draw()}};
  document.addEventListener('keydown',key);
  cleanup=()=>{clearInterval(iv);document.removeEventListener('keydown',key);document.body.classList.remove('cbt-on');if(document.fullscreenElement&&document.exitFullscreen)document.exitFullscreen().catch(()=>{})};
  $('#tref').onclick=()=>modal('Lembar rumus',`<p class="note">Pakai hanya kalau benar-benar lupa. Di ujian sungguhan biasanya tidak tersedia.</p>`+[...new Set(QS.map(q=>q.t))].sort((x,y)=>MODS.indexOf(MOD[x])-MODS.indexOf(MOD[y])).map(t=>`<p class="eyebrow" style="margin-top:12px">${esc(MOD[t].t)}</p>${RUMUS.filter(g=>g[3]===t).map(g=>`<div class="rmini"><span>${g[0]}</span><span>${fmt(g[1])}</span></div>`).join('')}`).join(''));
  $('#tfp').onclick=()=>{C.fs=Math.min(1.5,C.fs+.1);$('.cbt-body').style.setProperty('--cfs',C.fs);cbtSave()};$('#tfm').onclick=()=>{C.fs=Math.max(.85,C.fs-.1);$('.cbt-body').style.setProperty('--cfs',C.fs);cbtSave()};
  $('#tfs').onclick=()=>{const d=document.documentElement;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else if(d.requestFullscreen)d.requestFullscreen().catch(()=>toast('Layar penuh tidak didukung di tampilan ini.'));else toast('Layar penuh tidak didukung di tampilan ini.')};
  $('#tout').onclick=()=>{cbtSave();location.hash='cbt';if((location.hash||'')==='#cbt')route()};
  $('#cdone').onclick=()=>{const a=Object.keys(C.ans).length,f=Object.values(C.flag).filter(Boolean).length,e=QS.length-a;
    modal('Selesai ujian?',`<div class="stats" style="margin-bottom:12px"><div><span class="eyebrow">Dijawab</span><b>${a}</b></div><div><span class="eyebrow">Ragu-ragu</span><b>${f}</b></div><div><span class="eyebrow">Kosong</span><b style="color:${e?'var(--bad)':'inherit'}">${e}</b></div></div>${e?`<p>Soal kosong: ${QS.map((_,j)=>C.ans[j]===undefined?j+1:null).filter(Boolean).slice(0,30).join(', ')}${e>30?'…':''}</p>`:''}<label class="row" style="gap:8px;flex-wrap:nowrap;margin:10px 0"><input type="checkbox" id="cyes"> Saya yakin mengakhiri ujian. Jawaban tidak dapat diubah lagi.</label><div class="row"><button class="btn primary" id="cfin" disabled>Akhiri ujian</button><button class="btn" id="cbk">Kembali mengerjakan</button></div>`);
    $('#cyes').onchange=e2=>$('#cfin').disabled=!e2.target.checked;$('#cfin').onclick=()=>{$('#cmod').hidden=true;cbtFinish()};$('#cbk').onclick=()=>$('#cmod').hidden=true};
  draw();
}
function cbtFinish(){
  if(cleanup){cleanup();cleanup=null}document.body.classList.remove('cbt-on');
  const C=CBT,QS=C.qids.map(qById);C.done=true;const dur=Math.max(1,Math.round((Math.min(Date.now(),C.end)-C.start)/60000));
  let c=0,rt=0,rb=0;QS.forEach((q,k)=>{const ok=C.ans[k]===q.a;if(ok)c++;if(C.flag[k]){rt++;if(ok)rb++}if(C.ans[k]!==undefined)record(q,ok);else S.wrong[q.id]=1});
  const pct=Math.round(100*c/QS.length);const rec={date:new Date().toLocaleDateString('id-ID'),pkg:C.pkgName,c,n:QS.length,pct,dur,rb,rt};
  S.cbtHist=S.cbtHist||[];S.cbtHist.push(rec);S.cbt=null;save();
  const by={};QS.forEach((q,k)=>{const b=by[q.t]||(by[q.t]={c:0,n:0});b.n++;if(C.ans[k]===q.a)b.c++});const rows=Object.entries(by).sort((a,b)=>a[1].c/a[1].n-b[1].c/b[1].n);
  const lv={1:{c:0,n:0},2:{c:0,n:0},3:{c:0,n:0}};QS.forEach((q,k)=>{lv[q.l].n++;if(C.ans[k]===q.a)lv[q.l].c++});
  const empty=QS.filter((_,k)=>C.ans[k]===undefined).length,flagWrong=QS.filter((q,k)=>C.flag[k]&&C.ans[k]!==q.a).length;
  app.innerHTML=`<p class="eyebrow">Hasil CBT · ${esc(C.pkgName)}</p><div class="card section"><div class="row" style="justify-content:space-between;align-items:flex-end;gap:18px"><div><p class="muted" style="margin:0">${esc(C.name)}${C.nim?' · '+esc(C.nim):''} · ${rec.date}</p><div class="score">${pct}</div><p class="muted" style="margin:0">${c} benar dari ${QS.length} soal</p></div>
  <div class="stats" style="min-width:min(100%,420px)"><div><span class="eyebrow">Waktu dipakai</span><b>${dur} mnt</b></div><div><span class="eyebrow">Kosong</span><b>${empty}</b></div><div><span class="eyebrow">Ragu → benar</span><b>${rb}/${rt}</b></div><div><span class="eyebrow">Penalaran benar</span><b>${lv[3].n?Math.round(100*lv[3].c/lv[3].n)+'%':'–'}</b></div></div></div>
  <p style="margin-top:12px">${pct>=80?'Kuat. Ulangi sesekali supaya tidak lupa.':pct>=65?'Sudah dekat. Perbaiki materi terlemah di bawah, lalu coba paket ini lagi.':'Mundur dulu ke anak tangga yang paling lemah di bawah, baru coba lagi.'}${flagWrong>2?' Banyak soal ragu-ragu yang salah. Coba buang pilihan yang pasti salah lebih dulu.':''}${empty?' Masih ada soal kosong. Di simulasi ini jawaban salah tidak mengurangi nilai, jadi jangan biarkan kosong.':''}</p></div>
  <div class="grid g2 section"><div class="card"><h2>Per materi</h2>${rows.map(([t,b])=>`<div class="tbar"><a href="#m-${t}">${esc(MOD[t].t)}</a><div class="bar"><i style="width:${100*b.c/b.n}%;background:${b.c/b.n>=.8?'var(--ok)':b.c/b.n>=.6?'var(--warn)':'var(--bad)'}"></i></div><span class="mono">${b.c}/${b.n}</span></div>`).join('')}</div>
  <div class="card"><h2>Per tingkat</h2>${[1,2,3].map(l=>`<div class="tbar"><span>${LVN[l]}</span><div class="bar"><i style="width:${lv[l].n?100*lv[l].c/lv[l].n:0}%"></i></div><span class="mono">${lv[l].c}/${lv[l].n}</span></div>`).join('')}<div class="row" style="margin-top:14px;gap:8px"><a class="btn" href="#latihan-wrong">Latihan soal yang salah</a><a class="btn primary" href="#cbt">Paket lain</a></div></div></div>
  <section class="section"><h2>Pembahasan</h2><div class="row" style="margin:10px 0;gap:6px"><button class="chip" aria-pressed="true" data-f="no">Salah & kosong</button><button class="chip" aria-pressed="false" data-f="flag">Ragu-ragu</button><button class="chip" aria-pressed="false" data-f="all">Semua</button></div><div class="grid" id="crv"></div></section>`;
  const rv=$('#crv');const draw=f=>{rv.innerHTML=QS.map((q,k)=>{const a=C.ans[k],ok=a===q.a;if(f==='no'&&ok)return'';if(f==='flag'&&!C.flag[k])return'';
    return`<div class="qcard"><div class="row" style="justify-content:space-between"><span class="eyebrow">Soal ${k+1} · ${esc(MOD[q.t].t)}${C.flag[k]?' · ragu-ragu':''}</span><span class="flag ${ok?'N':'H'}">${ok?'BENAR':a===undefined?'KOSONG':'SALAH'}</span></div><p class="qstem">${fmt(q.q)}</p><div class="opts">${C.ord[k].map((oi,j)=>`<div class="opt ${oi===q.a?'correct':oi===a?'wrong':''}"><span class="k">${LET[j]}</span><span>${fmt(q.o[oi])}</span></div>`).join('')}</div><div class="expl">${fmt(q.e)}</div></div>`}).join('')||'<div class="card">Tidak ada soal pada filter ini.</div>'};
  $$('[data-f]').forEach(b=>b.onclick=()=>{$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw(b.dataset.f)});draw('no');CBT=null;
}
