// ---------- one account on every device: an ID and a password, kept by tools/inbox ----------
// The password never leaves the device. From it come two things: a key that locks what is saved, and a pass that proves whose it is.
// What is stored is already locked, so whoever holds the store cannot read it.
Object.assign(ERR,{bad_id:['আইডিতে ৪ থেকে ৩০টি অক্ষর দিন। বাংলা বা ছোট হাতের ইংরেজি অক্ষর, সংখ্যা, বিন্দু ও ড্যাশ চলবে।','Use 4 to 30 characters for the ID: Bangla or English letters, numbers, dots and dashes.'],id_taken:['এই আইডিটি আগেই কেউ নিয়েছেন। আরেকটি বাছুন।','Someone already has this ID. Choose another.'],id_wrong:['আইডি বা পাসওয়ার্ড ঠিক নয়।','That ID or password is not right.'],too_full:['অ্যাকাউন্টে আর জায়গা নেই। কিছু তালিকা মুছুন।','Your account is full. Delete some lists.']});
// IDs are offered only once the store says it can keep accounts (tools/inbox answers 2); until then an account lives on its device
const ACCOUNTS=()=>!server&&!!DROP&&!!SUB&&!!store.get('cloud',0);
let cloudAsk=0;
function cloudReady(){if(cloudAsk||server||!DROP||!SUB||store.get('cloud',0))return;cloudAsk=1;
  dropGet({}).then(d=>{if(!(d.geeti>=2))return;store.set('cloud',1);if(/^#me(-profile|-lists)?$/.test(location.hash)&&!main.contains(document.activeElement)&&!main.contains(tvFrame)&&!document.querySelector('dialog[open]')&&![...main.querySelectorAll('input')].some(i=>i.value!==i.defaultValue))route()}).catch(()=>{cloudAsk=0})}
{const p=profilePage;profilePage=function(){cloudReady();return p()}}
const cleanId=v=>{const s=String(v).normalize('NFKC').trim().toLowerCase();if(!/^[a-z0-9._\-\u0980-\u09ff]{4,30}$/.test(s))throw Error('bad_id');return s};
const utf=s=>new TextEncoder().encode(s);
async function passOf(id,pw){const salt=await SUB.digest('SHA-256',utf('geeti-account:'+id)),k=await SUB.importKey('raw',utf(pw.normalize('NFKC')),'PBKDF2',false,['deriveBits']),b=new Uint8Array(await SUB.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:310000},k,512));
  return{lock:await SUB.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']),auth:b64(b.slice(32))}}
const rawKey=raw=>SUB.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt']);
async function ask(a,d){const r=await dropSend({a,...d});if(r.error==='login_wrong')throw Error('id_wrong');if(r.error&&r.error!=='stale')throw Object.assign(Error(r.error),{said:1});if(!r.ok&&!r.error)throw Error('server_error');return r}

// ---- what an account carries, and how two copies become one
const carried=()=>({v:1,profile:localMe(),lists:cleanLists(rawLists()),songfav:store.get('songfav',[]),xp:store.get('xp',0),stars:store.get('stars',{}),badges:store.get('badges',{}),streak:store.get('streak',0),day:store.get('day','')});
function blend(base,ours,theirs){const set=x=>Array.isArray(x)?x.filter(y=>typeof y==='string'):[],n=x=>Number.isFinite(+x)?+x:0,obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  const was=new Set(set(base?.songfav)),o=new Set(set(ours.songfav)),t=new Set(set(theirs.songfav)),p=theirs.profile,good=p&&typeof p.name==='string'&&KIND[p.kind];
  const od=Date.parse(ours.day)||0,td=Date.parse(theirs.day)||0,late=od>td?ours:td>od?theirs:n(ours.streak)>=n(theirs.streak)?ours:theirs;
  return{v:1,profile:good&&(!ours.profile||!base||same(ours.profile,base.profile))?{...p,name:p.name.slice(0,60),avatar:String(p.avatar)}:ours.profile,lists:mergeLists(ours.lists,theirs.lists),
    songfav:[...new Set([...t,...o])].filter(x=>!was.has(x)||(o.has(x)&&t.has(x))),xp:base?Math.max(n(ours.xp),n(theirs.xp),n(ours.xp)+n(theirs.xp)-n(base.xp)):Math.max(n(ours.xp),n(theirs.xp)),
    stars:{...obj(theirs.stars),...obj(ours.stars)},badges:{...obj(theirs.badges),...obj(ours.badges)},streak:n(late.streak),day:String(late.day||'')}}
function carryIn(x){for(const k of['profile','lists','songfav','xp','stars','badges','streak','day'])store.set(k,x[k]);store.set('lvl',levelOf(pts()));refresh()}

// ---- keeping the two in step
// what went up last: if the answer was lost, meeting it again must not count its points twice
let sent='';
let saving=null,saveAt=0,saveFail=0,lookAt=0;
const link=()=>active()?.cid?active():null,setLink=x=>{const c=active();if(c)store.set('active',{...c,...x})};
const unsaved=()=>JSON.stringify(carried())!==JSON.stringify(store.get('syncbase',null));
// the line on the page speaks of the lists; points may lag behind a little
const listsWait=()=>{const b=store.get('syncbase',null),c=carried();return JSON.stringify([c.lists,c.songfav])!==JSON.stringify([b?.lists,b?.songfav])};
window.saveState=()=>{const c=link();if(!ACCOUNTS())return me?'ok':localMe()?'here':'none';if(!c)return localMe()?'here':'none';if(c.trouble)return c.trouble;return saveFail||!navigator.onLine?(c.pend||listsWait()?'off':'ok'):c.pend||listsWait()?'wait':'ok'};
const sealAll=async(c,x)=>seal(await rawKey(unb(c.key)),utf(JSON.stringify(x)));
const openAll=async(c,s)=>JSON.parse(new TextDecoder().decode(await open_(await rawKey(unb(c.key)),s)));
const stillIn=c=>active()?.id===c.id;
function takeIn(theirs,rev){const before=JSON.stringify(rawLists()),x=blend(JSON.stringify(theirs)===sent?theirs:store.get('syncbase',null),carried(),theirs);carryIn(x);store.set('syncbase',theirs);setLink({rev});
  if(before!==JSON.stringify(rawLists())&&location.hash==='#me-lists'&&!main.contains(document.activeElement)&&!main.contains(tvFrame)&&!document.querySelector('dialog[open]'))route()}
function save(pull){if(!ACCOUNTS()||!link()||link().trouble)return Promise.resolve();if(saving)return saving;
  const run=async()=>{let c=link();if(!c||c.trouble)return;
    if(c.pend){const x=carried();const r=await ask('new',{id:c.cid,auth:c.auth,wrap:c.pend,data:await sealAll(c,x)});if(!stillIn(c))return;store.set('syncbase',x);setLink({pend:undefined,rev:r.rev});return}
    if(pull){const r=await ask('get',{id:c.cid,auth:c.auth,rev:c.rev||0});if(!stillIn(c))return;if(r.data)takeIn(await openAll(c,r.data),r.rev)}
    for(let n=0;n<4&&unsaved();n++){c=link();const x=carried();sent=JSON.stringify(x);const r=await ask('put',{id:c.cid,auth:c.auth,rev:c.rev||0,data:await sealAll(c,x)});if(!stillIn(c))return;
      if(r.error==='stale')takeIn(await openAll(c,r.data),r.rev);else{store.set('syncbase',x);setLink({rev:r.rev})}}};
  saving=(navigator.locks?navigator.locks.request('geeti-save',run):run()).then(()=>{saveFail=0;saveAt=Date.now()},e=>{saveFail++;saveAt=Date.now();if(e.message==='id_wrong')setLink({trouble:'relog'});if(e.message==='id_taken')setLink({trouble:'taken'})}).finally(()=>{saving=null;saveLine.draw?.()});
  saveLine.draw?.();return saving}
let saveSoon;window.onLists=()=>{saveLine.draw?.();clearTimeout(saveSoon);saveSoon=setTimeout(()=>save(),1500)};
// lists go up at once; points and stars every two minutes, or when the page is put away. After a failure the wait grows
setInterval(()=>{if(document.hidden||!link()||!navigator.onLine)return;if(Date.now()-saveAt>(saveFail?Math.min(6e5,15e3*2**saveFail):12e4)&&(link().pend||unsaved()))save()},5000);
document.addEventListener('visibilitychange',()=>{if(!link())return;if(document.hidden){if(link().pend||unsaved())save()}else if(Date.now()-lookAt>6e4){lookAt=Date.now();save(1)}});
addEventListener('online',()=>{saveFail=0;save(1)});addEventListener('offline',()=>saveLine.draw?.());
setTimeout(()=>{lookAt=Date.now();Promise.resolve(window.READY).then(()=>save(1))},800);

// ---- opening an account, logging in on a new device
async function openCloud(cid,pw){const c=active();if(!c)throw Error('pw_none');cid=cleanId(cid);const{lock,auth}=await passOf(cid,pw);
  store.set('active',{id:c.id,key:c.key,cid,auth,rev:0,pend:await seal(lock,unb(c.key))});localStorage.removeItem('shikhi-syncbase');store.set('accounts',accts().map(a=>a.id===c.id?{...a,cid}:a));
  await save();if(link()?.trouble==='taken'){store.set('active',{id:c.id,key:c.key});store.set('accounts',accts().map(a=>{if(a.id!==c.id)return a;const{cid,...b}=a;return b}));throw Error('id_taken')}}
async function cloudIn(cid,pw){cid=cleanId(cid);if(active()&&active().cid!==cid)throw Error('id_wrong');const{lock,auth}=await passOf(cid,pw),r=await ask('get',{id:cid,auth,rev:0});let raw;try{raw=await open_(lock,r.wrap)}catch{throw Error('id_wrong')}
  const key=b64(raw),theirs=await openAll({key},r.data),old=accts().find(a=>a.cid===cid),salt=crypto.getRandomValues(new Uint8Array(16)),wrap=await seal(await kek(pw,salt),raw);
  // this device may hold this account already, sealed at the last log-out; or things a visitor did before logging in
  let kept=null;if(old&&active()?.id!==old.id&&old.data)try{kept=JSON.parse(new TextDecoder().decode(await open_(await rawKey(raw),old.data)))}catch{}
  if(kept){wipe();for(const k in kept)localStorage.setItem(k,kept[k])}else if(!old||active()?.id!==old.id)localStorage.removeItem('shikhi-syncbase');
  const x=blend(store.get('syncbase',null),carried(),theirs);carryIn(x);store.set('syncbase',theirs);const id=old?.id||newId();
  store.set('accounts',[...accts().filter(a=>a.id!==id),{id,cid,name:x.profile.name,avatar:x.profile.avatar,salt:b64(salt),wrap}]);store.set('active',{id,key,cid,auth,rev:r.rev});location.hash='me-profile';location.reload()}
const idField=()=>field(T('আইডি','ID'),{autocomplete:'username',autocapitalize:'off',spellcheck:'false',required:'',maxlength:30});
const idNote=()=>small(T('আইডি আর পাসওয়ার্ড দিয়ে যেকোনো ফোনে লগইন করা যায়। আইডিতে ফোন নম্বর বা ইমেইল দেবেন না। পাসওয়ার্ড ভুলে গেলে কেউ ফিরিয়ে দিতে পারবে না, তাই দুটোই লিখে রাখুন।','Your ID and password log you in on any device. Do not use your phone number or e-mail as the ID. If you forget the password nobody can recover it, so write both down.'));
function cloudForm(cid=''){const[il,i]=idField(),[pl,p]=pwField(T('পাসওয়ার্ড','Password'),'current-password');i.value=cid;return formOf([il,pl],T('লগইন','Log in'),()=>cloudIn(i.value,p.value))}
// someone who already has an account on this device picks an ID for it
function idBox(a){const c=active(),t=c?.trouble;if(t==='relog')return h('section',{class:'note'},h('b',{},T('আবার লগইন করুন','Log in again')),h('p',{},T('অন্য যন্ত্রে পাসওয়ার্ড বদলানো হয়েছে, অথবা অ্যাকাউন্টটি মুছে ফেলা হয়েছে। এই যন্ত্রের তালিকা ঠিক আছে।','The password was changed on another device, or the account was deleted. The lists on this device are safe.')),cloudForm(c.cid));
  if(c?.cid&&!t)return h('p',{},T('আইডি: ','ID: '),h('b',{},c.cid));
  const[il,i]=idField(),[pl,p]=pwField(T('এখনকার পাসওয়ার্ড','Current password'),'current-password');return h('section',{class:'note'},h('b',{},t==='taken'?T(...ERR.id_taken):T('আইডি বাছুন','Choose an ID')),h('p',{},T('তাহলে আপনার তালিকা ও অগ্রগতি আপনার অ্যাকাউন্টে জমা থাকবে, সব ফোনে পাবেন।','Your lists and progress will then be saved in your account, on every device.')),formOf([il,pl],T('সংরক্ষণ','Save'),async()=>{await unwrap(a,p.value);await openCloud(i.value,p.value);route()}),idNote())}
async function cloudKey(cur,next){const c=link();if(!c)return;const{lock,auth}=await passOf(c.cid,next),w=await seal(lock,unb(c.key));
  if(c.pend)return setLink({auth,pend:w});const old=(await passOf(c.cid,cur)).auth;
  await ask('key',{id:c.cid,auth:old,auth2:auth,wrap:w}).catch(async e=>{if(e.message!=='id_wrong')throw e;await ask('get',{id:c.cid,auth,rev:1e9})});setLink({auth})}
async function cloudGone(){const c=link();if(c&&!c.pend&&!c.trouble)await ask('del',{id:c.cid,auth:c.auth})}
