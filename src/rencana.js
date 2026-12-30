/* ====== RENCANA BELAJAR ====== */
/* sesi diukur dengan target soal yang beres, bukan menit */
const RB_OPT={
  1:{n:'1 bulan',d:30,spw:6,q:30,F:2,sep:false,grp:true,lt:'Kilat. Dua atau tiga bab per sesi, jadi hanya cocok untuk mengulang materi yang pernah dipelajari.'},
  3:{n:'3 bulan',d:91,spw:5,q:25,F:3,sep:true,lt:'Cepat. Hampir setiap sesi satu bab baru. Cocok menjelang ujian sekolah atau seleksi masuk.'},
  6:{n:'6 bulan',d:182,spw:4,q:20,F:4,sep:true,lt:'Seimbang. Satu kali penuh semua materi, ditambah ulangan berjarak dan try out.'},
  9:{n:'9 bulan',d:273,spw:3,q:20,F:5,sep:true,lt:'Santai dan mendalam, sambil sekolah atau bekerja.'},
  12:{n:'12 bulan',d:365,spw:3,q:15,F:6,sep:true,lt:'Setahun penuh. Tiap materi dibagi per bagian, dengan banyak ulangan.'}};
const RB_DAYS={2:[2,5],3:[1,3,5],4:[1,2,4,5],5:[1,2,3,4,5],6:[1,2,3,4,5,6],7:[0,1,2,3,4,5,6]};
const RB_BCOL=['#E5485A','#E07B1F','#B08D12','#2FA866','#2E93C9','#6470E0','#A35BE0'];
const RB_HC={bil:'tk',oper:'kali',fpb:'fk',pec:'pec',desimal:'des',banding:'per',ukur:'bagi',bulat:'neg',akar:'kua',aljabar:'neg',linear:'neg',sosial:'per',garis:'neg',kuadrat:'kua',pyth:'trp',trig:'sud',eks:'eks',cacah:'cac',pmaj:'cac',distri:'cac',turunan:'tur',apturun:'tur'};
const rbPlain=h=>String(h).replace(/<[^>]+>/g,'').replace(/\$([^$]*)\$/g,'$1').trim();
const rbSecs=m=>{const h=[...String(m.core).matchAll(/<h4>([\s\S]*?)<\/h4>/g)].map(x=>rbPlain(x[1]));return h.length?h:['Materi inti']};
const rbISO=dISO,rbS=()=>S.plan;
const rbFmt=d=>d.toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const rbParse=s=>{const [y,m,d]=String(s).split('-').map(Number);return y?new Date(y,m-1,d):new Date()};
function rbDates(start,spw,n){const days=RB_DAYS[spw]||RB_DAYS[5],out=[],d=new Date(start);while(out.length<n){if(days.includes(d.getDay()))out.push(new Date(d));d.setDate(d.getDate()+1)}return out}
const rbBl=s=>s.blok||(s.mod?MOD[s.mod].th:null);
/* rencana kilat: bab berurutan dalam satu tahap digabung, paling banyak 3 bab per sesi */
function rbKilat(dur,spw,start,from){const o=RB_OPT[dur],want=Math.round(o.d/7*spw),F=o.F,bs=TAHAP.map(b=>b.b).filter(b=>b>=from),cnt=bs.map(b=>modsOf(b).length),min=cnt.map(c=>Math.ceil(c/3)),n=min.slice();let L=n.reduce((a,b)=>a+b,0);
  while(L<want-F){let bi=-1,br=1;n.forEach((v,i)=>{const r=cnt[i]/v;if(r>br+1e-9){br=r;bi=i}});if(bi<0)break;n[bi]++;L++}
  const seq=[];bs.forEach((b,i)=>{const ms=modsOf(b).map(m=>m.id),k=n[i];for(let j=0;j<k;j++){const g=ms.slice(Math.floor(j*ms.length/k),Math.floor((j+1)*ms.length/k));seq.push({type:'belajar',mod:g[0],mods:g,part:1,parts:1,secs:g.map(t=>MOD[t].t),last:true,blokEnd:j===k-1?b:undefined})}});
  for(let f=0;f<F;f++)seq.push({type:'akhir',k:f,F});const dates=rbDates(start,spw,seq.length);seq.forEach((s,i)=>{s.no=i+1;s.date=dates[i];s.q=o.q;s.blok=rbBl(s)});
  return{dur,spw,start,o,T:seq.length,L,R:0,B:0,F,seq,from,end:dates[dates.length-1],late:seq.length>want}}
