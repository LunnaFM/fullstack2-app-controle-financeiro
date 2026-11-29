#!/usr/bin/env python3
"""Gera Connecta-Day-Evento-Template-Agathos-arquivo-unico.html: a apresentação inteira (estilos, fontes, imagens,
script e vídeo) dentro de um único HTML, para abrir de qualquer lugar sem a pasta assets/.
Uso: python3 build-arquivo-unico.py   (rodar de dentro da pasta connecta-day)"""
import base64, mimetypes, re, pathlib
root = pathlib.Path(__file__).parent
mimetypes.add_type('font/woff2', '.woff2')
def uri(path):
    p = root / path
    mime = mimetypes.guess_type(p.name)[0] or 'application/octet-stream'
    return f'data:{mime};base64,' + base64.b64encode(p.read_bytes()).decode()
html = (root / 'index.html').read_text(encoding='utf-8')
css = (root / 'assets/style.css').read_text(encoding='utf-8')
css = re.sub(r'url\(((?:fonts|img)/[^)]+)\)', lambda m: f'url({uri("assets/" + m.group(1))})', css)   # fontes e imagens de fundo
js = (root / 'assets/deck.js').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="assets/style.css">', f'<style>\n{css}\n</style>')
html = html.replace(' src="video-connecta-day.mp4"', '')
video = base64.b64encode((root / 'video-connecta-day.mp4').read_bytes()).decode()
SCRIPT = '<script src="assets/deck.js"></script>'
assert SCRIPT in html
html = html.replace(SCRIPT, '@@SCRIPT@@')

html = re.sub(r'(src|poster)="(assets/[^"]+)"', lambda m: f'{m.group(1)}="{uri(m.group(2))}"', html)
assert 'assets/' not in re.sub(r'<!--.*?-->', '', html, flags=re.S).replace('pasta assets/', ''), 'sobrou referência externa'
html = html.replace('@@SCRIPT@@', f'<script type="application/octet-stream" id="video-data">{video}</script>\n<script>\n{js}\n</script>')
out = root / 'Connecta-Day-Evento-Template-Agathos-arquivo-unico.html'
out.write_text(html, encoding='utf-8')
print(out.name, round(out.stat().st_size / 1e6, 1), 'MB')
