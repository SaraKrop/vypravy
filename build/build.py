#!/usr/bin/env python3
"""Sestaví app.js ze souborů ve složce src (v abecedním pořadí).
   python3 build/build.py          – sestaví app.js
   python3 build/build.py --check  – jen ověří, že app.js odpovídá src (pro automatické testy)"""
import pathlib,sys
R=pathlib.Path(__file__).resolve().parent.parent
out=''.join(p.read_text(encoding='utf-8') for p in sorted((R/'src').glob('*.js')))
if '--check' in sys.argv:
    cur=(R/'app.js').read_text(encoding='utf-8')
    if cur!=out:print('app.js neodpovídá složce src – spusťte python3 build/build.py');sys.exit(1)
    print('app.js je aktuální');sys.exit(0)
(R/'app.js').write_text(out,encoding='utf-8');print('app.js sestaven,',len(out),'znaků')
