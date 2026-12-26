// আড্ডা: the forum, its groups and their group chats. Lives in the same Apps Script project as Code.gs and uses its accounts.
// Unlike what an account carries, what people write here is not locked: moderators must be able to read it.
// Who may do what:
//   anyone reads topics; members (18+, with an ID) write, open groups and join them;
//   every post, every chat message and every new group waits until a moderator lets it through (Hasib's choice, 2026-12-26);
//   only those in a group, and moderators, read its chat.
// To make someone a moderator: in the sheet "গীতির আড্ডা", tab "সদস্য", choose দেখভাল under ভূমিকা. It counts within ten minutes.
// after this many approved posts a member's words would appear at once; Infinity: never, everything is looked at first
const TRUST_AFTER = Infinity;
const HIDE_AT = 3, SEATS = 100, TALK_MAX = 1500, CHAT_MAX = 500, POSTS_PER_DAY = 3000, PAGE = 40, KEEP_CHARS = 28000;
const MOD = 'দেখভাল', SHUT = 'বন্ধ';
const FTABS = {
  members: ['সদস্য', ['সদস্য নম্বর', 'অ্যাকাউন্ট', 'নাম', 'ভূমিকা', 'অবস্থা', 'অনুমোদিত লেখা', '১৮+', 'ব্লক', 'যোগ দিয়েছেন']],
  rooms: ['আলোচনা ও দল', ['নম্বর', 'ধরন', 'শিরোনাম', 'পরিচয়', 'বিষয়', 'খুলেছেন', 'নাম', 'অবস্থা', 'খোলা', 'শেষ লেখা', 'লেখা', 'সদস্য']],
  posts: ['লেখা', ['নম্বর', 'কোথায়', 'সদস্য', 'নাম', 'দেখভাল', 'সময়', 'অবস্থা', 'লেখা', 'রিপোর্ট', 'রিপোর্ট দেখা হয়েছে']],
  seats: ['কে কোন দলে', ['চাবি', 'দল', 'সদস্য', 'নাম', 'অবস্থা', 'কবে']]
};
const FM = { id: 0, acct: 1, name: 2, role: 3, state: 4, good: 5, adult: 6, blocks: 7, at: 8 };
const FR = { id: 0, kind: 1, title: 2, about: 3, cat: 4, by: 5, name: 6, state: 7, at: 8, last: 9, n: 10, seats: 11 };
const FP = { id: 0, room: 1, by: 2, name: 3, mod: 4, at: 5, state: 6, text: 7, reports: 8, seen: 9 };
const FS = { id: 0, room: 1, by: 2, name: 3, state: 4, at: 5 };
const CATS = ['lang', 'book', 'song', 'past', 'learn', 'other'], WHYS = ['rude', 'spam', 'unsafe', 'private', 'other'];

