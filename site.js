// ===== Settings: change these two before publishing =====
const CONFIG = {
  brand: 'الصيانة المتنقلة',   // working name until you pick one
  whatsapp: ''                 // e.g. '9665XXXXXXXX'. Empty = draft mode: the form shows the message instead of sending it
};
// ========================================================
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { van, person, yard } = ART, { tick, drop, phone, msg, tpl, album, chip, photo, bdi } = UI, still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const fmt = (n) => Math.round(n).toLocaleString('en');
$$('[data-brand]').forEach((e) => (e.textContent = CONFIG.brand)); $('#logo').innerHTML = drop;

// ---- hero: the van passes the parked buses, and each tag turns from "due" to "done"
(() => {
  const W = 1920, c = ART.co, g = (x, y, s, h, id) => `<g ${id ? `id="${id}"` : ''} transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
  // [drawing, x, scale, width, height]
  const B = [[c.pickup(), 40, .95, 390, 148], [c.sedan(), 470, .95, 345, 118], [c.truck(), 860, .88, 460, 218], [c.bus({ num: '23' }), 1325, .9, 610, 214]].map(([h, x, s, w, t]) => ({ h, x, s, cx: x + w * s / 2, ty: 372 - t * s - 50 }));
  const tag = (v) => `<g transform="translate(${v.cx} ${v.ty})"><g class="tg" data-x="${v.cx}"><rect x="-90" y="-34" width="180" height="58" rx="14" fill="#c23a27"/><path d="M-13 23h26l-13 15z" fill="#c23a27"/><text y="7" text-anchor="middle" font-family="Readex Pro" font-weight="600" font-size="26" fill="#fff"></text></g></g>`;
  const el = $('#yard'), small = innerWidth < 860;
  el.innerHTML = `<svg viewBox="${small ? '440 0 860 600' : `0 0 ${W} 600`}" preserveAspectRatio="xMidYMax slice"><g transform="translate(0 -290)">${yard(W, 890, 640, { id: 'hero', palms: [0.03, 0.35, 0.675, 0.985] }).replace(/<rect width="1920" height="640" fill="url\(#heros\)"\/><circle[^>]*>/, '')}</g>${B.map((v) => g(v.x, 372, v.s, v.h) + tag(v)).join('')}${g(W, 545, 1.18, van(), 'hv')}</svg>`;
  const hv = $('#hv'), wh = $$('.whl', hv), tg = $$('.tg', el);
  const set = (t, done) => { if (t.dataset.d === String(done)) return; t.dataset.d = done; $('rect', t).setAttribute('fill', done ? '#177a4c' : '#c23a27'); $('path', t).setAttribute('fill', done ? '#177a4c' : '#c23a27'); $('text', t).textContent = done ? 'تم' : 'جاه موعده'; };
  const draw = (x) => { hv.setAttribute('transform', `translate(${x} 545) scale(1.18)`); wh.forEach((w) => w.setAttribute('transform', `rotate(${x * 1.5})`)); tg.forEach((t) => set(t, x + 230 < +t.dataset.x)); };
  if (still) return draw(780);
  // stops beside each bus, then leaves; loops
  const K = [[0, 2000]]; let kt = 0; B.slice().reverse().forEach((v) => { kt += 2; K.push([kt, v.cx - 282]); kt += 1.3; K.push([kt, v.cx - 282]); }); K.push([kt + 1.8, -600], [kt + 5, -600]); const END = kt + 5; let t0, on = true;
  new IntersectionObserver((e) => { on = e[0].isIntersecting; if (on) requestAnimationFrame(step); }).observe(el);
  let queued = false; function step(ts) { if (queued) return; queued = true; requestAnimationFrame(loop); }
  function loop(ts) { if (!on) { queued = false; return; } t0 = t0 ?? ts; const t = ((ts - t0) / 1000) % END; let i = K.findIndex((k) => k[0] > t) - 1; const [a, x] = K[i], [b, y] = K[i + 1]; let p = (t - a) / (b - a); p = p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2; draw(x + (y - x) * p); requestAnimationFrame(loop); }
})();

// ---- the calls a coordinator makes today
(() => {
  const I = { p: 'M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2z', c: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4', d: 'M6 3h9l4 4v14H6zM9 12h7M9 16h7', w: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2' };
  $('#steps').innerHTML = [['d', 'تتابع ممشى كل سيارة وتعرف مين جاه موعدها'], ['p', 'تتصل بالسواق وتدوّر وقت يناسبه'], ['p', 'تتصل بالورشة وتحجز'], ['c', 'تدبّر سيارة بديلة لين ترجع'], ['w', 'تنتظر، والسيارة واقفة بالدور'], ['p', 'ترد على الورشة وتوافق على السعر'], ['d', 'تلاحق الفاتورة وتطابقها'], ['d', 'تسجّل الممشى والتكلفة في الجدول']].map(([i, t]) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${I[i]}"/></svg><span>${t}</span></li>`).join('');
  const li = $$('#steps li'); new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); li.forEach((l, i) => setTimeout(() => l.classList.add('x'), still ? 0 : 1600 + i * 280)); }, { threshold: .55 }).observe($('#steps'));
})();

