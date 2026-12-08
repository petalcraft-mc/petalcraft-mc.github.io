import * as skinview3d from 'https://cdn.jsdelivr.net/npm/skinview3d@3.4.2/+esm';

// ================= данные (черновик — цены и бонусы поменяем) =================
// perks — коротко на карточке; остальное — в окне «Подробнее». Всё совпадает с config.yml сервера (раздел ranks).
const RANKS = [
  { id: 'knight', name: 'Рыцарь', prices: [29, 59, 149, 249, 399, 599], c: '#9fc3ff',
    perks: ['Префикс [Рыцарь] и цветной ник', '2 точки дома', 'Телепорты быстрее на 10%', '/kit /hat /craft /trash', 'Кейс предметов каждую неделю'],
    bonus: ['Префикс <b>[Рыцарь]</b> в чате и в списке игроков, голубой ник', '<b>2 точки дома</b>: /sethome имя, /homes, /delhome',
      'Перезарядка /home, /rtp, /spawn и /city spawn <b>на 10% короче</b>', 'Вход, даже когда сервер заполнен',
      '<b>+2 лота</b> на аукционе и <b>+2 заказа</b> на рынке'],
    cmds: [['/kit', 'окно китов'], ['/hat', 'надеть блок или предмет на голову'], ['/craft', 'верстак в кармане'], ['/trash', 'мусорка']],
    kit: { every: 'каждые сутки', items: ['Железный меч · Острота I', 'Железная кирка · Эффективность II', 'Железный топор', 'Железная лопата', '16 стейков', '32 факела', '32 дубовых бревна'] },
    weekly: ['Кейс предметов'], gift: ['Кейс предметов'] },
  { id: 'baron', name: 'Барон', prices: [49, 99, 249, 399, 649, 999], c: '#5ee08a',
    perks: ['Всё от Рыцаря', '3 точки дома, телепорты −20%', '/stonecutter /loom /cartography', 'Железная броня в ките каждый день', '2 кейса каждую неделю'],
    bonus: ['Префикс <b>[Барон]</b>, зелёный ник', '<b>3 точки дома</b>', 'Перезарядка телепортов <b>на 20% короче</b>', '<b>+4 лота</b> на аукционе и <b>+4 заказа</b> на рынке'],
    cmds: [['/stonecutter', 'камнерез в кармане'], ['/loom', 'ткацкий станок'], ['/cartography', 'стол картографа']],
    kit: { every: 'каждые сутки', items: ['Железный шлем · Защита I', 'Железный нагрудник · Защита I', 'Железные поножи · Защита I', 'Железные ботинки · Защита I', 'Щит', 'Лук · Сила I', '32 стрелы', '2 золотых яблока', '16 хлеба'] },
    weekly: ['Кейс предметов', 'Денежный кейс'], gift: ['2 кейса предметов'] },
  { id: 'count', name: 'Граф', prices: [79, 159, 399, 649, 1049, 1599], c: '#b388ff', cape: true,
    perks: ['Всё от Барона', '5 домов, телепорты −30%', '/ec — эндер-сундук где угодно', 'Цветной текст в чате', 'Алмазный кит раз в 2 дня'],
    bonus: ['Префикс <b>[Граф]</b>, фиолетовый ник', '<b>5 точек дома</b>', 'Перезарядка телепортов <b>на 30% короче</b>, отсчёт на 1 секунду короче',
      '<b>Цветной текст в чате</b> (&amp;-коды)', '<b>+6 лотов</b> на аукционе и <b>+6 заказов</b> на рынке'],
    cmds: [['/ec', 'эндер-сундук откуда угодно'], ['/grindstone', 'точило'], ['/smithing', 'стол кузнеца']],
    kit: { every: 'раз в 2 дня', items: ['Алмазный меч · Острота II', 'Алмазная кирка · Эффективность III, Прочность II', '3 золотых яблока', '16 пузырьков опыта', '32 стейка', '8 обсидиана'] },
    weekly: ['Кейс предметов', 'Денежный кейс ×2', 'Кейс инструментов'], gift: ['Кейс койнов'] },
  { id: 'duke', name: 'Герцог', prices: [119, 239, 599, 999, 1599, 2499], c: '#4f9bff', cape: true,
    perks: ['Всё от Графа', '7 домов, телепорты −40%', '/anvil /feed /particles', 'Объявление о входе', 'Алмазная броня раз в 3 дня'],
    bonus: ['Префикс <b>[Герцог]</b>, синий ник', '<b>7 точек дома</b>', 'Перезарядка телепортов <b>на 40% короче</b>, отсчёт на 2 секунды короче',
      '<b>Объявление в чате</b>, когда заходишь', 'Синие <b>частицы</b> за спиной (вкл/выкл)', '<b>+8 лотов</b> и <b>+8 заказов</b>'],
    cmds: [['/anvil', 'наковальня в кармане'], ['/feed', 'утолить голод (раз в 10 минут)'], ['/particles', 'частицы вкл/выкл'], ['/ptime', 'своё время суток'], ['/pweather', 'своя погода']],
    kit: { every: 'раз в 3 дня', items: ['Алмазный шлем · Защита II, Прочность II', 'Алмазный нагрудник · Защита II, Прочность II', 'Алмазные поножи · Защита II, Прочность II', 'Алмазные ботинки · Защита II, Прочность II', 'Алмазный топор · Эффективность IV, Прочность III', '4 золотых яблока', '32 пузырька опыта', '8 жемчужин Края'] },
    weekly: ['Кейс предметов', 'Денежный кейс ×2', 'Кейсы инструментов, оружия и брони'], gift: ['2 кейса койнов'] },
  { id: 'emperor', name: 'Император', prices: [179, 349, 899, 1499, 2399, 3699], c: '#ffcc33', cape: true,
    perks: ['Всё от Герцога', '10 домов, телепорты −50%', '/announce на весь сервер', 'Вход с фанфарами', 'Броня «Защита IV» раз в неделю'],
    bonus: ['Префикс <b>[Император]</b>, золотой ник', '<b>10 точек дома</b>', 'Перезарядка телепортов <b>вдвое короче</b>, отсчёт на 3 секунды короче',
      '<b>Вход с фанфарами</b>: объявление и звук для всего сервера', 'Золотые <b>частицы</b>', '/feed раз в 3 минуты', '<b>+10 лотов</b> и <b>+10 заказов</b>'],
    cmds: [['/announce', 'объявление на весь сервер (раз в сутки)'], ['/feed', 'раз в 3 минуты вместо 10']],
    kit: { every: 'раз в неделю', items: ['Алмазный шлем · Защита IV, Прочность III, Подводное дыхание III', 'Алмазный нагрудник · Защита IV, Прочность III', 'Алмазные поножи · Защита IV, Прочность III', 'Алмазные ботинки · Защита IV, Прочность III, Невесомость IV', 'Алмазный меч · Острота V, Прочность III, Добыча III', 'Алмазная кирка · Эффективность V, Прочность III, Удача III', 'Алмазный топор · Эффективность V, Прочность III', 'Алмазная лопата · Эффективность V, Прочность III', 'Зачарованное золотое яблоко', '8 золотых яблок', '64 пузырька опыта', '16 жемчужин Края'] },
    weekly: ['Денежный кейс ×3', 'Кейс койнов', 'Кейсы предметов, инструментов, оружия, брони', 'Строительный кейс'], gift: ['Легендарный кейс'] },
];

