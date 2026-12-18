'use strict';
/* ================= utils ================= */
const $=(s,r=document)=>r.querySelector(s);
function h(tag,p,...kids){const e=document.createElement(tag);for(const k in(p||{})){const v=p[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k==='value')e.value=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else e.setAttribute(k,v===true?'':v)}kids.flat().forEach(c=>{if(c!=null&&c!==false)e.append(c.nodeType?c:document.createTextNode(c))});return e}
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const nice=s=>(s||'').replace(/_/g,' ');
const fmtSize=n=>{if(!n)return'—';const u=['B','KB','MB','GB'];let i=0;while(n>=1024&&i<3){n/=1024;i++}return n.toFixed(i?1:0)+' '+u[i]};

/* ================= i18n ================= */
const L={en:{home:'Home',search:'Search',library:'Your Library',settings:'Settings',latest:'Latest',popular:'Popular',top:'Top rated',random:'Random',all:'All',safe:'Safe',sensitive:'Sensitive',questionable:'Questionable',explicit:'Explicit',
gM:'Good morning',gA:'Good afternoon',gE:'Good evening',gN:'Good night',ph:'What do you want to see?',browse:'Browse all',recent:'Recent searches',clear:'Clear',loadMore:'Load more',shuffle:'Shuffle',post:'Post',unknown:'Unknown artist',
noRes:'No results. Try other tags or another rating.',errLoad:'Couldn’t load',rate:'Danbooru is limiting requests. Try again in a moment.',authErr:'Danbooru rejected your login. Check Settings.',tagLim:'Without an account Danbooru allows 2 tags per search. Add your login in Settings.',offline:'You’re offline. Your saved images are in Your Library.',retry:'Try again',because:'Because you liked',
details:'Details',tags:'Tags',upNext:'Up next',slideshow:'Slideshow',stop:'Stop',addCol:'Add to collection',newCol:'New collection',colName:'Collection name',create:'Create',delCol:'Delete collection',
dims:'Dimensions',file:'File',rating:'Rating',score:'Score',favs:'Favorites',posted:'Posted',character:'Character',series:'Series',viewing:'Viewing from',
liked:'Liked',downloads:'Downloads',emptyLiked:'Tap the heart on an image to keep it here.',emptyDl:'Images you download show up here.',emptyCol:'This collection is empty.',downloaded:'Downloaded',
dlStart:'Downloading original…',dlDone:'Saved to downloads',dlOpen:'Opened original. Long-press to save',saveReady:'Original is ready',saveBtn:'Save',copied:'Link copied',noMore:'No more images',
nsfw:'Show NSFW',nsfwSub:'Questionable and explicit ratings. 18+ only.',blur:'Blur NSFW covers',blurSub:'Tap a cover to see it clearly.',priv:'Hide when in background',privSub:'Covers the screen in the app switcher.',lock:'App lock',lockSub:'Ask for a PIN when opening the app.',
account:'Danbooru account',accountSub:'Optional. Lifts the 2-tag search limit.',user:'Username',key:'API key',black:'Hidden tags',blackSub:'Space-separated tags you never want to see.',lang:'Language',
clearLiked:'Clear liked images',clearDl:'Clear download history',clearCache:'Clear offline images',cleared:'Cleared',sure:'Are you sure?',minors:'Images tagged as depicting minors are always hidden.',
adults:'Adults only',adultsP:'This shows explicit drawn artwork. Confirm you are 18 or older and that viewing it is legal where you live.',cancel:'Cancel',im18:'I’m 18+',
pinNew:'Choose a 4-digit PIN',pinConfirm:'Confirm your PIN',pinEnter:'Enter your PIN',pinWrong:'Wrong PIN',pinMismatch:'PINs didn’t match. Try again',pinOff:'Enter PIN to turn off',pinOn:'App lock on',pinOffd:'App lock off',pinNoCrypto:'App lock needs a secure (https) connection',
update:'A new version is ready',updateBtn:'Update',online:'Back online'},
fa:{home:'خانه',search:'جستجو',library:'کتابخانه',settings:'تنظیمات',latest:'جدیدترین',popular:'محبوب',top:'امتیاز بالا',random:'تصادفی',all:'همه',safe:'امن',sensitive:'حساس',questionable:'مشکوک',explicit:'صریح',
gM:'صبح بخیر',gA:'عصر بخیر',gE:'شب بخیر',gN:'شب بخیر',ph:'دنبال چی می‌گردی؟',browse:'مرور همه',recent:'جستجوهای اخیر',clear:'پاک کردن',loadMore:'بارگذاری بیشتر',shuffle:'پخش تصادفی',post:'پست',unknown:'هنرمند نامشخص',
noRes:'نتیجه‌ای نبود. تگ یا رتبه دیگری امتحان کن.',errLoad:'بارگذاری نشد',rate:'دنبورو درخواست‌ها را محدود کرده. کمی بعد دوباره امتحان کن.',authErr:'دنبورو ورود شما را نپذیرفت. تنظیمات را چک کن.',tagLim:'بدون حساب، دنبورو فقط ۲ تگ در هر جستجو اجازه می‌دهد. در تنظیمات وارد شو.',offline:'آفلاین هستی. تصاویر ذخیره‌شده در کتابخانه‌ات هستند.',retry:'تلاش دوباره',because:'چون پسندیدی',
details:'جزئیات',tags:'تگ‌ها',upNext:'بعدی',slideshow:'اسلایدشو',stop:'توقف',addCol:'افزودن به مجموعه',newCol:'مجموعه جدید',colName:'نام مجموعه',create:'ساخت',delCol:'حذف مجموعه',
dims:'ابعاد',file:'فایل',rating:'رتبه',score:'امتیاز',favs:'علاقه‌مندی‌ها',posted:'زمان انتشار',character:'شخصیت',series:'سری',viewing:'نمایش از',
liked:'پسندیده‌ها',downloads:'دانلودها',emptyLiked:'روی قلب یک تصویر بزن تا اینجا بماند.',emptyDl:'تصاویری که دانلود کنی اینجا نشان داده می‌شود.',emptyCol:'این مجموعه خالی است.',downloaded:'دانلود شده',
dlStart:'در حال دانلود فایل اصلی…',dlDone:'در دانلودها ذخیره شد',dlOpen:'فایل اصلی باز شد. برای ذخیره نگه دار',saveReady:'فایل اصلی آماده است',saveBtn:'ذخیره',copied:'لینک کپی شد',noMore:'تصویر دیگری نیست',
nsfw:'نمایش NSFW',nsfwSub:'رتبه‌های مشکوک و صریح. فقط ۱۸+.',blur:'محو کردن کاورهای NSFW',blurSub:'برای دیدن واضح روی کاور بزن.',priv:'پنهان در پس‌زمینه',privSub:'صفحه را در تعویض برنامه می‌پوشاند.',lock:'قفل برنامه',lockSub:'هنگام باز کردن برنامه پین بخواه.',
account:'حساب دنبورو',accountSub:'اختیاری. محدودیت ۲ تگ را برمی‌دارد.',user:'نام کاربری',key:'کلید API',black:'تگ‌های پنهان',blackSub:'تگ‌هایی که نمی‌خواهی ببینی، با فاصله جدا کن.',lang:'زبان',
clearLiked:'پاک کردن پسندیده‌ها',clearDl:'پاک کردن تاریخچه دانلود',clearCache:'پاک کردن تصاویر آفلاین',cleared:'پاک شد',sure:'مطمئنی؟',minors:'تصاویر برچسب‌خورده به‌عنوان کودک همیشه پنهان هستند.',
adults:'فقط بزرگسالان',adultsP:'این گزینه آثار نقاشی صریح نشان می‌دهد. تأیید کن که ۱۸ سال یا بیشتر داری و دیدنش در محل زندگی‌ات قانونی است.',cancel:'لغو',im18:'۱۸+ هستم',
pinNew:'یک پین ۴ رقمی انتخاب کن',pinConfirm:'پین را تکرار کن',pinEnter:'پین را وارد کن',pinWrong:'پین اشتباه است',pinMismatch:'پین‌ها یکی نبودند. دوباره',pinOff:'برای خاموش کردن پین را وارد کن',pinOn:'قفل روشن شد',pinOffd:'قفل خاموش شد',pinNoCrypto:'قفل برنامه به اتصال امن (https) نیاز دارد',
update:'نسخه جدید آماده است',updateBtn:'به‌روزرسانی',online:'دوباره آنلاین شدی'}};
const cfg=Object.assign({nsfw:false,blur:true,priv:true,user:'',key:'',black:'',lang:/^fa/.test(navigator.language)?'fa':'en',pinHash:'',salt:''},LS.get('nf_cfg',{}));
const t=k=>(L[cfg.lang]&&L[cfg.lang][k])||L.en[k]||k;
document.documentElement.lang=cfg.lang;document.documentElement.dir=cfg.lang==='fa'?'rtl':'ltr';
const saveCfg=()=>LS.set('nf_cfg',cfg);
const fmtDate=x=>x?new Date(x).toLocaleString(cfg.lang==='fa'?'fa-IR-u-ca-persian':undefined):'—';
const rLabel=()=>({g:t('safe'),s:t('sensitive'),q:t('questionable'),e:t('explicit')});

