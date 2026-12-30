/* ====== PEMBUAT SOAL: alat bantu ====== */
function mkRng(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
  return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
const RG=rnd=>{const r={f:rnd,i:(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick:a=>a[Math.floor(rnd()*a.length)],
  nz:(a,b)=>{let x;do{x=r.i(a,b)}while(!x);return x},sh:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}};return r};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const rnd2=(x,d=6)=>Math.round((x+Number.EPSILON)*10**d)/10**d;
/* angka gaya Indonesia: titik ribuan, koma desimal */
const idn=(x,d=6)=>{x=rnd2(x,d);const neg=x<0;let [a,b]=String(Math.abs(x)).split('.');if(a.length>4||(+a>=1000))a=a.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(neg?'-':'')+a+(b?','+b:'')};
const T=(x,d=6)=>idn(x,d).replace(',','{,}');            // untuk di dalam $...$
const M=x=>`$${typeof x==='number'?T(x):x}$`;
const rp=x=>'Rp'+idn(Math.round(x));
/* pecahan */
const fr=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d)||1;return[n/g,d/g]};
const fT=(n,d=1)=>{[n,d]=fr(n,d);return d===1?String(n):`${n<0?'-':''}\\frac{${Math.abs(n)}}{${d}}`};
const fraw=(n,d)=>`\\frac{${n}}{${d}}`;
/* suku: koefisien di depan variabel */
const co=(a,v)=>a===1?v:a===-1?'-'+v:a+v;
const sg=(a,v='')=>a===0?'':(a>0?'+':'-')+(v?(Math.abs(a)===1?v:Math.abs(a)+v):Math.abs(a));
const poly=(cs,v='x')=>{let s='';const n=cs.length-1;cs.forEach((c,i)=>{if(!c)return;const p=n-i,vv=p===0?'':p===1?v:`${v}^{${p}}`;s+=s?sg(c,vv):(vv?co(c,vv):String(c))});return s||'0'};
const par=a=>a<0?`(${a})`:String(a);
const lin=(a,b,v='x')=>poly([a,b],v);
const sqT=n=>{let k=1;for(let i=2;i*i<=n;i++)while(n%(i*i)===0){n/=i*i;k*=i}return n===1?String(k):(k===1?'':k)+`\\sqrt{${n}}`};
const fac=n=>n<2?1:n*fac(n-1),Cnr=(n,r)=>fac(n)/fac(r)/fac(n-r),Pnr=(n,r)=>fac(n)/fac(n-r);
const pf=n=>{const o={};let p=2;while(n>1){while(n%p===0){o[p]=(o[p]||0)+1;n/=p}p++}return o};
const pfT=n=>Object.entries(pf(n)).map(([p,k])=>k>1?`${p}^{${k}}`:p).join('\\times');
/* opsi angka: jawaban benar + pengecoh; dilengkapi angka dekat bila kurang */
const near=(r,a,wr,f=M)=>{const s=[a],add=x=>{if(x!==undefined&&Number.isFinite(x)&&!s.some(y=>Math.abs(y-x)<1e-9))s.push(x)};wr.forEach(add);
  const st=Number.isInteger(a)?Math.max(1,Math.round(Math.abs(a)*.1)):Math.abs(a)*.25||1;let k=1;while(s.length<5&&k<20){add(rnd2(a+(k%2?1:-1)*Math.ceil(k/2)*st));k++}
  return s.slice(0,5).map(x=>f(x))};
const nearF=(a,wr)=>{const s=[],add=(n,d)=>{const t=M(fT(n,d));if(d&&!s.includes(t))s.push(t)};add(...a);wr.forEach(w=>add(...w));let k=1;while(s.length<5&&k<12){add(a[0]+(k%2?1:-1)*Math.ceil(k/2),a[1]);k++}return s.slice(0,5)};
const GEN={};let GCUR='';
const mod=id=>{GCUR=id;GEN[id]=GEN[id]||[]};
/* g(level, nama, fn): level 1 dasar, 2 menengah, 3 penalaran */
const g=(l,n,fn)=>GEN[GCUR].push({l,n,fn});
function genQ(id,gi,seed){const G=GEN[id][gi];
  for(let k=0;k<300;k++){const r=RG(mkRng((G.src||id)+'|'+G.n+'|'+seed+'|'+k));for(let z=0;z<4;z++)r.f();const x=G.fn(r);if(!x)continue;
    const o=[...new Set(x.o.map(String))];if(o.length<4||o[0]!==String(x.o[0]))continue;
    return{t:id,l:G.l,g:gi,q:x.q,o:o.slice(0,5),a:0,e:x.e}}
  throw new Error('gagal membuat soal '+id+' '+G.n)}