const SERVICES = [
  { id: 'unmute', name: 'Размут', price: 79, c: '#9fc3ff', i: '🔇', d: 'Снимает мут сразу после оплаты. Пожалуйста, не спамь снова: второй мут будет длиннее.' },
  { id: 'unban', name: 'Разбан', price: 249, c: '#ff7a7a', i: '🔓', d: 'Снимает бан. Не действует на баны за читы, дюп и рекламу: за такие покупки вернём деньги.' },
  { id: 'hall', name: 'Ратуша 7 уровня', price: 990, c: '#ffcc33', i: '🏛', d: 'Указ о ратуше: мэр применяет его в своём городе, и ратуша сразу получает максимальный, 7-й уровень (до 300 чанков). Указ можно передать другому мэру.' },
  { id: 'money10', name: '10 000 монет', price: 59, c: '#f2c230', i: '🪙', d: 'Игровые монеты на твой счёт: на постройки, рынок и аукцион.' },
  { id: 'money50', name: '50 000 монет', price: 249, c: '#f2c230', i: '💰', d: 'Монеты на твой счёт. Выгоднее на 15%.' },
  { id: 'money150', name: '150 000 монет', price: 599, c: '#f2c230', i: '🏦', d: 'Монеты на твой счёт. Выгоднее на 30%.' },
  { id: 'coins500', name: '500 койнов', price: 20, c: '#c26bff', i: '💎', d: 'Койны ◆ для магазина в игре (/shop): киты, незеритовое снаряжение, навыки, ратуша. Курс 50 ◆ = 2 ₽.' },
  { id: 'coins2500', name: '2 500 койнов', price: 99, c: '#c26bff', i: '💎', d: 'Койны ◆ для магазина в игре (/shop). Хватит на незеритовый меч и зачарованную кирку с запасом.' },
  { id: 'coins10000', name: '10 000 койнов', price: 379, c: '#c26bff', i: '💜', d: 'Койны ◆ для магазина в игре (/shop). Выгоднее на 5%.' },
  { id: 'coins25000', name: '25 000 койнов', price: 899, c: '#c26bff', i: '👑', d: 'Койны ◆ для магазина в игре (/shop). Выгоднее на 10% — хватит на несколько китов.' },
];

