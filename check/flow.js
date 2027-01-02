// the whole account + আড্ডা journey on one page; used in desktop Chromium and in the app's own WebView
const log=(...a)=>console.log(new Date().toISOString().slice(14,19),...a);
exports.signup=async(p,base,id,pw)=>{const go=async x=>{await p.evaluate(x=>{location.hash=x},x);await p.waitForTimeout(700)};
 await p.goto(base+'#me-profile');await p.waitForTimeout(1500);
 await p.fill('input[autocomplete=nickname]','যাচাই');await p.fill('input[autocomplete=username]',id);const n=p.locator('input[autocomplete=new-password]');await n.nth(0).fill(pw);await n.nth(1).fill(pw);await p.selectOption('#main select',{index:3});
 await p.click('#main form button[type=submit], #main form button.btn:not([type=button])');await p.waitForFunction(()=>saveState()==='ok',null,{timeout:60000});log('signup saved');
 await go('me-lists');await p.fill('.newlist input','যাচাই তালিকা');await p.click('.newlist .findrow button');await p.waitForTimeout(500);await p.waitForFunction(()=>saveState()==='ok'&&myLists().length===1,null,{timeout:60000});log('list saved')};
exports.login=async(p,base,id,pw)=>{await p.goto(base+'#me-profile');await p.waitForTimeout(1500);await p.locator('#main button',{hasText:/লগইন|Log in/}).first().click();await p.fill('input[autocomplete=username]',id);
 const bad=p.locator('input[autocomplete=current-password]').first();const sub=p.locator('#main form button.btn:not([type=button])').first();
 await bad.fill(pw+'x');await sub.click();await p.waitForTimeout(6000);log('wrong password says:',(await p.locator('#main .err,#main [role=alert]').allInnerTexts()).join('|'));
 await bad.fill(pw);await sub.click();await p.waitForFunction(()=>myLists().some(l=>l.n==='যাচাই তালিকা'),null,{timeout:60000});log('login brought the list over')};
exports.adda=async(p,name)=>{const go=async x=>{await p.evaluate(x=>{location.hash=x},x);await p.waitForTimeout(700)};
 await go('adda-talk');await p.waitForSelector('#main form input[type=checkbox]',{timeout:40000});await p.fill('#main form input[autocomplete=nickname]',name);for(const c of await p.$$('#main form input[type=checkbox]'))await c.check();
 await p.locator('#main form button.btn').first().click();await p.waitForFunction(()=>addaMe,null,{timeout:40000});log('joined');await p.waitForTimeout(3000);
 await p.locator('#main button',{hasText:/নতুন আলোচনা|New topic/}).click();await p.fill('#main form input','যাচাইয়ের লেখা');await p.fill('#main form textarea','এটি একটি পরীক্ষা, একটু পরেই মুছে যাবে।');await p.locator('#main form button.btn').first().click();
 await p.waitForFunction(()=>/^#adda-talk-/.test(location.hash),null,{timeout:40000});await p.waitForSelector('.say',{timeout:40000});log('topic posted:',(await p.innerText('.say')).replace(/\n/g,' / '));const h=await p.evaluate(()=>location.hash);
 return h};
exports.addaDel=async p=>{await p.click('.say .dots');const d=p.locator('dialog .mi').first();await d.click();await p.waitForTimeout(300);await d.click();await p.waitForFunction(()=>location.hash==='#adda-talk',null,{timeout:40000});log('topic deleted')};
exports.del=async(p,pw)=>{await p.evaluate(()=>{location.hash='me-profile'});await p.waitForTimeout(1200);const d=p.locator('#main details',{hasText:/অ্যাকাউন্ট মুছে|Delete my account/});await d.locator('summary').click();await d.locator('input[type=password]').fill(pw);const b=d.locator('button:not([type=button])').last();await b.click();await p.waitForTimeout(8000);log('after delete:',await p.evaluate(()=>saveState()+' '+!!localMe()))};
