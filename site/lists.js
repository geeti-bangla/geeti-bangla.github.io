// ---------- my lists: one personal place for playlists, book lists and anything else ----------
// a list: {id, k: song|book|mix, n: name, p: the list it sits in, if any, at, up: last change, i: items}; a deleted one stays as {id, x: 1, up} so other devices learn of it
Object.assign(window.ICO,{'list-plus':'<path d="M11 12H3"/><path d="M16 6H3"/><path d="M16 18H3"/><path d="M18 9v6"/><path d="M21 12h-6"/>','arrow-up':'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'});
const LKIND={song:['গানের প্লেলিস্ট','Playlists','একতারা','আমার গান','My songs'],book:['বইয়ের তালিকা','Book lists','বই','পড়তে চাই','To read'],mix:['অন্য তালিকা','Other lists','চিঠি','আমার পছন্দ','My favourites']};
const LFIT={song:['song','rec'],book:['book','piece','wiki','old'],mix:['song','rec','book','piece','wiki','writer','chapter','old','note']};
const LMAX=100,IMAX=500;
const rawLists=()=>{const l=store.get('lists',[]);return Array.isArray(l)?l:[]},myLists=()=>rawLists().filter(l=>!l.x),listOf=id=>myLists().find(l=>l.id===id);
// lists go one level deep; a sub-list whose parent is gone stands on its own again
const parentOf=l=>{const p=l.p&&l.p!==l.id&&listOf(l.p);return p&&!p.p?p:null},subsOf=id=>myLists().filter(l=>parentOf(l)?.id===id),topLists=()=>myLists().filter(l=>!parentOf(l));
const sameItem=(a,b)=>a.t===b.t&&a.id===b.id;
function putLists(l){store.set('lists',l);if(me){evq.push({type:'list',label:'lists',at:Date.now()});store.set('evq',evq)}window.onLists?.()}
function editList(id,f){putLists(rawLists().map(l=>{if(l.id!==id||l.x)return l;const c={...l,i:[...l.i]};f(c);c.up=Math.max(Date.now(),l.up+1);return c}))}
const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function addList(k,n,p){const l={id:newId(),k,n:n.trim().slice(0,60),...(p?{p}:{}),at:Date.now(),up:Date.now(),i:[]};putLists([l,...rawLists()]);return l.id}
const dropList=id=>{const gone=[id,...subsOf(id).map(l=>l.id)];putLists(rawLists().map(l=>gone.includes(l.id)?{id,x:1,up:Math.max(Date.now(),l.up+1)}:l))};
// lists from a file or another device are data from outside: keep only what a list can hold
function cleanLists(a){if(!Array.isArray(a))return[];const s=(v,n)=>String(v??'').slice(0,n),num_=v=>Number.isFinite(+v)?+v:0;
  return a.filter(l=>l&&typeof l.id==='string'&&l.id).slice(0,1000).map(l=>l.x?{id:s(l.id,20),x:1,up:num_(l.up)}:{id:s(l.id,20),k:Object.hasOwn(LKIND,l.k)?l.k:'mix',n:s(l.n,60),...(l.p?{p:s(l.p,20)}:{}),at:num_(l.at),up:num_(l.up),
    i:(Array.isArray(l.i)?l.i:[]).filter(x=>x&&LFIT.mix.includes(x.t)&&x.id).slice(0,IMAX).map(x=>({t:x.t,id:s(x.id,300),n:s(x.n,500),s:s(x.s,200)}))})}
// the newer copy of each list wins
function mergeLists(a,b){const m=new Map();for(const l of[...cleanLists(a),...cleanLists(b)]){const o=m.get(l.id);if(!o||l.up>o.up)m.set(l.id,l)}
  return[...m.values()].filter(l=>!l.x||l.up>Date.now()-180*864e5).sort((x,y)=>(y.at||0)-(x.at||0))}

