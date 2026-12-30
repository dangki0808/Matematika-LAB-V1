#!/usr/bin/env python3
"""Menyatukan semua berkas menjadi satu HTML yang berjalan tanpa internet.
Pakai: python3 src/build.py  (dari folder matematika-lab)"""
import base64,os,re
H=os.path.dirname(os.path.abspath(__file__));L=os.path.join(H,'..','lib')
rd=lambda *p:open(os.path.join(*p),encoding='utf-8').read()
css=rd(L,'katex.min.css')
def face(m):
    f=re.search(r'fonts/([\w-]+)\.woff2',m.group(0))
    if not f:return m.group(0)
    b=base64.b64encode(open(os.path.join(L,'fonts',f.group(1)+'.woff2'),'rb').read()).decode()
    return re.sub(r'src:[^;}]+',f'src:url(data:font/woff2;base64,{b}) format("woff2")',m.group(0))
css=re.sub(r'@font-face\{[^}]*\}',face,css)
JS=['m1','m2','m3','g0','g1','g2','g3','susun','b1','b2','b3','b4','b5','b6','b7','app','terampil','kuasa','papan','kelas','labs','labs2','m3d','rumus','cerita','hitung','cbt','rencana','solver','tanya','panduan','sound']
js='\n'.join(rd(H,f+'.js') for f in JS)+'\nroute();'
esc=lambda s:s.replace('</script','<\\/script')
shell=rd(H,'shell.html');i=shell.index('<header class="top">')
out=('<!doctype html>\n<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="description" content="Belajar matematika SD sampai SMA secara mandiri, 50 bab dari bilangan cacah sampai kalkulus."><style>body{margin:0}</style>\n<style>'+css+'</style>\n'+shell[:i]+'</head><body>\n'+shell[i:]
 +''.join('<script>'+esc(rd(L,f))+'</script>\n' for f in ['katex.min.js','three.min.js','OrbitControls.js'])+'<script>\n'+esc(js)+'\n</script></body></html>\n')
p=os.path.join(H,'..','index.html');open(p,'w',encoding='utf-8').write(out);print(p,round(len(out.encode())/1e6,2),'MB')
