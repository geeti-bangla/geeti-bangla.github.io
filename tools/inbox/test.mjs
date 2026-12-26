// Runs Code.gs and Forum.gs against a small stand-in for Google's services. `node tools/inbox/test.mjs`; with `serve` it answers on port 8099 for trying the page.
import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';import http from 'node:http';
const here=new URL('.',import.meta.url).pathname,un=v=>typeof v==='string'&&v[0]==="'"?v.slice(1):v;
export function world(){
  const props={},cache=new Map(),files=new Map(),books=new Map();let ids=0,free=true;
  const sheet=()=>{const g=[],s={rows:g,name:'',setName(n){s.name=n;return s},setFrozenRows(){},appendRow(r){g.push(r.map(un))},deleteRow(n){g.splice(n-1,1)},getDataRange:()=>({getValues:()=>g.map(r=>[...r])}),
    getRange(a,b,n=1,m=1){if(typeof a==='string'){const col=a.charCodeAt(0)-65;return{setDataValidation(){},createTextFinder:t=>({matchEntireCell(){return this},findNext(){const i=g.findIndex(r=>String(r[col]).toLowerCase()===String(t).toLowerCase());return i<0?null:{getRow:()=>i+1}}})}}
      return{getValues:()=>g.slice(a-1,a-1+n).map(r=>Array.from({length:m},(_,i)=>r[b-1+i]??'')),setValue(v){g[a-1][b-1]=un(v)},setValues(v){v.forEach((r,i)=>r.forEach((x,j)=>{g[a-1+i][b-1+j]=un(x)}))},clearContent(){}}}};return s};
  const file=(id,body)=>({getId:()=>id,moveTo(){},setTrashed(){files.delete(id)},setContent(x){files.set(id,x)},getBlob:()=>({getDataAsString:()=>files.get(id)}),body});
  const book=id=>{const l=books.get(id);return{getId:()=>id,getSheets:()=>l,insertSheet(n){const s=sheet();s.name=n;l.push(s);return s},getSheetByName:n=>l.find(s=>s.name===n)}};
  const ctx={console,JSON,Date,PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]??null,setProperty(k,v){props[k]=String(v)},setProperties(o){Object.assign(props,o)}})},
    CacheService:{getScriptCache:()=>({get:k=>cache.get(k)??null,getAll:l=>Object.fromEntries(l.filter(k=>cache.has(k)).map(k=>[k,cache.get(k)])),put(k,v){if(Buffer.byteLength(v)>1e5)throw Error('too big');cache.set(k,String(v))},remove(k){cache.delete(k)},removeAll(l){l.forEach(k=>cache.delete(k))}})},
    LockService:{getScriptLock:()=>({tryLock(){if(!free)throw Error('the lock was asked for twice');free=false;return true},releaseLock(){free=true}})},
    SpreadsheetApp:{create(){const id='b'+ ++ids;books.set(id,[sheet()]);return book(id)},openById:book,flush(){},newDataValidation:()=>({requireValueInList(){return this},build(){}})},
    DriveApp:{createFolder:()=>({getId:()=>'d'+ ++ids}),getFolderById:()=>({createFile(n,b){const id='f'+ ++ids;files.set(id,b);return file(id)}}),getFileById:id=>file(id),getStorageLimit:()=>15e9,getStorageUsed:()=>1e9},
    ContentService:{MimeType:{},createTextOutput:t=>({setMimeType:()=>t})},
    Utilities:{getUuid:()=>crypto.randomUUID(),DigestAlgorithm:{},Charset:{},computeDigest:(a,s)=>[...crypto.createHash('sha256').update(s).digest()].map(b=>b>127?b-256:b),formatDate:d=>d.toISOString().slice(0,10),base64Encode:b=>Buffer.from(b).toString('base64')}};
  vm.createContext(ctx);vm.runInContext(['Code.gs','Forum.gs'].map(f=>fs.readFileSync(here+f,'utf8')).join('\n'),ctx);
  return{post:d=>JSON.parse(ctx.doPost({postData:{contents:JSON.stringify(d)}})),get:q=>JSON.parse(ctx.doGet({parameter:q})),tab:n=>books.get(props.FORUM).find(s=>s.name===n).rows,forget:()=>cache.clear()}}
export const person=n=>({id:n,auth:crypto.createHash('sha256').update(n).digest('base64')});
const sealed='A'.repeat(16)+'.'+'B'.repeat(44);

