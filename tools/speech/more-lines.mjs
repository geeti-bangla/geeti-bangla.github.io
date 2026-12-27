// Adds the sentences of site/lessons-data.js that nobody has spoken yet to the end of the list of spoken lines.
// The list is only ever added to: a line's place in it is the address of its sound.
import fs from 'node:fs';
const w={};const read=f=>fs.readFileSync('site/'+f,'utf8');new Function('window',read('lines.js'))(w);
const L=JSON.parse(fs.readFileSync('tools/speech/lines.json','utf8')),nfc=s=>s.normalize('NFC');
if(L.length!==Object.keys(w.LINES).length)throw Error('lines.json and lines.js differ');
const have=new Set(L.map(nfc)),say=new Function(read('lessons-data.js')+';return newSay()')(),add=[];
for(const s of say)if(!have.has(nfc(s))){have.add(nfc(s));add.push(s)}
for(const s of add){w.LINES[s]=L.length;L.push(s)}
fs.writeFileSync('tools/speech/lines.json','['+L.map(s=>JSON.stringify(s)).join(', ')+']');
fs.writeFileSync('site/lines.js','window.LINES='+JSON.stringify(w.LINES)+';\n');
console.log(add.length,'lines added,',L.length,'in all,',add.join('').length,'letters');
