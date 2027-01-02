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
def style(t):
    t=re.sub(r'\*\*(.+?)\*\*',r'<b>\1</b>',t)
    t=re.sub(r'(?<![\w*])\*(?!\s)([^*\n]+?)(?<!\s)\*(?![\w*])',r'<i>\1</i>',t)
    return re.sub(r'~~(.+?)~~',r'<s>\1</s>',t)
def inline(t):
    p=re.split(r'\[([^\]]+)\]\((https?://[^\s)]+)\)',E(t))
    out=style(p[0])
    for k in range(1,len(p),3): out+=f'<a href="{p[k+1]}">{style(p[k])}</a>'+style(p[k+2])
    return out
def body(t):
    out=[]; buf=[]; kind=None
    def flush():
        nonlocal kind
        if kind=='p': out.append('<p>'+'<br>'.join(map(inline,buf))+'</p>')
        elif kind in ('ul','ol'): out.append(f'<{kind}>'+''.join(f'<li>{inline(x)}</li>' for x in buf)+f'</{kind}>')
        elif kind=='q': out.append('<blockquote>'+'<br>'.join(map(inline,buf))+'</blockquote>')
        elif kind=='t':
            rows=[[inline(c.strip()) for c in x.strip('|').split('|')] for x in buf if not re.fullmatch(r'[|\s:-]+',x)]
            out.append('<div class="tw"><table>'+''.join('<tr>'+''.join(f'<{"th" if n==0 else "td"}>{c}</{"th" if n==0 else "td"}>' for c in r)+'</tr>' for n,r in enumerate(rows))+'</table></div>')
        buf.clear(); kind=None
    t=t.replace('\r','').strip()
    t=re.sub(r'(?<=[^\n])(?=!\[[^\]]*\]\(https://)|(!\[[^\]]*\]\(https://[^\s)]+\))(?=[^\n])',lambda m:(m[1] or '')+'\n',t)
    blank=0
    for line in t.split('\n'):
        s=line.strip()
        if not s: blank+=1
        else:
            if blank>1: flush(); out.extend(['<div class="gap"></div>']*(blank-1))
            blank=0
        img=re.fullmatch(r'!\[([^\]]*)\]\((https://[^\s)]+)\)',s)
        head=re.match(r'(#{2,3}) (.+)',s)
        yt=re.fullmatch(r'https://(?:www\.)?(?:youtube\.com/watch\?v=|youtu\.be/)([\w-]{11})\S*',s)
        rt=re.fullmatch(r'https://rutube\.ru/video/(\w+)\S*',s)
        if not s or img or head or yt or rt or s=='---':
            flush()
            if img: out.append(f'<img src="{E(img[2])}" alt="{E(img[1])}" loading="lazy">')
            elif head: n=len(head[1]); out.append(f'<h{n}>{inline(head[2])}</h{n}>')
            elif yt or rt:
                u=f'https://www.youtube-nocookie.com/embed/{yt[1]}' if yt else f'https://rutube.ru/play/embed/{rt[1]}'
                out.append(f'<iframe src="{u}" title="Видео" loading="lazy" allowfullscreen></iframe>')
            elif s=='---': out.append('<hr>')
            continue
        for k,rx in (('ul',r'[-•] (.*)'),('ol',r'\d+[.)] (.*)'),('q',r'> ?(.*)'),('t',r'(\|.*\|)'),('p',r'(.*)')):
            m=re.fullmatch(rx,s)
            if m: break
        if k!=kind: flush(); kind=k
        buf.append(m[1])
    flush()
    return '\n'.join(out)
def build(src,out):
    posts=[]
    for p in fetch(src):
        text=re.sub(r'!\[[^\]]*\]\([^)]*\)|^(#{2,3}|>|-|\d+\.) |\*\*|~~|\||^---$|^https://\S+$','',p['body'],flags=re.M)
        text=re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',text)
        posts.append({'slug':p['slug'],'title':p['title'],'cover':p['cover'],'date':p['created_at'][:10],
            'ex':(p['summary'] or ' '.join(text.split()))[:200],'min':max(1,round(len(text.split())/180)),'html':body(p['body']),'upd':(p.get('updated_at') or '')[:10],**{k:p.get(k) or '' for k in ('seo_title','seo_desc','cover_alt','author','author_about')}})
    (out/'blog.json').write_text(json.dumps(posts,ensure_ascii=False),'utf-8')
    print('Статей в блоге:',len(posts))
    return ['blog/']+[f"blog/{p['slug']}/" for p in posts]