// ---- live phone
(() => {
  const el = $('#demo'); let T = [], mode = 'ask', asked = false;
  el.innerHTML = phone(CONFIG.brand, 'حساب تجاري', ''); const body = $('.ph-b', el);
  const clock = (t) => ($('.sb b', el).textContent = t), add = (h, t) => { body.insertAdjacentHTML('beforeend', h); if (t) clock(t); }, after = (s, f) => T.push(setTimeout(f, still ? 0 : s * 1000));
  const Q = [CONFIG.brand, 'وصل بيك أب 12، رمز الزيارة V-2047'];
  const info = (btn) => tpl({ img: photo('car', 'بيك أب أبيض عليه اسم الشركة'), html: `<b>وصل بيك أب 12</b><br>السواق: أبو فهد<br>اللوحة: ح ر ص ${bdi('4182')}<br>الممشى: ${bdi('84,960')} كم<br>رمز الزيارة: ${bdi('V-2047')}<br><br>الشغل: زيت وفلتر زيت<br>السعر: <b>290 ريال</b>${btn ? '' : '<br><br>السعر ضمن الاتفاق، وبدينا الشغل.'}`, time: '6:42', btns: btn ? [['yes', 'موافق، ابدوا'], ['ask', 'عندي سؤال']] : [] });
  const finish = () => {
    if (mode === 'ask') after(1, () => add(msg('تمام، بدينا الشغل على بيك أب 12.', { time: '6:44' }), '6:44'));
    after(mode === 'ask' ? 3 : 2.6, () => add(album([['old', 'الفلتر القديم'], ['new', 'الفلتر الجديد'], ['odo', 'العداد'], ['car', 'السيارة بعد الشغل']], `<b>خلص بيك أب 12</b><br>تغيّر الزيت والفلتر، والفحص سليم.<br>الموعد الجاي عند ${bdi('89,960')} كم.`, { time: '7:10' }), '7:10'));
  };
  function run() { T.forEach(clearTimeout); T = []; asked = false; clock('6:42'); body.innerHTML = chip('اليوم'); after(.5, () => { add(info(mode === 'ask')); if (mode === 'tell') finish(); }); }
  body.addEventListener('click', (e) => {
    const b = e.target.closest('.wb'); if (!b || b.disabled) return;
    if (b.classList.contains('yes')) { $$('.wb', body).forEach((x) => (x.disabled = true)); add(msg('موافق، ابدوا', { me: 1, time: '6:43', quote: Q })); finish(); }
    else if (!asked) { asked = true; b.disabled = true; add(msg('وش نوع الزيت؟', { me: 1, time: '6:42', quote: Q })); after(1.4, () => add(tpl({ html: 'نفس النوع المتفق عليه لبيك أباتكم. نبدا؟', time: '6:43', btns: [['yes', 'موافق، ابدوا']] }))); }
  });
  $$('[name=mode]').forEach((r) => r.addEventListener('change', () => { mode = r.value; run(); })); $('#again').onclick = run;
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); run(); } }, { threshold: .3 }).observe(el);
})();

