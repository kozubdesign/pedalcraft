let BLOG=[],TG='',PRICE=0;const CART='<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 3h2.5l1.8 9h8.2l1.5-6.5H5.4"/><circle cx="8" cy="16" r="1.2"/><circle cx="14" cy="16" r="1.2"/></svg>';const T={ru:{}};
const CL={od:'#F0481E',ds:'#d73a31',fz:'#8a4fc7',cp:'#2f7fc1',md:'#1f9e92',ot:'#7b837b'};
// Единая цена всех плат
let P=[], byId={}, catalogFAQ=[];
let M=[];

const $=x=>document.querySelector(x),dr=$('#dr');let PS=999,prevCat='';
const BASE=new URL(document.baseURI).pathname,slug=p=>`product/${p.id}-${nm(p).toLowerCase().replace(/[^a-z0-9а-я]+/g,'-').replace(/^-|-$/g,'')}/`;
const GD=[],GI=[`<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M3 16L2 6l5 4 3-6 3 6 5-4-1 10z"/></svg>`,`<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M10 2l2.4 5 5.4.7-4 3.8 1 5.4L10 14.2 5.2 16.9l1-5.4-4-3.8 5.4-.7z"/></svg>`,`<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="M10 2l7 3.5v9L10 18l-7-3.5v-9z"/><path d="M3 5.5L10 9l7-3.5M10 9v9"/></svg>`];
function gd(i){const f=GD[i][0],on=s.flag==f;s.cats=new Set;s.diff.clear();s.mk.clear();s.pr.clear();s.min=s.max='';s.q='';$('#q').value='';s.flag=on?'':f;s.sort=0;sortUI();home();go();scrollTo(0,0)}
let L='ru',s={stock:0,cur:-1,bt:'',flag:'',cats:new Set,q:'',diff:new Set,mk:new Set,pr:new Set,min:'',max:'',sort:0,page:1,allmk:0},cart={};
const t=k=>T[L][k],bn=p=>p.n.toLowerCase().startsWith(p.m.toLowerCase())?p.n:p.m+' '+p.n,nm=p=>bn(p),model=p=>nm(p).slice(p.m.length).trim()||p.n,tgl=(x,k)=>x.has(k)?x.delete(k):x.add(k);
const buy=p=>`${TG}?text=${encodeURIComponent('PedalCraft:\n'+nm(p)+' x1\nИтого: '+p.price+' ₽')}`;
const dots=d=>`<span class="dts l${d}">${'●'.repeat(d)}<i>${'●'.repeat(3-d)}</i></span>`,fmt=n=>Math.round(n).toLocaleString('ru-RU'),pl=(n,a,b,c)=>{n=Math.abs(n)%100;const m=n%10;return n>10&&n<20?c:m>1&&m<5?b:m==1?a:c},skuN=p=>p.sku,pc=p=>p.price<=650?0:p.price<=750?1:2;