/* ================= storage (IndexedDB) ================= */
const DB={db:null,async open(){try{await new Promise((res,rej)=>{const r=indexedDB.open('nightfall',1);r.onupgradeneeded=()=>['favs','dls','cols'].forEach(n=>r.result.createObjectStore(n,{keyPath:'id'}));r.onsuccess=()=>{DB.db=r.result;res()};r.onerror=()=>rej(r.error)})}catch{DB.db=null}},
 all(n){return new Promise(res=>{if(!DB.db)return res([]);try{const q=DB.db.transaction(n).objectStore(n).getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>res([])}catch{res([])}})},
 put(n,v){try{DB.db&&DB.db.transaction(n,'readwrite').objectStore(n).put(v)}catch{}},
 del(n,id){try{DB.db&&DB.db.transaction(n,'readwrite').objectStore(n).delete(id)}catch{}},
 clear(n){try{DB.db&&DB.db.transaction(n,'readwrite').objectStore(n).clear()}catch{}}};
let favs=[],dls=[],cols=[];
const isFav=p=>favs.some(x=>x.id===p.id);

/* ================= API ================= */
const API='https://danbooru.donmai.us';
const ONLY='id,rating,file_url,large_file_url,preview_file_url,variants,image_width,image_height,file_size,file_ext,tag_string,tag_string_general,tag_string_artist,tag_string_copyright,tag_string_character,score,fav_count,created_at';
let queryAuth=false;
async function api(path,params,signal){
 const auth=cfg.user&&cfg.key;
 for(let n=0;;n++){
  let r;
  try{
   if(auth&&!queryAuth){let tok='';try{tok=btoa(cfg.user+':'+cfg.key)}catch{queryAuth=true}
    if(!queryAuth)r=await fetch(API+path+'?'+new URLSearchParams(params),{signal,headers:{Authorization:'Basic '+tok}})}
   if(!r){const q=Object.assign({},params);if(auth){q.login=cfg.user;q.api_key=cfg.key}r=await fetch(API+path+'?'+new URLSearchParams(q),{signal})}
  }catch(e){
   if(e.name==='AbortError')throw e;
   if(auth&&!queryAuth){queryAuth=true;continue}
   const er=new Error(navigator.onLine?t('errLoad'):t('offline'));er.offline=!navigator.onLine;throw er}
  if(r.status===429||r.status===503){if(n<3){await sleep(900*2**n);continue}throw new Error(t('rate'))}
  if(r.status===401||r.status===403)throw new Error(t('authErr'));
  if(r.status===422)throw new Error(t('tagLim'));
  if(!r.ok)throw new Error(t('errLoad')+' (HTTP '+r.status+')');
  return r.json();
 }
}

/* ================= filtering & queries ================= */
// Content tagged as depicting minors is always dropped. Not configurable.
const BLOCK=/(^| )(loli|shota|toddlercon|child|toddler|baby|infant|prepubescent|underage|lolicon|shotacon|young_girl|young_boy)( |$)/;
const EXT=/^(jpg|jpeg|png|gif|webp)$/;
function okPost(x){
 if(!x.file_url||!EXT.test(x.file_ext||'')||BLOCK.test(x.tag_string||''))return false;
 if(!cfg.nsfw&&x.rating!=='g'&&x.rating!=='s')return false;
 const bl=cfg.black.toLowerCase().split(/\s+/).filter(Boolean);
 if(bl.length){const tg=(' '+x.tag_string+' ');if(bl.some(b=>tg.includes(' '+b+' ')))return false}
 return true;
}
let rating='all';
const ratingTag=()=>rating==='all'?(cfg.nsfw?'':'rating:g,s'):'rating:'+rating;
function buildTags(v){
 const a=[ratingTag()];
 if(v.name==='search')a.push(...(v.query||'').trim().split(/\s+/).filter(Boolean));
 else a.push({new:'',popular:'order:rank',top:'order:score',random:'order:random'}[v.sort]);
 return a.filter(Boolean).join(' ');
}
function slim(p){return{id:p.id,rating:p.rating,file_url:p.file_url,large_file_url:p.large_file_url,preview_file_url:p.preview_file_url,variants:p.variants,image_width:p.image_width,image_height:p.image_height,file_size:p.file_size,file_ext:p.file_ext,tag_string:p.tag_string,tag_string_general:p.tag_string_general,tag_string_artist:p.tag_string_artist,tag_string_character:p.tag_string_character,tag_string_copyright:p.tag_string_copyright,score:p.score,fav_count:p.fav_count,created_at:p.created_at}}
const vurl=(p,ty)=>{const v=(p.variants||[]).find(v=>v.type===ty);return v&&v.url};
const cardImg=p=>vurl(p,'360x360')||p.preview_file_url||p.file_url;
const bigImg=p=>vurl(p,'720x720')||(p.large_file_url&&p.large_file_url!==p.file_url?p.large_file_url:p.file_url);
const artist=p=>nice((p.tag_string_artist||'').split(' ')[0])||t('unknown');