const CASES = [
  { id: 'rank', name: 'Привилегий', price: 199, c: '#ffb347', top: ['случайная привилегия на 30 дней', 'Император — 3%'] },
  { id: 'legend', name: 'Легендарный', price: 249, c: '#c8102e', top: ['незерит, элитры, тотем', 'маяк, булава'] },
  { id: 'build', name: 'Строительный', price: 79, c: '#d9a066', top: ['камень, стекло, кварц', 'блоки железа и золота'] },
  { id: 'coins', name: 'Койнов', price: 39, c: '#c26bff', top: ['от 300 до 10 000 койнов', 'в среднем ~1 000 ◆'] },
  { id: 'items', name: 'Предметов', price: 59, c: '#4fcf6a', top: ['тотем, зачарованное яблоко', 'алмазы, незерит'] },
  { id: 'tools', name: 'Инструментов', price: 69, c: '#3fd0e8', top: ['незеритовая кирка', 'шёлк + починка'] },
  { id: 'weapons', name: 'Оружия', price: 69, c: '#ff4a4a', top: ['незеритовый меч', 'булава'] },
  { id: 'armor', name: 'Брони', price: 69, c: '#e8edf2', top: ['элитры', 'незеритовый нагрудник'] },
];

const BUY_URL = 'https://petalcraft.easydonate.ru';
// сроки привилегий: подпись на кнопке, дни (0 — навсегда), подпись к цене. Цены — в RANKS[].prices в том же порядке.
const PERIODS = [['7 дн', 7, 'на неделю'], ['1 мес', 30, 'на месяц'], ['3 мес', 90, 'на 3 месяца'],
  ['6 мес', 180, 'на полгода'], ['1 год', 365, 'на год'], ['∞', 0, 'навсегда']];
const DEFAULT_PERIOD = 1;
const chosen = new Map();             // id привилегии → индекс срока
const periodOf = r => chosen.get(r.id) ?? DEFAULT_PERIOD;
const priceHtml = r => { const i = periodOf(r); return `<b>${r.prices[i]} ₽</b> ${PERIODS[i][2]}`; };
const chipsHtml = r => `<div class="periods" role="radiogroup" aria-label="Срок">${PERIODS.map(([l], i) =>
  `<button type="button" role="radio" data-i="${i}" aria-checked="${i === periodOf(r)}" class="${i === periodOf(r) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