const BT0=document.title,BD0=document.querySelector('meta[name=description]').content;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photo=(p,i=0)=>pcStore.media(p.photos?.[i])||'pcb.webp';
const badges=p=>[p.nw?'<span class="nw">Новинка</span>':'',p.hit?'<span class="nw ht">Хит</span>':''].join('');
function sortUI(){$('#sl').innerHTML=t('sortl')+'<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 8l5 5 5-5"/></svg>';$('#sm').innerHTML=t('sort').map((x,i)=>`<button class="${i==s.sort?'on':''}" onclick="s.sort=${i};$('#sm').classList.remove('open');sortUI();go()">${x}</button>`).join('')}
function texts(){document.documentElement.lang=L;
document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
$('#faqs').innerHTML=catalogFAQ.map(x=>acc(x[0],x[1])).join('');
$('#tgc').href=TG;$('#tgq').href=TG;$('#tgfab').href=TG;sortUI();popular();stats();ld();renderCart()}
const flt=(p,sk)=>(sk=='c'||(s.cats.size?s.cats.has(p.c):(true)))&&(!s.q||nm(p).toLowerCase().includes(s.q))&&(sk=='d'||!s.diff.size||s.diff.has(p.d))&&(!s.flag||p[s.flag]);
function list(){return P.filter(p=>flt(p)).sort([(a,b)=>b.pop-a.pop,(a,b)=>nm(a).localeCompare(nm(b))][s.sort])}
const ck=(on,fn,lb,n)=>`<label class="ck"><input type="checkbox" ${on?'checked':''} onchange="${fn};go()"><span>${lb}</span><em>${n}</em></label>`;
function side(){
$('#side').innerHTML=`<div class="sc"><h4>${t('guides')}</h4>${GD.map((g,i)=>`<button class="gd ${s.flag==g[0]?'on':''}" onclick="gd(${i})">${GI[i]}<span>${g[1]}</span></button>`).join('')}</div>
<div class="sc"><h4>${t('cats')}</h4>${Object.keys(CL).map(c=>ck(s.cats.has(c),`tgl(s.cats,'${c}')`,t('c')[c],P.filter(p=>p.c==c&&flt(p,'c')).length)).join('')}</div>
<div class="sc"><h4>${t('diff')}</h4>${[1,2,3].map(d=>ck(s.diff.has(d),`tgl(s.diff,${d})`,dots(d)+' '+t('lv')[d-1],P.filter(p=>p.d==d&&flt(p,'d')).length)).join('')}</div>
<div class="ap"><button class="blk" onclick="resetF()">${t('reset')}</button></div>`}
function resetF(){s.stock=0;s.cats.clear();s.diff.clear();s.mk.clear();s.pr.clear();s.min=s.max=s.q='';s.flag='';$('#q').value='';go()}
const card=p=>{const inc=cart[p.id];return `<article class="card"><a class="im" href="${slug(p)}">${badges(p)?`<span class="fls">${badges(p)}</span>`:''}<img loading="lazy" decoding="async" src="${esc(photo(p))}" alt="Печатная плата" loading="lazy"></a><div class="b"><h3><a href="${slug(p)}"><span class="mk">${esc(p.m)}</span> <span class="md">${esc(model(p))}</span></a></h3><small>${t('c')[p.c]}</small><div class="pr">${p.price} ₽</div><div class="r2 meta2"><span>${dots(p.d)} ${t('lv')[p.d-1]}</span></div><div class="row"><button class="btn cta ${inc?'in':''}" onclick="add(${p.id})">${CART}${inc?t('inc2'):t('add')}</button></div></div></article>`};
function go(reset=1,ns=0){if(reset)s.page=1;const l=list(),pg=Math.ceil(l.length/PS)||1;if(s.page>pg)s.page=pg;if(!ns)side();
$('#cnt').textContent=l.length+' '+pl(l.length,'товар','товара','товаров');
$('#grid').innerHTML=l.slice((s.page-1)*PS,s.page*PS).map(card).join('')||`<div class="emp"><p>${t('empty')}</p><button class="blk" onclick="resetF()">${t('reset')}</button></div>`;
crumbs()}
function crumbs(a){$('#crumbs').innerHTML=a?a.join('<i>/</i>'):'';$('#crumbs').hidden=!a}
function gal(i){const p=byId[s.cur],m=$('#gm img');if(m&&p)m.src=photo(p,i);document.querySelectorAll('.gt').forEach((e,k)=>e.classList.toggle('on',k===i))}
function ldp(p){let e=document.getElementById('ldp');if(!e){e=document.createElement('script');e.type='application/ld+json';e.id='ldp';document.head.appendChild(e)}e.textContent=p?JSON.stringify({'@context':'https://schema.org','@type':'Product',name:nm(p),description:p.description,image:new URL(photo(p),document.baseURI).href,url:location.origin+BASE+slug(p),sku:skuN(p),brand:{'@type':'Brand',name:p.m},offers:{'@type':'Offer',price:p.price,priceCurrency:'RUB',availability:'https://schema.org/InStock'}}):'[]'}
const usd=p=>90+p.d*60+(p.id%5)*15;
const acc=(q,a)=>`<div class="ac"><button class="aq" aria-expanded="false" onclick="const c=this.parentElement;c.classList.toggle('open');this.setAttribute('aria-expanded',c.classList.contains('open'))"><span>${esc(q)}</span><i></i></button><div class="ap"><div class="fa">${esc(a)}</div></div></div>`;
function faqAll(){const d=[...document.querySelectorAll('#faqs .ac')],o=d.some(x=>!x.classList.contains('open'));d.forEach(x=>{x.classList.toggle('open',o);x.querySelector('.aq').setAttribute('aria-expanded',o)});$('#fall').textContent=o?'Свернуть все':'Развернуть все'}
const SID={'Описание':'desc','Характеристики':'spec','Документы к плате':'docs','Стоимость оригинальной педали':'orig','Вопросы и ответы о плате':'faq2'};
const sec=(h2,b,id)=>{id=id||SID[h2];return `<section class="ps"${id?` id="${id}"`:''}><h2>${h2}</h2>${b}</section>`};
const VPH=`<div class="vid" onclick="toast(t('soon'))" role="button" aria-label="Видео"><span>▶</span></div><p class="mu" style="margin:8px 0 0">Видео по сборке появится позже.</p>`;
function rvAll(btn){document.querySelectorAll('.rv2.more').forEach(e=>e.hidden=false);btn.remove()}
const rvBlock=(p,rv)=>{const n=rv.length,avg=rv.reduce((a,r)=>a+r.rating,0)/n,dist=[5,4,3,2,1].map(v=>rv.filter(r=>r.rating===v).length);
 const card=(r,i)=>{const ph=(r.photos||(r.photo?[r.photo]:[])).map(x=>pcStore.media(x)).filter(Boolean).slice(0,4);
  return `<article class="rv2${i>3?' more':''}"${i>3?' hidden':''}><div class="rvh2"><span class="rva">${esc(([...String(r.name)][0]||'?').toUpperCase())}</span><div><b>${esc(r.name)}</b><small>${esc(nm(p))}</small></div><span class="rs" aria-label="Оценка ${r.rating} из 5">${stars(r.rating)}</span></div><p>${esc(r.text)}</p>${ph.length?`<div class="rvph">${ph.map(s=>`<a href="${esc(s)}" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="${esc(s)}" alt="Фото к отзыву" loading="lazy"></a>`).join('')}</div>`:''}<time>${rvDate(r.date)}</time></article>`};
 return `<div class="rvw"><div class="rvs2"><b class="rbig">${avg.toFixed(1)}</b><div class="rs">${stars(Math.round(avg))}</div><small>на основе ${n} ${pl(n,'отзыв','отзыва','отзывов')}</small>${dist.map((c,i)=>`<div class="bar"><span>${5-i} ★</span><i><u style="width:${Math.round(c/n*100)}%"></u></i></div>`).join('')}${n>4?'<button class="btn" onclick="rvAll(this)">Все отзывы</button>':''}</div><div class="rvg">${rv.map(card).join('')}</div></div>`};
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
const vf=src=>`<div class="vid vf"><iframe src="${src}" loading="lazy" allowfullscreen allow="fullscreen; picture-in-picture; encrypted-media" title="Видео"></iframe></div>`;
const videoEmbed=u=>{u=String(u||'').trim();let m;if(!/^https?:\/\//i.test(u))return '';
 if(m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/))return vf('https://www.youtube-nocookie.com/embed/'+m[1]);
 if(m=u.match(/rutube\.ru\/(?:video|play\/embed)\/([a-f0-9]{32})/i))return vf('https://rutube.ru/play/embed/'+m[1]);
 if(/\.(mp4|webm)(\?\S*)?$/i.test(u))return `<video class="vf" controls preload="metadata" src="${esc(u)}"></video>`;
 return `<p><a class="lnk" href="${esc(u)}" target="_blank" rel="noopener">Смотреть видео →</a></p>`};
