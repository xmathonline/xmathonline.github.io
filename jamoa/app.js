{
/* XMath jamoa ilovasi. API — «Kitob platformasi» skripti. Bu faylda maxfiy narsa yo‘q. */
const API = 'https://script.google.com/macros/s/AKfycbxwFJyROtj7p4IWJFbmDYpsVNhaOyf02mf7NEIeen4yZ7DSmxabsCNI4aZBhK_jfI2PPw/exec';
const TG = window.Telegram && window.Telegram.WebApp, DEMO = window.BT_DEMO || null;
const $ = id => document.getElementById(id), app = $('app');
const h = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const buzz = k => { try { k === 'tap' ? TG.HapticFeedback.impactOccurred('light') : TG.HapticFeedback.notificationOccurred(k); } catch (e) {} };
const dmy = s => String(s || '').slice(0, 10).split('-').reverse().join('.');
const WD = ['yak', 'dush', 'sesh', 'chor', 'pay', 'jum', 'shan'], wd = s => WD[new Date(s + 'T12:00:00Z').getUTCDay()];
const ST = { suhbat: 'HR suhbati', zaxira: 'Zaxira', menejer: 'Menejer suhbati', asoschi: 'Asoschi tasdig‘i', qabul: 'Qabul qilindi', rad: 'Rad etildi' };
const S = { me: null, tab: 'men', form: {}, qs: [], ans: {}, i: 0, panel: null, f: '', exam: null, day: 0, les: null, toc: null, book: '', vid: null, vg: '', sec: 'jamoa', who: null, pf: '', br: '', ps: 'pasport', team: null, tm: null, tb: '', ts: 'jamoa', ph: {}, rate: null, vt: '', sop: null, ctr: null, org: '', qz: null, pod: null, pd: null, feed: null, cfg: null, ck: '', oq: '', an: {}, pg: '', sure: '', lf: null, mf: null, of: null, oo: 0, mv: null, hr: null, hf: null, inn: null, yn: null, yo: '', yf: '' };
let timer = 0, tt = 0;

const api = async (a, p) => {
  let r;
  try {
    r = DEMO ? await DEMO.call(a, p || {}) : await (await fetch(API, { method: 'POST', body: JSON.stringify({ a, p: p || {}, i: TG ? TG.initData : '' }) })).json();
  } catch (e) { throw new Error('Internet bilan aloqa uzildi. Qayta urinib ko‘ring.'); }
  if (r && r.ok === false) throw new Error(r.error || r.msg || 'Xatolik yuz berdi.');
  return r && r.data !== undefined ? r.data : r;
};
const toast = t => { const e = $('toast'); e.textContent = t; e.hidden = false; clearTimeout(tt); tt = setTimeout(() => e.hidden = true, 4000); };
const run = async (b, f) => { if (b && b.disabled) return; if (b) b.disabled = true; try { await f(); } catch (e) { buzz('error'); toast(e.message); } finally { if (b) b.disabled = false; } };
const show = html => { clearInterval(timer); app.innerHTML = '<div class="fade">' + html + '</div>'; scrollTo(0, 0); faces(); };
/* Rasmlar: avval ism harflari chiqadi, rasm keyin yuklanadi. Rasm faqat jamoa a’zosiga beriladi, saytda turmaydi. */
const ini = n => String(n).split(' ').slice(0, 2).map(x => x[0] || '').join('').toUpperCase();
const ava = (id, n, c) => `<span class="ava c${id % 6} ${c || ''}" data-p="${id}" aria-hidden="true">${S.ph[id] ? `<img alt="" src="data:image/jpeg;base64,${S.ph[id]}">` : h(ini(n))}</span>`;
const paint = () => document.querySelectorAll('[data-p]').forEach(e => { const x = S.ph[e.dataset.p]; if (x && !e.firstElementChild) e.innerHTML = `<img alt="" src="data:image/jpeg;base64,${x}">`; });
const faces = async () => {
  const ids = [...new Set([...document.querySelectorAll('[data-p]')].map(e => e.dataset.p))].filter(k => S.ph[k] === undefined);
  const ask = () => { const e = $('askpic'); if (e) e.hidden = !!S.ph[S.me.staff.id]; };
  if (!ids.length) return ask();
  ids.forEach(k => { S.ph[k] = ''; });
  for (let i = 0; i < ids.length; i += 20) { const part = ids.slice(i, i + 20); try { Object.assign(S.ph, (await api('photos', { ids: part.map(Number) })).ph); } catch (e) { part.forEach(k => { delete S.ph[k]; }); return; } paint(); }
  ask();
};
/* Staj: «1 yil 4 oy» */
const plus = n => new Date(Date.now() + 18e6 + n * 864e5).toISOString().slice(0, 10);
const now = () => new Date(Date.now() + 18e6).toISOString().slice(0, 10);
const months = d => { const t = now(); return (+t.slice(0, 4) - +d.slice(0, 4)) * 12 + +t.slice(5, 7) - +d.slice(5, 7) - (t.slice(8) < d.slice(8) ? 1 : 0); };
const since = d => { if (!d) return '—'; if (d > now()) return dmy(d).slice(0, 5) + ' dan'; const m = months(d); return m < 1 ? Math.max(1, Math.round((Date.parse(now()) - Date.parse(d)) / 864e5) + 1) + ' kun' : (m >= 12 ? Math.floor(m / 12) + ' yil' : '') + (m % 12 ? (m >= 12 ? ' ' : '') + m % 12 + ' oy' : ''); };
const MN = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
const my = d => d ? MN[+d.slice(5, 7) - 1] + ' ' + d.slice(0, 4) : '';
/** Yaqin 30 kundagi tug‘ilgan kun va ish yilligi */
const soon = a => {
  const t = now(), nx = md => { const y = +t.slice(0, 4), d = y + '-' + md; return d >= t ? d : y + 1 + '-' + md; }, out = [];
  a.forEach(x => { if (x.bd && x.bd.length === 5) out.push([nx(x.bd), x, 'tug‘ilgan kuni']); if (x.start && x.start < t) { const d = nx(x.start.slice(5)), n = +d.slice(0, 4) - +x.start.slice(0, 4); if (n > 0) out.push([d, x, 'jamoada ' + n + ' yil']); } });
  return out.filter(x => (Date.parse(x[0]) - Date.parse(t)) / 864e5 <= 30).sort((p, q) => p[0] < q[0] ? -1 : 1);
};
const dates = a => { const l = soon(a); return l.length ? `<h2>Yaqin kunlarda</h2><div class="scroll wide">${l.map(([d, x, t]) => `<div class="ev">${ava(x.id, x.name)}<b>${+d.slice(8)}-${MN[+d.slice(5, 7) - 1]}</b><small>${h(x.name.split(' ')[0])}<br>${t}</small></div>`).join('')}</div>` : ''; };
const brand = '<div class="brand"><img src="mark.png" alt=""><span>XMath jamoasi</span></div>';
/* «Umumiy»: hamma filialga birdek ishlaydigan lavozim. Lavozim tanlansa, filiali o‘zi qo‘yiladi */
const ALL = 'Umumiy', brn = b => b === ALL ? 'Umumiy (hamma filial)' : b, isC = r => (S.me.opt.central || []).includes(r);
const bopts = (a, v) => '<option value="">Tanlang</option>' + a.map(x => `<option value="${h(x)}"${x === v ? ' selected' : ''}>${h(brn(x))}</option>`).join('');
const mkt = () => { const d = [S.me.staff.dept, ...(S.me.staff.more || []).map(m => m.dept)]; return d.includes('Marketing') && !d.includes('Sotuv'); };
const rr = x => [x.role, ...(x.more || []).map(m => m.role)].filter((r, i, a) => a.indexOf(r) === i).join(' + ');
const two = l => { const n = l.filter(x => (x.more || []).length).length; return n ? ` · ${n} tasi ikki lavozimda` : ''; };
const inB = (x, b) => x.branch === b || (x.more || []).some(m => m.branch === b);
const setBr = (r, b) => { const e = $(b); if (!e) return; if (isC(r)) e.value = ALL; else if (e.value === ALL) e.value = ''; };
const opts = (a, v) => '<option value="">Tanlang</option>' + a.map(x => `<option${x === v ? ' selected' : ''}>${h(x)}</option>`).join('');
const I = { video: 'M3 6h12v12H3zM15 10l6-3v10l-6-3', men: 'M4 11l8-7 8 7v9H4z', kitob: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14', reyting: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-5 3-7 7-7s7 2 7 7M17 4a4 4 0 010 7M19 14c2 1 3 3 3 6', imtihon: 'M6 3h12v18H6zM9 9l2 2 4-4M9 16h6', panel: 'M4 4h7v7H4zM13 4h7v4h-7zM13 11h7v9h-7zM4 14h7v6H4z' };

const tabs = () => {
  const m = S.me, n = $('tabs'), s = m && m.staff;
  if (!s) { n.hidden = true; return; }
  const boss = (s.secs || []).length > 0, list = [['men', 'Men'], ['kitob', 'Darslar'], ['video', 'Videolar'], ].concat(s.sum ? [['reyting', 'Jamoa']] : [['imtihon', 'Imtihon']], boss ? [['panel', 'Boshqaruv']] : [['reyting', 'Jamoa']]);
  n.hidden = !!S.exam;
  n.innerHTML = '<div>' + list.map(([k, t]) => `<button data-a="tab" data-k="${k}"${S.tab === k ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg><span>${t}</span></button>`).join('') + '</div>';
};
const draw = () => {
  const m = S.me; tabs();
  if (S.tab === 'pasport') { S.tab = 'men'; tabs(); if (m.mode === 'staff') return A.mine(); }
  if (m.mode === 'staff' && S.tab === 'men' && S.pg) return S.pg === 'favq' ? favq() : S.pg === 'kayfiyat' ? mood() : S.pg === 'yangi' ? ypage() : S.pg === 'ai' ? aipage() : leave();
  if (m.mode === 'staff') return ({ men: home, kitob: books, video: videos, reyting: team, imtihon: exam, panel: panel }[S.tab] || home)();
  if (m.mode === 'candidate') return cand();
  if (m.mode === 'waiting') return show(`<div class="hero">${brand}<h1>So‘rovingiz yuborildi</h1><p class="mut">${h(m.name)}, tasdiqlangach bot Sizga yozadi.</p></div>`);
  if (m.mode === 'closed') return show(`<div class="hero">${brand}<h1>Kirish yopilgan</h1><p class="mut">Savol bo‘lsa, HR bilan bog‘laning.</p></div>`);
  return S.tab === 'jamoa' ? join() : guest();
};

/* Nomzod */
const guest = () => show(`<div class="hero">${brand}${S.joy ? `<p class="kick">Tez kunda ochilamiz</p><h1>${h(S.joy)}</h1><p class="mut">Birinchi jamoani yig‘yapmiz. ` : '<h1>Kuchli jamoada o‘sing</h1><p class="mut">'}7 daqiqalik savol-javob. Mos kelsangiz, suhbat vaqtini o‘zingiz tanlaysiz.</p></div>
<div class="wrap"><h2>Qaysi ish Sizga yaqin?</h2><div class="stack">${S.me.opt.open.map(r => `<button class="opt" data-a="role" data-k="${h(r)}">${h(r)}</button>`).join('')}</div>
<h2>Jamoada ishlaysizmi?</h2><p class="mut">Ro‘yxatdan o‘ting, rahbar tasdiqlagach darslar va imtihon ochiladi.</p><button class="ghost" data-a="tab" data-k="jamoa">Ro‘yxatdan o‘tish</button></div>`);
const ask = () => {
  const q = S.qs[S.i], n = S.qs.length;
  show(`<div class="hero"><div class="row"><button class="fix ghost" style="width:auto;min-height:44px" data-a="qback">Orqaga</button><span style="text-align:end">${q.v ? 'Qadriyatlar · ' : ''}${S.i + 1} / ${n}</span></div><div class="bar" style="margin:16px 0 22px"><i style="width:${(S.i + 1) * 100 / n}%"></i></div><h1 style="font-size:25px;line-height:1.2">${h(q.q)}</h1></div>
<div class="wrap" style="padding-top:20px"><div class="stack">${q.o.map(o => `<button class="opt" data-a="ans" data-k="${o.k}" aria-pressed="${S.ans[q.id] === o.k}">${h(o.t)}</button>`).join('')}</div></div>`);
};
const val = (k, d) => h(S.form[k] || d || '');
const person = () => `<label>Ism va familiya<input id="f-name" autocomplete="name" value="${val('name')}"></label><label>Telefon<input id="f-phone" type="tel" placeholder="90 123 45 67" value="${val('phone')}"></label><label>Tug‘ilgan kun<input id="f-born" type="date" value="${val('born')}"></label><label>Filial<select id="f-branch">${S.tab === 'jamoa' ? bopts([ALL, ...S.me.opt.branches], S.form.branch) : S.joy ? bopts([S.joy], S.form.branch) : isC(S.form.role) ? bopts([ALL, ...S.me.opt.branches], S.form.branch || ALL) : bopts(S.me.opt.branches, S.form.branch)}</select></label>${S.tab === 'jamoa' ? '<p class="mut">Hamma filialga birdek ishlasangiz (masalan, marketing yoki sotuv rahbari), «Umumiy»ni tanlang.</p>' : ''}`;
const apply = () => show(`<div class="hero">${brand}<h1>Oxirgi qadam</h1><p class="mut">${h(S.form.role)} bo‘yicha arizangiz deyarli tayyor.</p></div>
<div class="wrap">${person()}<label>O‘zingiz haqingizda<textarea id="f-about" rows="4" placeholder="Tajribangiz va nima uchun aynan shu ish">${val('about')}</textarea></label>
<label class="chk"><input type="checkbox" id="f-agree"${S.form.agree ? ' checked' : ''}><span>Ma’lumotlarimni XMath ishga qabul uchun ko‘rib chiqishiga roziman.</span></label><p></p><button class="hot" data-a="send">Arizani yuborish</button></div>`);
const cand = () => {
  const c = S.me.cand, at = { suhbat: 1, zaxira: 1, menejer: 2, asoschi: 3, qabul: 4 }[c.st];
  if (c.st === 'rad') return show(`<div class="hero">${brand}<h1>Rahmat, ${h(c.name.split(' ')[0])}</h1><p class="mut">Bu safar boshqa nomzodni tanladik.</p></div><div class="wrap">${c.again ? '<h2>Yana urinib ko‘rishingiz mumkin</h2><button data-a="again">Yangi ariza</button>' : '<p>Uch oydan keyin yana ariza yuborishingiz mumkin.</p>'}</div>`);
  const head = c.st === 'suhbat' && !c.slot ? 'Suhbat vaqtini tanlang' : c.st === 'zaxira' ? 'Arizangiz ko‘rib chiqilyapti' : c.slot && c.st === 'suhbat' ? 'Suhbatda kutamiz' : 'Yaxshi ketyapsiz';
  const steps = ['Ariza va savol-javob', 'HR bilan suhbat', 'Filial menejeri bilan suhbat', 'Yakuniy qaror', 'Jamoaga xush kelibsiz'];
  show(`<div class="hero">${brand}<h1>${head}</h1><p class="mut">${h(c.role)} · ${h(c.branch)}</p>${c.slot && c.st === 'suhbat' ? `<p class="big" style="font-size:36px;margin-top:18px">${dmy(c.slot).slice(0, 5)}, ${h(c.slot.slice(11))}</p>` : ''}</div>
<div class="wrap">${c.slots.map(s => `<h2>${wd(s.d)}, ${dmy(s.d).slice(0, 5)}</h2>${s.h.length ? `<div class="scroll">${s.h.map(x => `<button class="ghost" data-a="slot" data-k="${s.d} ${h(x)}">${h(x)}</button>`).join('')}</div>` : '<p class="mut">Bo‘sh vaqt qolmadi</p>'}`).join('')}
<h2>Yo‘lingiz</h2><ol class="steps">${steps.map((t, i) => `<li class="${i < at ? 'done' : i === at ? 'now' : ''}"><i>${i < at ? '✓' : i + 1}</i><span>${t}</span></li>`).join('')}</ol></div>`);
};
const join = () => { const o = S.me.opt; show(`<div class="hero">${brand}<h1>Jamoa a’zosi</h1><p class="mut">Bir marta to‘ldirasiz. Tasdiqlangach hammasi ochiladi.</p></div><div class="wrap">${person()}<label>Bo‘lim<select id="f-dept">${opts(o.depts, S.form.dept)}</select></label><label>Lavozim<select id="f-role" data-c="frole">${opts(o.roles, S.form.role)}</select></label><label>Ishga kirgan sana<input id="f-start" type="date" value="${val('start')}"></label><details class="part ikki"${S.form.role2 ? ' open' : ''}><summary><div><h3>Yana bir lavozimda ham ishlayman</h3><small class="mut">Masalan: marketingda ishlayman va dars ham beraman</small></div></summary><div><label>Ikkinchi lavozim<select id="f-role2" data-c="frole2">${opts(o.roles, S.form.role2)}</select></label><label>Uning bo‘limi<select id="f-dept2">${opts(o.depts, S.form.dept2)}</select></label><label>Qaysi filialda<select id="f-branch2">${bopts([ALL, ...o.branches], S.form.branch2)}</select></label></div></details><h2>Qaysi ishdan boshlagansiz?</h2><p class="mut">Hozirgi ishingiz bilan bir xil bo‘lsa, bo‘sh qoldiring.</p><label>Birinchi bo‘lim<select id="f-dept0">${opts(o.depts, S.form.dept0)}</select></label><label>Birinchi lavozim<select id="f-role0">${opts(o.roles, S.form.role0)}</select></label><label class="chk"><input type="checkbox" id="f-pic"${S.form.pic ? ' checked' : ''}><span>Telegram’dagi rasmim jamoadagi profilimga qo‘yilsin.</span></label><p></p><button class="hot" data-a="join">Yuborish</button><p></p><button class="ghost" data-a="tab" data-k="men">Orqaga</button></div>`); };

/* Xodim: daraja — parabola bo‘ylab ko‘tarilish */
const curve = s => {
  const X = i => 14 + i * 72, Y = i => 128 - i * i * 6.6, l = s.level, t = l.next ? (s.pts - l.from) / (l.next - l.from) : 0, p = Math.min(4, l.n - 1 + t);
  const path = to => { let d = ''; for (let k = 0; k <= 40; k++) { const i = to * k / 40; d += (k ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(i).toFixed(1); } return d; };
  const nm = ['Boshlovchi', 'Izlanuvchi', 'Bilimdon', 'Mohir', 'Usta'];
  return `<svg class="curve" viewBox="0 0 320 150" role="img" aria-label="${l.n}-daraja, ${h(l.name)}"><path d="${path(4)}" fill="none" stroke="#ffffff4d" stroke-width="5" stroke-linecap="round"/>${p > 0 ? `<path d="${path(p)}" fill="none" stroke="#ff5a36" stroke-width="5" stroke-linecap="round"/>` : ''}
${nm.map((n, i) => `<circle cx="${X(i)}" cy="${Y(i)}" r="6" fill="${i <= p ? '#fff' : '#5476ac'}"/>`).join('')}<circle cx="${X(p)}" cy="${Y(p)}" r="11" fill="#ff5a36" stroke="#fff" stroke-width="3"/><text x="${X(p) + (p > 2.5 ? -20 : 0)}" y="${Y(p) - 20}" text-anchor="${p > 2.5 ? 'end' : p < .6 ? 'start' : 'middle'}">${h(l.name)}</text>${l.n < 5 ? `<text x="306" y="6" text-anchor="end" style="fill:#b9cdef">Usta</text>` : ''}</svg>`;
};
const picbtn = '<div class="row"><button data-a="pictg">Telegram’dan olish</button><button class="ghost" data-a="picfile">Telefondan</button></div>';
/* Asoschining sahifasi: imtihon va ball yo‘q, jamoa holati va undan kutilayotgan ishlar bor */
const owner = s => { const q = s.sum;
  show(`<div class="hero"><button class="meb" data-a="mine">${ava(s.id, s.name)}<span><b>${h(s.name)}</b><small>${h(rr(s))}</small></span><i aria-hidden="true">›</i></button><div class="big" style="margin-top:22px">${q.on}</div><span class="mut">kishi jamoada${q.two ? `, ${q.two} tasi ikki lavozimda` : ''}</span><div class="kpi own">${q.by.map(([b, n]) => `<button data-a="obr" data-k="${h(b)}"><b>${n}</b><small>${h(b.replace(/-/g, '\u2011'))}</small></button>`).join('')}</div></div>
<div class="wrap"><h2>Sizni kutyapti</h2>${q.todo.map(([k, n, t]) => `<button class="les" data-a="goto" data-k="${k}"><b class="n">${n}</b><span>${h(t)}</span></button>`).join('') || '<p class="mut">Hozir Sizdan hech narsa kutilmayapti.</p>'}${(s.news || []).map(x => `<div class="card sky"><small>E’lon, ${dmy(x.day).slice(0, 5)}, ${h(x.by)}</small><p>${h(x.text)}</p></div>`).join('')}
${s.top.some(x => x.pts) ? `<h2>Reytingda oldindagilar</h2>${s.top.filter(x => x.pts).slice(0, 3).map(li).join('')}` : ''}${menu(s)}</div>`);
};
const home = () => {
  if (S.me.staff.sum) return owner(S.me.staff);
  const s = S.me.staff, l = s.level, o = s.onb, d = o ? (S.day || Math.max(1, o.day)) : 0, day = o && o.days.find(x => x.d === d), ex = s.exam, mv = { pre: 'Ish boshlashdan oldin', re: 'Yangi ish joyingiz', off: 'Ish topshirish' }[s.stage];
  show(`<div class="hero"><button class="meb" data-a="mine">${ava(s.id, s.name)}<span><b>${h(s.name)}</b><small>${h(rr(s))}${s.start ? ' · ' + since(s.start) : ''}</small></span><i aria-hidden="true">›</i></button><div class="row" style="align-items:end"><div><div class="big">${s.pts}</div><span class="mut">ball</span></div>${s.place ? `<div style="text-align:end"><div class="big">${s.place}</div><span class="mut">o‘rin, ${s.total} kishidan</span></div>` : ''}</div>${curve(s)}<small class="mut">${l.next ? `Keyingi darajagacha ${l.next - s.pts} ball` : 'Eng yuqori daraja'}</small></div>
<div class="wrap">${S.ph[s.id] || s.right === 'asoschi' ? '' : `<div class="card peach" id="askpic"${S.ph[s.id] === undefined ? ' hidden' : ''}><h3>Jamoa Sizni tanisin</h3><p>Profilingizga rasm qo‘ying. Uni faqat jamoadoshlar ko‘radi.</p>${picbtn}</div>`}${s.puls ? `<div class="card wh pls"><small class="mut">Bugungi 1 savol</small><h3>${h(s.puls.q)}</h3><div class="stack">${s.puls.o.map((t, i) => `<button class="opt" data-a="puls" data-k="${i}">${h(t)}</button>`).join('')}</div><details><summary><div><small class="mut">Javobimni kim ko‘radi?</small></div></summary><div><p>Asoschi, bosh rahbar va filial rahbaringiz. Rahbaringiz haqidagi savolga javobni faqat asoschi va bosh rahbar ko‘radi.</p><p>Javoblardan kimga yordam kerakligi bilinadi. Ular jazo yoki oylik uchun ishlatilmaydi. Istamasangiz, javob bermasangiz ham bo‘ladi.</p></div></details></div>` : ''}${(s.inn || []).map(x => `<div class="card peach"><small class="mut">Siz yuritayotgan sinov</small><h3>${h(x.t)}</h3><p>${x.end < now() ? 'Muddati tugadi' : dmy(x.end) + ' da tugaydi'}. Chiqqan raqamni yozasiz.</p><button data-a="goto" data-k="yangi">Ochish</button></div>`).join('')}${s.wait ? waits(s.wait) : ''}${s.mood ? '<div class="card mint"><h3>Bu oy qanday o‘tdi?</h3><p>3 savol, 1 daqiqa. Ismingiz yozilmaydi.</p><button data-a="pg" data-k="kayfiyat">Javob berish</button></div>' : ''}${s.leave.filter(x => x.st === 'kutilmoqda' || (x.st === 'ruxsat' && x.to >= now())).map(x => `<button class="les" data-a="pg" data-k="tatil"><b class="n">${+x.from.slice(8)}</b><span>${h(x.type)}<small class="mut">${span(x.from, x.to)}</small></span><em class="tag">${LS[x.st]}</em></button>`).join('')}${s.thanks.n ? `<div class="card mint"><h3>${s.thanks.n} marta rahmat</h3><p>${s.thanks.by.map(x => h(x[0]) + (x[1] > 1 ? ' × ' + x[1] : '')).join(', ')}</p></div>` : ''}${(s.news || []).map(x => `<div class="card sky"><small>E’lon, ${dmy(x.day).slice(0, 5)}, ${h(x.by)}</small><p>${h(x.text)}</p></div>`).join('')}${plan(s.plan)}${s.ai < s.aiN && !(s.plan && s.plan.left) && s.stage !== 'pre' && s.stage !== 'off' ? `<div class="card sky"><h3>AI bilan ishlash</h3><p>${s.ai ? `${s.aiN} tadan ${s.ai} tasi o‘tildi.` : `${s.aiN} ta qisqa dars, har biri 5 daqiqa.`} Ishingizga tayyor so‘rovlar ham shu yerda.</p><button data-a="goto" data-k="ai">Ochish</button></div>` : ''}${s.stage === 'pre' ? `<h2>Xush kelibsiz!</h2><p>Birinchi ish kuningiz: <b>${dmy(s.start)}</b>, ${h(s.branch)}.</p>` : ''}${mv && s.steps.length ? `<h2>${mv}</h2>${s.steps.map(x => tick('step', x)).join('')}` : ''}${s.buddy ? `<div class="li"><div><small class="mut">Hamrohingiz, savol bo‘lsa birinchi unga yozing</small><h3>${h(s.buddy)}</h3></div></div>` : ''}
${o && s.stage !== 'off' ? `<h2>Birinchi 10 kun</h2><div class="scroll">${o.days.map(x => { const all = x.x.every((_, i) => o.done[x.d + '-' + i]); return `<button class="${x.d === d ? '' : 'ghost'}" data-a="day" data-k="${x.d}"${x.d > o.day ? ' disabled' : ''}>${all ? '✓ ' : ''}${x.d}-kun</button>`; }).join('')}</div><h3 style="margin:12px 0 4px">${h(day.t)}</h3>${o.day < 1 ? `<p class="mut">${dmy(o.start)} kuni boshlanadi.</p>` : day.x.map((t, i) => `<button class="tick" data-a="task" data-k="${d}-${i}" aria-pressed="${!!o.done[d + '-' + i]}"><i>${o.done[d + '-' + i] ? '✓' : ''}</i><span>${h(t)}</span></button>`).join('')}` : ''}
${ex ? `<h2>Navbatdagi imtihon</h2><div class="li"><div><h3>${dmy(ex.date) || 'Sana belgilanmagan'}</h3><span class="mut">${ex.days < 0 ? 'Muddati o‘tgan' : ex.days === 0 ? 'Bugun' : ex.days + ' kun qoldi'}</span></div><button class="fix ghost" style="width:auto" data-a="tab" data-k="imtihon">Ochish</button></div>` : ''}
${menu(s)}<h2>Oldindagilar</h2>${s.top.slice(0, 3).map(li).join('') || '<p class="mut">Hali hech kim ball to‘plamagan. Birinchi bo‘ling.</p>'}<p></p><button class="ghost" data-a="tab" data-k="reyting">Jamoa va reyting</button></div>`);
};
/* Ta’til, javob olish, kasallik: xodimning o‘zi so‘raydi */
const LV = ['Ta’til', 'Javob olish', 'Kasallik'], LS = { kutilmoqda: 'Kutilmoqda', ruxsat: 'Ruxsat', rad: 'Rad etildi', bekor: 'Bekor qilingan' };
const span = (a, b) => a === b ? dmy(a) : dmy(a).slice(0, 5) + ' – ' + dmy(b), days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5) + 1;
const leave = () => {
  const s = S.me.staff, f = S.lf || (S.lf = { type: LV[0], from: '', to: '', note: '' }), sick = f.type === LV[2], short = f.type === LV[1];
  back(A.pgout);
  show(`<div class="hero"><button class="ghost up" data-a="pgout">Orqaga</button><h1>Ta’til va javob</h1><p class="mut">${s.right === 'xodim' ? 'So‘rovingiz filial rahbari va bosh rahbarga boradi.' : 'So‘rovingiz asoschiga boradi.'}</p></div>
<div class="wrap up2"><div class="seg s3">${LV.map(t => `<button class="${f.type === t ? '' : 'ghost'}" data-a="lvt" data-k="${t}">${t}</button>`).join('')}</div>
<p class="mut">${sick ? 'Ish boshlanishidan oldin xabar bering. O‘rningizga kim chiqishini rahbar belgilaydi.' : short ? 'Bir necha soatga yoki 3 kungacha.' : 'Oldinroq so‘rasangiz, o‘rningizga odam topish oson bo‘ladi.'}</p>
<div class="row"><label>Qaysi kundan<input type="date" id="lv-from" value="${f.from}"></label><label>Qaysi kungacha<input type="date" id="lv-to" value="${f.to}"></label></div>
<label>${short ? 'Sababi va vaqti' : 'Izoh'}<textarea id="lv-note" rows="3" maxlength="300" placeholder="${short ? 'Masalan: 14:00 dan 17:00 gacha, shifokorga' : 'Majburiy emas'}">${h(f.note)}</textarea></label><p class="mut">Izohni faqat rahbar ko‘radi.</p><button class="hot" data-a="lvsend">${sick ? 'Xabar berish' : 'So‘rov yuborish'}</button>
${s.leave.length ? `<h2>So‘rovlarim</h2>${s.leave.map(x => `<div class="card wh"><div class="hd2"><h3>${h(x.type)}</h3><span class="tag${x.st === 'rad' ? ' hot' : ''}">${LS[x.st]}</span></div><p>${span(x.from, x.to)}, ${days(x.from, x.to)} kun${x.sub && x.sub !== 'Kerak emas' ? `<br>O‘rningizga: ${h(x.sub)}` : ''}</p>${x.ans ? `<p><small class="mut">${h(x.by)}</small><br>${h(x.ans)}</p>` : ''}${x.st === 'kutilmoqda' || (x.st === 'ruxsat' && x.from > now()) ? `<button class="ghost" data-a="lvdel" data-k="${h(x.id)}">${S.sure === x.id ? 'Aniqmi? Yana bosing' : 'Bekor qilish'}</button>` : ''}</div>`).join('')}` : ''}</div>`);
};
/* Oylik kayfiyat so‘rovi */
const FC = ['Umuman yo‘q', 'Unchalik emas', 'O‘rtacha', 'Ha', 'Juda ham'];
const mood = () => {
  const s = S.me.staff, f = S.mf || (S.mf = { s: [], t: '', talk: false });
  if (!s.mood) { S.pg = ''; return draw(); }
  back(A.pgout);
  show(`<div class="hero"><button class="ghost up" data-a="pgout">Orqaga</button><h1>Bu oy qanday o‘tdi?</h1><p class="mut">3 savol, 1 daqiqa.</p></div>
<div class="wrap up2"><div class="card mint"><h3>Ismingiz yozilmaydi</h3><p>Faqat filialingiz va javoblaringiz saqlanadi. Natija kamida 5 kishi javob bergach, umumiy o‘rtacha bo‘lib ko‘rinadi.</p></div>
${s.mood.map((q, i) => `<div class="rt"><b id="ml${i}">${h(q)}</b><div role="group" aria-labelledby="ml${i}">${[1, 2, 3, 4, 5].map(v => `<button data-a="mset" data-k="${i}-${v}" aria-pressed="${f.s[i] === v}" aria-label="${v}: ${FC[v - 1]}">${v}</button>`).join('')}</div><small class="ends mut"><span>Umuman yo‘q</span><span>Juda ham</span></small></div>`).join('')}
<label>Nimani o‘zgartirsak, ishingiz yengillashadi?<textarea id="md-t" rows="3" maxlength="300" placeholder="Majburiy emas. Ism yozmang">${h(f.t)}</textarea></label>
<button class="tick" data-a="mtalk" aria-pressed="${f.talk}"><i>${f.talk ? '✓' : ''}</i><span>Asoschi men bilan gaplashsin<small class="mut">Belgilasangiz, asoschiga faqat ismingiz boradi, javoblaringiz emas.</small></span></button><p></p><button class="hot" data-a="msend">Yuborish</button></div>`);
};
/* Dars kuzatuvi: xodimning o‘z sahifasida */
const obt = o => typeof o.tot === 'number' ? o.tot + ' / 100' : o.n + ' / 10';
const flat = b => [].concat(...b.map(s => s[1]));
const lost = (o, b) => { // bajarilmagan yoki to‘liq ball olinmagan bandlar
  if (!b || !!o.p !== Array.isArray(b[0])) return [];
  return o.p ? flat(b).map((x, i) => [i, x[1] - o.p[i], `${h(x[0])} <b class="nw">${o.p[i]} / ${x[1]}</b>`]).filter(x => x[1] > 0).sort((a, c) => c[1] - a[1]).map(x => [x[0], x[2]]) : o.y.map((y, i) => y ? 0 : [i, h(b[i])]).filter(Boolean);
};
const obsv = (o, ten, me) => `<div class="card wh"><div class="hd2"><h3>${h(o.grp)}</h3><b class="ob${o.n >= 8 ? ' y' : ''}">${obt(o)}</b></div><small class="mut">${dmy(o.day)}, ${h(o.by)}</small><p><b>${me ? 'Yaxshi chiqdi' : 'Yaxshi joyi'}:</b> ${h(o.good)}</p><p><b>Vazifa:</b> ${h(o.task)}</p>${lost(o, ten).length ? `<details><summary><small>${o.p ? 'Ball qayerda qoldi' : 'Bajarilmagan bandlar'}</small></summary><div>${lost(o, ten).map(([i, t]) => `<p>${i + 1}. ${t}</p>`).join('')}</div></details>` : ''}</div>`;
/* Hamma bo‘limlar: bitta ro‘yxatda */
const menu = s => { const boss = (s.secs || []).length > 0, g = [...(boss ? [['Boshqaruv', secs(s.secs).map(([k, t]) => ['p:' + k, t])]] : []), ['O‘qish', [['kitob', boss ? 'Ish kitoblari' : 'Ish kitobim'], ['b:sotuv', 'Sotuv darslari'], ['b:marketing', 'Marketing darslari'], ['v:sotuv', 'Videolar'], ['pod', 'Podkastlar'], ['ai', 'AI bilan ishlash']].concat(s.sum ? [] : [['imt', 'Imtihon']])], ['Jamoa', [['t:jamoa', 'Jamoamiz'], ['markaz', 'Markazimiz: tarix va tuzilma'], ['favq', 'Noxush vaziyatlar']].concat((s.secs || []).includes('yangi') ? [] : [['yangi', 'Yangiliklar va g‘oyalar']], [['t:reyting', 'Reyting'], ['men', 'Mening pasportim']]).concat(s.right === 'asoschi' ? [] : [['tatil', 'Ta’til va javob']], s.mood ? [['kayfiyat', 'Oylik so‘rov']] : [])]];
  return `<h2>Hamma bo‘limlar</h2>${g.map(([t, a]) => `<h3 class="mh">${t}</h3><div class="mn">${a.map(([k, n]) => `<button data-a="goto" data-k="${k}">${n}</button>`).join('')}</div>`).join('')}`; };
/* Majburiy o‘qish: oldindan ishlayotgan xodim uchun 3 hafta */
const PGO = { markaz: 'markaz', kitob: 'kitob', pod: 'pod', imt: 'imt', ai: 'ai' };
const plan = (p, ro) => !p || (!p.left && !ro) ? '' : `<div class="card plan"><h3>Majburiy o‘qish</h3><p>${p.left ? `${p.items.length} tadan ${p.items.length - p.left} tasi bajarildi. Oxirgi muddat: ${dmy(p.end)}` : 'Hammasi bajarildi'}</p><div class="bar"><i style="width:${(p.items.length - p.left) * 100 / p.items.length}%"></i></div>${p.items.map(x => `<${ro ? 'div' : 'button'} class="pl${x.done ? ' ok' : ''}"${ro ? '' : ` data-a="goto" data-k="${PGO[x.k]}"`}><i>${x.done ? '✓' : x.w}</i><span>${h(x.t)}<small class="${!x.done && x.due < now() ? 'warn' : 'mut'}">${x.done ? 'Bajarildi' : (x.n ? x.n + ', ' : '') + dmy(x.due) + (x.due < now() ? ', kechikdi' : ' gacha')}</small></span></${ro ? 'div' : 'button'}>`).join('')}</div>`;
const tick = (a, x) => `<button class="tick" data-a="${a}" data-k="${h(x.k)}" aria-pressed="${!!x.done}"><i>${x.done ? '✓' : ''}</i><span>${h(x.t)}</span></button>`;
const li = (x, i) => `<div class="li${x.me ? ' me' : ''}"><b class="n">${i + 1}</b><div><h3>${h(x.name)}</h3><small class="mut">${h(x.dept)}</small></div><b>${x.pts}</b></div>`;
const rating = () => S.me.staff.top.map(li).join('') || '<p class="mut">Hali hech kim ball to‘plamagan. Birinchi dars va testdan keyin reyting shu yerda chiqadi.</p>';
/* Jamoa: hamma xodim ko‘radigan ro‘yxat, shaxsiy sahifa va «Rahmat» */
const getTeam = async () => { if (!S.team) S.team = await api('team'); return S.team; };
const grid = (a, act) => `<div class="pg">${a.map(x => `<button class="pc" data-a="${act}" data-k="${h(act === 'who' ? x.tg : x.id)}">${ava(x.id, x.name, 'xl')}<b>${h(x.name)}</b><small>${h(rr(x))}</small><em>${since(x.start)}</em>${x.risk && x.risk.length ? '<u title="E’tibor kerak">!</u>' : ''}</button>`).join('')}</div>`;
const grp = (a, key) => { // ikki lavozimli odam har guruhda o‘sha joydagi lavozimi bilan chiqadi
  const g = {};
  a.forEach(x => { const own = {}; [x, ...(x.more || [])].forEach(q => (own[key(q)] = own[key(q)] || []).push(q)); Object.keys(own).forEach(k => (g[k] = g[k] || []).push({ ...x, role: rr({ role: own[k][0].role, more: own[k].slice(1) }), more: [] })); });
  return Object.entries(g);
};
const byDept = a => grp(a, x => x.dept || 'Boshqa').sort((p, q) => q[1].length - p[1].length);
const at = (x, ok) => { const l = [x, ...(x.more || [])].filter(ok); return l.length ? { ...x, role: l[0].role, dept: l[0].dept, branch: l[0].branch, more: l.slice(1) } : null; };
const team = async () => {
  const seg = `<div class="seg s3">${[['jamoa', 'Jamoa'], ['markaz', 'Markazimiz'], ['reyting', 'Reyting']].map(([k, t]) => `<button class="${S.ts === k ? '' : 'ghost'}" data-a="tseg" data-k="${k}">${t}</button>`).join('')}</div>`;
  if (S.ts === 'markaz') return S.qz ? quiz() : center(seg);
  if (S.ts === 'reyting') return show(`<div class="hero">${brand}<h1>Reyting</h1><p class="mut">Ball dars, test, topshiriq, konspekt va podkast fikri uchun beriladi.</p></div><div class="wrap up2">${seg}<p></p>${rating()}</div>`);
  if (!S.team) { show(`<div class="hero">${brand}<h1>Jamoamiz</h1></div><div class="wrap"><p class="mut">Yuklanmoqda…</p></div>`); try { await getTeam(); } catch (e) { return toast(e.message); } if (S.tab !== 'reyting') return; }
  if (S.tm) return mate();
  const l = S.team.list, fl = S.team.branches.filter(b => l.some(x => inB(x, b))), br = fl.concat(l.some(x => inB(x, ALL)) ? ALL : []), cur = S.tb ? l.map(x => at(x, p => p.branch === S.tb)).filter(Boolean) : l, fresh = l.filter(x => x.isNew);
  show(`<div class="hero">${brand}<h1>Jamoamiz</h1><p class="mut">${l.length} kishi${two(l)}${fl.length ? ', ' + fl.length + ' filial' : ''}</p></div><div class="wrap up2">${seg}
${br.length > 1 ? `<div class="scroll" style="margin-top:14px"><button class="${S.tb ? 'ghost' : ''}" data-a="tbr" data-k="">Hammasi</button>${br.map(b => `<button class="${S.tb === b ? '' : 'ghost'}" data-a="tbr" data-k="${h(b)}">${h(b)}</button>`).join('')}</div>` : ''}
${fresh.length && !S.tb ? `<h2>Yangi qo‘shilganlar</h2>${grid(fresh, 'mate')}` : ''}${dates(cur)}${byDept(cur).map(([d, a]) => `<h2>${h(d)} <span class="cnt">${a.length}</span></h2>${grid(a, 'mate')}`).join('') || '<p class="mut">Hali hech kim tasdiqlanmagan.</p>'}</div>`);
};
/* Markazimiz: tarix, maqsad, tuzilma, sinov */
const center = async seg => {
  if (!S.ctr) { show(`<div class="hero">${brand}<h1>Markazimiz</h1></div><div class="wrap up2">${seg}<p class="mut">Yuklanmoqda…</p></div>`); try { S.ctr = await api('center'); } catch (e) { return toast(e.message); } if (S.tab !== 'reyting' || S.ts !== 'markaz') return; }
  back();
  const c = S.ctr, fil = S.org, who = r => c.people.filter(p => r && r.split(';').includes(p.role) && (!fil || p.branch === fil || p.branch === ALL)).filter((p, i, a) => a.findIndex(q => q.id === p.id) === i);
  const list = c.tree.filter(t => fil ? t[5] === 'f' : true), kids = k => list.filter(t => t[3] === k), root = fil ? list.filter(t => !list.some(x => x[0] === t[3])) : kids('');
  const node = (t, d) => { const a = who(t[4]); return `<li><div class="nd d${Math.min(d, 3)}"><b>${h(t[1])}</b><small>${h(t[2])}</small>${a.length ? `<span class="who">${a.slice(0, 6).map(p => `<em>${ava(p.id, p.name)}${h(p.name)}</em>`).join('')}${a.length > 6 ? `<em>yana ${a.length - 6} kishi</em>` : ''}</span>` : ''}</div>${kids(t[0]).length ? `<ul>${kids(t[0]).map(x => node(x, d + 1)).join('')}</ul>` : ''}</li>`; };
  show(`<div class="hero">${brand}<h1>Markazimiz</h1><p class="mut">Qayerdan kelyapmiz, nima uchun ishlaymiz va kim nimaga javob beradi.</p><div class="kpi k4">${c.nums.map(([n, t]) => `<div><b>${h(n)}</b><small>${h(t)}</small></div>`).join('')}</div></div>
<div class="wrap up2">${seg}${c.vids.length ? `<h2>Video</h2><div class="vids">${c.vids.map(x => `<a class="btn" href="${h(x.u)}" data-a="link">▶ ${h(x.t)}</a>`).join('')}</div>` : ''}<h2>Yo‘limiz</h2><ol class="road hist">${c.hist.map((x, i) => `<li class="${i === c.hist.length - 1 ? 'now' : ''}"><i></i><div><small>${h(x[0])}</small><h3>${h(x[1])}</h3><p>${h(x[2])}</p></div></li>`).join('')}</ol>
<div class="card sky"><h3>Oliy maqsadimiz</h3><p>${h(c.goal)}</p></div><h2>Yetti qadriyat</h2><ol class="vals">${c.vals.map(x => `<li>${h(x)}</li>`).join('')}</ol>
<h2>Tuzilmamiz</h2><p class="mut">Pastdagi lavozim yuqoridagiga hisobot beradi. Ismlar jamoa ro‘yxatdan o‘tgani sari o‘zi chiqadi.</p><div class="scroll">${[['', 'Butun biznes']].concat(c.branches.map(b => [b, b])).map(([k, t]) => `<button class="${k === fil ? '' : 'ghost'}" data-a="org" data-k="${h(k)}">${h(t)}</button>`).join('')}</div><ul class="org">${root.map(t => node(t, 0)).join('')}</ul>
<p></p>${c.pass ? '<div class="card mint"><h3>Sinovdan o‘tgansiz</h3><p>Markaz haqidagi 5 savolga to‘g‘ri javob berdingiz.</p></div>' : '<button class="hot" data-a="qzgo">5 savollik sinov</button>'}</div>`);
};
const quiz = () => {
  const z = S.qz, q = z.qs[z.i];
  back(A.qzout);
  show(`<div class="hero"><div class="row"><button class="fix ghost" style="width:auto;min-height:44px" data-a="qzout">Orqaga</button><span style="text-align:end">${z.i + 1} / ${z.qs.length}</span></div><div class="bar" style="margin:16px 0 22px"><i style="width:${(z.i + 1) * 100 / z.qs.length}%"></i></div><h1 style="font-size:24px;line-height:1.25">${h(q.q)}</h1></div><div class="wrap" style="padding-top:20px"><div class="stack">${q.o.map((o, i) => `<button class="opt" data-a="qzans" data-k="${i}">${h(o)}</button>`).join('')}</div></div>`);
};
/* AI bilan ishlash: 5 dars, bo‘lim so‘rovlari, xavfsizlik */
const aipage = async () => {
  if (S.qz) return quiz();
  const top = `<button class="ghost up" data-a="${S.al ? 'aiout' : 'pgout'}">${S.al ? 'Hamma darslar' : 'Orqaga'}</button>`;
  if (!S.ai) { show(`<div class="hero">${top}<h1>AI bilan ishlash</h1></div><div class="wrap up2"><p class="mut">Yuklanmoqda…</p></div>`); try { S.ai = await api('ai'); } catch (e) { return toast(e.message); } if (S.pg !== 'ai' || S.tab !== 'men') return; }
  const d = S.ai, l = d.list.find(x => x.k === S.al), n = d.list.filter(x => x.done).length;
  const yv = (x, i) => `<a class="vcard" href="https://youtu.be/${h(x[0])}" data-a="link"><span class="th c${i % 6}"><img loading="lazy" alt="" onerror="this.remove()" src="https://i.ytimg.com/vi/${h(x[0])}/mqdefault.jpg"><i aria-hidden="true">▶</i></span><b>${h(x[1])}</b><small>${h(x[2])}, ${x[3]} daqiqa</small></a>`;
  if (l) {
    back(A.aiout); const i = d.list.indexOf(l), nx = d.list[i + 1];
    return show(`<div class="hero">${top}<p class="mut">${i + 1}-dars, ${d.list.length} tadan</p><h1 style="font-size:27px;line-height:1.15">${h(l.t)}</h1><p class="mut">${h(l.s)}</p></div><div class="wrap up2">${l.vid ? `<button class="hot" data-a="vsend" data-k="${l.k}">▶ Videoni chatimga yuborish</button><p class="mut">1 daqiqalik video bot chatiga keladi.</p>` : ''}
${l.x.map(([t, a]) => `<div class="card wh"><h3>${h(t)}</h3>${a.length > 1 ? `<ol class="ail">${a.map(y => `<li>${h(y)}</li>`).join('')}</ol>` : `<p>${h(a[0])}</p>`}</div>`).join('')}
<div class="card mint"><h3>Amalda qiling</h3><p>${h(l.task)}</p></div><h2>YouTube’da batafsil</h2><p class="mut">Istasangiz ko‘rasiz, savollar yuqoridagi darsdan.</p><div class="shelf">${l.y.map(yv).join('')}</div>
<p></p><button class="hot" data-a="aiq" data-k="${l.k}">${l.done ? 'Savollarga qayta javob berish' : `${l.n} ta savolga javob berish, ${d.pts} ball`}</button>${l.done && nx ? `<p></p><button class="ghost" data-a="ail" data-k="${nx.k}">Keyingi: ${h(nx.t)}</button>` : ''}</div>`);
  }
  back(A.pgout);
  const asks = g => g.x.map(([t, x], i) => `<details class="part"><summary><div><h3>${h(t)}</h3></div></summary><div><div class="say"><p>${h(x)}</p></div><button data-a="aicp" data-k="${d.ask.indexOf(g)}:${i}">Nusxa olish</button></div></details>`).join('');
  const own = d.ask.filter(g => g.own), rest = d.ask.filter(g => !g.own);
  show(`<div class="hero">${top}<h1>AI bilan ishlash</h1><p class="mut">${n === d.list.length ? 'Hamma dars o‘tildi.' : `${d.list.length} tadan ${n} tasi o‘tildi. Har darsdan keyin savol-javob, ${d.pts} ball.`}</p><div class="bar" style="margin-top:12px"><i style="width:${n * 100 / d.list.length}%"></i></div></div><div class="wrap up2"><h2>Darslar</h2>${d.list.map((x, i) => `<button class="les" data-a="ail" data-k="${x.k}"><b class="n">${x.done ? '✓' : i + 1}</b><span>${h(x.t)}<small class="mut">${h(x.s)}</small></span></button>`).join('')}
${own.length ? `<h2>Bo‘limingiz so‘rovlari</h2><p class="mut">Nusxa oling, qavs ichini to‘ldiring, Claude’ga yuboring.</p>${own.map(asks).join('')}` : ''}
<div class="card peach"><h3>Xavfsizlik qoidasi</h3><ul class="ail">${d.rule.map(x => `<li>${h(x)}</li>`).join('')}</ul></div>
<h2>${own.length ? 'Boshqa so‘rovlar' : 'Tayyor so‘rovlar'}</h2>${rest.map(g => `<h3 class="mh">${h(g.g)}</h3>${asks(g)}`).join('')}</div>`);
};
/* Podkastlar */
const podseg = cur => `<div class="seg s4">${[['pod', 'Podkast'], ['sotuv', 'Sotuv'], ['marketing', 'Marketing'], ['xm', 'Ishimiz']].map(([k, t]) => `<button class="${k === cur ? '' : 'ghost'}" data-a="vgroup" data-k="${k}">${t}</button>`).join('')}</div>`;
const pods = async () => {
  if (!S.pod) { show(`<div class="hero">${brand}<h1>Podkastlar</h1></div><div class="wrap up2">${podseg('pod')}<p class="mut">Yuklanmoqda…</p></div>`); try { S.pod = await api('pods'); } catch (e) { return toast(e.message); } if (S.tab !== 'video' || S.vg !== 'pod') return; }
  if (S.pd) return podOne();
  back();
  const l = S.pod.list, own = l.filter(x => x.own), rest = l.filter(x => !x.own), gs = [...new Set(rest.map(x => x.g))];
  const card = (x, i) => `<button class="vcard" data-a="podo" data-k="${h(x.id)}"><span class="th c${i % 6}"><img loading="lazy" alt="" onerror="this.remove()" src="https://i.ytimg.com/vi/${h(x.id)}/mqdefault.jpg"><i aria-hidden="true">▶</i>${x.my ? '<em>✓ Fikr yozilgan</em>' : ''}</span><b>${h(x.t)}</b><small>${x.off ? 'Yashirilgan. ' : ''}${h(x.s)}, ${x.d} daqiqa</small></button>`;
  show(`<div class="hero">${brand}<h1>Podkastlar</h1><p class="mut">Hammasi o‘zbekcha. Ko‘rib, ikki savolga javob yozsangiz, ${S.pod.pts} ball.</p></div><div class="wrap up2">${podseg('pod')}${own.length ? `<h2>Siz uchun <span class="cnt">${own.length}</span></h2><div class="vids">${own.map(card).join('')}</div>` : ''}${gs.map(g => { const a = rest.filter(x => x.g === g); return `<div class="sh"><h2>${h(g)} <span class="cnt">${a.length}</span></h2></div><div class="shelf">${a.map(card).join('')}</div>`; }).join('') || (own.length ? '' : '<p class="mut">Hozircha podkast yo‘q.</p>')}</div>`);
};
const podOne = () => {
  const x = S.pod.list.find(y => y.id === S.pd), f = S.form; if (!x) { S.pd = null; return pods(); }
  back(A.podout);
  show(`<div class="hero"><button class="ghost up" data-a="podout">Podkastlar</button><p class="mut">${h(x.s)}, ${x.d} daqiqa</p><h1 style="font-size:26px;line-height:1.2">${h(x.t)}</h1></div><div class="wrap up2"><a class="btn hot" href="${h(x.u)}" data-a="link">▶ YouTube’da ochish</a>${S.pod.can ? `<p></p><button class="ghost" data-a="podhide" data-k="${x.off ? '' : 1}">${x.off ? 'Xodimlarga ko‘rsatish' : 'Xodimlardan yashirish'}</button>` : ''}${x.my ? `<h2>Sizning fikringiz</h2><div class="say"><small>Nimani o‘rgandim</small><p>${h(x.my.a)}</p></div><div class="say"><small>Ishimda nima qilaman</small><p>${h(x.my.b)}</p></div>` : `<h2>Ko‘rib bo‘lgach yozing</h2><p class="mut">Rahbaringiz buni ko‘radi. Har javob kamida ${S.pod.min} belgi, kuniga 2 ta podkast.</p><label>Nimani o‘rgandingiz?<textarea id="p-a" rows="3" maxlength="600" placeholder="Eng kerakli bitta fikr">${h(f.pa)}</textarea></label><label>Ishingizda ertadan nima qilasiz?<textarea id="p-b" rows="3" maxlength="600" placeholder="Bitta aniq ish">${h(f.pb)}</textarea></label><p></p><button data-a="podsend">Yuborish, ${S.pod.pts} ball</button>`}</div>`);
};
const says = b => [['Kuchli tomonim', b.good], ['O‘rganmoqchiman', b.learn], ['Qiziqishim', b.like]].filter(x => x[1]).map(x => `<div class="say"><small>${x[0]}</small><p>${h(x[1])}</p></div>`).join('');
const mate = () => {
  const x = S.team.list.find(y => y.id === S.tm); if (!x) { S.tm = null; return team(); }
  back(A.mateout);
  show(`<div class="hero pass"><button class="ghost up" data-a="mateout">Jamoa</button>${ava(x.id, x.name, 'xxl')}<h1>${h(x.name)}</h1><p class="mut">${h(rr(x))} · ${h(x.dept)}</p><div class="chips"><span>${h(x.branch)}</span><span>${since(x.start)} jamoada</span></div></div>
<div class="wrap">${says(x.bio) ? `<h2>O‘zi haqida</h2>${says(x.bio)}` : ''}${x.thanks.n ? `<h2>Rahmatlar <span class="cnt">${x.thanks.n}</span></h2>${bars(x.thanks.by, x.thanks.by[0][1])}` : ''}
${x.me ? '<p></p><button data-a="mine">Pasportimni to‘ldirish</button>' : `<h2>Rahmat ayting</h2><p class="mut">Xabar darrov ${h(x.name.split(' ')[0])}ga boradi.</p><div class="stack">${S.team.why.map(w => `<button class="opt" data-a="thx" data-k="${h(w)}">${h(w)}</button>`).join('')}</div>`}</div>`);
};
/* O‘z pasporti */
const road = p => `<ol class="road">${p.map((x, i) => `<li class="${i === p.length - 1 ? 'now' : ''}"><i></i><div><h3>${h(x.role)}</h3><small class="mut">${[x.dept, x.branch].filter(Boolean).map(h).join(' · ')}</small></div><small>${x.d ? my(x.d) : 'hozir'}</small></li>`).join('')}</ol>`;
const myrate = s => { // faqat o‘ziga ko‘rinadi
  const r = s.rates[0]; if (!r) return '';
  const k = f => r.s.map((v, i) => [v, i]).filter(x => f(x[0])), up = k(v => v >= 4).sort((a, b) => b[0] - a[0]), low = k(v => v <= 3).sort((a, b) => a[0] - b[0]), li0 = a => a.map(([v, i]) => `<p>${SK[i]}<small>${v} / 5</small></p>`).join('');
  return `<h2>Rahbar bahosi</h2>${radar(r.s, s.rates[1] && s.rates[1].s)}<p class="mut" style="text-align:center">${dmy(r.day)}, ${h(r.by)}${s.rates[1] ? '. Uzuq chiziq: oldingi baho' : ''}. Jamoadoshlar ko‘rmaydi.</p><div class="two"><div class="card mint"><h3>Kuchli tomonlarim</h3>${r.good ? `<p>${h(r.good)}</p>` : ''}${li0(up)}</div><div class="card peach"><h3>Keyingi 90 kunda</h3>${r.grow ? `<p>${h(r.grow)}</p>` : ''}${li0(low) || (r.grow ? '' : '<p>Shu darajani saqlang.</p>')}</div></div>${low.slice(0, 2).map(([, i]) => `<button class="les" data-a="help" data-k="${i}"><b class="n">${HELP[i][1]}</b><span>${SK[i]}<small class="mut">${BK[HELP[i][0]]}, ${HELP[i][1]}-dars</small></span></button>`).join('')}`;
};
const mine = () => {
  const s = S.me.staff, b = s.bio;
  back(A.mineout);
  show(`<div class="hero pass"><button class="ghost up" data-a="mineout">Orqaga</button>${ava(s.id, s.name, 'xxl')}<h1>${h(s.name)}</h1><p class="mut">${h(rr(s))}${s.dept ? ' · ' + h(s.dept) : ''}</p>${s.start ? `<div class="chips">${s.branch ? `<span>${h(s.branch)}</span>` : ''}<span>${since(s.start)} jamoada</span></div>` : ''}</div>
<div class="wrap"><h2>Rasm</h2>${picbtn}${S.ph[s.id] ? '<p></p><button class="ghost" data-a="picdel">Rasmni o‘chirish</button>' : ''}
${s.right === 'asoschi' ? '' : `<h2>Yo‘lim</h2>${road(s.path)}`}${myrate(s)}${s.obs.length ? `<h2>Darslarim kuzatuvi</h2>${s.obs.slice(0, 3).map(o => obsv(o, s.bands, 1)).join('')}` : ''}<h2>O‘zim haqimda</h2><p class="mut">Buni jamoadoshlar ko‘radi.</p><label>Kuchli tomonim<input id="b-good" maxlength="140" placeholder="Masalan: ota-onalar bilan til topishaman" value="${h(b.good)}"></label><label>O‘rganmoqchiman<input id="b-learn" maxlength="140" placeholder="Masalan: CRM bilan tez ishlash" value="${h(b.learn)}"></label><label>Qiziqishim<input id="b-like" maxlength="140" placeholder="Masalan: shaxmat, kitob" value="${h(b.like)}"></label><p></p><button data-a="biosave">Saqlash</button></div>`);
};
/** Rasm telefonda 320×320 qilib kesiladi, keyin yuboriladi */
const shrink = async f => {
  const u = URL.createObjectURL(f), im = new Image();
  try { await new Promise((ok, no) => { im.onload = ok; im.onerror = () => no(new Error('Rasm ochilmadi. JPG yoki PNG tanlang.')); im.src = u; }); } finally { URL.revokeObjectURL(u); }
  const c = document.createElement('canvas'), n = Math.min(im.width, im.height); c.width = c.height = 320;
  c.getContext('2d').drawImage(im, (im.width - n) / 2, (im.height - n) * .35, n, n, 0, 0, 320, 320);
  for (const q of [.82, .7, .55, .4]) { const d = c.toDataURL('image/jpeg', q).split(',')[1]; if (d.length <= 45000) return d; }
  throw new Error('Rasm juda og‘ir. Boshqasini tanlang.');
};
const pic = async p => { const s = S.me.staff, r = await api('photo', p); S.ph[s.id] = r.ph[s.id] || ''; buzz('success'); toast(p.del ? 'Rasm o‘chirildi.' : 'Rasm qo‘yildi.'); if (S.my) mine(); else draw(); };
/* Kitob: mundarija va dars matni */
const BK = { sotuv: 'Sotuv kitobi', marketing: 'Marketing kitobi' };
const TP = { sotuv: [[4, 'Sotuv asoslari'], [11, 'Mijozni tushunish'], [17, 'Aloqadan to‘lovgacha'], [20, 'Telefon, Telegram va CRM'], [27, 'Servis va muomala'], [29, 'Saqlab qolish'], [99, 'Rahbarlik va o‘sish']], marketing: [[3, 'Marketing asoslari'], [10, 'Mijoz va bozor'], [17, 'Taklif va matn'], [22, 'Kontent va ijtimoiy tarmoq'], [26, 'Reklama va lid'], [99, 'Raqamlar va reja']] };
const topic = (b, n) => TP[b].findIndex(x => n <= x[0]);
const mem = (k, v) => { try { if (v === undefined) return localStorage.getItem('xm_' + k); localStorage.setItem('xm_' + k, v); } catch (e) { return null; } };
const back = f => { try { TG.BackButton.offClick(S.bk); if (f) { S.bk = f; TG.BackButton.onClick(f); TG.BackButton.show(); } else TG.BackButton.hide(); } catch (e) {} };
const rich = s => h(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const table = t => {
  const [hd, ...rows] = t;
  if (hd.length < 3) return `<table><thead><tr>${hd.map((c, i) => `<th scope="col"${!i && /^(Vaqt|Kun|Hafta|Qachon|№)$/.test(c) ? ' style="width:30%"' : ''}>${rich(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const k = hd[0] === '№' ? 1 : 0; // uch va undan ko‘p ustun telefonga sig‘maydi: har qator alohida kartochka
  return `<div class="cards">${rows.map(r => `<div><h4>${k && r[0] ? rich(r[0]) + '. ' : ''}${rich(r[k])}</h4>${r.slice(k + 1).map((c, i) => c ? `<p><small>${rich(hd[i + k + 1])}</small>${rich(c)}</p>` : '').join('')}</div>`).join('')}</div>`;
};
const block = b => ({
  h: () => `<h2>${rich(b[1])}</h2>`,
  h3: () => `<h3 class="sub">${rich(b[1])}</h3>`,
  p: () => `<p>${rich(b[1])}</p>`,
  u: () => `<ul>${b[1].map(x => `<li>${rich(x)}</li>`).join('')}</ul>`,
  o: () => `<ol start="${b[2] || 1}">${b[1].map(x => `<li>${rich(x)}</li>`).join('')}</ol>`,
  t: () => table(b[1]),
  n: () => `<div class="fun">${b[1].map((x, i) => `<div style="width:${100 - i * 60 / b[1].length}%">${h(x)}</div>`).join('')}</div>`,
  v: () => `<a class="vid" href="${h(b[4])}" data-a="link"><i aria-hidden="true">▶</i><span><b>${h(b[1])}</b><small>${h(b[2] || b[3])}</small></span></a>`,
  k: () => `<section class="box ${b[1]}">${b[2] ? `<h3>${h(b[2])}</h3>` : ''}${b[3].map(block).join('')}</section>`
}[b[0]] || (() => ''))();
/* Varaqalar bot chatiga keladi, jonli jadvallar Google’da ochiladi */
const papers = d => `${d.f.length ? `<p class="mut">Bosing: bo‘sh varaqa botdagi chatingizga fayl bo‘lib keladi. Chop etsa ham, telefonda to‘ldirsa ham bo‘ladi.</p>${d.f.map(([k, n, t]) => `<button class="les" data-a="shakl" data-k="${h(k)}"><b class="n">↓</b><span>${h(n)}<small class="mut">${h(t)}</small></span></button>`).join('')}` : ''}${d.j.length ? `<h3 class="sub">Ishlaydigan jadvallar</h3><p class="mut">Google’da ochiladi. Ochilmasa, rahbaringizdan ruxsat so‘rang.</p>${d.j.map(([n, t, u]) => `<a class="les" href="${h(u)}" data-a="link"><b class="n">↗</b><span>${h(n)}<small class="mut">${h(t)}</small></span></a>`).join('')}` : ''}`;
const supq = d => d.sup === '' ? '<div class="card peach"><h3>Sizga support biriktirilganmi?</h3><p>Yo‘q bo‘lsa, support qiladigan ishlar kitobingizga qo‘shiladi.</p><div class="row"><button data-a="sup" data-k="1">Ha, bor</button><button class="ghost" data-a="sup" data-k="0">Yo‘q</button></div></div>' : d.sup ? `<p class="supl mut"><span>Support: <b>${d.sup === 'ha' ? 'bor' : 'yo‘q'}</b></span><button class="fix ghost sm" data-a="sup" data-k="">O‘zgartirish</button></p>` : '';
/* Noxush vaziyatlar: hamma xodimga ochiq */
const favq = () => {
  back(A.pgout);
  const top = '<div class="hero"><button class="ghost up" data-a="pgout">Orqaga</button><h1>Noxush vaziyatlar</h1><p class="mut">Nima bo‘lsa, nima qilinadi va kim qiladi.</p></div>';
  if (!S.fq) { show(top + '<div class="wrap"><p class="mut">Yuklanmoqda…</p></div>'); api('favq').then(d => { S.fq = d; if (S.pg === 'favq') draw(); }).catch(e => toast(e.message)); return; }
  const d = S.fq, li = a => a.map(x => `<li>${rich(x)}</li>`).join('');
  show(`${top}<div class="wrap read"><div class="sos">${d.tel.map(([n, t]) => `<a href="tel:${n}"><b>${n}</b><small>${h(t)}</small></a>`).join('')}</div>
<section class="box xato"><h3>Har qanday holatda</h3><ol>${li(d.bosh)}</ol></section>
<section class="box"><h3>Sizning vazifangiz</h3><ul>${li(d.me)}</ul></section>
<h2>Nima bo‘ldi?</h2>${d.vaz.map(([t, a, k]) => `<details class="part"><summary><div><h3>${h(t)}</h3></div></summary><div><ol>${li(a)}</ol><h3 class="sub">Kim nima qiladi</h3>${k.map(([w, x]) => `<div class="who2"><b>${h(w)}</b><span>${h(x)}</span></div>`).join('')}</div></details>`).join('')}
<h2>Boshqa lavozimlar</h2>${d.rol.map(([r, a]) => `<details class="part"><summary><div><h3>${h(r)}</h3></div></summary><div><ul>${li(a)}</ul></div></details>`).join('')}
<h2>Keyin</h2><button class="les" data-a="shakl" data-k="hodisa"><b class="n">↓</b><span>Hodisa qaydi<small class="mut">O‘sha kuni to‘ldirib, filial menejeriga beriladi</small></span></button><p class="mut">Birinchi yordam qismi umumiy tartib. 103 xodimi boshqacha aytsa, uning gapi bajariladi.</p></div>`);
};
/* Ish kitobi: xodimda o‘ziniki, rahbarda ro‘yxat. Har bo‘lim alohida ochiladi */
const segB = b => `<div class="seg s3">${[['ish', S.me.staff.right === 'xodim' ? 'Ish kitobim' : 'Ish kitoblari'], ['sotuv', 'Sotuv'], ['marketing', 'Marketing']].map(([k, t]) => `<button class="${k === b ? '' : 'ghost'}" data-a="book" data-k="${k}">${t}</button>`).join('')}</div>`;
const sop = async () => {
  const wait = `<div class="hero">${brand}<h1>Ish kitobi</h1></div><div class="wrap up2">${segB('ish')}<p class="mut">Yuklanmoqda…</p></div>`;
  if (!S.sop) { show(wait); try { S.sop = await api('sop'); if (S.sop.list.length === 1) S.sop = await api('sop', { r: S.sop.list[0].r }); } catch (e) { S.sop = null; return toast(e.message); } if (S.tab !== 'kitob' || S.book !== 'ish') return; }
  const d = S.sop, one = d.list.length === 1, row = x => `<button class="les" data-a="sopr" data-k="${h(x.r)}"><b class="n">${h(x.r[0])}</b><span>${h(x.r)}${d.mine.includes(x.r) ? '<small class="mut">Sizning lavozimingiz</small>' : ''}</span>${x.sec ? '<i class="tag">Maxfiy</i>' : ''}${d.can && !x.ok ? '<i class="tag hot">Qoralama</i>' : ''}</button>`;
  if (!d.r) {
    back();
    const on = d.list.filter(x => x.ok), off = d.list.filter(x => !x.ok);
    return show(`<div class="hero">${brand}<h1>Ish kitoblari</h1><p class="mut">Har lavozim: kunlik ro‘yxat, tartiblar, tayyor gaplar.</p></div><div class="wrap up2">${segB('ish')}${on.length ? `<h2>${d.can ? 'Ruxsat berilgan' : 'Xodimlarga ochiq'} <span class="cnt">${on.length}</span></h2>${on.map(row).join('')}` : ''}${off.length ? `<h2>Tasdig‘ingizni kutyapti <span class="cnt">${off.length}</span></h2><p class="mut">Bularni hozir faqat Siz ko‘rasiz. Kitobni ochib o‘qing, pastida ruxsat tugmasi bor. «Maxfiy» kitob ruxsatdan keyin ham faqat o‘z lavozimidagi odamga ochiladi.</p>${off.map(row).join('')}` : ''}${d.list.length ? '' : '<div class="card sky"><h3>Kitobingiz tayyorlanyapti</h3><p>Lavozimingiz ish kitobi ochilgach, shu yerda chiqadi.</p></div>'}</div>`);
  }
  if (one) back(); else back(A.sopout);
  const cut = d.x.findIndex(b => b[0] === 'h'), intro = d.x.slice(0, cut < 0 ? d.x.length : cut), parts = [], cur = d.list.find(x => x.r === d.r);
  d.x.slice(intro.length).forEach(b => { if (b[0] === 'h') parts.push([b[1], []]); else parts[parts.length - 1][1].push(b); });
  const fold = (t, x, op) => `<details class="part"${op ? ' open' : ''}><summary><div><h3>${h(t)}</h3></div></summary><div>${x}</div></details>`, yol = d.yol ? fold('Supportingiz bo‘lmasa', d.yol.map(block).join('')) : '', more = d.f ? yol + fold('Jadvallar va varaqalar', papers(d)) + fold('Noxush vaziyatlar', `<ul>${d.fav.map(x => `<li>${rich(x)}</li>`).join('')}</ul><button data-a="goto" data-k="favq">14 ta holat: nima qilinadi</button>`) : '';
  show(`<div class="hero">${one ? brand : '<button class="ghost up" data-a="sopout">Hamma kitoblar</button>'}<h1>${h(d.r)}</h1><p class="mut">Ish kitobi, ${parts.length + (d.f ? 2 : 0) + (d.yol ? 1 : 0)} bo‘lim</p></div><div class="wrap up2 read">${segB('ish')}${supq(d)}<div class="intro">${intro.map(block).join('')}</div>
${parts.map(([t, a], i) => `<details class="part"${i ? '' : ' open'}><summary><div><h3>${h(t)}</h3></div></summary><div>${a.map(block).join('')}</div></details>`).join('')}${more}${d.can ? `<p></p>${cur.sec ? '<p class="mut">Maxfiy kitob: ruxsat bersangiz ham faqat shu lavozimdagi odam ko‘radi.' + (d.r === 'Moliya xodimi' ? ' COO ham ko‘radi.' : '') + ' Boshqa rahbar va xodimlarga chiqmaydi.</p>' : ''}${cur.ok ? '<button class="ghost" data-a="sopset" data-k="">Yopib qo‘yish</button>' : `<button class="hot" data-a="sopset" data-k="1">${cur.sec ? 'Shu lavozimga ochish' : 'Xodimlarga ochish'}</button>`}` : d.own === d.r ? `<p></p>${S.me.staff.sopOk ? '<div class="card mint"><h3>O‘qib chiqqansiz</h3><p>Kerak bo‘lganda istalgan bo‘limini qayta oching.</p></div>' : '<button class="hot" data-a="sopok">O‘qib chiqdim</button>'}` : ''}</div>`);
};
const books = async () => {
  if (S.les) return lesson();
  if ((S.book || (S.book = mem('kitob') || (S.me.staff.sop || S.me.staff.right !== 'xodim' ? 'ish' : ''))) === 'ish') return sop();
  const my = mkt() ? 'marketing' : 'sotuv', b = S.book || (S.book = my);
  if (!S.toc) { show(`<div class="hero">${brand}<h1>Darslar</h1></div><div class="wrap"><p class="mut">Yuklanmoqda…</p></div>`); try { S.toc = await api('toc'); } catch (e) { return toast(e.message); } if (S.tab !== 'kitob') return; }
  const list = S.toc[b] || [], les = list.filter(x => x[0] < 100), ext = list.filter(x => x[0] > 100), last = +mem('dars_' + b), cur = les.find(x => x[0] === last);
  const row = x => `<button class="les" data-a="les" data-k="${x[0]}"><b class="n">${x[0] < 100 ? x[0] : '+'}</b><span>${h(x[1])}</span></button>`;
  show(`<div class="hero">${brand}<h1>Darslar</h1><p class="mut">${BK[b]}: ${les.length} dars, har darsda matn, video va test.</p></div><div class="wrap up2">
${segB(b)}
${cur ? `<h2>To‘xtagan joyingiz</h2>${row(cur)}` : ''}${ext.length ? `<h2>Ish paytida kerak bo‘ladi</h2>${ext.map(row).join('')}` : ''}${TP[b].map(([, t], i) => { const a = les.filter(x => topic(b, x[0]) === i); return a.length ? `<h2>${h(t)} <span class="cnt">${a.length}</span></h2>${a.map(row).join('')}` : ''; }).join('')}</div>`);
};
const lesson = () => {
  const l = S.les, b = S.book, les = S.toc[b].filter(x => x[0] < 100), nx = les.find(x => x[0] === l.n + 1), ext = l.n > 100;
  back(A.lesout);
  show(`<div class="hero"><button class="ghost up" data-a="lesout">Mundarija</button><p class="mut">${ext ? BK[b] : l.n + '-dars, ' + les.length + ' tadan'}</p><h1 style="font-size:27px;line-height:1.15">${h(l.t)}</h1></div>
<article class="wrap read">${ext ? '<label>Qidirish<input id="find" type="search" placeholder="Masalan: qimmat"></label><p id="none" class="mut" hidden>Hech narsa topilmadi.</p>' : ''}${l.x.map(block).join('')}
${ext ? '' : `<p></p><a class="btn hot" href="${API}?b=${b}&l=${l.n}" data-a="link">Testga o‘tish</a><p></p>${nx ? `<button class="ghost" data-a="les" data-k="${nx[0]}">Keyingi: ${h(nx[1])}</button>` : ''}`}</article>`);
  const f = $('find'); if (!f) return;
  const flat = s => s.toLowerCase().replace(/[‘’ʻʼ'`]/g, ''), parts = [...document.querySelectorAll('.read tbody tr,.read li,.read>p:not(#none),.read .cards>div')].map(e => [e, flat(e.textContent)]);
  f.addEventListener('input', () => { const q = flat(f.value.trim()); let n = 0; parts.forEach(([e, t]) => { e.hidden = !!q && !t.includes(q); n += !e.hidden; }); document.querySelectorAll('.read>h2,.read>.box').forEach(e => { e.hidden = !!q; }); document.querySelectorAll('.read>table').forEach(e => { e.hidden = !e.querySelector('tbody tr:not([hidden])'); }); $('none').hidden = !!n; });
};

/* Videolar */
const yt = u => (String(u).match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
const seen = () => { try { return JSON.parse(mem('korildi') || '{}'); } catch (e) { return {}; } };
const videos = async () => {
  if (S.vg === 'pod') return pods();
  if (!S.vid) { show(`<div class="hero">${brand}<h1>Videolar</h1></div><div class="wrap"><p class="mut">Yuklanmoqda…</p></div>`); try { S.vid = (await api('videos')).list; } catch (e) { return toast(e.message); } if (S.tab !== 'video') return; }
  const own = S.vid.filter(x => !BK[x.g]), my0 = own.length ? 'xm' : mkt() ? 'marketing' : 'sotuv', cur = S.vg || my0, done = seen();
  const shelves = cur === 'xm' ? [...new Set(own.map(x => x.g))].map(g => [g, own.filter(x => x.g === g)]) : TP[cur].map(([, t], i) => [t, S.vid.filter(x => x.g === cur && topic(cur, x.n) === i)]).filter(x => x[1].length);
  const card = (x, i) => { const y = yt(x.u); if (/^tg:/.test(x.u)) return `<button class="vcard" data-a="vsend" data-k="${h(x.u.slice(3))}"><span class="th c${i % 6}"><i aria-hidden="true">▶</i>${done[x.u] ? '<em>✓ Yuborildi</em>' : ''}</span><b>${h(x.t)}</b><small>${h(x.s)}${x.sec ? `, ${Math.floor(x.sec / 60)}:${String(x.sec % 60).padStart(2, '0')}` : ''}</small></button>`; return `<a class="vcard" href="${h(x.u)}" data-a="link" data-v="${h(x.u)}" data-q="${h(x.t + ' ' + x.s)}"><span class="th c${i % 6}">${y ? `<img loading="lazy" alt="" onerror="this.remove()" src="https://i.ytimg.com/vi/${y}/mqdefault.jpg">` : ''}<i aria-hidden="true">▶</i>${done[x.u] ? '<em>✓ Ko‘rildi</em>' : ''}</span><b>${h(x.t)}</b><small>${x.n && x.n < 100 ? x.n + '-dars. ' : ''}${h(x.s)}</small></a>`; };
  const all = shelves.reduce((n, x) => n + x[1].length, 0), ok = shelves.reduce((n, x) => n + x[1].filter(v => done[v.u]).length, 0), open = shelves.find(x => x[0] === S.vt);
  if (open) back(() => A.vtopic('')); else back();
  show(`<div class="hero">${open ? '<button class="ghost up" data-a="vtopic" data-k="">Hamma mavzular</button>' : brand}<h1>${open ? h(open[0]) : 'Videolar'}</h1>${all ? `<p class="mut">${open ? open[1].length + ' ta video' : `${all} tadan ${ok} tasi ko‘rildi`}</p>${open ? '' : `<div class="bar" style="margin-top:12px"><i style="width:${ok * 100 / all}%"></i></div>`}` : ''}</div><div class="wrap up2">${open ? `<div class="vids">${open[1].map(card).join('')}</div>` : `${podseg(cur)}
${all > 6 ? '<label>Qidirish<input id="vq" type="search" placeholder="Masalan: qo‘ng‘iroq"></label>' : ''}${cur === 'xm' && all ? '<p class="mut">Bosing, video bot chatingizga keladi.</p>' : ''}<div class="vids" id="vres" hidden></div><div id="vsh">${shelves.map(([t, a]) => `<div class="sh"><h2>${h(t)} <span class="cnt">${a.length}</span></h2>${a.length > 2 ? `<button class="lnk" data-a="vtopic" data-k="${h(t)}">Hammasi</button>` : ''}</div><div class="shelf">${a.map(card).join('')}</div>`).join('') || '<div class="card sky"><h3>O‘zimizning videolar shu yerda bo‘ladi</h3><p>Filial bilan tanishuv, jadvallar bilan ishlash va har lavozimning ish kuni. Suratga olingach mavzusi bo‘yicha joylanadi.</p></div>'}</div>`}</div>`);
  const f = $('vq'), flat = t => t.toLowerCase().replace(/[‘’ʻʼ'`]/g, '');
  if (f) f.addEventListener('input', () => { const q = flat(f.value.trim()), l = q ? S.vid.filter(x => flat(x.t + ' ' + x.s).includes(q)) : []; $('vsh').hidden = !!q; $('vres').hidden = !q; $('vres').innerHTML = l.map(card).join('') || '<p class="mut">Topilmadi.</p>'; });
};

/* Imtihon */
const exam = () => {
  const e = S.me.staff.exam;
  if (S.exam) return examQ();
  if (!e) return show(`<div class="hero">${brand}<h1>Imtihon</h1><p class="mut">${S.me.staff.right === 'asoschi' ? 'Asoschi imtihon topshirmaydi. Xodimlar bu yerda o‘z lavozimi bo‘yicha topshiradi.' : 'Lavozimingiz savollari hali kiritilmagan.'}</p></div>`);
  const open = e.open || e.days === null || e.days <= 7;
  show(`<div class="hero">${brand}<h1>${open ? 'Imtihon ochiq' : e.days + ' kundan keyin'}</h1><p class="mut">${e.n} ta savol, ${e.min} daqiqa, o‘tish ${e.pass}%.</p></div><div class="wrap">${e.last ? `<h2>Oxirgi natija</h2><div class="row"><div class="big">${e.last.pct}%</div><div style="text-align:end"><span class="tag${e.last.ok ? '' : ' hot'}">${e.last.ok ? 'O‘tdi' : 'O‘tmadi'}</span><br><small class="mut">${dmy(e.last.day)}</small></div></div>` : ''}<p></p>${open ? '<button class="hot" data-a="xstart">Boshlash</button>' : `<p>Imtihon ${dmy(e.date)} sanasidan 7 kun oldin ochiladi.</p>`}</div>`);
};
const examQ = () => {
  const x = S.exam, q = x.qs[x.i];
  show(`<div class="hero"><div class="row"><span>${x.i + 1} / ${x.qs.length}</span><span id="clock" style="text-align:end"></span></div><div class="bar" style="margin:14px 0 20px"><i style="width:${(x.i + 1) * 100 / x.qs.length}%"></i></div><h1 style="font-size:23px;line-height:1.25">${h(q.q)}</h1></div><div class="wrap" style="padding-top:20px"><div class="stack">${q.o.map((o, i) => `<button class="opt" data-a="xans" data-k="${i}" aria-pressed="${x.ans[x.i] === i}">${h(o)}</button>`).join('')}</div><p></p><div class="row"><button class="ghost" data-a="xgo" data-k="-1"${x.i ? '' : ' disabled'}>Orqaga</button>${x.i < x.qs.length - 1 ? '<button data-a="xgo" data-k="1">Keyingi</button>' : '<button class="hot" data-a="xend">Tugatish</button>'}</div></div>`);
  const tick = () => { const s = Math.max(0, Math.round((x.end - Date.now()) / 1000)), c = $('clock'); if (c) c.textContent = Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); if (!s) { clearInterval(timer); run(null, xend); } };
  tick(); timer = setInterval(tick, 1000);
};
const xend = async () => {
  const x = S.exam; if (!x) return;
  const r = await api('examSubmit', { id: x.id, ans: x.qs.map((_, i) => x.ans[i] === undefined ? -1 : x.ans[i]) });
  S.exam = null; S.me.staff = r.staff; tabs(); buzz(r.res.pass ? 'success' : 'warning');
  show(`<div class="hero">${brand}<h1>${r.res.pass ? 'O‘tdingiz!' : 'Bu safar yetmadi'}</h1><p class="big" style="margin-top:20px">${r.res.pct}%</p><p class="mut">${r.res.n} tadan ${r.res.ok} ta to‘g‘ri</p></div><div class="wrap"><p>${r.res.pass ? 'Keyingi imtihon: ' + dmy(r.staff.exam.date) + '.' : 'Kitobni takrorlab, ertaga qayta topshiring.'}</p><button data-a="tab" data-k="men">Bosh sahifa</button></div>`);
};

/* Rahbar */
const cands = () => {
  const p = S.panel, stage = ['suhbat', 'zaxira', 'menejer', 'asoschi', 'qabul', 'rad'], need = p.cands.filter(c => c.next).length, rank = { asoschi: 0, menejer: 1, suhbat: 2, zaxira: 3 }, list = p.cands.filter(c => S.f ? c.st === S.f : c.next).sort((x, y) => p.right === 'asoschi' ? rank[x.st] - rank[y.st] : 0);
  return `<div class="scroll"><button class="${S.f ? 'ghost' : ''}" data-a="filter" data-k="">Qaror kerak · ${need}</button>${stage.filter(s => p.n[s]).map(s => `<button class="${S.f === s ? '' : 'ghost'}" data-a="filter" data-k="${s}">${ST[s]} · ${p.n[s]}</button>`).join('')}</div>
${list.map(c => `<details id="c-${h(c.id)}"><summary><div><h3>${h(c.name)}</h3><small class="mut">${h(c.role)} · ${h(c.branch)}</small></div><span class="tag${c.pct < 60 ? ' hot' : ''}">${c.pct}%</span></summary><div>
<p><b>${ST[c.st]}</b>${c.slot ? ' · ' + dmy(c.slot).slice(0, 5) + ', ' + h(c.slot.slice(11)) : ''}</p>${c.vp === null ? '' : `<p>Bilim va ish savollari: <b>${c.pct}%</b>, qadriyatlar: <b>${c.vp}%</b></p>`}<p>${c.age} yosh · ${h(c.phone)}${c.user ? ' · @' + h(c.user) : ''}</p><p>${h(c.about)}</p>${c.note ? `<p class="mut" style="white-space:pre-line">${h(c.note)}</p>` : ''}
<details><summary><div>Savol-javoblari</div></summary><div>${c.ans.map(a => `<p><small class="mut">${a.v ? 'Qadriyat. ' : ''}${h(a.q)}</small><br>${h(a.a)}</p>`).join('')}</div></details>
${c.next ? `${c.next === 'qabul' ? `<label>Ish boshlaydigan kun<input type="date" id="s-${h(c.id)}"></label><label>Bo‘lim<select id="d-${h(c.id)}">${opts(S.me.opt.depts)}</select></label>` : ''}<label>Izoh<input id="n-${h(c.id)}" placeholder="Rad etilsa, sababi shart"></label><p></p><div class="row"><button class="ghost" data-a="move" data-k="${h(c.id)}" data-no="1">Rad etish</button><button data-a="move" data-k="${h(c.id)}">${{ suhbat: 'Suhbatga', menejer: 'Menejerga', asoschi: 'Asoschiga', qabul: 'Ishga qabul' }[c.next]}</button></div>` : ''}</div></details>`).join('') || '<p class="mut">Bu bosqichda nomzod yo‘q.</p>'}`;
};
/* Boshqaruv: analitika, xodimlar, nomzodlar, taklif */
const SG = { pre: 'Preboarding', onb: 'Birinchi 10 kun', adapt: 'Sinov davri', re: 'Yangi joyga o‘tish', off: 'Ketyapti', team: 'Jamoada', gone: 'Ketgan' };
const RT = { xodim: 'Xodim', bolim: 'Bo‘lim rahbari', menejer: 'Filial rahbari', hr: 'Bosh rahbar', asoschi: 'Asoschi' };
const RK = ['xodim', 'bolim', 'menejer', 'hr'];
/* Boshqaruv bo‘limlari: [kalit, nomi, kimga] */
const SEC = [['bugun', 'Bugun'], ['zona', 'Zonalar', 'asoschi hr menejer'], ['jamoa', 'Filiallar', 'asoschi hr menejer'], ['bolim', 'Bo‘limlar'], ['oqish', 'O‘qish holati'], ['nomzod', 'Nomzodlar', 'asoschi hr menejer'], ['dars', 'Dars kuzatuvi'], ['tatil', 'Kim yo‘q'], ['taklif', 'Yangi odam'], ['kayfiyat', 'Kayfiyat', 'asoschi hr'], ['orin', 'O‘rinbosarlar', 'asoschi hr'], ['yangi', 'Yangiliklar'], ['umumiy', 'Analitika'], ['jurnal', 'Jurnal'], ['elon', 'E’lon'], ['huquq', 'Huquqlar', 'asoschi'], ['sozlama', 'Sozlamalar', 'asoschi']];
const secs = open => SEC.filter(x => x[0] === 'bugun' || open.includes(x[0]));
const has = k => (S.me.staff.secs || []).includes(k);
/* Huquq bo‘yicha o‘zi ochiq bo‘limlar; qolgani odamga alohida ochiladi */
const defs = (r, k) => { const x = SEC.find(q => q[0] === k); return r !== 'xodim' && (!x[2] || x[2].split(' ').includes(r)); };
const ACS = SEC.map(x => x[0]).filter(k => !['bugun', 'huquq', 'sozlama'].includes(k));
const RD = { xodim: 'Faqat o‘z sahifasi, darslar, videolar va imtihon.', bolim: 'O‘z bo‘limidagi hamma filial xodimlarini ko‘radi, baholaydi, e’lon yuboradi. Nomzodlarni ko‘rmaydi.', menejer: 'O‘z filialidagi xodimlar va nomzodlarni ko‘radi, yangi a’zoni tasdiqlaydi, vazifa beradi.', hr: 'Hamma filial: xodimlar, nomzodlar, tasdiqlash va o‘zgartirish. Ishga qabulning yakuniy qarori Sizda qoladi.' };
const QR = { ish: 'fe07fa3fc11be1106eab3e4bb75a73f5dbac520aec157f6507faaaaafe01364900be3f46be4c485edbe7944b12831053c1cefb0348d0635e572cd9015bf4b9bd3decefa457dcecef74bbe69c729ec29b2f0bf86c89fcde46f92916cd36b11559aa0f2f9bdd4efc805047457f93496ad05bf0f1dba8734fc5d5fc7076eaa1dcc904717a5cfede57d10', jamoa: 'fe97fe3fc16e54d06e98526bb75773b5dba364caec1112d507faaaaafe01109100b73af125a8085edbda82907f3c03e55aac6e8348d00f45269bd9af8298d9dd3cec1e9d3a6a4e7dafd66282729ec00882bd25f992916f09b929145e0b07cea93560989bb34efd804ff1c63fac24ea1058f0f1dba1059fadd721c6aeebe9dcc9046fa331fe95e16a0', yangi_1: 'fecffa3fc17e54d06e88526bb75773f5dba664eaec10d2d507faaaaafe01709100b72af025e6dc5cdbce9091ff2d2fe51aa6fb0308d329a53698ad8780997b193eec679b3a6a1028add641b1f31ecfbfc27d2627b2b16ce7b92b145e2b07ced9316099835f4efd8041f1c63fa5a4ea105230b1dba7059fadd511d6aeea59dcc904cba331feede10a0', yangi_2: 'fe8ffa3fc17e54d06e80526bb75273f5dba664eaec10d2d507faaaaafe01409100b72af025e6fc5cdbfc9091ff34a3e51aaef78308d128a536986be7809958193eec668b3a6a1028add662a8f21ed733c23d2a6532b16f66e92b145c6b07ce9b216099825f4efd8041f1c63fbda4ea105a70b1dba5859fadd551d6aeea79dcc904cba331fefde10a0', yangi_3: 'fecffa3fc17e54d06e80526bb75e73f5dba4e4eaec1092d507faaaaafe01509100b73af025e2dc5cdbdf9091ff24a3e51aaf7b0308d20465369869c7809979293eec468b3a6a1028add660b8f21ede3b027d2f29d2b16d6f792b14da0b07cefb016099a35f4efd8043f1c63fac24ea105ab0b1dba7459fadd5c1d6aeea59dcc904fba331fefde10a0', ish_1: 'fe97fe3fc16e54d06e80526bb75b73a5dba364c2ec1192d507faaaaafe01109100b73af125e8285edbea8a907f3d0be55aace08340d183452e9b5b8f8098b8dd3dec1f8d3a6a0a7fafd66092f29ed00042bd247132916ca42929141a2b07ceea356298bab34efd804ff1c63fad24ea105c30f1dba1859fadd721c6aeebe9dcc9045fa131fe85e10a0', ish_2: 'fe74703fc12f91d06e9f4e8bb741fd95dba323daec164ea507faaaaafe00c78d0096b680d00a8666385bcd8c0efb97949db366bba3584d995f5cc9de478513f5de62da814bad162e68ca2caa9110e714337a3ca6958d198c5aa72f0c5ac0d298c27ee98250c0fd007c36c67f8338abd05f3ed13ba2a28fddd4bdb76ae847e42b0488bd40fe8990cd0' }, BOT = 'https://t.me/XMATH_Onboarding_bot?start=';
const qr = k => { let d = ''; const n = 33, x = QR[k]; for (let i = 0; i < n * n; i++) if (parseInt(x[i >> 2], 16) >> (3 - i % 4) & 1) d += `M${i % n} ${Math.floor(i / n)}h1v1h-1z`; return `<svg class="qr" viewBox="-3 -3 39 39" role="img" aria-label="QR kod"><path d="M-3-3h39v39h-39z" fill="#fff"/><path d="${d}" fill="#023270" shape-rendering="crispEdges"/></svg>`; };
const bars = (a, max) => a.map(([t, n, k]) => `<${k ? `button data-a="pf" data-k="${h(k)}"` : 'div'} class="br"><span>${h(t)}</span><b>${n}</b><i style="width:${max ? Math.max(n * 100 / max, n ? 2 : 0) : 0}%"></i></${k ? 'button' : 'div'}>`).join('');
const none = v => v === null || v === undefined ? '—' : v;
const panel = async () => {
  if (!S.panel) { show(`<div class="hero">${brand}<h1>Boshqaruv</h1></div><div class="wrap"><p class="mut">Yuklanmoqda…</p></div>`); try { S.panel = await api('panel'); } catch (e) { return toast(e.message); } if (S.tab !== 'panel') return; }
  if (S.who) return pcard();
  if (S.br && (S.sec === 'jamoa' || S.sec === 'bolim')) return branch();
  back();
  const p = S.panel, need = p.cands.filter(c => c.next).length + p.wait.filter(w => w.can).length, risk = p.people.filter(x => x.risk.length).length, list = secs(p.secs), cur = S.sec === 'xodimlar' ? 'jamoa' : S.sec;
  if (S.sec !== 'xodimlar' && !list.some(x => x[0] === S.sec)) S.sec = 'bugun';
  show(`<div class="hero">${brand}<h1>Boshqaruv</h1><p class="mut">${{ menejer: h(S.me.staff.branch), bolim: h(p.dept) + ' bo‘limi' }[p.right] || 'Hamma filial'}</p><div class="kpi"><div><b>${p.stats.on}</b><small>xodim</small></div><div><b>${need + p.leave.filter(x => x.can).length}</b><small>qaror kutyapti</small></div><div><b>${risk}</b><small>e’tibor kerak</small></div></div></div>
<div class="wrap" style="padding-top:18px"><div class="scroll secs">${list.map(([k, t]) => `<button class="${cur === k ? '' : 'ghost'}" data-a="sec" data-k="${k}">${t}${k === 'zona' && (p.zones || []).some(x => x.z === 'q') ? ' · ' + p.zones.filter(x => x.z === 'q').length : k === 'nomzod' && need ? ' · ' + need : k === 'tatil' && p.leave.some(x => x.can) ? ' · ' + p.leave.filter(x => x.can).length : k === 'yangi' && p.inn && p.inn.ask + p.inn.res ? ' · ' + (p.inn.ask + p.inn.res) : ''}</button>`).join('')}</div>${({ bugun: today0, umumiy: stats, jamoa: branches, xodimlar: people, bolim: depts, oqish: learn, nomzod: queue, taklif: invite, jurnal: journal, elon: news, huquq: rights, sozlama: config, dars: lessons, tatil: leaves, kayfiyat: moodres, orin: heirs, zona: zones, yangi: ideas }[S.sec] || today0)()}</div>`);
  const on = document.querySelector('.secs button:not(.ghost)'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 90;
  const pq0 = $('hq'); if (pq0) pq0.addEventListener('input', () => { S.hq = pq0.value; $('hres').innerHTML = pick(S.hq); faces(); });
};
const waits = (W = S.panel.wait, me = S.panel && S.panel.right) => W.length ? `<h2>Ro‘yxatdan o‘tganlar tasdiq kutyapti</h2>${W.map(w => `<div class="li"><div><h3>${h(w.name)}</h3><small class="mut">${h(w.role)} · ${h(w.branch)}<br>${h(w.phone)} · ishga kirgan: ${dmy(w.start)}</small></div></div>${!w.can ? '' : `${me === 'asoschi' ? `<label>Ilovadagi huquqi<select id="mr-${h(w.tg)}">${RK.filter(k => w.branch !== ALL || k !== 'menejer').map(k => `<option value="${k}">${RT[k]}${k === 'menejer' ? ': ' + h(w.branch) : k === 'bolim' ? ': ' + h(w.dept) : ''}</option>`).join('')}</select></label>` : ''}<div class="row" style="padding:10px 0"><button class="ghost" data-a="member" data-k="${h(w.tg)}" data-no="1">Rad etish</button><button data-a="member" data-k="${h(w.tg)}">Tasdiqlash</button></div>`}`).join('')}` : '';
const queue = () => waits() + '<h2>Nomzodlar</h2>' + cands();
const stats = () => {
  const p = S.panel, s = p.stats, risk = p.people.filter(x => x.risk.length), ord = ['pre', 'onb', 'adapt', 'team', 're', 'off'].filter(k => s.stage[k]), list = o => Object.entries(o).sort((a, b) => b[1] - a[1]);
  if (!s.on && !p.total && !p.wait.length) return `<h2>Hali ma’lumot yo‘q</h2><p>Xodimlar va nomzodlar ro‘yxatdan o‘tgach, bu yerda jamoa, ishga qabul va o‘qish raqamlari o‘zi yig‘iladi.</p><button class="hot" data-a="sec" data-k="taklif">Birinchi odamni taklif qilish</button>`;
  return `${risk.length ? `<h2>E’tibor kerak</h2>${risk.slice(0, 5).map(pli).join('')}${risk.length > 5 ? `<p></p><button class="ghost" data-a="pf" data-k="risk">Hammasi · ${risk.length}</button>` : ''}` : ''}
<h2>Xodim qaysi bosqichda</h2>${bars(ord.map(k => [SG[k], s.stage[k], k]), s.on) || '<p class="mut">Hali tasdiqlangan xodim yo‘q.</p>'}
<h2>Ishga qabul yo‘li</h2>${bars(s.funnel, s.funnel[0][1])}<p class="mut">Oxirgi 30 kunda ${s.month} ta ariza.${s.hireDays === null ? '' : ` Arizadan qabulgacha o‘rtacha ${s.hireDays} kun.`}</p>
<h2>O‘qish va imtihon</h2><div class="grid"><div><b>${s.week}</b><small>kishi shu hafta o‘qidi</small></div><div><b>${none(s.pts)}</b><small>o‘rtacha ball</small></div><div><b>${s.exam.n ? s.exam.ok + ' / ' + s.exam.n : '—'}</b><small>imtihondan o‘tgan</small></div><div><b>${s.exam.avg === null ? '—' : s.exam.avg + '%'}</b><small>o‘rtacha natija</small></div></div>${s.exam.late ? `<p class="mut">${s.exam.late} kishining imtihon muddati o‘tgan.</p>` : ''}
<h2>Filiallar</h2>${bars(list(s.branch), s.on)}<h2>Bo‘limlar</h2>${bars(list(s.dept), s.on)}
<h2>Ketganlar</h2><p>Shu yil <b>${s.gone}</b> kishi ketdi, shundan <b>${s.gone90}</b> kishi birinchi 90 kunda.</p>`;
};
/* Bugun: rahbar birinchi ko‘radigan ekran */
const tile = (k, n, t, d, hot) => `<button class="tl${hot ? ' hot2' : ''}" data-a="${k[0]}" data-k="${k[1]}"><b>${n}</b><span>${t}</span><small>${d}</small></button>`;
const today0 = () => {
  const p = S.panel, on = p.people.filter(x => x.stage !== 'gone'), cand = p.cands.filter(c => c.next).length, risk = on.filter(x => x.risk.length), due = on.filter(x => x.due), pl = on.filter(x => x.pl && x.pl.left), fresh = on.filter(x => x.day !== null && x.day >= 1 && x.day <= 10), off = on.filter(x => x.stage === 'off'), mine = p.wait.some(w => w.can) && !has('nomzod');
  const todo = [!mine && p.wait.some(w => w.can) && [['sec', 'nomzod'], p.wait.filter(w => w.can).length, 'Ro‘yxatdan o‘tgan', 'Tasdiqlash kerak', 1], (p.zones || []).some(x => x.z === 'q') && [['sec', 'zona'], p.zones.filter(x => x.z === 'q').length, 'Qizil zona', 'Shu hafta gaplashib oling', 1], cand && [['sec', 'nomzod'], cand, 'Nomzod', 'Qaroringizni kutyapti', 1], p.leave.some(x => x.can) && [['sec', 'tatil'], p.leave.filter(x => x.can).length, 'Ta’til yoki javob', 'O‘rniga odam belgilash kerak', 1], risk.length && [['pf', 'risk'], risk.length, 'E’tibor kerak', 'Kechikkan yoki to‘xtab qolgan', 1], due.length && [['pf', 'due'], due.length, 'Baholash', '90 kundan beri baholanmagan'], on.some(x => x.od) && [['sec', 'dars'], on.filter(x => x.od).length, 'Dars kuzatuvi', '15 kundan beri kuzatilmagan'], p.inn && p.inn.res && [['sec', 'yangi'], p.inn.res, 'Sinov natijasi', 'Hammaga joriy qilamizmi?', 1], p.inn && p.inn.ask && [['sec', 'yangi'], p.inn.ask, 'Yangi g‘oya', '7 kun ichida javob bering'], p.inn && p.inn.no.length && [['sec', 'yangi'], p.inn.no.length, 'Sinovsiz bo‘lim', 'Bittadan yangilik boshlang'], pl.length && [['sec', 'oqish'], pl.length, 'O‘qishi tugamagan', 'Majburiy ro‘yxat bo‘yicha'], p.draft && [['goto', 'kitob'], p.draft, 'Ish kitobi', 'O‘qib, xodimlarga ochish kerak'], off.length && [['pf', 'off'], off.length, 'Ketyapti', 'Ish topshirish jarayonida']].filter(x => x && (x[0][0] !== 'sec' || has(x[0][1])));
  if (!on.length && !p.wait.length && !p.total && has('taklif')) return `<div class="card peach"><h3>Birinchi qadam: jamoani kiritish</h3><p>Havolani yuborasiz, xodim o‘zini o‘zi kiritadi, Siz tasdiqlaysiz va huquqini tanlaysiz. Shundan keyin bu yerda kundalik holat chiqadi.</p><button data-a="sec" data-k="taklif">Havolani olish</button></div>${p.draft ? `<h2>Sizni kutyapti</h2><div class="tls">${tile(['goto', 'kitob'], p.draft, 'Ish kitobi', 'O‘qib, xodimlarga ochish kerak')}</div>` : ''}<h2>Bu bo‘limda nimalar bor</h2>${secmap(p.secs)}`;
  return `${mine ? waits() : ''}${todo.length ? `<h2>Sizni kutyapti</h2><div class="tls">${todo.map(x => tile(...x)).join('')}</div>` : mine ? '' : '<div class="card mint"><h3>Hammasi joyida</h3><p>Bugun kutib turgan qaror yo‘q.</p></div>'}
${p.leave.some(x => x.st === 'ruxsat' && x.from <= now()) ? `<h2>Bugun ishda yo‘q</h2>${p.leave.filter(x => x.st === 'ruxsat' && x.from <= now()).map(x => `<div class="li">${ava(x.pid, x.name)}<div><h3>${h(x.name)}</h3><small class="mut">${span(x.from, x.to)}${x.sub && x.sub !== 'Kerak emas' ? ', o‘rniga ' + h(x.sub) : ''}</small></div></div>`).join('')}` : ''}${p.slots.length ? `<h2>Bugungi suhbatlar</h2>${p.slots.map(x => `<div class="li"><b class="n" style="width:56px">${h(x.at)}</b><div><h3>${h(x.name)}</h3><small class="mut">${h(x.role)}</small></div></div>`).join('')}` : ''}${fresh.length ? `<h2>Yangi kelganlar <span class="cnt">${fresh.length}</span></h2>${fresh.map(pli).join('')}` : ''}${dates(on)}
${Object.keys(p.empty).length ? `<h2>Odam kerak bo‘lgan o‘rinlar</h2><p class="mut">Vaqtincha yopilganlari ham shu yerda.</p>${Object.keys(p.empty).map(b => `<div class="card wh"><h3>${h(b)}</h3><p>${p.empty[b].map(h).join(', ')}</p></div>`).join('')}` : ''}<h2>Hamma bo‘limlar</h2>${secmap(p.secs)}`;
};
const SD = { zona: 'Kim bilan gaplashish kerak', jamoa: 'Har filial jamoasi, staji va kuchi', bolim: 'O‘quv, sotuv va boshqalar kesimida', oqish: 'Kim o‘qidi, kim orqada', nomzod: 'Arizalar va tasdiqlash', dars: 'Har ustozga oyda 2 ta', tatil: 'Ta’til, javob, kasallik', kayfiyat: 'Oylik so‘rov, ismsiz', orin: 'Kim ketsa, kim tayyor', yangi: 'G‘oya, sinov, natija', taklif: 'Havola va QR', umumiy: 'Raqamlar bir joyda', jurnal: 'Kim, qachon, nima qildi', elon: 'Jamoaga xabar yuborish', huquq: 'Kimga nima ochiq', sozlama: 'Filial, lavozim, imtihon' };
const secmap = r => `<div class="tls two2">${secs(r).filter(x => x[0] !== 'bugun').map(([k, t]) => `<button class="tl" data-a="sec" data-k="${k}"><span>${t}</span><small>${SD[k]}</small></button>`).join('')}</div>`;
/* Bo‘limlar kesimi */
const depts = () => {
  const all = S.panel.people.filter(x => x.stage !== 'gone'), d = byDept(all);
  return `<div class="stack" style="margin-top:16px">${d.map(([n, a], i) => { const l = a.filter(x => x.right === 'bolim'), rt = a.filter(x => x.sk), ex = a.filter(x => x.res), r = a.filter(x => x.risk.length).length; return `<button class="brc c${i % 6}" data-a="br" data-k="d:${h(n)}"><span class="t"><b>${h(n)}</b><strong>${a.length}</strong></span><span class="stk">${a.slice(0, 6).map(x => ava(x.id, x.name)).join('')}${a.length > 6 ? `<span class="ava more">+${a.length - 6}</span>` : ''}</span><small>${l.length ? 'Rahbari: ' + l.map(x => h(x.name)).join(', ') : 'Bo‘lim rahbari belgilanmagan'}</small><small>O‘rtacha baho ${one(mean(rt.map(x => mean(x.sk))))} · imtihon ${ex.length ? Math.round(mean(ex.map(x => x.res.pct))) + '%' : '—'}${r ? ` · ${r} kishiga e’tibor kerak` : ''}</small></button>`; }).join('') || '<p class="mut">Hali tasdiqlangan xodim yo‘q.</p>'}</div>`;
};
/* O‘qish holati */
const learn = () => {
  const all = S.panel.people.filter(x => x.stage !== 'gone'); if (!all.length) return '<p></p><p class="mut">Hali tasdiqlangan xodim yo‘q.</p>';
  const F = { '': ['Hammasi', () => true], kech: ['Orqada', x => x.risk.some(t => /o‘qish|imtihon|reja|vazifa/.test(t))], tugat: ['Tugatgan', x => x.pl && !x.pl.left], hech: ['Boshlamagan', x => !x.mk && !x.sk1 && !x.pd && !x.res && !x.pts] }, f = F[S.oq] ? S.oq : '', pct = g => Math.round(all.filter(g).length * 100 / all.length), row = (t, g) => `<div class="br"><span>${t}</span><b>${all.filter(g).length} / ${all.length}</b><i style="width:${pct(g)}%"></i></div>`, l = all.filter(F[f][1]);
  return `<h2>Umumiy holat</h2>${row('Markaz bilan tanishgan', x => x.mk)}${row('Ish kitobini o‘qigan', x => x.sk1)}${row('Kamida bitta podkast fikri yozgan', x => x.pd)}${row('Imtihondan o‘tgan', x => x.res && x.res.ok)}
<h2>Kim qayerda</h2><div class="scroll">${Object.keys(F).map(k => `<button class="${k === f ? '' : 'ghost'}" data-a="oq" data-k="${k}">${F[k][0]} · ${all.filter(F[k][1]).length}</button>`).join('')}</div>${l.map(x => `<button class="les lr" data-a="who" data-k="${h(x.tg)}" data-p0="oqish">${ava(x.id, x.name)}<span>${h(x.name)}<small class="mut">${h(x.role)}</small><small class="dots"><u class="${x.mk ? 'y' : ''}">Markaz</u><u class="${x.sk1 ? 'y' : ''}">Ish kitobi</u><u class="${x.pd ? 'y' : ''}">Podkast${x.pd > 1 ? ' ' + x.pd : ''}</u><u class="${x.res ? x.res.ok ? 'y' : 'no' : ''}">Imtihon${x.res ? ' ' + x.res.pct + '%' : ''}</u></small></span></button>`).join('') || '<p class="mut">Bu ro‘yxatda hech kim yo‘q.</p>'}`;
};
/* Jurnal va e’lon bitta so‘rov bilan keladi */
const feed = f => { if (S.feed) return f(S.feed); run(null, async () => { S.feed = await api('feed'); if (S.tab === 'panel' && ['jurnal', 'elon'].includes(S.sec)) panel(); }); return '<p></p><p class="mut">Yuklanmoqda…</p>'; };
const LT = t => t.replace('nomzod: qabul', 'ishga qabul qilindi').replace('nomzod: rad', 'nomzod rad etildi').replace('nomzod: suhbat', 'suhbatga chaqirildi').replace('nomzod: menejer', 'menejer suhbatiga o‘tdi').replace('nomzod: asoschi', 'yakuniy qarorga o‘tdi').replace('sozlama', 'sozlama o‘zgardi');
const journal = () => feed(f => `${f.notes.length ? `<h2>Podkastdan olganlari</h2><div class="shelf">${f.notes.map(n => `<div class="card wh nt"><small class="mut">${h(n.name)}, ${dmy(n.day).slice(0, 5)}</small><h3>${h(n.t)}</h3><p><b>O‘rgandi:</b> ${h(n.a)}</p><p><b>Qiladi:</b> ${h(n.b)}</p></div>`).join('')}</div>` : ''}<h2>Nima bo‘ldi</h2>${[...new Set(f.log.map(x => x.day))].map(d => `<h3 class="mh">${d === now() ? 'Bugun' : dmy(d)}</h3>${f.log.filter(x => x.day === d).map(x => `<div class="lg"><time>${h(x.at)}</time><div><b>${h(x.name)}</b> ${h(LT(x.t))}${x.note ? `<small class="mut">${h(x.note)}</small>` : ''}${x.by && x.by !== x.name ? `<small class="mut">Kim: ${h(x.by)}</small>` : ''}</div></div>`).join('')}`).join('') || '<p class="mut">Hali yozuv yo‘q. Tasdiqlash, huquq berish, lavozim o‘zgarishi shu yerda ko‘rinadi.</p>'}`);
const news = () => feed(f => {
  const p = S.panel, o = S.me.opt, to = p.right === 'menejer' ? [S.me.staff.branch] : p.right === 'bolim' ? [p.dept] : ['Hamma', ...o.branches, ALL, ...o.depts], cur = S.an.to || to[0], n = p.people.filter(x => x.stage !== 'gone' && (cur === 'Hamma' || inB(x, cur) || x.dept === cur || (x.more || []).some(m => m.dept === cur))).length;
  return `<h2>Yangi e’lon</h2><p class="mut">Har xodimga bot orqali shaxsiy xabar boradi va bosh sahifasida 7 kun turadi.</p><label>Kimga<select id="an-to" data-c="anto">${to.map(x => `<option value="${h(x)}"${x === cur ? ' selected' : ''}>${h(x === ALL ? 'Umumiy lavozimdagilar' : x)}</option>`).join('')}</select></label><label>Matn<textarea id="an-t" rows="4" maxlength="1000" placeholder="Masalan: Ertaga soat 10:00 da 1-filialda yig‘ilish">${h(S.an.text)}</textarea></label><p></p><button class="hot" data-a="ansend"${n ? '' : ' disabled'}>${S.an.sure ? 'Aniq yuborilsinmi? Yana bosing' : n ? n + ' kishiga yuborish' : 'Bu ro‘yxatda xodim yo‘q'}</button>${f.news.length ? `<h2>Yuborilganlar</h2>${f.news.map(x => `<div class="card wh"><small class="mut">${dmy(x.day)}, ${h(x.to)}, ${h(x.by)}</small><p>${h(x.text)}</p><small class="mut">Yetib bordi: ${h(x.n || '—')}</small></div>`).join('')}` : ''}`;
});
/* Kim yo‘q: so‘rovlar va ishda bo‘lmaydiganlar */
const leaves = () => {
  const p = S.panel, t = now(), ask = p.leave.filter(x => x.can), wait = p.leave.filter(x => x.st === 'kutilmoqda' && !x.can), off = p.leave.filter(x => x.st === 'ruxsat' && x.from <= t), next = p.leave.filter(x => x.st === 'ruxsat' && x.from > t);
  const row = x => `<div class="li">${ava(x.pid, x.name)}<div><h3>${h(x.name)}</h3><small class="mut">${h(x.role)}${x.branch ? ' · ' + h(x.branch) : ''}<br>${h(x.type)}: ${span(x.from, x.to)}${x.sub && x.sub !== 'Kerak emas' ? `<br>O‘rniga: ${h(x.sub)}` : ''}</small></div></div>`;
  return `${ask.length ? `<h2>Javobingizni kutyapti</h2>${ask.map(x => { const same = p.people.filter(y => y.stage !== 'gone' && y.tg !== x.tg && y.right !== 'asoschi'), a = same.filter(y => y.role === x.role).concat(same.filter(y => y.role !== x.role)); return `<div class="card wh"><div class="hd2"><h3>${h(x.name)}</h3><span class="tag">${h(x.type)}</span></div><p>${h(x.role)}${x.branch ? ', ' + h(x.branch) : ''}<br><b>${span(x.from, x.to)}</b>, ${days(x.from, x.to)} kun</p>${x.note ? `<p>${h(x.note)}</p>` : ''}${x.clash.length ? `<p class="warn">Shu kunlarda ${x.clash.map(h).join(', ')} ham so‘ragan. Bir lavozimdan ikki kishi birga ketmasin.</p>` : ''}<label>O‘rniga kim qoladi<select id="ls-${h(x.id)}"><option value="">Tanlang</option>${a.map(y => `<option value="${h(y.tg)}">${h(y.name)}, ${h(y.role)}</option>`).join('')}<option value="-">Hech kim kerak emas</option></select></label><label>Xodimga izoh<input id="la-${h(x.id)}" maxlength="300" placeholder="${x.type === LV[2] ? 'Majburiy emas' : 'Rad etsangiz, sababi shart'}"></label><div class="row" style="padding-top:12px">${x.type === LV[2] ? '' : `<button class="ghost" data-a="lvno" data-k="${h(x.id)}">Rad etish</button>`}<button data-a="lvok" data-k="${h(x.id)}">${x.type === LV[2] ? 'Qabul qildim' : 'Ruxsat berish'}</button></div></div>`; }).join('')}` : ''}
<h2>Bugun ishda yo‘q <span class="cnt">${off.length}</span></h2>${off.map(row).join('') || '<p class="mut">Hamma ishda.</p>'}${next.length ? `<h2>Yaqinda bo‘lmaydi</h2>${next.map(row).join('')}` : ''}${wait.length ? `<h2>Yuqoriroq rahbar javobini kutyapti</h2>${wait.map(row).join('')}` : ''}`;
};
/* Dars kuzatuvi: har ustozga oyda 2 ta */
const lessons = () => {
  const p = S.panel, t = p.people.filter(x => x.stage !== 'gone' && x.tch), o = p.stats.obs, od = t.filter(x => x.od), ok = t.filter(x => !x.od).sort((a, b) => (a.ob ? a.ob.n : 11) - (b.ob ? b.ob.n : 11)), row = x => `<button class="les" data-a="who" data-k="${h(x.tg)}" data-p0="baho">${ava(x.id, x.name)}<span>${h(x.name)}<small class="mut">${h(x.role)} · ${x.ob ? 'oxirgisi ' + dmy(x.ob.day).slice(0, 5) : 'hali kuzatilmagan'}</small></span>${x.ob ? `<b class="ob${x.ob.n >= 8 ? ' y' : ''}">${typeof x.ob.tot === 'number' ? x.ob.tot : x.ob.n * 10}</b>` : ''}</button>`;
  if (!t.length) return '<div class="card sky"><h3>Hali ustoz yo‘q</h3><p>Ustozlar ro‘yxatdan o‘tgach, kimning darsini kuzatish kerakligi shu yerda chiqadi.</p></div>';
  return `<div class="grid" style="margin-top:16px"><div><b>${o.avg === null ? '—' : Math.round(o.avg * 10)}</b><small>o‘rtacha, 100 dan</small></div><div><b>${o.low}</b><small>kishi 80 dan past</small></div></div><p class="mut">Har ustozga oyda 2 ta kuzatuv. Yaxshi natija: 80 va undan yuqori.</p>${od.length ? `<h2>Kuzatish vaqti keldi <span class="cnt">${od.length}</span></h2>${od.map(row).join('')}` : ''}${ok.length ? `<h2>Yaqinda kuzatilgan</h2>${ok.map(row).join('')}` : ''}`;
};
const ptb = (i, m, v) => { const q = v > 0 && v < m ? v : Math.round(m / 2); return (m > 1 ? [[0, 'Yo‘q'], [q, 'Qisman ' + q], [m, 'To‘liq ' + m]] : [[0, 'Yo‘q'], [1, 'Ha 1']]).map(([k, t], j) => `<button data-a="opt" data-k="${i}-${m}-${j === 1 && m > 1 ? 'q' : k}" aria-pressed="${v === k}">${t}</button>`).join(''); };
const osum = f => f.y.reduce((a, b) => a + (b || 0), 0);
const mezon = (b, f) => { let i = -1; return `<p class="mut">30 mezon. «Qisman»ni qayta bossangiz, ball o‘zgaradi.</p>${b.map(([t, a]) => `<h3 class="sub">${h(t)} <span class="cnt">${a.reduce((s, x) => s + x[1], 0)}</span></h3>${a.map(([x, m]) => (i++, `<div class="pt"><span id="ob${i}">${i + 1}. ${h(x)}</span><div role="group" aria-labelledby="ob${i}">${ptb(i, m, f.y[i])}</div></div>`)).join('')}`).join('')}<div class="ptot" aria-live="polite"><span>Jami</span><b id="o-sum">${osum(f)} / 100</b></div>`; };
const obsform = (x, c) => {
  const last = x.obs[0], f = S.of || (S.of = { y: [], day: now(), grp: '', good: '', task: '' });
  return `${x.bands ? `<h2>Dars kuzatuvi</h2>${last ? '' : '<p class="mut">Hali kuzatilmagan.</p>'}` : x.obs.length ? '<h2>Dars kuzatuvi</h2>' : ''}${last && last.n < 8 ? `<p class="warn">${last.n < 6 ? '60 dan past: hududiy o‘quv rahbari bilan reja tuzing.' : '80 dan past: 15 daqiqalik suhbat, bitta vazifa va 2 haftada qayta kuzatuv.'}</p>` : ''}${x.obs.slice(0, 1).map(o => obsv(o, x.bands)).join('')}${x.obs.length > 1 ? `<details><summary><div><h3>Oldingi kuzatuvlar</h3></div></summary><div>${x.obs.slice(1).map(o => obsv(o, x.bands)).join('')}</div></details>` : ''}
${c.obs && x.bands ? `<details${S.oo ? ' open' : ''}><summary><div><h3>Yangi kuzatuv yozish</h3></div></summary><div>${last ? `<div class="card peach"><h3>Avval shuni tekshiring</h3><p>${h(last.task)}</p></div>` : ''}<div class="row"><label>Dars kuni<input type="date" id="o-day" max="${now()}" value="${f.day}"></label><label>Guruh, mavzu<input id="o-grp" maxlength="80" placeholder="7-sinf, kasrlar" value="${h(f.grp)}"></label></div>${Array.isArray(x.bands[0]) ? mezon(x.bands, f) : x.bands.map((b, i) => `<div class="yn"><span id="ob${i}">${i + 1}. ${h(b)}</span><div role="group" aria-labelledby="ob${i}">${[['1', 'Ha'], ['0', 'Yo‘q']].map(([v, t]) => `<button data-a="oset" data-k="${i}-${v}" aria-pressed="${f.y[i] === (v === '1')}">${t}</button>`).join('')}</div></div>`).join('')}<label>Bitta yaxshi joyi<input id="o-good" maxlength="300" placeholder="Misol bilan" value="${h(f.good)}"></label><label>Bitta aniq vazifa<input id="o-task" maxlength="300" placeholder="Keyingi darsda nimani qiladi" value="${h(f.task)}"></label><p class="mut">Ustoz natijani, yaxshi joyini va vazifani ko‘radi.</p><button class="hot" data-a="osave">Kuzatuvni saqlash</button></div></details>` : ''}`;
};
/* Kayfiyat natijasi: ismsiz */
const lazy = (key, call, sec, f) => { if (S[key]) return f(S[key]); run(null, async () => { S[key] = await api(call); if (S.tab === 'panel' && S.sec === sec) panel(); }); return '<p></p><p class="mut">Yuklanmoqda…</p>'; };
const moodres = () => lazy('mv', 'moodView', 'kayfiyat', d => {
  const c = d.list[0], cur = d.list.find(x => x.m === d.now), nm = m => MN[+m.slice(5) - 1] + ' ' + m.slice(0, 4), bar = (t, v, o) => `<div class="br"><span>${h(t)}</span><b>${one(v)}${o === undefined || o === null ? '' : `<small class="mut"> ${v - o >= .05 ? '▲' : v - o <= -.05 ? '▼' : '='} ${one(Math.abs(v - o))}</small>`}</b><i style="width:${v * 20}%"></i></div>`, prev = d.list.slice(1).find(x => x.avg);
  return `<h2>${d.open ? 'So‘rov ochiq' : 'Keyingi so‘rov'}</h2><p>${d.open ? `<b>${cur ? cur.n : 0}</b> kishi javob berdi, ${d.of} kishidan. Oy oxirigacha ochiq.` : 'Har oyning 25-kunida o‘zi ochiladi, xodimga bot xabar beradi.'}</p>${!c ? '<div class="card sky"><h3>Hali javob yo‘q</h3><p>3 savol: ishdan mamnunlik, ish hajmi va jamoada qolish istagi. Ism yozilmaydi.</p></div>' : `<h2>${nm(c.m)}</h2>${c.avg ? `${d.q.map((q, i) => bar(q, c.avg[i], prev && prev.avg[i])).join('')}<p class="mut">${c.n} kishining javobi, 5 balldan.${prev ? ` Belgi ${nm(prev.m)} bilan farqi.` : ''}</p>${c.low ? `<div class="card peach"><h3>${c.low} kishi qolishga ishonchi komil emas</h3><p>Uchinchi savolga 1 yoki 2 qo‘yishgan. Kimligi ko‘rinmaydi: jamoa bilan umumiy suhbat qiling.</p></div>` : ''}${c.br.map(b => `<h3 class="mh">${h(b.b)}, ${b.n} kishi</h3>${d.q.map((q, i) => bar(q, b.avg[i])).join('')}`).join('')}${c.t.length ? `<h2>Takliflar</h2>${c.t.map(t => `<div class="card wh"><p>${h(t)}</p></div>`).join('')}` : ''}` : `<div class="card sky"><h3>${c.n} kishi javob berdi</h3><p>Kamida ${d.min} kishi javob bergach, natija ochiladi. Aks holda kim nima deganini topish mumkin bo‘lib qoladi.</p></div>`}`}${d.list.length > 1 ? `<h2>Oldingi oylar</h2>${d.list.slice(1).map(x => `<div class="li"><div><h3>${nm(x.m)}</h3><small class="mut">${x.n} kishi</small></div><b>${x.avg ? one(mean(x.avg)) : '—'}</b></div>`).join('')}` : ''}`;
});
/* Zonalar: kim bilan shu hafta gaplashish kerak */
const ZN = { q: ['Qizil', 'Shu hafta gaplashing'], s: ['Sariq', 'E’tiborda tuting'], y: ['Yashil', 'Yaxshi'], n: ['Javob kam', 'Hali javobi kam'] };
const zones = () => {
  const L = S.panel.zones || [], f = S.zf || '', cnt = k => L.filter(x => x.z === k).length, list = L.filter(x => f ? x.z === f : x.z === 'q' || x.z === 's');
  return `<h2>Jamoa zonalari</h2><div class="zs">${['q', 's', 'y', 'n'].map(k => `<button class="z-${k}" data-a="zf" data-k="${k}" aria-pressed="${f === k}"><b>${cnt(k)}</b><small>${ZN[k][0]}</small></button>`).join('')}</div>
${list.map(x => `<div class="card wh zc z-${x.z}"><button class="zh" data-a="who" data-k="${h(x.tg)}">${ava(x.id, x.name)}<span><b>${h(x.name)}</b><small class="mut">${h(x.role)}${x.branch ? ' · ' + h(x.branch) : ''}</small></span><em class="tag">${ZN[x.z][0]}</em></button>${x.why.length ? `<p>${h(x.why.join(', ')).replace(/^./, c => c.toUpperCase())}.</p>` : `<p class="mut">${x.z === 'n' ? `Oxirgi 14 kunda ${x.n} ta javob. Kamida 3 tasi kerak.` : 'Javoblari va ishi joyida.'}</p>`}${x.low.length ? `<div class="chips zl">${x.low.map(t => `<span>${h(t)}</span>`).join('')}</div>` : ''}${x.tip ? `<p><b>Nimadan boshlash:</b> ${h(x.tip)}</p>` : ''}${x.talk ? `<p class="mut">Oxirgi suhbat ${dmy(x.talk.d)}, ${h(x.talk.by)}: ${h(x.talk.t)}</p>` : ''}${x.z === 'q' || x.z === 's' ? S.zt === x.tg ? `<label>Nimaga kelishdingiz<input id="z-t" maxlength="300" placeholder="Masalan: 2 ta guruhini Diyorga o‘tkazamiz"></label><p></p><div class="row"><button class="ghost" data-a="zt" data-k="">Yopish</button><button data-a="ztsave" data-k="${h(x.tg)}">Saqlash</button></div>` : `<button class="sm" data-a="zt" data-k="${h(x.tg)}">Gaplashdim</button>` : ''}</div>`).join('') || `<div class="card mint"><h3>${f ? 'Bu zonada hech kim yo‘q' : 'Qizil va sariq zonada hech kim yo‘q'}</h3><p>Yangi belgi paydo bo‘lsa, shu yerda chiqadi, qizilga o‘tsa bot yozadi.</p></div>`}
<details><summary><div><h3>Zona qanday chiqadi</h3></div></summary><div><p>Xodim har kuni bitta qisqa savolga javob beradi. Oxirgi 14 kunlik javoblari, ularning oldingi haftalarga nisbatan o‘zgarishi va ishidagi kechikishlar qo‘shiladi.</p><p>Faqat kechikish bilan hech kim qizilga tushmaydi. Xodim javobini kim ko‘rishini biladi. Oylik ismsiz so‘rov bu yerga qo‘shilmaydi.</p><p><b>Zona jazo uchun emas:</b> bu «shu odam bilan gaplashing» degan belgi.</p></div></details>`;
};
/* Yangiliklar: g‘oya → sinov → raqam → qaror. Xodimga ham, rahbarga ham bitta ko‘rinish, tugmalari huquqqa qarab */
const YS = { goya: 'Javob kutyapti', sinov: 'Sinovda', natija: 'Qaror kutyapti', joriy: 'Joriy bo‘ldi', toxtadi: 'To‘xtatildi', rad: 'Hozircha emas' };
const ycard = x => {
  const f = S.yn || {}, open = f.id === x.id ? f.act : '', L = S.inn, late = x.st === 'sinov' && x.end < now(), btn = (a, t, c) => `<button class="${c || ''}" data-a="yopen" data-k="${a}|${h(x.id)}">${t}</button>`, two = (a, t) => `<div class="row"><button class="ghost" data-a="yopen" data-k="">Yopish</button><button data-a="ydo" data-k="${a}|${h(x.id)}">${t}</button></div>`;
  return `<div class="card wh yc"><div class="hd2"><small class="mut">${h(x.dept)}</small><span class="tag${late || x.st === 'natija' ? ' hot' : ''}">${late ? 'Muddati o‘tdi' : YS[x.st]}</span></div><h3>${h(x.t)}</h3><p class="mut">${h(x.why)}</p>
${x.was ? `<div class="yr"><small class="mut">${h(x.met)}</small><div><b>${h(x.was)}</b><i>→</i><b>${h(x.res || x.goal)}</b></div><small class="mut">${x.res ? `Kutilgan: ${h(x.goal)}` : 'hozir va kutilgan'}</small></div>` : ''}${x.st !== 'goya' && x.st !== 'rad' && x.own ? `<p>${h(x.own)}${x.at ? ', ' + h(x.at) : ''}${x.end && x.st === 'sinov' ? `, ${dmy(x.end)} gacha` : ''}</p>` : ''}${x.sum ? `<p><small class="mut">${x.st === 'rad' ? 'Sababi' : 'Nimani o‘rgandik'}</small><br>${h(x.sum)}</p>` : ''}<small class="mut">${x.name === 'Tayyor g‘oya' ? 'Tayyor g‘oya' : `G‘oya: ${h(x.name)}, ${dmy(x.day)}`}</small>
${open === 'sinov' ? `<label>Kim yuritadi<select id="y-own"><option value="">Tanlang</option>${L.who.map(w => `<option value="${h(w.tg)}">${h(w.name)}, ${h(w.role)}</option>`).join('')}</select></label><label>Qayerda sinaladi<input id="y-at" maxlength="80" placeholder="Bitta guruh yoki bitta filial"></label><label>Qachon tugaydi<input id="y-end" type="date" value="${new Date(Date.parse(now()) + 14 * 864e5).toISOString().slice(0, 10)}"></label><label>Qaysi raqam o‘zgarishi kerak<input id="y-met" maxlength="80" placeholder="Masalan: haftalik test o‘rtachasi, %"></label><div class="row"><label>Hozir<input id="y-was" maxlength="40" placeholder="62%"></label><label>Kutilgan<input id="y-goal" maxlength="40" placeholder="70%"></label></div><p></p>${two('sinov', 'Boshlash')}` : open === 'rad' ? `<label>Sababi<textarea id="y-sum" rows="2" maxlength="300" placeholder="G‘oya bergan odam o‘qiydi"></textarea></label><p></p>${two('rad', 'Yuborish')}` : open === 'natija' ? `<label>${h(x.met)}, chiqqan raqam<input id="y-res" maxlength="40" placeholder="Kutilgan: ${h(x.goal)}"></label><label>Nimani o‘rgandik<textarea id="y-sum" rows="3" maxlength="300" placeholder="Nima ishladi, nima ishlamadi"></textarea></label><p></p>${two('natija', 'Saqlash')}` : x.st === 'goya' && x.can ? `<div class="row">${btn('rad', 'Keyinroq', 'ghost')}${btn('sinov', 'Sinaymiz')}</div>` : x.st === 'sinov' && (x.can || x.me) ? btn('natija', 'Natijani yozish') : x.top ? `<div class="row"><button class="ghost" data-a="ydo" data-k="toxtadi|${h(x.id)}">${S.sure === 'toxtadi|' + x.id ? 'Aniqmi? Yana bosing' : 'To‘xtatamiz'}</button><button data-a="ydo" data-k="joriy|${h(x.id)}">${S.sure === 'joriy|' + x.id ? 'Aniqmi? Yana bosing' : 'Joriy qilamiz'}</button></div>` : ''}</div>`;
};
const ideas = () => {
  const d = S.inn; if (!d) { run(null, async () => { S.inn = await api('inn'); if (S.pg === 'yangi' || S.sec === 'yangi') yredraw(); }); return '<p></p><p class="mut">Yuklanmoqda…</p>'; }
  const L = d.list, by = (...s) => L.filter(x => s.includes(x.st)), sec = (t, a, n) => a.length ? `<h2>${t} <span class="cnt">${a.length}</span></h2>${n ? `<p class="mut">${n}</p>` : ''}${a.map(ycard).join('')}` : '', boss = d.who.length > 0, off = d.need.filter(x => !x.on), ask = by('goya').filter(x => x.can && x.name !== 'Tayyor g‘oya'), seed = by('goya').filter(x => x.can && x.name === 'Tayyor g‘oya' && (!S.yf || x.dept === S.yf)), mine = L.filter(x => x.mine && !x.can && x.st !== 'sinov' && x.st !== 'joriy' && x.st !== 'natija'), old = by('rad', 'toxtadi').filter(x => !mine.includes(x)), ds = [...new Set(by('goya').filter(x => x.can && x.name === 'Tayyor g‘oya').map(x => x.dept))];
  return `<h2>Har bo‘limda bitta sinov</h2><div class="yd">${d.need.map(x => `<span class="${x.on ? 'on' : ''}"><i>${x.on ? '✓' : ''}</i>${h(x.d)}</span>`).join('')}</div><p class="mut">${off.length ? `${off.map(x => h(x.d)).join(', ')}: hozir sinov yo‘q.` : 'Hamma bo‘limda sinov yuryapti.'}</p>
${S.yo ? `<div class="card wh"><h3>G‘oyangiz</h3><label>Bo‘lim<select id="y-dept">${opts(d.depts, d.dept)}</select></label><label>Nima qilamiz<textarea id="y-t" rows="3" maxlength="300" placeholder="Bitta aniq o‘zgarish. Kim, qayerda, nima qiladi"></textarea></label><label>Nimani yaxshilaydi<input id="y-why" maxlength="200" placeholder="Masalan: ota-ona tezroq javob oladi"></label><p></p><div class="row"><button class="ghost" data-a="yadd" data-k="">Yopish</button><button data-a="ysend">Yuborish</button></div></div>` : `<div class="card mint"><h3>G‘oyangiz bormi?</h3><p>Kichik bo‘lsa ham yozing. Rahbar 7 kun ichida javob beradi. Sinovga olinsa ${d.pts[0]} ball, hammaga joriy bo‘lsa yana ${d.pts[1]} ball.</p><button data-a="yadd" data-k="1">G‘oya yozish</button></div>`}
${sec('Qaror kutyapti', by('natija'))}${sec('Javob kutayotgan g‘oyalar', ask)}${sec('Hozir sinovda', by('sinov'))}${sec('Mening g‘oyalarim', mine)}${sec('Joriy bo‘ldi', by('joriy'))}
${ds.length ? `<h2>Tayyor g‘oyalar</h2><p class="mut">Boshlash uchun takliflar. Mosini tanlab, bitta guruhda sinab ko‘ring.</p>${ds.length > 1 ? `<div class="scroll">${[['', 'Hammasi']].concat(ds.map(x => [x, x])).map(([k, t]) => `<button class="${(S.yf || '') === k ? '' : 'ghost'}" data-a="yf" data-k="${h(k)}">${h(t)}</button>`).join('')}</div>` : ''}${seed.map(ycard).join('')}` : ''}
${old.length ? `<details><summary><div><h3>Boshlanmagan va to‘xtatilganlar</h3></div></summary><div>${old.map(ycard).join('')}</div></details>` : ''}
<details><summary><div><h3>Qanday ishlaydi</h3></div></summary><div><p>1. Istalgan xodim g‘oya yozadi, rahbar 7 kunda javob beradi.</p><p>2. G‘oya bitta guruh yoki filialda 1–6 hafta sinaladi. Oldindan bitta raqam tanlanadi: hozir qancha, qancha bo‘lishi kerak.</p><p>3. Muddat tugagach, chiqqan raqam yoziladi. Asoschi yoki bosh rahbar qaror qiladi: hammaga joriy qilamiz yoki to‘xtatamiz.</p><p>4. Bir bo‘limda va bir odamda ko‘pi bilan 2 ta sinov. Ishlamagan sinov xato emas: nimani o‘rganganimiz shu yerda qoladi.</p></div></details>`;
};
const ypage = () => { back(A.pgout); show(`<div class="hero"><button class="ghost up" data-a="pgout">Orqaga</button><h1>Yangiliklar</h1><p class="mut">Har bo‘lim doim bitta yangi narsani sinaydi.</p></div><div class="wrap">${ideas()}</div>`); };
const yredraw = () => { const y = scrollY; S.tab === 'panel' ? panel() : draw(); scrollTo(0, y); };
/* O‘rinbosarlar */
const heirs = () => lazy('hr', 'heirs', 'orin', d => {
  const b = [...new Set(d.list.map(x => x.b))], free = d.list.filter(x => !x.heirs.length).length, f = S.hf;
  return `<h2>Kim ketsa, kim tayyor?</h2><p class="mut">${d.list.length} ta muhim lavozimdan ${d.list.length - free} tasida o‘rinbosar bor. Buni faqat asoschi va bosh rahbar ko‘radi, xodimga xabar bormaydi.</p>${b.map(n => `<h3 class="mh">${h(n || 'Umumiy boshqaruv')}</h3>${d.list.filter(x => x.b === n).map(x => { const k = x.k + '|' + x.b, open = f && f.k === k; return `<div class="card wh"><h3>${h(x.t)}</h3><small class="mut">${x.who.length ? 'Hozir: ' + x.who.map(w => h(w.name)).join(', ') : 'Hozir bo‘sh'}</small>${x.heirs.map(y => `<div class="li">${ava(y.id, y.name)}<div><h3>${h(y.name)}</h3><small class="mut">O‘rganadi: ${h(y.gap)}</small></div><span class="tag">${h(y.ready.replace(' tayyor', ''))}</span></div><button class="sm" data-a="hrdel" data-k="${h(k + '|' + y.tg)}">${S.sure === k + '|' + y.tg ? 'Aniqmi? Yana bosing' : 'Olib tashlash'}</button>`).join('')}${open ? `<label>Kim<select id="h-tg">${'<option value="">Tanlang</option>' + S.panel.people.filter(y => y.stage !== 'gone' && y.stage !== 'off' && !x.who.some(w => w.id === y.id)).map(y => `<option value="${h(y.tg)}">${h(y.name)}, ${h(y.role)}</option>`).join('')}</select></label><label>Qachon tayyor<select id="h-ready">${opts(d.ready)}</select></label><label>Nimani o‘rganishi kerak<input id="h-gap" maxlength="200" placeholder="Masalan: oylik hisobot tuzish"></label><p></p><div class="row"><button class="ghost" data-a="hropen" data-k="">Yopish</button><button data-a="hrsave" data-k="${h(k)}">Saqlash</button></div>` : x.heirs.length < 2 ? `<button class="sm" data-a="hropen" data-k="${h(k)}">${x.heirs.length ? 'Yana bittasini qo‘shish' : 'O‘rinbosar belgilash'}</button>` : ''}</div>`; }).join('')}`).join('')}`;
});
/* Huquqlar */
const pick = q => { const f = t => t.toLowerCase().replace(/[‘’ʻʼ'`]/g, ''), k = f((q || '').trim()), a = S.panel.people.filter(x => x.stage !== 'gone' && x.right === 'xodim' && !x.xs && (!k || f(x.name + ' ' + x.role + ' ' + x.branch).includes(k))); return a.slice(0, 12).map(x => `<button class="les" data-a="hq" data-k="${h(x.tg)}">${ava(x.id, x.name)}<span>${h(x.name)}<small class="mut">${h(x.role)}${x.branch ? ' · ' + h(x.branch) : ''}</small></span><em class="tag">Huquq berish</em></button>`).join('') || '<p class="mut">Topilmadi.</p>'; };
const rights = () => {
  const p = S.panel, on = p.people.filter(x => x.stage !== 'gone'), L = on.filter(x => x.right !== 'xodim' || x.xs);
  return `<h2>Kimda rahbar huquqi bor <span class="cnt">${L.length + 1}</span></h2><div class="li"><b class="n">★</b><div><h3>${h(S.me.staff.name)}</h3><small class="mut">Asoschi: hammasi ochiq</small></div></div>${L.map(x => `<button class="les" data-a="hq" data-k="${h(x.tg)}">${ava(x.id, x.name)}<span>${h(x.name)}<small class="mut">${RT[x.right]}${x.right === 'menejer' ? ': ' + h(x.branch) : x.right === 'bolim' ? ': ' + h(x.dept) : ''}${x.xs ? ', ' + x.xs + ' ta istisno' : ''}</small></span><em class="tag">O‘zgartirish</em></button>`).join('')}
<h2>Yangi a’zoni kim tasdiqlaydi</h2><div class="card wh"><p>${[h(S.me.staff.name)].concat(on.filter(x => x.appr !== 'yoq').map(x => h(x.name) + (x.appr === 'filial' ? ' (' + h(x.branch) + ')' : ''))).join(', ')}</p><small class="mut">Yordamchingizga yoki boshqa odamga ham ochish uchun uni pastdan toping: «Yangi a’zoni tasdiqlash».</small></div>
<h2>Huquq berish</h2>${on.length > L.length ? `<label>Xodimni toping<input id="hq" type="search" placeholder="Ism, lavozim yoki filial" value="${h(S.hq)}"></label><div id="hres">${pick(S.hq)}</div>` : `<div class="card sky"><h3>Avval xodim ro‘yxatdan o‘tsin</h3><p>Havolani yuborasiz, u o‘zini kiritadi. Tasdiqlayotganda huquqini ham shu yerning o‘zida tanlaysiz.</p><button data-a="sec" data-k="taklif">Havolani olish</button></div>`}
<h2>Qaysi huquq nimani ochadi</h2><div class="rtb">${[['', 'Xodim', 'Bo‘lim', 'Filial', 'Bosh'], ['O‘z sahifasi, darslar, imtihon', 1, 1, 1, 1], ['O‘z bo‘limi xodimlari', 0, 1, 1, 1], ['O‘z filiali xodimlari', 0, 0, 1, 1], ['Hamma filial', 0, 0, 0, 1], ['Baholash va vazifalar', 0, 1, 1, 1], ['E’lon yuborish', 0, 1, 1, 1], ['Nomzodlar bilan suhbat', 0, 0, 1, 1], ['Xodim ta’tiliga javob', 0, 0, 1, 1], ['Yangi a’zoni tasdiqlash', 0, 0, 1, 1], ['Lavozimini o‘zgartirish', 0, 0, 0, 1], ['Ishga qabul, huquq, sozlama', 0, 0, 0, 0]].map((r, i) => `<div${i ? '' : ' class="hd"'}>${r.map((c, j) => j && i ? `<i class="${c ? 'y' : ''}" aria-label="${c ? 'ochiq' : 'yopiq'}">${c ? '✓' : '–'}</i>` : `<span>${c}</span>`).join('')}</div>`).join('')}</div><p class="mut">Bu standart holat. Istalgan odamga bo‘limni alohida ochish yoki yopish mumkin: ismini bosing, «Nimalarni ko‘radi». Oxirgi qator faqat Sizda. «Bo‘lim» rahbari hamma filialda, lekin faqat o‘z bo‘limi xodimlarini ko‘radi. «Filial» rahbari faqat o‘z filialini. Hammasini istalgan payt o‘zgartirasiz.</p>`;
};
/* Sozlamalar */
const CF = { filiallar: ['Filiallar', 'Yangi filial nomi'], bolimlar: ['Bo‘limlar', 'Yangi bo‘lim'], lavozimlar: ['Lavozimlar', 'Yangi lavozim'], vakansiyalar: ['Ochiq ish o‘rinlari', 'Nomzodga ko‘rinadi'], suhbat_soatlari: ['Suhbat soatlari', '10:00'], yangi_joylar: ['Tez kunda ochiladigan joylar', 'Shahar yoki manzil nomi'], otish_foizi: ['Nomzod saralashdan o‘tish foizi', 'Pastidagilar zaxiraga tushadi'], qadriyat_foizi: ['Qadriyat savollaridan o‘tish foizi', 'Pastidagilar zaxiraga tushadi, qarorni odam beradi'], imtihon_foizi: ['Imtihondan o‘tish foizi', ''], imtihon_oyi: ['Qayta imtihon, necha oyda bir', ''] };
const config = () => {
  if (!S.cfg) { run(null, async () => { S.cfg = await api('cfg'); if (S.tab === 'panel' && S.sec === 'sozlama') panel(); }); return '<p></p><p class="mut">Yuklanmoqda…</p>'; }
  return Object.keys(CF).map(k => { const v = S.cfg[k], [t, d] = CF[k]; return Array.isArray(v) ? `<h2>${t}</h2><div class="cfs">${v.map((x, i) => `<span class="cf">${h(x)}<button data-a="cfdel" data-k="${k}:${i}" aria-label="${h(x)}: o‘chirish">${S.ck === k + ':' + i ? 'O‘chsinmi?' : '✕'}</button></span>`).join('')}</div><div class="row cfa"><input id="cf-${k}" maxlength="60" placeholder="${d}" aria-label="${t}: qo‘shish"><button class="fix" data-a="cfadd" data-k="${k}">Qo‘shish</button></div>` : `<h2>${t}</h2>${d ? `<p class="mut">${d}</p>` : ''}<div class="row cfa"><input id="cf-${k}" type="number" inputmode="numeric" value="${v}" aria-label="${t}"><button class="fix" data-a="cfnum" data-k="${k}">Saqlash</button></div>`; }).join('');
};
const pli = x => `<button class="les" data-a="who" data-k="${h(x.tg)}">${ava(x.id, x.name)}<span>${h(x.name)}<small class="mut">${h(rr(x))}${x.branch ? ' · ' + h(x.branch) : ''}</small>${x.risk.length ? `<small class="warn">${h(x.risk.join(', '))}</small>` : ''}</span><em class="tag${x.stage === 'off' ? ' hot' : ''}">${SG[x.stage]}</em></button>`;
/* Filiallar → filial → xodim pasporti */
const SK = ['Mas’uliyat', 'Kasbiy bilim', 'Muloqot', 'Tartib va muddat', 'Tashabbus', 'Jamoada ishlash'];
const HELP = [['sotuv', 4], ['sotuv', 15], ['sotuv', 13], ['sotuv', 20], ['marketing', 25], ['marketing', 28]]; // mezon → foydali dars
const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null, one = n => n === null ? '—' : n.toFixed(1).replace('.', ',');
const inBr = b => S.panel.people.filter(x => x.stage !== 'gone').map(x => at(x, p => (b.startsWith('d:') ? 'd:' + (p.dept || 'Boshqa') : p.branch || ALL) === b)).filter(Boolean);
const tenure = a => { const m = a.filter(x => x.start && x.start <= now()).map(x => months(x.start)); return m.length ? since0(mean(m)) : '—'; };
const since0 = m => m < 1 ? '1 oygacha' : m < 12 ? Math.round(m) + ' oy' : one(m / 12) + ' yil';
const branches = () => {
  const p = S.panel, names = S.me.opt.branches.concat(S.me.opt.soon.filter(b => inBr(b).length && !S.me.opt.branches.includes(b)), ALL).filter(b => p.right !== 'menejer' || b === S.me.staff.branch), all = p.people.filter(x => x.stage !== 'gone'), due = all.filter(x => x.due);
  return `<div class="stack" style="margin-top:16px">${names.map((b, i) => { const a = inBr(b), d = byDept(a), r = a.filter(x => x.risk.length).length, c = p.cands.filter(x => x.branch === b && x.next).length; return `<button class="brc c${i % 6}" data-a="br" data-k="${h(b)}"><span class="t"><b>${h(brn(b))}</b><strong>${a.length}</strong></span><span class="stk">${a.slice(0, 6).map(x => ava(x.id, x.name)).join('')}${a.length > 6 ? `<span class="ava more">+${a.length - 6}</span>` : ''}${a.length ? '' : `<small>${b === ALL ? 'Marketing, sotuv rahbari kabi hamma filialga ishlaydiganlar' : 'Hali hech kim qo‘shilmagan'}</small>`}</span>${a.length ? `<span class="mix">${d.map(([n, l], k) => `<i class="m${k % 6}" style="flex:${l.length}"></i>`).join('')}</span><span class="leg">${d.map(([n, l], k) => `<small><i class="m${k % 6}"></i>${h(n)} ${l.length}</small>`).join('')}</span><small>O‘rtacha staj ${tenure(a)}${r ? ` · ${r} kishiga e’tibor kerak` : ''}${c ? ` · ${c} nomzod` : ''}</small>` : ''}</button>`; }).join('')}</div>
${due.length ? `<div class="card peach"><h3>${due.length} kishini baholash vaqti keldi</h3><p>Har 90 kunda bir marta, har biriga 1 daqiqa.</p><button class="ghost" data-a="pf" data-k="due">Ro‘yxatni ochish</button></div>` : ''}${dates(all)}<p></p><button class="ghost" data-a="pf" data-k="">Hamma xodimlar ro‘yxati</button>`;
};
const branch = () => {
  const b = S.br, a = inBr(b), rated = a.filter(x => x.sk), sk = SK.map((t, i) => [t, mean(rated.map(x => x.sk[i])), i]).sort((x, y) => x[1] - y[1]), low = rated.length && sk[0][1] < 4 ? sk[0] : null;
  back(A.brout);
  show(`<div class="hero"><button class="ghost up" data-a="brout">${b.startsWith('d:') ? 'Bo‘limlar' : 'Filiallar'}</button><h1>${h(brn(b.replace(/^d:/, '')))}</h1><div class="kpi"><div><b>${a.length}</b><small>xodim</small></div><div><b>${tenure(a)}</b><small>o‘rtacha staj</small></div><div><b>${one(mean(rated.map(x => mean(x.sk))))}</b><small>o‘rtacha baho</small></div></div></div>
<div class="wrap">${(b.startsWith('d:') ? grp(a, x => x.branch || ALL) : byDept(a)).map(([d, l]) => `<h2>${h(d)} <span class="cnt">${l.length}</span></h2>${grid(l, 'who')}`).join('') || `<p></p><div class="card sky"><h3>${b === ALL ? 'Umumiy lavozimda' : 'Bu yerda'} hali hech kim yo‘q</h3><p>${b === ALL ? 'Xodim kartasi → Ish bo‘limida filialini «Umumiy» qilib belgilang.' : 'Havolani yuboring, xodimlar o‘zini o‘zi kiritadi.'}</p><button data-a="sec" data-k="${b === ALL ? 'jamoa' : 'taklif'}">${b === ALL ? 'Xodimlar' : 'Havolani olish'}</button></div>`}
${dates(a)}${rated.length ? `<h2>Jamoa kuchi</h2>${sk.slice().reverse().map(([t, v]) => `<div class="br"><span>${t}</span><b>${one(v)}</b><i style="width:${v * 20}%"></i></div>`).join('')}<p class="mut">${rated.length} kishining bahosi bo‘yicha, 5 balldan.</p>${low ? `<div class="card peach"><h3>Birga o‘rganish uchun: ${low[0].toLowerCase()}</h3><p>${b === ALL ? 'Umumiy jamoaning' : 'Filialning'} eng past ko‘rsatkichi. Shu darsni jamoa bo‘lib o‘qish foyda beradi.</p><button class="ghost" data-a="help" data-k="${low[2]}">Darsni ochish</button></div>` : ''}` : ''}</div>`);
};
const people = () => {
  const p = S.panel, f = S.pf, all = p.people, hit = (x, k) => k === 'risk' ? x.risk.length : k === 'due' ? x.due : x.stage === k, n = k => all.filter(x => hit(x, k)).length, list = all.filter(x => !f ? x.stage !== 'gone' : hit(x, f));
  return `<div class="scroll" style="margin-top:12px"><button class="${f ? 'ghost' : ''}" data-a="pf" data-k="">Hammasi · ${all.filter(x => x.stage !== 'gone').length}</button>${['risk', 'due'].concat(Object.keys(SG)).filter(n).map(k => `<button class="${f === k ? '' : 'ghost'}" data-a="pf" data-k="${k}">${{ risk: 'E’tibor kerak', due: 'Baholash kerak' }[k] || SG[k]} · ${n(k)}</button>`).join('')}</div>
${all.length > 6 ? '<label>Qidirish<input id="pq" type="search" placeholder="Ism, lavozim yoki filial"></label>' : ''}<div id="plist">${list.map(pli).join('') || '<p class="mut">Hozircha hech kim yo‘q. «Yangi odam» bo‘limidan havola yuboring.</p>'}</div>`;
};
const invite = () => {
  const br = S.me.opt.branches, one = (k, t, d) => `<section class="inv">${qr(k)}<div><h3>${h(t)}</h3><p class="mut">${h(d)}</p></div><div class="row"><button class="ghost" data-a="copy" data-k="${k}">Nusxalash</button><button data-a="share" data-k="${k}">Yuborish</button></div></section>`;
  return `<h2>Hozirgi xodim</h2>${one('jamoa', 'Jamoa a’zosi o‘zini kiritadi', 'Ism, telefon, filial, lavozim va ishga kirgan kunini yozadi. Siz tasdiqlagach ilova ochiladi.')}
<h2>Ishga kirmoqchi bo‘lgan odam</h2>${one('ish', 'Nomzod o‘zi ariza beradi', 'Ish va qadriyat savollaridan o‘tsa, suhbat vaqtini o‘zi tanlaydi. Tasdig‘ingiz kerak emas.')}${br.slice(0, 2).map((b, i) => one('ish_' + (i + 1), b, 'Shu filial eshigiga yoki e’loniga: filiali tanlangan holda ochiladi.')).join('')}
<h2>Tez kunda ochiladigan joy</h2>${S.me.opt.soon.map((b, i) => one('yangi_' + (i + 1), b, 'E’longa: «Tez kunda ochilamiz, jamoamizga qo‘shiling». Nomzod shu joyga ariza beradi.')).join('')}${S.me.opt.soon.length ? '' : `<div class="card sky"><h3>Yangi joy uchun alohida QR</h3><p>${S.panel.right === 'asoschi' ? 'Joy nomini Sozlamalarga yozing, QR shu yerda o‘zi chiqadi.' : 'Asoschi joy nomini Sozlamalarga yozsa, QR shu yerda chiqadi.'}</p>${S.panel.right === 'asoschi' ? '<button data-a="sec" data-k="sozlama">Joy nomini yozish</button>' : ''}</div>`}`;
};
const radar = (now0, old0) => {
  const P = (i, v) => { const t = Math.PI * (i / 3 - .5); return [160 + Math.cos(t) * v * 17, 112 + Math.sin(t) * v * 17]; }, poly = a => a.map((v, i) => P(i, v).map(z => z.toFixed(1)).join(',')).join(' ');
  return `<svg class="radar" viewBox="-24 0 368 224" role="img" aria-label="${SK.map((t, i) => t + ' ' + now0[i]).join(', ')}">${[1, 2, 3, 4, 5].map(v => `<polygon points="${poly(Array(6).fill(v))}" class="g"/>`).join('')}${old0 ? `<polygon points="${poly(old0)}" class="o"/>` : ''}<polygon points="${poly(now0)}" class="v"/>${now0.map((v, i) => { const [x, y] = P(i, v), [a, b] = P(i, 5.75); return `<circle cx="${x}" cy="${y}" r="4"/><text x="${a}" y="${b + (i === 0 ? 0 : i === 3 ? 8 : 4)}" text-anchor="${i === 0 || i === 3 ? 'middle' : i < 3 ? 'start' : 'end'}">${['Mas’uliyat', 'Bilim', 'Muloqot', 'Tartib', 'Tashabbus', 'Jamoa'][i]} ${v}</text>`; }).join('')}</svg>`;
};
const sides = x => `<div class="two"><div class="card mint"><h3>Kuchli tomonlari</h3>${x.good.map(([t, w]) => `<p>${h(t)}<small>${h(w)}</small></p>`).join('') || '<p>Baholangach shu yerda chiqadi.</p>'}</div><div class="card peach"><h3>O‘sadigan tomonlari</h3>${x.grow.map(([t, w]) => `<p>${h(t)}<small>${h(w)}</small></p>`).join('') || `<p>${x.rates.length ? 'Hozircha yo‘q.' : 'Baholangach shu yerda chiqadi.'}</p>`}</div></div>`;
/* Alohida ruxsatlar: bo‘limlar bittadan ochiladi yoki yopiladi, hammasi birga saqlanadi */
const acc = x => {
  const a = x.ac || (x.ac = { on: x.secs.slice(), sc: x.sc || (x.branch ? 'filial' : 'hamma') }), plain = x.right === 'xodim', dep = plain ? a.sc === 'bolim' : x.right === 'bolim', same = a.on.length === x.secs.length && a.on.every(k => x.secs.includes(k)) && (!plain || !a.on.length || a.sc === x.sc);
  const sc = [['filial', 'O‘z filiali', x.branch !== ALL && x.branch], ['bolim', 'O‘z bo‘limi', x.dept], ['hamma', 'Hamma filial', 1]].filter(q => q[2]);
  return `<h2 id="acc">Nimalarni ko‘radi</h2><p class="mut">${plain ? 'Lavozimi va huquqi o‘zgarmaydi. Belgilagan bo‘limlaringiz unga «Boshqaruv»da ochiladi.' : 'Belgi turgani ochiq. Bosib ochasiz yoki yopasiz, keyin saqlaysiz.'}</p>
${ACS.filter(k => !(dep && k === 'nomzod')).map(k => { const on = a.on.includes(k), ex = on !== defs(x.right, k) && !plain; return `<button class="tick ac" data-a="actog" data-k="${k}" aria-pressed="${on}"><i>${on ? '✓' : ''}</i><span>${SEC.find(q => q[0] === k)[1]}<small class="mut">${SD[k]}${k === 'kayfiyat' || k === 'orin' ? ', butun markaz bo‘yicha' : ''}${ex ? on ? ' · alohida ochilgan' : ' · alohida yopilgan' : ''}</small></span></button>`; }).join('')}
${plain && a.on.length ? `<h3 style="margin-top:18px">Kimlarni ko‘radi</h3><div class="seg s3">${sc.map(([k, t]) => `<button class="${a.sc === k ? '' : 'ghost'}" data-a="acsc" data-k="${k}" aria-pressed="${a.sc === k}">${t}</button>`).join('')}</div>` : ''}<p></p><button class="hot" data-a="acsave"${same ? ' disabled' : ''}>Ruxsatlarni saqlash</button><p class="mut">Huquqlar va Sozlamalar faqat Sizda qoladi. Oddiy xodimga ochilganda u faqat ko‘radi va shu bo‘lim ishini qiladi: lavozim, huquq va ishdan ketishni o‘zgartira olmaydi.</p>`;
};
const pcard = () => {
  A.okeep();
  const x = S.who, c = x.can, o = S.me.opt, stp = x.steps.filter(s => s.who === 'rahbar'), own = x.steps.filter(s => s.who === 'xodim'), today = now(), left = x.steps.filter(s => !s.done && (x.stage === 're' || s.who === 'rahbar')).length, r = x.rates[0], weak = r ? r.s.map((v, i) => [v, i]).filter(v => v[0] <= 3).sort((p, q) => p[0] - q[0]).slice(0, 2) : [];
  back(A.whoout);
  const st = s => c.step ? `<button class="tick" data-a="pstep" data-k="${h(s.k)}" aria-pressed="${!!s.done}"><i>${s.done ? '✓' : ''}</i><span>${h(s.t)}<small class="${!s.done && s.due < today ? 'warn' : 'mut'}">${s.done ? dmy(s.done) + ' bajarildi' : dmy(s.due) + (s.due < today ? ', kechikdi' : ' gacha')}</small></span></button>` : `<p>${s.done ? '✓ ' : ''}${h(s.t)}</p>`;
  const f = S.rate || (S.rate = { s: [], good: '', grow: '' });
  const tabs = [['pasport', 'Pasport'], ['baho', 'Baho', !x.lim || has('dars')], ['oqish', 'O‘qish', !x.lim || has('oqish') || has('umumiy')], ['ish', 'Ish', !x.lim]].filter(q => q[2] !== false);
  if (!tabs.some(q => q[0] === S.ps)) S.ps = 'pasport';
  const page = {
    pasport: () => `${x.risk.length ? `<div class="box xato"><h3>E’tibor kerak</h3><p>${h(x.risk.join(', '))}</p></div>` : ''}${x.lim ? '' : sides(x)}<h2>Jamoadagi yo‘li</h2>${road(x.path)}${says(x.bio) ? `<h2>O‘zi haqida yozgani</h2>${says(x.bio)}` : ''}${x.thanks.n ? `<h2>Jamoadoshlar rahmati <span class="cnt">${x.thanks.n}</span></h2>${bars(x.thanks.by, x.thanks.by[0][1])}` : ''}
${x.lim ? '' : `<h2>Ma’lumoti</h2><div class="li"><div><small class="mut">Telefon</small><h3>${x.phone ? `<a href="tel:${h(x.phone)}">${h(x.phone)}</a>` : '—'}</h3></div>${x.user ? `<button class="fix ghost" style="width:auto" data-a="tg" data-k="${h(x.user)}">Yozish</button>` : ''}</div><div class="li"><div><small class="mut">Tug‘ilgan kun</small><h3>${dmy(x.born) || '—'}</h3></div><div><small class="mut">Ishga kirgan</small><h3>${dmy(x.start) || '—'}</h3></div></div>${x.sup ? `<div class="li"><div><small class="mut">Supporti</small><h3>${x.sup === 'ha' ? 'Bor' : 'Yo‘q, o‘zi ishlaydi'}</h3></div></div>` : ''}${x.buddy ? `<div class="li"><div><small class="mut">Hamrohi</small><h3>${h(x.buddy)}</h3></div></div>` : ''}`}`,
    baho: () => x.lim ? obsform(x, c) : `${S.sec === 'dars' ? obsform(x, c) + '<h2>Umumiy baho</h2>' : ''}${r ? `${radar(r.s, x.rates[1] && x.rates[1].s)}<p class="mut" style="text-align:center">${dmy(r.day)}, ${h(r.by)}${x.rates[1] ? '. Uzuq chiziq: oldingi baho' : ''}</p>` : '<div class="card sky"><h3>Hali baholanmagan</h3><p>Oltita mezon, 1 daqiqa. Shundan keyin kuchli va o‘sadigan tomonlari o‘zi chiqadi.</p></div>'}
${weak.length ? `<h2>O‘sishi uchun darslar</h2>${weak.map(([, i]) => `<button class="les" data-a="help" data-k="${i}"><b class="n">${HELP[i][1]}</b><span>${SK[i]}<small class="mut">${BK[HELP[i][0]]}, ${HELP[i][1]}-dars</small></span></button>`).join('')}` : ''}
${c.rate ? `<h2>${r ? 'Yangi baho' : 'Baholash'}</h2><p class="mut">1 — juda past, 3 — me’yorda, 5 — namuna. Bahoni xodimning o‘zi ham ko‘radi, jamoadoshlari ko‘rmaydi.</p>${SK.map((t, i) => `<div class="rt"><b id="rl${i}">${t}</b><div role="group" aria-labelledby="rl${i}">${[1, 2, 3, 4, 5].map(v => `<button data-a="rset" data-k="${i}-${v}" aria-pressed="${f.s[i] === v}">${v}</button>`).join('')}</div></div>`).join('')}<label>Eng kuchli tomoni<input id="r-good" maxlength="200" placeholder="Bitta aniq misol bilan" value="${h(f.good)}"></label><label>Nimani yaxshilashi kerak<input id="r-grow" maxlength="200" placeholder="Keyingi 90 kun uchun bitta ish" value="${h(f.grow)}"></label><p></p><button class="hot" data-a="rsave">Bahoni saqlash</button>` : ''}
${x.rates.length > 1 ? `<h2>Oldingi baholar</h2>${x.rates.slice(1).map(q => `<div class="li"><div><h3>${dmy(q.day)}</h3><small class="mut">${h(q.by)}</small></div><b>${one(mean(q.s))}</b></div>`).join('')}` : ''}${S.sec === 'dars' ? '' : obsform(x, c)}`,
    /* o‘qish */ oqish: () => `${plan(x.plan, 1)}<h2>O‘qishi</h2>${x.onb ? bars([['Birinchi 10 kun vazifalari', x.onb.done + ' / ' + x.onb.n]], 0).replace('width:0%', `width:${x.onb.n ? x.onb.done * 100 / x.onb.n : 0}%`) : ''}${x.books.map(b => `<div class="br"><span>${BK[b.b]}</span><b>${b.ok} / ${b.n}</b><i style="width:${b.n ? b.ok * 100 / b.n : 0}%"></i></div>`).join('') || '<p class="mut">Kitob saytidagi hisobi hali ulanmagan. U yerda ham shu ism-familiya bilan ro‘yxatdan o‘tishi kerak.</p>'}${x.last === null ? '' : `<p class="mut">Oxirgi marta ${x.last ? x.last + ' kun oldin' : 'bugun'} o‘qigan.</p>`}
<h2>Imtihonlari</h2>${x.exams.map(e => `<div class="li"><div>${dmy(e.day)}</div><b>${e.pct}%</b><span class="tag${e.ok ? '' : ' hot'}">${e.ok ? 'O‘tdi' : 'O‘tmadi'}</span></div>`).join('') || '<p class="mut">Hali topshirmagan.</p>'}${x.exam && x.stage !== 'gone' ? `<p class="mut">Keyingisi: ${dmy(x.exam)}</p>` : ''}${x.pods.length ? `<h2>Podkastlardan olgani</h2>${x.pods.map(q => `<details><summary><div><h3>${h(q.t)}</h3><small class="mut">${dmy(q.day)}</small></div></summary><div><div class="say"><small>Nimani o‘rgandi</small><p>${h(q.a)}</p></div><div class="say"><small>Ishida nima qiladi</small><p>${h(q.b)}</p></div></div></details>`).join('')}` : ''}`,
    ish: () => `${stp.length ? `<h2>${{ pre: 'Ish boshlashdan oldin', re: 'Yangi joyga o‘tish', off: 'Ish topshirish' }[x.stage] || 'Kirishish yo‘li'}</h2>${x.stage === 'off' ? `<p class="mut">Oxirgi ish kuni: ${dmy(x.lastDay)}</p>` : ''}${stp.map(st).join('')}${own.length ? `<h3 style="margin-top:18px">Xodimning o‘z qadamlari</h3>${own.map(s => `<p class="${s.done ? '' : 'mut'}">${s.done ? '✓' : '○'} ${h(s.t)}</p>`).join('')}` : ''}${c.end && (x.stage === 'off' || x.stage === 're') ? `<p></p><button class="hot" data-a="pend"${left && !(x.stage === 'off' && c.fire) ? ' disabled' : ''}>${x.stage === 're' ? 'O‘tish tugadi' : 'Kirishni yopish'}${left ? ` · ${left} ta qoldi` : ''}</button>` : ''}` : ''}
${c.right ? `<h2>Ilovadagi huquqi</h2><div class="stack">${RK.filter(k => x.branch !== ALL || k !== 'menejer').map(k => `<button class="opt" data-a="pright" data-k="${k}" aria-pressed="${x.right === k}"><b>${RT[k]}</b><small>${RD[k]}</small></button>`).join('')}</div><h2>Yangi a’zoni tasdiqlash</h2>${x.right === 'hr' ? '<p class="mut">Bosh rahbar hammani tasdiqlay oladi.</p>' : `<p class="mut">Ro‘yxatdan o‘tgan odamni Sizni kutmasdan ilovaga kiritadi. Rahbar huquqini esa faqat Siz berasiz.</p><div class="seg s3">${[['yoq', 'Yopiq'], ['filial', 'O‘z filiali'], ['hamma', 'Hamma filial']].filter(q => x.branch !== ALL || q[0] !== 'filial').map(([k, t]) => `<button class="${x.appr === k ? '' : 'ghost'}" data-a="pappr" data-k="${k}" aria-pressed="${x.appr === k}">${t}</button>`).join('')}</div>`}${acc(x)}` : ''}
${c.edit ? `<details><summary><div><h3>Lavozim, filial yoki hamrohni o‘zgartirish</h3></div></summary><div><label>Filial<select id="e-branch">${bopts([ALL, ...o.branches], x.branch)}</select></label><label>Bo‘lim<select id="e-dept">${opts(o.depts, x.dept)}</select></label><label>Lavozim<select id="e-role" data-c="erole">${opts(o.roles, x.role)}</select></label><label>Hamrohi<select id="e-buddy">${opts(S.panel.people.filter(y => y.tg !== x.tg && y.stage !== 'gone').map(y => y.name), x.buddy)}</select></label><h3 style="margin-top:20px">Ishni nimadan boshlagan</h3><label>Birinchi bo‘lim<select id="e-dept0">${opts(o.depts, x.first && x.first.dept)}</select></label><label>Birinchi lavozim<select id="e-role0">${opts(o.roles, x.first && x.first.role)}</select></label><p class="mut">Lavozim yoki filial o‘zgarsa, yangi joyga o‘tish ro‘yxati o‘zi ochiladi.</p><button data-a="pedit">Saqlash</button></div></details>` : ''}
${c.edit ? `<details${x.more.length ? ' open' : ''}><summary><div><h3>Vaqtincha ikkinchi lavozim</h3><small class="mut">Masalan: marketing rahbari, hozircha ustoz ham</small></div></summary><div>${x.more.map((m, i) => `<div class="mli"><div><h3>${h(m.role)}</h3><small class="mut">${h(m.dept)} · ${h(brn(m.branch))}</small>${m.until ? `<small class="${m.until < now() ? 'late' : 'mut'}">${m.until < now() ? 'Muddati o‘tgan: ' : 'Vaqtincha, '}${dmy(m.until)}${m.until < now() ? '' : ' gacha'}</small>` : ''}</div><div class="mbt"><button class="ghost" data-a="mext" data-k="${i}">Yana 30 kun</button><button class="ghost" data-a="mdel" data-k="${i}">${S.md === i ? 'Aniqmi?' : 'Olib tashlash'}</button></div></div>`).join('')}${x.more.length < 2 ? `<label>Lavozim<select id="m-role" data-c="mrole">${opts(o.roles)}</select></label><label>Bo‘lim<select id="m-dept">${opts(o.depts)}</select></label><label>Filial<select id="m-branch">${bopts([ALL, ...o.branches])}</select></label><label>Qaysi kungacha<input type="date" id="m-until" min="${plus(1)}" value="${plus(60)}"></label><p class="mut">O‘rin «odam kerak» ro‘yxatida turadi, muddatiga 7 kun qolganda eslataman. Shu lavozimning kitobi, darslari va imtihon savollari ham ochiladi, huquqi o‘zgarmaydi.</p><button data-a="madd">Qo‘shish</button>` : '<p class="mut">Ko‘pi bilan 2 ta qo‘shimcha lavozim.</p>'}</div></details>` : ''}
${c.off ? `<details><summary><div><h3>Ishdan ketish</h3></div></summary><div><label>Sababi<select id="o-why"><option value="oz">O‘zi ketyapti</option>${c.fire ? '<option value="qaror">Markaz qarori</option>' : ''}</select></label><label>Oxirgi ish kuni<input type="date" id="o-last" min="${today}"></label><label>Izoh<textarea id="o-note" rows="3" placeholder="Xodimga ko‘rinmaydi"></textarea></label>${c.fire ? '<p class="mut">«Markaz qarori» tanlansa, xodimga xabar bormaydi. Avval o‘zingiz gaplashasiz, suhbat belgilangach ro‘yxat unga ko‘rinadi.</p>' : ''}<button class="ghost" data-a="poff">Ish topshirishni boshlash</button></div></details>` : ''}
${c.back ? '<p></p><button data-a="pback">Jamoaga qaytarish</button>' : ''}
${x.log.length ? `<h2>Tarixi</h2>${x.log.map(l => `<div class="li"><div><h3 style="font-size:15px">${h(l.t)}</h3><small class="mut">${dmy(l.day)} · ${h(l.by)}${l.note ? '<br>' + h(l.note) : ''}</small></div></div>`).join('')}` : ''}`
  };
  show(`<div class="hero pass"><button class="ghost up" data-a="whoout">Orqaga</button>${ava(x.id, x.name, 'xxl')}<h1>${h(x.name)}</h1><p class="mut">${h(rr(x))} · ${h(x.dept)}</p><div class="chips">${x.branch ? `<span>${h(x.branch)}</span>` : ''}<span class="${x.stage === 'off' ? 'hot' : ''}">${SG[x.stage]}</span>${x.right !== 'xodim' ? `<span class="hot">${RT[x.right]}</span>` : ''}</div>
<div class="bento"><div><small>Staj</small><b>${since(x.start)}</b></div><div><small>Baho</small><b>${r ? one(mean(r.s)) : '—'}</b></div><div><small>Imtihon</small><b>${x.exams[0] ? x.exams[0].pct + '%' : '—'}</b></div><div><small>Ball</small><b>${x.pts}</b></div></div></div>
<div class="wrap up2"><div class="seg${tabs.length > 2 ? ' s' + tabs.length : ''}">${tabs.map(([k, t]) => `<button class="${S.ps === k ? '' : 'ghost'}" data-a="ps" data-k="${k}">${t}</button>`).join('')}</div>${page[S.ps]()}</div>`);
};

const grab = () => ['name', 'phone', 'born', 'branch', 'about', 'dept', 'role', 'start', 'dept0', 'role0', 'role2', 'dept2', 'branch2'].forEach(k => { const e = $('f-' + k); if (e) S.form[k] = e.value; });
const V = id => ($(id) || {}).value || '';
const keep = () => { if (S.rate && $('r-good')) { S.rate.good = V('r-good'); S.rate.grow = V('r-grow'); } };
const A = {
  pg: k => { S.pg = k; S.sure = ''; draw(); },
  pgout: () => { S.pg = ''; S.sure = ''; back(); draw(); },
  lvk: () => { S.lf = { type: S.lf.type, from: V('lv-from'), to: V('lv-to'), note: V('lv-note') }; },
  lvt: k => { A.lvk(); S.lf.type = k; leave(); },
  lvsend: async () => { A.lvk(); const f = S.lf; if (!f.from) return toast('Qaysi kundan ekanini tanlang.'); S.me.staff = (await api('leaveAsk', Object.assign({}, f, { to: f.to || f.from }))).staff; S.lf = null; S.panel = null; buzz('success'); toast('Yuborildi. Javobi bot orqali keladi.'); leave(); },
  lvdel: async k => { const y = scrollY; if (S.lf) A.lvk(); if (S.sure !== k) { S.sure = k; leave(); return scrollTo(0, y); } S.sure = ''; S.me.staff = (await api('leaveCancel', { id: k })).staff; S.panel = null; toast('Bekor qilindi.'); leave(); },
  lvok: async k => { const sub = V('ls-' + k); if (!sub) return toast('O‘rniga kim qolishini tanlang.'); S.panel = await api('leaveDo', { id: k, ok: true, sub, ans: V('la-' + k) }); S.feed = null; buzz('success'); toast('Javobingiz xodimga yuborildi.'); panel(); },
  lvno: async k => { const ans = V('la-' + k).trim(); if (ans.length < 5) return toast('Rad etish sababini yozing, xodim ko‘radi.'); S.panel = await api('leaveDo', { id: k, ok: false, ans }); S.feed = null; toast('Rad etildi, xodimga xabar ketdi.'); panel(); },
  mset: (k, b) => { const [i, v] = k.split('-').map(Number); S.mf.s[i] = v; [...b.parentNode.children].forEach((e, n) => e.setAttribute('aria-pressed', n + 1 === v)); },
  mtalk: (k, b) => { S.mf.talk = !S.mf.talk; b.setAttribute('aria-pressed', S.mf.talk); b.firstElementChild.textContent = S.mf.talk ? '✓' : ''; },
  msend: async () => { const f = S.mf; f.t = V('md-t'); if ([0, 1, 2].some(i => !f.s[i])) return toast('Uchala savolga javob bering.'); S.me.staff = (await api('mood', f)).staff; S.mf = null; S.mv = null; S.pg = ''; buzz('success'); toast('Rahmat! Javobingiz ismsiz saqlandi.'); back(); draw(); },
  okeep: () => { if (S.of && $('o-grp')) Object.assign(S.of, { day: V('o-day'), grp: V('o-grp'), good: V('o-good'), task: V('o-task') }); },
  oset: (k, b) => { const [i, v] = k.split('-').map(Number); S.oo = 1; S.of.y[i] = v === 1; [...b.parentNode.children].forEach(e => e.setAttribute('aria-pressed', e === b)); },
  opt: (k, b) => {
    const a = k.split('-'), i = +a[0], m = +a[1], was = S.of.y[i]; S.oo = 1;
    S.of.y[i] = a[2] !== 'q' ? +a[2] : was > 0 && was < m ? (was + 1 < m ? was + 1 : 1) : Math.round(m / 2);
    b.parentNode.innerHTML = ptb(i, m, S.of.y[i]); $('o-sum').textContent = osum(S.of) + ' / 100';
  },
  osave: async () => { A.okeep(); const f = S.of; const no = (Array.isArray(S.who.bands[0]) ? flat(S.who.bands) : S.who.bands).findIndex((_, i) => f.y[i] === undefined); if (no >= 0) { $('ob' + no).scrollIntoView({ block: 'center' }); return toast(no + 1 + '-band belgilanmagan.'); } await A.upd('obs', f, 'Kuzatuv saqlandi.'); S.of = null; S.oo = 0; pcard(); },
  hropen: k => { S.hf = k ? { k } : null; S.sure = ''; const y = scrollY; panel(); scrollTo(0, y); },
  hrsave: async k => { const [p, b] = k.split('|'), y = scrollY; S.hr = await api('heirSet', { k: p, b, tg: V('h-tg'), ready: V('h-ready'), gap: V('h-gap') }); S.hf = null; buzz('success'); toast('Saqlandi.'); panel(); scrollTo(0, y); },
  yadd: k => { S.yo = k; S.yn = null; yredraw(); },
  yopen: k => { const [act, id] = k.split('|'); S.yn = id ? { act, id } : null; S.yo = ''; S.sure = ''; yredraw(); },
  yf: k => { S.yf = k; yredraw(); },
  ysend: async () => { S.inn = await api('innAdd', { dept: V('y-dept'), t: V('y-t'), why: V('y-why') }); S.yo = ''; buzz('success'); toast('Yuborildi. Javobi bot orqali keladi.'); yredraw(); },
  ydo: async k => {
    const [act, id] = k.split('|'); if ((act === 'joriy' || act === 'toxtadi') && S.sure !== k) { S.sure = k; return yredraw(); }
    S.sure = ''; S.inn = await api('innSet', { act, id, own: V('y-own'), at: V('y-at'), end: V('y-end'), met: V('y-met'), was: V('y-was'), goal: V('y-goal'), res: V('y-res'), sum: V('y-sum') }); S.yn = null; buzz('success');
    toast({ sinov: 'Sinov boshlandi.', rad: 'Javob yuborildi.', natija: 'Natija saqlandi.', joriy: 'Hammaga joriy bo‘ldi.', toxtadi: 'Sinov yopildi.' }[act]); if (S.tab === 'panel') { const y = scrollY; S.panel = await api('panel'); panel(); scrollTo(0, y); } else yredraw();
  },
  hrdel: async k => { const y = scrollY; if (S.sure !== k) { S.sure = k; panel(); return scrollTo(0, y); } S.sure = ''; const [p, b, tg] = k.split('|'); S.hr = await api('heirSet', { k: p, b, tg, off: true }); toast('Olib tashlandi.'); panel(); scrollTo(0, y); },
  tab: (k, pg) => { if (pg !== 1) S.pg = ''; S.tab = k; S.inn = S.yn = null; S.yo = ''; S.les = null; S.who = null; S.tm = null; S.my = 0; S.br = ''; S.vt = ''; back(); if (k === 'panel') S.panel = null; if (k !== 'reyting') S.qz = null; S.pd = null; draw(); },
  role: async k => { S.form.role = k; S.qs = (await api('questions', { role: k })).qs; S.ans = {}; S.i = 0; ask(); },
  ans: k => { S.ans[S.qs[S.i].id] = +k; if (++S.i < S.qs.length) ask(); else { S.i--; apply(); } },
  qback: () => { if (S.i) { S.i--; ask(); } else guest(); },
  send: async () => { grab(); S.form.agree = $('f-agree').checked; S.me = await api('apply', Object.assign({ ans: S.ans }, S.form)); buzz('success'); draw(); },
  again: () => { S.me.mode = 'guest'; S.tab = 'men'; draw(); },
  slot: async k => { S.me = await api('slot', { slot: k }); buzz('success'); draw(); },
  join: async () => { grab(); S.form.pic = $('f-pic').checked; S.me = await api('join', S.form); draw(); },
  book: k => { S.book = k; mem('kitob', k); draw(); },
  goto: async k => { const [a, b] = k.split(':'); if (a === 'p') { S.sec = b; S.br = ''; return A.tab('panel'); } if (a === 'b') { S.book = b; return A.tab('kitob'); } if (a === 'v') { S.vg = b; return A.tab('video'); } if (a === 't') { S.ts = b; return A.tab('reyting'); } if (k === 'tatil' || k === 'kayfiyat' || k === 'favq' || k === 'yangi' || k === 'ai') { S.pg = k; S.al = ''; return A.tab('men', 1); } if (k === 'men') return A.mine(); if (k === 'imt') return A.tab('imtihon'); if (k === 'pod') { S.vg = 'pod'; S.pd = null; return A.tab('video'); } if (k === 'kitob') { S.book = 'ish'; return A.tab('kitob'); } S.ts = 'markaz'; S.qz = null; A.tab('reyting'); },
  org: k => { S.org = k; const y = scrollY; draw(); scrollTo(0, y); },
  qzgo: async () => { const r = await api('quiz'); S.qz = { id: r.id, qs: r.qs, i: 0, ans: [] }; draw(); },
  ail: k => { S.al = k; aipage(); scrollTo(0, 0); },
  aiout: () => { S.al = ''; aipage(); scrollTo(0, 0); },
  aiq: async k => { const r = await api('aiQuiz', { k }); S.qz = { id: r.id, qs: r.qs, i: 0, ans: [], ai: k }; quiz(); scrollTo(0, 0); },
  aicp: async k => { const [g, i] = k.split(':'), t = S.ai.ask[g].x[i][1]; try { await navigator.clipboard.writeText(t); toast('Nusxa olindi. Qavs ichini to‘ldiring.'); } catch (e) { toast('Nusxa olinmadi. Matnni bosib turib belgilang.'); } },
  vsend: async k => { const r = await api('vsend', { k }), o = seen(); o['tg:' + k] = 1; mem('korildi', JSON.stringify(o)); toast(`«${r.sent}» botdagi chatingizga yuborildi.`); if (S.tab === 'video') videos(); },
  qzout: () => { S.qz = null; back(); draw(); },
  qzans: async k => { const z = S.qz; z.ans[z.i] = +k; if (z.i < z.qs.length - 1) { z.i++; return quiz(); } const r = await api(z.ai ? 'aiEnd' : 'quizEnd', { id: z.id, ans: z.ans }); S.qz = null; S.me.staff = r.staff;
    if (z.ai) { if (r.pass) S.ai.list.find(x => x.k === z.ai).done = true; buzz(r.pass ? 'success' : 'warning'); toast(r.pass ? `${r.right} / ${r.n}. Dars o‘tildi!` : `${r.right} / ${r.n}. Kamida ${r.need} ta kerak, darsni o‘qib qayta urinib ko‘ring.`); aipage(); return scrollTo(0, 0); }
    if (r.pass) S.ctr.pass = true; buzz(r.pass ? 'success' : 'warning'); toast(r.pass ? `${r.right} / 5. O‘tdingiz!` : `${r.right} / 5. Kamida 4 ta kerak, sahifani o‘qib qayta urinib ko‘ring.`); draw(); },
  podo: k => { S.pd = k; S.form.pa = S.form.pb = ''; podOne(); scrollTo(0, 0); },
  podhide: async k => { S.pod = await api('podHide', { id: S.pd, off: !!k }); buzz('success'); toast(k ? 'Xodimlarga ko‘rinmaydi.' : 'Xodimlarga ochildi.'); podOne(); },
  podout: () => { S.pd = null; draw(); },
  podsend: async () => { S.form.pa = V('p-a'); S.form.pb = V('p-b'); const r = await api('podDone', { id: S.pd, a: S.form.pa, b: S.form.pb }); S.me.staff = r.staff; S.pod = r; buzz('success'); toast(`Rahmat! ${r.pts} ball qo‘shildi.`); podOne(); },
  sopok: async () => { S.me.staff = (await api('sopDone')).staff; buzz('success'); toast('Belgilandi.'); draw(); },
  sopr: async k => { S.sop = await api('sop', { r: k }); draw(); scrollTo(0, 0); },
  shakl: async (k, b) => { b.disabled = true; try { const r = await api('shakl', { k }); buzz('success'); toast('«' + r.sent + '» botdagi chatingizga yuborildi.'); } finally { b.disabled = false; } },
  sup: async k => { S.sop = await api('sup', { r: S.sop.r, v: k === '' ? null : k === '1' }); S.sop.sup = k === '' ? '' : S.sop.sup; if (k) buzz('success'); draw(); if (k === '0') toast('Qo‘shildi: «Supportingiz bo‘lmasa» bo‘limi.'); },
  sopout: () => { S.sop = Object.assign({}, S.sop, { r: '' }); draw(); },
  sopset: async k => { S.sop = await api('sopOpen', { r: S.sop.r, on: !!k }); buzz('success'); toast(k ? 'Kitob xodimlarga ochildi.' : 'Kitob yopildi, faqat Siz ko‘rasiz.'); draw(); },
  les: async k => { S.les = await api('lesson', { b: S.book, n: +k }); if (+k < 100) mem('dars_' + S.book, k); lesson(); },
  lesout: () => { S.les = null; back(); draw(); },
  day: k => { S.day = +k; draw(); },
  task: async (k, b) => { S.me.staff = (await api('task', { k, on: b.getAttribute('aria-pressed') !== 'true' })).staff; const y = scrollY; draw(); scrollTo(0, y); },
  xstart: async () => { const r = await api('examStart'); S.exam = { id: r.id, qs: r.qs, ans: {}, i: 0, end: Date.now() + r.min * 6e4 }; draw(); },
  xans: k => { S.exam.ans[S.exam.i] = +k; if (S.exam.i < S.exam.qs.length - 1) S.exam.i++; examQ(); },
  xgo: k => { S.exam.i += +k; examQ(); },
  xend: async () => { const left = S.exam.qs.length - Object.keys(S.exam.ans).length; if (left && !S.exam.warn) { S.exam.warn = 1; return toast(left + ' ta savol javobsiz. Shunday tugatish uchun yana bosing.'); } await xend(); },
  filter: k => { S.f = k; panel(); },
  vgroup: k => { S.vg = k; draw(); },
  vtopic: k => { S.vt = k; draw(); },
  tseg: k => { S.ts = k; draw(); },
  tbr: k => { S.tb = k; draw(); },
  mate: k => { S.tm = +k; mate(); },
  mateout: () => { S.tm = null; back(); draw(); },
  thx: async k => { S.team = await api('thanks', { id: S.tm, why: k }); buzz('success'); toast('Rahmatingiz yuborildi.'); mate(); },
  mine: () => { S.my = 1; mine(); },
  mineout: () => { S.my = 0; back(); draw(); },
  pictg: () => pic({ src: 'tg' }),
  picdel: () => pic({ del: true }),
  picfile: () => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = () => i.files[0] && run(null, async () => pic({ data: await shrink(i.files[0]) })); i.click(); },
  biosave: async () => { S.me.staff = (await api('bio', { good: V('b-good'), learn: V('b-learn'), like: V('b-like') })).staff; S.team = null; buzz('success'); toast('Saqlandi.'); mine(); },
  br: k => { S.br = k; panel(); },
  brout: () => { S.br = ''; back(); panel(); },
  ps: k => { keep(); S.ps = k; pcard(); },
  rset: (k, b) => { const [i, v] = k.split('-').map(Number); S.rate.s[i] = v; [...b.parentNode.children].forEach((e, n) => e.setAttribute('aria-pressed', n + 1 === v)); },
  rsave: async () => { keep(); if (SK.some((_, i) => !S.rate.s[i])) return toast('Oltita mezonning hammasini baholang.'); await A.upd('rate', { s: S.rate.s, good: S.rate.good, grow: S.rate.grow }, 'Baho saqlandi.'); S.rate = null; pcard(); },
  help: async k => { const [b, n] = HELP[+k]; if (!S.toc) S.toc = await api('toc'); S.who = null; S.br = ''; S.my = 0; S.tab = 'kitob'; S.book = b; tabs(); await A.les(n); },
  step: async (k, b) => { const y = scrollY; S.me.staff = (await api('step', { k, on: b.getAttribute('aria-pressed') !== 'true' })).staff; draw(); scrollTo(0, y); },
  sec: k => { S.sec = k; S.inn = S.yn = null; S.yo = ''; S.sure = ''; S.pf = ''; S.br = ''; panel(); },
  pf: k => { S.sec = 'xodimlar'; S.pf = k; panel(); },
  oq: k => { S.oq = k; const y = scrollY; panel(); scrollTo(0, y); },
  hq: async k => { await A.who(k); S.ps = 'ish'; pcard(); const e = document.querySelector('[data-a=pright]'); if (e) e.scrollIntoView({ block: 'center' }); },
  anto: () => { S.an = { to: V('an-to'), text: V('an-t') }; const y = scrollY; panel(); scrollTo(0, y); },
  ansend: async () => { const to = V('an-to'), text = V('an-t').trim(), y = scrollY; if (text.length < 5) return toast('E’lon matnini yozing.'); if (!S.an.sure || S.an.text !== text || S.an.to !== to) { S.an = { to, text, sure: 1 }; panel(); return scrollTo(0, y); } S.an.sure = 0; const r = await api('announce', { to, text }); S.feed = r; S.an = {}; buzz('success'); toast(`${r.of} kishidan ${r.sent} tasiga yetib bordi.`); panel(); },
  cfadd: async k => { const v = V('cf-' + k).trim(); if (!v) return toast('Nomini yozing.'); await A.cfs(k, S.cfg[k].concat(v)); },
  cfdel: async k => { if (S.ck !== k) { S.ck = k; const y = scrollY; panel(); return scrollTo(0, y); } S.ck = ''; const [n, i] = k.split(':'); await A.cfs(n, S.cfg[n].filter((_, j) => j !== +i)); },
  cfnum: k => A.cfs(k, V('cf-' + k)),
  cfs: async (k, v) => { const r = await api('cfgSet', { k, v }), y = scrollY; S.cfg = r.cfg; S.me.opt = r.opt; S.feed = null; buzz('success'); toast('Saqlandi.'); panel(); scrollTo(0, y); },
  who: async (k, b) => { S.who = await api('person', { tg: k }); S.ps = b && b.dataset.p0 ? b.dataset.p0 : S.pf === 'due' ? 'baho' : 'pasport'; S.rate = null; S.of = null; S.oo = 0; S.md = -1; pcard(); },
  whoout: () => { S.who = null; S.panel = null; back(); panel(); },
  upd: async (a, p, t) => { const y = scrollY; S.who = await api(a, Object.assign({ tg: S.who.tg }, p)); pcard(); if (a === 'pstep') scrollTo(0, y); buzz('success'); if (t) toast(t); },
  pstep: (k, b) => A.upd('pstep', { k, on: b.getAttribute('aria-pressed') !== 'true' }),
  obr: k => { S.sec = 'jamoa'; A.tab('panel'); S.br = k; },
  frole: () => setBr(V('f-role'), 'f-branch'), frole2: () => setBr(V('f-role2'), 'f-branch2'), mrole: () => setBr(V('m-role'), 'm-branch'), erole: () => setBr(V('e-role'), 'e-branch'),
  pedit: () => A.upd('pedit', { branch: V('e-branch'), dept: V('e-dept'), role: V('e-role'), buddy: V('e-buddy'), dept0: V('e-dept0'), role0: V('e-role0') }, 'Saqlandi.'),
  pright: async k => { if (k === S.who.right) return; if (S.who.sure !== k) { S.who.sure = k; return toast(`${S.who.name}: «${RT[k]}» huquqi. Alohida ruxsatlar qaytadan boshlanadi. Tasdiqlash uchun yana bosing.`); } await A.upd('pright', { right: k }, 'Huquq o‘zgardi, xodimga xabar ketdi.'); },
  madd: () => { S.md = -1; return A.upd('pmore', { role: V('m-role'), dept: V('m-dept'), branch: V('m-branch'), until: V('m-until') }, 'Qo‘shildi, xodimga xabar ketdi.'); },
  mext: k => { const m = S.who.more[+k]; return A.upd('pmore', { ext: true, role: m.role, branch: m.branch }, 'Yana 30 kunga uzaytirildi.'); },
  mdel: k => { if (S.md !== +k) { S.md = +k; const e = document.querySelector(`[data-a="mdel"][data-k="${k}"]`); if (e) e.textContent = 'Aniqmi?'; return; } const m = S.who.more[+k]; S.md = -1; return A.upd('pmore', { del: true, role: m.role, branch: m.branch }, 'Olib tashlandi, xodimga xabar ketdi.'); },
  poff: () => A.upd('poff', { why: V('o-why'), last: V('o-last'), note: V('o-note') }, 'Ish topshirish ro‘yxati ochildi.'),
  pend: async () => { const off = S.who.stage === 'off'; if (off && !S.who.sure) { S.who.sure = 1; return toast('Ilovaga kirishi yopiladi, tarixi saqlanadi. Tasdiqlash uchun yana bosing.'); } await A.upd('pend', { force: off }, off ? 'Kirish yopildi.' : 'Tayyor.'); },
  pback: async () => { if (!S.who.sure) { S.who.sure = 1; return toast('Ilova unga qayta ochiladi. Tasdiqlash uchun yana bosing.'); } await A.upd('pback', {}, 'Jamoaga qaytdi.'); },
  tg: k => { const u = 'https://t.me/' + encodeURIComponent(k); TG && TG.openTelegramLink ? TG.openTelegramLink(u) : open(u); },
  copy: async k => { const u = BOT + k; try { await navigator.clipboard.writeText(u); toast('Havola nusxalandi.'); } catch (e) { toast(u); } },
  share: k => { const t = k === 'jamoa' ? 'XMath jamoasi ilovasi. Ochib, bir daqiqada ro‘yxatdan o‘ting:' : 'XMath jamoasiga qo‘shiling: 7 daqiqalik savol-javob, suhbat vaqtini o‘zingiz tanlaysiz.', u = 'https://t.me/share/url?url=' + encodeURIComponent(BOT + k) + '&text=' + encodeURIComponent(t); TG && TG.openTelegramLink ? TG.openTelegramLink(u) : open(u); },
  move: async (k, b) => { const c = S.panel.cands.find(x => x.id === k); S.panel = await api('move', { id: k, from: c.st, no: !!b.dataset.no, note: V('n-' + k), start: V('s-' + k), dept: V('d-' + k) }); buzz('success'); toast(b.dataset.no ? 'Rad etildi, nomzodga xabar ketdi.' : 'Keyingi bosqichga o‘tdi, nomzodga xabar ketdi.'); panel(); },
  puls: async k => { const y = scrollY; S.me.staff = (await api('puls', { k: S.me.staff.puls.k, v: +k })).staff; buzz('success'); toast('Rahmat, javobingiz yozildi.'); draw(); scrollTo(0, y); },
  actog: k => { const a = S.who.ac, i = a.on.indexOf(k), y = scrollY; if (i < 0) a.on.push(k); else a.on.splice(i, 1); pcard(); scrollTo(0, y); },
  acsc: k => { const a = S.who.ac, y = scrollY; a.sc = k; if (k === 'bolim') a.on = a.on.filter(q => q !== 'nomzod'); pcard(); scrollTo(0, y); },
  acsave: async () => { const a = S.who.ac, y = scrollY; await A.upd('pacc', { on: a.on, sc: a.sc }, 'Saqlandi, xodimga xabar ketdi.'); scrollTo(0, y); if (S.panel) S.panel.people.forEach(x => { if (x.tg === S.who.tg) x.xs = ACS.filter(k => S.who.secs.includes(k) !== defs(S.who.right, k)).length; }); },
  pappr: async k => { if (k === S.who.appr) return; await A.upd('pappr', { appr: k }, 'O‘zgardi, xodimga xabar ketdi.'); if (S.panel) S.panel.people.forEach(x => { if (x.tg === S.who.tg) x.appr = S.who.appr; }); },
  zf: k => { const y = scrollY; S.zf = S.zf === k ? '' : k; S.zt = ''; panel(); scrollTo(0, y); },
  zt: k => { const y = scrollY; S.zt = k; panel(); scrollTo(0, y); if (k) $('z-t').focus({ preventScroll: true }); },
  ztsave: async k => { const t = V('z-t').trim(); if (t.length < 5) return toast('Nimaga kelishganingizni qisqa yozing.'); S.panel = await api('talk', { tg: k, note: t }); S.zt = ''; buzz('success'); toast('Saqlandi.'); panel(); },
  member: async (k, b) => { const r = V('mr-' + k), d = await api('member', { tg: k, ok: !b.dataset.no, right: !b.dataset.no && r && r !== 'xodim' ? r : undefined }); buzz('success'); toast(b.dataset.no ? 'Rad etildi.' : 'Tasdiqlandi, unga xabar ketdi.'); S.team = null; if (d.staff) { S.me.staff = d.staff; S.panel = null; return draw(); } S.panel = d; S.feed = null; panel(); },
  link: (k, b) => { if (TG && TG.openLink) { TG.openLink(b.href); return true; } }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.tagName === 'A') { if (b.dataset.v) { const o = seen(); o[b.dataset.v] = 1; mem('korildi', JSON.stringify(o)); } if (A.link('', b)) e.preventDefault(); return; } buzz('tap'); run(b, async () => A[b.dataset.a](b.dataset.k, b)); });
document.addEventListener('change', e => { const c = e.target.dataset && e.target.dataset.c; if (c) A[c](); });
const boot = async () => {
  S.panel = null; S.who = null; S.vid = null; S.exam = null; S.les = null; S.toc = null; S.sop = null; S.ctr = null; S.org = ''; S.qz = null; S.pod = null; S.pd = null; S.book = ''; S.f = ''; S.br = ''; S.team = null; S.tm = null; S.my = 0; S.vg = ''; S.vt = ''; S.sec = 'bugun'; S.feed = null; S.cfg = null; S.oq = ''; S.an = {}; S.inn = S.yn = null; S.yo = S.yf = ''; S.pg = v0 === 'kayfiyat' || v0 === 'favq' || v0 === 'yangi' || v0 === 'ai' ? v0 : ''; S.ai = null; S.al = ''; if (v0 === 'tatil' || v0 === 'zona') S.sec = v0; S.zf = S.zt = ''; v0 = ''; S.sure = ''; S.lf = S.mf = S.of = S.mv = S.hr = S.hf = null; S.oo = 0; S.ts = 'jamoa'; S.ph = {}; back(); S.form = {}; S.day = 0; clearInterval(timer);
  if (!DEMO && !(TG && TG.initData)) { $('tabs').hidden = true; return show(`<div class="hero">${brand}<h1>Telegram ichida oching</h1><p class="mut">Bu ilova XMath Xodimlar boti orqali ishlaydi.</p></div>`); }
  show(`<div class="hero">${brand}<h1>Yuklanmoqda…</h1></div>`);
  try { S.me = await api('me'); S.me.opt.soon = S.me.opt.soon || []; if (fil) S.form.branch = S.me.opt.branches[fil - 1]; S.joy = joy ? S.me.opt.soon[joy - 1] || '' : ''; if (S.joy) S.form.branch = S.joy; draw(); } catch (e) { show(`<div class="hero">${brand}<h1>Ochilmadi</h1><p class="mut">${h(e.message)}</p></div><div class="wrap"><p></p><button data-a="retry">Qayta urinish</button></div>`); }
};
A.retry = boot;
const v = new URLSearchParams(location.search).get('v'); let v0 = v; if (v === 'tatil' || v === 'zona') S.tab = 'panel'; if (['jamoa', 'panel', 'reyting', 'imtihon', 'kitob', 'video'].includes(v)) S.tab = v; else if (v === 'pasport') S.tab = v;
const fil = +new URLSearchParams(location.search).get('f'), joy = +new URLSearchParams(location.search).get('j');
if (TG && TG.initData) { TG.ready(); TG.expand(); document.documentElement.dataset.theme = TG.colorScheme; try { TG.setHeaderColor(TG.colorScheme === 'dark' ? '#0a2a5c' : '#023270'); } catch (e) {} }
if (DEMO) window.BT_APP = { S, A, draw };
window.BT_BOOT = t => { S.tab = t || 'men'; return boot(); };
boot();
}
