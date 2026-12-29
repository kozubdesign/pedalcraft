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
def build(src,out):
    posts=[]
    for p in fetch(src):
        text=re.sub(r'!\[[^\]]*\]\([^)]*\)|^## ','',p['body'],flags=re.M)
        text=re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',text)
        posts.append({'slug':p['slug'],'title':p['title'],'cover':p['cover'],'date':p['created_at'][:10],
            'ex':(p['summary'] or ' '.join(text.split()))[:200],'min':max(1,round(len(text.split())/180)),'html':body(p['body'])})
    (out/'blog.json').write_text(json.dumps(posts,ensure_ascii=False),'utf-8')
    print('Статей в блоге:',len(posts))
    return ['blog/']+[f"blog/{p['slug']}/" for p in posts]
