#!/usr/bin/env python3
"""sorgenti/ → skin/ (i file che il forum carica) e prova/ (il prototipo rifatto con lo stesso codice, per confrontarli)"""
import os, subprocess
Q=os.path.dirname(os.path.abspath(__file__)); K=os.path.join(Q,'..','skin'); R=lambda f:open(os.path.join(Q,f),encoding='utf-8').read()
js='/* Excelsior, un secondo. File generato da sorgenti/build.py: si cambia lì, non qui. */\n'+R('dati.js')+'\n'+R('dati2.js')+'\n'+R('vivo.js')+'\n'+R('sec2.js')+'\n'+R('sec.js')+'\n'+R('pagine.js')+'\nwindow.EXCBASE = function () {\n'+R('base.js')+'\n};\n'+R('avvio.js')
css='@charset "utf-8";\n/* Excelsior, un secondo. File generato da sorgenti/build.py */\n'+R('base.css')+R('mez.css')+R('sec.css')+R('vivo.css')
# le pagine di ForumFree sono in windows-1252: fuori dall'ASCII si scrive con le sequenze di escape, così non si rompe niente
A=lambda t:''.join(c if ord(c)<128 else ''.join('\\u%04x'%u for u in __import__('struct').unpack('>%dH'%(len(c.encode('utf-16-be'))//2),c.encode('utf-16-be'))) for c in t)
js=A(js); bt=A(R('boot.js'))
for n,t in (('exc.js',js),('exc.css',css),('exc-boot.js',bt)):
    open(os.path.join(K,n),'w',encoding='utf-8').write(t); print(n,len(t.encode()))
subprocess.run(['node','--check',os.path.join(K,'exc.js')],check=True); subprocess.run(['node','--check',os.path.join(K,'exc-boot.js')],check=True)