// ---- before / after photos (photos only: see research_notes/Body cameras)
(() => {
  const filt = (a, b, c) => `<rect width="240" height="180" fill="${c}"/><ellipse cx="120" cy="154" rx="62" ry="9" fill="#0d2b2c" opacity=".18"/><rect x="72" y="30" width="96" height="122" rx="12" fill="${a}"/><rect x="72" y="30" width="96" height="16" rx="8" fill="${b}"/><rect x="72" y="136" width="96" height="16" rx="8" fill="${b}"/>${[86, 100, 114, 128, 142, 156].map((x) => `<path d="M${x} 52V130" stroke="${b}" stroke-width="5"/>`).join('')}`;
  const dip = (oil, h, drip) => `<rect width="240" height="180" fill="#dfe9e6"/><path d="M-10 118 Q70 92 130 112 T250 104 V190 H-10z" fill="#f7faf9"/><g transform="rotate(-9 120 84)"><rect x="-20" y="76" width="250" height="13" rx="5" fill="#b7c4c4"/><rect x="${212 - h}" y="76" width="${h + 18}" height="13" rx="5" fill="${oil}"/><path d="M112 70v25M178 70v25" stroke="#0d2b2c" stroke-width="4"/></g>${drip}`;
  const cap = (on) => `<rect width="240" height="180" fill="#34444a"/><path d="M0 128h240v52H0z" fill="#27353a"/><path d="M22 28h196v78H22z" fill="#4b5d63"/><path d="M36 44h168M36 60h168M36 76h168" stroke="#5f7379" stroke-width="7"/><circle cx="120" cy="114" r="46" fill="#1b2224"/><circle cx="120" cy="114" r="34" fill="${on ? '#f6b913' : '#070b0c'}"/>${on ? '<path d="M90 114h60" stroke="#9a6b00" stroke-width="11" stroke-linecap="round"/>' : '<circle cx="120" cy="114" r="34" fill="none" stroke="#526469" stroke-width="4"/>'}<path d="M170 150q22 4 34-10" stroke="${on ? '#34444a' : '#15100b'}" stroke-width="9" fill="none" stroke-linecap="round" opacity="${on ? 0 : .8}"/>`;
  const D = [['فلتر الزيت', filt('#4a3a2c', '#241b14', '#e3ddcf'), '6:51', filt('#f6b913', '#dc9a06', '#dcebe7'), '6:58', 'مليان وسخ', 'جديد'],
    ['زيت المكينة', dip('#17110c', 66), '6:49', dip('#d9940f', 104), '7:04', 'أسود وناقص', 'نظيف وعلى الحد'],
    ['غطا الزيت', cap(0), '6:50', cap(1), '7:06', 'مفتوح وقت الشغل', 'مقفول ونظيف']];
  const shot = (svg, l, t, c, alt) => `<figure><svg viewBox="0 0 240 180" role="img" aria-label="${alt}">${svg.replace(/undefined/g, '')}</svg><figcaption class="${c}"><b>${l}</b><bdi dir="ltr">${t}</bdi></figcaption></figure>`;
  $('#pairs').innerHTML = D.map(([n, a, ta, b, tb, da, db]) => `<article><h3>${n}</h3><div>${shot(a, 'قبل', ta, 'b', `${n} قبل: ${da}`)}${shot(b, 'بعد', tb, 'a', `${n} بعد: ${db}`)}</div><p>${da}، وصار ${db}.</p></article>`).join('');
})();

// ---- full check with every oil change, and the alert when a workshop is needed
(() => {
  const ok = 'سليم', R = [['الكفرات', 'الضغط والمداس', ok], ['البطارية', 'الشحن والأقطاب', ok], ['زيت المكينة', 'تغيّر اليوم مع الفلتر', 'جديد'], ['زيت القير', 'المستوى واللون', ok], ['زيت الفرامل والدركسون', 'المستوى والتهريب', ok], ['موية الرديتر', 'كانت ناقصة شوي', 'عبّيناها'], ['السيور واللمبات والمسّاحات', 'نظر وتشغيل', ok], ['الفرامل', 'الفحمات الأمامية خفّت', 'يحتاج ورشة', 1]];
  $('#chk').innerHTML = R.map(([n, d, s, bad]) => `<li class="${bad ? 'bad' : ''}"><i>${bad ? '<svg viewBox="0 0 24 24" class="tk" aria-hidden="true"><path d="M12 5v9M12 18.500v.5" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round"/></svg>' : tick}</i><span><b>${n}</b><small>${d}</small></span><em>${s}</em></li>`).join('');
  $('#alert').innerHTML = phone(CONFIG.brand, 'حساب تجاري', chip('اليوم') + tpl({ img: photo('brake', 'فحمات الفرامل الأمامية خفيفة'), html: `<b>تنبيه: بيك أب 31 يحتاج ورشة</b><br>فحمات الفرامل الأمامية قرّبت تخلص. السيارة تمشي الحين، بس رتّبوا لها موعد هالأسبوع.<br><br>باقي الفحص سليم، والزيت تغيّر.`, time: '7:08' }) + msg('مشكورين، بحجز لها الخميس', { me: 1, time: '7:09' }));
  $('#alert .sb b').textContent = '7:09';
})();

