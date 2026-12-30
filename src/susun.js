/* ====== SUSUNAN v2: 50 bab dalam 7 tahap + pengayaan ======
   Bab baru ditulis di b1.js sampai b7.js. Isi v1 (m*.js, g*.js) menjadi gudang yang dipakai ulang. */
const TAHAP=[
 {b:1,n:'Tahap 1',t:'Fondasi bilangan',j:'SD',d:'Bilangan cacah, operasi, FPB dan KPK, pecahan, desimal, perbandingan, dan pengukuran. Harus otomatis, tanpa mikir lama.'},
 {b:2,n:'Tahap 2',t:'Geometri dan data dasar',j:'SD–SMP',d:'Sudut, bangun datar, lingkaran, bangun ruang, dan statistika data tunggal. Pahami asal rumusnya.'},
 {b:3,n:'Tahap 3',t:'Aljabar',j:'SMP',d:'Dari bilangan negatif sampai fungsi kuadrat. Gerbang semua matematika di atasnya.'},
 {b:4,n:'Tahap 4',t:'Geometri dan peluang',j:'SMP',d:'Kesebangunan, Pythagoras, transformasi, dan peluang dasar.'},
 {b:5,n:'Tahap 5',t:'Inti SMA',j:'SMA',d:'Fungsi, eksponen, barisan, matriks, trigonometri, vektor, polinomial, geometri analitik, dimensi tiga, dan logika.'},
 {b:6,n:'Tahap 6',t:'Peluang dan statistika',j:'SMA',d:'Pencacahan, peluang majemuk, data kelompok, regresi, dan distribusi peluang.'},
 {b:7,n:'Tahap 7',t:'Kalkulus',j:'SMA',d:'Limit, turunan, integral, dan pemakaiannya. Ilmu tentang fungsi yang berubah.'}];
const PENG={b:8,n:'Pengayaan',t:'Flowchart dan algoritma',j:'semua jenjang',d:'Tidak wajib untuk bab lain. Cocok sebagai selingan setelah bab 2.'};
const OLD=Object.fromEntries(OLDM.map(m=>[m.id,m])),OGEN={};
Object.keys(GEN).forEach(k=>{OGEN[k]=GEN[k];delete GEN[k]});
const _sc={};const secsOf=id=>_sc[id]||(_sc[id]=OLD[id].core.split(/(?=<h4>)/).filter(x=>x.trim()));
/* sec('datar',0,1): ambil bagian materi lama; tanpa nomor berarti semuanya */
const sec=(id,...i)=>(i.length?i.map(k=>secsOf(id)[k]):secsOf(id)).join('');
const X=(id,i)=>OLD[id].ex[i];
const MODS=[],GMAP={};
/* bab(isi): kolom yang kosong diambil dari bab lama `dari` */
function bab(o){const m=Object.assign({},o.dari?OLD[o.dari]:{},o);m.no=o.no||String(MODS.length+1);delete m.ke;MODS.push(m);mod(m.id)}
/* take('datar',[0,1]): pakai ulang pola soal lama */
function take(id,ix){(ix||OGEN[id].map((_,i)=>i)).forEach(i=>{GMAP[id+'.'+i]=GCUR+'.'+GEN[GCUR].length;GEN[GCUR].push(Object.assign({},OGEN[id][i],{src:id}))})}
const z=(q,o,e)=>({q,o,e});