/* ================= icons ================= */
const I={heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z"/></svg>',dl:'<svg viewBox="0 0 24 24"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg>',back:'<svg class="flip" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',play:'<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',pause:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',shuf:'<svg viewBox="0 0 24 24"><path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',prev:'<svg viewBox="0 0 24 24"><path d="M19 5L9 12l10 7zM5 5v14"/></svg>',next:'<svg viewBox="0 0 24 24"><path d="M5 5l10 7-10 7zM19 5v14"/></svg>',share:'<svg viewBox="0 0 24 24"><path d="M12 16V3M7 8l5-5 5 5M5 13v7h14v-7"/></svg>',ext:'<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',down:'<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',check:'<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>'};

/* ================= feedback ================= */
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2400)}
function snack(msg,label,fn){const s=$('#snack');s.replaceChildren(h('span',{},msg),h('button',{onclick:()=>{s.classList.add('hidden');fn()}},label));s.classList.remove('hidden')}

/* ================= navigation: tabs, overlays, history ================= */
const views={};let cur=null;const scrollPos={};const ov=[];
const TINT={home:'#2b3a67',search:'#3a2a52',library:'#3d2f1f',settings:'#2a2a2a'};
function pushOv(n){ov.push(n);history.pushState({tab:cur,d:ov.length},'')}
function popOv(n){if(ov.includes(n))history.back()}
function closeTop(){const n=ov.pop();if(n==='player')hidePlayer();else if(n==='zoom')hideZoom();else if(n==='sheet')hideSheet()}
function closeAll(cb){if(!ov.length)return cb();history.go(-ov.length);setTimeout(cb,80)}
addEventListener('popstate',e=>{const s=e.state||{tab:'home',d:0};while(ov.length>(s.d||0))closeTop();if(!ov.length&&s.tab&&s.tab!==cur)show(s.tab)});
function go(name){
 if(ov.length)return;
 if(name===cur&&!views[name].stale){const v=views[name];if(scrollY>8)scrollTo({top:0,behavior:'smooth'});else if(v&&(name==='home'||name==='search'))load(v,true);return}
 history.pushState({tab:name,d:0},'');show(name);
}
function show(name){
 if(cur)scrollPos[cur]=scrollY;
 cur=name;document.documentElement.style.setProperty('--tint',TINT[name]);
 for(const k in views)views[k].el.classList.toggle('hidden',k!==name);
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.t===name));
 const v=views[name];
 if(name==='home'){if(v.stale){v.stale=false;renderHome(v)}else head(v,greet())}
 else if(name==='search'){if(v.stale){v.stale=false;renderSearch(v)}}
 else if(name==='library')renderLibrary(v);else renderSettings(v);
 scrollTo(0,scrollPos[name]||0);
}
function staleAll(){for(const k in views)views[k].stale=true}

/* ================= views ================= */
function makeView(name,extra){
 const v=Object.assign({name,posts:[],pg:1,loading:false,gen:0,ctl:null,stale:true,sort:'new',query:''},extra);
 v.head=h('div',{class:'hd'});v.chips=h('div');v.rchips=h('div');v.top=h('div');v.grid=h('div',{class:'grid'});v.list=h('div');
 v.more=h('button',{class:'more hidden',onclick:()=>load(v,false)},t('loadMore'));
 v.el=h('section',{class:'view hidden'},v.head,v.chips,v.rchips,v.top,v.grid,v.list,v.more);
 $('#main').append(v.el);views[name]=v;return v;
}
const greet=()=>{const x=new Date().getHours();return t(x<5?'gN':x<12?'gM':x<18?'gA':'gE')};
function head(v,title,back){
 v.head.replaceChildren(back?h('button',{class:'ic',html:I.back,onclick:()=>history.back(),'aria-label':'Back'}):h('button',{class:'av','aria-label':t('settings'),onclick:()=>go('settings')},'N'),h('h1',{},title));
}
function chipRow(items,val,fn,sm){return h('div',{class:'chips'+(sm?' sm':'')},items.map(([k,l])=>h('button',{class:'chip'+(val===k?' on':''),onclick:()=>fn(k)},l)))}
function ratingChips(v){
 const R=[['all',t('all')],['g',t('safe')],['s',t('sensitive')],['q',t('questionable')],['e',t('explicit')]];
 const items=cfg.nsfw?R:R.slice(0,3);if(!items.some(x=>x[0]===rating))rating='all';
 v.rchips.replaceChildren(chipRow(items,rating,k=>{rating=k;staleAll();v.stale=false;ratingChips(v);if(v.name==='home'||v.query)load(v,true)},true));
}
function skeleton(v){v.grid.replaceChildren(...Array.from({length:8},()=>h('div',{},h('div',{class:'cover sk'}),h('div',{class:'sk l1'}),h('div',{class:'sk l2'}))))}
async function load(v,reset){
 if(!reset&&v.loading)return;
 if(reset){if(v.ctl)v.ctl.abort();v.pg=1;v.posts=[];v.list.replaceChildren();v.top.replaceChildren();skeleton(v);v.more.classList.add('hidden')}
 const my=++v.gen;v.ctl=new AbortController();v.loading=true;v.more.disabled=true;
 if(reset&&v.name==='home'){if(v.sort==='random')v.top.append(h('button',{class:'shuf',onclick:()=>{scrollTo({top:0,behavior:'smooth'});load(v,true)}},t('shuffle')));else if(v.sort==='new')reco(v)}
 try{
  const raw=await api('/posts.json',{limit:24,page:v.pg,tags:buildTags(v),only:ONLY},v.ctl.signal);
  if(my!==v.gen)return;
  const ok=raw.filter(okPost);
  if(v.pg===1)v.grid.replaceChildren();
  v.posts=v.posts.concat(ok);ok.forEach(p=>v.grid.append(card(p,v)));
  v.list.replaceChildren(v.posts.length?'':h('div',{class:'msg'},t('noRes')));
  v.more.classList.toggle('hidden',raw.length<24||(v.name==='home'&&v.sort==='random'));
  v.pg++;
 }catch(e){
  if(e.name==='AbortError'||my!==v.gen)return;
  v.grid.replaceChildren();
  v.list.replaceChildren(h('div',{class:'msg'},e.message,h('br'),h('button',{class:'chip',onclick:()=>load(v,true)},t('retry')),' ',e.offline&&favs.length?h('button',{class:'chip',onclick:()=>go('library')},t('library')):null));
 }finally{if(my===v.gen){v.loading=false;v.more.disabled=false;endPull()}}
}
/* personalised shelf from tags in liked images */
const STOP=new Set('solo 1girl 1boy 2girls multiple_girls looking_at_viewer highres absurdres simple_background white_background long_hair short_hair breasts blush smile open_mouth bad_id translated commentary commentary_request english_commentary artist_name signature watermark tagme original hair_ornament bangs'.split(' '));
const recoCache={};
async function reco(v){
 if(favs.length<3)return;const freq={};
 favs.slice(0,60).forEach(p=>(p.tag_string||'').split(' ').forEach(x=>{if(x&&!STOP.has(x)&&!/[:()]/.test(x)&&!BLOCK.test(' '+x+' '))freq[x]=(freq[x]||0)+1}));
 const best=Object.entries(freq).sort((a,b)=>b[1]-a[1])[0];if(!best||best[1]<2)return;
 const tag=best[0],key=tag+rating+cfg.nsfw,my=v.gen;let list=recoCache[key];
 try{if(!list||Date.now()-list.at>6e5){const raw=await api('/posts.json',{limit:14,tags:[ratingTag(),tag].filter(Boolean).join(' '),only:ONLY});list=recoCache[key]={at:Date.now(),posts:raw.filter(okPost)}}}catch{return}
 if(my!==v.gen||!list.posts.length)return;
 v.top.prepend(h('div',{},h('div',{class:'sec'},t('because')+' '+nice(tag)),h('div',{class:'shelf'},list.posts.map(p=>h('div',{},cover(p,list.posts,null),h('div',{class:'t',style:'margin-top:6px'},h('b',{},'#'+p.id)))))));
}