let forumBook_;
function forumTab(k) {
  if (!forumBook_) {
    const p = PropertiesService.getScriptProperties();
    if (!p.getProperty('FORUM')) {
      const book = SpreadsheetApp.create('গীতির আড্ডা');
      Object.keys(FTABS).forEach((t, i) => {
        const s = i ? book.insertSheet(FTABS[t][0]) : book.getSheets()[0].setName(FTABS[t][0]);
        s.appendRow(FTABS[t][1]);
        s.setFrozenRows(1);
      });
      const pick = l => SpreadsheetApp.newDataValidation().requireValueInList(l, true).build(), m = book.getSheetByName(FTABS.members[0]);
      m.getRange('D2:D').setDataValidation(pick([MOD]));
      m.getRange('E2:E').setDataValidation(pick([SHUT]));
      DriveApp.getFileById(book.getId()).moveTo(DriveApp.getFolderById(prop('ACCOUNT_FILES')));
      p.setProperty('FORUM', book.getId());
    }
    forumBook_ = SpreadsheetApp.openById(p.getProperty('FORUM'));
  }
  return forumBook_.getSheetByName(FTABS[k][0]);
}
// the mark in front keeps the sheet from reading words as a number, a date or a formula
const asText = v => typeof v === 'string' && v ? "'" + v : v;
const forumAll = k => forumTab(k).getDataRange().getValues().slice(1);
const forumAdd = (k, v) => forumTab(k).appendRow(v.map(asText));
const forumSet = (k, row, col, v) => forumTab(k).getRange(row, col + 1).setValue(asText(v));
function forumFind(k, col, value) {
  const letter = String.fromCharCode(65 + col), s = forumTab(k), c = s.getRange(letter + ':' + letter).createTextFinder(value).matchEntireCell(true).findNext();
  if (!c || c.getRow() < 2) return null;
  const v = s.getRange(c.getRow(), 1, 1, FTABS[k][1].length).getValues()[0];
  return String(v[col]) === value ? { row: c.getRow(), v: v } : null;
}
const shortId = () => Utilities.getUuid().replace(/-/g, '').slice(0, 12);
const fcache = () => CacheService.getScriptCache();
const listOfJson = s => { try { const a = JSON.parse(s || '[]'); return Array.isArray(a) ? a : []; } catch (x) { return []; } };
// a value past the cache's size limit is simply not kept
const fkeep = (k, v, s) => { try { fcache().put(k, JSON.stringify(v), s); } catch (x) { fcache().remove(k); } };

// ---- who is asking. The check of ID and password is remembered for ten minutes, because a chat asks often
function forumWho(d) {
  if (d.id == null) return { m: null };
  const id = String(d.id), auth = String(d.auth || '');
  if (!/^[a-z0-9._\-\u0980-\u09ff]{4,30}$/.test(id) || !/^[A-Za-z0-9+\/]{43}=$/.test(auth) || !prop('ACCOUNTS')) return { error: 'login_wrong' };
  const key = 'u' + hash('geeti:' + id), pass = 'p' + hash(id + ':' + auth), c = fcache(), got = c.getAll(['fin' + key, 'fm' + key]);
  if (got['fin' + key] !== pass) {
    const r = enter(accountSheet(), key, pass);
    if (r.error) return r;
    c.put('fin' + key, pass, 600);
  }
  if (got['fm' + key]) return { key: key, m: JSON.parse(got['fm' + key]) };
  const r = prop('FORUM') ? forumFind('members', FM.acct, key) : null;
  if (!r) return { key: key, m: null };
  const v = r.v, m = { id: String(v[FM.id]), name: String(v[FM.name]), mod: v[FM.role] === MOD, shut: v[FM.state] === SHUT, good: Number(v[FM.good]) || 0, blocks: listOfJson(v[FM.blocks]) };
  fkeep('fm' + key, m, 600);
  return { key: key, m: m };
}
const trusted = m => m.mod || m.good >= TRUST_AFTER;
const meOut = m => m && { id: m.id, name: m.name, mod: m.mod, shut: m.shut, wait: !trusted(m), blocks: m.blocks };

// ---- words that must not go through: addresses of other places, and ways to reach a stranger privately
const latin = s => s.replace(/[০-৯]/g, c => String(c.charCodeAt(0) - 0x9e6));
function forumWords(v, most) {
  const t = String(v == null ? '' : v).normalize('NFC').replace(/[\u202a-\u202e\u2066-\u2069]/g, '').replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim();
  if (!t) return { error: 'empty' };
  if (t.length > most) return { error: 'too_long' };
  const n = latin(t);
  if (/https?:|www\.|\b[a-z0-9-]+\.(com|net|org|me|info|io|co|bd|in|xyz|link|app|ly|gg|tv|site|online)\b/i.test(n)) return { error: 'no_links' };
  if (/[^\s@]+@[^\s@]+\.[^\s@]+/.test(n) || /(\+|\b0)(?:[\s\-.()]*\d){9,}/.test(n) || /\d{10,}/.test(n) || /\(?\d{3}\)?[\s\-.]\d{3}[\s\-.]\d{4}\b/.test(n)) return { error: 'no_contact' };
  return { t: t };
}