// ---- drivers art
(() => {
  const R = (y, n, b, s) => `<g transform="translate(0 ${y})"><rect x="230" width="320" height="58" rx="14" fill="#fff"/><text x="530" y="37" text-anchor="start" direction="rtl" font-family="Readex Pro" font-weight="600" font-size="20" fill="#0d2b2c">${n}</text><text x="424" y="37" text-anchor="start" direction="rtl" font-family="IBM Plex Sans Arabic" font-size="18" fill="#4e6768">${b}</text><rect x="246" y="13" width="92" height="32" rx="10" fill="${s ? '#dff1e6' : '#fdf0c8'}"/><text x="292" y="35" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-weight="600" font-size="16" fill="${s ? '#177a4c' : '#7a5600'}">${s ? 'أكّد' : 'ذكّرناه'}</text></g>`;
  $('#a-list').innerHTML = `<svg viewBox="0 0 600 330" role="img" aria-label="قائمة سواقين مع حالة كل موعد">${R(34, 'أبو فهد', 'بيك أب 12', 1)}${R(102, 'سالم', 'شاحنة 07', 1)}${R(170, 'راجو', 'باص 23', 0)}${R(238, 'ياسر', 'سيدان 18', 1)}<g transform="translate(120 312) scale(1.95)">${person({ armR: [40, 118], hold: 'phone' })}</g></svg>`;
  const pin = (x, y, n) => `<g transform="translate(${x} ${y})"><circle r="21" fill="#0f4a49" stroke="#fff" stroke-width="3"/><text y="7" text-anchor="middle" font-family="Readex Pro" font-weight="600" font-size="18" fill="#fff">${n}</text></g>`;
  $('#a-api').innerHTML = `<svg viewBox="0 0 600 330" role="img" aria-label="خريطة نظام التتبع وبيانات سيارة منها"><rect width="600" height="330" fill="#d5e6e3"/><path d="M-10 240Q180 180 320 240T620 190M150-10Q200 140 160 340M430-10Q390 160 470 340M-10 90Q300 130 620 60" stroke="#fff" stroke-width="18" fill="none"/>${pin(170, 112, '07')}${pin(90, 214, '18')}${pin(300, 232, '23')}<g transform="translate(422 104)"><circle r="34" fill="#f6b913" opacity=".45"/></g>${pin(422, 104, '12')}<g transform="translate(318 150)"><rect width="236" height="146" rx="16" fill="#fff"/><path d="M92 1l12-16 12 16z" fill="#fff"/>${[['السواق', 'أبو فهد'], ['المكان', 'الدمام'], ['الممشى', '84,960 كم']].map(([a, b], i) => `<text x="216" y="${43 + i * 39}" direction="rtl" text-anchor="start" font-family="IBM Plex Sans Arabic" font-size="18" fill="#4e6768">${a}</text><text x="20" y="${43 + i * 39}" direction="rtl" text-anchor="end" font-family="Readex Pro" font-weight="600" font-size="19" fill="#0d2b2c">${b}</text>`).join('')}</g></svg>`;
  $('#a-van').innerHTML = `<svg viewBox="-70 -205 490 220" aria-hidden="true">${van({ open: 1 })}<g transform="translate(-30 6) scale(1.15)">${person({ armR: [58, 92], hold: 'filter' })}</g></svg>`;
})();

