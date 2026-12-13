(() => {
'use strict'
const $ = id=>document.getElementById(id)
const icons = {
  github: '<path fill="currentColor" stroke="none" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2.15c-3.21.7-3.89-1.35-3.89-1.35-.53-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.11-.75.41-1.26.74-1.55-2.56-.3-5.25-1.28-5.25-5.7a4.45 4.45 0 0 1 1.19-3.09c-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.18-1.18 3.18-1.18.63 1.58.23 2.75.11 3.04a4.45 4.45 0 0 1 1.19 3.09c0 4.43-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .3.21.66.8.55A11.5 11.5 0 0 0 12 .7Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M7 14h1m3 0h1m3 0h1m-9 3h1m3 0h1"/>',
  bookmark:'<path d="M5 4.6A1.6 1.6 0 0 1 6.6 3h10.8A1.6 1.6 0 0 1 19 4.6V21l-7-4.7L5 21Z"/>',
  search:'<circle cx="10.5" cy="10.5" r="7.3"/><path d="m16 16 5 5"/>',
  down:'<path d="m6.5 9.5 5.5 5.4 5.5-5.4"/>',
  close:'<path d="m6 6 12 12m0-12L6 18"/>',
  filter:'<path d="M2 7h4m5 0h11M2 17h11m5 0h4"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.7M3 12h.7M3 19h.7" stroke-width="2.2"/>',
  book:'<path d="M12 6C9.3 3.9 6 3.5 2 4.5v14c4-1 7.3-.6 10 1.5 2.7-2.1 6-2.5 10-1.5v-14C18 3.5 14.7 3.9 12 6Zm0 0v14"/>',
  file:'<path d="M5 4a2 2 0 0 1 2-2h7l5 5v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM14 2v6h5M9 12h6m-6 4h4"/>',
  link:'<path d="m10 14 4-4m-4-3 2-2a5 5 0 0 1 7 7l-2 2m-3 3-2 2a5 5 0 0 1-7-7l2-2"/>',
  yarn:'<circle cx="10.6" cy="11.8" r="8.6"/><path d="M5.4 5.1q8.6 1.6 13 10M3.1 8.3q8.7 1.2 13 10M2 12q7.1 1.2 10.5 8M10.3 3.3q2.9 2.6 3.8 6.4M6 19l2.7-4.1m-5.1 1.3 1.9-3.1M10 20.4c6.2-.6 9.3 3.5 12-1.6"/>',
  fold:'<path d="m2 7 8.2 3.4L19 3l-2 8 5 1-10 8-4.5-9L2 7Zm8.2 3.4L12 20l5-9m-6.8-.6L17 11"/>',
  thread:'<path d="M5 4h14l-2 3v10l2 3H5l2-3V7L5 4Zm2 3h10M7 17h10M7 11l10-3M7 15l10-3M7 17l10-2M17 10q5 0 4 4"/>',
  blocks:'<path d="m3 7 9-4 9 4v10l-9 4-9-4V7Zm0 0 9 4 9-4m-9 4v10"/>',
  craft:'<path d="M12 3v18M3 12h18M5 5l14 14m0-14L5 19"/>'
}
function icon(name) {
  const t=document.createElement('template')
  t.innerHTML='<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'
  return t.content.firstChild
}
document.querySelectorAll('[data-icon]').forEach(el=>el.replaceWith(icon(el.dataset.icon)))
const make=(tag,cls,txt)=>{ const el=document.createElement(tag); if(cls)el.className=cls; if(txt)el.textContent=txt; return el }
const btn=(cls,txt,fn)=>{const el=make('button',cls,txt);el.onclick=fn;return el}
const press=(b,y)=>b.setAttribute('aria-pressed',String(y))
const storage={
  read(key,def){try{return localStorage.getItem('craft-ai:'+key)??def}catch{return def}},
  set(key,value){try{localStorage.setItem('craft-ai:'+key,value);return true}catch{return false}}
}
const {parse,rawURL,categories}=CraftLibrary
let collection=parse(window.craftSnapshot)
let cached
try{cached=parse(storage.read('papers',''));if(cached.time>=collection.time)collection=cached}catch{}
const saved=new Set()
try{JSON.parse(storage.read('saved','[]')).forEach(x=>saved.add(x))}catch{}
const params=new URLSearchParams(location.search)
const state={
  category:categories.includes(params.get('type'))?params.get('type'):'',
  saved:params.get('saved')==='1', q:(params.get('q')||'').slice(0,250),
  craft:params.get('craft')||'',year:params.get('year')||'',
  view:storage.read('view','grid')==='list'?'list':'grid'
}
const compact=matchMedia('(max-width: 590px), (min-width: 741px) and (max-width: 1000px)')
function searchLabel(){
  $('search').placeholder=compact.matches?'Search papers…':'Search papers, abstracts, or venues…'
}
searchLabel()
compact.addEventListener('change',searchLabel)
let matches=[], current=null, opener=null, pending=null, timer
const read=$('reader')
function toast(message){
  clearTimeout(timer)
  const node=$('toast')
  ;(read.open?read:document.body).append(node)
  node.hidden=false;node.textContent=message
  timer=setTimeout(()=>{node.hidden=true},2200)
}
function syncURL() {
  const url=new URL(location.href)
  for(const [key,value] of Object.entries({type:state.category,craft:state.craft,year:state.year,q:state.q,saved:state.saved?'1':''})){
    if(value)url.searchParams.set(key,value);else url.searchParams.delete(key)
  }
  if(url.href!==location.href)try{history.replaceState(null,'',url)}catch{}
}
function setOptions(key,label,values) {
  const el=$(key)
  el.replaceChildren(new Option(label,''))
  for(const v of values)el.add(new Option(v,v))
  if(!values.includes(state[key]))state[key]=''
  el.value=state[key]
}
function counts() {
  $('saved-total').textContent=collection.papers.filter(p=>saved.has(p.url)).length
  const visible=collection.papers.filter(p=>passesFilters(p,false))
  for(const el of $('categories').children){
    el.querySelector('.count').textContent=visible.filter(p=>!el.dataset.type||p.section===el.dataset.type).length
    press(el,el.dataset.type===state.category)
  }
  press($('saved'),state.saved)
}
function init() {
  const {papers,date}=collection
  $('updated').textContent='Updated '+date
  setOptions('craft','All crafts',[...new Set(papers.flatMap(p=>p.domains))].sort())
  setOptions('year','All years',[...new Set(papers.map(p=>p.year).filter(Boolean))].sort().reverse())
  $('search').value=state.q
  $('categories').replaceChildren()
  for(const type of ['',...categories]){
    const b=btn('tab',type||'All papers',()=>{state.category=type;render()})
    b.dataset.type=type;b.append(make('span','count'))
    $('categories').append(b)
  }
  render()
}
const crafts={'Crochet':['yarn','coral'],'Origami':['fold','green'],'Sewing':['thread','berry'],'Embroidery':['thread','berry'],'Patternmaking':['thread','purple'],'Machine knitting':['yarn','coral'],'Blocks':['blocks','gold'],'Knots':['yarn','purple'],'Weaving':['thread','gold'],'Multi-domain':['craft','purple']}
function tags(p) {
  const [name,color]=crafts[p.domains[0]]||['craft','green']
  const field=make('span','craft '+color,p.craft)
  field.prepend(icon(name));if(p.detail)field.title=p.detail
  const group=make('div','metadata')
  group.append(field,make('span','type',p.section))
  return group
}
function styleSave(b,p,full=false){
  const yes=saved.has(p.url)
  press(b,yes)
  b.setAttribute('aria-label',(yes?'Remove from saved papers: ':'Save paper: ')+p.title)
  b.title=yes?'Remove from saved papers':'Save paper'
  b.replaceChildren(icon('bookmark'))
  if(full)b.append(yes?'Saved':'Save')
}
function toggle(p,b){
  const removing=saved.has(p.url)
  if(removing)saved.delete(p.url);else saved.add(p.url)
  const ok=storage.set('saved',JSON.stringify([...saved]))
  const row=$('papers').children[matches.indexOf(p)]
  if(row)styleSave(row.querySelector('.save'),p)
  if(read.open)styleSave($('read-save'),p,true)
  counts()
  if(state.saved&&!read.open){
    const at=matches.indexOf(p);render()
    ;($('papers').children[Math.min(at,matches.length-1)]?.querySelector('.save')||$('saved')).focus({preventScroll:true})
  } else if(b)b.focus({preventScroll:true})
  toast(!ok?'Saved list available for this session only':removing?'Removed from saved papers':'Saved in this browser')
}
function card(p) {
  const row=make('article','paper')
  const title=make('h2')
  const link=make('a','paper-link',p.title)
  link.href=p.url;link.target='_blank';link.rel='noopener noreferrer';link.title='Open original paper in a new tab'
  title.append(link)
  const save=btn('icon-btn save','',()=>toggle(p,save));styleSave(save,p)
  const preview=make('p','excerpt',p.abstract)
  const bar=make('div','paper-foot')
  const venue=make('span','venue',p.venue);venue.prepend(icon('file'))
  const more=btn('more','Read abstract',()=>showPaper(p,more))
  more.prepend(icon('book'));more.setAttribute('aria-haspopup','dialog')
  more.setAttribute('aria-label','Read abstract for '+p.title)
  bar.append(venue,more)
  row.append(tags(p),save,title,preview,bar)
  return row
}
function selectView(view){
  state.view=view;press($('grid'),view==='grid');press($('list'),view==='list')
  $('papers').className=view
}
function passesFilters(p,includeCategory=true){
  return (!state.saved||saved.has(p.url))
    && (!includeCategory||!state.category||state.category===p.section)
    && (!state.craft||p.domains.includes(state.craft))
    && (!state.year||p.year===state.year)
    && state.q.trim().toLowerCase().split(/\s+/).every(t=>p.search.includes(t))
}
function render(){
  matches=collection.papers.filter(p=>passesFilters(p))
  const active=Boolean(state.q||state.year||state.craft||state.category||state.saved)
  $('meta').hidden=!active
  $('total').textContent=matches.length+(state.saved?' saved':'')+(matches.length===1?' paper':' papers')+(state.craft?' · '+state.craft:'')
  $('announcer').textContent=$('total').textContent
  counts()
  $('year').value=state.year;$('craft').value=state.craft
  $('clear').hidden=!state.q
  document.querySelector('.key').hidden=!!state.q
  for(const key of ['year','craft'])$(key).closest('.field').classList.toggle('chosen',!!state[key])
  $('papers').replaceChildren(...matches.map(card))
  $('empty').hidden=!!matches.length
  if(!matches.length){
    const fresh=state.saved&&Number($('saved-total').textContent)===0
    $('empty').querySelector('h2').textContent=fresh?'No saved papers yet':'No papers found'
    $('empty').querySelector('p').textContent=fresh?'Use the bookmark on any paper to save it in this browser.':'Try another search or clear the filters.'
  }
  selectView(state.view);syncURL()
}
function reset(){
  Object.assign(state,{category:'',craft:'',year:'',saved:false,q:''})
  $('search').value='';render();$('search').focus({preventScroll:true})
}
$('browse').onclick=reset;$('reset').onclick=reset
$('saved').onclick=()=>{state.saved=!state.saved;render()}
$('search').oninput=e=>{state.q=e.target.value;render()}
$('clear').onclick=()=>{$('search').value='';state.q='';render();$('search').focus()}
for(const key of ['craft','year'])$(key).onchange=e=>{state[key]=e.target.value;render()}
for(const key of ['list','grid'])$(key).onclick=()=>{selectView(key);storage.set('view',key)}
function showPaper(p,origin) {
  if(!p)return
  if(origin)opener=origin
  current=p
  const i=matches.indexOf(p)
  $('position').textContent='Paper '+(i+1)+' of '+matches.length
  $('read-tags').replaceChildren(...tags(p).childNodes)
  $('read-title').textContent=p.title
  $('read-venue').textContent=p.venue
  if(p.detail)$('read-venue').append(make('span','domain-note',p.detail))
  $('abstract').textContent=p.abstract
  $('source').href=p.url
  styleSave($('read-save'),p,true)
  $('prev').disabled=i<=0;$('next').disabled=i>=matches.length-1
  if(!read.open)read.showModal()
  $('read-body').scrollTop=0
  $('read-body').focus({preventScroll:true})
}
$('read-save').onclick=()=>toggle(current,$('read-save'))
$('dismiss').onclick=()=>read.close()
$('prev').onclick=()=>showPaper(matches[matches.indexOf(current)-1])
$('next').onclick=()=>showPaper(matches[matches.indexOf(current)+1])
$('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(current.url);toast('Paper link copied')}
  catch{const input=make('input','copy-fallback');input.readOnly=true;input.value=current.url;input.setAttribute('aria-label','Paper link');$('read-body').append(input);input.select();input.onblur=()=>input.remove()}
}
read.addEventListener('click',e=>{if(e.target===read)read.close()})
read.addEventListener('close',()=>{
  $('toast').hidden=true
  const previous=opener
  if(pending){collection=pending;pending=null;init()}
  else if(state.saved)render()
  if(previous?.isConnected)previous.focus({preventScroll:true})
  else ($('papers').querySelector('.more')||$('saved')).focus({preventScroll:true})
  opener=null;current=null
})
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select,textarea'))return
  if(!read.open&&e.key==='/'){e.preventDefault();$('search').focus()}
  if(read.open&&e.key==='ArrowLeft')$('prev').click()
  if(read.open&&e.key==='ArrowRight')$('next').click()
})
init()
async function refresh(){
  const ctrl=new AbortController()
  const timeout=setTimeout(()=>ctrl.abort(),7000)
  try{
    const resp=await fetch(rawURL,{signal:ctrl.signal,cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer'})
    if(!resp.ok)throw new Error('Unavailable')
    const md=await resp.text()
    const next=parse(md)
    if(next.time<collection.time)throw new Error('Stale')
    if(JSON.stringify(next)!==JSON.stringify(collection)){
      storage.set('papers',md)
      if(read.open)pending=next
      else{collection=next;init()}
    }
    $('sync').textContent='Synced with GitHub · Checked weekly'
  }catch{$('sync').textContent='Showing the saved collection from '+collection.date}
  finally{clearTimeout(timeout)}
}
refresh()
})()