function rbPlan(dur,spw,start,from=1){
  const o=RB_OPT[dur];spw=spw||o.spw;if(o.grp&&CORE.filter(m=>m.th>=from).length>Math.round(o.d/7*spw)-o.F)return rbKilat(dur,spw,start,from);const mods=CORE.filter(m=>m.th>=from),bl=TAHAP.map(b=>b.b).filter(b=>b>=from),N=mods.length;
  const F=o.F,want=Math.round(o.d/7*spw),sep=o.sep&&want>=N+F+bl.length+4,B=sep?bl.length:0;
  const T=Math.max(N+F+B,want),rest=T-F-B,L=dur===1?rest:Math.max(N,Math.round(rest*.68)),Rv=rest-L;
  const w=mods.map(m=>rbSecs(m).length*400+m.core.length),W=w.reduce((a,b)=>a+b,0),n=w.map(x=>Math.max(1,Math.round(L*x/W)));const sum=()=>n.reduce((a,b)=>a+b,0);
  while(sum()>L)n[n.indexOf(Math.max(...n))]--;
  while(sum()<L){let best=0,bi=0;n.forEach((v,i)=>{const r=w[i]/v;if(r>best){best=r;bi=i}});n[bi]++}
  const seq=[];let last=null;
  mods.forEach((m,mi)=>{if(last!==null&&m.th!==last&&sep)seq.push({type:'tesblok',blok:last});last=m.th;const secs=rbSecs(m),k=n[mi],core=Math.min(k>1?k-1:1,secs.length);
    for(let j=0;j<k;j++){if(j<core){const a=Math.floor(j*secs.length/core),b=Math.floor((j+1)*secs.length/core);seq.push({type:'belajar',mod:m.id,part:j+1,parts:k,secs:secs.slice(a,b),last:j===k-1})}else seq.push({type:'dalam',mod:m.id,part:j+1,parts:k,last:j===k-1})}});
  if(sep)seq.push({type:'tesblok',blok:last});else seq.forEach((x,i)=>{const nx=seq[i+1];if(!nx||MOD[nx.mod].th!==MOD[x.mod].th)x.blokEnd=MOD[x.mod].th});
  if(Rv>0){const end={};seq.forEach((x,i)=>end[rbBl(x)]=i);const c=bl.length,per=bl.map((_,k)=>Math.floor(Rv/c)+(k<Rv%c?1:0)),mult=[.4,1,2,4,8,13,20,30];const tg=[];
    bl.forEach((b,k)=>{for(let r=0;r<per[k];r++)tg.push({blok:b,pos:end[b]+Math.max(1,Math.round(spw*mult[Math.min(r,7)]*(r>7?1+(r-7)*.25:1)))})});tg.sort((a,b)=>a.pos-b.pos);
    const out=[];let ti=0;seq.forEach((x,i)=>{out.push(x);while(ti<tg.length&&tg[ti].pos<=i){out.push({type:'ulang',blok:tg[ti].blok});ti++}});
    /* sisa ulangan setelah materi habis: bergiliran antar tahap */
    const left=tg.slice(ti).map(t=>t.blok),bag={};left.forEach(b=>bag[b]=(bag[b]||0)+1);let pv=null;while(Object.values(bag).some(Boolean)){const c2=Object.keys(bag).filter(b=>bag[b]).sort((a,b)=>bag[b]-bag[a]||a-b);const b=+(c2.find(x=>+x!==pv)||c2[0]);bag[b]--;pv=b;out.push({type:'ulang',blok:b})}
    seq.length=0;seq.push(...out)}
  for(let f=0;f<F;f++)seq.push({type:'akhir',k:f,F});
  const dates=rbDates(start,spw,seq.length);const cnt={};seq.forEach((s,i)=>{s.no=i+1;s.date=dates[i];s.q=o.q;s.blok=rbBl(s);if(s.type==='ulang'){s.r=cnt[s.blok]=(cnt[s.blok]||0)+1}});
  return{dur,spw,start,o,T:seq.length,L,R:Rv,B,F,seq,from,end:dates[dates.length-1],late:T>want};
}
function rbTitle(s){const m=s.mod&&MOD[s.mod];
  return s.mods?s.mods.map(t=>MOD[t].t).join(' + '):s.type==='belajar'?`${m.t}${s.parts>1?` (${s.part}/${s.parts})`:''}`:s.type==='dalam'?`Pendalaman ${m.t} (${s.part}/${s.parts})`:s.type==='tesblok'?`Tes Tahap ${s.blok}: ${TH(s.blok).t}`:s.type==='ulang'?`Ulangan Tahap ${s.blok}: ${rbUl(s).map(t=>MOD[t].t).join(', ')}`:s.k===s.F-1?'Tes akhir semua materi':s.k===0?'Try out CBT 60 soal':s.k===1?'Try out penalaran':`Try out ${s.k+1}: soal cerita dan campuran`}