// выбор срока: обновить все места, где показан этот ранг (карточка и окно)
function pickPeriod(r, i) {
  chosen.set(r.id, i);
  document.querySelectorAll(`[data-rank="${r.id}"]`).forEach(box => {
    box.querySelectorAll('.periods button').forEach(b => { const on = +b.dataset.i === i; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
    box.querySelectorAll('.js-price').forEach(e => { e.innerHTML = priceHtml(r); });
  });
}
function bindChips(box, r) {
  box.querySelectorAll('.periods button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); pickPeriod(r, +b.dataset.i); }));
}   // сюда — ссылка на товар в магазине (EasyDonate и т.п.)

// ================= карточки привилегий =================
const rankGrid = document.getElementById('rankGrid');
const viewers = [];

for (const r of RANKS) {
  const el = document.createElement('article');
  el.className = 'card';
  el.dataset.rank = r.id;
  el.style.setProperty('--c', r.c);
  el.innerHTML = `
    <div class="stage"><div class="glow"></div><canvas></canvas></div>
    <h3>${r.name}</h3>
    ${chipsHtml(r)}
    <div class="price js-price">${priceHtml(r)}</div>
    <ul>${r.perks.map(p => `<li>${p}</li>`).join('')}</ul>
    <div class="btns"><button class="more" type="button">Подробнее</button><a class="buy" href="${BUY_URL}" target="_blank" rel="noopener">Купить</a></div>`;
  rankGrid.appendChild(el);
  el.querySelector('.more').addEventListener('click', () => openRank(r));
  bindChips(el, r);

  const canvas = el.querySelector('canvas');
  const v = new skinview3d.SkinViewer({
    canvas, width: 200, height: 270,
    skin: `assets/skins/${r.id}.png`,
    cape: r.cape ? `assets/skins/${r.id}_cape.png` : undefined,
    pixelRatio: Math.min(2, window.devicePixelRatio || 1) * 1.5,
  });
  v.controls.enableRotate = false;
  v.controls.enableZoom = false;
  v.controls.enablePan = false;
  v.fov = 40;
  v.zoom = 0.82;
  v.globalLight.intensity = 3;
  v.cameraLight.intensity = 0.6;
  v.animation = new skinview3d.IdleAnimation();
  v.animation.speed = 0.6;
  v.playerObject.rotation.y = 0.35;          // лёгкий поворот, чтобы был виден объём
  if (r.cape) v.playerObject.backEquipment = 'cape';

  const st = { v, el, tx: 0, ty: 0, x: 0, y: 0, hover: false };
  viewers.push(st);

  el.addEventListener('pointermove', e => {
    const b = canvas.getBoundingClientRect();
    st.tx = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / (b.width / 2)));
    st.ty = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height * 0.22)) / (b.height / 2)));
    st.hover = true;
  });
  el.addEventListener('pointerleave', () => { st.tx = 0; st.ty = 0; st.hover = false; });
}

// голова и корпус плавно поворачиваются к курсору (только у карточки под мышью)
function lookLoop() {
  for (const s of viewers) {
    s.x += (s.tx - s.x) * 0.12;
    s.y += (s.ty - s.y) * 0.12;
    const p = s.v.playerObject;
    p.skin.head.rotation.y = s.x * 0.75;
    p.skin.head.rotation.x = s.y * 0.45;
    p.rotation.y = 0.35 * (1 - Math.abs(s.x)) + s.x * 0.5;
  }
  requestAnimationFrame(lookLoop);
}
lookLoop();

// ================= карточки кейсов (сундуки на CSS 3D) =================
const caseGrid = document.getElementById('caseGrid');
// что высовывается из сундука при открытии (assets/items/*.png): [предмет, x, глубина z, наклон, задержка]
const LOOT = {
  money: [['coin', 6, -20, -14], ['gold', 40, 10, 6], ['coin', 74, -6, 18]],
  coins: [['coin_purple', 8, -10, -16], ['amethyst', 40, 12, 0], ['coin_purple', 74, -18, 14]],
  items: [['apple', 6, -8, -12], ['diamond', 40, 14, 4], ['totem', 74, -16, 16]],
  tools: [['pickaxe', 10, -10, -10], ['axe', 66, 8, 12]],
  weapons: [['sword', 10, -10, -8], ['sword', 66, 10, 80]],
  armor: [['helmet', 8, -12, -10], ['chestplate', 66, 10, 8]],
  rank: [['crown', 10, -8, -12], ['star', 66, 12, 10]],
  build: [['brick', 6, -10, -10], ['brick', 40, 12, 4], ['iron', 74, -16, 14]],
  legend: [['netherite', 8, -10, -12], ['totem', 40, 12, 2], ['netherite', 74, -18, 16]],
};
for (const k of CASES) {
  const el = document.createElement('article');
  el.className = 'card';
  el.style.setProperty('--c', k.c);
  const t = n => `style="background-image:url(assets/chests/${k.id}_${n}.png)"`;
  el.innerHTML = `
    <div class="stage"><div class="glow"></div>
      <div class="chest">
        <div class="part base">
          <div class="f inside"></div>
          <div class="loot">${(LOOT[k.id] || []).map(([n, x, z, r], i) =>
            `<img src="assets/items/${n}.png" alt="" style="--x:${x}px;--z:${z}px;--r:${r}deg;--d:${0.12 + i * 0.08}s">`).join('')}</div>
          <div class="f front" ${t('front')}></div><div class="f back" ${t('side')}></div>
          <div class="f right" ${t('side')}></div><div class="f left" ${t('side')}></div>
        </div>
        <div class="beam"></div>
        <div class="part lid">
          <div class="f front" ${t('lidfront')}></div><div class="f back" ${t('lidside')}></div>
          <div class="f right" ${t('lidside')}></div><div class="f left" ${t('lidside')}></div>
          <div class="f top" ${t('lidtop')}></div><div class="f under"></div>
        </div>
      </div>
    </div>
    <h3>${k.name}</h3>
    <div class="price"><b>${k.price} ₽</b></div>
    <ul>${k.top.map(p => `<li>${p}</li>`).join('')}</ul>
    <a class="buy" href="${BUY_URL}" target="_blank" rel="noopener">Купить</a>`;
  caseGrid.appendChild(el);

  const chest = el.querySelector('.chest');
  el.addEventListener('pointermove', e => {
    const b = chest.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / 150));
    chest.style.setProperty('--ry', `${-28 + nx * 30}deg`);
  });
  el.addEventListener('pointerleave', () => chest.style.removeProperty('--ry'));
}

