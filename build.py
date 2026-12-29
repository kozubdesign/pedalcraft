#!/usr/bin/env python3
"""python build.py https://user.github.io/repo/  ->  готовый сайт в dist/"""
import sys,re,shutil,mimetypes,pathlib,blog
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
site=sys.argv[1].rstrip('/')+'/'; base=urlsplit(site).path
src=pathlib.Path(__file__).parent.resolve(); out=src/'dist'
shutil.rmtree(out,ignore_errors=True); out.mkdir()
for n in 'index.html app.js store.js config.js style.css content.json catalog.json logo.jpg pcb.webp 32.jpg favicon.png admin'.split():
    s=src/n
    (shutil.copytree if s.is_dir() else shutil.copy)(s,out/n)
tpl=(out/'index.html').read_text('utf-8').replace('<base href="/">',f'<base href="{base}">')
(out/'index.html').write_text(tpl,'utf-8')
def serve(route):
    rel=unquote(urlsplit(route.request.url).path[len(base):]); f=out/rel
    if rel and f.is_file(): route.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
    else: route.fulfill(body=tpl,content_type='text/html; charset=utf-8')
with sync_playwright() as pw:
    g=pw.chromium.launch().new_page(); g.route(site+'**',serve); g.on('console',lambda m:print('Браузер:',m.text)); g.on('pageerror',lambda e:print('Ошибка:',e))
    def render(path):
        g.goto(site+path); g.wait_for_function('window.ready',timeout=30000)
        return '<!DOCTYPE html>\n'+g.evaluate('document.documentElement.outerHTML')
    articles=blog.build(src,out)
    pages={'':render('')}
    paths=g.evaluate('[...P.map(slug),...new Set(P.map(p=>"catalog/"+p.c+"/"))]')
    for p in [*paths,*articles]: pages[p]=render(p)
for p,html in pages.items():
    (out/p).mkdir(parents=True,exist_ok=True); (out/p/'index.html').write_text(html,'utf-8')
(out/'404.html').write_text(tpl.replace('content="index,follow,max-image-preview:large"','content="noindex"'),'utf-8')
(out/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+''.join(f'<url><loc>{site}{p}</loc></url>' for p in pages)+'</urlset>','utf-8')
(out/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {site}sitemap.xml\n','utf-8')
print(len(pages),'страниц')
