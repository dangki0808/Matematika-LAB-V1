/* =================== SUARA KLIK: bunyi "tok" lembut saat tombol ditekan =================== */
const SND_KEY='matematikalab-snd';
let SNDX=null,sndOn=(()=>{try{return localStorage.getItem(SND_KEY)!=='0'}catch(e){return true}})();
function tok(){
  if(!sndOn)return;
  try{SNDX=SNDX||new (window.AudioContext||window.webkitAudioContext)();if(SNDX.state==='suspended')SNDX.resume();
    const a=SNDX,t=a.currentTime;
    // badan bunyi: nada kayu pendek yang turun cepat
    const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(1100,t);o.frequency.exponentialRampToValueAtTime(420,t+.045);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.003);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.08);
    // serangan: ketukan derau sangat singkat
    const n=a.createBuffer(1,Math.floor(a.sampleRate*.012),a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
    const s=a.createBufferSource(),f=a.createBiquadFilter(),g2=a.createGain();s.buffer=n;f.type='bandpass';f.frequency.value=2400;f.Q.value=1.2;g2.gain.value=.12;s.connect(f).connect(g2).connect(a.destination);s.start(t);
  }catch(e){}
}
document.addEventListener('pointerdown',e=>{
  const el=e.target.closest('button,a,.chip,.opt,summary,label.chip,input[type=checkbox],input[type=radio],select,[role=button]');
  if(!el||el.disabled||el.closest('.v3stage canvas'))return;tok();
},true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('button,a,.chip,summary'))tok()},true);
(function(){const b=document.getElementById('sndbtn');if(!b)return;const up=()=>{b.setAttribute('aria-pressed',sndOn);b.textContent=sndOn?'🔊':'🔇';b.title=sndOn?'Suara klik: nyala (ketuk untuk mematikan)':'Suara klik: mati (ketuk untuk menyalakan)'};up();
  b.onclick=()=>{sndOn=!sndOn;try{localStorage.setItem(SND_KEY,sndOn?'1':'0')}catch(e){}up();if(sndOn)tok()}})();
