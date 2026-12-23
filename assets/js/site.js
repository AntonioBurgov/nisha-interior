'use strict';
/* Ниша · everything except the calendar: the scroll hero, the header and menu, the plan, the projects, the team, the hours. */
{
  const $ = (s) => document.querySelector(s);
  const cfg = SHOP_CONFIG;
  const hero = $('#top');

  ScrollHero.init(hero, { ...HERO_FRAMES, beats: [0, 0.28, 0.72] });   // assets/js/hero-frames.js, written by video.mjs
  ScrollHeroSteps.init(hero, { stops: [0, 0.42, 1], duration: 1500 });   // one small scroll = one step; the first one rests before the rug rolls out

  // The plan. The buttons lie over the drawing, so they take their places from the same metres (plan-core.js);
  // 12 is the margin and 1174 × 824 the size of the svg's viewBox, where a metre is 100 units.
  const LABEL_AT = { living: 'mid', kid: 'top', study: 'top' };
  const pct = (n, of) => `${(n / of) * 100}%`;
  $('#rooms').innerHTML = ROOMS.map((r) => `
    <button type="button" data-room="${r.id}" data-at="${LABEL_AT[r.id] || 'low'}" aria-pressed="${r.id === 'living'}"
      style="left:${pct(r.x * 100 + 12, 1174)};top:${pct(r.y * 100 + 12, 824)};width:${pct(r.w * 100, 1174)};height:${pct(r.h * 100, 824)}">
      ${r.name}<small>${area(r)} м²</small></button>`).join('');
  document.querySelectorAll('.fur').forEach((g) => [...g.children].forEach((el, n) => {
    el.setAttribute('pathLength', 1);
    el.style.setProperty('--n', n);
  }));
  const picture = $('.room figure');
  const photo = picture.querySelector('img');
  let wanted = 'living';
  const furnish = (id, draw) => document.querySelectorAll('.fur').forEach((g) => {
    const on = g.dataset.room === id;
    g.classList.toggle('on', on);
    g.classList.toggle('draw', on && draw);
  });
  const show = async (id) => {
    if (id === wanted) return;
    wanted = id;
    const r = ROOMS.find((x) => x.id === id);
    document.querySelectorAll('#rooms button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.room === id)));
    furnish(id, true);
    $('#room-name').textContent = r.name;
    $('#room-area').textContent = `${area(r)} м²`;
    $('#room-text').textContent = r.text;
    $('#room-mats').innerHTML = r.materials.map((m) => `<li>${m}</li>`).join('');
    // the old photo leaves while the new one loads; a faster second click wins
    picture.classList.add('swap');
    const next = new Image();
    next.src = `assets/img/room-${id}.webp`;
    await Promise.all([next.decode().catch(() => {}), new Promise((ok) => setTimeout(ok, 180))]);
    if (wanted !== id) return;
    photo.src = next.src;
    photo.alt = r.alt;
    picture.classList.remove('swap');
  };
  $('#rooms').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.room); });
  furnish('living', false);
  // the first room draws itself once, when the plan comes on screen; the other photos load then too
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    furnish(wanted, true);
    ROOMS.forEach((r) => { new Image().src = `assets/img/room-${r.id}.webp`; });
  }, { threshold: 0.35 }).observe($('.flat'));

  // Projects: the finished room and the same room empty
  document.querySelectorAll('.work').forEach((work) => {
    const shot = work.querySelector('.shot');
    const [after, before] = shot.querySelectorAll('img');
    const button = shot.querySelector('button');
    const name = work.querySelector('h3').textContent;
    const set = (empty) => {
      shot.classList.toggle('empty', empty);
      after.setAttribute('aria-hidden', String(empty));
      before.setAttribute('aria-hidden', String(!empty));
      button.textContent = empty ? 'Виж го готов' : 'Виж го празен';
      button.setAttribute('aria-label', `${button.textContent}: ${name}`);
    };
    button.onclick = () => set(!shot.classList.contains('empty'));
    set(false);
  });

  // The team: a click opens the calendar with that person
  $('#people').innerHTML = cfg.barbers.map((b) => `
    <a href="#booking" data-book-barber="${b.id}" aria-haspopup="dialog">
      <figure><img loading="lazy" src="assets/img/person-${b.id}.webp" width="800" height="898" alt="${b.name}, ${b.role}"></figure>
      <h3>${b.name}</h3><p>${b.role[0].toUpperCase() + b.role.slice(1)}</p>
      <span class="go">Свободни часове на ${b.name}</span>
    </a>`).join('');

  const DAYS = ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
  $('#hours').innerHTML = DAYS.slice(1).map((day, i) => {
    const h = cfg.hours[i + 1];
    return `<div><dt>${day}</dt><dd>${h ? h.join(' – ') : 'почивен ден'}</dd></div>`;
  }).join('');

  // Phone menu
  const menu = $('#menu');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Затвори' : 'Меню';
  };
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
  $('#links').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); menu.focus(); } });

  // The header turns solid past the video; the phone bar shows between the hero and the booking
  const header = $('header.top');
  const dock = $('.dock');
  const booking = $('#booking');
  const onScroll = () => {
    const heroEnd = hero.getBoundingClientRect().bottom;
    header.classList.toggle('solid', heroEnd <= header.offsetHeight);
    dock.classList.toggle('visible', heroEnd < 0 && booking.getBoundingClientRect().top > innerHeight * 0.7);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // The header slides away while you scroll down and comes back when you scroll up;
  // it stays while its menu is open or something in it has the keyboard focus
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) < 6) return;
    const busy = document.body.classList.contains('menu-open') || header.querySelector(':focus-visible');
    header.classList.toggle('away', y > lastY && y > 160 && !busy);
    lastY = y;
  }, { passive: true });
  header.addEventListener('focusin', () => header.classList.remove('away'));

  BookingUI.mount();
}
