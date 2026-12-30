/* ====== PENGUASAAN: tingkat keterampilan, latihan, kuis, tes tahap, tantangan, poin, lencana ====== */
const LV=['Belum mulai','Perlu latihan','Mulai paham','Mahir','Menguasai'];
if(!S.sk){S.sk={};/* bab yang sudah lulus di versi lama dihitung "Mulai paham" */Object.keys(S.up).forEach(t=>MOD[t]&&skOf(t).forEach(s=>S.sk[s.id]=2));if(Object.keys(S.sk).length)S.skInfo=1;save()}
S.poin=S.poin||0;S.wk=S.wk||{};S.bdg=S.bdg||{};S.log=S.log||[];
const lvl=id=>S.sk[id]||0;
const CSK=SK.filter(s=>MOD[s.t].th<8);
const pctOf=L=>L.length?Math.round(100*L.filter(s=>lvl(s.id)>=3).length/L.length):0;
const skTh=b=>SK.filter(s=>MOD[s.t].th===b);
const monday=(d=new Date())=>{d=new Date(d);d.setDate(d.getDate()-((d.getDay()+6)%7));return dISO(d)};
const wkNow=()=>S.wk[monday()]||(S.wk[monday()]={up:0,uji:0});
function wkStreak(){let n=0;const d=new Date();if(!((S.wk[monday(d)]||{}).up))d.setDate(d.getDate()-7);while((S.wk[monday(d)]||{}).up){n++;d.setDate(d.getDate()-7)}return n}
/* poin = usaha, bukan nilai */
const levelOf=p=>{let n=1,b=0;while(p>=b+200*n){b+=200*n;n++}return{n,sisa:b+200*n-p,pct:Math.round(100*(p-b)/(200*n))}};
function toast(h){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}const d=document.createElement('div');d.innerHTML=h;t.appendChild(d);setTimeout(()=>d.remove(),4200)}
function addPoin(n){const a=levelOf(S.poin).n;S.poin+=n;const b=levelOf(S.poin).n;if(b>a)toast(`<b>Level ${b}</b><br>Usahamu terkumpul ${idn(S.poin)} poin.`)}
const _recOld=record;
record=function(q,ok){_recOld(q,ok);addPoin(ok?10:3);save();cekLencana()};
const selesaiHari=()=>Object.values(S.day).filter(n=>n>=S.goal).length;
const BDG=[
 ['mulai','Pijakan pertama','Satu keterampilan mencapai Mahir',()=>SK.some(s=>lvl(s.id)>=3)],
 ['m10','Sepuluh pijakan','10 keterampilan Mahir',()=>SK.filter(s=>lvl(s.id)>=3).length>=10],
 ['m50','Setengah tangga','50 keterampilan Mahir',()=>SK.filter(s=>lvl(s.id)>=3).length>=50],
 ['m100','Seratus pijakan','100 keterampilan Mahir',()=>SK.filter(s=>lvl(s.id)>=3).length>=100],
 ['k5','Tahan uji','5 keterampilan Menguasai',()=>SK.filter(s=>lvl(s.id)>=4).length>=5],
 ['k25','Mengakar','25 keterampilan Menguasai',()=>SK.filter(s=>lvl(s.id)>=4).length>=25],
 ['bangkit','Bangkit lagi','Naik dari Perlu latihan sampai Mahir',()=>!!S.bangkit],
 ['bersih','Bersih','Tes 9 soal atau lebih tanpa salah',()=>!!S.bersih],
 ['s100','Seratus soal','Menjawab 100 soal',()=>Object.values(S.tq).reduce((a,x)=>a+x.n,0)>=100],
 ['s1000','Seribu soal','Menjawab 1.000 soal',()=>Object.values(S.tq).reduce((a,x)=>a+x.n,0)>=1000],
 ['h7','Tujuh hari','7 hari mencapai target harian',()=>selesaiHari()>=7],
 ['w4','Empat minggu','4 minggu berturut-turut ada keterampilan yang naik ke Mahir',()=>wkStreak()>=4],
 ['b1','Naik tangga','Lulus tes naik tangga satu bab',()=>Object.keys(S.up).length>=1],
 ...TAHAP.map(b=>['t'+b.b,`Penakluk ${b.n}`,`Semua keterampilan ${b.t} Mahir`,()=>pctOf(skTh(b.b))===100]),
 ['puncak','Puncak','Menyelesaikan Tantangan puncak',()=>!!S.puncak]];
function cekLencana(){BDG.forEach(([k,n,,f])=>{if(!S.bdg[k]&&f()){S.bdg[k]=dISO();toast(`<b>Lencana baru: ${n}</b>`);save()}})}
function setLv(id,v){const a=lvl(id);v=Math.max(1,Math.min(4,v));S.sk[id]=v;if(v===1)(S.jatuh=S.jatuh||{})[id]=1;
  if(v>a&&v>1){addPoin(20*(v-a));if(v>=3&&a<3){wkNow().up++;if(S.jatuh&&S.jatuh[id]){S.bangkit=1;delete S.jatuh[id]}}}save();cekLencana();return[a,v]}
