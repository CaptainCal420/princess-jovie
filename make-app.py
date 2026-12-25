#!/usr/bin/env python3
"""Run after changing ANY file in this folder, before pushing: python make-app.py
It lists every file with a fingerprint so the installed app updates only what changed."""
import hashlib, json, pathlib
root = pathlib.Path(__file__).parent
UNUSED = {'assets/gift.jpg', 'assets/audio/enchanted-journey.mp3'}
SKIP = {'sw.js', 'sw.template.js', 'files.json', 'make-app.py', 'README.md', '.nojekyll'}
files = []
for p in sorted(root.rglob('*')):
    n = p.relative_to(root).as_posix()
    if p.is_file() and not n.startswith('.git') and n not in SKIP and n not in UNUSED:
        b = p.read_bytes()
        if p.suffix in {'.js', '.css', '.html', '.webmanifest'}: b = b.replace(b'\r\n', b'\n')
        files.append([n, hashlib.sha256(b).hexdigest()[:12], len(b)])
# what the game needs to open; films, music and voice lines follow while she plays
def core(n): return not n.endswith(('.mp4', '.mp3')) or n.startswith('assets/audio/') and dict((f[0], f[2]) for f in files)[n] < 100000
t = (root / 'sw.template.js').read_text(encoding='utf-8')
t = t.replace('/*FILES*/{}', json.dumps({f[0]: f[1] for f in files}, separators=(',', ':')))
t = t.replace('/*CORE*/[]', json.dumps([f[0] for f in files if core(f[0])], separators=(',', ':')))
(root / 'sw.js').write_text(t, encoding='utf-8', newline='\n')
(root / 'files.json').write_text(json.dumps(files, separators=(',', ':')), encoding='utf-8', newline='\n')
print(len(files), 'files', round(sum(f[2] for f in files) / 1e6, 1), 'MB; opens with', round(sum(f[2] for f in files if core(f[0])) / 1e6, 1), 'MB')