/* ---- home / search / library / settings ---- */
function renderHome(v){head(v,greet());v.chips.replaceChildren(chipRow([['new',t('latest')],['popular',t('popular')],['top',t('top')],['random',t('random')]],v.sort,k=>{v.sort=k;renderHome(v)}));ratingChips(v);load(v,true)}
const CATC={1:'#ff8a8b',3:'#c797ff',4:'#35c64a',5:'#ead084',0:'#e0e0e0'};
const recent=()=>LS.get('nf_recent',[]);
function addRecent(q){if(!q)return;LS.set('nf_recent',[q,...recent().filter(x=>x!==q)].slice(0,10))}
const BROWSE=[['landscape','#1e3264'],['cat','#e8115b'],['night','#8d67ab'],['blue_eyes','#148a08'],['solo','#dc148c'],['scenery','#477d95'],['flower','#ba5d07'],['sky','#503750'],['city','#e13300'],['sword','#7d4b32'],['rain','#0d73ec'],['snow','#608108']];
function renderSearch(v){
 head(v,t('search'));if(v.ctl)v.ctl.abort();
 const inp=h('input',{type:'search',placeholder:t('ph'),autocapitalize:'off',autocorrect:'off',enterkeyhint:'search',value:v.query});
 const sug=h('div',{class:'sug hidden'});let tm;
 const submit=()=>{v.query=inp.value.trim();addRecent(v.query);renderSearch(v)};
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();inp.blur();submit()}});
 inp.addEventListener('input',()=>{clearTimeout(tm);const parts=inp.value.split(/\s+/),last=parts[parts.length-1],pre=last.startsWith('-')?'-':'',tok=last.replace(/^-/,'');
  if(tok.length<2){sug.classList.add('hidden');return}
  tm=setTimeout(async()=>{try{const r=await api('/autocomplete.json',{'search[query]':tok,'search[type]':'tag_query',limit:8});if(inp.value.split(/\s+/).pop().replace(/^-/,'')!==tok)return;
   sug.replaceChildren(...r.slice(0,8).map(s=>h('button',{class:'sg',onclick:()=>{parts[parts.length-1]=pre+s.value;inp.value=parts.join(' ')+' ';sug.classList.add('hidden');inp.focus()}},h('i',{style:'background:'+(CATC[s.category]||CATC[0])}),nice(s.label||s.value),h('em',{},s.post_count||''))));
   sug.classList.toggle('hidden',!r.length)}catch{}},220)});
 v.chips.replaceChildren(h('div',{class:'pill'},h('span',{html:I.search}),inp,v.query?h('button',{class:'ic',html:I.x,onclick:()=>{v.query='';renderSearch(v)}}):null),sug,h('div',{style:'height:14px'}));
 v.rchips.replaceChildren();v.top.replaceChildren();v.grid.replaceChildren();v.list.replaceChildren();v.more.classList.add('hidden');
 if(v.query){ratingChips(v);load(v,true);return}
 const rc=recent();
 if(rc.length)v.top.append(h('div',{class:'sec'},t('recent')),h('div',{class:'chips',style:'flex-wrap:wrap;overflow:visible'},rc.map(q=>h('button',{class:'chip',onclick:()=>{v.query=q;renderSearch(v)}},q)),h('button',{class:'chip',onclick:()=>{LS.set('nf_recent',[]);renderSearch(v)}},t('clear'))));
 v.top.append(h('div',{class:'sec'},t('browse')),h('div',{class:'tiles'},BROWSE.map(([k,c])=>h('button',{class:'tile',style:'background:'+c,onclick:()=>{v.query=k;addRecent(k);renderSearch(v)}},nice(k)))));
}
let libTab='liked';
function renderLibrary(v){
 head(v,t('library'));v.top.replaceChildren();v.grid.replaceChildren();v.rchips.replaceChildren();v.more.classList.add('hidden');
 if(libTab!=='liked'&&libTab!=='dl'&&!cols.some(c=>c.id===libTab))libTab='liked';
 v.chips.replaceChildren(h('div',{class:'chips'},
  h('button',{class:'chip'+(libTab==='liked'?' on':''),onclick:()=>{libTab='liked';renderLibrary(v)}},t('liked')+' ('+favs.length+')'),
  h('button',{class:'chip'+(libTab==='dl'?' on':''),onclick:()=>{libTab='dl';renderLibrary(v)}},t('downloads')+' ('+dls.length+')'),
  cols.map(c=>h('button',{class:'chip'+(libTab===c.id?' on':''),onclick:()=>{libTab=c.id;renderLibrary(v)}},c.name+' ('+c.posts.length+')')),
  h('button',{class:'chip',html:I.plus,'aria-label':t('newCol'),style:'padding:7px 12px',onclick:()=>sheetNewCol(()=>renderLibrary(v))})));
 const col=cols.find(c=>c.id===libTab);
 const arr=libTab==='liked'?favs:libTab==='dl'?dls:col.posts;
 if(!arr.length){v.list.replaceChildren(h('div',{class:'msg'},libTab==='liked'?t('emptyLiked'):libTab==='dl'?t('emptyDl'):t('emptyCol')))}
 else v.list.replaceChildren(...arr.map(p=>{
  const sub=(libTab==='dl'?t('downloaded')+' '+fmtDate(p.time).split(',')[0]:t('liked'))+' · '+artist(p);
  return h('div',{class:'row',onclick:()=>openPost(p,arr,null)},h('div',{class:'th'},h('img',{loading:'lazy',src:cardImg(p),alt:''})),h('div',{class:'t'},h('b',{},t('post')+' #'+p.id),h('span',{},sub)),likeBtn(p),h('button',{class:'ic',html:I.dl,onclick:e=>{e.stopPropagation();download(p)}}))}));
 if(col)v.list.append(h('button',{class:'chip',style:'margin-top:18px',onclick:()=>{if(confirm(t('sure'))){cols=cols.filter(c=>c.id!==col.id);DB.del('cols',col.id);libTab='liked';renderLibrary(v)}}},t('delCol')));
}
function sw(on,fn){return h('input',{class:'sw',type:'checkbox',checked:on||null,onchange:fn})}
function setRow(title,sub,ctl,fn){return h(fn?'button':'div',{class:'set',onclick:fn},h('div',{},title,sub?h('small',{},sub):null),ctl)}
function renderSettings(v){
 head(v,t('settings'),true);v.chips.replaceChildren();v.rchips.replaceChildren();v.top.replaceChildren();v.grid.replaceChildren();v.more.classList.add('hidden');
 const nsfw=sw(cfg.nsfw,e=>{if(e.target.checked){e.target.checked=false;openGate()}else{cfg.nsfw=false;rating='all';saveCfg();staleAll()}});
 const lockSw=sw(!!cfg.pinHash,e=>{e.target.checked=!!cfg.pinHash;if(!(crypto&&crypto.subtle))return toast(t('pinNoCrypto'));lockUI(cfg.pinHash?'off':'set',()=>renderSettings(v))});
 const inp=(id,type,val,key)=>h('input',{type,value:val,autocapitalize:'off',autocorrect:'off',onchange:e=>{cfg[key]=e.target.value.trim();saveCfg();staleAll()}});
 v.list.replaceChildren(
  h('div',{class:'grp'},setRow(t('nsfw'),t('nsfwSub'),nsfw),setRow(t('blur'),t('blurSub'),sw(cfg.blur,e=>{cfg.blur=e.target.checked;saveCfg();staleAll()})),setRow(t('black'),t('blackSub'),inp('b','text',cfg.black,'black'))),
  h('div',{class:'grp'},setRow(t('priv'),t('privSub'),sw(cfg.priv,e=>{cfg.priv=e.target.checked;saveCfg()})),setRow(t('lock'),t('lockSub'),lockSw)),
  h('div',{class:'grp'},setRow(t('account'),t('accountSub'),null),setRow(t('user'),null,inp('u','text',cfg.user,'user')),setRow(t('key'),null,inp('k','password',cfg.key,'key'))),
  h('div',{class:'grp'},setRow(t('lang'),null,h('div',{class:'chips',style:'padding:0'},[['en','English'],['fa','فارسی']].map(([k,l])=>h('button',{class:'chip'+(cfg.lang===k?' on':''),onclick:()=>{cfg.lang=k;saveCfg();location.reload()}},l))))),
  h('div',{class:'grp'},
   setRow(t('clearLiked'),null,null,()=>{if(confirm(t('sure'))){favs=[];DB.clear('favs');toast(t('cleared'))}}),
   setRow(t('clearDl'),null,null,()=>{if(confirm(t('sure'))){dls=[];DB.clear('dls');toast(t('cleared'))}}),
   setRow(t('clearCache'),null,null,async()=>{if(confirm(t('sure'))){await caches.delete('nf-img');toast(t('cleared'))}})),
  h('p',{class:'msg',style:'padding:6px;font-size:13px'},t('minors')));
}
function openGate(){const g=$('#gate');g.replaceChildren(h('div',{},h('h2',{},t('adults')),h('p',{},t('adultsP')),h('div',{class:'bt'},h('button',{class:'pb',onclick:()=>g.classList.remove('open')},t('cancel')),h('button',{class:'pb g',onclick:()=>{cfg.nsfw=true;saveCfg();staleAll();g.classList.remove('open');renderSettings(views.settings)}},t('im18')))));g.classList.add('open')}