// ---- putting something in a list, from anywhere
const LTYPE={song:['গান','Song'],rec:['রেকর্ড','Recording'],book:['বই','Book'],piece:['লেখা','Text'],wiki:['লেখা','Text'],old:['সেকালের কলমে','In their own words'],writer:['লেখক','Writer'],chapter:['ইতিহাস','History'],note:['নিজের লেখা','Note']};
const kindsFor=t=>Object.keys(LFIT).filter(k=>LFIT[k].includes(t));
const songItem=x=>({t:'song',id:x.id,n:songName(x),s:songBy(x)}),recItem=m=>({t:'rec',id:m[3],n:m[1],s:m[2]}),bookItem=b=>({t:'book',id:b[0],n:bareName(b[1]),s:b[2]}),writerItem=w=>({t:'writer',id:w[0],n:T(w[1],w[2]),s:T(w[5],w[11])}),chapterItem=c=>({t:'chapter',id:c[0],n:T(c[4],c[5]),s:T(c[2],c[3])}),
  pieceItem=x=>({t:'piece',id:x.b[0]+'~'+x.i,n:/^[\s\d০-৯.]*$/.test(x.t)?bareName(x.b[1])+', '+x.t:x.t,s:x.b[2]+', '+bareName(x.b[1])}),wikiItem=t=>({t:'wiki',id:t,n:leaf(t),s:bookOf(t)}),oldItem=o=>({t:'old',id:o[6]+'~'+o[2],n:T(o[2],o[3]),s:T(o[0],o[1])});