const rvDate=d=>{const x=new Date(d);return isNaN(x)?'':x.toLocaleDateString('ru-RU')};
function prod(id){const p=byId[id],inc=cart[p.id],rel=null,u=usd(p),rest=p.n.toLowerCase().startsWith(p.m.toLowerCase())?p.n.slice(p.m.length).trim():p.n;s.cur=id;
crumbs(['<a href="#">Главная</a>','<a href="#" onclick="s.cats=new Set()">Каталог</a>',`<a href="catalog/${p.c}/">${t('c')[p.c]}</a>`,`<b>${esc(nm(p))}</b>`]);
const sp=[['Производитель оригинала',esc(p.m)],['Модель',esc(nm(p))],['Тип',t('c')[p.c]],['Сложность сборки',dots(p.d)+' '+t('lv')[p.d-1]],...String(p.specs||'').split('\n').filter(Boolean).map(l=>{const j=l.indexOf(':');return j<0?[esc(l),'']:[esc(l.slice(0,j)),esc(l.slice(j+1).trim())]})];
const kf=String(p.features||'').split('\n').filter(Boolean);
const sim=P.filter(x=>x.c==p.c&&x.id!=p.id).sort((a,b)=>b.pop-a.pop).slice(0,4),wth=P.filter(x=>x.c!=p.c).sort((a,b)=>b.pop-a.pop).slice(0,3);
const dc=(ic,tt,d,btn,fn)=>`<div class="dcr"><i>${ic}</i><div><b>${tt}</b><span>${d}</span></div><button class="btn o" onclick="${fn}">${btn}</button></div>`;
const DI='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>';
const rv=p.reviews||[],has={prv:!!(p.reviews||[]).length,docs:(p.docs||[]).some(d=>pcStore.media(d.path)),video:!!videoEmbed(p.video)},hv=!!videoEmbed(p.video);
const navh=`<nav class="subnav" id="subnav">${[['desc','Описание'],['spec','Характеристики'],['docs','Документы'],['prv','Отзывы'],['video','Видео']].filter(x=>has[x[0]]!==false).map(x=>`<a href="#${x[0]}" data-t="${x[0]}" onclick="document.getElementById('${x[0]}').scrollIntoView({behavior:'smooth'});return false">${x[1]}</a>`).join('')}</nav>`;
const left=`<div class="gal2"><div class="gth">${(p.photos||[]).map((g,i)=>`<button class="gt" onclick="gal(${i})" aria-label="Фото ${i+1}"><img loading="lazy" decoding="async" src="${esc(photo(p,i))}" alt=""></button>`).join('')}</div><div class="gm" id="gm" style="background-image:none"><img loading="lazy" decoding="async" src="${esc(photo(p))}" alt="${esc(nm(p))}"><div class="fls"><span class="sku">${esc(skuN(p))}</span>${badges(p)}</div></div></div>`+navh
+sec('Описание',`<div style="white-space:pre-line">${esc(p.description)}</div>${kf.length?`<h3>Ключевые особенности</h3><ul>${kf.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}`)
+sec('Характеристики',`<table class="spec">${sp.map(x=>`<tr><th>${x[0]}</th><td>${x[1]}</td></tr>`).join('')}</table>`)
+(has.docs?sec('Документы к плате',`<div class="dcs">${(p.docs||[]).filter(d=>pcStore.media(d.path)).map(d=>`<div class="dcr"><i>${DI}</i><div><b>${esc(d.title)}</b></div><a class="btn o" href="${esc(pcStore.media(d.path))}" target="_blank" rel="noopener">Открыть файл</a></div>`).join('')||'<p>Документы ещё не загружены.</p>'}</div>`):'')
+(hv?sec('Видео',videoEmbed(p.video),'video'):'')
+(rv.length?sec('Отзывы покупателей',rvBlock(p,rv),'prv'):'')

const right=`<aside class="pcol"><small class="mu">${t('c')[p.c]}</small><h1 class="pn"><span class="bm">${esc(p.m)}</span> ${esc(rest)}</h1><p class="sd">${esc(p.summary)}</p>
<div class="prow"><div class="pr" style="font-size:32px;margin:0">${p.price} ₽</div></div>
<div class="row bb2"><a class="btn cta" href="${buy(p)}" target="_blank" rel="noopener">Купить</a><button class="btn bo ${inc?'in':''}" onclick="add(${p.id});this.classList.add('in');this.innerHTML=CART+'В корзине'">${CART}${inc?t('inc2'):t('add')}</button></div>
${has.docs?`<div class="dbx"><div class="dbh"><b>Документы к плате</b></div><a href="#docs" onclick="$('#docs').scrollIntoView({behavior:'smooth'});return false"><i>${DI}</i><span>Перейти к файлам</span></a></div>`:''}</aside>`;
$('#prod').innerHTML=`<div class="pgrid"><div class="lcol">${left}</div>${right}</div>`;gal(0);ldp(p);spy()}
function route(){const old=new URLSearchParams(location.search).get('p')||(location.hash.match(/^#p(\d+)$/)||[])[1];if(byId[old])history.replaceState({},'',BASE+slug(byId[old]));
const path=location.pathname.slice(BASE.length),hs=location.hash,m=path.match(/^product\/(\d+)/),in_=!!(m&&byId[m[1]]),c=(path.match(/^catalog\/(\w+)/)||[])[1];
if(c){s.cats=new Set([c]);}else{if(prevCat)s.cats=new Set;}prevCat=c||'';$('[data-i=h1]').textContent=c?t('c')[c]:t('h1');
$('#cat').hidden=in_;$('#prod').hidden=!in_;$('#popular').hidden=!in_;document.querySelectorAll('.hm').forEach(e=>e.hidden=in_);
if(!in_){s.cur=-1;ldp(null)}document.title=in_?nm(byId[+m[1]])+' — PedalCraft':BT0;
if(in_)prod(+m[1]);else{go(0);const e=hs.length>1&&document.getElementById(hs.slice(1));if(e)e.scrollIntoView();else if(!hs)scrollTo(0,0)}
if(in_){popular();scrollTo(0,0)}seo();ld();blogView()}

function quiz(){const g=$('#qg').value,e=$('#qe').value;s.cats=new Set(g=='any'?[]:[g]);s.diff=new Set(e=='1'?[1,2]:[]);s.mk.clear();s.pr.clear();s.min='';s.flag='';s.q='';$('#q').value='';s.page=1;home();go();$('#catalog').scrollIntoView({behavior:'smooth'})}
function spy(){const n=$('#subnav');if(!n)return;let a='';['desc','spec','docs','orig','prv','video'].forEach(k=>{const e=document.getElementById(k);if(e&&e.getBoundingClientRect().top<=170)a=k});n.querySelectorAll('a').forEach(x=>x.classList.toggle('on',x.dataset.t==a))}
function catGo(c){s.flag='';s.q='';$('#q').value='';history.pushState({},'',BASE+'catalog/'+c+'/');route();scrollTo(0,0)}
function byMaker(m){s.mk=new Set([m]);home();go();scrollTo(0,0)}
function add(id){cart[id]=(cart[id]||0)+1;renderCart();toast(t('added'))}
function qty(key,d){cart[key]+=d;if(cart[key]<1)delete cart[key];renderCart()}
function openC(){dr.classList.add('open');$('#bk').classList.add('on')}
function closeC(){dr.classList.remove('open');$('#bk').classList.remove('on')}

function renderCart(){const e=Object.entries(cart);let sum=0,tx=[],n=0;
$('#ci').innerHTML=e.map(([k,q])=>{const p=byId[+k];sum+=p.price*q;n+=q;tx.push(`${nm(p)} x${q}`);
return`<div class="ci"><img loading="lazy" decoding="async" src="${esc(photo(p))}" alt=""><div class="ct"><a href="${slug(p)}" onclick="closeC()">${esc(nm(p))}</a><small>${t('c')[p.c]}</small><b>${p.price*q} ₽</b></div><div class="q"><button onclick="qty('${k}',-1)" aria-label="−">−</button><span>${q}</span><button onclick="qty('${k}',1)" aria-label="+">+</button></div></div>`}).join('')||`<div class="em">${CART.replace('width="18" height="18"','width="48" height="48"')}<p>${t('emptyc')}</p><button class="btn" onclick="closeC()">В каталог</button></div>`;
const tot=sum,fr=3000-tot;
$('#tot').textContent=tot+' ₽';
$('#shp').innerHTML=n?`<span>${fr>0?`До бесплатной доставки: ${fr} ₽`:'Доставка бесплатная'}</span><i><u style="width:${Math.min(100,tot/30)}%"></u></i>`:'';
$('#cc').textContent=n;$('#cn').textContent=n?n+' шт.':'';$('#cb').classList.toggle('has',n>0);$('.df').hidden=!n;
try{localStorage.pcCart=JSON.stringify(cart)}catch(e){}
$('#co').href=`${TG}?text=${encodeURIComponent('PedalCraft:\n'+tx.join('\n')+'\nИтого: '+tot+' ₽')}`;if(!$('#cat').hidden)go(0,1);if(!$('#popular').hidden)popular()}
function stats(){$('#stats').innerHTML=[[P.length,'плат в каталоге'],[new Set(P.map(p=>p.c)).size,'типов эффектов'],[fmt(PRICE)+' ₽','цена любой платы']].map(([n,l])=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')}
function popular(){$('#pp').innerHTML=[...P].filter(p=>p.popular&&p.id!=s.cur).sort((a,b)=>b.pop-a.pop).slice(0,4).map(card).join('')}
function ld(){let e=document.getElementById('ld');if(!e){e=document.createElement('script');e.type='application/ld+json';e.id='ld';document.head.appendChild(e)}
const root=location.origin+BASE,p=byId[s.cur],g=[{'@context':'https://schema.org','@type':'Organization',name:'PedalCraft',url:root,logo:root+'logo.jpg'}];
const crumb=(n,u,i)=>({'@type':'ListItem',position:i+1,name:n,item:root+u});
if(p)g.push({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Главная',''],[t('c')[p.c],`catalog/${p.c}/`],[nm(p),slug(p)]].map(([n,u],i)=>crumb(n,u,i))});
else if(!prevCat&&!onBlog())g.push({'@context':'https://schema.org','@type':'FAQPage',mainEntity:catalogFAQ.map(x=>({'@type':'Question',name:x[0],acceptedAnswer:{'@type':'Answer',text:x[1]}}))});
e.textContent=JSON.stringify(g)}
let tm;function toast(x){const e=$('#toast');e.textContent=x;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),1800)}
addEventListener('hashchange',route);addEventListener('scroll',()=>{$('#up').classList.toggle('show',scrollY>700);spy()},{passive:true});addEventListener('click',e=>{if(!e.target.closest('.sortw'))$('#sm').classList.remove('open')});
document.documentElement.dataset.theme='light';
Promise.all([pcStore.load(),fetch('content.json',{cache:'no-cache'}).then(r=>r.json()),fetch('blog.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).catch(()=>[])]).then(([data,C,posts])=>{BLOG=posts;init(C);
P=data.products.filter(p=>p.active).map(p=>({...p,price:PRICE}));byId=Object.fromEntries(P.map(p=>[p.id,p]));M=[...new Set(P.map(p=>p.m))].sort();catalogFAQ=data.faq;
P.forEach(p=>{p.rk=1+P.filter(x=>x.c===p.c&&x.pop>p.pop).length});
try{const c=JSON.parse(localStorage.pcCart||'{}');Object.keys(c).forEach(k=>{if(String(+k)===k&&byId[+k]&&Number.isSafeInteger(c[k])&&c[k]>0)cart[k]=c[k]})}catch(e){}
texts();route();window.ready=1;
}).catch(e=>{console.error(e);$('#grid').textContent='Не удалось загрузить каталог. Обновите страницу.'});
function home(){history.pushState({},'',BASE);route()}
function seo(){const p=byId[s.cur],c=prevCat,u=location.origin+BASE+(p?slug(p):c?`catalog/${c}/`:'');
if(c)document.title=`${t('c')[c]}: платы для гитарных педалей — PedalCraft`;
const d=p?`${nm(p)}: плата для сборки педали, ${p.price} ₽. ${p.summary||''}`.slice(0,160):c?`${t('c')[c]}: ${list().length} плат для самостоятельной сборки. Цены, описания и документы к платам.`:BD0;
const meta=(k,v,attr='property')=>{let e=$(`meta[${attr}="${k}"]`);if(!e){e=document.createElement('meta');e.setAttribute(attr,k);document.head.append(e)}e.content=v};
let l=$('link[rel=canonical]');if(!l){l=document.createElement('link');l.rel='canonical';document.head.append(l)}l.href=u;
meta('description',d,'name');meta('og:title',document.title);meta('og:description',d);meta('og:url',u);meta('og:image',new URL(p?photo(p):'pcb.webp',document.baseURI).href);meta('twitter:card','summary_large_image','name')}
addEventListener('popstate',route);
addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey)return;const h=a.getAttribute('href');if(a.target||a.hasAttribute('download'))return;
if(h[0]==='#'&&h.length>1){e.preventDefault();const x=document.getElementById(h.slice(1));if(x&&x.offsetParent)x.scrollIntoView();else{history.pushState({},'',BASE+h);route()}return}
const u=new URL(h==='#'?BASE:a.href,document.baseURI);if(u.origin===location.origin&&u.pathname.startsWith(BASE)&&/^($|product\/|catalog\/|blog\/)/.test(u.pathname.slice(BASE.length))){e.preventDefault();history.pushState({},'',u.pathname);route();scrollTo(0,0)}});
function init(C){TG=C.telegram;PRICE=C.price;Object.assign(T.ru,C.ui);GD.push(...C.guides);
for(const e of document.querySelectorAll('*'))for(const[k,v]of Object.entries(e.dataset)){if(k==='t')e.textContent=C.texts[v];else if(k.startsWith('a'))e.setAttribute(k==='aAriaLabel'?'aria-label':k.slice(1).toLowerCase(),C.texts[v])}

}

// ---------- блог: занимает место товаров, меню слева остаётся ----------
function onBlog(){return location.pathname.slice(BASE.length).startsWith('blog/')}
function blogView(){const on=onBlog(),slug=location.pathname.slice(BASE.length).split('/')[1],p=on&&BLOG.find(x=>x.slug===slug),box=$('#blogbox');
box.hidden=!on;$('#grid').hidden=on;$('#catalog').hidden=!!p;for(const q of['#cnt','.sortw'])$(q).hidden=on;
let ld=$('#ldb');if(ld)ld.remove();if(!on){box.innerHTML='';return}
$('[data-i=h1]').textContent='Блог';
const date=x=>new Date(x.date).toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}),meta=x=>`<small>${date(x)} · ${x.min} мин чтения${x===p&&x.upd?' · обновлено '+date({date:x.upd}):''}${x===p?'<span id="views"></span>':''}</small>`;
const card=x=>`<article class="card bpost"><a href="blog/${x.slug}/"><img src="${esc(x.cover||'pcb.webp')}" alt="${esc(x.title)}" loading="lazy"></a><div class="b">${meta(x)}<h3><a href="blog/${x.slug}/">${esc(x.title)}</a></h3><a class="btn cta" href="blog/${x.slug}/">Читать</a></div></article>`;
const more=BLOG.filter(x=>x!==p).slice(0,2);
box.innerHTML=p?`<article class="post"><a class="back" href="blog/">← Все статьи</a><h1>${esc(p.title)}</h1>${meta(p)}${p.cover?`<img src="${esc(p.cover)}" alt="${esc(p.cover_alt||p.title)}">`:''}${p.html}${p.author?`<div class="author"><b>Автор: ${esc(p.author)}</b><br>${esc(p.author_about)}</div>`:''}</article>${more.length?`<h2>Другие статьи</h2><div class="bgrid">${more.map(card).join('')}</div>`:''}`:BLOG.length?`<div class="bgrid">${BLOG.map(card).join('')}</div>`:'<p>Статей пока нет.</p>';
countViews(p&&p.slug);
document.title=p?p.seo_title||`${p.title} | PedalCraft`:'Блог о сборке гитарных педалей | PedalCraft';
const d=p?p.seo_desc||p.ex.slice(0,160):'Статьи о сборке гитарных педалей, платах и пайке.',u=location.origin+BASE+(p?`blog/${p.slug}/`:'blog/');
$('link[rel=canonical]').href=u;$('meta[name=description]').content=d;
for(const[k,v]of[['title',document.title],['description',d],['url',u],['image',new URL(p&&p.cover||'pcb.webp',document.baseURI).href]])$(`meta[property="og:${k}"]`).content=v;
if(p){ld=document.createElement('script');ld.type='application/ld+json';ld.id='ldb';ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'BlogPosting',headline:p.title,datePublished:p.date,dateModified:p.upd||p.date,url:u,description:d,author:p.author?{'@type':'Person',name:p.author}:{'@type':'Organization',name:'PedalCraft'},publisher:{'@type':'Organization',name:'PedalCraft',logo:location.origin+BASE+'logo.jpg'},...(p.cover&&{image:p.cover})});document.head.append(ld)}}
// выбор в левом меню возвращает к товарам
for(const type of['click','change'])$('#side').addEventListener(type,e=>{if(onBlog()&&(type==='change'||e.target.closest('button,a'))){history.pushState({},'',BASE);route()}},true);

// прочтения: +1 после 20 секунд на видимой странице, не чаще раза в день из браузера; на сайте видны от 10
let viewSlug='',viewTimer=0,viewCount=0;
function paintViews(){const e=$('#views');if(e)e.textContent=viewCount>=10?` · прочтений: ${viewCount}`:''}
function countViews(slug){if(!pcStore.configured||navigator.webdriver)return;
if(slug===viewSlug)return paintViews();
clearInterval(viewTimer);viewSlug=slug||'';viewCount=0;if(!slug)return;
const ask=async hit=>{const n=await pcStore.request('/rest/v1/rpc/pc_view',{method:'POST',body:JSON.stringify({p_slug:slug,p_hit:hit})});if(slug===viewSlug){viewCount=Number(n);paintViews()}};
ask(false).catch(console.warn);
const key='pcv:'+slug,today=new Date().toDateString();let sec=0;
try{if(localStorage.getItem(key)===today)return}catch{}
viewTimer=setInterval(()=>{if(document.hidden||++sec<20)return;clearInterval(viewTimer);ask(true).then(()=>{try{localStorage.setItem(key,today)}catch{}}).catch(console.warn)},1000)}