/* ================= cards ================= */
function likeBtn(p,cls){
 const b=h('button',{class:'ic','aria-label':'Like'});
 const u=()=>{b.innerHTML=I.heart;b.classList.toggle('liked',isFav(p))};u();
 b.onclick=e=>{e.stopPropagation();toggleFav(p);u();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')};return b;
}
function cover(p,list,v){
 const cv=h('div',{class:'cover'+((cfg.blur&&(p.rating==='q'||p.rating==='e'))?' blur':''),onclick:()=>openPost(p,list,v)},h('img',{loading:'lazy',src:cardImg(p),alt:t('post')+' '+p.id}));
 if(p.rating!=='g')cv.append(h('span',{class:'rt '+p.rating},rLabel()[p.rating]));return cv;
}
function card(p,v){return h('div',{},cover(p,v.posts,v),h('div',{class:'meta'},h('div',{class:'t'},h('b',{},t('post')+' #'+p.id),h('span',{},artist(p))),likeBtn(p),h('button',{class:'ic',html:I.dl,'aria-label':t('saveBtn'),onclick:()=>download(p)})))}
async function cacheImgs(p,add){try{const c=await caches.open('nf-img');for(const u of new Set([cardImg(p),bigImg(p)])){if(add){const r=await fetch(u,{mode:'no-cors'});await c.put(u,r)}else await c.delete(u,{ignoreVary:true})}}catch{}}
function toggleFav(p){
 const i=favs.findIndex(x=>x.id===p.id);
 if(i>=0){favs.splice(i,1);DB.del('favs',p.id);cacheImgs(p,false)}else{const s=Object.assign(slim(p),{at:Date.now()});favs.unshift(s);DB.put('favs',s);cacheImgs(p,true)}
 syncMini();syncPlayerLike();
}

/* ================= download ================= */
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
async function download(p){
 const name='danbooru_'+p.id+'.'+(p.file_ext||'jpg');toast(t('dlStart'));
 try{
  const r=await fetch(p.file_url);if(!r.ok)throw 0;const b=await r.blob();const f=new File([b],name,{type:b.type||'image/'+(p.file_ext||'jpeg')});
  if(isIOS&&navigator.canShare&&navigator.canShare({files:[f]})){
   try{await navigator.share({files:[f]})}
   catch(e){if(e.name==='AbortError')return;if(e.name==='NotAllowedError'){await new Promise(res=>snack(t('saveReady'),t('saveBtn'),()=>navigator.share({files:[f]}).catch(()=>{}).finally(res)))}else throw e}
  }else{const a=h('a',{href:URL.createObjectURL(b),download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6000)}
  dls=dls.filter(x=>x.id!==p.id);const rec=Object.assign(slim(p),{time:Date.now()});dls.unshift(rec);dls=dls.slice(0,200);DB.put('dls',rec);toast(t('dlDone'));
 }catch(e){window.open(p.file_url,'_blank','noopener');toast(t('dlOpen'))}
}

/* ================= player ================= */
let post=null,ctx=[],ctxV=null,slide=null,wake=null;const tints=new Map();
$('#pin').innerHTML=`<div class="ptop"><button class="ic" id="pClose" aria-label="Close">${I.down}</button><div><span style="color:var(--mu)">${t('viewing')}</span><b>Danbooru</b></div><button class="ic" id="pSrc">${I.ext}</button></div>
<div id="pWrap"><img class="pimg" id="pImg" alt=""></div>
<div class="pt"><div class="t"><b id="pT"></b><span id="pS" style="color:#ddd"></span></div><button class="ic" id="pLike"></button></div>
<div class="ctl"><button class="ic" id="pShuf">${I.shuf}</button><button class="ic" id="pPrev">${I.prev}</button><button class="big" id="pDl">${I.dl}</button><button class="ic" id="pNext">${I.next}</button><button class="ic" id="pShare">${I.share}</button></div>
<div class="pact"><button class="chip" id="pCol">${I.plus}<span>${t('addCol')}</span></button><button class="chip" id="pSlide">${I.play}<span>${t('slideshow')}</span></button></div>
<div class="card" id="pUpC"><h3>${t('upNext')}</h3><div class="shelf" id="pUp"></div></div>
<div class="card"><h3>${t('details')}</h3><div id="pInfo"></div></div>
<div class="card"><h3>${t('tags')}</h3><div class="tags" id="pTags"></div></div>`;
$('#nav').replaceChildren(
 h('button',{'data-t':'home',onclick:()=>go('home'),html:'<svg viewBox="0 0 24 24"><path class="fl" d="M3 10.5L12 3l9 7.5V21h-6.5v-6h-5v6H3z"/></svg>'+t('home')}),
 h('button',{'data-t':'search',onclick:()=>go('search'),html:I.search.replace('<svg','<svg')+t('search')}),
 h('button',{'data-t':'library',onclick:()=>go('library'),html:'<svg viewBox="0 0 24 24"><path d="M4 4v16M9 4v16M14 6.5l6 13.5"/></svg>'+t('library')}));
$('#zX').innerHTML=I.x;
async function tintFrom(url){
 if(tints.has(url))return tints.get(url);
 const c=await new Promise(res=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{try{const cv=document.createElement('canvas');cv.width=cv.height=16;const x=cv.getContext('2d');x.drawImage(i,0,0,16,16);const d=x.getImageData(0,0,16,16).data;let r=0,g=0,b=0;for(let k=0;k<d.length;k+=4){r+=d[k];g+=d[k+1];b+=d[k+2]}const n=d.length/4;res([r/n,g/n,b/n])}catch{res(null)}};i.onerror=()=>res(null);i.src=url});
 tints.set(url,c);return c;
}
async function applyTint(p){const u=cardImg(p),c=await tintFrom(u);if(post!==p||!c)return;const f=.62;const col=`rgb(${Math.round(c[0]*f)},${Math.round(c[1]*f)},${Math.round(c[2]*f)})`;document.documentElement.style.setProperty('--ptint',col)}
function openPost(p,list,v){
 const first=!ov.includes('player');
 post=p;if(list){ctx=list;ctxV=v}
 $('#pImg').src=bigImg(p);$('#pT').textContent=t('post')+' #'+p.id;$('#pS').textContent=artist(p);
 const rl=rLabel();
 $('#pInfo').replaceChildren(...[[t('dims'),(p.image_width||'—')+' × '+(p.image_height||'—')+' px'],[t('file'),fmtSize(p.file_size)+' · '+(p.file_ext||'').toUpperCase()],[t('rating'),rl[p.rating]||p.rating],[t('score'),p.score??'—'],[t('favs'),p.fav_count??'—'],[t('posted'),fmtDate(p.created_at)]].map(r=>h('div',{class:'kv'},h('span',{},r[0]),h('span',{},String(r[1])))));
 const grp=[[p.tag_string_artist,1,99],[p.tag_string_character,4,8],[p.tag_string_copyright,3,4],[p.tag_string_general||p.tag_string,0,40]];
 $('#pTags').replaceChildren(...grp.flatMap(([s,c,n])=>(s||'').split(' ').filter(Boolean).slice(0,n).map(x=>h('button',{class:'chip',style:'color:'+CATC[c],onclick:()=>closeAll(()=>{views.search.query=x;addRecent(x);views.search.stale=true;go('search')})},nice(x)))));
 const i=ctx.findIndex(x=>x.id===p.id),nx=ctx.slice(i+1,i+9);
 $('#pUpC').classList.toggle('hidden',!nx.length);
 $('#pUp').replaceChildren(...nx.map(q=>h('div',{},h('div',{class:'cover',onclick:()=>openPost(q)},h('img',{src:cardImg(q),alt:''})),h('div',{class:'t',style:'margin-top:6px'},h('b',{},'#'+q.id)))));
 syncPlayerLike();syncMini();applyTint(p);
 if(first){pushOv('player');$('#player').scrollTop=0;document.body.style.overflow='hidden';requestAnimationFrame(()=>$('#player').classList.add('open'));$('#mini').classList.remove('show')}
 else $('#player').scrollTop=0;
}
function hidePlayer(){$('#player').classList.remove('open');document.body.style.overflow='';stopSlide();if(post)$('#mini').classList.add('show');syncMini()}
function syncPlayerLike(){const b=$('#pLike');if(!post)return;b.innerHTML=I.heart;b.classList.toggle('liked',isFav(post))}
function syncMini(){if(!post)return;$('#mImg').src=cardImg(post);$('#mT').textContent=t('post')+' #'+post.id;$('#mS').textContent=artist(post);const l=$('#mLike');l.innerHTML=I.heart;l.classList.toggle('liked',isFav(post));$('#mDl').innerHTML=I.dl}
async function step(d,quiet){
 let i=ctx.findIndex(x=>x.id===post.id),n=ctx[i+d];
 if(!n&&d>0&&ctxV&&ctx===ctxV.posts&&!ctxV.more.classList.contains('hidden')){await load(ctxV,false);ctx=ctxV.posts;n=ctx[i+d]}
 if(!n){if(!quiet)toast(t('noMore'));stopSlide();return}
 const w=$('#pWrap'),dir=d>0?1:-1;
 await w.animate([{transform:'none',opacity:1},{transform:`translateX(${-dir*40}px)`,opacity:0}],{duration:110}).finished.catch(()=>{});
 openPost(n);w.animate([{transform:`translateX(${dir*40}px)`,opacity:0},{transform:'none',opacity:1}],{duration:170});
}
async function randomPost(){try{const r=await api('/posts.json',{tags:[ratingTag(),'order:random'].filter(Boolean).join(' '),limit:12,only:ONLY});const a=r.filter(okPost);if(a[0])openPost(a[0],a,null)}catch(e){toast(e.message)}}
function stopSlide(){if(slide){clearInterval(slide);slide=null}if(wake){wake.release().catch(()=>{});wake=null}const b=$('#pSlide');if(b){b.querySelector('svg').outerHTML=I.play;b.querySelector('span').textContent=t('slideshow')}}
async function startSlide(){slide=setInterval(()=>step(1,true),4000);const b=$('#pSlide');b.querySelector('svg').outerHTML=I.pause;b.querySelector('span').textContent=t('stop');try{wake=await navigator.wakeLock.request('screen')}catch{}}
$('#pClose').onclick=()=>popOv('player');$('#mini').onclick=e=>{if(!e.target.closest('button'))openPost(post)};
$('#mLike').onclick=()=>toggleFav(post);$('#mDl').onclick=()=>download(post);$('#pLike').onclick=()=>toggleFav(post);$('#pDl').onclick=()=>download(post);
$('#pPrev').onclick=()=>step(-1);$('#pNext').onclick=()=>step(1);$('#pShuf').onclick=randomPost;
$('#pSrc').onclick=()=>window.open(API+'/posts/'+post.id,'_blank','noopener');
$('#pShare').onclick=async()=>{try{if(navigator.share)await navigator.share({url:post.file_url,title:t('post')+' #'+post.id});else{await navigator.clipboard.writeText(post.file_url);toast(t('copied'))}}catch{}};
$('#pSlide').onclick=()=>slide?stopSlide():startSlide();
$('#pCol').onclick=()=>sheetCols(post);
/* swipe: down closes, left/right navigates */
(()=>{const P=$('#player');let sx=0,sy=0,ax=null,dy=0,on=false;
 P.addEventListener('touchstart',e=>{if(e.touches.length>1)return;sx=e.touches[0].clientX;sy=e.touches[0].clientY;ax=null;dy=0;on=true},{passive:true});
 P.addEventListener('touchmove',e=>{if(!on)return;const dx=e.touches[0].clientX-sx;dy=e.touches[0].clientY-sy;if(!ax&&(Math.abs(dx)>10||Math.abs(dy)>10))ax=Math.abs(dx)>Math.abs(dy)?'x':'y';if(ax==='y'&&dy>0&&P.scrollTop<=0){P.style.transition='none';P.style.transform=`translateY(${dy*.7}px)`}},{passive:true});
 P.addEventListener('touchend',e=>{if(!on)return;on=false;const dx=e.changedTouches[0].clientX-sx;P.style.transition='';P.style.transform='';
  if(ax==='y'&&dy>110&&P.scrollTop<=0)popOv('player');else if(ax==='x'&&Math.abs(dx)>60&&e.target.closest('#pWrap'))step(dx<0?1:-1)});
})();
/* zoom: pinch, pan, double-tap */
const Z={s:1,x:0,y:0};const zA=()=>{$('#zImg').style.transform=`translate(${Z.x}px,${Z.y}px) scale(${Z.s})`};
$('#pImg').onclick=()=>{Z.s=1;Z.x=Z.y=0;zA();$('#zImg').src=post.large_file_url||post.file_url;$('#zoom').classList.add('open');pushOv('zoom')};
function hideZoom(){$('#zoom').classList.remove('open')}
$('#zX').onclick=()=>popOv('zoom');
(()=>{const z=$('#zoom');let d0=0,s0=1,pan=null,last=0;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 z.addEventListener('touchstart',e=>{if(e.touches.length===2){d0=dist(e.touches);s0=Z.s;pan=null}else if(e.touches.length===1){pan={x:e.touches[0].clientX-Z.x,y:e.touches[0].clientY-Z.y};const n=Date.now();if(n-last<280){Z.s=Z.s>1?1:2.5;if(Z.s===1)Z.x=Z.y=0;zA()}last=n}},{passive:true});
 z.addEventListener('touchmove',e=>{e.preventDefault();if(e.touches.length===2){Z.s=Math.min(6,Math.max(1,s0*dist(e.touches)/d0))}else if(pan&&Z.s>1){Z.x=e.touches[0].clientX-pan.x;Z.y=e.touches[0].clientY-pan.y}zA()},{passive:false});
 z.addEventListener('touchend',()=>{if(Z.s<1.02){Z.s=1;Z.x=Z.y=0;zA()}});
 z.addEventListener('wheel',e=>{e.preventDefault();Z.s=Math.min(6,Math.max(1,Z.s*(e.deltaY<0?1.15:.87)));if(Z.s===1)Z.x=Z.y=0;zA()},{passive:false});
})();

/* ================= collections sheet ================= */
function openSheet(...c){$('#sheet').replaceChildren(...c);$('#sbg').classList.add('open');if(!ov.includes('sheet'))pushOv('sheet')}
function hideSheet(){$('#sbg').classList.remove('open')}
$('#sbg').onclick=e=>{if(e.target.id==='sbg')popOv('sheet')};
function newColForm(onDone,p){
 const inp=h('input',{type:'text',placeholder:t('colName')});
 return h('div',{},inp,h('button',{class:'pb g',onclick:()=>{const name=inp.value.trim();if(!name)return;const c={id:Date.now(),name,posts:p?[Object.assign(slim(p),{at:Date.now()})]:[]};cols.push(c);DB.put('cols',c);popOv('sheet');setTimeout(onDone,120)}},t('create')));
}
function sheetNewCol(done){openSheet(h('h3',{},t('newCol')),newColForm(done))}
function sheetCols(p){
 const draw=()=>openSheet(h('h3',{},t('addCol')),
  ...cols.map(c=>{const has=c.posts.some(x=>x.id===p.id);return h('div',{class:'row',onclick:()=>{if(has)c.posts=c.posts.filter(x=>x.id!==p.id);else c.posts.unshift(Object.assign(slim(p),{at:Date.now()}));DB.put('cols',c);draw()}},h('div',{class:'t'},h('b',{},c.name),h('span',{},c.posts.length)),h('span',{class:'ic',style:'color:var(--g)',html:has?I.check:''}))}),
  h('div',{class:'sec',style:'font-size:16px'},t('newCol')),newColForm(()=>{if(post)sheetCols(post)},p));
 draw();
}

/* ================= pull to refresh, infinite scroll ================= */
function endPull(){const P=$('#ptr');P.classList.remove('spin');P.style.opacity=0;P.style.transform='translate(-50%,0)'}
(()=>{let y0=0,dy=0,on=false;const P=$('#ptr');
 addEventListener('touchstart',e=>{on=scrollY<=0&&!ov.length&&(cur==='home'||(cur==='search'&&views.search.query))&&e.touches.length===1;y0=e.touches[0].clientY;dy=0},{passive:true});
 addEventListener('touchmove',e=>{if(!on)return;dy=e.touches[0].clientY-y0;if(dy>0){P.style.opacity=Math.min(dy/80,1);P.style.transform=`translate(-50%,${Math.min(dy*.5,60)}px) rotate(${dy*4}deg)`}},{passive:true});
 addEventListener('touchend',()=>{if(!on)return;on=false;if(dy>80){P.classList.add('spin');load(views[cur],true)}else endPull()});
})();
addEventListener('scroll',()=>{const v=views[cur];if(v&&(cur==='home'||cur==='search')&&!v.loading&&!ov.length&&!v.more.classList.contains('hidden')&&innerHeight+scrollY>document.body.offsetHeight-700)load(v,false)},{passive:true});

/* ================= privacy & lock ================= */
let hiddenAt=0;
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
function lockUI(mode,done){
 const L=$('#lock');let buf='',first=null,msg=t(mode==='set'?'pinNew':mode==='off'?'pinOff':'pinEnter');
 const draw=()=>{
  const dots=h('div',{class:'dots'},[0,1,2,3].map(i=>h('i',{class:i<buf.length?'f':''})));
  const key=k=>h('button',{onclick:()=>press(k)},String(k));
  const pad=h('div',{class:'pad'},[1,2,3,4,5,6,7,8,9].map(key),mode==='unlock'?h('span'):h('button',{class:'n',onclick:close},t('cancel')),key(0),h('button',{class:'n',html:'⌫',onclick:()=>{buf=buf.slice(0,-1);draw()}}));
  L.replaceChildren(h('h2',{id:'lt'},msg),dots,pad);L.classList.add('open');
 };
 const close=()=>L.classList.remove('open');
 const bad=m=>{msg=m;buf='';draw();const e=$('#lt');e.classList.add('shake');navigator.vibrate&&navigator.vibrate(60)};
 async function press(k){
  if(buf.length>=4)return;buf+=k;draw();if(buf.length<4)return;
  if(mode==='set'){if(first===null){first=buf;buf='';msg=t('pinConfirm');draw()}else if(buf===first){cfg.salt=crypto.getRandomValues(new Uint32Array(2)).join('-');cfg.pinHash=await sha(cfg.salt+buf);saveCfg();close();toast(t('pinOn'));done&&done()}else{first=null;bad(t('pinMismatch'))}}
  else{const ok=(await sha(cfg.salt+buf))===cfg.pinHash;if(!ok)return bad(t('pinWrong'));if(mode==='off'){cfg.pinHash='';cfg.salt='';saveCfg();toast(t('pinOffd'))}close();done&&done()}
 }
 draw();
}
const priv=on=>{if(cfg.priv)document.body.classList.toggle('privacy',on)};
document.addEventListener('visibilitychange',()=>{if(document.hidden){hiddenAt=Date.now();priv(true)}else{priv(false);if(cfg.pinHash&&Date.now()-hiddenAt>30000&&!$('#lock').classList.contains('open'))lockUI('unlock')}});
addEventListener('blur',()=>priv(true));addEventListener('focus',()=>priv(false));
addEventListener('offline',()=>toast(t('offline')));addEventListener('online',()=>toast(t('online')));

/* ================= service worker + update prompt ================= */
if('serviceWorker'in navigator)addEventListener('load',async()=>{
 try{const reg=await navigator.serviceWorker.register('sw.js');
  const prompt=w=>snack(t('update'),t('updateBtn'),()=>w.postMessage('skip'));
  if(reg.waiting&&navigator.serviceWorker.controller)prompt(reg.waiting);
  reg.addEventListener('updatefound',()=>{const w=reg.installing;w&&w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)prompt(w)})});
  let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rl){rl=true;location.reload()}});
 }catch{}
});

/* ================= boot ================= */
(async()=>{
 if(cfg.pinHash&&crypto&&crypto.subtle)lockUI('unlock');else if(cfg.pinHash){cfg.pinHash='';saveCfg()}
 await DB.open();
 favs=(await DB.all('favs')).sort((a,b)=>(b.at||0)-(a.at||0));dls=(await DB.all('dls')).sort((a,b)=>(b.time||0)-(a.time||0));cols=(await DB.all('cols')).sort((a,b)=>a.id-b.id);
 if(!favs.length&&!dls.length){const of=LS.get('nf_favs',[]),od=LS.get('nf_dls',[]);if(of.length||od.length){favs=of;dls=od;favs.forEach(p=>DB.put('favs',p));dls.forEach(p=>DB.put('dls',p))}}
 makeView('home');makeView('search');makeView('library');makeView('settings');
 const q=new URLSearchParams(location.search).get('tab');
 history.replaceState({tab:'home',d:0},'');
 if(q==='random')views.home.sort='random';
 show(q==='search'?'search':q==='library'?'library':'home');
 if(q&&q!=='home'){history.replaceState({tab:cur,d:0},'')}
})();