/* tiap ulangan mengambil 3 modul tahap itu secara bergiliran */
function rbUl(s){const ms=modsOf(s.blok).map(m=>m.id),k=Math.min(3,ms.length);return Array.from({length:k},(_,i)=>ms[((s.r-1)*3+i)%ms.length])}
const RB_TL={belajar:'Belajar',dalam:'Pendalaman',tesblok:'Tes tahap',ulang:'Ulangan',akhir:'Try out'};
/* tes sesi: soal baru dari pola modulnya */
function rbQ(s){const from=(S.plan&&S.plan.from)||1,all=b=>modsOf(b).map(m=>m.id);
  if(s.type==='belajar'||s.type==='dalam')return s.blokEnd?{ts:all(s.blokEnd),n:12}:{ts:s.mods||[s.mod],n:s.mods?10:s.last?8:5};
  if(s.type==='tesblok')return{ts:all(s.blok),n:15};if(s.type==='ulang')return{ts:rbUl(s),n:9};return{ts:CORE.filter(m=>m.th>=from).map(m=>m.id),n:s.k===s.F-1?30:15}}
function rbTasks(s){
  const m=s.mod&&MOD[s.mod],q=rbQ(s),Z=Math.max(5,s.q-q.n),lb=m?labsOf(m.id):[],s3=m?s3of(m.id):[],hc=m&&RB_HC[m.id],t=[];
  if(s.mods){
    t.push(['Pemanasan','Kerjakan latihan harian di Hitung Cepat, satu putaran.','#hitung-harian']);
    s.mods.forEach(x=>t.push([MOD[x].t,`Baca "Pegang ini" dan "Jebakan umum", buka satu contoh, lalu ${Math.max(3,Math.floor(Z/s.mods.length))} soal.`,'#m-'+x]));
    t.push(['Tandai yang belum lancar','Bab yang nilainya di bawah 70% jangan dilewati. Buka lagi konsepnya di hari yang sama.','#latihan-wrong']);
  }else if(s.type==='belajar'){
    t.push(['Pemanasan',hc?`Hitung Cepat topik ${HC[hc][0].toLowerCase()}, satu putaran 10 soal.`:s.part===1?'Kerjakan latihan harian di Hitung Cepat, satu putaran.':'Tanpa melihat catatan, tulis lagi inti sesi sebelumnya.',hc?'#hitung-'+hc:'#hitung-harian']);
    t.push(['Paham konsepnya',`Baca bagian: ${s.secs.join('; ')}. Tutup, lalu jelaskan dengan bahasamu sendiri.`,'#m-'+m.id]);
    if(lb.length||s3.length)t.push(['Lihat bentuknya',`Buka ${lb.length?'lab '+lb[(s.part-1)%lb.length].t:'model '+SC3[s3[0]].t} dan selesaikan misinya.`,lb.length?'#lab-'+lb[(s.part-1)%lb.length].id:'#3d-'+s3[0]]);
    t.push(['Lihat contoh',`Buka contoh langkah demi langkah. Tebak dulu langkah berikutnya dan alasannya.`,'#m-'+m.id+'-contoh']);
    if(s.parts===1)t.push(['Pendalaman, kalau sempat','Boleh ditunda ke akhir pekan. Tes sesi tidak bergantung padanya.','#m-'+m.id+'-dalam']);
    t.push(['Kerjakan sendiri',`Target ${Z} soal beres, mulai dari tingkat dasar. Tandai jenis kesalahan setiap kali salah.`,'#latihan-'+m.id]);
  }else if(s.type==='dalam'){
    t.push(['Periksa jenis kesalahan',`Lihat catatan kesalahanmu di Peta. Kalau banyak salah konsep di ${m.t}, baca ulang bagian itu.`,'#peta']);
    t.push(['Baca pendalaman','Buka tab Pendalaman, lalu kerjakan soal tantangannya di kertas sebelum melihat langkahnya.','#m-'+m.id+'-dalam']);
    t.push(['Soal penalaran',`Target ${Z} soal tingkat menengah dan penalaran.`,'#latihan-'+m.id+'.3']);
    t.push(['Ajarkan ke orang lain',`Minta Tanya AI mengujimu tentang ${m.t}, atau jelaskan ke teman.`,'#tanya']);
    if(s.last)t.push(['Tes naik tangga',`10 soal, lulus 80%. Kalau lulus, materi ini masuk jadwal ulangan otomatis.`,'#m-'+m.id+'-naik']);
  }else if(s.type==='tesblok'){t.push(['Ulas cepat',`Baca kotak "Pegang ini" dan "Jebakan umum" di: ${modsOf(s.blok).map(x=>x.t).join(', ')}.`,'#modul']);t.push(['Kartu rumus',`Mode kartu, pilih ${TH(s.blok).n}.`,'#rumus']);t.push(['Soal yang pernah salah','Kerjakan lagi sampai daftarnya habis.','#latihan-wrong'])}
  else if(s.type==='ulang'){const u=rbUl(s);t.push(['Ingat tanpa melihat',`Tulis rumus dan ide utama ${u.map(x=>MOD[x].t).join(', ')} dari ingatan, baru cocokkan.`,'#rumus']);t.push(['Kerjakan campuran',`Target ${Z} soal campuran Tahap ${s.blok}.`,'#latihan-t'+s.blok])}
  else{if(s.k===s.F-1)t.push(['Persiapan','Istirahat cukup. Kerjakan tes akhir tanpa catatan.',null]);else if(s.k===0)t.push(['Try out CBT','Paket try out lengkap dengan waktu berjalan. Baca pembahasan semua soal yang salah.','#cbt']);else if(s.k===1)t.push(['CBT penalaran','Paket penalaran matematika, 30 soal.','#cbt']);else t.push(['Soal cerita','Kerjakan 2 soal cerita bertahap, lalu satu paket CBT pilihanmu.','#cerita'])}
  t.push(['Tes sesi',`${q.n} soal baru, lulus kalau nilainya 70% ke atas.`,null]);return t;
}
function rbStatus(P){const st=rbS()||{};const done=st.done||{};const today=rbISO(new Date());
  const due=P.seq.filter(s=>rbISO(s.date)<=today).length,nd=P.seq.filter(s=>done[s.no]&&done[s.no].ok).length;
  const next=P.seq.find(s=>!(done[s.no]&&done[s.no].ok));
  // proyeksi: kecepatan nyata (sesi selesai per hari sejak mulai)
  const days=Math.max(1,(new Date()-new Date(P.start))/864e5);let proj=null;if(nd>=3){const rate=nd/days;proj=new Date(Date.now()+(P.T-nd)/rate*864e5)}
  return{due,nd,next,proj,done}}