// ================= окно «Подробнее» =================
const modal = document.getElementById('modal');
function openRank(r) {
  const prev = RANKS.slice(0, RANKS.indexOf(r));
  modal.style.setProperty('--c', r.c);
  const body = modal.querySelector('.m-body');
  body.dataset.rank = r.id;
  body.innerHTML = `
    <div class="m-head">
      <div><h3>${r.name}</h3><div class="m-price js-price">${priceHtml(r)}</div></div>
      <a class="buy big" href="${BUY_URL}" target="_blank" rel="noopener">Купить</a>
    </div>
    ${chipsHtml(r)}
    <p class="m-note">Срок продлевается: если купить ещё раз, дни сложатся. Привилегия «навсегда» не сгорает.</p>
    ${prev.length ? `<p class="m-inc">Включает всё из привилегий: ${prev.map(x => `<span style="color:${x.c}">${x.name}</span>`).join(', ')}.</p>` : ''}
    <div class="m-cols">
      <section><h4>Бонусы</h4><ul>${r.bonus.map(b => `<li>${b}</li>`).join('')}</ul></section>
      <section><h4>Новые команды</h4><ul class="m-cmds">${r.cmds.map(([c, d]) => `<li><code>${c}</code> ${d}</li>`).join('')}</ul></section>
    </div>
    <section class="m-kit"><h4>Кит «${r.name}» <span>${r.kit.every}</span></h4>
      <div class="kit">${r.kit.items.map(i => `<div>${i.replace(' · ', '<i>') + (i.includes(' · ') ? '</i>' : '')}</div>`).join('')}</div></section>
    <div class="m-cols">
      <section><h4>Каждую неделю</h4><ul>${r.weekly.map(b => `<li>${b}</li>`).join('')}</ul></section>
      <section><h4>Сразу при покупке <span class="m-sub">от месяца</span></h4><ul>${r.gift.map(b => `<li>${b}</li>`).join('')}</ul></section>
    </div>`;
  bindChips(body, r);
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.m-close').focus();
}
function closeModal() { modal.classList.remove('open'); document.body.style.overflow = ''; }
modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.m-close')) closeModal(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ================= услуги =================
document.getElementById('serviceGrid').innerHTML = SERVICES.map(s => `
  <article class="card svc" style="--c:${s.c}">
    <div class="svc-ico">${s.i}</div>
    <h3>${s.name}</h3>
    <div class="price"><b>${s.price} ₽</b></div>
    <p>${s.d}</p>
    <a class="buy" href="${BUY_URL}" target="_blank" rel="noopener">Купить</a>
  </article>`).join('');

// увеличенная карточка у края экрана растёт внутрь, а не за край
document.querySelectorAll('.grid').forEach(g => g.addEventListener('pointerover', e => {
  const c = e.target.closest('.card'); if (!c) return;
  const b = c.getBoundingClientRect();
  c.style.transformOrigin = b.left < innerWidth * 0.18 ? 'left center' : b.right > innerWidth * 0.82 ? 'right center' : 'center';
}));

// ================= поле тюльпанов на первом экране =================
const cv = document.getElementById('field');
const ctx = cv.getContext('2d');
const COLORS = ['red', 'orange', 'pink', 'white'];
// заранее готовим 5 вариантов каждого цветка: от цветного (близко) до серого и тёмного (далеко)
const LV = 5;
const variants = COLORS.map(() => []);
COLORS.forEach((c, ci) => {
  const i = new Image();
  i.onload = () => {
    for (let l = 0; l < LV; l++) {
      const near = l / (LV - 1);
      const o = document.createElement('canvas'); o.width = o.height = 64;
      const x = o.getContext('2d'); x.imageSmoothingEnabled = false;
      x.filter = `grayscale(${1 - near}) brightness(${0.55 + near * 0.5})`;
      x.drawImage(i, 0, 0, 64, 64);
      variants[ci][l] = o;
    }
  };
  i.src = `assets/flowers/${c}.png`;
});
let W, H, DPR;
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * DPR; cv.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.imageSmoothingEnabled = false;
}
resize();
addEventListener('resize', resize);

