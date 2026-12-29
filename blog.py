"""Готовые страницы блога из таблицы pc_posts."""
import re,json,html,urllib.request
E=html.escape
def fetch(src):
    c=(src/'config.js').read_text('utf-8')
    url,key=(re.search(n+r"""\s*:\s*['"]([^'"]*)""",c) for n in ('url','key'))
    if not (url and key and url[1] and key[1]): return []
    q=urllib.request.Request(url[1].rstrip('/')+'/rest/v1/pc_posts?select=*&published=eq.true&order=created_at.desc',headers={'apikey':key[1]})
    try: return json.load(urllib.request.urlopen(q,timeout=30))
    except urllib.error.HTTPError as e:
        if e.code==404: print('Блог: таблица не создана, выполните setup-blog.sql'); return []
        raise
def inline(t):
    return re.sub(r'\[([^\]]+)\]\((https?://[^\s)]+)\)',r'<a href="\2">\1</a>',E(t))
def body(t):
    out=[]
    t=re.sub(r'(!\[[^\]]*\]\(https://[^\s)]+\))',r'\n\n\1\n\n',t)
    for b in re.split(r'\n\s*\n',t.replace('\r','').strip()):
        m=re.fullmatch(r'!\[([^\]]*)\]\((https://[^\s)]+)\)',b.strip())
        if m: out.append(f'<img src="{E(m[2])}" alt="{E(m[1])}" loading="lazy">')
        elif b.startswith('## '): out.append(f'<h2>{E(b[3:])}</h2>')
        else: out.append('<p>'+inline(b).replace('\n','<br>')+'</p>')
    return '\n'.join(out)
CSS='.bw{max-width:760px;margin:0 auto;padding:24px 18px 64px;line-height:1.65}.bw img{max-width:100%;height:auto;border-radius:16px}.bw h1{line-height:1.2}.bw nav{display:flex;gap:20px;margin-bottom:32px}.bw article{margin-bottom:40px}'
def page(base,url,title,desc,main,image='',extra=''):
    return f'''<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><base href="{base}"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)}</title><meta name="description" content="{E(desc)}"><link rel="canonical" href="{url}">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}"><meta property="og:url" content="{url}">{f'<meta property="og:image" content="{E(image)}">' if image else ''}
<link rel="icon" href="favicon.png"><link rel="stylesheet" href="style.css"><style>{CSS}</style>{extra}</head>
<body><div class="bw"><nav><a href="./"><b>PedalCraft</b></a><a href="./">Каталог</a><a href="blog/">Блог</a></nav>{main}</div></body></html>'''
def build(src,out,site,base):
    posts=fetch(src); urls=[]
    def save(path,text):
        (out/path).mkdir(parents=True,exist_ok=True); (out/path/'index.html').write_text(text,'utf-8')
    items=''
    for p in posts:
        path=f"blog/{p['slug']}/"; date=p['created_at'][:10]; d='.'.join(date.split('-')[::-1])
        cover=f'<img src="{E(p["cover"])}" alt="{E(p["title"])}">' if p['cover'] else ''
        ld=json.dumps({'@context':'https://schema.org','@type':'BlogPosting','headline':p['title'],'datePublished':date,'url':site+path,**({'image':p['cover']} if p['cover'] else {})},ensure_ascii=False).replace('<','\\u003c')
        save(path,page(base,site+path,p['title']+' | PedalCraft',p['summary'] or p['title'],f'<h1>{E(p["title"])}</h1><small>{d}</small>{cover}{body(p["body"])}',p['cover'],f'<script type="application/ld+json">{ld}</script>'))
        items+=f'<article><a href="{path}">{cover}<h2>{E(p["title"])}</h2></a><p>{E(p["summary"])}</p><small>{d}</small></article>'
        urls.append(path)
    save('blog',page(base,site+'blog/','Блог о сборке гитарных педалей | PedalCraft','Статьи о сборке гитарных педалей, платах и пайке.','<h1>Блог</h1>'+(items or '<p>Статей пока нет.</p>'),extra='' if posts else '<meta name="robots" content="noindex">'))
    print('Статей в блоге:',len(posts))
    return (['blog/'] if posts else [])+urls