function viewRencana(){
  const st=rbS();let dur=st?st.dur:6,spw=st?st.spw:RB_OPT[6].spw,start=st?st.start:rbISO(new Date()),from=st?st.from||1:S.start||1;
  app.innerHTML=`<p class="eyebrow">Jadwal per sesi · diukur dari soal yang beres</p><h1>Rencana belajar</h1>
  <p class="lead muted" style="max-width:68ch">Pilih lama belajar, titik mulai, dan banyak sesi per minggu. Setiap sesi belajar memakai tiga tahap: paham konsep, lihat contoh, kerjakan sendiri, lalu ditutup tes singkat. Rencana yang lebih panjang punya sesi pendalaman. Sesi selesai kalau target soalnya beres, bukan karena waktunya habis.</p>
  <div class="card section"><p class="eyebrow">Pilih durasi</p><div class="row" style="gap:6px;flex-wrap:wrap" id="rbd">${Object.keys(RB_OPT).map(k=>`<button class="chip" data-d="${k}" aria-pressed="${+k===dur}">${RB_OPT[k].n}</button>`).join('')}</div>
   <div class="row" style="gap:14px;margin-top:12px;flex-wrap:wrap"><label class="v3grp"><span class="eyebrow">Mulai</span><input type="date" id="rbs" value="${start}"></label>
   <label class="v3grp"><span class="eyebrow">Mulai dari</span><select id="rbfr">${TAHAP.map(b=>`<option value="${b.b}" ${b.b===from?'selected':''}>${b.n}: ${esc(b.t)}</option>`).join('')}</select></label><label class="v3grp"><span class="eyebrow">Sesi per minggu</span><select id="rbw">${[2,3,4,5,6,7].map(n=>`<option value="${n}">${n} sesi</option>`).join('')}</select></label></div>
   <p class="note" style="margin:8px 0 0">Belum yakin mulai dari mana? <a href="#tes">Kerjakan tes penempatan</a>.</p><div id="rbsum" style="margin-top:12px"></div>
   <div class="row" style="gap:6px;margin-top:12px"><button class="btn primary" id="rbgo"></button><button class="btn" id="rbpr">Cetak jadwal</button><button class="btn" id="rbics">Unduh ke kalender (.ics)</button></div></div>
  <div id="rbprog"></div>
  <h2 class="section">Perbandingan 5 pilihan</h2><div style="overflow-x:auto" id="rbcmp"></div>
  <h2 class="section">Roadmap</h2><div id="rbmap"></div>
  <h2 class="section">Jadwal per sesi</h2><div class="row" style="gap:6px;flex-wrap:wrap" id="rbf"></div><div id="rblist" style="margin-top:10px"></div>`;
  let P,filt='all';
  const draw=()=>{
    $('#rbw').value=spw;P=rbPlan(dur,spw,rbParse(start),from);const o=RB_OPT[dur],active=st&&st.dur===dur&&st.spw===spw&&st.start===start&&(st.from||1)===from;
    const tq=P.T*o.q;
    $('#rbsum').innerHTML=`<p style="margin:0"><b>${o.n}</b>: ${P.T} sesi × ${o.q} soal = <b>${idn(tq)} soal beres</b>, ${spw} sesi per minggu, selesai <b>${rbFmt(P.end)}</b>. ${esc(o.lt)}${P.late?` <b class="noc">Dengan ${spw} sesi per minggu, semua materi tidak muat dalam ${o.n}</b>, jadi tanggal selesainya mundur.`:''}</p>
     <p class="muted" style="margin:4px 0 0;font-size:.9rem">${P.L} sesi belajar materi · ${P.B?P.B+' tes tahap':'tes tahap digabung di sesi terakhir tiap tahap'} · ${P.R?P.R+' ulangan berjarak':'ulangan lewat menu "Waktunya mengulang"'} · ${P.F} try out / tes akhir</p>`;
    $('#rbgo').textContent=active?'Rencana ini sedang kamu jalankan':st?'Ganti ke rencana ini':'Jalankan rencana ini';$('#rbgo').disabled=active;
    // perbandingan
    $('#rbcmp').innerHTML=`<table class="tbl"><tr><th>Pilihan</th><th>Sesi/minggu</th><th>Soal/sesi</th><th>Total sesi</th><th>Total soal</th><th>Belajar</th><th>Tes tahap</th><th>Ulangan</th><th>Try out</th><th>Selesai</th></tr>${Object.keys(RB_OPT).map(k=>{const p=rbPlan(+k,null,rbParse(start),from),q=RB_OPT[k];return`<tr${+k===dur?' style="background:var(--accent-soft)"':''}><td><b>${q.n}</b></td><td>${q.spw}</td><td>${q.q}</td><td>${p.T}</td><td>${idn(p.T*q.q)}</td><td>${p.L}</td><td>${p.B||'digabung'}</td><td>${p.R}</td><td>${p.F}</td><td>${p.end.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})}</td></tr>`}).join('')}</table>`;
    // roadmap: pita per blok + fase
    const segs=[];P.seq.forEach(s=>{const key=s.type==='akhir'?'F':s.type==='ulang'?'R'+s.blok:'B'+s.blok;const l=segs[segs.length-1];if(l&&l.key===key)l.n++;else segs.push({key,n:1,s})});
    const mon=[];const d0=P.seq[0].date;P.seq.forEach((s,i)=>{const mi=(s.date.getFullYear()-d0.getFullYear())*12+s.date.getMonth()-d0.getMonth();if(!mon[mi])mon[mi]={i,n:s.date.toLocaleDateString('id-ID',{month:'short',year:'2-digit'})}});
    const blokSpan=b=>{const xs=P.seq.filter(s=>s.blok===b&&s.type!=='ulang');return xs.length?[xs[0],xs[xs.length-1]]:null};
    $('#rbmap').innerHTML=`<div class="card"><div style="display:flex;height:34px;border-radius:6px;overflow:hidden" aria-label="Pita jadwal">${segs.map(g=>{const b=g.s.blok,col=g.key==='F'?'#6b6480':RB_BCOL[(b||1)-1];return`<div title="${g.key==='F'?'Try out':g.key[0]==='R'?'Ulangan Tahap '+b:'Tahap '+b} · ${g.n} sesi" style="flex:${g.n};background:${col};${g.key[0]==='R'?'background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.55) 0 3px,transparent 3px 7px);':''}display:flex;align-items:center;justify-content:center;color:#fff;font:600 .72rem var(--f-mono);min-width:0;overflow:hidden">${g.key==='F'?'TO':g.key[0]==='B'&&g.n>=Math.max(2,P.T/40)?b:''}</div>`}).join('')}</div>
     <div style="position:relative;height:18px;font:.72rem var(--f-mono);color:var(--muted)">${mon.filter(Boolean).filter((m,i,a)=>a.length<=13||i%2===0).map(m=>`<span style="position:absolute;left:${m.i/P.T*100}%">${m.n}</span>`).join('')}</div>
     <div class="grid g3" style="margin-top:10px;gap:8px">${TAHAP.map(b=>{const sp=blokSpan(b.b);return sp?`<div style="font-size:.85rem"><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:${RB_BCOL[b.b-1]}"></span> <b>Tahap ${b.b}</b> ${esc(b.t)}<br><span class="muted">sesi ${sp[0].no}–${sp[1].no} · ${sp[0].date.toLocaleDateString('id-ID',{day:'numeric',month:'short'})} s.d. ${sp[1].date.toLocaleDateString('id-ID',{day:'numeric',month:'short'})}</span></div>`:''}).join('')}
      <div style="font-size:.85rem"><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#999;background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.6) 0 2px,transparent 2px 5px)"></span> Garis miring = ulangan berjarak<br><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#555"></span> TO = try out dan tes akhir</div></div>
     <ol class="steps" style="margin-top:12px;font-size:.92rem"><li><b>Fase 1, belajar (sesi 1–${P.seq.filter(s=>s.type!=='akhir').length}):</b> materi berurutan dari ${TH(from).n} sampai Tahap 7. Tiap sesi ditutup tes 5 sampai 12 soal${P.B?', tiap tahap ditutup tes 15 soal':''}.</li>${P.R?`<li><b>Ulangan berjarak (${P.R} sesi, diselipkan):</b> tiap tahap dipanggil lagi dengan jarak yang makin panjang setelah selesai dipelajari, supaya tidak lupa.</li>`:''}<li><b>Fase akhir (${P.F} sesi):</b> try out CBT, paket penalaran, soal cerita, dan tes akhir 30 soal.</li></ol></div>`;
    progress();list();
  };
  const progress=()=>{const box=$('#rbprog');if(!st){box.innerHTML='';return}const Pa=rbPlan(st.dur,st.spw,rbParse(st.start),st.from||1),x=rbStatus(Pa);
    const diff=x.nd-x.due;const avg=Object.values(x.done).filter(d=>d.p!=null);const mean=avg.length?Math.round(avg.reduce((a,d)=>a+d.p,0)/avg.length):null;
    box.innerHTML=`<div class="card section" style="border-left:4px solid var(--accent)"><p class="eyebrow">Rencana aktif · ${RB_OPT[st.dur].n}, mulai ${rbFmt(rbParse(st.start))}</p>
     <div class="stats" style="margin:6px 0"><div><span class="eyebrow">Sesi selesai</span><b>${x.nd}/${Pa.T}</b></div><div><span class="eyebrow">Seharusnya hari ini</span><b>${x.due}</b></div><div><span class="eyebrow">Status</span><b class="${diff>=0?'okc':'noc'}">${diff>=0?(diff?'+'+diff+' lebih cepat':'Sesuai jadwal'):(-diff)+' tertinggal'}</b></div><div><span class="eyebrow">Rata-rata tes</span><b>${mean==null?'–':mean+'%'}</b></div></div>
     <div style="height:8px;background:var(--sunk);border-radius:4px;overflow:hidden;position:relative"><div style="width:${x.nd/Pa.T*100}%;height:100%;background:var(--ok)"></div><div style="position:absolute;top:0;bottom:0;left:${x.due/Pa.T*100}%;width:2px;background:var(--ink)" title="posisi jadwal hari ini"></div></div>
     <p style="margin:8px 0 0;font-size:.92rem">${x.proj?`Dengan kecepatanmu sekarang, semua sesi selesai sekitar <b>${rbFmt(x.proj)}</b> (target ${rbFmt(Pa.end)}).`:'Proyeksi tanggal selesai muncul setelah 3 sesi selesai.'}</p>
     ${x.next?`<a class="btn primary" style="margin-top:10px" href="#rencana-${x.next.no}">Lanjut ke sesi ${x.next.no}: ${esc(rbTitle(x.next))}</a>`:'<p><b class="okc">Semua sesi selesai. Selamat!</b></p>'}
     <button class="btn sm" id="rbstop" style="margin-top:10px">Hentikan rencana</button></div>`;
    $('#rbstop').onclick=e=>{if(e.target.dataset.c!=='1'){e.target.dataset.c='1';e.target.textContent='Yakin? Progres rencana dihapus';return}S.plan=null;save();viewRencana()}};
  const list=()=>{const done=(st&&st.dur===dur&&st.spw===spw&&st.start===start&&(st.from||1)===from&&st.done)||{};
    $('#rbf').innerHTML=[['all','Semua'],...Object.entries(RB_TL)].map(([k,l])=>`<button class="chip" data-f="${k}" aria-pressed="${k===filt}">${l} (${k==='all'?P.T:P.seq.filter(s=>s.type===k).length})</button>`).join('');
    $$('#rbf [data-f]').forEach(b=>b.onclick=()=>{filt=b.dataset.f;list()});
    const rows=P.seq.filter(s=>filt==='all'||s.type===filt);let lastW=null;
    $('#rblist').innerHTML=rows.map(s=>{const wk=Math.floor((s.date-P.seq[0].date)/(7*864e5))+1;const head=wk!==lastW?`<p class="eyebrow" style="margin:14px 0 4px">Minggu ${wk}</p>`:'';lastW=wk;const d=done[s.no];
      return head+`<a class="card" href="#rencana-${s.no}" style="display:flex;gap:10px;align-items:center;padding:10px 12px;margin:4px 0;text-decoration:none;color:inherit;border-left:4px solid ${s.type==='akhir'?'#6b6480':RB_BCOL[(s.blok||1)-1]}">
       <span class="mono" style="min-width:2.6em;color:var(--muted)">#${s.no}</span><span style="flex:1;min-width:0"><b>${esc(rbTitle(s))}</b><br><span class="muted" style="font-size:.82rem">${rbFmt(s.date)} · ${RB_TL[s.type]} · target ${s.q} soal${s.secs?' · '+esc(s.secs.join(', ')):''}</span></span>${d?`<span class="tag ${d.ok?'c34':''}">${d.ok?'✓ ':''}${d.p}%</span>`:''}</a>`}).join('');
  };
  $$('#rbd [data-d]').forEach(b=>b.onclick=()=>{dur=+b.dataset.d;spw=RB_OPT[dur].spw;$$('#rbd [data-d]').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  $('#rbs').onchange=e=>{start=e.target.value||rbISO(new Date());draw()};
  $('#rbfr').onchange=e=>{from=+e.target.value;draw()};$('#rbw').onchange=e=>{spw=+e.target.value;draw()};
  $('#rbgo').onclick=()=>{S.plan={dur,spw,start,from,done:{}};S.goal=[5,10,15,20,30,40,60].find(x=>x>=RB_OPT[dur].q);save();viewRencana()};
  $('#rbpr').onclick=()=>{const w=window.open('','_blank');if(!w){window.print();return}
    w.document.write(`<!doctype html><meta charset="utf-8"><title>Jadwal belajar matematika ${RB_OPT[dur].n}</title><style>body{font:13px system-ui,sans-serif;margin:24px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:4px 6px;text-align:left;vertical-align:top}th{background:#eee}</style><h2>Jadwal belajar matematika · ${RB_OPT[dur].n}</h2><p>${P.T} sesi × ${RB_OPT[dur].q} soal, ${spw} sesi/minggu, ${rbFmt(P.seq[0].date)} s.d. ${rbFmt(P.end)}</p><table><tr><th>#</th><th>Tanggal</th><th>Sesi</th><th>Kegiatan</th><th>Tes</th><th>✓</th></tr>${P.seq.map(s=>`<tr><td>${s.no}</td><td>${rbFmt(s.date)}</td><td>${esc(rbTitle(s))}</td><td>${rbTasks(s).filter(t=>t[0]!=='Tes sesi').map(t=>esc(t[0])).join('; ')}</td><td>${rbQ(s).n} soal</td><td></td></tr>`).join('')}</table>`);w.document.close();setTimeout(()=>{try{w.print()}catch(e){}},300)};
  $('#rbics').onclick=()=>{const pad=n=>String(n).padStart(2,'0');const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Matematika Lab//Rencana Belajar//ID'];
    P.seq.forEach(s=>{const d=s.date,ds=`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`;const e=new Date(d);e.setDate(e.getDate()+1);
      L.push('BEGIN:VEVENT',`UID:matematikalab-${dur}-${s.no}-${ds}`,`DTSTAMP:${ds}T000000`,`DTSTART;VALUE=DATE:${ds}`,`DTEND;VALUE=DATE:${e.getFullYear()}${pad(e.getMonth()+1)}${pad(e.getDate())}`,`SUMMARY:Matematika sesi ${s.no}: ${rbTitle(s).replace(/[,;]/g,' ')}`,`DESCRIPTION:Target ${s.q} soal. ${rbTasks(s).map(t=>t[0]).join(' / ').replace(/[,;]/g,' ')}`,'END:VEVENT')});
    L.push('END:VCALENDAR');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\r\n')],{type:'text/calendar'}));a.download=`jadwal-matematika-${dur}-bulan.ics`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
  draw();
}

function viewRencanaSesi(no){
  const st=rbS();const cfg=st||{dur:6,spw:RB_OPT[6].spw,start:rbISO(new Date()),from:S.start||1};
  const P=rbPlan(cfg.dur,cfg.spw,rbParse(cfg.start),cfg.from||1),s=P.seq[no-1];if(!s){location.hash='rencana';return}
  const tasks=rbTasks(s),q=rbQ(s),key='rbt'+no,checks=(S.drafts[key]||'').split(',').filter(Boolean);const done=st&&st.done&&st.done[no];
  const prev=P.seq[no-2],next=P.seq[no];
  app.innerHTML=`<p class="bc"><a href="#rencana">Rencana belajar</a> · ${RB_OPT[cfg.dur].n}${st?'':' (contoh, rencana belum dijalankan)'}</p>
  <p class="eyebrow" style="margin-top:10px">Sesi ${s.no} dari ${P.T} · ${rbFmt(s.date)} · ${RB_TL[s.type]} · target ${s.q} soal, hari ini baru ${today()}</p><h1 style="font-size:1.6rem">${esc(rbTitle(s))}</h1>
  ${done?`<p><span class="tag ${done.ok?'c34':''}">${done.ok?'Lulus':'Belum lulus'} · nilai tes ${done.p}%</span></p>`:''}
  <div class="card section"><p class="eyebrow">Langkah sesi</p><ol class="steps" style="margin:0">${tasks.map((t,i)=>`<li style="margin:8px 0"><label style="display:flex;gap:8px;align-items:flex-start"><input type="checkbox" data-t="${i}" ${checks.includes(String(i))?'checked':''} style="margin-top:4px"><span><b>${esc(t[0])}</b><br>${esc(t[1])}${t[2]?` <a href="${t[2]}">Buka</a>`:''}</span></label></li>`).join('')}</ol></div>
  <div class="card section"><div class="row" style="justify-content:space-between"><div><p class="eyebrow" style="margin:0">Tes sesi</p><h3 style="margin:2px 0 0">${q.n} soal · lulus ≥ 70%</h3></div><button class="btn primary" id="rbtest">${done?'Ulangi tes':'Mulai tes'}</button></div><div id="rbq"></div></div>
  <div class="row" style="justify-content:space-between;margin-top:14px">${prev?`<a class="btn" href="#rencana-${prev.no}">← Sesi ${prev.no}</a>`:'<span></span>'}${next?`<a class="btn" href="#rencana-${next.no}">Sesi ${next.no} →</a>`:''}</div>`;
  $$('[data-t]').forEach(c=>c.onchange=()=>{S.drafts[key]=$$('[data-t]').filter(x=>x.checked).map(x=>x.dataset.t).join(',');save()});
  $('#rbtest').onclick=()=>{
    const qs=draw(q.ts,q.n),box=$('#rbq');let ans=0,ok=0;box.innerHTML='';$('#rbtest').hidden=true;
    if(!qs.length){box.innerHTML='<p class="muted">Belum ada soal untuk sesi ini; kerjakan latihan di menu Latihan.</p>';return}
    const bar=document.createElement('p');bar.className='mono';bar.style.margin='10px 0';box.appendChild(bar);const up=()=>bar.textContent=`Terjawab ${ans}/${qs.length} · benar ${ok}`;up();
    qs.forEach((x,i)=>box.appendChild(qWidget(x,{num:`Soal ${i+1}`,onAnswer:r=>{ans++;if(r)ok++;up();if(ans===qs.length)finish()}})));
    function finish(){const p=Math.round(100*ok/qs.length),pass=p>=70;
      if(st){st.done=st.done||{};const old=st.done[no];if(!old||p>=old.p||!old.ok)st.done[no]={p,ok:pass||!!(old&&old.ok),d:rbISO(new Date())};save()}
      const r=document.createElement('div');r.className='card';r.style.marginTop='12px';
      r.innerHTML=`<h3 style="margin:0">Nilai ${p}% · ${pass?'<span class="okc">lulus</span>':'<span class="noc">belum lulus</span>'}</h3><p>${pass?'Sesi ini selesai.':'Ulangi bagian materi yang salah, lalu kerjakan tes lagi.'}${st?'':' Jalankan rencana di halaman Rencana Belajar agar nilai tersimpan.'}</p><div class="row" style="gap:6px"><button class="btn" id="rbre">Ulangi tes</button>${next&&pass?`<a class="btn primary" href="#rencana-${next.no}">Lanjut ke sesi ${next.no}</a>`:''}<a class="btn" href="#rencana">Kembali ke jadwal</a></div>`;
      box.appendChild(r);$('#rbre').onclick=()=>{$('#rbtest').hidden=false;$('#rbtest').click()};r.scrollIntoView({block:'nearest'})}
  };
}
