const {_android}=require('/tmp/pw/node_modules/playwright'),{execSync}=require('child_process'),F=require('./flow.js'),fs=require('fs');
const shot=n=>fs.writeFileSync(`shots/${n}.png`,execSync('adb exec-out screencap -p',{maxBuffer:5e7}));
(async()=>{const [dev]=await _android.devices(),w=await dev.webView({pkg:'app.geeti.bangla'}),p=await w.page();p.setDefaultTimeout(60000);let errs=[];p.on('pageerror',e=>errs.push(e.message.slice(0,200)));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url())});
const step=async(n,f)=>{try{return await f()}catch(e){console.log('FAIL',n,e.message.split('\n')[0]);shot('fail-'+n)}},base='http://localhost:8102/index.html';
console.log('native app:',await p.evaluate(()=>!!window.Capacitor?.isNativePlatform?.()),'size',await p.evaluate(()=>innerWidth+'x'+innerHeight),await p.evaluate(()=>navigator.userAgent));
await p.evaluate(()=>localStorage.setItem('shikhi-ui','"bn"'));await p.goto(base);await p.waitForTimeout(3000);shot('1-home');
console.log('app-download button inside the app:',await p.evaluate(()=>!!document.querySelector('#get a')?.offsetParent));
for(const[h,n]of[['history','2-history'],['kids','3-kids'],['learn-vowels','4-vowels'],['keyboard','5-keyboard-page']]){await p.evaluate(x=>{location.hash=x;scrollTo(0,0)},h);await p.waitForTimeout(1500);shot(n)}
await step('back',async()=>{await p.evaluate(()=>{location.hash='history'});await p.waitForTimeout(700);await p.evaluate(()=>{location.hash='library'});await p.waitForTimeout(700);execSync('adb shell input keyevent 4');await p.waitForTimeout(1500);console.log('back button goes to',await p.evaluate(()=>location.hash))});
const id='jachai'+Date.now().toString(36),pw='Porikkha-'+Math.random().toString(36).slice(2,10);
if(await step('signup',async()=>{await F.signup(p,base,id,pw);return 1})){shot('6-signed-up');if(await step('adda',()=>F.adda(p,'যাচাই '+id.slice(-4)))){shot('7-adda');await step('addaDel',()=>F.addaDel(p))}await step('del',()=>F.del(p,pw));shot('8-deleted')}
let last='';globalThis.lastPage=()=>last;const ids=await p.evaluate(()=>{const s=new Set(['home']);for(const[k,[,l]]of Object.entries(TABS)){s.add(k);(l||[]).forEach(x=>x.id&&s.add(k+'-'+x.id))}return[...s]});let bad=0;
for(const id of ids){if(process.env.V)console.log(id);errs=[];last=id;await p.evaluate(x=>{location.hash=x},id);await p.waitForTimeout(450);const r=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.querySelector('#main').innerText.trim().length]);if(errs.length||r[0]>1||r[1]<15){bad++;console.log('page',id,'wider by',r[0],'text',r[1],errs.join(' ; '))}}
console.log(ids.length,'pages opened,',bad,'with a problem');
await dev.close()})().catch(e=>{console.log('FAIL all',e.message.slice(0,200),'at',globalThis.lastPage?.());process.exit(1)})
