{
// ================= данные (из настроек плагинов сервера) =================
// who: all — всем игрокам, mayor — мэру и должностям с нужным правом, rank — с привилегией
const CMDS = [
  // основное
  { c: '/menu', a: '/m', d: 'Главное меню: ежедневные и недельные награды, квесты, навыки, твой город, ссылки', who: 'all', g: 'Основное' },
  { c: '/register пароль пароль', d: 'Регистрация при первом входе', who: 'all', g: 'Основное' },
  { c: '/login пароль', d: 'Вход в аккаунт', who: 'all', g: 'Основное' },
  { c: '/spawn', a: '/lobby', d: 'Телепорт на спавн: 20 секунд стоять на месте (быстрее — с вокзала)', who: 'all', g: 'Телепорты' },
  { c: '/home', d: 'Телепорт домой, отсчёт 5 сек, перезарядка 5 мин', who: 'all', g: 'Телепорты' },
  { c: '/sethome', d: 'Поставить точку дома', who: 'all', g: 'Телепорты' },
  { c: '/rtp', d: 'Случайный телепорт по своему региону, вдали от городов. Перезарядка 10 мин', who: 'all', g: 'Телепорты' },
  { c: '/city spawn', d: 'Телепорт в свой город, отсчёт 5 сек, перезарядка 5 мин', who: 'all', g: 'Телепорты' },
  { c: '/pvp', d: 'Снять защиту новичка раньше срока (действует 2 часа игры)', who: 'all', g: 'Основное' },
  // деньги
  { c: '/balance', a: '/bal, /money', d: 'Твой баланс', who: 'all', g: 'Деньги и обмен' },
  { c: '/pay ник сумма', d: 'Перевести деньги игроку', who: 'all', g: 'Деньги и обмен' },
  { c: '/trade ник', d: 'Безопасный обмен вещами и деньгами (или Shift+ПКМ по игроку)', who: 'all', g: 'Деньги и обмен' },
  { c: '/coins', a: '/койны', d: 'Баланс койнов (донат-валюта)', who: 'all', g: 'Деньги и обмен' },
  { c: '/cases', a: '/кейсы', d: 'Твои кейсы', who: 'all', g: 'Деньги и обмен' },
  // город — житель
  { c: '/city', a: '/c', d: 'Меню своего города, а если города нет — список всех городов', who: 'all', g: 'Город' },
  { c: '/city help', d: 'Список команд города в игре', who: 'all', g: 'Город' },
  { c: '/city create название', d: 'Основать город (1 000 монет)', who: 'all', g: 'Город' },
  { c: '/city list', d: 'Все города сервера', who: 'all', g: 'Город' },
  { c: '/city info город', d: 'Информация о городе', who: 'all', g: 'Город' },
  { c: '/city join город', d: 'Подать заявку в город', who: 'all', g: 'Город' },
  { c: '/city seek', d: 'Общая заявка: её увидят все города', who: 'all', g: 'Город' },
  { c: '/city accept город', d: 'Принять приглашение в город', who: 'all', g: 'Город' },
  { c: '/city leave', d: 'Выйти из города', who: 'all', g: 'Город' },
  { c: '/city deposit сумма', d: 'Положить деньги в казну города', who: 'all', g: 'Город' },
  { c: '/city track номер', d: 'Отследить посылку, отправленную почтой', who: 'all', g: 'Город' },
  // город — мэр
  { c: '/city invite ник', d: 'Пригласить игрока в город', who: 'mayor', g: 'Управление городом' },
  { c: '/city accept ник / deny ник', d: 'Принять или отклонить заявку игрока', who: 'mayor', g: 'Управление городом' },
  { c: '/city kick ник', d: 'Выгнать жителя', who: 'mayor', g: 'Управление городом' },
  { c: '/city claim', d: 'Присоединить чанк, в котором стоишь (из казны)', who: 'mayor', g: 'Управление городом' },
  { c: '/city unclaim', d: 'Отказаться от чанка', who: 'mayor', g: 'Управление городом' },
  { c: '/city setspawn', d: 'Точка спавна города', who: 'mayor', g: 'Управление городом' },
  { c: '/city withdraw сумма', d: 'Снять деньги из казны', who: 'mayor', g: 'Управление городом' },
  { c: '/city transfer ник', d: 'Передать пост мэра', who: 'mayor', g: 'Управление городом' },
  { c: '/city disband', d: 'Распустить город (он станет руинами)', who: 'mayor', g: 'Управление городом' },
  { c: '/coalition', a: '/коалиция', d: 'Меню коалиции: создать, пригласить, общая казна', who: 'mayor', g: 'Управление городом' },
  { c: '/coalition accept / deny / leave', d: 'Принять или отклонить приглашение, выйти из коалиции', who: 'mayor', g: 'Управление городом' },
  // война
  { c: '/war list', a: '/война', d: 'Идущие войны', who: 'all', g: 'Война' },
  { c: '/war join город', d: 'Записаться наёмником за город', who: 'all', g: 'Война' },
  { c: '/war vote минуты', d: 'Голос за время подготовки к бою', who: 'all', g: 'Война' },
  { c: '/war declare город', d: 'Объявить войну (только мэр, ратуша 3+ ур.)', who: 'mayor', g: 'Война' },
  { c: '/war accept / deny', d: 'Принять или отклонить объявление войны', who: 'mayor', g: 'Война' },
  { c: '/war ally город', d: 'Вступить в войну союзником по коалиции', who: 'mayor', g: 'Война' },
  { c: '/war restore', d: 'Восстановить город из руин', who: 'mayor', g: 'Война' },
  // ивенты
  { c: '/race join', a: '/гонка', d: 'Записаться на небесную гонку', who: 'all', g: 'Ивенты' },
  { c: '/race leave', d: 'Выйти из гонки', who: 'all', g: 'Ивенты' },
  // привилегии — команды младших доступны старшим
  { c: '/ranks', a: '/привилегии', d: 'Все привилегии и твои бонусы', who: 'all', g: 'Привилегии' },
  { c: '/kit', d: 'Окно китов: забрать набор своей привилегии', who: 'rank', r: 'Рыцарь+', g: 'Привилегии' },
  { c: '/hat', d: 'Надеть блок или предмет из руки на голову', who: 'rank', r: 'Рыцарь+', g: 'Привилегии' },
  { c: '/craft', a: '/wb', d: 'Верстак в кармане', who: 'rank', r: 'Рыцарь+', g: 'Привилегии' },
  { c: '/trash', d: 'Мусорка', who: 'rank', r: 'Рыцарь+', g: 'Привилегии' },
  { c: '/sethome имя', d: 'Ещё одна точка дома (Рыцарь — 2, Барон — 3, Граф — 5, Герцог — 7, Император — 10)', who: 'rank', r: 'Рыцарь+', g: 'Привилегии' },
  { c: '/homes', d: 'Список своих домов', who: 'all', g: 'Телепорты' },
  { c: '/delhome имя', d: 'Удалить точку дома', who: 'all', g: 'Телепорты' },
  { c: '/stonecutter', d: 'Камнерез в кармане', who: 'rank', r: 'Барон+', g: 'Привилегии' },
  { c: '/loom', d: 'Ткацкий станок в кармане', who: 'rank', r: 'Барон+', g: 'Привилегии' },
  { c: '/cartography', d: 'Стол картографа в кармане', who: 'rank', r: 'Барон+', g: 'Привилегии' },
  { c: '/ec', d: 'Эндер-сундук откуда угодно', who: 'rank', r: 'Граф+', g: 'Привилегии' },
  { c: '/grindstone', d: 'Точило в кармане', who: 'rank', r: 'Граф+', g: 'Привилегии' },
  { c: '/smithing', d: 'Стол кузнеца в кармане', who: 'rank', r: 'Граф+', g: 'Привилегии' },
  { c: '/anvil', d: 'Наковальня в кармане', who: 'rank', r: 'Герцог+', g: 'Привилегии' },
  { c: '/feed', d: 'Утолить голод (Герцог — раз в 10 мин, Император — раз в 3 мин)', who: 'rank', r: 'Герцог+', g: 'Привилегии' },
  { c: '/particles', d: 'Частицы за спиной: вкл/выкл', who: 'rank', r: 'Герцог+', g: 'Привилегии' },
  { c: '/ptime day / night / reset', d: 'Своё время суток', who: 'rank', r: 'Герцог+', g: 'Привилегии' },
  { c: '/pweather clear / rain / reset', d: 'Своя погода', who: 'rank', r: 'Герцог+', g: 'Привилегии' },
  { c: '/announce текст', d: 'Объявление на весь сервер, раз в сутки', who: 'rank', r: 'Император', g: 'Привилегии' },
];
const WHO = { all: 'всем', mayor: 'мэр / должность', rank: '' };

const REGIONS = [
  { id: 'plains', n: 'Равнины', c: '#7bd36a', i: '🌾', b: ['Самый безопасный регион', 'Без бафов'], ev: ['Тёплый ветер', 'регенерация и быстрый урожай'],
    sk: [['Крепкое здоровье', '+2 сердца'], ['Мягкое падение', '−50% урона от падения'], ['Второе дыхание', 'ПКМ хлебом лечит 6 сердец']] },
  { id: 'savanna', n: 'Саванна', c: '#e8a33c', i: '🦒', b: ['Скорость', 'Приплод животных'], ev: ['Великая миграция', 'стада животных, лишний лут с охоты'],
    sk: [['Быстрые ноги', 'постоянная скорость I'], ['Охотник', '+25% урона по мобам'], ['Рык льва', 'ПКМ костью: сила и скорость на 8 сек']] },
  { id: 'desert', n: 'Пустыня', c: '#f2d36b', i: '🏜', b: ['Опыт', 'Шанс редкого лута'], ev: ['Песчаная буря', 'песок и гравий чаще дают клад'],
    sk: [['Выносливость', 'голод вдвое медленнее'], ['Мудрость песков', '+50% опыта'], ['Песчаный рывок', 'ПКМ самородком: рывок на 12 блоков']] },
  { id: 'volcano', n: 'Вулкан', c: '#ff5a3c', i: '🌋', b: ['Урон', 'Опыт', 'Редкие ресурсы'], ev: ['Метеоритный дождь', 'на месте падения — метеоритная руда'],
    sk: [['Жаростойкость', 'огонь и магма не ранят'], ['Ярость вулкана', '+20% урона вблизи'], ['Огненный кулак', 'удары поджигают на 3 сек']] },
  { id: 'tropics', n: 'Тропики', c: '#3fbf6a', i: '🌴', b: ['Урожай'], ev: ['Тропический ливень', 'посевы растут втрое быстрее'],
    sk: [['Щедрый урожай', '50% шанс двойного урожая'], ['Сок жизни', 'еда даёт регенерацию'], ['Лиана', 'ПКМ лианой: прыжок вверх']] },
  { id: 'swamp', n: 'Болота', c: '#3fb8a8', i: '🐸', b: ['Зелья', 'Лут с мобов'], ev: ['Ядовитый туман', 'мобы дают двойной лут'],
    sk: [['Иммунитет', 'яд и иссушение не действуют'], ['Ядовитые удары', '35% шанс отравить'], ['Ядовитый туман', 'ПКМ слизью: облако яда']] },
  { id: 'glacier', n: 'Ледники', c: '#7fd8ff', i: '🧊', b: ['Урон', 'Прочность брони'], ev: ['Экстремальный мороз', 'ледяные кристаллы из льда и снега'],
    sk: [['Ледяной удар', 'ПКМ осколком: оглушение 2,5 сек'], ['Холод', 'удары замедляют'], ['Ледяная броня', '−20% урона']] },
  { id: 'mountains', n: 'Горы', c: '#b9bcc6', i: '⛰', b: ['Руда', 'Удача кирки'], ev: ['Камнепад', 'руда даёт вдвое больше'],
    sk: [['Шахтёр', 'кирка копает 3×1'], ['Проходчик', 'кирка копает 3×3'], ['Горный мастер', 'кирка копает 5×5']] },
];

const WEATHER = [
  ['Пустыня', 'Песчаная буря', 'плохо видно, замедление', 'песок и гравий чаще дают клад'],
  ['Вулкан', 'Метеоритный дождь', 'огненные метеориты и гейзеры', 'на месте падения — метеоритная руда'],
  ['Тропики', 'Тропический ливень', 'гроза', 'посевы растут втрое быстрее, рыбалка удачнее'],
  ['Болота', 'Ядовитый туман', 'яд без шлема', 'мобы дают двойной лут'],
  ['Ледники', 'Экстремальный мороз', 'холод ранит без кожаной брони или костра рядом', 'ледяные кристаллы из льда и снега'],
  ['Горы', 'Камнепад', 'с неба падают камни', 'руда даёт вдвое больше'],
  ['Саванна', 'Великая миграция', '—', 'стада животных, с охоты лишний лут'],
  ['Равнины', 'Тёплый ветер', '—', 'регенерация и быстрый урожай'],
];

const BUILDS = [
  { n: 'Ратуша', c: '#ffcc33', i: '🏛', s: 'сердце города, бесплатно', p: ['Строится за 1,5 минуты', 'Сама приватит землю под собой', 'Уровень открывает чанки, постройки и войну'], req: 'Первая постройка города' },
  { n: 'Склад', c: '#c79a5b', i: '📦', s: 'общие сундуки', p: ['Сундуки внутри здания — склад города', 'Доступ только по праву «Склад»', 'С уровнем больше места'], req: 'Нужна ратуша' },
  { n: 'Почта', c: '#f2c230', i: '✉', s: 'посылки между городами', p: ['До 54 / 162 / 270 слотов в посылке', 'Скорость 4 / 6 / 10 блоков/сек', 'Плата за отправку идёт в казну'], req: 'Нужна ратуша' },
  { n: 'Вокзал', c: '#4f9bff', i: '🚉', s: 'поездки между городами', p: ['В пути 5 / 4 / 3 сек', 'Скидка 0 / 10 / 20% на билет', 'Цену билета до города ставит мэр'], req: 'Ратуша 2 уровня' },
  { n: 'Рынок', c: '#5ee08a', i: '🛒', s: 'свой рынок с прилавками', p: ['Комиссия на спавне 5% вместо 10%', 'Залог аукциона 1% вместо 3%', 'Жители ставят прилавки'], req: 'Ратуша 2 уровня; здание строите сами и выделяете топориком' },
  { n: 'Банк', c: '#ffd75e', i: '🏦', s: 'проценты на казну', p: ['+1 / 1,5 / 2% казны в сутки', 'Потолок 2 000 / 4 000 / 7 000 в сутки', 'На войне защищает 10 / 20 / 30% казны'], req: 'Нужна ратуша' },
  { n: 'Кузница', c: '#ff8a4a', i: '⚒', s: 'ремонт вещей', p: ['Ремонт: 0,5 / 0,35 / 0,2 за единицу прочности', 'Сброс «Слишком дорого»: 800 / 500 / 300', 'Меню — из «Построек»'], req: 'Нужна ратуша' },
  { n: 'Казарма', c: '#ff4a4a', i: '🛡', s: 'сила защитников', p: ['В бою на своей земле — регенерация', '+2 сердца защитникам', 'На 3 уровне — сопротивление'], req: 'Нужна ратуша' },
  { n: 'Больница', c: '#ff7aa8', i: '🏥', s: 'возрождение в городе', p: ['Возрождение в городе', 'Сытость и регенерация после смерти', 'Со 2 уровня половина опыта остаётся'], req: 'Нужна ратуша' },
  { n: 'Сторожевая башня', c: '#9fc3ff', i: '🔔', s: 'можно строить несколько', p: ['Сообщает о чужаках на территории', '2 ур. — ник, 3 ур. — координаты', 'На войне враги в городе светятся'], req: 'Нужна ратуша' },
];

const PERMS = ['Заявки', 'Выгонять жителей', 'Назначать должности', 'Создавать должности', 'Видеть казну', 'Снимать из казны',
  'Приватить чанки', 'Строить и ломать', 'Сундуки и печи', 'Настройки города', 'Точка спавна', 'Размещать постройки', 'Склад', 'Участки'];

const NAMES = { 'any-logs': 'любые брёвна', 'any-planks': 'любые доски', cobblestone: 'булыжник', iron_ingot: 'железо', coal: 'уголь', stone_bricks: 'каменный кирпич',
  glass: 'стекло', gold_ingot: 'золото', redstone: 'редстоун', diamond: 'алмазы', iron_block: 'блоки железа', gold_block: 'блоки золота', quartz_block: 'кварц',
  lapis_block: 'блоки лазурита', polished_deepslate: 'полир. сланец', emerald: 'изумруды', obsidian: 'обсидиан', deepslate_bricks: 'сланцевый кирпич',
  diamond_block: 'блоки алмазов', emerald_block: 'блоки изумрудов', amethyst_shard: 'аметист' };
const HALL = [
  [2, 0, 0, [], { 'any-logs': 256, cobblestone: 512, iron_ingot: 48, coal: 64 }],
  [3, 10000, 3, [], { 'any-logs': 512, stone_bricks: 512, iron_ingot: 128, glass: 192, gold_ingot: 32 }],
  [4, 30000, 8, ['почта', 'вокзал', 'банк'], { 'any-logs': 768, stone_bricks: 1024, iron_ingot: 256, gold_ingot: 96, glass: 256, redstone: 128, diamond: 8 }],
  [5, 60000, 8, ['почта', 'вокзал', 'банк'], { 'any-planks': 1024, stone_bricks: 1536, iron_block: 32, gold_block: 16, quartz_block: 128, diamond: 24, lapis_block: 16 }],
  [6, 120000, 12, ['+ склад', 'рынок'], { 'any-logs': 1536, polished_deepslate: 1024, iron_block: 64, gold_block: 48, diamond: 48, emerald: 32, obsidian: 64 }],
  [7, 250000, 15, ['+ склад', 'рынок'], { deepslate_bricks: 2048, iron_block: 128, gold_block: 96, diamond_block: 12, emerald_block: 8, amethyst_shard: 128, obsidian: 128 }],
];
const CHUNKS = [32, 50, 80, 120, 170, 230, 300];
const SMALL = [
  [2, 5000, 'ратуша 2', { 'any-logs': 256, stone_bricks: 256, iron_ingot: 64 }],
  [3, 20000, 'ратуша 4', { stone_bricks: 512, iron_block: 16, gold_ingot: 64, glass: 128, diamond: 8 }],
];
const PRICES = [['Пшеница', 2], ['Железо', 6], ['Золото', 15], ['Изумруд', 40], ['Алмаз', 90], ['Незерит. лом', 600]];

// ================= вывод =================
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const fmt = n => n.toLocaleString('ru-RU');
const items = o => Object.entries(o).map(([k, v]) => `${NAMES[k] || k} ${fmt(v)}`).join(', ');

// команды
const GROUPS = ['Все', ...new Set(CMDS.map(c => c.g))];
let group = 'Все', query = '';
$('cmdTabs').innerHTML = GROUPS.map(g => `<button data-g="${esc(g)}" class="${g === group ? 'on' : ''}">${esc(g)}</button>`).join('');
$('cmdTabs').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  group = b.dataset.g;
  $('cmdTabs').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
  renderCmds();
});
const hl = s => {
  const t = esc(s);
  if (!query) return t;
  const q = esc(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return t.replace(new RegExp(q, 'gi'), m => `<mark>${m}</mark>`);
};
function renderCmds() {
  const q = query.toLowerCase();
  const list = CMDS.filter(c => (group === 'Все' || c.g === group) &&
    (!q || (c.c + ' ' + (c.a || '') + ' ' + c.d + ' ' + c.g).toLowerCase().includes(q)));
  $('cmdList').innerHTML = list.length ? list.map(c => `
    <div class="cmd" data-copy="${esc(c.c.split(' / ')[0].replace(/ (ник|сумма|город|название|номер|минуты|пароль).*$/, ' '))}">
      <code>${hl(c.c)}${c.a ? `<span class="alias">${esc(c.a)}</span>` : ''}</code>
      <p>${hl(c.d)}</p>
      <span class="tag ${c.who}">${esc(c.who === 'rank' ? c.r : WHO[c.who])}</span>
    </div>`).join('') : `<div class="empty">Ничего не нашлось. Попробуй другое слово.</div>`;
}
renderCmds();
$('cmdList').addEventListener('click', e => {
  const r = e.target.closest('.cmd'); if (!r) return;
  const txt = r.dataset.copy.trimEnd() + (r.dataset.copy.endsWith(' ') ? ' ' : '');
  navigator.clipboard?.writeText(txt).then(() => toast('Скопировано: ' + txt.trim())).catch(() => toast(txt.trim()));
});
let tt;
function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('show'), 1600); }