/* tes campuran: semua benar naik satu tingkat, semua salah turun satu tingkat, campur tetap */
function nilaiUji(res){const m={};res.forEach(([q,ok])=>{const k=SKQ[q.t+'.'+q.g];(m[k]=m[k]||[]).push(ok)});
  return Object.entries(m).map(([k,r])=>{const a=lvl(k),b=r.every(Boolean)?Math.max(2,a+1):r.some(Boolean)?(a||2):Math.max(1,a-1);const [x,y]=setLv(k,b);return{k,a:x,b:y,c:r.filter(Boolean).length,n:r.length}})}
const lvDot=(v,t)=>`<i class="lvd l${v}" title="${esc(t||LV[v])}"></i>`;
/* dari Belum mulai ke Perlu latihan bukan kenaikan */
const naikK=r=>r.b>r.a&&r.b>1;
const naikHTML=L=>`<div class="blist naikl">${L.slice().sort((x,y)=>(y.b-y.a)-(x.b-x.a)).map(r=>`<a class="babr" href="#latih-${r.k}">${lvDot(r.b)}<span class="bt"><b>${esc(SKM[r.k].n)}</b><small>${esc(MOD[SKM[r.k].t].t)} · benar ${r.c} dari ${r.n}</small></span><span class="bs ${naikK(r)?'okc':r.b<r.a?'noc':''}">${naikK(r)?'▲ '+LV[r.b]:r.b<r.a?'▼ '+LV[r.b]:r.b>r.a?LV[r.b]:'tetap '+LV[r.b]}</span></a>`).join('')}</div>`;
/* ambil soal untuk satu keterampilan; pola diputar */
function drawSk(id,n,seed){const s=SKM[id],out=[],seen=new Set;let bag=[];const rnd=seed?RG(mkRng(seed)):null;for(let k=0;out.length<n&&k<n*8;k++){if(!bag.length)bag=rnd?rnd.sh(s.g):shuffle(s.g);const g=bag.pop(),q=seed?mkQ(s.t,g,seed.replace(/\W/g,'')+k):newQ(s.t,g);if(seen.has(q.q))continue;seen.add(q.q);out.push(q)}return out}

/* ---- jawaban ketik ---- */
const plain=o=>String(o).replace(/\$/g,'').replace(/\{,\}/g,',').replace(/\\%/g,'%').replace(/\^\\circ/g,'°').replace(/\\,/g,' ').trim();
function bacaAngka(t){t=String(t).trim().replace(/−/g,'-').replace(/\s+/g,' ').replace(/^rp\.? ?/i,'').replace(/^(-?) ?rp\.? ?/i,'$1');let m;
  const num=x=>{x=x.replace(/ /g,'');if(!/^-?[\d.,]+$/.test(x)||!/\d/.test(x))return NaN;if(x.includes(','))return(x.match(/,/g).length>1)?NaN:+x.replace(/\./g,'').replace(',','.');if(/^-?[1-9]\d{0,2}(\.\d{3})+$/.test(x))return+x.replace(/\./g,'');return+x};
  if(m=t.match(/^(-?)(\d+) (\d+) ?\/ ?(\d+)$/))return(m[1]?-1:1)*(+m[2]+m[3]/m[4]);
  if(m=t.match(/^(-?[\d.,]+) ?\/ ?(-?[\d.,]+)$/))return num(m[1])/num(m[2]);return num(t)}
const NOISI=/^(Di antara|Bilangan yang habis dibagi|Yang merupakan|Taksiran)/;
/* bisa diketik kalau jawabannya satu angka; hasil: {v, satuan, dp, pec} */
function isian(q){const I=_isian(q);if(I){I.x=q.o.slice(1).map(o=>_isian({q:'',o:[o]})).filter(Boolean).map(z=>z.v);I.lg=I.dp>=2||/approx|≈|bulat/.test(q.e+q.q)}return I}
function _isian(q){if(NOISI.test(q.q))return null;const p=plain(q.o[0]);let m=p.match(/^(-?)\\d?frac\{?(\d+)\}?\{?(\d+)\}?$/);if(m)return{v:(m[1]?-1:1)*m[2]/m[3],u:'',pec:/^Bentuk pecahan/.test(q.q)};
  m=p.match(/^(-?)(Rp)?([\d.]+(?:,\d+)?)( ?(?:[%°]|[A-Za-z°][A-Za-z°\/ ]*[²³]?))?$/);if(!m)return null;const v=bacaAngka(m[1]+m[3]);if(!Number.isFinite(v))return null;return{v,u:(m[4]||'').trim(),rp:!!m[2],dp:(m[3].split(',')[1]||'').length}}
