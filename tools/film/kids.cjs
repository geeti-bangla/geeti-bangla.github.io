module.exports=async({p,w,cap,go,tap,roll})=>{
await w(1200);await cap('ছোটদের গীতি: সব কিছু কথা বলে');await go('kids');await w(1500);await roll(1100,4500);await w(600);
await cap('বড় বড় অক্ষর, চাপলেই শোনা যায়');await go('kids-alpha');await w(1000);await tap(p.locator('#main button',{hasText:/^আ$/}).first());await w(1200);await p.evaluate(()=>scrollTo({top:60,behavior:'smooth'}));await w(2200);
await cap('আঙুল দিয়ে অক্ষর লেখো');await go('kids-write');await w(3600);
await cap('ছবি দেখে শব্দ গড়ো');await go('kids-build');await w(3600);
await cap('যেটার নাম শুনবে, সেটাতে চাপো');await go('kids-find');await w(3600);
await cap('বেলুন ফাটাও');await go('kids-balloon');await w(4200);
await cap('নিজের মনের রঙে রাঙাও');await go('kids-colour');await w(800);
const sw=p.locator('#main .pots .pot'),parts=p.locator('#main .pad [data-f]'),m=await parts.count();await p.evaluate(()=>scrollBy({top:150,behavior:'smooth'}));await w(700);
for(let i=0;i<Math.min(9,m);i++){await sw.nth([4,1,0,2,6,3,5,8,7][i]).click();await w(250);await parts.nth(i).dispatchEvent('click');await w(520)}await w(1000);
await cap('গুনে দেখো, কয়টা আছে?');await go('kids-count');await w(2000);{const k=await p.locator('#main .kcount span').count(),d='০১২৩৪৫৬৭৮৯'[k];await tap(p.locator('#main .knum',{hasText:d}).first());await w(1500)}
await cap('ধাঁধার উত্তর খোঁজো');await go('kids-riddle');await w(3600);
await cap('কার ছায়া, বলো তো?');await go('kids-shadow');await w(3600);
await cap('ছবির দেশে ঘুরে বেড়াও');await go('kids-scene');await w(800);await roll(220,1200);await w(3000);
await cap('ছড়া শোনো, কেউ একজন পড়ে শোনাবে');await go('kids-rhyme');await w(900);await roll(600,3000);await w(900);
await cap('জানার জগৎ: পশুপাখি, নদী, আকাশ');await go('kids-know');await w(3600);
await cap('ছোটদের গীতি: মজায় মজায় বাংলা');await go('kids-home');await w(3200);await cap('');await w(900)};