// ---- the newest posts of one room, kept ready. Only whoever holds the lock may fill or change them, so none is lost in between
const postOf = v => ({ id: String(v[FP.id]), m: String(v[FP.by]), n: String(v[FP.name]), b: v[FP.mod] ? 1 : 0, at: new Date(v[FP.at]).getTime(), s: String(v[FP.state]), t: String(v[FP.text]), r: listOfJson(v[FP.reports]).length });
function forumTrim(a) { let n = 0, i = a.length; while (i > 0 && a.length - i < PAGE * 2 && (n += a[i - 1].t.length + 120) < KEEP_CHARS) i--; return { cut: i > 0, a: a.slice(i) }; }
function forumPosts(rid, held) {
  const got = fcache().get('fp' + rid);
  if (got) return JSON.parse(got);
  const lock = held ? null : LockService.getScriptLock();
  if (lock && !lock.tryLock(15000)) return null;
  try {
    const x = forumTrim(forumAll('posts').filter(v => String(v[FP.room]) === rid && v[FP.state] !== 'gone').map(postOf));
    fkeep('fp' + rid, x, 21600);
    return x;
  } finally { if (lock) lock.releaseLock(); }
}
const forumDrop = rid => fcache().removeAll(['fp' + rid, 'flist']);
const mayRead = (p, m) => p.s === 'ok' || (m && (m.mod || p.m === m.id));
const postOut = (p, m) => { const o = { id: p.id, m: p.m, n: p.n, at: p.at, t: p.t }; if (p.b) o.b = 1; if (p.s !== 'ok') o.s = p.s; if (m && m.mod && p.r) o.r = p.r; return o; };

const roomOf = v => ({ id: String(v[FR.id]), k: String(v[FR.kind]), t: String(v[FR.title]), d: String(v[FR.about]), c: String(v[FR.cat]), m: String(v[FR.by]), n: String(v[FR.name]), s: String(v[FR.state]), at: new Date(v[FR.at]).getTime(), last: new Date(v[FR.last]).getTime(), p: Number(v[FR.n]) || 0, w: Number(v[FR.seats]) || 0 });
function forumRooms() {
  const got = fcache().get('flist');
  if (got) return JSON.parse(got);
  if (!prop('FORUM')) return [];
  const all = forumAll('rooms').map(roomOf).filter(r => r.s !== 'gone').sort((a, b) => b.last - a.last);
  const l = [...all.filter(r => r.k === 'topic').slice(0, 100), ...all.filter(r => r.k === 'group').slice(0, 100)];
  fkeep('flist', l, 30);
  return l;
}
function forumSeat(gid, mid) {
  const k = 'fs' + gid + mid, got = fcache().get(k);
  if (got) return got;
  const r = forumFind('seats', FS.id, gid + mid), s = r ? String(r.v[FS.state]) : 'none';
  fcache().put(k, s, 600);
  return s;
}

function forum(d) {
  const act = FACTS[d.a];
  if (!act) return { error: 'bad_request' };
  const w = forumWho(d);
  if (w.error) return w;
  if (act.read) return act.read(d, w.m);
  if (!w.key) return { error: 'login_first' };
  if (d.a !== 'f.join') {
    if (!w.m) return { error: 'join_first' };
    if (w.m.shut && d.a !== 'f.del' && d.a !== 'f.block') return { error: 'shut' };
    if (act.mod && !w.m.mod) return { error: 'bad_request' };
  }
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { error: 'busy' };
  try { return act.write(d, w.m, w.key); } finally { SpreadsheetApp.flush(); lock.releaseLock(); }
}