const cekIsian=(I,t)=>{t=String(t).trim();if(I.u&&t.toLowerCase().endsWith(I.u.toLowerCase()))t=t.slice(0,-I.u.length);const x=bacaAngka(t);if(!Number.isFinite(x))return null;if(I.pec&&!t.includes('/'))return false;const e=1e-6*Math.max(1,Math.abs(I.v));if(Math.abs(x-I.v)<=e)return true;if(I.pec!==undefined&&!t.includes('/')&&Math.abs(x-I.v)<.006&&!I.x.some(v=>Math.abs(x-v)<=e))return'pec';if(!I.lg||!I.dp||I.x.some(v=>Math.abs(x-v)<=e))return false;/* kunci hasil pembulatan: jawaban yang lebih teliti diterima */return Math.abs(x-I.v)<=.5001*10**-I.dp};

/* ---- petunjuk bertahap ---- */
function petunjuk(q){const s=SKM[SKQ[q.t+'.'+q.g]],e=String(q.e);const P=[esc(s.h)];
  if(/</.test(e))return P.concat(e);const keep=[];const t=e.replace(/\$[^$]*\$|\([^()]*\)/g,m=>{keep.push(m);return'\u0001'+(keep.length-1)+'\u0002'});
  const back=x=>{let y=x,k=0;while(/\u0001/.test(y)&&k++<4)y=y.replace(/\u0001(\d+)\u0002/g,(m,i)=>keep[i]);return y};
  return P.concat(t.split(/(?<=[.!?])\s+(?=[A-Z\u0001"])/).map(back).filter(x=>x.trim()))}

/* ---- coretan ---- */
function coretan(host){const w=document.createElement('div');w.className='corbox';w.innerHTML=`<button class="btn sm" data-ct aria-expanded="false">✎ Coretan</button><div hidden><canvas height="260" aria-label="Kertas coretan"></canvas><div class="row" style="gap:6px"><button class="btn sm" data-cu>Urungkan</button><button class="btn sm" data-ch>Hapus</button></div></div>`;host.appendChild(w);
  const box=w.children[1],cv=$('canvas',w),st=[];let cur=null;const paint=()=>{const d=devicePixelRatio||1,W=cv.clientWidth,H=260;if(cv.width!==W*d){cv.width=W*d;cv.height=H*d}const x=cv.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);x.strokeStyle='#FFD23F';x.lineWidth=2.2;x.lineCap=x.lineJoin='round';st.forEach(l=>{x.beginPath();l.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));if(l.length===1)x.lineTo(l[0][0]+.1,l[0][1]);x.stroke()})};
  const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.onpointerdown=e=>{e.preventDefault();cv.setPointerCapture(e.pointerId);st.push(cur=[pt(e)]);paint()};cv.onpointermove=e=>{if(cur){cur.push(pt(e));paint()}};cv.onpointerup=cv.onpointercancel=()=>cur=null;
  $('[data-ct]',w).onclick=e=>{box.hidden=!box.hidden;e.target.setAttribute('aria-expanded',!box.hidden);if(!box.hidden)paint()};$('[data-cu]',w).onclick=()=>{st.pop();paint()};$('[data-ch]',w).onclick=()=>{st.length=0;paint()}}

/* ---- kartu soal dengan tombol Periksa ----
   latih: boleh mencoba lagi dan membuka petunjuk; uji: satu kali periksa, tanpa petunjuk */
function periksa(q,{latih,ketik,num,hint=latih,onDone}){
  const el=document.createElement('div');el.className='qcard';const I=ketik?isian(q):null,ord=shuffle(q.o.map((_,i)=>i)),P=petunjuk(q);let pick=null,salah=0,hn=0,done=false;
  el.innerHTML=`<div class="row" style="justify-content:space-between"><span class="eyebrow">${esc(num)} · ${esc(MOD[q.t].t)}</span><span class="tag ${q.l===3?'c34':''}">${LVN[q.l]}</span></div><p class="qstem">${fmt(q.q)}</p>
  ${I?`<label class="isi"><span class="muted">Ketik jawabanmu${I.pec!==undefined?' sebagai pecahan, misalnya 3/4':I.dp>1?`, sampai ${I.dp} angka di belakang koma`:''}</span><span class="row" style="gap:8px;flex-wrap:nowrap">${I.rp?'<b>Rp</b>':''}<input type="text" class="isin" autocomplete="off" inputmode="text">${I.u?`<b>${esc(I.u)}</b>`:''}</span></label>`:`<div class="opts" role="group" aria-label="Pilihan jawaban">${ord.map((oi,k)=>`<button class="opt" data-o="${oi}" aria-pressed="false"><span class="k">${LET[k]}</span><span>${fmt(q.o[oi])}</span></button>`).join('')}</div>`}
  <p class="pesan" aria-live="polite"></p><div class="hints"></div><div class="row pbtn" style="gap:8px"><button class="btn primary" data-p disabled>Periksa</button>${hint?`<button class="btn" data-h>Petunjuk (0/${P.length})</button>`:''}</div>`;
  const bp=$('[data-p]',el),bh=$('[data-h]',el),ms=$('.pesan',el),inp=$('.isin',el);
  const fin=(ok,ans)=>{done=true;$$('.opt',el).forEach(x=>{x.disabled=true;if(+x.dataset.o===q.a)x.classList.add('correct')});if(inp)inp.disabled=true;
    const murni=ok&&!salah&&!hn;record(q,murni);$('.pbtn',el).innerHTML='';
    ms.innerHTML=ok?`<b class="okc">${murni?'Benar.':'Benar, dengan bantuan.'}</b>${murni?'':' Soal ini belum dihitung untuk tingkatmu. Coba yang berikutnya tanpa bantuan.'}`:`<b class="noc">Belum tepat.</b> Jawabannya ${fmt(q.o[0])}.`;
    if(hn<P.length||!latih){const d=document.createElement('div');d.className='expl';d.innerHTML=fmt(q.e);$('.hints',el).replaceChildren(d)}
    if(!murni&&(salah||!ok)){const b=document.createElement('div');b.className='errbox';b.innerHTML=`<p>Salahnya di mana?</p><div class="row" style="gap:6px">${Object.entries(ERR).map(([k,v])=>`<button class="chip" data-er="${k}" aria-pressed="false">${v[0]}</button>`).join('')}</div>`;el.appendChild(b);let lg=null;$$('[data-er]',b).forEach(c=>c.onclick=()=>{$$('[data-er]',b).forEach(x=>x.setAttribute('aria-pressed',x===c));if(lg)lg.k=c.dataset.er;else{S.err.push(lg={d:dISO(),t:q.t,q:q.id,k:c.dataset.er});if(S.err.length>400)S.err.shift()}save()})}
    onDone(murni,ans)};
  $$('.opt',el).forEach(b=>b.onclick=()=>{if(done||b.disabled)return;pick=+b.dataset.o;$$('.opt',el).forEach(x=>{x.classList.toggle('sel',x===b);x.setAttribute('aria-pressed',x===b)});bp.disabled=false});
  if(inp){inp.oninput=()=>bp.disabled=!inp.value.trim();inp.onkeydown=e=>{if(e.key==='Enter'&&!bp.disabled&&!done){e.preventDefault();bp.click()}}}
  bp.onclick=()=>{if(done)return;const ans=I?inp.value.trim():pick,ok=I?cekIsian(I,ans):pick===q.a;
    if(ok==='pec'){ms.textContent='Nilainya mendekati. Tulis jawabannya sebagai pecahan, misalnya 3/4.';return}if(ok===null){ms.textContent='Tulis satu angka saja, misalnya 12, -3, 2,5, atau 3/4.';return}
    if(ok){if(!I)$('.opt.sel',el).classList.add('correct');return fin(true,ans)}
    if(!latih){if(!I)$('.opt.sel',el).classList.add('wrong');return fin(false,ans)}
    salah++;if(!I){const b=$('.opt.sel',el);b.classList.remove('sel');b.classList.add('wrong');b.disabled=true;pick=null}else inp.select();bp.disabled=true;
    ms.innerHTML=`<b class="noc">Belum tepat.</b> ${salah>1?'Buka petunjuk kalau perlu.':'Periksa langkahmu, lalu coba lagi.'}`;if(!I&&$$('.opt:not([disabled])',el).length===1)fin(false,ans)};
  if(bh)bh.onclick=()=>{if(hn>=P.length)return;const d=document.createElement('div');d.className='hint';d.innerHTML=`<b>${hn+1}</b><span>${hn?fmt(P[hn]):fmt(P[0])}</span>`;$('.hints',el).appendChild(d);hn++;bh.textContent=`Petunjuk (${hn}/${P.length})`;if(hn>=P.length)bh.disabled=true};
  coretan(el);return el}

/* satu soal per layar */
function jalan(box,qs,{latih,judul,mulai=[],onStep,onEnd,hint}){
  const R=mulai.slice();const show=()=>{const i=R.length;if(i>=qs.length)return onEnd(R);
    box.innerHTML=`<div class="dots" aria-label="Soal ${i+1} dari ${qs.length}">${qs.map((_,k)=>`<i class="${k<i?(R[k][1]?'y':'n'):k===i?'c':''}"></i>`).join('')}</div>`;
    const w=periksa(qs[i],{latih,hint,ketik:i%2===1,num:`${judul} · soal ${i+1} dari ${qs.length}`,onDone:(ok,ans)=>{R.push([qs[i],ok,ans]);onStep&&onStep(R);const b=document.createElement('button');b.className='btn primary';b.style.marginTop='12px';b.textContent=R.length<qs.length?'Soal berikutnya →':'Lihat hasil';b.onclick=()=>{show();window.scrollTo(0,0)};box.appendChild(b);b.focus({preventScroll:true})}});box.appendChild(w)};show()}
const catat=(j,n,c)=>{S.log.push({d:dISO(),j,n,c});if(S.log.length>150)S.log.shift();save()};

/* =================== LATIHAN KETERAMPILAN =================== */
function viewLatih(id){const s=SKM[id];if(!s){location.hash='kuasa';return}const m=MOD[s.t],L=skOf(s.t),i=L.indexOf(s);
  app.innerHTML=`<p class="bc"><a href="#kuasa-${m.th}">Penguasaan</a> / <a href="#m-${m.id}">${esc(noT(m))}</a></p><h1 class="h1s">${esc(s.n)}</h1><p class="muted">${lvDot(lvl(id))} ${LV[lvl(id)]} · 4 soal. Semua benar tanpa bantuan berarti Mahir. Mau mengingat dulu? <a href="#m-${m.id}">Baca materinya</a> atau <a href="#m-${m.id}-contoh">putar contohnya</a>.</p><div id="lb" class="section"></div>`;
  const box=$('#lb');jalan(box,drawSk(id,4),{latih:true,judul:'Latihan',onEnd:R=>{const c=R.filter(r=>r[1]).length,a=lvl(id),v=c===4?Math.max(3,a):c===3?Math.max(2,a):a>=2?a:1;setLv(id,v);catat('Latihan: '+s.n,4,c);const nx=L[i+1]||null;
    box.innerHTML=`<div class="card"><p class="eyebrow">Hasil latihan</p><h2>${c} dari 4 tanpa bantuan</h2><p>${lvDot(v)} <b>${LV[v]}</b>${v>a&&v>1?` <span class="okc">▲ naik dari ${LV[a]}</span>`:''}</p><p class="muted">${c===4?(v===4?'Tingkatmu sudah tertinggi.':'Untuk mencapai Menguasai, jawab lagi keterampilan ini dengan benar di kuis, tes, atau tantangan.'):c===3?'Tinggal satu soal lagi. Ulangi sekali untuk mencapai Mahir.':'Baca lagi penjelasannya atau putar contohnya, lalu ulangi. Tidak ada batas percobaan.'}</p><div class="row"><button class="btn ${c<4?'primary':''}" id="lu">Ulangi dengan soal baru</button>${nx?`<a class="btn ${c===4?'primary':''}" href="#latih-${nx.id}">Berikutnya: ${esc(nx.n)}</a>`:`<a class="btn ${c===4?'primary':''}" href="#m-${m.id}-naik">Tes naik tangga ${esc(m.t)}</a>`}<a class="btn" href="#kuasa-${m.th}">Kembali ke penguasaan</a></div></div>`;$('#lu').onclick=()=>viewLatih(id)}})}

/* =================== KUIS, TES TAHAP, TANTANGAN =================== */
/* kuis: satu untuk tiap dua atau tiga bab */
const kuisOf=b=>{const M=modsOf(b),n=Math.ceil(M.length/3),o=[];let i=0;for(let k=0;k<n;k++){const z=Math.ceil((M.length-i)/(n-k));o.push(M.slice(i,i+z));i+=z}return o};
const JAM12=12*3600e3;
const tanBuka=()=>SK.filter(s=>lvl(s.id)>=2).length>=3&&SK.some(s=>lvl(s.id)>=3);
const tanTunggu=()=>Math.max(0,(S.tanT||0)+JAM12-Date.now());
function ujiDef(k){let m;if(k==='puncak')return{j:'Tantangan puncak',s:'30 soal dari 30 keterampilan di seluruh tangga.',q:()=>shuffle(CSK).slice(0,30).map(s=>drawSk(s.id,1)[0]),b:'#kuasa'};
  if(k==='tantangan')return{j:'Tantangan penguasaan',s:'6 soal dari 3 keterampilan, 2 soal per keterampilan. Dua benar naik satu tingkat, dua salah turun satu tingkat, satu benar tetap.',b:'#kuasa',q:()=>{const L=shuffle(SK.filter(s=>lvl(s.id)>=2)).sort((a,b)=>lvl(a.id)-lvl(b.id));const A=L.filter(s=>lvl(s.id)<4),pick=(A.length>=3?shuffle(A.slice(0,12)):A.concat(L.filter(s=>lvl(s.id)===4))).slice(0,3);return shuffle(pick.flatMap(s=>drawSk(s.id,2)))}};
  if(m=k.match(/^t([1-7])$/)){const b=+m[1],L=skTh(b);return{j:`Tes ${TH(b).n}: ${TH(b).t}`,s:`${Math.min(30,Math.max(L.length,12))} soal, mencakup ${L.length>30?'30 dari '+L.length:'semua'} keterampilan di tahap ini.`,b:'#kuasa-'+b,q:()=>{const A=shuffle(L).slice(0,30);const o=A.map(s=>drawSk(s.id,1)[0]);for(let i=0;o.length<12;i++)o.push(drawSk(A[i%A.length].id,1)[0]);return shuffle(o)}}}
  if(m=k.match(/^k([1-7])\.(\d+)$/)){const b=+m[1],K=kuisOf(b)[+m[2]-1];if(!K)return null;const L=K.flatMap(x=>skOf(x.id));return{j:`Kuis ${m[2]} · ${TH(b).n}`,s:`${L.length} soal dari ${K.map(x=>x.t).join(', ')}.`,b:'#kuasa-'+b,q:()=>shuffle(L.map(s=>drawSk(s.id,1)[0]))}}
  return null}
function viewUji(k){const D=ujiDef(k);if(!D){location.hash='kuasa';return}const tan=k==='tantangan';
  let U=S.uji&&S.uji.k===k?S.uji:null;if(U&&tan&&Date.now()-U.t>JAM12){delete S.uji;save();U=null}
  if(tan&&!U&&(!tanBuka()||tanTunggu())){app.innerHTML=`<p class="bc"><a href="#kuasa">Penguasaan</a></p><h1 class="h1s">Tantangan penguasaan</h1><div class="card section"><p>${!tanBuka()?'Tantangan terbuka setelah 3 keterampilan Mulai paham dan 1 di antaranya Mahir.':`Tantangan berikutnya terbuka ${Math.ceil(tanTunggu()/3600e3)} jam lagi. Jeda ini disengaja, supaya yang diuji adalah ingatanmu.`}</p><a class="btn primary" href="#kuasa">Latih keterampilan dulu</a></div>`;return}
  app.innerHTML=`<p class="bc"><a href="${D.b}">Penguasaan</a></p><h1 class="h1s">${esc(D.j)}</h1><p class="muted" style="max-width:66ch">${esc(D.s)}</p><div id="ub" class="section"><div class="card"><p>Tanpa petunjuk, satu kali periksa per soal. Siapkan kertas coretan. Jawabanmu tersimpan, jadi boleh dilanjutkan nanti.${S.uji&&S.uji.k!==k?` <b>Tes lain yang belum selesai akan ditutup kalau kamu mulai yang ini.</b>`:''}</p><div class="row">${U?`<button class="btn primary" id="uj">Lanjutkan dari soal ${U.r.length+1}</button><button class="btn" id="ur">Mulai ulang</button>`:'<button class="btn primary" id="uj">Mulai</button>'}</div></div></div>`;
  const run=()=>{const box=$('#ub');const qs=U.q.map(qById);jalan(box,qs,{judul:tan?'Tantangan':'Tes',mulai:U.r.map(([ok,a],i)=>[qs[i],ok,a]),onStep:R=>{U.r=R.map(r=>[r[1],r[2]]);S.uji=U;save()},onEnd:R=>{const c=R.filter(r=>r[1]).length,n=R.length,L=nilaiUji(R),p=Math.round(100*c/n);delete S.uji;wkNow().uji++;if(c===n&&n>=9)S.bersih=1;if(k==='puncak')S.puncak=1;(S.ujiR=S.ujiR||{})[k]={p:Math.max(p,(S.ujiR[k]||{}).p||0),d:dISO()};catat(D.j,n,c);cekLencana();
      const lem=L.filter(r=>r.b<3).sort((a,b)=>a.b-b.b).slice(0,3);
      box.innerHTML=`<div class="card"><p class="eyebrow">Hasil</p><h2>${c} dari ${n} benar · ${p}%</h2><p>${L.filter(naikK).length} keterampilan naik, ${L.filter(r=>r.b<r.a).length} turun, ${L.filter(r=>r.b>=r.a&&!naikK(r)).length} tetap atau baru mulai.</p>${lem.length?`<p class="muted">Yang sebaiknya dilatih dulu:</p><div class="row">${lem.map((r,i)=>`<a class="btn ${i?'':'primary'}" href="#latih-${r.k}">${esc(SKM[r.k].n)}</a>`).join('')}</div>`:'<p>Semua keterampilan di tes ini sudah Mahir atau Menguasai.</p>'}</div>${naikHTML(L)}<p style="margin-top:14px"><a class="btn" href="${D.b}">Kembali ke penguasaan</a></p>`}})};
  const baru=()=>{U={k,t:Date.now(),q:D.q().map(q=>q.id),r:[]};if(tan)S.tanT=Date.now();S.uji=U;save();run()};
  $('#uj').onclick=()=>U?run():baru();const ur=$('#ur');if(ur){if(tan)ur.hidden=true;ur.onclick=baru}}

/* =================== HALAMAN PENGUASAAN =================== */
/* saran: mulai dari bab aktif, dahulukan yang turun atau belum kuat dan prasyaratnya siap */
function saran(n=3){const nx=nextMod(),c=nx?nx.th:7,o=[];const add=L=>L.forEach(s=>{if(o.length<n&&!o.includes(s)&&lvl(s.id)<3)o.push(s)});
  add(SK.filter(s=>lvl(s.id)===1));add(SK.filter(s=>lvl(s.id)===2&&(S.read[s.t]||S.up[s.t])));if(nx){add(nx.pra.flatMap(skOf).filter(s=>S.read[s.t]));add(skOf(nx.id))}add(CSK.filter(s=>MOD[s.t].th>=c));add(CSK);return o}
const misi=()=>{const w=wkNow(),d0=monday(),hr=Object.entries(S.day).filter(([d,n])=>d>=d0&&n>=S.goal).length;return[['Naikkan 3 keterampilan ke Mahir',Math.min(3,w.up),3],['Capai target harian 4 hari',Math.min(4,hr),4],['Selesaikan 1 kuis, tes, atau tantangan',Math.min(1,w.uji),1]]};
function viewKuasa(a){const all=pctOf(CSK),lv=levelOf(S.poin),nx=nextMod(),b0=/^[1-8]$/.test(a)?+a:(nx?nx.th:7),cnt=LV.map((_,i)=>CSK.filter(s=>lvl(s.id)===i).length),sr=saran(),tt=tanTunggu(),bd=BDG.filter(b=>S.bdg[b[0]]).length;
  app.innerHTML=`<p class="eyebrow">${SK.length} keterampilan · 51 bab</p><h1>Penguasaan</h1><p class="lead muted" style="max-width:66ch">Setiap bab dipecah menjadi beberapa keterampilan. Tingkatnya naik lewat latihan dan tes, dan bisa turun kalau kamu lupa.</p>
  ${S.skInfo?`<div class="card section" style="border-left:4px solid var(--r4)"><p style="margin:0">Bab yang sudah kamu luluskan sebelumnya dimulai dari tingkat <b>Mulai paham</b>. Satu latihan atau tes cukup untuk menaikkannya. <button class="btn sm" id="ski">Mengerti</button></p></div>`:''}
  <div class="grid g2 section"><div class="card"><p class="eyebrow">Penguasaan seluruh tangga</p><div class="kpct">${all}%</div><div class="lvbar" aria-hidden="true">${[4,3,2,1,0].map(i=>cnt[i]?`<i class="l${i}" style="flex:${cnt[i]}"></i>`:'').join('')}</div><p class="lvleg">${[4,3,2,1,0].map(i=>`<span>${lvDot(i)} ${LV[i]} ${cnt[i]}</span>`).join('')}</p><p class="note">Persentasenya menghitung keterampilan yang Mahir atau Menguasai.</p></div>
  <div class="card"><p class="eyebrow">Usahamu</p><p style="margin:.2em 0"><b class="big">Level ${lv.n}</b> · ${idn(S.poin)} poin</p><div class="bar"><i style="width:${lv.pct}%"></i></div><p class="note">${idn(lv.sisa)} poin lagi ke level ${lv.n+1}. Poin mengukur usaha, bukan kemampuan.</p><p>Runtunan mingguan: <b>${wkStreak()} minggu</b> · Lencana: <a href="#lencana">${bd} dari ${BDG.length}</a></p>
    <p class="eyebrow" style="margin-top:14px">Misi minggu ini</p>${misi().map(([t,x,n])=>`<div class="misi"><span>${x>=n?'<b class="okc">✓</b> ':''}${t}</span><span class="mono">${x}/${n}</span></div>`).join('')}</div></div>
  <section class="section card"><h2>Disarankan untukmu</h2>${S.uji&&ujiDef(S.uji.k)?`<p><a class="btn primary" href="#uji-${S.uji.k}">Lanjutkan ${esc(ujiDef(S.uji.k).j)}</a></p>`:''}<div class="blist">${sr.map(s=>`<a class="babr" href="#latih-${s.id}">${lvDot(lvl(s.id))}<span class="bt"><b>${esc(s.n)}</b><small>${esc(noT(MOD[s.t]))} · ${LV[lvl(s.id)]}</small></span><span class="bs"><span class="tag c34">Latih</span></span></a>`).join('')||'<p>Semua keterampilan sudah Mahir. Jaga dengan tantangan.</p>'}</div>
    <div class="row" style="margin-top:12px"><a class="btn" href="#uji-tantangan">Tantangan penguasaan${!tanBuka()?' (belum terbuka)':tt?` (${Math.ceil(tt/3600e3)} jam lagi)`:''}</a><a class="btn" href="#uji-puncak">Tantangan puncak, 30 soal</a></div></section>
  <section class="section"><h2>Peta keterampilan</h2><div class="row" style="gap:6px;margin-top:10px">${STG.map(b=>`<button class="chip" data-kt="${b.b}" aria-pressed="false">${b.n} <small>${pctOf(skTh(b.b))}%</small></button>`).join('')}</div><div id="ktb"></div></section>
  ${S.log.length?`<section class="section card"><h2>Riwayat</h2><div class="tblwrap"><table class="tbl"><tr><th>Tanggal</th><th>Kegiatan</th><th>Benar</th></tr>${S.log.slice(-10).reverse().map(l=>`<tr><td class="mono">${l.d}</td><td>${esc(l.j)}</td><td class="mono">${l.c}/${l.n}</td></tr>`).join('')}</table></div></section>`:''}`;
  const show=b=>{$$('[data-kt]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.kt===b));const ks=b<8?kuisOf(b):[modsOf(8)],R=S.ujiR||{};
    $('#ktb').innerHTML=`<div class="card stpan" style="--c:${SCOL(b)}"><h3>${TH(b).n}: ${esc(TH(b).t)}</h3>${ks.map((K,i)=>K.map(m=>`<div class="kbab"><a class="kbt" href="#m-${m.id}">${esc(noT(m))}</a><div class="kskl">${skOf(m.id).map(s=>`<a class="ksk l${lvl(s.id)}" href="#latih-${s.id}">${lvDot(lvl(s.id))}<span>${esc(s.n)}</span><small>${LV[lvl(s.id)]}</small></a>`).join('')}</div></div>`).join('')+(b<8?`<a class="kuisr" href="#uji-k${b}.${i+1}"><b>Kuis ${i+1}</b><span>${esc(K.map(m=>m.t).join(', '))}</span><span class="mono">${R[`k${b}.${i+1}`]?R[`k${b}.${i+1}`].p+'%':'mulai'}</span></a>`:'')).join('')}${b<8?`<a class="kuisr tt" href="#uji-t${b}"><b>Tes ${TH(b).n}</b><span>Semua keterampilan tahap ini</span><span class="mono">${R['t'+b]?R['t'+b].p+'%':'mulai'}</span></a>`:''}</div>`};
  $$('[data-kt]').forEach(x=>x.onclick=()=>show(+x.dataset.kt));show(b0);const sk=$('#ski');if(sk)sk.onclick=()=>{delete S.skInfo;save();viewKuasa(a)};
  if(a)setTimeout(()=>{const e=$('#ktb');if(e)window.scrollTo(0,e.getBoundingClientRect().top+scrollY-130)},0)}
function viewLencana(){app.innerHTML=`<p class="bc"><a href="#kuasa">Penguasaan</a></p><h1 class="h1s">Lencana</h1><p class="muted">Lencana menandai usaha dan pencapaian. Tidak ada yang memengaruhi nilaimu.</p><div class="grid g3 section">${BDG.map(([k,n,d])=>`<div class="card bdg ${S.bdg[k]?'on':''}"><span class="bic" aria-hidden="true"><i></i><i></i><i></i></span><h3>${n}</h3><p class="muted">${d}</p><p class="note">${S.bdg[k]?'Diraih '+S.bdg[k]:'Belum diraih'}</p></div>`).join('')}</div>`}

/* kartu keterampilan di halaman bab dan di Peta */
const skCard=id=>`<div class="card" style="margin-bottom:14px"><h3>Latih per keterampilan</h3><p class="muted">Empat soal sekali jalan, dengan petunjuk bertahap. Tingkatmu dicatat di <a href="#kuasa-${MOD[id].th}">Penguasaan</a>.</p><div class="kskl">${skOf(id).map(s=>`<a class="ksk l${lvl(s.id)}" href="#latih-${s.id}">${lvDot(lvl(s.id))}<span>${esc(s.n)}</span><small>${LV[lvl(s.id)]}</small></a>`).join('')}</div></div>`;
const homeCard=()=>{const s=saran(1)[0];return`<section class="section card kh"><div><p class="eyebrow">Penguasaan</p><h2 style="margin:0">${pctOf(CSK)}% <small class="muted">dari ${CSK.length} keterampilan</small></h2></div><div class="kh2">${s?`<span class="muted">Disarankan sekarang</span><b>${esc(s.n)}</b>`:'<b>Semua keterampilan sudah Mahir</b>'}</div><div class="row">${s?`<a class="btn primary" href="#latih-${s.id}">Latih 4 soal</a>`:''}<a class="btn" href="#kuasa">Buka penguasaan</a></div></section>`};