// регионы
$('regionGrid').innerHTML = REGIONS.map(r => `
  <article class="card" style="--c:${r.c}">
    <div class="ico">${r.i}</div>
    <h3>${esc(r.n)}</h3>
    <ul>${r.b.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <div class="ev">Ивент: <b>${esc(r.ev[0])}</b><br>${esc(r.ev[1])}</div>
    <details><summary>Навыки</summary><div>${r.sk.map((s, i) => `<span><i>${i + 1}. ${esc(s[0])}</i> — ${esc(s[1])}</span>`).join('')}<span>…и ещё 3 ступени</span></div></details>
  </article>`).join('');

// постройки
$('buildGrid').innerHTML = BUILDS.map(b => `
  <article class="card" style="--c:${b.c}">
    <div class="ico">${b.i}</div>
    <h3>${esc(b.n)}</h3>
    <div class="sub">${esc(b.s)}</div>
    <ul>${b.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <div class="req">${esc(b.req)}</div>
  </article>`).join('');

$('permList').innerHTML = PERMS.map(p => `<span>${esc(p)}</span>`).join('');

// улучшения
$('hallTbl').innerHTML = `<thead><tr><th>Уровень</th><th>Чанков</th><th>Казна</th><th>Жителей</th><th>Постройки</th><th>Ресурсы</th></tr></thead><tbody>` +
  `<tr><td>1</td><td class="num">32</td><td class="num">—</td><td class="num">—</td><td>—</td><td>бесплатно</td></tr>` +
  HALL.map(([l, m, mem, b, it]) => `<tr><td>${l}</td><td class="num">${CHUNKS[l - 1]}</td><td class="num">${m ? fmt(m) : '—'}</td><td class="num">${mem || '—'}</td><td>${esc(b.join(', ') || '—')}</td><td>${esc(items(it))}</td></tr>`).join('') + `</tbody>`;