function forumDay() {
  const p = PropertiesService.getScriptProperties(), day = Utilities.formatDate(new Date(), 'Asia/Dhaka', 'yyyy-MM-dd'), [d0, n0] = (p.getProperty('FORUMCOUNT') || '').split(' '), n = d0 === day ? Number(n0) : 0;
  if (n >= POSTS_PER_DAY) return false;
  p.setProperty('FORUMCOUNT', day + ' ' + (n + 1));
  return true;
}
function forumWrite(m, rid, id, text, state) {
  const now = new Date(), v = [id, rid, m.id, m.name, m.mod ? 1 : '', now, state, text, '', ''], old = fcache().get('fp' + rid);
  forumAdd('posts', v);
  if (old) { const x = JSON.parse(old), y = forumTrim([...x.a, postOf(v)]); fkeep('fp' + rid, { cut: x.cut || y.cut, a: y.a }, 21600); }
  return now;
}
// a member's row changed: forget what was remembered of it
function forumMember(mid, f) { const r = forumFind('members', FM.id, mid); if (r) { f(r); fcache().remove('fm' + r.v[FM.acct]); } return r; }

const FACTS = {
  // what is being talked about, which groups there are, and what the asker may do
  'f.list': { read: (d, m) => {
    const l = forumRooms().filter(r => r.s === 'ok' || (m && (m.mod || r.m === m.id)));
    const mine = m ? listOfJson(fcache().get('fg' + m.id)) : [];
    if (m && prop('FORUM') && !fcache().get('fg' + m.id)) { forumAll('seats').forEach(v => { if (String(v[FS.by]) === m.id && v[FS.state] === 'in') mine.push(String(v[FS.room])); }); fkeep('fg' + m.id, mine, 600); }
    return { ok: true, me: meOut(m), mine: mine, rooms: l };
  } },
  'f.room': { read: (d, m) => {
    const rid = String(d.rid || '');
    if (!/^[a-f0-9]{12}$/.test(rid) || !prop('FORUM')) return { error: 'not_found' };
    let r = forumRooms().find(x => x.id === rid);
    if (!r) { const f = forumFind('rooms', FR.id, rid); r = f && roomOf(f.v); }
    if (!r || r.s === 'gone' || (r.s !== 'ok' && !(m && (m.mod || r.m === m.id)))) return { error: 'not_found' };
    if (r.k === 'group' && !(m && (m.mod || (!m.shut && forumSeat(rid, m.id) === 'in')))) return { ok: true, me: meOut(m), room: r, out: true };
    if (d.before) {
      const all = forumAll('posts').filter(v => String(v[FP.room]) === rid && v[FP.state] !== 'gone').map(postOf), i = all.findIndex(p => p.id === String(d.before)), a = all.slice(0, Math.max(0, i)).filter(p => mayRead(p, m));
      return { ok: true, posts: a.slice(-PAGE).map(p => postOut(p, m)), cut: a.length > PAGE };
    }
    const x = forumPosts(rid);
    if (!x) return { error: 'busy' };
    const posts = x.a.filter(p => mayRead(p, m)).map(p => postOut(p, m)), tag = hash(JSON.stringify([posts, r.s, r.w, m && meOut(m)])).slice(0, 16);
    if (d.tag === tag) return { ok: true, same: true };
    const o = { ok: true, tag: tag, me: meOut(m), room: r, posts: posts, cut: x.cut };
    if (r.k === 'group' && m && (m.mod || r.m === m.id)) o.who = forumAll('seats').filter(v => String(v[FS.room]) === rid && v[FS.state] === 'in').map(v => ({ m: String(v[FS.by]), n: String(v[FS.name]) }));
    return o;
  } },
  'f.queue': { read: (d, m) => {
    if (!m || !m.mod) return { error: 'bad_request' };
    const names = {}, rooms = forumAll('rooms').map(roomOf);
    rooms.forEach(r => { names[r.id] = r.t; });
    const all = forumAll('posts').filter(v => v[FP.state] !== 'gone');
    return { ok: true, me: meOut(m), groups: rooms.filter(r => r.k === 'group' && r.s === 'wait'),
      wait: all.filter(v => v[FP.state] === 'wait').slice(0, 50).map(v => ({ ...postOut(postOf(v), m), room: names[v[FP.room]] })),
      told: all.filter(v => !v[FP.seen] && listOfJson(v[FP.reports]).length && v[FP.state] !== 'wait').slice(0, 50).map(v => ({ ...postOut(postOf(v), m), room: names[v[FP.room]], why: listOfJson(v[FP.reports]).map(x => x.w) })) };
  } },
  'f.join': { write: (d, m, key) => {
    if (m) return { ok: true, me: meOut(m) };
    if (d.adult !== true || d.rules !== true) return { error: 'must_agree' };
    const w = forumWords(d.name, 30), plain = s => s.normalize('NFKC').toLowerCase().replace(/[\s._\-\u200b-\u200d]/g, '');
    if (w.error || w.t.length < 2 || /[\n<>]/.test(w.t)) return { error: w.error === 'no_links' || w.error === 'no_contact' ? w.error : 'bad_name' };
    if (/গীতি|geeti|giti|admin|moderator|মডারেটর|অ্যাডমিন|দেখভাল/i.test(plain(w.t))) return { error: 'name_kept' };
    if (forumAll('members').some(v => plain(String(v[FM.name])) === plain(w.t))) return { error: 'name_taken' };
    const n = { id: shortId(), name: w.t, mod: false, shut: false, good: 0, blocks: [] };
    forumAdd('members', [n.id, key, n.name, '', '', 0, 'হ্যাঁ', '[]', new Date()]);
    fcache().remove('fm' + key);
    return { ok: true, me: meOut(n) };
  } },
  'f.new': { write: (d, m) => {
    const group = d.kind === 'group', t = forumWords(d.title, group ? 50 : 100), b = forumWords(d.text, group ? 300 : TALK_MAX);
    if (t.error || b.error) return { error: t.error || b.error };
    if (CATS.indexOf(d.cat) < 0) return { error: 'bad_request' };
    const again = 'fn' + m.id + clip(d.n, 40), was = fcache().get(again);
    if (was) return { ok: true, rid: was };
    if (often('fr' + m.id, 5, 21600, 1) || !forumDay()) return { error: 'slow_down' };
    const rid = shortId(), now = new Date(), s = (group ? m.mod : trusted(m)) ? 'ok' : 'wait', title = t.t.replace(/\n/g, ' ');
    // a topic and its first post share one number and one fate
    if (!group) forumWrite(m, rid, rid, b.t, s);
    forumAdd('rooms', [rid, group ? 'group' : 'topic', title, group ? b.t : '', d.cat, m.id, m.name, s, now, now, group ? 0 : 1, group ? 1 : 0]);
    if (group) { forumAdd('seats', [rid + m.id, rid, m.id, m.name, 'in', now]); fcache().removeAll(['fg' + m.id, 'fs' + rid + m.id]); }
    forumDrop(rid);
    fcache().put(again, rid, 900);
    return { ok: true, rid: rid, s: s };
  } },
  'f.say': { write: (d, m) => {
    const r = forumFind('rooms', FR.id, String(d.rid || '')), room = r && roomOf(r.v);
    if (!room || room.s !== 'ok') return { error: 'not_found' };
    if (room.k === 'group' && forumSeat(room.id, m.id) !== 'in') return { error: 'not_in' };
    const w = forumWords(d.text, room.k === 'group' ? CHAT_MAX : TALK_MAX);
    if (w.error) return w;
    const again = 'fn' + m.id + clip(d.n, 40);
    if (fcache().get(again)) return { ok: true };
    if (often('fw' + m.id, 40, 600, 1) || !forumDay()) return { error: 'slow_down' };
    const s = trusted(m) ? 'ok' : 'wait', now = forumWrite(m, room.id, shortId(), w.t, s);
    if (s === 'ok') { forumSet('rooms', r.row, FR.last, now); forumSet('rooms', r.row, FR.n, room.p + 1); fcache().remove('flist'); }
    fcache().put(again, '1', 900);
    return { ok: true, s: s };
  } },
  'f.sit': { write: (d, m) => {
    const r = forumFind('rooms', FR.id, String(d.rid || '')), room = r && roomOf(r.v);
    if (!room || room.k !== 'group' || room.s !== 'ok') return { error: 'not_found' };
    const x = forumFind('seats', FS.id, room.id + m.id), was = x && x.v[FS.state];
    if (was === 'in') return { ok: true };
    if (was === 'barred') return { error: 'barred' };
    if (room.w >= SEATS) return { error: 'group_full' };
    if (x) forumSet('seats', x.row, FS.state, 'in'); else forumAdd('seats', [room.id + m.id, room.id, m.id, m.name, 'in', new Date()]);
    forumSet('rooms', r.row, FR.seats, room.w + 1);
    fcache().removeAll(['fs' + room.id + m.id, 'fg' + m.id, 'flist']);
    return { ok: true };
  } },
  // leaving, or being put out by the group's owner or a moderator
  'f.rise': { write: (d, m) => {
    const r = forumFind('rooms', FR.id, String(d.rid || '')), room = r && roomOf(r.v), mid = String(d.mid || m.id);
    if (!room || room.k !== 'group') return { error: 'not_found' };
    if (mid !== m.id && !(m.mod || room.m === m.id)) return { error: 'bad_request' };
    const x = forumFind('seats', FS.id, room.id + mid);
    if (!x || x.v[FS.state] !== 'in') return { ok: true };
    forumSet('seats', x.row, FS.state, mid === m.id ? 'left' : 'barred');
    forumSet('rooms', r.row, FR.seats, Math.max(0, room.w - 1));
    fcache().removeAll(['fs' + room.id + mid, 'fg' + mid, 'flist']);
    return { ok: true };
  } },
  'f.del': { write: (d, m) => {
    const p = forumFind('posts', FP.id, String(d.pid || ''));
    if (!p || String(p.v[FP.by]) !== m.id) return { error: 'not_found' };
    forumErase(p);
    return { ok: true };
  } },
  'f.report': { write: (d, m) => {
    const p = forumFind('posts', FP.id, String(d.pid || '')), rid = p && String(p.v[FP.room]);
    if (!p || p.v[FP.state] === 'gone' || WHYS.indexOf(d.why) < 0) return { error: 'not_found' };
    const room = forumFind('rooms', FR.id, rid);
    if (room && room.v[FR.kind] === 'group' && !m.mod && forumSeat(rid, m.id) !== 'in') return { error: 'not_found' };
    if (often('ft' + m.id, 20, 3600, 1)) return { error: 'slow_down' };
    const l = listOfJson(p.v[FP.reports]);
    if (l.some(x => x.m === m.id)) return { ok: true };
    l.push({ m: m.id, w: d.why });
    forumSet('posts', p.row, FP.reports, JSON.stringify(l));
    // enough different people: out of sight until a moderator has looked, unless one already has
    if (l.length >= HIDE_AT && !p.v[FP.seen] && p.v[FP.state] === 'ok') forumState(p, 'hid');
    forumDrop(rid);
    return { ok: true };
  } },
  'f.block': { write: (d, m, key) => {
    const mid = String(d.mid || '');
    if (!/^[a-f0-9]{12}$/.test(mid) || mid === m.id) return { error: 'bad_request' };
    const l = m.blocks.filter(x => x.m !== mid);
    if (d.on) l.push({ m: mid, n: clip(d.name, 30) });
    forumMember(m.id, r => forumSet('members', r.row, FM.blocks, JSON.stringify(l.slice(-200))));
    return { ok: true, blocks: l.slice(-200) };
  } },
  // a moderator's yes or no to a post or a new group
  'f.judge': { mod: 1, write: (d, m) => {
    if (d.gid) {
      const g = forumFind('rooms', FR.id, String(d.gid));
      if (!g || g.v[FR.kind] !== 'group') return { error: 'not_found' };
      forumSet('rooms', g.row, FR.state, d.ok ? 'ok' : 'hid');
      forumDrop(String(d.gid));
      return { ok: true };
    }
    // several at once, so that a long queue can be let through in one go
    (Array.isArray(d.pids) ? d.pids : [d.pid]).slice(0, 50).forEach(pid => {
      const p = forumFind('posts', FP.id, String(pid || ''));
      if (!p || p.v[FP.state] === 'gone') return;
      const was = p.v[FP.state], rid = String(p.v[FP.room]);
      if (listOfJson(p.v[FP.reports]).length) forumSet('posts', p.row, FP.seen, 1);
      forumState(p, d.ok ? 'ok' : 'hid');
      if (d.ok && was === 'wait') {
        forumMember(String(p.v[FP.by]), r => forumSet('members', r.row, FM.good, (Number(r.v[FM.good]) || 0) + 1));
        const r = forumFind('rooms', FR.id, rid);
        if (r && rid !== String(p.v[FP.id])) { forumSet('rooms', r.row, FR.last, new Date()); forumSet('rooms', r.row, FR.n, (Number(r.v[FR.n]) || 0) + 1); }
      }
      forumDrop(rid);
    });
    return { ok: true };
  } },
  'f.shut': { mod: 1, write: (d, m) => {
    const r = forumFind('members', FM.id, String(d.mid || ''));
    if (!r || r.v[FM.role] === MOD) return { error: 'bad_request' };
    forumMember(String(d.mid), x => forumSet('members', x.row, FM.state, d.on ? SHUT : ''));
    return { ok: true };
  } }
};
function forumState(p, s) {
  forumSet('posts', p.row, FP.state, s);
  if (String(p.v[FP.id]) !== String(p.v[FP.room])) return;
  const r = forumFind('rooms', FR.id, String(p.v[FP.room]));
  if (r) forumSet('rooms', r.row, FR.state, s);
}
// erased means the words and the name go, not only the sight of them
function forumErase(p) {
  forumState(p, 'gone');
  forumTab('posts').getRange(p.row, FP.name + 1).setValue('');
  forumTab('posts').getRange(p.row, FP.text + 1).setValue('');
  if (String(p.v[FP.id]) === String(p.v[FP.room])) {
    const r = forumFind('rooms', FR.id, String(p.v[FP.room]));
    if (r) { forumSet('rooms', r.row, FR.title, ''); forumSet('rooms', r.row, FR.name, ''); }
  }
  forumDrop(String(p.v[FP.room]));
}
// Code.gs calls this, holding the lock, when an account is deleted
function forumGone(key) {
  if (!prop('FORUM')) return;
  const r = forumFind('members', FM.acct, key);
  if (!r) return;
  const mid = String(r.v[FM.id]);
  forumAll('posts').forEach((v, i) => { if (String(v[FP.by]) === mid && v[FP.state] !== 'gone') forumErase({ row: i + 2, v: v }); });
  forumAll('seats').forEach((v, i) => {
    if (String(v[FS.by]) !== mid) return;
    forumSet('seats', i + 2, FS.name, '');
    if (v[FS.state] !== 'in') return;
    forumSet('seats', i + 2, FS.state, 'left');
    const g = forumFind('rooms', FR.id, String(v[FS.room]));
    if (g) forumSet('rooms', g.row, FR.seats, Math.max(0, (Number(g.v[FR.seats]) || 0) - 1));
    fcache().remove('fs' + v[FS.room] + mid);
  });
  forumAll('rooms').forEach((v, i) => { if (String(v[FR.by]) === mid && v[FR.name]) forumSet('rooms', i + 2, FR.name, ''); });
  forumTab('members').deleteRow(r.row);
  fcache().removeAll(['fm' + key, 'fin' + key, 'fg' + mid, 'flist']);
}
