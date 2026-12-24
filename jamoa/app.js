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
const S = { me: null, tab: 'men', form: {}, qs: [], ans: {}, i: 0, panel: null, f: '', exam: null, day: 0, les: null, toc: null, book: '', vid: null, vg: '', sec: 'umumiy', who: null, pf: '' };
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
const show = html => { clearInterval(timer); app.innerHTML = '<div class="fade">' + html + '</div>'; scrollTo(0, 0); };
const brand = '<div class="brand"><img src="mark.png" alt=""><span>XMath jamoasi</span></div>';
const opts = (a, v) => '<option value="">Tanlang</option>' + a.map(x => `<option${x === v ? ' selected' : ''}>${h(x)}</option>`).join('');
const I = { video: 'M3 6h12v12H3zM15 10l6-3v10l-6-3', men: 'M4 11l8-7 8 7v9H4z', kitob: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v14', reyting: 'M5 20v-7h4v7M10 20V5h4v15M15 20v-10h4v10', imtihon: 'M6 3h12v18H6zM9 9l2 2 4-4M9 16h6', panel: 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-5 3-7 7-7s7 2 7 7M17 4a4 4 0 010 7M19 14c2 1 3 3 3 6' };

const tabs = () => {
  const m = S.me, n = $('tabs'), s = m && m.staff;
  if (!s) { n.hidden = true; return; }
  const boss = s.right !== 'xodim', list = [['men', 'Men'], ['kitob', 'Darslar'], ['video', 'Videolar'], ['imtihon', 'Imtihon']].concat(boss ? [['panel', 'Boshqaruv']] : [['reyting', 'Reyting']]);
  n.hidden = !!S.exam;
  n.innerHTML = '<div>' + list.map(([k, t]) => `<button data-a="tab" data-k="${k}"${S.tab === k ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>${t}</button>`).join('') + '</div>';
};
const draw = () => {
  const m = S.me; tabs();
  if (m.mode === 'staff') return ({ men: home, kitob: books, video: videos, reyting: top, imtihon: exam, panel: panel }[S.tab] || home)();
  if (m.mode === 'candidate') return cand();
  if (m.mode === 'waiting') return show(`<div class="hero">${brand}<h1>So‘rovingiz yuborildi</h1><p class="mut">${h(m.name)}, tasdiqlangach bot Sizga yozadi.</p></div>`);
  if (m.mode === 'closed') return show(`<div class="hero">${brand}<h1>Kirish yopilgan</h1><p class="mut">Savol bo‘lsa, HR bilan bog‘laning.</p></div>`);
  return S.tab === 'jamoa' ? join() : guest();
};

/* Nomzod */
const guest = () => show(`<div class="hero">${brand}<h1>Kuchli jamoada o‘sing</h1><p class="mut">5 daqiqalik savol-javob. Mos kelsangiz, suhbat vaqtini o‘zingiz tanlaysiz.</p></div>
<div class="wrap"><h2>Qaysi ish Sizga yaqin?</h2><div class="stack">${S.me.opt.open.map(r => `<button class="opt" data-a="role" data-k="${h(r)}">${h(r)}</button>`).join('')}</div>
<h2>Jamoada ishlaysizmi?</h2><p class="mut">Ro‘yxatdan o‘ting, rahbar tasdiqlagach darslar va imtihon ochiladi.</p><button class="ghost" data-a="tab" data-k="jamoa">Ro‘yxatdan o‘tish</button></div>`);
const ask = () => {
  const q = S.qs[S.i], n = S.qs.length;
  show(`<div class="hero"><div class="row"><button class="fix ghost" style="width:auto;min-height:44px" data-a="qback">Orqaga</button><span style="text-align:end">${S.i + 1} / ${n}</span></div><div class="bar" style="margin:16px 0 22px"><i style="width:${(S.i + 1) * 100 / n}%"></i></div><h1 style="font-size:25px;line-height:1.2">${h(q.q)}</h1></div>
<div class="wrap" style="padding-top:20px"><div class="stack">${q.o.map(o => `<button class="opt" data-a="ans" data-k="${o.k}" aria-pressed="${S.ans[q.id] === o.k}">${h(o.t)}</button>`).join('')}</div></div>`);
};
const val = (k, d) => h(S.form[k] || d || '');
const person = () => `<label>Ism va familiya<input id="f-name" autocomplete="name" value="${val('name')}"></label><label>Telefon<input id="f-phone" type="tel" placeholder="90 123 45 67" value="${val('phone')}"></label><label>Tug‘ilgan kun<input id="f-born" type="date" value="${val('born')}"></label><label>Filial<select id="f-branch">${opts(S.me.opt.branches, S.form.branch)}</select></label>`;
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
const join = () => { const o = S.me.opt; show(`<div class="hero">${brand}<h1>Jamoa a’zosi</h1><p class="mut">Bir marta to‘ldirasiz. Tasdiqlangach hammasi ochiladi.</p></div><div class="wrap">${person()}<label>Bo‘lim<select id="f-dept">${opts(o.depts, S.form.dept)}</select></label><label>Lavozim<select id="f-role">${opts(o.roles, S.form.role)}</select></label><label>Ishga kirgan sana<input id="f-start" type="date" value="${val('start')}"></label><p></p><button class="hot" data-a="join">Yuborish</button><p></p><button class="ghost" data-a="tab" data-k="men">Orqaga</button></div>`); };

