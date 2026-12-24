'use strict'
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const escapeHtml=x=>String(x??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]))
const h=escapeHtml
const paths={
grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
list:'M3 5h18v14H3z M3 10h18 M3 14.5h18 M9 5v14',
stats:'M4 20v-8m6 8V4m6 16V9m5 11v-5',
info:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 11v5m0-9v.4',
sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42',
moon:'M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z',
send:'M21 3 2 11l7 2 2 7 3-4 5 3Z M9 13l8-6-6 7 3 2',
calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18',
sliders:'M3 7h3m4 0h11M3 17h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
shield:'M12 2 3.8 5v6c0 5.2 4.5 9.3 8.2 11 4-2 8.2-5.8 8.2-11V5L12 2Zm0 5v5m0 3.7v.25',
pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
db:'M20 5.5c0 4.5-16 4.5-16 0s16-4.5 16 0ZM4 5.5v13c0 4.5 16 4.5 16 0v-13M4 12c0 4.5 16 4.5 16 0',
plus:'M5 12h14M12 5v14',minus:'M5 12h14',focus:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5',x:'M6 6l12 12M6 18 18 6',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',external:'M13 4h7v7m0-7L10 14m0-9H5v14h14v-5',sort:'M7 4v16m-4-4 4 4 4-4M17 20V4m-4 4 4-4 4 4',
pie:'M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z',line:'M2 14h5l4-10 3 16 3-9h5',layers:'m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6Zm6-3v15m6-12v15',folder:'M3 5h7l2 3h9v12H3Z'}
function ico(k){return '<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
$$('[data-icon]').forEach(x=>x.insertAdjacentHTML('afterbegin',ico(x.dataset.icon)))
const labels=['Взлом инфраструктуры','Утечка данных','Атака через подрядчика / supply chain','Шифровальщик','DDoS-атака','Ошибка конфигурации']
const short=t=>t===labels[2]?'Атака через подрядчика':t
const tones=['#2ddbb8','#649bff','#ae8aff','#f8b457','#fa718c','#61c9f3']
const color=t=>tones[labels.indexOf(t)]||tones[5],day=86400000,iso=t=>new Date(t).toISOString().slice(0,10),ru=s=>s.split('-').reverse().join('.')
const pct=(n,total)=>total?(100*n/total).toLocaleString('ru-RU',{maximumFractionDigits:1})+'%':'0%'
let today='2026-12-24',snapshotTime=''
const empty={r:'',s:'',t:'',geo:'',q:'',since:'',until:'',period:'all'}
let filters={...empty},all=[],data=[],page=0,asc=false,view='overview',listMap=false,trendMode='month',resizeMap,showAll=false
const titles={overview:'Мониторинг инцидентов ИБ',registry:'Реестр инцидентов',analytics:'Аналитика',about:'О проекте'}
const modal=$('#modal'),tip=$('#tip'),content=$('#content')
function periodBounds(f){
if(f.period==='own')return [f.since,f.until]
if(f.period==='month')return [today.slice(0,7)+'-01',today]
if(/^\d{4}$/.test(f.period))return [f.period+'-01-01',f.period===today.slice(0,4)?today:f.period+'-12-31']
if(f.period!=='all')return [iso(Date.parse(today)-(+f.period-1)*day),today]
return ['',today]
}
function selectRows(){
const [start,end]=periodBounds(filters),q=filters.q.trim().toLowerCase().replaceAll('ё','е')
return all.filter(i=>(!start||start<=i.date)&&(!end||i.date<=end)&&['r','s','t'].every(k=>!filters[k]||filters[k]===i[k])&&(!filters.geo||(filters.geo==='—'?!i.geo.length:i.geo.includes(filters.geo)))&&(!q||[i.n,i.s,i.f,i.t,...i.geo].join(' ').toLowerCase().replaceAll('ё','е').includes(q)))
}
function heading(t,icon,body=''){return '<div class="section"><h2>'+(icon?ico(icon):'')+t+'</h2>'+body+'</div>'}
function help(t){return '<button class="hint" data-tip="'+h(t)+'" aria-label="'+h(t)+'">'+ico('info')+'</button>'}
function spark(arr,idx){
const end=Date.parse(periodBounds(filters)[1]||today),start=Math.max(Date.parse(periodBounds(filters)[0]||'2025-01-01'),end-29*day)
let a=Array(Math.round((end-start)/day)+1).fill(0)
arr.forEach(i=>{let j=(Date.parse(i.date)-start)/day;if(j>=0&&j<a.length)a[j]++})
const count=Math.ceil(a.length/2),weights=Array.from({length:count},(_,i)=>(a[i*2]||0)+(a[i*2+1]||0));if(count===1)weights.push(weights[0])
const mx=Math.max(1,...weights),pts=weights.map((n,i)=>[i*120/(weights.length-1),43-38*n/mx])
let path='M'+pts[0].join(' ');pts.slice(1).forEach(([x,y],j)=>{let [px,py]=pts[j];path+=' C'+(px+(x-px)*.43)+' '+py+' '+(x-(x-px)*.43)+' '+y+' '+x+' '+y})
return '<svg class="spark" viewBox="0 0 120 50" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="sp'+idx+'" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity=".33"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="'+path+'V50H0Z" fill="url(#sp'+idx+')"/><path d="'+path+'" stroke="currentColor" stroke-width="2" fill="none" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>'
}
function kpis(){
return '<div class="kpis">'+[['Всего инцидентов','shield',data],['В России','pin',data.filter(x=>x.r==='Россия')],['За рубежом','globe',data.filter(x=>x.r==='Мир')],['Утечки данных','db',data.filter(x=>x.t===labels[1])]].map(([label,ic,arr],i)=>'<button class="panel kpi" data-kpi="'+i+'" style="--tone:'+tones[i]+'" data-tip="Открыть в реестре. Мини-график по два дня за последние 30 дней периода."><span class="kicon">'+ico(ic)+'</span><span class="klabel">'+label+'</span><strong>'+arr.length+'</strong>'+spark(arr,i)+'</button>').join('')+'</div>'
}
function countries(names,rows){
let pairs=names.map(n=>[n,rows.filter(x=>n==='—'?!x.geo.length:x.geo.includes(n)).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])
return '<div class="countries">'+pairs.map(([n,count])=>'<button data-country="'+h(n)+'">'+(n==='—'?'Без привязки':n)+'<b>'+count+'</b>'+ico('right')+'</button>').join('')+'</div>'
}
function mapBlock(){
const pinned=data.filter(x=>x.geo.length).length
return '<section class="panel map">'+heading('География инцидентов','', '<div class="switch"><button data-map="0" class="'+(!listMap?'sel':'')+'">Карта</button><button data-map="1" class="'+(listMap?'sel':'')+'">Список</button></div>')+
(listMap?'<div class="countrylist">'+countries([...Object.keys(pos),'—'],data)+'</div>':'<div class="stage"><div id="viewport"><div class="world"><canvas aria-hidden="true"></canvas></div></div><div class="zoom"><button id="zoomIn" aria-label="Приблизить">'+ico('plus')+'</button><button id="zoomOut" aria-label="Отдалить">'+ico('minus')+'</button><button id="zoomReset" aria-label="Исходный масштаб">'+ico('focus')+'</button></div>'+(!pinned?'<div class="overlay">Нет географической привязки</div>':'')+'</div>')+
'<div class="mapfoot"><div class="key"><i></i>1–2<i></i>3–7<i></i>8+</div><span>На карте '+pinned+' из '+data.length+' '+help('Метки объединяют близкие страны. Для каждой страны учтены все связанные записи. В общий итог каждая запись входит один раз.')+'</span></div></section>'
}
function donut(){
let segs='',legend='',a=-90
let pt=deg=>[100+84*Math.cos(deg*Math.PI/180),100+84*Math.sin(deg*Math.PI/180)].join(' ')
labels.forEach((t,i)=>{
let n=data.filter(r=>r.t===t).length,b=a+(data.length?360*n/data.length:0),gap=Math.min(1.05,(b-a)*.16)
if(n)segs+='<path data-type="'+i+'" data-tip="'+short(t)+' · '+n+' ('+pct(n,data.length)+')" d="M'+pt(a+gap)+' A84 84 0 '+(b-a-2*gap>180?1:0)+' 1 '+pt(b-gap)+'" stroke="'+tones[i]+'" fill="none" stroke-width="26"/>'
a=b;legend+='<button data-type="'+i+'" '+(!n?'disabled':'')+'><i style="background:'+tones[i]+'"></i><span>'+short(t)+'</span><b>'+n+'</b><small>'+pct(n,data.length)+'</small></button>'})
return '<section class="panel types">'+heading('Типы инцидентов','',help('Выберите сектор или строку, чтобы открыть соответствующие инциденты.'))+'<div class="ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="84" fill="none" stroke="var(--line)" stroke-width="26"/>'+segs+'</svg><div><strong>'+data.length+'</strong>Всего</div></div><div class="legend">'+legend+'</div></section>'
}
function trend(){
let [start,end]=periodBounds(filters);start=start||all.map(x=>x.date).sort()[0];end=end||today
let mode=trendMode, bins=[],mo=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек']
for(let dt=Date.parse(start);dt<=Date.parse(end);){
let d=new Date(dt),next=mode==='month'?Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1):dt+(mode==='week'?7:1)*day
let from=iso(dt),to=iso(Math.min(next-day,Date.parse(end))),n=data.filter(x=>x.date>=from&&x.date<=to).length
bins.push({from,to,n,l:mode==='month'?mo[d.getUTCMonth()]+' '+String(d.getUTCFullYear()).slice(-2):ru(from).slice(0,5)});dt=next
}
let peak=Math.max(4,...bins.map(x=>x.n)),step=peak<=12?Math.ceil(peak/4):5*Math.ceil(peak/20),width=Math.max(550,bins.length*10),interval=Math.max(1,Math.ceil(bins.length/8))
let pts=bins.map((b,i)=>[i*width/Math.max(1,bins.length-1),168-164*b.n/(step*4)])
let line='M'+pts.map(p=>p.join(' ')).join(' L')
let grid=Array.from({length:5},(_,i)=>'<div style="bottom:'+i*25+'%"><span>'+i*step+'</span></div>').join('')
let bits=bins.map((b,i)=>'<button aria-label="'+ru(b.from)+' — '+ru(b.to)+', записей '+b.n+'" data-from="'+b.from+'" data-to="'+b.to+'" data-tip="'+ru(b.from)+(b.to===b.from?'':' — '+ru(b.to))+' · '+b.n+'" style="left:'+100*pts[i][0]/width+'%;bottom:'+(168-pts[i][1])/164*100+'%;--bw:'+Math.max(9,Math.min(32,600/bins.length))+'px"><i></i></button>'+((bins.length-1-i)%interval===0?'<span class="xlabel" style="left:'+100*pts[i][0]/width+'%">'+b.l+'</span>':'')).join('')
return '<section class="panel trend">'+heading('Динамика инцидентов','','<label class="select small"><span>'+({day:'По дням',week:'По неделям',month:'По месяцам'})[mode]+'</span>'+ico('down')+'<select id="interval" aria-label="Группировка по времени">'+['month','week','day'].map((m,i)=>'<option value="'+m+'" '+(mode===m?'selected':'')+'>'+['По месяцам','По неделям','По дням'][i]+'</option>').join('')+'</select></label>')+'<div class="scroll"><div class="plot" style="min-width:'+Math.max(200,bins.length*9)+'px">'+grid+'<svg viewBox="0 4 '+width+' 164" preserveAspectRatio="none"><defs><linearGradient id="area" x2="0" y2="1"><stop stop-color="#20dcb6" stop-opacity=".33"/><stop offset="1" stop-color="#20dcb6" stop-opacity=".01"/></linearGradient></defs><path d="'+line+'V168H0Z" fill="url(#area)"/><path d="'+line+'" fill="none" stroke="var(--a)" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>'+bits+'</div></div></section>'
}
function sectors(){
let list=[...new Set(data.map(x=>x.s))].map(s=>[s,data.filter(x=>x.s===s).length]).sort((a,b)=>b[1]-a[1])
let full=showAll||view==='analytics'
return '<section class="panel sectors">'+heading('По отраслям','',list.length>5&&view!=='analytics'?'<button class="link" id="more">'+(full?'Свернуть':'Все отрасли')+'</button>':'')+'<div class="bars">'+list.slice(0,full?100:5).map(([s,n])=>'<button data-sector="'+h(s)+'"><span>'+h(s)+'</span><b>'+n+'</b><i><em style="width:'+100*n/list[0][1]+'%"></em></i></button>').join('')+'</div></section>'
}
function matrix(){
return '<section class="panel matrix">'+heading('Отрасли и типы инцидентов','',help('Нажмите на число для просмотра записей на пересечении отрасли и типа.'))+'<div class="scroll"><table><thead><tr><th>Отрасль</th>'+labels.map(t=>'<th>'+short(t)+'</th>').join('')+'</tr></thead><tbody>'+[...new Set(data.map(x=>x.s))].sort().map(s=>'<tr><td>'+h(s)+'</td>'+labels.map((t,i)=>{let n=data.filter(x=>x.s===s&&x.t===t).length;return '<td><button '+(!n?'disabled':'')+' data-type="'+i+'" data-sector="'+h(s)+'" style="background:rgba(38,205,172,'+(n?Math.min(.6,.09+n/24):0)+')">'+ (n||'—')+'</button></td>'}).join('')+'</tr>').join('')+'</tbody></table></div></section>'
}
const badge=x=>'<span class="badge" style="--tone:'+color(x.t)+'"><i></i>'+h(short(x.t))+'</span>'
const dateLabel=r=>r.id<=21&&r.date.endsWith('-01')?ru(r.date).slice(3):ru(r.date)
function pageTable(full){
const rows=data.slice().sort((a,b)=>(a.date.localeCompare(b.date)||a.id-b.id)*(asc&&full?1:-1)),pages=Math.ceil(rows.length/15)
if(page>=pages)page=0
let visible=full?rows.slice(page*15,page*15+15):rows.slice(0,6)
return '<section class="panel registry">'+heading(full?'Инциденты <span class="num">'+rows.length+'</span>':'Последние сообщения','',full?'<button class="link" id="sort">'+ico('sort')+(asc?'Сначала старые':'Сначала новые')+'</button>':'<button class="link" data-nav="registry">Весь реестр</button>')+
'<div class="tr th"><span>Дата</span><span>Организация или объект</span><span>Регион</span><span>Отрасль</span><span>Тип инцидента</span></div>'+
visible.map(x=>'<button class="tr" data-row="'+x.id+'"><time>'+dateLabel(x)+'</time><span class="org">'+h(x.n)+'</span><span class="reg">'+(x.r==='Мир'?'Мир':'Россия')+'</span><span class="sector">'+h(x.s)+'</span>'+badge(x)+ico('right')+'</button>').join('')+
(full?'<div class="pagi"><span>'+(page*15+1)+'–'+(page*15+visible.length)+' из '+rows.length+'</span><button class="action" data-page="-1" '+(!page?'disabled':'')+'>Назад</button><button class="action" data-page="1" '+(page+1>=pages?'disabled':'')+'>Далее</button></div>':'')+'</section>'
}
const about=()=>'<article class="panel about"><h2>Про100Без</h2><p>Здесь собраны публичные сообщения об инцидентах информационной безопасности в России и за рубежом. По состоянию на '+ru(today)+' журнал содержит '+all.length+' записей.</p><h3>Как читать статистику</h3><p>Единица учёта — запись журнала. Она может описывать отдельный эпизод, утечку у подрядчика или кампанию, затронувшую несколько организаций. Самостоятельные волны атак могут учитываться отдельно. Каждой записи присвоен один основной тип.</p><p>График показывает дату первого сообщения. В части архива известен только месяц, такие даты показаны без числа и в дневной статистике отнесены к началу месяца. Пропуски в наблюдениях и неполные периоды влияют на динамику. Нулевое значение означает отсутствие записей в журнале.</p><h3>География</h3><p>Категории «Россия» и «Мир» взяты из журнала. На карте показаны страны, упомянутые в описаниях объектов и последствий. Для статистики этого журнала Гонконг и Тайвань учитываются в категории «Китай». Если в записи упомянуты сразу несколько из этих мест, в итог по Китаю она входит один раз. Это не координаты атакующих. Одна запись может относиться к нескольким точкам. Соседние точки объединяются при уменьшении масштаба.</p><h3>Источники и проверка</h3><p>В карточках приведены сообщения компаний, регуляторов и СМИ. Заявления злоумышленников требуют независимого подтверждения. У '+all.filter(r=>!r.links.length).length+' архивных записей в журнале отсутствуют прямые ссылки. Основанием для выводов о частоте атак в экономике эта выборка служить не может.</p><h3>Обновление данных</h3><p>Сайт показывает данные последней успешной синхронизации с журналом. При ошибке обновления сохраняется предыдущая версия. Файл CSV содержит записи с учётом выбранных фильтров.</p><a class="link" href="https://t.me/Pro100Bez" target="_blank" rel="noopener noreferrer">Канал «Про100Без» в Telegram</a></article>'
function display(){
resizeMap=null;tip.hidden=true
view=Object.hasOwn(titles,location.hash.slice(1))?location.hash.slice(1):'overview'
$$('nav a').forEach(n=>{if(n.hash==='#'+view)n.setAttribute('aria-current','page');else n.removeAttribute('aria-current')})
$('#pageTitle').textContent=titles[view]
$('.actions').hidden=view==='about'
data=selectRows()
$('#period').value=filters.period
$('#dateText').innerHTML=ico('calendar')+(filters.period==='own'?ru(filters.since)+' – '+ru(filters.until):h($('#period').selectedOptions[0].textContent))
let fields=['r','geo','s','t','q'].filter(k=>filters[k]&&(k!=='q'||view!=='registry'))
$('#active').innerHTML=view==='about'?'':fields.map(k=>'<button class="chip" data-clear="'+k+'">'+h(filters[k]==='—'?'Без привязки':short(filters[k]))+ico('x')+'</button>').join('')+((fields.length||filters.period!=='all'||filters.q)?'<button class="link reset" data-reset>Сбросить всё</button>':'')
$('#export').disabled=!data.length
let search='<label class="search">'+ico('search')+'<input type="search" id="query" placeholder="Поиск по организации, отрасли или описанию" aria-label="Поиск по реестру" value="'+h(filters.q)+'"></label>'
if(view==='about'){content.innerHTML=about();return}
let no='<div class="panel blank"><h2>Записей не найдено</h2><p>Попробуйте другой период или измените фильтры.</p><button class="action" data-reset>Сбросить фильтры</button></div>'
if(view==='registry'){content.innerHTML=search+(data.length?pageTable(true):no);return}
if(!data.length){content.innerHTML=no;return}
let a='<div class="split">'+mapBlock()+donut()+'</div>',b='<div class="split">'+trend()+sectors()+'</div>'
content.innerHTML=kpis()+(view==='overview'?a+b+pageTable(false):b+matrix()+a)
if(!listMap)resizeMap=setupMap(data)
$('#interval').onchange=e=>{trendMode=e.target.value;display()}
if($('.plot'))$('.plot').parentElement.scrollLeft=99999
}
function showDialog(title,body){
tip.hidden=true;modal.innerHTML='<div class="dialogHead"><h2 id="modalHeading">'+h(title)+'</h2><button class="icon" aria-label="Закрыть" data-close>'+ico('x')+'</button></div>'+body
if(!modal.open)modal.showModal();modal.scrollTop=0
}
function showRow(id){
let r=all.find(x=>x.id===id)
showDialog('Карточка инцидента','<div class="detail"><div>'+badge(r)+'</div><h2>'+h(r.n)+'</h2><dl>'+[['Первое сообщение',dateLabel(r)],['Регион',r.r],['Страны',r.geo.join(', ')||'Нет привязки'],['Отрасль',r.s]].map(([k,v])=>'<dt>'+k+'</dt><dd>'+h(v)+'</dd>').join('')+'</dl><h3>Последствия</h3><p>'+h(r.f)+'</p><h3>Источники</h3>'+(r.links.length?r.links.map(l=>'<a class="source" href="'+h(l)+'" target="_blank" rel="noopener noreferrer">'+h(new URL(l).hostname.replace(/^www\./,''))+ico('external')+'</a>').join(''):'<p>В исходной записи нет прямой ссылки на публикацию.</p>')+'</div>')
}
function groupCountries(names,rows){showDialog('Страны',countries(names,rows))}
function openCountry(name){go({geo:name})}
function go(changes={},dest='registry'){
if(modal.open)modal.close();Object.assign(filters,changes);page=0
if(location.hash==='#'+dest)display();else location.hash=dest;window.scrollTo(0,0)
}
function filterDialog(custom=false){
function field(key,title,items,first='Все'){
return '<label>'+title+'<select name="'+key+'"><option value="">'+first+'</option>'+items.map(x=>'<option value="'+h(x)+'" '+(filters[key]===x?'selected':'')+'>'+h(x==='—'?'Без привязки':short(x))+'</option>').join('')+'</select></label>'
}
let [a,b]=periodBounds(filters),oldA=a||'2025-01-01',oldB=b||today
showDialog('Фильтры','<form id="filters"><div class="dates"><label>С даты<input name="since" type="date" min="2025-01-01" max="'+today+'" required value="'+oldA+'"></label><label>По дату<input name="until" type="date" min="2025-01-01" max="'+today+'" required value="'+oldB+'"></label></div>'+field('r','Регион',['Россия','Мир'],'Все регионы')+field('geo','Страна',[...Object.keys(pos).sort((a,b)=>a.localeCompare(b,'ru')),'—'])+field('s','Отрасль',[...new Set(all.map(x=>x.s))].sort())+field('t','Тип инцидента',labels)+'<label>Поиск<input type="search" placeholder="Компания или ключевое слово" name="q" value="'+h(filters.q)+'"></label><div class="formfoot"><button type="button" class="link" data-reset>Сбросить</button><button class="apply" type="submit">Применить</button></div></form>')
let f=$('#filters')
f.oninput=()=>{f.until.min=f.since.value||'2025-01-01';f.since.max=f.until.value||today}
f.onsubmit=e=>{e.preventDefault();let next=Object.fromEntries(new FormData(f));next.period=custom||next.since!==oldA||next.until!==oldB?'own':filters.period;Object.assign(filters,next);page=0;modal.close();display()}
}
function exportCsv(){
let quote=v=>'"'+String(v??'').replace(/^(?=[=+@\-\t\r])/,"'").replaceAll('"','""')+'"'
let payload=[['Дата публикации','Регион','Объект','Отрасль','Тип','Масштаб','Источники'],...data.map(x=>[dateLabel(x),x.r,x.n,x.s,x.t,x.f,x.links.join(' ')])].map(r=>r.map(quote).join(';')).join('\r\n')
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+payload],{type:'text/csv;charset=utf-8'}));a.download='Pro100Bez-'+today+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
function setTheme(theme){
document.documentElement.dataset.theme=theme
$('#theme').innerHTML=ico(theme==='dark'?'sun':'moon')
try{localStorage.setItem('appearance',theme)}catch{}
if($('#viewport'))paint($('.world'))
}
try{setTheme(localStorage.getItem('appearance')||'dark')}catch{setTheme('dark')}
$('#theme').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')
$('#period').onchange=e=>{if(e.target.value==='own'){e.target.value=filters.period;filterDialog(true)}else{filters.period=e.target.value;page=0;display()}}
$('#filter').onclick=()=>filterDialog()
$('#export').onclick=exportCsv
document.addEventListener('click',e=>{
let x=e.target.closest('button,[data-type],nav a')
if(!x){if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close();return}
tip.hidden=true
let d=x.dataset
if('close'in d){modal.close();return}
if('reset'in d){filters={...empty};page=0;modal.close();display();return}
if('kpi'in d){let i=+d.kpi;go(i===3?{t:labels[1]}:i?{r:i===1?'Россия':'Мир'}:{});return}
if(d.type!==undefined||d.sector){let f={};if(d.type!==undefined)f.t=labels[+d.type];if(d.sector)f.s=d.sector;go(f);return}
if(d.from){go({since:d.from,until:d.to,period:'own'});return}
if(d.country){openCountry(d.country);return}
if(d.nav){go({},d.nav);return}
if(d.row){showRow(+d.row);return}
if(d.clear){filters[d.clear]='';page=0;display()}
if(d.map!==undefined){listMap=!!+d.map;display()}
if(x.id==='sort'){asc=!asc;page=0;display()}
if(x.id==='more'){showAll=!showAll;display()}
if(d.page){page+=+d.page;display();$('.registry').scrollIntoView()}
})
content.addEventListener('input',e=>{if(e.target.id!=='query')return;let p=e.target.selectionStart;filters.q=e.target.value;page=0;display();$('#query').focus({preventScroll:true});$('#query').setSelectionRange(p,p)})
function tooltip(e){
let x=e.target.closest('[data-tip]');if(!x||modal.open){tip.hidden=true;return}
let r=x.getBoundingClientRect();tip.textContent=x.dataset.tip;tip.hidden=false
tip.style.left=Math.max(8,Math.min(window.innerWidth-tip.offsetWidth-8,r.left+r.width/2-tip.offsetWidth/2))+'px'
tip.style.top=(r.top-tip.offsetHeight>8?r.top-tip.offsetHeight-9:r.bottom+8)+'px'
}
document.addEventListener('pointerover',e=>{if(e.pointerType!=='touch')tooltip(e)})
document.addEventListener('focusin',tooltip)
document.addEventListener('focusout',()=>tip.hidden=true)
document.addEventListener('scroll',()=>tip.hidden=true,true)
document.addEventListener('pointerout',e=>{if(!e.relatedTarget)tip.hidden=true})
window.addEventListener('hashchange',()=>{if(modal.open)modal.close();page=0;display();window.scrollTo(0,0)})
window.addEventListener('resize',()=>{tip.hidden=true;resizeMap?.()})
const groupCountriesForStats=geo=>[...new Set(geo.map(name=>name==='Гонконг'||name==='Тайвань'?'Китай':name))]
fetch('./journal.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('journal');return r.json()}).then(({rows,day,checked})=>{
today=day
const fmt=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Yekaterinburg'})
snapshotTime=checked?new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Yekaterinburg'}).format(new Date(checked)):''
$('.asof').innerHTML='<i></i>Данные на '+fmt.format(new Date(day))+(checked?' · '+snapshotTime+' (Челябинск)':'')
$('footer span').textContent='© '+day.slice(0,4)+' Про100Без'
const menu=$('#period')
const month=new Intl.DateTimeFormat('ru-RU',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(day)).replace(/ г\.$/,'')
menu.add(new Option(month[0].toUpperCase()+month.slice(1),'month'),menu.options.length-1)
for(let year=Number(day.slice(0,4));year>=2025;year--)menu.add(new Option(year+' год',String(year)),menu.options.length-1)
all=rows.map(row=>({...row,geo:groupCountriesForStats(row.geo)}));display()}).catch(err=>{console.error(err);content.innerHTML='<div class="panel blank">Не удалось открыть журнал. Обновите страницу.</div>'})
