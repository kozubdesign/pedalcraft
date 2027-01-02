'use strict';
// Вкладка «Блог». Вход, token, api() и say() — общие с admin.js.
(()=>{
const $=id=>document.getElementById('b-'+id);let posts=[],cur=null,sure=false,loaded=false;
const F=['title','slug','summary','cover','body'];
const run=f=>async e=>{try{await f(e)}catch(err){say('Ошибка: '+err.message,true)}};
function show(p){cur=p;sure=false;$('del').textContent='Удалить статью';F.forEach(k=>$(k).value=p?p[k]:'');$('published').checked=!!p?.published;grow()}
async function load(id){posts=await api('/rest/v1/pc_posts?select=*&order=created_at.desc');let views={};try{for(const v of await api('/rest/v1/pc_post_views?select=*'))views[v.slug]=v.views}catch{say('Счётчик не включён: выполните setup-views.sql',true)}
$('list').replaceChildren(new Option('+ Новая статья',''),...posts.map(p=>new Option((p.published?'':'[черновик] ')+p.title+` — прочтений: ${views[p.slug]||0}`,p.id)));$('list').value=id||'';show(posts.find(p=>p.id==id))}
document.querySelector('[data-tab="blog"]').addEventListener('click',run(async()=>{if(!loaded){await load();loaded=true}}));
$('list').onchange=()=>show(posts.find(p=>p.id==$('list').value));
async function upload(file){say('Загрузка фото…');const img=await createImageBitmap(file),k=Math.min(1,1400/img.width),c=document.createElement('canvas');c.width=img.width*k;c.height=img.height*k;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);
const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.82)),path=`pedalcraft-media/blog/${crypto.randomUUID()}.jpg`;await api('/storage/v1/object/'+path,{method:'POST',body:blob,headers:{'Content-Type':'image/jpeg'}});say('Фото загружено. Не забудьте сохранить статью.');return window.PC_CONFIG.url.replace(/\/$/,'')+'/storage/v1/object/public/'+path}
$('cfile').onchange=run(async e=>{if(e.target.files[0])$('cover').value=await upload(e.target.files[0]);e.target.value=''});
$('bfile').onchange=run(async e=>{if(e.target.files[0]){const u=await upload(e.target.files[0]);$('body').setRangeText(`\n\n![Фото](${u})\n\n`);$('body').dispatchEvent(new Event('input'))}e.target.value=''});
$('save').onclick=run(async()=>{$('slug').value=slugify($('slug').value||$('title').value);const p=Object.fromEntries(F.map(k=>[k,$(k).value.trim()]));p.published=$('published').checked;if(!p.title||!/^[a-z0-9-]+$/.test(p.slug))return say('Заполните заголовок и адрес: латинские буквы, цифры и дефис.');
const [row]=await api('/rest/v1/pc_posts'+(cur?'?id=eq.'+cur.id:''),{method:cur?'PATCH':'POST',body:JSON.stringify(p),headers:{Prefer:'return=representation'}});await load(row.id);say('Сохранено. Чтобы обновить сайт, запустите в GitHub: Actions → Deploy → Run workflow.')});
$('del').onclick=run(async()=>{if(!cur)return;if(!sure){sure=true;$('del').textContent='Нажмите ещё раз, чтобы удалить';return}await api('/rest/v1/pc_posts?id=eq.'+cur.id,{method:'DELETE'});await load();say('Удалено.')});
// сообщения дублируются под кнопкой: строка статуса вверху страницы не видна из редактора
const note=document.createElement('p');note.setAttribute('role','status');note.style.fontWeight='600';$('save').after(note);
new MutationObserver(()=>{note.textContent=document.querySelector('#status').textContent}).observe(document.querySelector('#status'),{childList:true,characterData:true,subtree:true});
// адрес статьи из заголовка
const TR=Object.fromEntries('а:a,б:b,в:v,г:g,д:d,е:e,ё:e,ж:zh,з:z,и:i,й:y,к:k,л:l,м:m,н:n,о:o,п:p,р:r,с:s,т:t,у:u,ф:f,х:h,ц:ts,ч:ch,ш:sh,щ:sch,ъ:,ы:y,ь:,э:e,ю:yu,я:ya'.split(',').map(x=>x.split(':')));
const slugify=t=>[...t.toLowerCase()].map(c=>TR[c]??c).join('').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
$('save').type='button';

// поле растёт по высоте текста
const ta=$('body');
function grow(){const y=window.scrollY;ta.style.height='auto';ta.style.height=Math.max(360,ta.scrollHeight+4)+'px';window.scrollTo(0,y)}
ta.style.overflow='hidden';ta.addEventListener('input',grow);
document.querySelector('[data-tab="blog"]').addEventListener('click',()=>requestAnimationFrame(grow));
// панель кнопок
function put(text,from,to){const s=ta.selectionStart;ta.setRangeText(text,s,ta.selectionEnd,'end');if(from!==undefined)ta.setSelectionRange(s+from,s+to);ta.focus({preventScroll:true});grow()}
const sel=d=>ta.value.slice(ta.selectionStart,ta.selectionEnd)||d;
const wrap=(m,d)=>{const t=sel(d);put(m+t+m,m.length,m.length+t.length)};
const block=t=>{const b=ta.value.slice(0,ta.selectionStart);put((!b||b.endsWith('\n\n')?'':b.endsWith('\n')?'\n':'\n\n')+t+'\n\n')};
const lines=(f,d)=>block(sel(d).split('\n').map(f).join('\n'));
const ask=(q,f)=>()=>{const u=(window.prompt(q,'https://')||'').trim();if(/^https?:\/\/\S+$/.test(u))f(u)};
const bar=document.createElement('div');bar.style.cssText='position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:6px;padding:8px 0;background:#fff;color:#000';
for(const[name,fn]of[['H2',()=>lines(x=>'## '+x,'Подзаголовок')],['H3',()=>lines(x=>'### '+x,'Подзаголовок')],['Жирный',()=>wrap('**','текст')],['Курсив',()=>wrap('*','текст')],['Зачёркнутый',()=>wrap('~~','текст')],
['Ссылка',ask('Адрес ссылки',u=>put(`[${sel('ссылка')}](${u})`))],['• Список',()=>lines(x=>'- '+x,'Пункт')],['1. Список',()=>lines((x,i)=>`${i+1}. ${x}`,'Пункт')],['Цитата',()=>lines(x=>'> '+x,'Цитата')],
['Таблица',()=>block('| Деталь | Номинал |\n|---|---|\n| R1 | 10 кОм |')],['Видео',ask('Ссылка на YouTube или Rutube',u=>block(u))],['Линия',()=>block('---')],['Фото',()=>$('bfile').click()]]){
const b=document.createElement('button');b.type='button';b.textContent=name;b.style.cssText='width:auto;margin:0;padding:6px 10px';b.onclick=fn;bar.append(b)}
(ta.closest('label')||ta).before(bar);

})();