// a row, a cover or a tile with a small save button beside it
const kept=(el,item)=>h('div',{class:'kr'},el,h('button',{class:'heart ks',type:'button','aria-label':T(`${item.n}, তালিকায় রাখুন`,`Save ${item.n} to a list`),onclick:()=>keepIn(item)},ico('list-plus')));
function keepIn(item){const d=h('dialog',{class:'keep','aria-label':T('তালিকায় রাখুন','Save to a list')}),box=h('div',{class:'krows'}),ks=kindsFor(item.t);
  const draw=()=>{const l=topLists().filter(x=>ks.includes(x.k)).flatMap(x=>[x,...subsOf(x.id)]);where();box.replaceChildren(...l.map(x=>{const on=x.i.some(y=>sameItem(y,item)),c=h('input',{type:'checkbox'});c.checked=on;
    c.onchange=()=>{if(c.checked&&x.i.length>=IMAX){c.checked=false;toast(T('এই তালিকা ভরে গেছে','This list is full'));return}editList(x.id,y=>{y.i=y.i.filter(z=>!sameItem(z,item));if(c.checked)y.i.push(item)});draw();box.querySelectorAll('input')[l.indexOf(x)]?.focus()};
    return h('label',{class:parentOf(x)?'insub':''},c,h('span',{},x.n),h('small',{},num(x.i.length)))}))};
  const k=ks[0],i=h('input',{type:'text',maxlength:60,'aria-label':T('নতুন তালিকার নাম','Name of a new list'),placeholder:T('নতুন তালিকার নাম','Name of a new list')});if(!myLists().some(x=>ks.includes(x.k)))i.value=T(LKIND[k][3],LKIND[k][4]);
  const into=h('select',{'aria-label':T('নতুন তালিকাটি কোথায় থাকবে','Where the new list goes')}),where=()=>{const v=into.value,l=topLists().filter(x=>ks.includes(x.k));into.hidden=!l.length;into.replaceChildren(h('option',{value:''},T('আলাদা তালিকা','A list of its own')),...l.map(x=>h('option',{value:x.id},T(`“${x.n}”-এর ভেতরে উপ-তালিকা`,`Sub-list inside “${x.n}”`))));into.value=l.some(x=>x.id===v)?v:''};
  const f=h('form',{class:'findrow',onsubmit:e=>{e.preventDefault();if(!i.value.trim())return i.focus();if(myLists().length>=LMAX)return toast(T('১০০টির বেশি তালিকা রাখা যায় না','You can keep up to 100 lists'));const up=listOf(into.value),id=addList(up?up.k:k,i.value,up?.id);editList(id,l=>l.i.push(item));i.value='';draw()}},i,h('button',{class:'btn'},T('বানিয়ে রাখুন','Create and save')),into);
  draw();d.append(h('b',{class:'kname'},item.n),h('small',{},T('কোন তালিকায় রাখবেন?','Which list should it go in?')),box,f,h('div',{class:'kend'},btn(T('হয়েছে','Done'),()=>d.close()),h('a',{href:'#me-lists',onclick:()=>{openList='';d.close()}},T('আমার তালিকা','My lists'))));
  d.onclick=e=>{if(e.target===d)d.close()};d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
const keepBtn=(item,cls='btn alt keepb',label=T('তালিকায় রাখুন','Save to a list'))=>h('button',{class:cls,onclick:()=>keepIn(typeof item==='function'?item():item)},ico('list-plus'),label);
{const r=reader;reader=(k,...a)=>{const x=r(k,...a),b=BOOKLIST.find(b=>b[0]===k);if(b){const ch=a[1],many=ch.length>1;main.querySelector('h1')?.after(h('div',{class:'keeps'},keepBtn(bookItem(b),undefined,many?T('বইটি তালিকায় রাখুন','Save the book'):undefined),
     many?keepBtn(()=>{const n=Math.min(store.get('pos-'+k,0),ch.length-1);return pieceItem({b,i:n,t:ch[n][0]})},undefined,T('এই লেখাটি রাখুন','Save this part')):''))}return x};
 const w=readWiki;readWiki=function(t,back){const x=w(t,back);main.querySelector('h1')?.after(keepBtn(wikiItem(t)));return x};
 const p=writerPage;writerPage=function(id){p(id);const x=WRITERS.find(x=>x[0]===id);if(x)main.querySelector('.whead')?.append(keepBtn(writerItem(x)))};
 const c=chapterPage;chapterPage=function(i){c(i);main.querySelector('.whead')?.append(keepBtn(chapterItem(CHAPTERS[i])))};
 deck.lastElementChild.before(h('button',{class:'dx','aria-label':T('তালিকায় রাখুন','Save to a list'),onclick:()=>deckList[deckAt]&&keepIn(recItem(deckList[deckAt]))},ico('list-plus')))}

// ---- a playlist may mix YouTube songs and old recordings, so the television hands over to the deck and back
let listQueue=null;
{const p=tvPlay;tvPlay=function(i,pick=0){if(tvList!==listQueue)return p(i,pick);while(!pick&&tvList[i]?.out)i++;const x=tvList[i];if(!x||!tvFrame.isConnected)return;
   if(!x.rec)return p(i,pick);tvAt=i;tvPick=0;tvFrame.src='about:blank';playMedia([x.rec],0);tvSay('play')};
 const e=deckAudio.onended;deckAudio.onended=()=>{if(listQueue&&tvList===listQueue&&tvFrame.isConnected&&tvList[tvAt]?.rec===deckList[deckAt])tvPlay(tvAt+1);else e()}}

// ---- the page
let openList='';
const favList=()=>({id:'fav',k:'song',n:T('পছন্দের গান','Songs you starred'),i:store.get('songfav',[]).map(id=>({t:'song',id,n:'',s:''})),fixed:1});
function saveLine(){const p=h('p',{class:'saved','aria-live':'polite'});const draw=()=>{let s=saveState();if((s==='here'||s==='none')&&!ACCOUNTS()&&!server)s='alone';
    p.dataset.s=s;p.replaceChildren(...{ok:[T('আপনার অ্যাকাউন্টে জমা আছে।','Saved in your account.')],wait:[T('আপনার অ্যাকাউন্টে জমা হচ্ছে…','Saving to your account…')],off:[T('এই যন্ত্রে আছে। ইন্টারনেট পেলে আপনার অ্যাকাউন্টে জমা হবে।','Kept on this device. It will be saved to your account when the internet is back.')],
      relog:[T('পাসওয়ার্ড বদলেছে। ','The password has changed. '),h('a',{href:'#me-profile'},T('আবার লগইন করুন','Log in again'))],taken:[T('আপনার আইডিটি আগেই কেউ নিয়েছেন। ','Someone already has your ID. '),h('a',{href:'#me-profile'},T('আরেকটি আইডি বাছুন','Choose another ID'))],
      alone:[T('এই যন্ত্রে জমা আছে।','Kept on this device.')],here:[T('শুধু এই যন্ত্রে আছে। ','Kept on this device only. '),h('a',{href:'#me-profile'},T('আইডি বাছুন, তাহলে সব ফোনে পাবেন','Choose an ID to have it on every device'))],none:[T('শুধু এই যন্ত্রে আছে। ','Kept on this device only. '),h('a',{href:'#me-profile'},T('অ্যাকাউন্ট খুলুন, তাহলে নিজের আইডিতে জমা থাকবে','Create an account to keep it in your own ID'))]}[s])};
  draw();saveLine.draw=()=>p.isConnected&&draw();return p}
function listsPage(){cloudReady();const l=openList==='fav'?favList():listOf(openList);if(l)return listPage(l);openList='';
  title(T('আমার তালিকা','My lists'),T('গান, বই আর যা খুশি, আলাদা আলাদা তালিকায় রাখুন।','Songs, books and anything you like, each in its own list.'));main.append(saveLine());
  let k=store.get('listkind','song');const pick=h('div',{class:'chips',role:'group','aria-label':T('কীসের তালিকা','What kind of list')}),n=h('input',{type:'text',maxlength:60,required:'','aria-label':T('তালিকার নাম','Name of the list')});
  const draw=()=>{pick.replaceChildren(...Object.entries(LKIND).map(([id,x])=>h('button',{type:'button',class:'chip','aria-pressed':String(id===k),onclick:()=>{k=id;store.set('listkind',k);draw()}},T(x[0],x[1]))));n.placeholder=T('নাম, যেমন ','A name, such as ')+T(LKIND[k][3],LKIND[k][4])};draw();
  main.append(h('form',{class:'newlist',onsubmit:e=>{e.preventDefault();if(!n.value.trim())return;if(myLists().length>=LMAX)return toast(T('১০০টির বেশি তালিকা রাখা যায় না','You can keep up to 100 lists'));goList(addList(k,n.value))}},h('b',{},T('নতুন তালিকা','New list')),pick,h('div',{class:'findrow'},n,h('button',{class:'btn'},T('তৈরি করুন','Create')))));
  const all=topLists(),fav=favList();
  for(const[id,x]of Object.entries(LKIND)){const m=[...(id==='song'&&fav.i.length?[fav]:[]),...all.filter(y=>y.k===id)];if(!m.length)continue;h2(T(x[0],x[1]));
    main.append(h('div',{class:'mylists'},...m.map(listTile)))}
  if(!all.length&&!fav.i.length)main.append(h('p',{},T('এখনো কোনো তালিকা নেই। উপরে একটি নাম দিন, অথবা কোনো গান বা বই খুলে “তালিকায় রাখুন” চাপুন।','No lists yet. Name one above, or open a song or book and press “Save to a list”.')))}
function listTile(y){const b=h('button',{class:'mylist',onclick:()=>goList(y.id)}),n=y.i.length,m=y.fixed?0:subsOf(y.id).length;b.innerHTML=objSvg(LKIND[y.k][2]);
  b.append(h('b',{},y.n),h('small',{},T(`${num(n)}টি`,`${num(n)} ${n===1?'item':'items'}`)+(m?T(`, ${num(m)}টি উপ-তালিকা`,`, ${num(m)} ${m===1?'sub-list':'sub-lists'}`):'')));return b}
const goList=id=>{openList=id;if(location.hash==='#me-lists')route();else location.hash='me-lists'};
function itemLive(x){ // the current name in the current language, or what was saved
  if(x.t==='song'){const s=SONGS?.find(s=>s.id===x.id);return s?songItem(s):x}if(x.t==='book'){const b=BOOKLIST.find(b=>b[0]===x.id);return b?bookItem(b):x}
  if(x.t==='writer'){const w=WRITERS.find(w=>w[0]===x.id);return w?writerItem(w):x}if(x.t==='chapter'){const c=CHAPTERS.find(c=>c[0]===x.id);return c?chapterItem(c):x}if(x.t==='old'){const o=OLDWORDS.find(o=>o[6]+'~'+o[2]===x.id);return o?oldItem(o):x}return x}
// a saved piece is found again by its name if the book has grown since
async function openSaved(x,back){const[id,n]=x.id.split('~'),b=BOOKLIST.find(b=>b[0]===id),ch=await loadBook(id),flat=t=>t.normalize('NFC').replace(/\s+/g,' ').trim(),fits=c=>c&&(flat(c[0])===flat(x.n)||flat(x.n).endsWith(', '+flat(c[0])));let i=+n;if(!fits(ch[i])){const j=ch.findIndex(fits);if(j>=0)i=j}store.set('pos-'+id,i);reader(id,b[1],ch,back)}
async function listPage(l){const id=l.id,shut=()=>{document.body.classList.remove('reading');route()},tok=listPage.t=(listPage.t||0)+1;
  const up=l.fixed?null:parentOf(l),subs=l.fixed?[]:subsOf(id),all=()=>[...l.i,...subs.flatMap(x=>x.i)].filter((x,i,a)=>a.findIndex(y=>sameItem(x,y))===i);
  if(all().some(x=>x.t==='song')&&!SONGS){await needSongs().catch(()=>{});if(tok!==listPage.t||location.hash!=='#me-lists'||openList!==id)return;l=id==='fav'?favList():listOf(id);if(!l)return goList('');main.replaceChildren()}
  title(l.n,up?T(`“${up.n}”-এর উপ-তালিকা`,`A sub-list of “${up.n}”`):T(LKIND[l.k][0],LKIND[l.k][1]));const top=h('div',{},up?btn(up.n,()=>goList(up.id),'alt'):'',btn(T('সব তালিকা','All lists'),()=>goList(''),'alt'));main.append(top);if(!l.fixed)main.append(saveLine());
  const tv=h('div',{class:'tv',hidden:''}),scr=h('div',{class:'screen'}),now=h('div',{class:'now','aria-live':'polite'});tv.append(scr,h('div',{class:'panel'},now,h('div',{class:'knobs'},h('button',{'aria-label':T('আগের গান','Previous song'),onclick:()=>tvAt>0&&tvPlay(tvAt-1,1)},T('আগের','Back')),h('button',{'aria-label':T('পরের গান','Next song'),onclick:()=>tvPlay(tvAt+1)},T('পরের','Next')))));
  const out=h('div',{class:'litems'}),count=h('p',{class:'fine'});
  const queue_=()=>all().filter(x=>x.t==='song'||x.t==='rec').map(x=>x.t==='rec'?{id:x.id,bn:x.n,en:'',a:-1,s:-1,rec:MEDIA.find(m=>m[3]===x.id)}:SONGS?.find(s=>s.id===x.id)||{id:x.id,bn:x.n,en:'',a:-1,s:-1}).filter(x=>!('rec'in x)||x.rec);
  const start=pid=>{const q=queue_(),i=pid?q.findIndex(x=>x.id===pid):q.findIndex(x=>!x.out),x=q[i];if(!x){if(!pid&&q[0])toast(T('এই গানগুলো শুধু YouTube-এ খোলে','These songs open only on YouTube'));return}if(x.out){window.open('https://www.youtube.com/watch?v='+x.id,'_blank','noopener');return}
    tvList=listQueue=q;tv.hidden=false;if(!scr.contains(tvFrame))scr.replaceChildren(tvFrame);tvSkip=0;
    tvSay=s=>{if(!now.isConnected)return;const y=tvList[tvAt];if(!y)return;const by=y.rec?y.rec[2]:songBy(y),yt=y.rec?'':h('a',{href:'https://www.youtube.com/watch?v='+y.id,target:'_blank',rel:'noopener'},T('YouTube-এ খুলুন','Open on YouTube'));
      now.replaceChildren(h('b',{},s==='fail'?T('এই গানটি এখানে বাজানোর অনুমতি নেই','The owner does not allow this one here'):songName(y)),small(by),yt);out.querySelectorAll('.litem').forEach(e=>e.classList.toggle('on',e.dataset.id===y.id))};
    tvPlay(i,pid?1:0);if(innerWidth<821)tv.scrollIntoView({block:'start',behavior:'smooth'})};
  const back=()=>{document.body.classList.remove('reading');location.hash==='#me-lists'?route():location.hash='me-lists'};
  const open=async x=>{try{if(x.t==='song'||x.t==='rec')start(x.id);else if(x.t==='book'){const b=BOOKLIST.find(b=>b[0]===x.id);reader(b[0],b[1],await loadBook(b[0]),back)}else if(x.t==='piece')await openSaved(x,back);else if(x.t==='old'){const o=OLDWORDS.find(o=>o[6]+'~'+o[2]===x.id);await openAt(o[6],o[7],back)}else if(x.t==='wiki')readWiki(x.id,back);
      else if(x.t==='writer'){writerPage(x.id);main.querySelector('.btn').onclick=back;main.querySelector('.btn').textContent=T('তালিকায় ফিরুন','Back to the list')}else if(x.t==='chapter'){chapterPage(CHAPTERS.findIndex(c=>c[0]===x.id));const b=main.querySelector('.btn');b.onclick=back;b.textContent=T('তালিকায় ফিরুন','Back to the list')}}catch{toast(T('খোলা গেল না। ইন্টারনেট দেখুন।','Could not open it. Check your connection.'))}};
  const change=f=>{if(l.fixed){const y={i:l.i};f(y);store.set('songfav',y.i.map(x=>x.id));window.onLists?.();l=favList()}else{editList(id,f);l=listOf(id)}show()};
  const play=btn(T('সব চালান','Play all'),()=>start());
  const show=()=>{play.hidden=!all().some(x=>x.t==='song'||x.t==='rec');count.textContent=l.i.length?T(`${num(l.i.length)}টি আছে`,`${num(l.i.length)} in this list`):T('তালিকাটি খালি। নিচে খুঁজে যোগ করুন।','This list is empty. Search below to add to it.');
    out.replaceChildren(...l.i.map((x,i)=>{const v=itemLive(x),url=x.t==='note'&&/^https?:\/\/\S+$/i.test(x.n)?x.n:'';
      return h('div',{class:'litem'+(tvList===listQueue&&tvFrame.isConnected&&tvList[tvAt]?.id===x.id?' on':''),'data-id':x.id},x.t==='note'?h('span',{class:'go'},url?h('a',{href:url,target:'_blank',rel:'noopener noreferrer'},url):h('b',{},x.n)):h('button',{class:'go',onclick:()=>open(x)},h('b',{},v.n||x.id),h('small',{},[l.k==='mix'?T(...LTYPE[x.t]):'',v.s].filter(Boolean).join(' · '))),
        i&&!l.fixed?h('button',{class:'heart','aria-label':T(`${v.n}, উপরে তুলুন`,`Move ${v.n} up`),onclick:()=>{change(y=>{const p=y.i.findIndex(z=>sameItem(z,x));if(p>0)y.i.splice(p-1,0,...y.i.splice(p,1))});out.children[i-1]?.querySelector('.heart')?.focus()}},ico('arrow-up')):'',
        h('button',{class:'heart','aria-label':T(`${v.n}, সরান`,`Remove ${v.n}`),onclick:()=>change(y=>{y.i=y.i.filter(z=>!sameItem(z,x))})},ico('x')))}))};
  main.append(h('div',{},play),tv,count,out);show();
  if(l.fixed)return;
  if(!up){const n=h('input',{type:'text',maxlength:60,required:'','aria-label':T('উপ-তালিকার নাম','Name of the sub-list'),placeholder:T('উপ-তালিকার নাম','Name of the sub-list')});h2(T('উপ-তালিকা','Sub-lists'));
    main.append(subs.length?h('div',{class:'mylists'},...subs.map(listTile)):'',h('form',{class:'findrow own',onsubmit:e=>{e.preventDefault();if(!n.value.trim())return;if(myLists().length>=LMAX)return toast(T('১০০টির বেশি তালিকা রাখা যায় না','You can keep up to 100 lists'));goList(addList(l.k,n.value,id))}},n,h('button',{class:'btn alt'},T('উপ-তালিকা বানান','Create'))))}
  // add from inside the list
  h2(T('যোগ করুন','Add'));const q=h('input',{type:'search','aria-label':T('খুঁজে যোগ করুন','Search to add'),placeholder:{song:T('গান বা শিল্পীর নাম','Song or artist'),book:T('বই, কবিতা বা গল্পের নাম','Book, poem or story'),mix:T('গান, কবিতা, গল্প, বই বা ইতিহাস','Song, poem, story, book or history')}[l.k]}),found=h('div',{class:'litems found'});main.append(h('div',{class:'findrow'},q),found);let tm,seq=0;
  const look=async()=>{const n=++seq,f=q.value.normalize('NFC').toLowerCase().trim();if(!f)return found.replaceChildren();const w=f.split(/\s+/),hit=s=>{const t=s.normalize('NFC').toLowerCase();return w.every(y=>t.includes(y))},r=[];
    if(l.k!=='song')r.push(...BOOKLIST.filter(b=>hit(b[1]+' '+b[2])).slice(0,l.k==='book'?30:8).map(bookItem));
    if(l.k!=='song'){const a=await pieces().catch(()=>[]);if(n!==seq)return;r.push(...a.filter(x=>hit(x.t)).slice(0,l.k==='book'?20:10).map(pieceItem),...OLDWORDS.filter(o=>hit(o[2]+' '+o[3])).slice(0,5).map(oldItem))}
    if(l.k==='mix')r.push(...WRITERS.filter(x=>hit(x[1]+' '+x[2])).slice(0,8).map(writerItem),...CHAPTERS.filter(c=>hit(c[4]+' '+c[5])).slice(0,8).map(chapterItem));
    if(l.k!=='book'){const a=await needSongs().catch(()=>[]);if(n!==seq)return;r.push(...MEDIA.filter(m=>hit(m[1]+' '+m[2])).slice(0,8).map(recItem),...a.filter(x=>{const t=x.bn+' '+x.en+' '+(x.a>=0?SONG_ARTISTS[x.a].slice(0,2).join(' '):'');return hit(t)||songSkelHas(f,t.toLowerCase())}).slice(0,l.k==='song'?30:12).map(songItem))}
    found.replaceChildren(...(r.length?r.map(x=>{const b=btn('',()=>{const on=l.i.some(y=>sameItem(y,x));if(!on&&l.i.length>=IMAX)return toast(T('এই তালিকা ভরে গেছে','This list is full'));change(y=>{y.i=y.i.filter(z=>!sameItem(z,x));if(!on)y.i.push(x)});paint()},'alt'),paint=()=>{const on=l.i.some(y=>sameItem(y,x));b.textContent=on?T('আছে','Added'):T('যোগ করুন','Add');b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',b.textContent+': '+x.n)};paint();return h('div',{class:'litem'},h('span',{class:'go'},h('b',{},x.n),h('small',{},T(...LTYPE[x.t])+(x.s?' · '+x.s:''))),b)}):[h('p',{},T('এই নামে কিছু পাওয়া যায়নি।','Nothing by that name.'))]))};
  q.oninput=()=>{clearTimeout(tm);tm=setTimeout(look,200)};
  if(l.k==='mix'){const t=h('input',{type:'text',maxlength:500,'aria-label':T('নিজের লেখা বা লিংক','Your own words or a link'),placeholder:T('একটি শব্দ, পঙ্‌ক্তি বা লিংক লিখুন','A word, a line or a link')});main.append(h('form',{class:'findrow own',onsubmit:e=>{e.preventDefault();const v=t.value.trim();if(!v)return;if(l.i.length>=IMAX)return toast(T('এই তালিকা ভরে গেছে','This list is full'));change(y=>y.i.push({t:'note',id:newId(),n:v,s:''}));t.value=''}},t,h('button',{class:'btn alt'},T('লিখে রাখুন','Write it down'))))}
  const nm=h('input',{type:'text',maxlength:60,required:'',value:l.n,'aria-label':T('তালিকার নাম','Name of the list')});let sure=0;const del=btn(T('তালিকাটি মুছুন','Delete this list'),()=>{if(!sure){sure=1;del.textContent=subs.length?T('উপ-তালিকাসহ মুছবে। আবার চাপুন','This deletes its sub-lists too. Press again'):T('নিশ্চিত? আবার চাপুন','Sure? Press again');setTimeout(()=>{sure=0;del.textContent=T('তালিকাটি মুছুন','Delete this list')},4000);return}dropList(id);goList(up?up.id:'')},'quiet');
  main.append(h('details',{class:'card gap'},h('summary',{},T('নাম বদলান বা মুছুন','Rename or delete')),h('form',{class:'findrow',onsubmit:e=>{e.preventDefault();if(!nm.value.trim())return;editList(id,y=>{y.n=nm.value.trim().slice(0,60)});route()}},nm,h('button',{class:'btn alt'},T('নাম বদলান','Rename'))),del))}
{const b=buildMe;buildMe=function(){b();TABS.me[1].splice(1,0,sub('lists',T('আমার তালিকা','My lists'),listsPage))};buildMe();
 const s=TABS.music[1].find(x=>x.id==='songs'),f=s.fn;s.fn=async()=>{await f();main.querySelector('.findrow')?.append(h('button',{class:'chip',onclick:()=>goList('')},T('আমার তালিকা','My lists')))};
 const p=profilePage;profilePage=function(){p();if(anyMe())main.querySelector('.lvl')?.after(h('a',{class:'btn alt',href:'#me-lists',onclick:()=>{openList=''}},T('আমার তালিকা','My lists')))};
 document.addEventListener('click',e=>{if(e.target.closest('#side a[href="#me-lists"]')&&openList){openList='';if(location.hash==='#me-lists')route()}})}