const N = Math.round(Math.min(2600, 1200 + innerWidth * 0.8));
const flowers = [];
for (let i = 0; i < N; i++) {
  const z = 0.35 + Math.pow(Math.random(), 0.8) * 3.2;
  flowers.push({
    x: (Math.random() * 2 - 1) * (1.2 + z * 1.1),
    z, j: (Math.random() - 0.5) * (Math.random() < 0.8 ? 0.28 : 0.9),
    img: Math.random() < 0.55 ? 3 : Math.floor(Math.random() * 3),   // больше белых — «чёрно-белый» тон
    ph: Math.random() * Math.PI * 2, ox: 0, oy: 0, rot: (Math.random() - 0.5) * 0.4,
  });
}
flowers.sort((a, b) => b.z - a.z);

const mouse = { x: -9999, y: -9999, px: 0, py: 0 };
addEventListener('pointermove', e => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  mouse.px = e.clientX / innerWidth - 0.5; mouse.py = e.clientY / innerHeight - 0.5;
});
let cam = { x: 0, y: 0 };

function drawField(t) {
  const time = t / 1000;
  ctx.clearRect(0, 0, W, H);
  cam.x += (mouse.px - cam.x) * 0.04;
  cam.y += (mouse.py - cam.y) * 0.04;
  const F = Math.min(W, H * 1.6) * 0.55;
  for (const f of flowers) {
    // широкая волна-полоса по диагонали, как «река» цветов
    const wave = Math.sin(f.x * 1.3 + time * 0.35 + f.z * 0.6) * 0.22 + Math.sin(f.x * 0.5 - time * 0.2) * 0.12;
    const y = 0.15 - f.x * 0.12 + wave + f.j + (f.z - 1.6) * 0.1;
    const x = f.x - cam.x * f.z * 0.25;
    let sx = W / 2 + (x / f.z) * F;
    let sy = H * 0.5 + ((y - cam.y * 0.3) / f.z) * F;
    // отталкивание от курсора
    const dx = sx - mouse.x, dy = sy - mouse.y, d2 = dx * dx + dy * dy, R = 120;
    if (d2 < R * R) {
      const k = (1 - Math.sqrt(d2) / R) * 30 / f.z;
      f.ox += (dx / (Math.sqrt(d2) + 1) * k - f.ox) * 0.15;
      f.oy += (dy / (Math.sqrt(d2) + 1) * k - f.oy) * 0.15;
    } else { f.ox *= 0.94; f.oy *= 0.94; }
    sx += f.ox; sy += f.oy;
    const size = Math.max(4, 34 / f.z);
    if (sx < -size || sx > W + size || sy < -size || sy > H + size) continue;
    const near = Math.max(0, Math.min(1, (2.2 - f.z) / 1.8));
    const spr = variants[f.img][Math.round(near * (LV - 1))];
    if (!spr) continue;
    ctx.globalAlpha = 0.3 + near * 0.7;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(f.rot + Math.sin(time * 1.2 + f.ph) * 0.08);
    ctx.drawImage(spr, -size / 2, -size / 2, size, size);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
  // затемнение снизу — переход к контенту
  const g = ctx.createLinearGradient(0, H * 0.7, 0, H);
  g.addColorStop(0, 'rgba(7,8,11,0)'); g.addColorStop(1, 'rgba(7,8,11,1)');
  ctx.fillStyle = g; ctx.fillRect(0, H * 0.7, W, H * 0.3);
  requestAnimationFrame(drawField);
}
requestAnimationFrame(drawField);

// ================= появление блоков при прокрутке =================
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
document.querySelectorAll('.head, .grid, .steps, .cta').forEach(el => { el.classList.add('reveal'); io.observe(el); });

// адрес сервера: копирование по клику
document.querySelectorAll('.ip-copy').forEach(b => b.addEventListener('click', () => {
  navigator.clipboard?.writeText(b.dataset.ip);
  const s = b.querySelector('span'), was = s.textContent;
  s.textContent = 'скопировано ✓';
  setTimeout(() => { s.textContent = was; }, 1600);
}));