$('smallTbl').innerHTML = `<thead><tr><th>Уровень</th><th>Казна</th><th>Условие</th><th>Ресурсы</th></tr></thead><tbody>` +
  SMALL.map(([l, m, rq, it]) => `<tr><td>${l}</td><td class="num">${fmt(m)}</td><td>${esc(rq)}</td><td>${esc(items(it))}</td></tr>`).join('') + `</tbody>`;

// погода
$('weatherTbl').innerHTML = `<thead><tr><th>Регион</th><th>Ивент</th><th>Опасность</th><th>Награда</th></tr></thead><tbody>` +
  WEATHER.map(w => `<tr><td>${esc(w[0])}</td><td>${esc(w[1])}</td><td>${esc(w[2])}</td><td>${esc(w[3])}</td></tr>`).join('') + `</tbody>`;

// цены
$('priceStrip').innerHTML = `<div class="price-cap">Базовые цены за штуку — от них рынок начинает движение:</div>` +
  PRICES.map(([n, p]) => `<div><span>${esc(n)}</span><b>${fmt(p)}</b></div>`).join('');

// оглавление + подсветка текущего раздела
const secs = [...document.querySelectorAll('.sec[id]')];
$('toc').innerHTML = secs.map(s => `<a href="#${s.id}">${esc(s.querySelector('h2').textContent)}</a>`).join('');
const links = [...$('toc').querySelectorAll('a')];
function spy() {
  const line = innerHeight * 0.3;
  let cur = null;
  for (const s of secs) if (!s.classList.contains('hide') && s.getBoundingClientRect().top < line) cur = s.id;
  links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
}
addEventListener('scroll', spy, { passive: true });
spy();

// поиск: фильтрует команды и скрывает разделы, где слова нет
const quick = ['дом', 'почта', 'налог', 'война', 'рынок', 'гонка', 'кейс'];
$('quick').innerHTML = quick.map(q => `<button>${q}</button>`).join('');
$('quick').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('q').value = b.textContent; onSearch(); } });
$('q').addEventListener('input', onSearch);
function onSearch() {
  query = $('q').value.trim();
  const q = query.toLowerCase();
  renderCmds();
  secs.forEach(s => s.classList.toggle('hide', !!q && s.id !== 'commands' && !s.textContent.toLowerCase().includes(q)));
  const cmdHit = $('cmdList').querySelector('.cmd');
  $('commands').classList.toggle('hide', !!q && !cmdHit);
}
}

// адрес сервера: копирование по клику
document.querySelectorAll('.ip-copy').forEach(b => b.addEventListener('click', () => {
  navigator.clipboard?.writeText(b.dataset.ip);
  const s = b.querySelector('span'), was = s.textContent;
  s.textContent = 'скопировано ✓';
  setTimeout(() => { s.textContent = was; }, 1600);
}));