if(process.argv[2]==='serve'){const w=world();
  http.createServer((q,r)=>{let b='';q.on('data',x=>b+=x).on('end',()=>{r.setHeader('Access-Control-Allow-Origin','*');r.setHeader('Content-Type','application/json');const u=new URL(q.url,'http://x');
    if(u.pathname==='/mod'){w.tab('সদস্য').forEach(m=>{if(m[2]===u.searchParams.get('n'))m[3]='দেখভাল'});w.forget();return r.end('{}')}
    r.end(JSON.stringify(q.method==='POST'?w.post(JSON.parse(b)):w.get(Object.fromEntries(u.searchParams))))})}).listen(8099)}
else{const w=world(),ok=(c,m)=>{if(!c){console.error('FAILED: '+m);process.exitCode=1}},is=(r,e,m)=>ok(e===true?r.ok===true:r.error===e,`${m}: ${JSON.stringify(r).slice(0,200)}`);
  const P=Object.fromEntries(['rina','babu','mita','kamal','tuli','boss'].map(n=>[n,person(n)])),f=(n,a,d={})=>w.post({...(n?P[n]:{}),a:'f.'+a,...d});
  ok(w.get({}).geeti===3,'says that আড্ডা is here');
  is(f(null,'list'),true,'a visitor may look before anything exists');is(f('rina','list'),'login_wrong','no account, no entry');
  for(const p of Object.values(P))is(w.post({a:'new',...p,wrap:sealed,data:sealed}),true,'account');
  is(f('rina','new',{kind:'topic',title:'ক',text:'খ',cat:'song'}),'join_first','must join first');
  is(f('rina','join',{name:'রিনা',rules:true}),'must_agree','18+ must be ticked');
  for(const[n,b]of[['rina','রিনা'],['babu','বাবু'],['mita','মিতা'],['kamal','কামাল'],['tuli','তুলি'],['boss','হাসিব']])is(f(n,'join',{name:b,adult:true,rules:true}),true,'join '+n);
  w.post({a:'new',...person('copy'),wrap:sealed,data:sealed});P.copy=person('copy');is(f('copy','join',{name:' রি না',adult:true,rules:true}),'name_taken','no second রিনা');is(f('copy','join',{name:'গীতি টিম',adult:true,rules:true}),'name_kept','nobody poses as গীতি');
  w.tab('সদস্য').find(r=>r[2]==='হাসিব')[3]='দেখভাল';w.forget();
  // a topic waits, then is let through
  const t=f('rina','new',{kind:'topic',title:'লালনের গান',text:'=১+১ কার গলায় ভালো লাগে?',cat:'song',n:'1'});is(t,true,'topic');ok(t.s==='wait','topic waits');
  ok(f('rina','new',{kind:'topic',title:'লালনের গান',text:'আবার',cat:'song',n:'1'}).rid===t.rid,'a repeated send makes no second topic');
  is(f(null,'room',{rid:t.rid}),'not_found','waiting topic unseen by visitors');is(f('babu','room',{rid:t.rid}),'not_found','nor by members');is(f('rina','room',{rid:t.rid}),true,'its writer sees it');
  is(f('rina','judge',{pid:t.rid,ok:true}),'bad_request','only moderators judge');is(f('babu','queue'),'bad_request','only moderators see the queue');
  ok(f('boss','queue').wait.length===1,'queue');is(f('boss','judge',{pids:[t.rid],ok:true}),true,'judge');
  let r=f(null,'room',{rid:t.rid});ok(r.posts?.[0].t.startsWith('=১+১'),'seen by all, words untouched');ok(f(null,'room',{rid:t.rid,tag:r.tag}).same,'nothing new, nothing sent');
  for(let i=0;i<3;i++)is(f('babu','say',{rid:t.rid,text:'উত্তর '+i,n:'b'+i}),true,'reply');
  ok(f(null,'room',{rid:t.rid}).posts.length===1,'replies wait');ok(f('babu','room',{rid:t.rid}).posts.length===4,'their writer sees them');
  f('boss','judge',{pids:f('boss','queue').wait.map(p=>p.id),ok:true});ok(f(null,'room',{rid:t.rid}).posts.length===4,'and then all do');
  is(f('babu','say',{rid:t.rid,text:'আবার',n:'c'}),true,'fourth');ok(f(null,'room',{rid:t.rid}).posts.length===4,'every later one waits too');
  ok(f(null,'list').rooms[0].p===4,'count');
  // what may not be said
  for(const x of['দেখুন https://a.b','আমার পেজ facebook.com/x','০১৭১২-৩৪৫৬৭৮ এ ফোন দিন','call +1 212 555 1234 77','212-555-1234','a@b.com'])ok(/^no_/.test(f('babu','say',{rid:t.rid,text:x}).error),'refused: '+x);
  for(const x of['১৯৫২-১৯৭১ সালের কথা','১৭৫৭, ১৮৫৭, ১৯৪৭ আর ১৯৭১','ঠিক।আমিও তাই ভাবি','দাম ০.৫ টাকা'])ok(f('mita','say',{rid:t.rid,text:x,n:x}).ok,'allowed: '+x);
  // a group
  const g=f('rina','new',{kind:'group',title:'লালন ভক্ত',text:'গান নিয়ে আলাপ',cat:'song',n:'g'});is(g,true,'group');is(f('babu','sit',{rid:g.rid}),'not_found','a waiting group is closed');
  ok(f('boss','queue').groups.length===1,'group in queue');f('boss','judge',{gid:g.rid,ok:true});is(f('babu','sit',{rid:g.rid}),true,'join group');
  is(f('rina','say',{rid:g.rid,text:'স্বাগতম',n:'h'}),true,'chat');f('boss','judge',{pids:f('boss','queue').wait.map(p=>p.id),ok:true});
  ok(f('babu','room',{rid:g.rid}).posts.length===1,'chat seen inside');ok(f('kamal','room',{rid:g.rid}).out&&!f('kamal','room',{rid:g.rid}).posts,'not outside');ok(f(null,'room',{rid:g.rid}).out,'nor by visitors');is(f('kamal','say',{rid:g.rid,text:'আমি'}),'not_in','nor written to');
  const chat=f('babu','room',{rid:g.rid}).posts[0].id;is(f('kamal','report',{pid:chat,why:'rude'}),'not_found','no reporting what one cannot see');
  is(f('babu','rise',{rid:g.rid,mid:'0'.repeat(12)}),'bad_request','only the owner removes others');const babu=w.tab('সদস্য').find(r=>r[2]==='বাবু')[0];
  is(f('rina','rise',{rid:g.rid,mid:babu}),true,'owner removes');ok(f('babu','room',{rid:g.rid}).out,'removed at once');is(f('babu','sit',{rid:g.rid}),'barred','and cannot come back');ok(f(null,'list').rooms.find(x=>x.id===g.rid).w===1,'seats counted');
  // reports
  const bad=f(null,'room',{rid:t.rid}).posts[1].id;for(const n of['rina','rina','mita'])f(n,'report',{pid:bad,why:'rude'});ok(f(null,'room',{rid:t.rid}).posts.some(p=>p.id===bad),'two people do not hide it');
  f('kamal','report',{pid:bad,why:'spam'});ok(!f(null,'room',{rid:t.rid}).posts.some(p=>p.id===bad),'three do');ok(f('boss','queue').told[0].why.length===3,'moderator is told');
  f('boss','judge',{pid:bad,ok:true});f('tuli','report',{pid:bad,why:'rude'});ok(f(null,'room',{rid:t.rid}).posts.some(p=>p.id===bad)&&!f('boss','queue').told.length,'a moderator’s yes stands');
  // block, shut, delete
  f('rina','block',{mid:babu,on:true,name:'বাবু'});ok(f('rina','list').me.blocks[0].m===babu,'block');f('boss','shut',{mid:babu,on:true});is(f('babu','say',{rid:t.rid,text:'আছি'}),'shut','shut out');
  is(f('mita','del',{pid:bad}),'not_found','nobody deletes another’s');is(f('babu','del',{pid:bad}),true,'one may delete one’s own even then');ok(!w.tab('লেখা').find(r=>r[0]===bad)[7],'the words are gone');
  is(w.post({a:'put',...P.rina,rev:1,data:sealed}),true,'accounts still work');is(w.post({a:'del',...P.rina}),true,'account deleted');is(f('rina','list'),'login_wrong','no way back in');is(f(null,'room',{rid:t.rid}),'not_found','their topic is gone');
  ok(!JSON.stringify([w.tab('সদস্য'),w.tab('লেখা'),w.tab('আলোচনা ও দল'),w.tab('কে কোন দলে')]).includes('রিনা'),'no trace of the name');
  // a long room keeps its newest posts ready and gives the rest on asking
  const l=f('boss','new',{kind:'topic',title:'লম্বা',text:'শুরু',cat:'other',n:'L'});ok(l.s==='ok','a moderator’s own words appear at once');const x='ক'.repeat(1400);for(let i=0;i<30;i++)is(f('boss','say',{rid:l.rid,text:i+' '+x,n:'l'+i}),true,'long '+i);
  r=f(null,'room',{rid:l.rid});ok(r.cut&&r.posts.at(-1).t.startsWith('29'),'newest kept');const m=f(null,'room',{rid:l.rid,before:r.posts[0].id});ok(m.posts.length+r.posts.length===31&&!m.cut,'older on asking');
  w.forget();ok(f(null,'room',{rid:l.rid}).posts.length===r.posts.length,'same after the cache empties');
  if(!process.exitCode)console.log('আড্ডা: all checks passed')}
