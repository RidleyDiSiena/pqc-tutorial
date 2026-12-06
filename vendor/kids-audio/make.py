#!/usr/bin/env python3
"""Make the read-aloud recordings for Crypto 4 Kids with the Kokoro voice bm_fable.
usage: /usr/local/bin/python3 make.py says.json   (a JSON list of the lines; the page's data-say values)
Needs kokoro-onnx, soundfile, ffmpeg; the model is ~/.cache/kokoro-onnx. File name = FNV-1a of the plain text (same as hashOf in kids.js)."""
import json, os, re, subprocess, sys, tempfile
import soundfile as sf
from kokoro_onnx import Kokoro
here = os.path.dirname(os.path.abspath(__file__)); cache = os.path.expanduser('~/.cache/kokoro-onnx')
plain = lambda t: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', t)).strip()
def fnv(t):
    h = 0x811c9dc5
    for c in t.encode(): h = ((h ^ c) * 0x01000193) & 0xffffffff
    return f'{h:08x}'
k = Kokoro(f'{cache}/kokoro-v1.0.onnx', f'{cache}/voices-v1.0.bin')
for line in json.load(open(sys.argv[1])):
    t = plain(line); out = os.path.join(here, fnv(t) + '.mp3')
    if os.path.exists(out): continue
    samples, sr = k.create(t, voice='bm_fable', speed=0.95, lang='en-gb')
    with tempfile.NamedTemporaryFile(suffix='.wav') as w:
        sf.write(w.name, samples, sr); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w.name, '-b:a', '64k', out], check=True)
    print(os.path.basename(out), t[:50])