// ---- sample report, 45 vehicles: pickups 290, sedans 180, buses 420 a change
// quarter: 28 + 18 + 14 = 60 changes = 17,240 + 360 extras; month: 10 + 6 + 4 = 20 changes = 5,660 + 125
(() => {
  const row = (n, km, nx) => (v, x, c) => [n, km, v, x, nx, c], A = row('بيك أب 07', '91,240', '96,240'), B = row('بيك أب 12', '84,960', '89,960'), S = row('سيدان 18', '66,300', '71,300'), U = row('باص 23', '102,480', '107,480'), no = 'ما فيه', lamp = 'لمبة أمامية';
  const D = { q: { r: [A(1, no, 290), B(2, lamp, 705), S(1, no, 180), U(2, no, 840)], n: 60, t: 17600 }, m: { r: [A(1, no, 290), B(1, lamp, 415), S(0, no, 0), U(1, no, 420)], n: 20, t: 5785 } };
  const show = (p) => { const d = D[p]; $('#tb').innerHTML = d.r.map((r) => `<tr><td>${r[0]}</td><td data-l="الممشى">${bdi(r[1])}</td><td data-l="الزيارات">${r[2]}</td><td data-l="الإضافات">${r[3]}</td><td data-l="الموعد الجاي">${bdi(r[4])} كم</td><td>${fmt(r[5])} ريال</td></tr>`).join('') + '<tr><td>و41 سيارة غيرها</td><td></td><td></td><td></td><td></td><td></td></tr>'; $('#tf').innerHTML = `<tr><td>45 سيارة</td><td></td><td data-l="الزيارات">${d.n}</td><td></td><td></td><td>${fmt(d.t)} ريال</td></tr>`; $$('.seg button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.p === p)); };
  $$('.seg button').forEach((b) => (b.onclick = () => show(b.dataset.p))); show('q');
})();

// ---- calculator
const calc = (() => {
  const P = { cont: [60, 3000, 5000, 3], sed: [40, 2500, 10000, 3], del: [30, 5000, 10000, 3], school: [45, 2200, 5000, 3] }, F = ['n', 'km', 'i', 'h'].map((k) => $('#c-' + k));
  const weeks = (w) => w < 1.5 ? 'أسبوع' : w < 2.5 ? 'أسبوعين' : w <= 10.5 ? `${Math.round(w)} أسابيع` : `${Math.round(w)} أسبوع`;
  const visits = (v) => v === 1 ? 'مرة بالشهر' : v === 2 ? 'مرتين بالشهر' : v <= 10 ? `${v} مرات بالشهر` : `${fmt(v)} مرة بالشهر`;
  function go() { const [n, km, i, h] = F.map((f) => +f.value); const ok = [n, km, i, h].every((v) => v > 0); if (!ok) { ['h', 'c', 'w', 'v'].forEach((k) => ($('#o-' + k).textContent = '–')); return; } const c = n * km / i, wk = i / km * 30.4 / 7; $('#o-h').textContent = fmt(c * h); $('#o-c').textContent = fmt(c); $('#o-w').textContent = weeks(wk); $('#o-v').textContent = visits(Math.max(1, Math.ceil(c / 10 - .001))); }
  const pre = (k) => { P[k].forEach((v, i) => (F[i].value = v)); $$('.pre button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.k === k)); go(); };
  $$('.pre button').forEach((b) => (b.onclick = () => pre(b.dataset.k)));
  let used = false; F.forEach((f) => f.addEventListener('input', () => { used = true; $$('.pre button').forEach((b) => b.setAttribute('aria-pressed', false)); go(); })); pre('cont');
  $('#use').onclick = () => { used = true; $('[name=n]').value = F[0].value; };
  return () => used ? `\nحسبتنا: ${F[1].value} كم بالشهر للسيارة، تغيير كل ${F[2].value} كم` : '';
})();

// ---- booking form -> WhatsApp message (this is the market test: fleet, today's arrangement, biggest pain, channel)
(() => {
  $('#pains').innerHTML = ['السيارة تتعطل عن الشغل', 'ملاحقة السواقين', 'الفواتير والتكاليف', 'ننسى المواعيد', 'ما نثق إن الشغل انسوى', 'الأسعار'].map((p) => `<label><input type="checkbox" name="pain" value="${p}">${p}</label>`).join('');
  const f = $('#f'), src = new URLSearchParams(location.search).get('src'); if (!CONFIG.whatsapp) $('#fnote').hidden = true;
  f.addEventListener('submit', (e) => {
    e.preventDefault(); const d = new FormData(f), g = (k) => String(d.get(k) || '').trim(), tel = g('tel').replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[^\d+]/g, '');
    const bad = [['name', !g('name'), 'اكتب اسمك'], ['org', !g('org'), 'اكتب اسم الشركة'], ['tel', !/^(\+?966|00966|0)?5\d{8}$/.test(tel), 'اكتب رقم الجوال كامل، مثل 0512345678'], ['n', !(+g('n') > 0), 'اكتب عدد السيارات']].filter((x) => x[1]);
    $$('[aria-invalid]', f).forEach((x) => x.removeAttribute('aria-invalid')); $('#err').hidden = !bad.length; $('#draft').hidden = true;
    if (bad.length) { $('#err').textContent = bad[0][2]; bad.forEach((b) => f.elements[b[0]].setAttribute('aria-invalid', true)); f.elements[bad[0][0]].focus(); return; }
    const t = `السلام عليكم، نبغى زيارة تجربة.\nالاسم: ${g('name')}\nالجهة: ${g('org')}\nالجوال: ${tel}\nالأسطول: ${g('n')}، ${g('type')}\nالصيانة الحين: ${g('now')}\nأكثر شي متعبنا: ${d.getAll('pain').join('، ') || 'ما حددنا'}${calc()}${src ? `\nالمصدر: ${src.slice(0, 40)}` : ''}`;
    if (CONFIG.whatsapp) location.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`; else { $('#dtext').textContent = t; $('#draft').hidden = false; }
  });
})();