/* Xodim: daraja — parabola bo‘ylab ko‘tarilish */
const curve = s => {
  const X = i => 14 + i * 72, Y = i => 128 - i * i * 6.6, l = s.level, t = l.next ? (s.pts - l.from) / (l.next - l.from) : 0, p = Math.min(4, l.n - 1 + t);
  const path = to => { let d = ''; for (let k = 0; k <= 40; k++) { const i = to * k / 40; d += (k ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(i).toFixed(1); } return d; };
  const nm = ['Boshlovchi', 'Izlanuvchi', 'Bilimdon', 'Mohir', 'Usta'];
  return `<svg class="curve" viewBox="0 0 320 150" role="img" aria-label="${l.n}-daraja, ${h(l.name)}"><path d="${path(4)}" fill="none" stroke="#ffffff4d" stroke-width="5" stroke-linecap="round"/>${p > 0 ? `<path d="${path(p)}" fill="none" stroke="#ff5a36" stroke-width="5" stroke-linecap="round"/>` : ''}
${nm.map((n, i) => `<circle cx="${X(i)}" cy="${Y(i)}" r="6" fill="${i <= p ? '#fff' : '#5476ac'}"/>`).join('')}<circle cx="${X(p)}" cy="${Y(p)}" r="11" fill="#ff5a36" stroke="#fff" stroke-width="3"/><text x="${X(p) + (p > 2.5 ? -20 : 0)}" y="${Y(p) - 20}" text-anchor="${p > 2.5 ? 'end' : p < .6 ? 'start' : 'middle'}">${h(l.name)}</text>${l.n < 5 ? `<text x="306" y="6" text-anchor="end" style="fill:#b9cdef">Usta</text>` : ''}</svg>`;
};
const home = () => {
  const s = S.me.staff, l = s.level, o = s.onb, d = o ? (S.day || Math.max(1, o.day)) : 0, day = o && o.days.find(x => x.d === d), ex = s.exam, mv = { pre: 'Ish boshlashdan oldin', re: 'Yangi ish joyingiz', off: 'Ish topshirish' }[s.stage];
  show(`<div class="hero"><div class="brand"><img src="mark.png" alt=""><span>${h(s.name.split(' ')[0])}</span></div><div class="row" style="align-items:end"><div><div class="big">${s.pts}</div><span class="mut">ball</span></div>${s.place ? `<div style="text-align:end"><div class="big">${s.place}</div><span class="mut">o‘rin, ${s.total} kishidan</span></div>` : ''}</div>${curve(s)}<small class="mut">${l.next ? `Keyingi darajagacha ${l.next - s.pts} ball` : 'Eng yuqori daraja'}</small></div>
<div class="wrap">${s.stage === 'pre' ? `<h2>Xush kelibsiz!</h2><p>Birinchi ish kuningiz: <b>${dmy(s.start)}</b>, ${h(s.branch)}.</p>` : ''}${mv && s.steps.length ? `<h2>${mv}</h2>${s.steps.map(x => tick('step', x)).join('')}` : ''}${s.buddy ? `<div class="li"><div><small class="mut">Hamrohingiz, savol bo‘lsa birinchi unga yozing</small><h3>${h(s.buddy)}</h3></div></div>` : ''}
${o && s.stage !== 'off' ? `<h2>Birinchi 10 kun</h2><div class="scroll">${o.days.map(x => { const all = x.x.every((_, i) => o.done[x.d + '-' + i]); return `<button class="${x.d === d ? '' : 'ghost'}" data-a="day" data-k="${x.d}"${x.d > o.day ? ' disabled' : ''}>${all ? '✓ ' : ''}${x.d}-kun</button>`; }).join('')}</div><h3 style="margin:12px 0 4px">${h(day.t)}</h3>${o.day < 1 ? `<p class="mut">${dmy(o.start)} kuni boshlanadi.</p>` : day.x.map((t, i) => `<button class="tick" data-a="task" data-k="${d}-${i}" aria-pressed="${!!o.done[d + '-' + i]}"><i>${o.done[d + '-' + i] ? '✓' : ''}</i><span>${h(t)}</span></button>`).join('')}` : ''}
${ex ? `<h2>Navbatdagi imtihon</h2><div class="li"><div><h3>${dmy(ex.date) || 'Sana belgilanmagan'}</h3><span class="mut">${ex.days < 0 ? 'Muddati o‘tgan' : ex.days === 0 ? 'Bugun' : ex.days + ' kun qoldi'}</span></div><button class="fix ghost" style="width:auto" data-a="tab" data-k="imtihon">Ochish</button></div>` : ''}
<h2>Oldindagilar</h2>${s.top.slice(0, 3).map(li).join('') || '<p class="mut">Hali hech kim ball to‘plamagan. Birinchi bo‘ling.</p>'}<p></p><button class="ghost" data-a="tab" data-k="reyting">To‘liq reyting</button></div>`);
};
const tick = (a, x) => `<button class="tick" data-a="${a}" data-k="${h(x.k)}" aria-pressed="${!!x.done}"><i>${x.done ? '✓' : ''}</i><span>${h(x.t)}</span></button>`;
const li = (x, i) => `<div class="li${x.me ? ' me' : ''}"><b class="n">${i + 1}</b><div><h3>${h(x.name)}</h3><small class="mut">${h(x.dept)}</small></div><b>${x.pts}</b></div>`;
const top = () => show(`<div class="hero">${brand}<h1>Jamoa reytingi</h1><p class="mut">Ball dars, test, topshiriq va konspekt uchun beriladi.</p></div><div class="wrap" style="padding-top:12px">${S.me.staff.top.map(li).join('') || '<p class="mut">Hali hech kim ball to‘plamagan. Birinchi dars va testdan keyin reyting shu yerda chiqadi.</p>'}</div>`);
/* Kitob: mundarija va dars matni */
const BK = { sotuv: 'Sotuv kitobi', marketing: 'Marketing kitobi' };
const mem = (k, v) => { try { if (v === undefined) return localStorage.getItem('xm_' + k); localStorage.setItem('xm_' + k, v); } catch (e) { return null; } };
const back = f => { try { TG.BackButton.offClick(S.bk); if (f) { S.bk = f; TG.BackButton.onClick(f); TG.BackButton.show(); } else TG.BackButton.hide(); } catch (e) {} };
const rich = s => h(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const table = t => {
  const [hd, ...rows] = t;
  if (hd.length < 3) return `<table><thead><tr>${hd.map(c => `<th scope="col">${rich(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const k = hd[0] === '№' ? 1 : 0; // uch va undan ko‘p ustun telefonga sig‘maydi: har qator alohida kartochka
  return `<div class="cards">${rows.map(r => `<div><h4>${k && r[0] ? rich(r[0]) + '. ' : ''}${rich(r[k])}</h4>${r.slice(k + 1).map((c, i) => c ? `<p><small>${rich(hd[i + k + 1])}</small>${rich(c)}</p>` : '').join('')}</div>`).join('')}</div>`;
};
const block = b => ({
  h: () => `<h2>${rich(b[1])}</h2>`,
  p: () => `<p>${rich(b[1])}</p>`,
  u: () => `<ul>${b[1].map(x => `<li>${rich(x)}</li>`).join('')}</ul>`,
  o: () => `<ol start="${b[2] || 1}">${b[1].map(x => `<li>${rich(x)}</li>`).join('')}</ol>`,
  t: () => table(b[1]),
  n: () => `<div class="fun">${b[1].map((x, i) => `<div style="width:${100 - i * 60 / b[1].length}%">${h(x)}</div>`).join('')}</div>`,
  v: () => `<a class="vid" href="${h(b[4])}" data-a="link"><i aria-hidden="true">▶</i><span><b>${h(b[1])}</b><small>${h(b[2] || b[3])}</small></span></a>`,
  k: () => `<section class="box ${b[1]}">${b[2] ? `<h3>${h(b[2])}</h3>` : ''}${b[3].map(block).join('')}</section>`
}[b[0]] || (() => ''))();
const books = async () => {
  if (S.les) return lesson();
  const my = { Marketing: 'marketing' }[S.me.staff.dept] || 'sotuv', b = S.book || (S.book = mem('kitob') || my);
  if (!S.toc) { show(`<div class="hero">${brand}<h1>Darslar</h1></div><div class="wrap"><p class="mut">Yuklanmoqda…</p></div>`); try { S.toc = await api('toc'); } catch (e) { return toast(e.message); } if (S.tab !== 'kitob') return; }
  const list = S.toc[b] || [], les = list.filter(x => x[0] < 100), ext = list.filter(x => x[0] > 100), last = +mem('dars_' + b), cur = les.find(x => x[0] === last);
  const row = x => `<button class="les" data-a="les" data-k="${x[0]}"><b class="n">${x[0] < 100 ? x[0] : '+'}</b><span>${h(x[1])}</span></button>`;
  show(`<div class="hero">${brand}<h1>Darslar</h1><p class="mut">${BK[b]}: ${les.length} dars, har darsda matn, video va test.</p></div><div class="wrap" style="padding-top:18px">
<div class="row">${Object.keys(BK).map(k => `<button class="${k === b ? '' : 'ghost'}" data-a="book" data-k="${k}">${k === 'sotuv' ? 'Sotuv' : 'Marketing'}</button>`).join('')}</div>
${cur ? `<h2>To‘xtagan joyingiz</h2>${row(cur)}` : ''}${ext.length ? `<h2>Ish paytida kerak bo‘ladi</h2>${ext.map(row).join('')}` : ''}<h2>Darslar</h2>${les.map(row).join('')}</div>`);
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
const videos = async () => {
  if (!S.vid) { show(`<div class="hero">${brand}<h1>Videolar</h1></div><div class="wrap"><p class="mut">Yuklanmoqda…</p></div>`); try { S.vid = (await api('videos')).list; } catch (e) { return toast(e.message); } if (S.tab !== 'video') return; }
  const g = [...new Set(S.vid.map(x => x.g))], cur = g.includes(S.vg) ? S.vg : g[0], list = S.vid.filter(x => x.g === cur), nm = { sotuv: 'Sotuv', marketing: 'Marketing' };
  show(`<div class="hero">${brand}<h1>Videolar</h1><p class="mut">${S.vid.length} ta video, darslar tartibida.</p></div><div class="wrap" style="padding-top:18px"><div class="scroll">${g.map(k => `<button class="${k === cur ? '' : 'ghost'}" data-a="vgroup" data-k="${h(k)}">${h(nm[k] || k)} · ${S.vid.filter(x => x.g === k).length}</button>`).join('')}</div>
<div class="vids">${list.map(x => { const i = yt(x.u); return `<a class="vcard" href="${h(x.u)}" data-a="link"><span class="th">${i ? `<img loading="lazy" alt="" onerror="this.remove()" src="https://i.ytimg.com/vi/${i}/mqdefault.jpg">` : ''}<i aria-hidden="true">▶</i></span><b>${h(x.t)}</b><small>${x.n && x.n < 100 ? x.n + '-dars. ' : ''}${h(x.s)}</small></a>`; }).join('')}</div></div>`);
};

/* Imtihon */
const exam = () => {
  const e = S.me.staff.exam;
  if (S.exam) return examQ();
  if (!e) return show(`<div class="hero">${brand}<h1>Imtihon</h1><p class="mut">${S.me.staff.right === 'asoschi' ? 'Asoschi imtihon topshirmaydi. Xodimlar bu yerda o‘z lavozimi bo‘yicha topshiradi.' : 'Lavozimingiz savollari hali kiritilmagan.'}</p></div>`);
  const open = e.days === null || e.days <= 7;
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
<p><b>${ST[c.st]}</b>${c.slot ? ' · ' + dmy(c.slot).slice(0, 5) + ', ' + h(c.slot.slice(11)) : ''}</p><p>${c.age} yosh · ${h(c.phone)}${c.user ? ' · @' + h(c.user) : ''}</p><p>${h(c.about)}</p>${c.note ? `<p class="mut" style="white-space:pre-line">${h(c.note)}</p>` : ''}
<details><summary><div>Savol-javoblari</div></summary><div>${c.ans.map(a => `<p><small class="mut">${h(a.q)}</small><br>${h(a.a)}</p>`).join('')}</div></details>
${c.next ? `${c.next === 'qabul' ? `<label>Ish boshlaydigan kun<input type="date" id="s-${h(c.id)}"></label><label>Bo‘lim<select id="d-${h(c.id)}">${opts(S.me.opt.depts)}</select></label>` : ''}<label>Izoh<input id="n-${h(c.id)}" placeholder="Rad etilsa, sababi shart"></label><p></p><div class="row"><button class="ghost" data-a="move" data-k="${h(c.id)}" data-no="1">Rad etish</button><button data-a="move" data-k="${h(c.id)}">${{ suhbat: 'Suhbatga', menejer: 'Menejerga', asoschi: 'Asoschiga', qabul: 'Ishga qabul' }[c.next]}</button></div>` : ''}</div></details>`).join('') || '<p class="mut">Bu bosqichda nomzod yo‘q.</p>'}`;
};
/* Boshqaruv: analitika, xodimlar, nomzodlar, taklif */
const SG = { pre: 'Preboarding', onb: 'Birinchi 10 kun', adapt: 'Sinov davri', re: 'Yangi joyga o‘tish', off: 'Ketyapti', team: 'Jamoada', gone: 'Ketgan' };
const RT = { xodim: 'Xodim', menejer: 'Filial rahbari', hr: 'Bosh rahbar', asoschi: 'Asoschi' };
const RD = { xodim: 'Faqat o‘z sahifasi, darslar, videolar va imtihon.', menejer: 'O‘z filialidagi xodimlar va nomzodlarni ko‘radi, vazifalarni belgilaydi.', hr: 'Hamma filial: xodimlar, nomzodlar, tasdiqlash va o‘zgartirish. Ishga qabulning yakuniy qarori Sizda qoladi.' };
const QR = { ish: 'fe07fa3fc11be1106eab3e4bb75a73f5dbac520aec157f6507faaaaafe01364900be3f46be4c485edbe7944b12831053c1cefb0348d0635e572cd9015bf4b9bd3decefa457dcecef74bbe69c729ec29b2f0bf86c89fcde46f92916cd36b11559aa0f2f9bdd4efc805047457f93496ad05bf0f1dba8734fc5d5fc7076eaa1dcc904717a5cfede57d10', jamoa: 'fe97fe3fc16e54d06e98526bb75773b5dba364caec1112d507faaaaafe01109100b73af125a8085edbda82907f3c03e55aac6e8348d00f45269bd9af8298d9dd3cec1e9d3a6a4e7dafd66282729ec00882bd25f992916f09b929145e0b07cea93560989bb34efd804ff1c63fac24ea1058f0f1dba1059fadd721c6aeebe9dcc9046fa331fe95e16a0', ish_1: 'fe97fe3fc16e54d06e80526bb75b73a5dba364c2ec1192d507faaaaafe01109100b73af125e8285edbea8a907f3d0be55aace08340d183452e9b5b8f8098b8dd3dec1f8d3a6a0a7fafd66092f29ed00042bd247132916ca42929141a2b07ceea356298bab34efd804ff1c63fad24ea105c30f1dba1859fadd721c6aeebe9dcc9045fa131fe85e10a0', ish_2: 'fe74703fc12f91d06e9f4e8bb741fd95dba323daec164ea507faaaaafe00c78d0096b680d00a8666385bcd8c0efb97949db366bba3584d995f5cc9de478513f5de62da814bad162e68ca2caa9110e714337a3ca6958d198c5aa72f0c5ac0d298c27ee98250c0fd007c36c67f8338abd05f3ed13ba2a28fddd4bdb76ae847e42b0488bd40fe8990cd0' }, BOT = 'https://t.me/XMATH_Onboarding_bot?start=';
const qr = k => { let d = ''; const n = 33, x = QR[k]; for (let i = 0; i < n * n; i++) if (parseInt(x[i >> 2], 16) >> (3 - i % 4) & 1) d += `M${i % n} ${Math.floor(i / n)}h1v1h-1z`; return `<svg class="qr" viewBox="-3 -3 39 39" role="img" aria-label="QR kod"><path d="M-3-3h39v39h-39z" fill="#fff"/><path d="${d}" fill="#023270" shape-rendering="crispEdges"/></svg>`; };
const bars = (a, max) => a.map(([t, n, k]) => `<${k ? `button data-a="pf" data-k="${h(k)}"` : 'div'} class="br"><span>${h(t)}</span><b>${n}</b><i style="width:${max ? Math.max(n * 100 / max, n ? 2 : 0) : 0}%"></i></${k ? 'button' : 'div'}>`).join('');
const none = v => v === null || v === undefined ? '—' : v;
const panel = async () => {
  if (!S.panel) { show(`<div class="hero">${brand}<h1>Boshqaruv</h1></div><div class="wrap"><p class="mut">Yuklanmoqda…</p></div>`); try { S.panel = await api('panel'); } catch (e) { return toast(e.message); } if (S.tab !== 'panel') return; }
  if (S.who) return pcard();
  const p = S.panel, need = p.cands.filter(c => c.next).length + p.wait.length, risk = p.people.filter(x => x.risk.length).length;
  const sec = [['umumiy', 'Analitika'], ['xodimlar', 'Xodimlar'], ['nomzod', 'Nomzodlar' + (need ? ' · ' + need : '')], ['taklif', 'Yangi odam']];
  show(`<div class="hero">${brand}<h1>Boshqaruv</h1><div class="kpi"><div><b>${p.stats.on}</b><small>xodim</small></div><div><b>${need}</b><small>qaror kutyapti</small></div><div><b>${risk}</b><small>e’tibor kerak</small></div></div></div>
<div class="wrap" style="padding-top:18px"><div class="seg">${sec.map(([k, t]) => `<button class="${S.sec === k ? '' : 'ghost'}" data-a="sec" data-k="${k}">${t}</button>`).join('')}</div>${({ umumiy: stats, xodimlar: people, nomzod: queue, taklif: invite }[S.sec] || stats)()}</div>`);
  const f = $('pq'), flat = t => t.toLowerCase().replace(/[‘’ʻʼ'`]/g, '');
  if (f) f.addEventListener('input', () => document.querySelectorAll('#plist .les').forEach(e => { e.hidden = !flat(e.textContent).includes(flat(f.value.trim())); }));
};
const waits = () => S.panel.wait.length ? `<h2>Ro‘yxatdan o‘tganlar tasdiq kutyapti</h2>${S.panel.wait.map(w => `<div class="li"><div><h3>${h(w.name)}</h3><small class="mut">${h(w.role)} · ${h(w.branch)}<br>${h(w.phone)} · ishga kirgan: ${dmy(w.start)}</small></div></div>${S.panel.right === 'menejer' ? '' : `<div class="row" style="padding:10px 0"><button class="ghost" data-a="member" data-k="${h(w.tg)}" data-no="1">Rad etish</button><button data-a="member" data-k="${h(w.tg)}">Tasdiqlash</button></div>`}`).join('')}` : '';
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
const pli = x => `<button class="les" data-a="who" data-k="${h(x.tg)}"><span>${h(x.name)}<small class="mut">${h(x.role)} · ${h(x.branch)}</small>${x.risk.length ? `<small class="warn">${h(x.risk.join(', '))}</small>` : ''}</span><em class="tag${x.stage === 'off' ? ' hot' : ''}">${SG[x.stage]}</em></button>`;
const people = () => {
  const p = S.panel, f = S.pf, all = p.people, n = k => all.filter(x => k === 'risk' ? x.risk.length : x.stage === k).length, list = all.filter(x => !f ? x.stage !== 'gone' : f === 'risk' ? x.risk.length : x.stage === f);
  return `<div class="scroll" style="margin-top:12px"><button class="${f ? 'ghost' : ''}" data-a="pf" data-k="">Hammasi · ${all.filter(x => x.stage !== 'gone').length}</button>${['risk'].concat(Object.keys(SG)).filter(n).map(k => `<button class="${f === k ? '' : 'ghost'}" data-a="pf" data-k="${k}">${k === 'risk' ? 'E’tibor kerak' : SG[k]} · ${n(k)}</button>`).join('')}</div>
${all.length > 6 ? '<label>Qidirish<input id="pq" type="search" placeholder="Ism, lavozim yoki filial"></label>' : ''}<div id="plist">${list.map(pli).join('') || '<p class="mut">Hozircha hech kim yo‘q. «Yangi odam» bo‘limidan havola yuboring.</p>'}</div>`;
};
const invite = () => {
  const br = S.me.opt.branches, one = (k, t, d) => `<section class="inv">${qr(k)}<div><h3>${h(t)}</h3><p class="mut">${h(d)}</p></div><div class="row"><button class="ghost" data-a="copy" data-k="${k}">Nusxalash</button><button data-a="share" data-k="${k}">Yuborish</button></div></section>`;
  return `<h2>Hozirgi xodim</h2>${one('jamoa', 'Jamoa a’zosi o‘zini kiritadi', 'Ism, telefon, filial, lavozim va ishga kirgan kunini yozadi. Siz tasdiqlagach ilova ochiladi.')}
<h2>Ishga kirmoqchi bo‘lgan odam</h2>${one('ish', 'Nomzod o‘zi ariza beradi', '5 daqiqalik savol-javob, keyin suhbat vaqtini o‘zi tanlaydi.')}${br.slice(0, 2).map((b, i) => one('ish_' + (i + 1), b, 'Shu filial eshigiga yoki e’loniga: filiali tanlangan holda ochiladi.')).join('')}`;
};
const pcard = () => {
  const x = S.who, c = x.can, o = S.me.opt, stp = x.steps.filter(s => s.who === 'rahbar'), own = x.steps.filter(s => s.who === 'xodim'), today = new Date(Date.now() + 18e6).toISOString().slice(0, 10), left = x.steps.filter(s => !s.done && (x.stage === 're' || s.who === 'rahbar')).length;
  back(A.whoout);
  const st = s => c.step ? `<button class="tick" data-a="pstep" data-k="${h(s.k)}" aria-pressed="${!!s.done}"><i>${s.done ? '✓' : ''}</i><span>${h(s.t)}<small class="${!s.done && s.due < today ? 'warn' : 'mut'}">${s.done ? dmy(s.done) + ' bajarildi' : dmy(s.due) + (s.due < today ? ', kechikdi' : ' gacha')}</small></span></button>` : `<p>${s.done ? '✓ ' : ''}${h(s.t)}</p>`;
  show(`<div class="hero"><button class="ghost up" data-a="whoout">Xodimlar</button><h1 style="font-size:28px">${h(x.name)}</h1><p class="mut">${h(x.role)} · ${h(x.dept)}${x.branch ? ' · ' + h(x.branch) : ''}</p><p><span class="tag" style="color:var(--ink)">${SG[x.stage]}</span>${x.right !== 'xodim' ? ` <span class="tag hot">${RT[x.right]}</span>` : ''}</p><div class="kpi"><div><b>${x.pts}</b><small>ball</small></div><div><b>${x.exams[0] ? x.exams[0].pct + '%' : '—'}</b><small>oxirgi imtihon</small></div><div><b>${x.day === null || x.day < 1 ? '—' : x.day}</b><small>kundan beri jamoada</small></div></div></div>
<div class="wrap">${x.risk.length ? `<div class="box xato"><h3>E’tibor kerak</h3><p>${h(x.risk.join(', '))}</p></div>` : ''}
${stp.length ? `<h2>${{ pre: 'Ish boshlashdan oldin', re: 'Yangi joyga o‘tish', off: 'Ish topshirish' }[x.stage] || 'Kirishish yo‘li'}</h2>${x.stage === 'off' ? `<p class="mut">Oxirgi ish kuni: ${dmy(x.lastDay)}</p>` : ''}${stp.map(st).join('')}${own.length ? `<h3 style="margin-top:18px">Xodimning o‘z qadamlari</h3>${own.map(s => `<p class="${s.done ? '' : 'mut'}">${s.done ? '✓' : '○'} ${h(s.t)}</p>`).join('')}` : ''}${c.end && (x.stage === 'off' || x.stage === 're') ? `<p></p><button class="hot" data-a="pend"${left && !(x.stage === 'off' && c.fire) ? ' disabled' : ''}>${x.stage === 're' ? 'O‘tish tugadi' : 'Kirishni yopish'}${left ? ` · ${left} ta qoldi` : ''}</button>` : ''}` : ''}
<h2>O‘qishi</h2>${x.onb ? bars([['Birinchi 10 kun vazifalari', x.onb.done + ' / ' + x.onb.n]], 0).replace('width:0%', `width:${x.onb.n ? x.onb.done * 100 / x.onb.n : 0}%`) : ''}${x.books.map(b => `<div class="br"><span>${BK[b.b]}</span><b>${b.ok} / ${b.n}</b><i style="width:${b.n ? b.ok * 100 / b.n : 0}%"></i></div>`).join('') || '<p class="mut">Kitob saytidagi hisobi hali ulanmagan. U yerda ham shu ism-familiya bilan ro‘yxatdan o‘tishi kerak.</p>'}${x.last === null ? '' : `<p class="mut">Oxirgi marta ${x.last ? x.last + ' kun oldin' : 'bugun'} o‘qigan.</p>`}
<h2>Imtihonlari</h2>${x.exams.map(e => `<div class="li"><div>${dmy(e.day)}</div><b>${e.pct}%</b><span class="tag${e.ok ? '' : ' hot'}">${e.ok ? 'O‘tdi' : 'O‘tmadi'}</span></div>`).join('') || '<p class="mut">Hali topshirmagan.</p>'}${x.exam && x.stage !== 'gone' ? `<p class="mut">Keyingisi: ${dmy(x.exam)}</p>` : ''}
<h2>Ma’lumoti</h2><div class="li"><div><small class="mut">Telefon</small><h3>${x.phone ? `<a href="tel:${h(x.phone)}">${h(x.phone)}</a>` : '—'}</h3></div>${x.user ? `<button class="fix ghost" style="width:auto" data-a="tg" data-k="${h(x.user)}">Yozish</button>` : ''}</div><div class="li"><div><small class="mut">Tug‘ilgan kun</small><h3>${dmy(x.born) || '—'}</h3></div><div><small class="mut">Ishga kirgan</small><h3>${dmy(x.start) || '—'}</h3></div></div>${x.buddy ? `<div class="li"><div><small class="mut">Hamrohi</small><h3>${h(x.buddy)}</h3></div></div>` : ''}
${c.right ? `<h2>Ilovadagi huquqi</h2><div class="stack">${['xodim', 'menejer', 'hr'].map(k => `<button class="opt" data-a="pright" data-k="${k}" aria-pressed="${x.right === k}"><b>${RT[k]}</b><small>${RD[k]}</small></button>`).join('')}</div>` : ''}
${c.edit ? `<details><summary><div><h3>Lavozim, filial yoki hamrohni o‘zgartirish</h3></div></summary><div><label>Filial<select id="e-branch">${opts(o.branches, x.branch)}</select></label><label>Bo‘lim<select id="e-dept">${opts(o.depts, x.dept)}</select></label><label>Lavozim<select id="e-role">${opts(o.roles, x.role)}</select></label><label>Hamrohi<select id="e-buddy">${opts(S.panel.people.filter(y => y.tg !== x.tg && y.stage !== 'gone').map(y => y.name), x.buddy)}</select></label><p class="mut">Lavozim yoki filial o‘zgarsa, yangi joyga o‘tish ro‘yxati o‘zi ochiladi.</p><button data-a="pedit">Saqlash</button></div></details>` : ''}
${c.off ? `<details><summary><div><h3>Ishdan ketish</h3></div></summary><div><label>Sababi<select id="o-why"><option value="oz">O‘zi ketyapti</option>${c.fire ? '<option value="qaror">Markaz qarori</option>' : ''}</select></label><label>Oxirgi ish kuni<input type="date" id="o-last" min="${today}"></label><label>Izoh<textarea id="o-note" rows="3" placeholder="Xodimga ko‘rinmaydi"></textarea></label>${c.fire ? '<p class="mut">«Markaz qarori» tanlansa, xodimga xabar bormaydi. Avval o‘zingiz gaplashasiz, suhbat belgilangach ro‘yxat unga ko‘rinadi.</p>' : ''}<button class="ghost" data-a="poff">Ish topshirishni boshlash</button></div></details>` : ''}
${c.back ? '<p></p><button data-a="pback">Jamoaga qaytarish</button>' : ''}
${x.log.length ? `<h2>Tarixi</h2>${x.log.map(l => `<div class="li"><div><h3 style="font-size:15px">${h(l.t)}</h3><small class="mut">${dmy(l.day)} · ${h(l.by)}${l.note ? '<br>' + h(l.note) : ''}</small></div></div>`).join('')}` : ''}</div>`);
};

const grab = () => ['name', 'phone', 'born', 'branch', 'about', 'dept', 'role', 'start'].forEach(k => { const e = $('f-' + k); if (e) S.form[k] = e.value; });
const V = id => ($(id) || {}).value || '';
const A = {
  tab: k => { S.tab = k; S.les = null; S.who = null; back(); if (k === 'panel') S.panel = null; draw(); },
  role: async k => { S.form.role = k; S.qs = (await api('questions', { role: k })).qs; S.ans = {}; S.i = 0; ask(); },
  ans: k => { S.ans[S.qs[S.i].id] = +k; if (++S.i < S.qs.length) ask(); else { S.i--; apply(); } },
  qback: () => { if (S.i) { S.i--; ask(); } else guest(); },
  send: async () => { grab(); S.form.agree = $('f-agree').checked; S.me = await api('apply', Object.assign({ ans: S.ans }, S.form)); buzz('success'); draw(); },
  again: () => { S.me.mode = 'guest'; S.tab = 'men'; draw(); },
  slot: async k => { S.me = await api('slot', { slot: k }); buzz('success'); draw(); },
  join: async () => { grab(); S.me = await api('join', S.form); draw(); },
  book: k => { S.book = k; mem('kitob', k); draw(); },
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
  step: async (k, b) => { const y = scrollY; S.me.staff = (await api('step', { k, on: b.getAttribute('aria-pressed') !== 'true' })).staff; draw(); scrollTo(0, y); },
  sec: k => { S.sec = k; S.pf = ''; panel(); },
  pf: k => { S.sec = 'xodimlar'; S.pf = k; panel(); },
  who: async k => { S.who = await api('person', { tg: k }); pcard(); },
  whoout: () => { S.who = null; S.panel = null; back(); panel(); },
  upd: async (a, p, t) => { const y = scrollY; S.who = await api(a, Object.assign({ tg: S.who.tg }, p)); pcard(); if (a === 'pstep') scrollTo(0, y); buzz('success'); if (t) toast(t); },
  pstep: (k, b) => A.upd('pstep', { k, on: b.getAttribute('aria-pressed') !== 'true' }),
  pedit: () => A.upd('pedit', { branch: V('e-branch'), dept: V('e-dept'), role: V('e-role'), buddy: V('e-buddy') }, 'Saqlandi.'),
  pright: async k => { if (k === S.who.right) return; if (S.who.sure !== k) { S.who.sure = k; return toast(`${S.who.name}: «${RT[k]}» huquqi. Tasdiqlash uchun yana bosing.`); } await A.upd('pright', { right: k }, 'Huquq o‘zgardi, xodimga xabar ketdi.'); },
  poff: () => A.upd('poff', { why: V('o-why'), last: V('o-last'), note: V('o-note') }, 'Ish topshirish ro‘yxati ochildi.'),
  pend: async () => { const off = S.who.stage === 'off'; if (off && !S.who.sure) { S.who.sure = 1; return toast('Ilovaga kirishi yopiladi, tarixi saqlanadi. Tasdiqlash uchun yana bosing.'); } await A.upd('pend', { force: off }, off ? 'Kirish yopildi.' : 'Tayyor.'); },
  pback: async () => { if (!S.who.sure) { S.who.sure = 1; return toast('Ilova unga qayta ochiladi. Tasdiqlash uchun yana bosing.'); } await A.upd('pback', {}, 'Jamoaga qaytdi.'); },
  tg: k => { const u = 'https://t.me/' + encodeURIComponent(k); TG && TG.openTelegramLink ? TG.openTelegramLink(u) : open(u); },
  copy: async k => { const u = BOT + k; try { await navigator.clipboard.writeText(u); toast('Havola nusxalandi.'); } catch (e) { toast(u); } },
  share: k => { const t = k === 'jamoa' ? 'XMath jamoasi ilovasi. Ochib, bir daqiqada ro‘yxatdan o‘ting:' : 'XMath jamoasiga qo‘shiling: 5 daqiqalik savol-javob, suhbat vaqtini o‘zingiz tanlaysiz.', u = 'https://t.me/share/url?url=' + encodeURIComponent(BOT + k) + '&text=' + encodeURIComponent(t); TG && TG.openTelegramLink ? TG.openTelegramLink(u) : open(u); },
  move: async (k, b) => { const c = S.panel.cands.find(x => x.id === k); S.panel = await api('move', { id: k, from: c.st, no: !!b.dataset.no, note: V('n-' + k), start: V('s-' + k), dept: V('d-' + k) }); buzz('success'); toast(b.dataset.no ? 'Rad etildi, nomzodga xabar ketdi.' : 'Keyingi bosqichga o‘tdi, nomzodga xabar ketdi.'); panel(); },
  member: async (k, b) => { S.panel = await api('member', { tg: k, ok: !b.dataset.no }); panel(); },
  link: (k, b) => { if (TG && TG.openLink) { TG.openLink(b.href); return true; } }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b) return; if (b.tagName === 'A') { if (A.link('', b)) e.preventDefault(); return; } buzz('tap'); run(b, async () => A[b.dataset.a](b.dataset.k, b)); });
const boot = async () => {
  S.panel = null; S.who = null; S.vid = null; S.exam = null; S.les = null; S.toc = null; S.f = ''; back(); S.form = {}; S.day = 0; clearInterval(timer);
  if (!DEMO && !(TG && TG.initData)) { $('tabs').hidden = true; return show(`<div class="hero">${brand}<h1>Telegram ichida oching</h1><p class="mut">Bu ilova XMath Xodimlar boti orqali ishlaydi.</p></div>`); }
  show(`<div class="hero">${brand}<h1>Yuklanmoqda…</h1></div>`);
  try { S.me = await api('me'); if (fil) S.form.branch = S.me.opt.branches[fil - 1]; draw(); } catch (e) { show(`<div class="hero">${brand}<h1>Ochilmadi</h1><p class="mut">${h(e.message)}</p></div><div class="wrap"><p></p><button data-a="retry">Qayta urinish</button></div>`); }
};
A.retry = boot;
const v = new URLSearchParams(location.search).get('v'); if (['jamoa', 'panel', 'reyting', 'imtihon', 'kitob', 'video'].includes(v)) S.tab = v;
const fil = +new URLSearchParams(location.search).get('f');
if (TG && TG.initData) { TG.ready(); TG.expand(); document.documentElement.dataset.theme = TG.colorScheme; try { TG.setHeaderColor(TG.colorScheme === 'dark' ? '#0a2a5c' : '#023270'); } catch (e) {} }
window.BT_BOOT = t => { S.tab = t || 'men'; boot(); };
boot();
}
