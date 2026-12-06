/* Thiệp cưới "Trời Biển" – logic trang. Nội dung lấy từ data.js (window.WEDDING). */
(() => {
  const W = window.WEDDING;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), W);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- Đổ dữ liệu ---------- */
  $$('[data-f]').forEach(el => { el.textContent = get(el.dataset.f) ?? ''; });
  $$('img[data-src]').forEach(el => { el.src = get(el.dataset.src) || ''; });

  // Ảnh bìa: ảnh ngang cho máy tính, ảnh dọc cho điện thoại
  const coverImg = $('#coverImg');
  const pickCover = () => {
    const tall = innerHeight > innerWidth * 1.05;
    const src = (tall && W.photos.coverMobile) || W.photos.cover;
    if (src && coverImg.getAttribute('src') !== src) coverImg.src = src;
  };
  pickCover(); addEventListener('resize', pickCover);
  const params = new URLSearchParams(location.search);
  const guest = (params.get('ten') || '').trim();
  $('#coverGuest').textContent = guest || 'Quý khách';
  if (guest) { $('#rsvpName').value = guest; $('#gbName').value = guest; }
  document.title = `${W.groom.short} & ${W.bride.short} - Thiệp cưới online`;

  // Phụ huynh: ẩn dòng tên trống, đổi "Ông Bà" cho khớp
  ['groom', 'bride'].forEach(k => {
    const p = W[k], box = $(`[data-f="${k}.father"]`).parentElement;
    box.querySelector('.ob').textContent = [p.father && 'Ông', p.mother && 'Bà'].filter(Boolean).join(' ');
    box.querySelectorAll('.pn').forEach(el => { el.hidden = !el.textContent; });
  });
  // Không có giờ đón khách thì ẩn mục đó
  if (!W.party.welcome) { const mo = $('.moments'); mo.children[0].hidden = mo.children[1].hidden = true; mo.style.gridTemplateColumns = '1fr'; }

  // Ngày giờ theo giờ Việt Nam (UTC+7). Lễ và tiệc có thể khác ngày.
  const THU = { Mon: 'Thứ Hai', Tue: 'Thứ Ba', Wed: 'Thứ Tư', Thu: 'Thứ Năm', Fri: 'Thứ Sáu', Sat: 'Thứ Bảy', Sun: 'Chủ Nhật' };
  const parseVN = s => {
    const hasTime = s.length > 10;
    const dt = new Date((hasTime ? s : s + 'T00:00') + ':00+07:00');
    const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' }).formatToParts(dt)
      .reduce((o, x) => (o[x.type] = x.value, o), {});
    return { dt, day: +p.day, month: +p.month, year: +p.year, thu: THU[p.weekday], hhmm: hasTime ? s.slice(11, 16) : '' };
  };
  const cer = parseVN(W.ceremony.datetime);
  const party = W.party.datetime ? parseVN(W.party.datetime) : cer;
  // Khách đến dự tiệc nên bìa, đếm ngược và lịch dùng ngày tiệc
  const wedding = party.dt;
  const { day, month, year, thu } = party;

  const dots = `${String(day).padStart(2, '0')} . ${String(month).padStart(2, '0')} . ${year}`;
  $('#coverDate').textContent = dots;
  $('#heroDate').textContent = `${thu} · ${dots}`;
  const dateBlock = (el, x) => {
    el.innerHTML = '';
    const d = document.createElement('span'); d.className = 'd'; d.textContent = String(x.day).padStart(2, '0');
    const bar = document.createElement('span'); bar.className = 'bar';
    const m = document.createElement('span'); m.className = 'm';
    const a = document.createElement('span'); a.textContent = 'Tháng ' + String(x.month).padStart(2, '0');
    const b = document.createElement('span'); b.textContent = String(x.year);
    m.append(a, b); el.append(d, bar, m);
  };
  dateBlock($('#cerDate'), cer); dateBlock($('#partyDate'), party);
  $('#cerTime').textContent = cer.hhmm ? `Vào lúc ${cer.hhmm} | ${cer.thu}` : cer.thu;
  $('#partyTime').textContent = `${W.party.start} | ${thu}`;
  const paren = t => t ? `(${t})` : '';
  $('#cerLunar').textContent = paren(W.ceremony.lunar);
  $('#partyLunar').textContent = paren(W.party.datetime ? W.party.lunar : W.ceremony.lunar);

  /* ---------- Bìa, nhạc, hạt rơi ---------- */
  const audio = $('#bgm'), musicBtn = $('#musicBtn');
  if (W.music) audio.src = W.music;
  const setMusic = on => {
    musicBtn.classList.toggle('on', on);
    musicBtn.setAttribute('aria-label', on ? 'Tắt nhạc' : 'Bật nhạc');
  };
  const play = () => audio.play().then(() => setMusic(true)).catch(() => setMusic(false));
  musicBtn.addEventListener('click', () => { if (audio.paused) play(); else { audio.pause(); setMusic(false); } });

  // Mở thiệp: chữ tan, voan trắng lướt qua như gió biển, rồi lộ thiệp
  $('#openBtn').addEventListener('click', () => {
    const cover = $('#cover');
    if (cover.classList.contains('opening')) return;
    cover.classList.add('opening');
    musicBtn.hidden = false;
    if (W.music) play();
    const t1 = reduce ? 0 : 1250, t2 = reduce ? 0 : 2600;
    setTimeout(() => {
      scrollTo(0, 0);
      document.body.classList.remove('locked');
      document.body.classList.add('opened');
      cover.classList.add('out');
    }, t1);
    setTimeout(() => { cover.hidden = true; }, t2);
  });

  // Cánh voan / hoa trắng rơi chậm, ánh xanh nhẹ
  const cv = $('#petals'), ctx = cv.getContext('2d');
  let petals = [], dpr = 1;
  const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
  const mk = (top) => ({ x: Math.random() * innerWidth, y: top ? -20 : Math.random() * innerHeight, r: 3 + Math.random() * 5, vy: .3 + Math.random() * .6, vx: -.3 + Math.random() * .6, a: Math.random() * 6.28, va: -.02 + Math.random() * .04, o: .5 + Math.random() * .45 });
  function frame() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of petals) {
      p.y += p.vy; p.x += p.vx + Math.sin(p.y / 40) * .3; p.a += p.va;
      if (p.y > innerHeight + 20) Object.assign(p, mk(true));
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = p.o;
      ctx.fillStyle = '#FFFFFF'; ctx.shadowColor = 'rgba(92,120,170,.45)'; ctx.shadowBlur = 6;
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * .6, 0, 0, 6.28); ctx.fill(); ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  if (!reduce) { resize(); addEventListener('resize', resize); petals = Array.from({ length: innerWidth < 600 ? 18 : 30 }, () => mk(false)); frame(); }

  /* ---------- Hiện dần khi cuộn ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Album coverflow + lightbox ---------- */
  const album = W.album || [];
  const stage = $('#flowStage'); let cur = 0;
  album.forEach((src, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'flow-item';
    b.setAttribute('aria-label', `Ảnh ${i + 1}`);
    const img = document.createElement('img'); img.src = src; img.alt = ''; img.loading = 'lazy';
    b.append(img); b.addEventListener('click', () => { if (i === cur) openLb(i); else goFlow(i); });
    stage.append(b);
  });
  const items = $$('.flow-item', stage);
  function goFlow(i) {
    cur = (i + album.length) % album.length;
    const step = innerWidth >= 768 ? 190 : 120;
    items.forEach((el, k) => {
      let off = k - cur;
      if (off > album.length / 2) off -= album.length;
      if (off < -album.length / 2) off += album.length;
      const a = Math.abs(off);
      el.style.transform = `translateX(${off * step}px) translateZ(${-a * 140}px) rotateY(${-Math.sign(off) * Math.min(a, 1) * 38}deg)`;
      el.style.opacity = a > 2 ? 0 : 1 - a * .25;
      el.style.filter = a ? `blur(${a * 1.2}px) brightness(.92)` : 'none';
      el.style.zIndex = 10 - a;
      el.style.pointerEvents = a > 2 ? 'none' : 'auto';
      el.tabIndex = a === 0 ? 0 : -1;
    });
    $('#flowCount').textContent = `${cur + 1} / ${album.length}`;
  }
  goFlow(0); addEventListener('resize', () => goFlow(cur));
  $('#flowPrev').addEventListener('click', () => goFlow(cur - 1));
  $('#flowNext').addEventListener('click', () => goFlow(cur + 1));
  $('#flow').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') goFlow(cur - 1); if (e.key === 'ArrowRight') goFlow(cur + 1); });
  const swipe = (el, onLeft, onRight) => {
    let x0 = null;
    el.addEventListener('pointerdown', e => { x0 = e.clientX; });
    el.addEventListener('pointerup', e => { if (x0 == null) return; const dx = e.clientX - x0; x0 = null; if (dx < -40) onLeft(); else if (dx > 40) onRight(); });
    el.addEventListener('pointercancel', () => { x0 = null; });
  };
  swipe($('#flow'), () => goFlow(cur + 1), () => goFlow(cur - 1));

  const lb = $('#lightbox'); let lbi = 0;
  album.forEach((src, i) => {
    const t = document.createElement('button'); t.type = 'button'; t.setAttribute('aria-label', `Xem ảnh ${i + 1}`);
    const img = document.createElement('img'); img.src = src; img.alt = ''; img.loading = 'lazy';
    t.append(img); t.addEventListener('click', () => showLb(i)); $('#lbThumbs').append(t);
  });
  function showLb(i) {
    lbi = (i + album.length) % album.length;
    $('#lbImg').src = album[lbi]; $('#lbImg').alt = `Ảnh cưới ${lbi + 1}`;
    $('#lbCount').textContent = `${lbi + 1} / ${album.length}`;
    $$('#lbThumbs button').forEach((b, k) => b.setAttribute('aria-current', String(k === lbi)));
    $$('#lbThumbs button')[lbi]?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  function openLb(i) { showLb(i); openModal(lb); }
  $('#lbPrev').addEventListener('click', () => showLb(lbi - 1));
  $('#lbNext').addEventListener('click', () => showLb(lbi + 1));
  swipe($('.lb-main'), () => showLb(lbi + 1), () => showLb(lbi - 1));
  $('.lb-main').addEventListener('click', e => { if (e.target.classList.contains('lb-main')) closeModal(lb); });

  /* ---------- Modal chung: X, Esc, bấm ra ngoài, khoá cuộn ---------- */
  let openM = null, lastFocus = null;
  function openModal(m) {
    lastFocus = document.activeElement; openM = m; m.hidden = false;
    document.body.style.overflow = 'hidden';
    ($('input,button:not([disabled])', m) || m).focus();
  }
  function closeModal(m) {
    m.hidden = true; openM = null; document.body.style.overflow = '';
    lastFocus?.focus?.();
  }
  $$('.modal, .lightbox').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('[data-close]')) closeModal(m); });
  });
  addEventListener('keydown', e => {
    if (!openM) return;
    if (e.key === 'Escape') closeModal(openM);
    if (openM === lb && e.key === 'ArrowLeft') showLb(lbi - 1);
    if (openM === lb && e.key === 'ArrowRight') showLb(lbi + 1);
  });

  /* ---------- Đếm ngược ---------- */
  const pad = n => String(n).padStart(2, '0');
  function tick() {
    let s = Math.max(0, Math.floor((wedding - Date.now()) / 1000));
    $('#cdD').textContent = Math.floor(s / 86400); s %= 86400;
    $('#cdH').textContent = pad(Math.floor(s / 3600)); s %= 3600;
    $('#cdM').textContent = pad(Math.floor(s / 60)); $('#cdS').textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  /* ---------- Lịch tháng + thêm vào lịch ---------- */
  $('#calTitle').textContent = `Tháng ${month} / ${year}`;
  const grid = $('#calGrid');
  ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach(t => { const s = document.createElement('span'); s.className = 'dn'; s.textContent = t; grid.append(s); });
  const firstDow = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
  const nDays = new Date(Date.UTC(year, month, 0)).getUTCDate();
  for (let i = 0; i < firstDow; i++) grid.append(document.createElement('span'));
  for (let d = 1; d <= nDays; d++) { const s = document.createElement('span'); s.textContent = d; if (d === day) { s.className = 'hit'; s.setAttribute('aria-label', `Ngày cưới ${d}`); } grid.append(s); }

  const utc = dt => dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const end = new Date(wedding.getTime() + 3 * 3600e3);
  const title = `Đám cưới ${W.groom.full} & ${W.bride.full}`;
  const where = `${W.party.venue}, ${W.party.city}`;
  $('#gcalLink').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(title) + '&dates=' + utc(wedding) + '/' + utc(end) + '&location=' + encodeURIComponent(where);
  $('#icsBtn').addEventListener('click', () => {
    const esc = t => t.replace(/[\\,;]/g, m => '\\' + m);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//thiep-cuoi//VI', 'BEGIN:VEVENT', 'UID:' + Date.now() + '@thiep-cuoi', 'DTSTAMP:' + utc(new Date()), 'DTSTART:' + utc(wedding), 'DTEND:' + utc(end), 'SUMMARY:' + esc(title), 'LOCATION:' + esc(where), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'dam-cuoi.ics'; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });

  /* ---------- Gửi về Google Sheet (nếu có) ---------- */
  const send = (type, data) => {
    if (!W.sheetUrl) return Promise.resolve();
    return fetch(W.sheetUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify({ type, ...data, time: new Date().toISOString() }) }).catch(() => {});
  };

  /* ---------- Xác nhận tham dự ---------- */
  const rsvpModal = $('#rsvpModal'); let attend = '';
  const checkRsvp = () => { $('#rsvpSubmit').disabled = !($('#rsvpName').value.trim() && attend); };
  $('#rsvpBtn').addEventListener('click', () => openModal(rsvpModal));
  $('#rsvpName').addEventListener('input', checkRsvp);
  $$('.choice').forEach(c => c.addEventListener('click', () => {
    attend = c.dataset.v; $$('.choice').forEach(x => x.setAttribute('aria-checked', String(x === c))); checkRsvp();
  }));
  $('#rsvpForm').addEventListener('submit', async e => {
    e.preventDefault(); if ($('#rsvpSubmit').disabled) return;
    const name = $('#rsvpName').value.trim();
    await send('rsvp', { name, attend });
    store.set('rsvp', { name, attend });
    $('#rsvpForm').hidden = true; const d = $('#rsvpDone'); d.hidden = false;
    d.textContent = attend === 'yes' ? `Cảm ơn ${name}! Hẹn gặp bạn trong ngày vui của chúng tôi.` : `Cảm ơn ${name} đã báo. Gia đình rất trân trọng tình cảm của bạn.`;
  });

  /* ---------- Sổ lưu bút ---------- */
  const SAMPLE = [
    { name: 'Một người bạn', msg: 'Chúc hai bạn trăm năm hạnh phúc, mãi yêu thương nhau như ngày đầu.', time: '' },
    { name: 'Đồng nghiệp', msg: 'Chúc mừng hạnh phúc! Chúc gia đình nhỏ luôn ngập tràn tiếng cười.', time: '' }
  ];
  const IDEAS = [
    'Chúc hai bạn trăm năm hạnh phúc, bạc đầu răng long!',
    'Chúc cô dâu chú rể luôn yêu thương, thấu hiểu và đồng hành cùng nhau trên mọi chặng đường.',
    'Chúc mừng ngày chung đôi! Chúc tổ ấm nhỏ luôn ấm áp và sớm đón tin vui.',
    'Hạnh phúc không phải là đích đến mà là hành trình. Chúc hai bạn có một hành trình thật đẹp!'
  ];
  const fmt = iso => { if (!iso) return 'mẫu'; const d = new Date(iso); return d.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }); };
  function renderWishes() {
    const list = [...store.get('wishes', []), ...SAMPLE];
    const box = $('#wishes'); box.innerHTML = '';
    list.forEach(w => {
      const c = document.createElement('article'); c.className = 'wish';
      const h = document.createElement('div'); h.className = 'wish-h';
      const b = document.createElement('b'); b.textContent = w.name;
      const t = document.createElement('time'); t.textContent = fmt(w.time); if (w.time) t.dateTime = w.time;
      const p = document.createElement('p'); p.textContent = w.msg;
      h.append(b, t); c.append(h, p); box.append(c);
    });
  }
  renderWishes();
  let ideaI = 0;
  $('#wandBtn').addEventListener('click', () => { $('#gbMsg').value = IDEAS[ideaI++ % IDEAS.length]; $('#gbMsg').focus(); });
  $('#gbForm').addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#gbName').value.trim(), msg = $('#gbMsg').value.trim();
    if (!name) { $('#gbName').focus(); return; }
    if (!msg) { $('#gbMsg').focus(); return; }
    const w = { name, msg, time: new Date().toISOString() };
    store.set('wishes', [w, ...store.get('wishes', [])]);
    await send('wish', w);
    $('#gbMsg').value = ''; renderWishes(); $('#wishes').scrollTop = 0;
  });

  /* ---------- Địa điểm, dress code, lịch trình ---------- */
  $('#mapFrame').src = W.party.mapEmbed || '';
  $('#mapLink').href = W.party.mapLink || '#';
  (W.dressCode || []).forEach(c => { const s = document.createElement('span'); s.style.background = c; s.title = c; $('#dress').append(s); });
  const tl = $('#timeline');
  (W.schedule || []).forEach((it, i) => {
    const li = document.createElement('li'); li.style.transitionDelay = (i * .12) + 's';
    const t = document.createElement('span'); t.className = 't'; t.textContent = it.time;
    const d = document.createElement('span'); d.className = 'dot';
    const a = document.createElement('span'); a.className = 'a'; a.textContent = it.title;
    li.append(t, d, a); tl.append(li);
  });
  io.observe(tl);

  /* ---------- Hộp quà mừng ---------- */
  const gifts = W.gift || [], tabs = $('#giftTabs');
  function showGift(i) {
    const g = gifts[i];
    $('#giftTo').textContent = g.label;
    $('#giftQr').src = g.qr; $('#giftBank').textContent = g.bank;
    $('#giftAcc').textContent = g.account; $('#giftHolder').textContent = g.holder;
    $('#giftSave').href = g.qr; $('#giftSave').setAttribute('download', 'qr-' + g.label.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/\s+/g, '-') + g.qr.slice(g.qr.lastIndexOf('.')));
    $('#giftCopy').textContent = 'Sao chép';
    $$('button', tabs).forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
  }
  gifts.forEach((g, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.role = 'tab'; b.textContent = g.label;
    b.addEventListener('click', () => showGift(i)); tabs.append(b);
  });
  if (gifts.length < 2) tabs.hidden = true;
  if (gifts.length) showGift(0);
  $('#giftBtn').addEventListener('click', () => openModal($('#giftModal')));
  $('#giftCopy').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText($('#giftAcc').textContent); $('#giftCopy').textContent = 'Đã chép'; }
    catch (e) { $('#giftCopy').textContent = 'Chép tay giúp mình'; }
  });
})();
