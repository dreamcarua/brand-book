// =====================================================================
// DreamCar Global Header v2.0 — одне меню за роллю, українські назви, пошук по назвах розділів
// =====================================================================
// Універсальний sticky-header для:
//   • brand.dreamcar.ua (брендбук, всі розділи)
//   • team.dreamcar.ua (Hub, Tasks, HQ, Onboarding, Orgchart, Survey, Regulations, News)
//
// Підключення:
//   <script src="https://brand.dreamcar.ua/assets/global-header.js" defer></script>
// =====================================================================

(function () {
  'use strict';

  if (window.__dreamcarGlobalHeader) return;
  window.__dreamcarGlobalHeader = true;

  const BRAND_BASE = 'https://brand.dreamcar.ua';
  const TEAM_BASE  = 'https://team.dreamcar.ua';
  const DASHBOARD_BASE = 'https://dashboard.dreamcar.ua';
  const LOGO_SVG   = BRAND_BASE + '/assets/logo/dreamcar-racing-plate.svg';

  const host = window.location.hostname;
  const path = window.location.pathname;
  const isBrand = host.includes('brand.') || host.includes('dreamcarua.github.io/brand-book');
  const isTeam  = host.includes('team.')  || host.includes('dreamcarua.github.io/dreamcar-team');
  const isDashboard = host.includes('dashboard.');

  // v2.0: один список пунктів для шапки, панелі «Ще» і пошуку. Назва розділу всюди однакова, українською.
  // Меню лише показує або ховає посилання. Права, як і раніше, перевіряє база.
  // only: 'money' = CEO, COO, CFO; 'garage' = лише коли база підтвердила доступ (garage_me).
  const on = (p) => isTeam && path.startsWith(p);
  const ITEMS = [
    { key: 'projects',  g: 'Робота', label: 'Проєкти',   url: TEAM_BASE + '/projects/',  active: on('/projects') || on('/general'), words: 'projects general план акції календар запуск' },
    { key: 'garage',    g: 'Робота', label: 'Машини',    url: TEAM_BASE + '/garage/',    active: on('/garage'), only: 'garage', words: 'garage авто попит' },
    { key: 'smm',       g: 'Робота', label: 'SMM',       url: TEAM_BASE + '/hq/',        active: on('/hq'), words: 'смм hq публікації пости контент' },
    { key: 'retention', g: 'Робота', label: 'Ретеншн',   url: TEAM_BASE + '/retention/', active: on('/retention'), words: 'retention розсилки розсилка email telegram viber' },
    { key: 'tasks',     g: 'Робота', label: 'Задачі',    url: TEAM_BASE + '/tasks/',     active: on('/tasks'), words: 'tasks завдання справи' },
    { key: 'autosvit',  g: 'Робота', label: 'Автосвіт',  url: TEAM_BASE + '/autosvit/',  active: on('/autosvit'), words: 'ідеї приводи' },
    { key: 'comments',  g: 'Робота', label: 'Коментарі', url: TEAM_BASE + '/comments/',  active: on('/comments'), words: 'comments учасники з коментарів instagram' },
    { key: 'dashboard', g: 'Гроші й цифри', label: 'Дашборд', url: DASHBOARD_BASE + '/', active: isDashboard && !/^\/(finance|kasa)/.test(path), words: 'dashboard аналітика продажі оплати реклама' },
    { key: 'finance',   g: 'Гроші й цифри', label: 'Фінанси', url: DASHBOARD_BASE + '/finance/', active: isDashboard && path.startsWith('/finance'), only: 'money', words: 'finance p&l прибуток витрати' },
    { key: 'kasa',      g: 'Гроші й цифри', label: 'Каса',    url: DASHBOARD_BASE + '/kasa/',    active: isDashboard && path.startsWith('/kasa'), only: 'money', words: 'kasa рахунки фоп банк готівка звірка' },
    { key: 'partners',  g: 'Гроші й цифри', label: 'Партнери', url: TEAM_BASE + '/partners/', active: on('/partners'), only: 'money', words: 'partners' },
    { key: 'brand',     g: 'Довідка', label: 'Брендбук',   url: BRAND_BASE + '/', active: isBrand, words: 'brand book лого кольори голос' },
    { key: 'onboard',   g: 'Довідка', label: 'Онбординг',  url: TEAM_BASE + '/onboarding.html', active: isTeam && path.includes('onboarding'), words: 'onboarding навчання новачок' },
    { key: 'inventory', g: 'Довідка', label: 'Склад',      url: TEAM_BASE + '/inventory/', active: on('/inventory'), words: 'inventory мерч' },
    { key: 'info',      g: 'Довідка', label: 'Усе інше',   url: TEAM_BASE + '/info.html', active: isTeam && (path.includes('info.html') || path.includes('orgchart') || path.startsWith('/news') || path.startsWith('/regulations') || path.includes('survey')), words: 'info новини регламенти опитування аудиторія news' },
  ];
  // Що стоїть у рядку шапки. Решта під кнопкою «Ще».
  const BAR = {
    money: ['projects', 'garage', 'smm', 'retention', 'dashboard', 'finance', 'kasa'],
    buyer: ['dashboard'],
    team:  ['projects', 'garage', 'smm', 'retention', 'tasks', 'dashboard'],
  };
  // Розділи всередині сторінок: лише для пошуку.
  const SECTIONS = [
    ['SMM', '/hq/#calendar', 'Календар публікацій'], ['SMM', '/hq/#board', 'Дошка погоджень SMM', 'погодження'],
    ['SMM', '/hq/#library', 'Бібліотека креативів', 'фото відео файли'], ['SMM', '/hq/#checklist', 'Чек-лист проєкту'],
    ['SMM', '/hq/instagram-analytics.html', 'Instagram-аналітика', 'інстаграм'],
    ['Ретеншн', '/retention/#board', 'Погодження розсилок'], ['Ретеншн', '/retention/#calendar', 'Календар розсилок'], ['Ретеншн', '/retention/#templates', 'Шаблони розсилок'],
    ['Проєкти', '/projects/#calendar', 'Зведений календар'], ['Проєкти', '/projects/#all', 'Усі проєкти'],
    ['Дашборд', 'D/#projects', 'Продажі за проєктами'], ['Дашборд', 'D/#sources', 'Джерела'], ['Дашборд', 'D/#campaigns', 'Кампанії'], ['Дашборд', 'D/#content', 'Оголошення', 'креативи'],
    ['Дашборд', 'D/#terms', 'Виконавець', 'байєр fortunatos'], ['Дашборд', 'D/#deals', 'Таблиця замовлень', 'угоди оплати клієнт'],
    ['Дашборд', 'D/meta-analytics/', 'Meta за проєктами', 'реклама facebook roas'], ['Дашборд', 'D/pricing-analysis/', 'Цінова стратегія', 'ціна токена'], ['Дашборд', 'D/upsell-ab/', 'A/B апселу', 'upsell'],
  ].map((x) => ({ group: x[0], url: x[1][0] === 'D' ? DASHBOARD_BASE + x[1].slice(1) : TEAM_BASE + x[1], label: x[2], words: x[3] || '' }));

  const store = { get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (_) {} } };
  let role = isBrand ? '' : (store.get('dc-role') || '');
  let garage = !isBrand && store.get('dc-garage') === '1';
  const isMoney = () => ['ceo', 'coo', 'cfo'].includes(role);
  const allowed = (l) => !l.only || (l.only === 'money' ? isMoney() : garage) || l.active;
  const barKeys = () => BAR[isMoney() ? 'money' : role === 'buyer' ? 'buyer' : 'team'];

  const css = `
    :root {
      --dc-header-h: 56px;
      --dc-header-h-mobile: 54px;
      --dc-z: 999;
      --dc-red: #E30613;
      --dc-red-hover: #ff1a2b;
      --dc-red-active: #b8050f;
    }
    body { padding-top: var(--dc-header-h); }
    @media (max-width: 720px) { body { padding-top: var(--dc-header-h-mobile); } }
    .dc-gh {
      position: fixed; top: 0; left: 0; right: 0;
      height: var(--dc-header-h);
      z-index: var(--dc-z);
      background: rgba(10,10,10,0.96);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid #2A2A2A;
      display: flex; align-items: center;
      padding: 0 18px; gap: 14px;
      font-family: 'JetBrains Mono', 'SF Mono', monospace;
      color: #fff;
    }
    .dc-gh-logo { display: flex; align-items: center; gap: 8px; text-decoration: none; flex-shrink: 0; height: 100%; }
    .dc-gh-logo img { height: 36px; width: auto; display: block; }
    .dc-gh-logo-fallback { font-family: 'Archivo Black', sans-serif; font-size: 14px; letter-spacing: 0.04em; color: #fff; text-transform: uppercase; display: none; }
    .dc-gh-logo-fallback .red { color: #E30613; }
    .dc-gh-logo img.broken + .dc-gh-logo-fallback { display: inline; }
    .dc-gh-nav { display: flex; align-items: center; gap: 2px; flex: 1; justify-content: flex-end; overflow-x: auto; scrollbar-width: none; }
    .dc-gh-nav::-webkit-scrollbar { display: none; }
    .dc-gh-nav a {
      display: inline-flex; align-items: center; height: 36px; padding: 0 12px;
      color: #C4C4C4; text-decoration: none; white-space: nowrap; border-radius: 4px;
      font: 600 14px/1 'Manrope', system-ui, sans-serif;
    }
    .dc-gh-nav a.active, .dc-gh-panel a.active { color: #fff !important; background: rgba(227,6,19,0.18) !important; box-shadow: inset 0 -2px 0 #E30613; }
    @media (hover: hover) { .dc-gh-nav a:hover, .dc-gh-panel a:hover { color: #fff !important; background: rgba(255,255,255,0.08); } }
    .dc-gh-right { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
    .dc-gh-burger {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; border: 1px solid #2A2A2A;
      color: #fff; padding: 7px 12px; cursor: pointer;
      font: 600 14px/1 'Manrope', system-ui, sans-serif; min-height: 36px; border-radius: 4px;
      transition: border-color 120ms, background 120ms;
    }
    .dc-gh-burger:hover { border-color: #E30613; background: rgba(227,6,19,0.06); }
    .dc-gh-burger .dc-gh-burger-icon { font-size: 16px; line-height: 1; }
    .dc-gh-burger .dc-gh-burger-label { display: inline; }
    @media (max-width: 380px) { .dc-gh-burger { padding: 7px 10px; } .dc-gh-burger .dc-gh-burger-label { display: none; } }

    .dc-gh-search-btn {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; border: 1px solid #2A2A2A;
      color: #fff; padding: 7px 12px; cursor: pointer;
      font: 600 14px/1 'Manrope', system-ui, sans-serif; min-height: 36px; border-radius: 4px;
      transition: border-color 120ms, background 120ms; flex-shrink: 0;
    }
    .dc-gh-search-btn:hover { border-color: #E30613; background: rgba(227,6,19,0.06); }
    .dc-gh-search-btn .dc-gh-search-ico { font-size: 16px; line-height: 1; }
    .dc-gh-search-btn .dc-gh-search-lbl { display: inline; }
    @media (max-width: 380px) { .dc-gh-search-btn { padding: 7px 10px; } .dc-gh-search-btn .dc-gh-search-lbl { display: none; } }

    .dc-gh-search-overlay { position: fixed; inset: 0; z-index: calc(var(--dc-z) + 1); background: rgba(0,0,0,0.85); backdrop-filter: blur(8px); display: none; flex-direction: column; padding: 0; }
    .dc-gh-search-overlay.show { display: flex; }
    .dc-gh-search-overlay-head { display: flex; align-items: center; gap: 12px; padding: 18px 22px; border-bottom: 1px solid #2A2A2A; background: rgba(10,10,10,0.92); }
    .dc-gh-search-overlay-head input { flex: 1; background: transparent; border: none; outline: none; color: #fff; font-family: 'Manrope', sans-serif; font-size: 22px; letter-spacing: 0.01em; padding: 4px 0; }
    .dc-gh-search-overlay-head input::placeholder { color: #555; }
    .dc-gh-search-overlay-head .dc-gh-search-close { background: transparent; border: 1px solid #2A2A2A; color: #fff; padding: 8px 14px; cursor: pointer; font: 600 14px/1 'Manrope', system-ui, sans-serif; min-height: 44px; border-radius: 4px; }
    .dc-gh-search-overlay-head .dc-gh-search-close:hover { border-color: #E30613; }
    .dc-gh-search-overlay-body { flex: 1; overflow-y: auto; padding: 22px; max-width: 880px; width: 100%; margin: 0 auto; }
    .dc-gh-search-section { margin-bottom: 24px; }
    .dc-gh-search-section-title { font: 600 13px/1.3 'Manrope', system-ui, sans-serif; color: #A8A8A8; margin-bottom: 10px; font-weight: 700; }
    .dc-gh-search-result { display: flex; align-items: center; gap: 14px; padding: 12px 14px; margin-bottom: 6px; background: #141414; border: 1px solid #2A2A2A; border-radius: 4px; cursor: pointer; text-decoration: none; color: #fff; transition: border-color 120ms, background 120ms; }
    .dc-gh-search-result:hover { border-color: #E30613; background: rgba(227,6,19,0.06); }
    .dc-gh-search-result .dc-gh-result-icon { font-size: 18px; }
    .dc-gh-search-result .dc-gh-result-info { flex: 1; min-width: 0; }
    .dc-gh-search-result .dc-gh-result-title { font-family: 'Manrope', sans-serif; font-size: 14px; font-weight: 600; margin-bottom: 2px; color: #fff; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dc-gh-search-result .dc-gh-result-meta { font: 500 13px/1.3 'Manrope', system-ui, sans-serif; color: #A8A8A8; }
    .dc-gh-search-result mark { background: #E30613; color: #fff; padding: 0 2px; }
    .dc-gh-search-empty { color: #A8A8A8; font: 500 14px/1.4 'Manrope', system-ui, sans-serif; padding: 12px 0; }
    .dc-gh-search-tip { color: #888; font-size: 11px; font-family: 'JetBrains Mono', monospace; letter-spacing: 0.1em; padding: 4px 0; }
    .dc-gh-search-tip kbd { background: #1f1f1f; border: 1px solid #333; padding: 1px 6px; border-radius: 3px; font-family: inherit; font-size: 10px; }

    @media (max-width: 920px) {
      .dc-gh { padding: 0 8px; height: var(--dc-header-h-mobile); gap: 8px; }
      .dc-gh-logo img { height: 28px; }
      .dc-gh-logo { flex-shrink: 0; }
      .dc-gh-nav { display: none; }
      .dc-gh-right { flex: 1 1 auto !important; display: flex !important; gap: 6px !important; min-width: 0 !important; justify-content: stretch !important; }
      .dc-gh-search-btn, .dc-gh-burger { flex: 1 1 0 !important; justify-content: center !important; padding: 8px 6px !important; gap: 6px !important; font-size: 13px !important; min-width: 0 !important; min-height: 40px !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }
      .dc-gh-search-btn .dc-gh-search-ico, .dc-gh-burger .dc-gh-burger-icon { font-size: 13px !important; flex-shrink: 0 !important; }
      .dc-gh-search-btn .dc-gh-search-lbl, .dc-gh-burger .dc-gh-burger-label { overflow: hidden !important; text-overflow: ellipsis !important; min-width: 0 !important; }
    }

    .dc-gh-panel { position: fixed; top: var(--dc-header-h); right: 12px; z-index: calc(var(--dc-z) + 1); display: none; gap: 20px; padding: 16px; background: #141414; border: 1px solid #2A2A2A; border-radius: 0 0 8px 8px; max-height: calc(100dvh - var(--dc-header-h)); overflow-y: auto; }
    .dc-gh-panel.show { display: flex; }
    .dc-gh-group { display: flex; flex-direction: column; gap: 2px; min-width: 160px; }
    .dc-gh-group b { padding: 0 12px 6px; font: 600 12px/1.3 'Manrope', system-ui, sans-serif; color: #A8A8A8; }
    .dc-gh-panel a { display: flex; align-items: center; min-height: 40px; padding: 0 12px; border-radius: 4px; color: #DDD; text-decoration: none; font: 600 14px/1.2 'Manrope', system-ui, sans-serif; }
    @media (max-width: 920px) {
      .dc-gh-panel { top: var(--dc-header-h-mobile); left: 0; right: 0; flex-direction: column; gap: 14px; border-width: 0 0 1px; border-radius: 0; max-height: calc(100dvh - var(--dc-header-h-mobile)); }
      .dc-gh-group { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
      .dc-gh-group b { grid-column: 1 / -1; padding: 0; }
      .dc-gh-panel a { min-height: 48px; border: 1px solid #2A2A2A; font-size: 15px; }
    }

    /* Світла тема сторінки (dc-theme.js, дашборд): меню теж світле, текст темний */
    html[data-dc-theme="light"] body .dc-gh, html[data-dc-theme="light"] body .dc-gh-panel { background: #fff !important; border-color: #e1e1e6 !important; color: #0a0a0a !important; }
    html[data-dc-theme="light"] body .dc-gh-logo-fallback { color: #0a0a0a; }
    html[data-dc-theme="light"] body .dc-gh-nav { background: transparent !important; }
    html[data-dc-theme="light"] body :is(.dc-gh-nav, .dc-gh-panel) a { color: #3c3c43 !important; border-color: #e1e1e6; }
    html[data-dc-theme="light"] body :is(.dc-gh-nav, .dc-gh-panel) a.active { color: #b8050f !important; background: rgba(227,6,19,0.08) !important; }
    @media (hover: hover) { html[data-dc-theme="light"] body :is(.dc-gh-nav, .dc-gh-panel) a:hover { color: #0a0a0a !important; background: #f0f0f3 !important; } }
    html[data-dc-theme="light"] body .dc-gh-group b { color: #6b6b73; }
    html[data-dc-theme="light"] body :is(.dc-gh-burger, .dc-gh-search-btn) { background: #fff !important; color: #0a0a0a !important; border-color: #d4d4d8 !important; }
    html[data-dc-theme="light"] body :is(.dc-gh-burger, .dc-gh-search-btn):hover { border-color: #E30613 !important; background: #f5f5f7 !important; }
    html[data-dc-theme="light"] body .dc-gh-search-overlay-head input { background: transparent !important; color: #fff !important; }

    body.has-sidebar { padding-top: 0; }
    body.has-sidebar .sidebar { top: 0; height: 100vh; padding-top: calc(var(--dc-header-h) + 28px); }
    @media (max-width: 920px) { body.has-sidebar .sidebar { padding-top: calc(var(--dc-header-h-mobile) + 28px); } }
    body.has-sidebar .topbar { top: var(--dc-header-h); }
    @media (max-width: 920px) { body.has-sidebar .topbar { top: var(--dc-header-h-mobile); } }
    body.has-sidebar .main { padding-top: var(--dc-header-h); }
    @media (max-width: 920px) { body.has-sidebar .main { padding-top: var(--dc-header-h-mobile); } }

    @media print { .dc-gh, .dc-gh-panel { display: none !important; } body { padding-top: 0 !important; } }

    .modal-backdrop, .modal-overlay, .dc-modal-backdrop, .dialog-overlay, .overlay,
    [class*="modal-backdrop"], [class*="modal-overlay"] { z-index: 10000 !important; }
    .modal, .dc-modal, .dialog, .modal-content { z-index: 10001 !important; }
    .modal-backdrop, .modal-overlay, .dc-modal-backdrop, .dialog-overlay { padding-top: calc(var(--dc-header-h) + 12px) !important; }
    @media (max-width: 920px) { .modal-backdrop, .modal-overlay, .dc-modal-backdrop, .dialog-overlay { padding-top: calc(var(--dc-header-h-mobile) + 8px) !important; } }

    table.dc-table, table.data-table, table.compact, .table-wrap table, .dashboard table, .grid-table { border-collapse: separate !important; border-spacing: 0 !important; font-size: 13px !important; line-height: 1.35 !important; }
    table.dc-table th, table.dc-table td, table.data-table th, table.data-table td, table.compact th, table.compact td, .table-wrap th, .table-wrap td, .dashboard table th, .dashboard table td, .grid-table th, .grid-table td { padding: 8px 10px !important; height: auto !important; vertical-align: middle !important; }
    table.dc-table th, table.data-table th, table.compact th, .table-wrap th, .dashboard table th, .grid-table th { font-size: 10px !important; letter-spacing: 0.08em !important; text-transform: uppercase !important; }
    table.dc-table td[data-num], table.dc-table th[data-num], table.data-table td.num, table.data-table th.num, table.compact td.num, table.compact th.num, .num-col { text-align: right !important; font-variant-numeric: tabular-nums !important; }

    *:focus-visible { outline: 2px solid #E30613 !important; outline-offset: 2px !important; border-radius: 2px; }
    button:focus-visible, a:focus-visible, [role="button"]:focus-visible, [tabindex]:focus-visible { outline: 2px solid #E30613 !important; outline-offset: 3px !important; box-shadow: 0 0 0 4px rgba(227,6,19,0.15) !important; }
    *:focus:not(:focus-visible) { outline: none !important; }
  `;

  const style = document.createElement('style');
  style.setAttribute('data-dc-gh', '');
  style.textContent = css;
  document.head.appendChild(style);

  const link = (l) => `<a href="${l.url}" data-key="${l.key}"${l.active ? ' class="active" aria-current="page"' : ''}>${l.label}</a>`;
  function buildNav() {
    const keys = barKeys();
    return ITEMS.filter((l) => allowed(l) && (keys.includes(l.key) || l.active)).map(link).join('');
  }
  function buildPanel() {
    return ['Робота', 'Гроші й цифри', 'Довідка'].map((g) => {
      const items = ITEMS.filter((l) => l.g === g && allowed(l));
      return items.length ? `<div class="dc-gh-group"><b>${g}</b>${items.map(link).join('')}</div>` : '';
    }).join('');
  }
  function redraw() {
    const nav = document.querySelector('.dc-gh-nav'), panel = document.querySelector('.dc-gh-panel');
    if (nav) nav.innerHTML = buildNav();
    if (panel) panel.innerHTML = buildPanel();
  }

  // Роль і закритий розділ «Машини» дізнаємось у бази; відповідь памʼятаємо, щоб меню не блимало.
  async function getClient() {
    for (let i = 0; i < 40; i++) {
      const c = (window.dcAuth && window.dcAuth.client) || window.supabase;
      if (c && typeof c.rpc === 'function' && c.auth) return c;
      await new Promise(r => setTimeout(r, 250));
    }
    return null;
  }
  async function checkAccess() {
    if (isBrand) return;
    try {
      const sb = await getClient();
      if (!sb) return;
      const { data: s } = await sb.auth.getSession();
      const id = s && s.session && s.session.user && s.session.user.id;
      if (!id) return;
      const [g, u] = await Promise.all([
        sb.rpc('garage_me'),
        sb.from('users').select('role').or(`auth_id.eq.${id},auth_id_aliases.cs.{${id}}`).eq('is_active', true).limit(1),
      ]);
      const was = role + garage;
      if (!g.error) { garage = g.data === true; store.set('dc-garage', garage ? '1' : null); }
      if (!u.error) { role = (u.data && u.data[0] && u.data[0].role) || ''; store.set('dc-role', role || null); }
      if (role + garage !== was) redraw();
    } catch (_) {}
  }

  function injectHeader() {
    if (document.querySelector('.dc-gh')) return;
    const homeUrl = isBrand ? BRAND_BASE + '/' : TEAM_BASE + '/';
    const header = document.createElement('header');
    header.className = 'dc-gh';
    header.innerHTML = `
      <a href="${homeUrl}" class="dc-gh-logo" aria-label="DreamCar — головна">
        <img src="${LOGO_SVG}" alt="DreamCar" onerror="this.classList.add('broken')">
        <span class="dc-gh-logo-fallback">DREAM<span class="red">CAR</span></span>
      </a>
      <nav class="dc-gh-nav" aria-label="Основна навігація">${buildNav()}</nav>
      <div class="dc-gh-right">
        <button class="dc-gh-search-btn" aria-label="Пошук" title="Пошук (⌘K)">
          <span class="dc-gh-search-ico">⌕</span>
          <span class="dc-gh-search-lbl">Пошук</span>
        </button>
        <button class="dc-gh-burger" aria-label="Усі розділи" aria-expanded="false">
          <span class="dc-gh-burger-icon">≡</span>
          <span class="dc-gh-burger-label">Ще</span>
        </button>
      </div>
    `;
    const panel = document.createElement('nav');
    panel.className = 'dc-gh-panel';
    panel.setAttribute('aria-label', 'Усі розділи');
    panel.innerHTML = buildPanel();
    document.body.insertBefore(header, document.body.firstChild);
    document.body.insertBefore(panel, document.body.firstChild.nextSibling);

    const burger = header.querySelector('.dc-gh-burger');
    const burgerIcon = burger.querySelector('.dc-gh-burger-icon');
    const burgerLabel = burger.querySelector('.dc-gh-burger-label');
    function setBurgerState(open) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (burgerIcon) burgerIcon.textContent = open ? '×' : '≡';
      if (burgerLabel) burgerLabel.textContent = open ? 'Закрити' : 'Ще';
    }
    setBurgerState(false);
    burger.addEventListener('click', () => {
      const open = panel.classList.toggle('show');
      setBurgerState(open);
    });
    panel.addEventListener('click', (e) => { if (e.target.closest('a')) { panel.classList.remove('show'); setBurgerState(false); } });
    document.addEventListener('click', (e) => {
      if (!panel.classList.contains('show')) return;
      if (panel.contains(e.target) || header.contains(e.target)) return;
      panel.classList.remove('show'); setBurgerState(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && panel.classList.contains('show')) { panel.classList.remove('show'); setBurgerState(false); }
    });

    checkAccess();

    const searchBtn = header.querySelector('.dc-gh-search-btn');
    let searchOverlay = null;
    let brandIndex = null;
    let brandIndexLoading = false;

    function loadBrandIndex() {
      if (brandIndex || brandIndexLoading) return Promise.resolve(brandIndex);
      brandIndexLoading = true;
      return fetch(BRAND_BASE + '/assets/search-index.json', { cache: 'force-cache' })
        .then(r => r.ok ? r.json() : null).then(json => { brandIndex = json; return json; }).catch(() => null);
    }

    function buildSearchOverlay() {
      if (searchOverlay) return searchOverlay;
      searchOverlay = document.createElement('div');
      searchOverlay.className = 'dc-gh-search-overlay';
      searchOverlay.innerHTML = `
        <div class="dc-gh-search-overlay-head">
          <input type="search" id="dcGhSearchInput" placeholder="Розділ, публікація, задача, людина…" autocomplete="off" autocapitalize="off" spellcheck="false" />
          <button class="dc-gh-search-close" aria-label="Закрити">Закрити</button>
        </div>
        <div class="dc-gh-search-overlay-body" id="dcGhSearchBody">
          <div class="dc-gh-search-section">
            <div class="dc-gh-search-section-title">Розділи</div>
            <div id="dcGhSearchSystems"></div>
          </div>
          <div class="dc-gh-search-section" id="dcGhSearchLocalSection" style="display:none">
            <div class="dc-gh-search-section-title">На цій сторінці</div>
            <div id="dcGhSearchLocal"></div>
          </div>
          <div class="dc-gh-search-section" id="dcGhSearchLiveSection" style="display:none">
            <div class="dc-gh-search-section-title">Картки й задачі <span id="dcGhSearchLiveLoading" style="color:#888;font-weight:400;letter-spacing:0;text-transform:none;display:none">завантаження…</span></div>
            <div id="dcGhSearchLive"></div>
          </div>
          <div class="dc-gh-search-section" id="dcGhSearchBrandSection" style="display:none">
            <div class="dc-gh-search-section-title">Брендбук</div>
            <div id="dcGhSearchBrand"></div>
          </div>
          <div class="dc-gh-search-tip" style="margin-top: 18px;">
            <kbd>↑↓</kbd> навігація · <kbd>↵</kbd> відкрити · <kbd>Esc</kbd> закрити
          </div>
        </div>
      `;
      document.body.appendChild(searchOverlay);
      const input = searchOverlay.querySelector('#dcGhSearchInput');
      const closeBtn = searchOverlay.querySelector('.dc-gh-search-close');
      closeBtn.addEventListener('click', closeSearch);
      input.addEventListener('input', () => doSearch(input.value));
      searchOverlay.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Enter') return;
        const all = [...searchOverlay.querySelectorAll('a.dc-gh-search-result')].filter(a => a.offsetParent);
        if (e.key === 'Enter') { if (e.target === input && all[0]) { e.preventDefault(); all[0].click(); } return; }
        e.preventDefault();
        const i = all.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
        (i < 0 ? input : all[Math.min(i, all.length - 1)] || input).focus();
      });
      // Перехід усередині тієї ж сторінки (#розділ) не перезавантажує її, тож вікно закриваємо самі.
      searchOverlay.addEventListener('click', (e) => { if (e.target.closest('a.dc-gh-search-result')) closeSearch(); });
      searchOverlay.addEventListener('click', (e) => { if (e.target === searchOverlay) closeSearch(); });
      return searchOverlay;
    }

    function highlight(text, q) {
      if (!q || !text) return escapeHtml(text || '');
      const safe = escapeHtml(text);
      const ql = String(q).toLowerCase();
      const lower = safe.toLowerCase();
      const idx = lower.indexOf(ql);
      if (idx < 0) return safe;
      return safe.slice(0, idx) + '<mark>' + safe.slice(idx, idx + q.length) + '</mark>' + safe.slice(idx + q.length);
    }
    function escapeHtml(s) { return String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }

    function renderSystems(q) {
      const section = searchOverlay.querySelector('#dcGhSearchSystems').parentElement;
      const container = searchOverlay.querySelector('#dcGhSearchSystems');
      const ql = (q || '').toLowerCase().trim();
      const hit = (l) => (l.label + ' ' + l.words).toLowerCase().split(/\s+/).some(w => w.startsWith(ql)) || l.label.toLowerCase().includes(ql);
      const items = ITEMS.filter(l => allowed(l) && (!ql || hit(l))).map(l => ({ url: l.url, label: l.label, meta: l.g }))
        .concat(ql.length > 1 && role !== 'buyer' ? SECTIONS.filter(hit).map(l => ({ url: l.url, label: l.label, meta: l.group })) : []);
      section.style.display = items.length ? 'block' : 'none';
      container.innerHTML = items.map(l => `
        <a href="${l.url}" class="dc-gh-search-result">
          <div class="dc-gh-result-info">
            <div class="dc-gh-result-title">${highlight(l.label, q)}</div>
            <div class="dc-gh-result-meta">${l.meta}</div>
          </div>
        </a>`).join('');
    }
    function renderLocal(q) {
      const section = searchOverlay.querySelector('#dcGhSearchLocalSection');
      const container = searchOverlay.querySelector('#dcGhSearchLocal');
      const cfg = window.DC_PAGE_NAV;
      if (!cfg || !cfg.pages || !cfg.pages.length || !q) { section.style.display = 'none'; return; }
      const ql = q.toLowerCase().trim();
      const items = cfg.pages.filter(p => p.label.toLowerCase().includes(ql));
      if (!items.length) { section.style.display = 'none'; return; }
      section.style.display = 'block';
      container.innerHTML = items.map(p => `
        <a href="#${p.id}" data-page-id="${p.id}" class="dc-gh-search-result">
          <div class="dc-gh-result-info">
            <div class="dc-gh-result-title">${highlight(p.label, q)}</div>
            <div class="dc-gh-result-meta">Розділ · ${p.num || ''}</div>
          </div>
        </a>`).join('');
      container.querySelectorAll('a').forEach(a => a.addEventListener('click', (e) => {
        e.preventDefault();
        const id = a.dataset.pageId;
        closeSearch();
        if (typeof cfg.onSelect === 'function') cfg.onSelect(id);
        else window.location.hash = '#' + id;
      }));
    }
    function renderBrand(q) {
      const section = searchOverlay.querySelector('#dcGhSearchBrandSection');
      const container = searchOverlay.querySelector('#dcGhSearchBrand');
      if (!q || q.length < 2) { section.style.display = 'none'; return; }
      loadBrandIndex().then(idx => {
        if (!idx || !idx.sections) { section.style.display = 'none'; return; }
        const ql = q.toLowerCase().trim();
        const results = [];
        idx.sections.forEach(s => {
          const title = (s.title || s.page_title || '').toLowerCase();
          const text = (s.text || '').toLowerCase();
          const headings = (s.headings || []).join(' ').toLowerCase();
          if (title.includes(ql) || text.includes(ql) || headings.includes(ql)) results.push(s);
        });
        if (!results.length) { section.style.display = 'none'; return; }
        section.style.display = 'block';
        container.innerHTML = results.slice(0, 12).map(s => {
          const url = BRAND_BASE + '/sections/' + s.file + (s.hash ? '#' + s.hash : '');
          return `<a href="${url}" target="_blank" rel="noopener" class="dc-gh-search-result">
            <div class="dc-gh-result-info">
              <div class="dc-gh-result-title">${highlight(s.title || s.page_title, q)}</div>
              <div class="dc-gh-result-meta">${escapeHtml(s.page_title || s.file)}</div>
            </div>
          </a>`;
        }).join('');
      });
    }

    let liveDebounce = null;
    let liveAbortController = null;
    const liveCache = new Map();
    const TASK_STATUS = { inbox:'Нова', doing:'В роботі', review:'На перевірці', blocked:'Заблоковано', done:'Готово' };
    const RUN_STATUS = { idea:'Ідея', planning:'Підготовка', active:'Активний', measure:'Підсумки', completed:'Завершено', archived:'Архів' };
    const PUB_STATUS = { draft:'Чернетка', in_work:'В роботі', review:'На погодженні', approved:'Погоджено', rework:'На доопрацюванні', published:'Опубліковано' };

    function renderLive(q) {
      const section = searchOverlay.querySelector('#dcGhSearchLiveSection');
      const container = searchOverlay.querySelector('#dcGhSearchLive');
      const loading = searchOverlay.querySelector('#dcGhSearchLiveLoading');
      if (isBrand || !q || q.length < 2) { section.style.display = 'none'; return; }
      if (liveCache.has(q)) { renderLiveData(liveCache.get(q), q, section, container, loading); return; }
      if (liveAbortController) try { liveAbortController.abort(); } catch (_) {}
      if (liveDebounce) clearTimeout(liveDebounce);
      section.style.display = 'block';
      loading.style.display = 'inline';
      container.innerHTML = '';
      liveDebounce = setTimeout(async () => {
        liveAbortController = new AbortController();
        try {
          let token = '';
          try { if (window.supabase?.auth) { const s = await window.supabase.auth.getSession(); token = s?.data?.session?.access_token || ''; } } catch (_) {}
          if (!token) {
            try {
              const keys = Object.keys(localStorage).filter(k => k.includes('sb-') && k.includes('-auth-token'));
              if (keys.length) { const raw = JSON.parse(localStorage.getItem(keys[0]) || '{}'); token = raw?.access_token || raw?.currentSession?.access_token || ''; }
            } catch (_) {}
          }
          if (!token) { section.style.display = 'none'; return; }
          const SB_URL = window.HQ_CONFIG?.SUPABASE_URL || 'https://wotghlaehnvxyeacznvv.supabase.co';
          const SB_KEY = window.HQ_CONFIG?.SUPABASE_ANON_KEY || '';
          const url = `${SB_URL}/functions/v1/global-search?q=${encodeURIComponent(q)}&limit=6`;
          const r = await fetch(url, { method: 'GET', signal: liveAbortController.signal, headers: { 'Authorization': 'Bearer ' + token, ...(SB_KEY ? { 'apikey': SB_KEY } : {}) } });
          if (!r.ok) { container.innerHTML = '<div class="dc-gh-search-empty">Картки й задачі зараз не шукаються. Розділи вище працюють.</div>'; loading.style.display = 'none'; return; }
          const data = await r.json();
          liveCache.set(q, data);
          renderLiveData(data, q, section, container, loading);
        } catch (e) {
          if (e.name === 'AbortError') return;
          container.innerHTML = '<div class="dc-gh-search-empty">Немає звʼязку. Спробуйте ще раз.</div>';
          loading.style.display = 'none';
        }
      }, 250);
    }
    function renderLiveData(data, q, section, container, loading) {
      loading.style.display = 'none';
      const r = data?.results || {};
      const TEAM = TEAM_BASE;
      const items = [];
      (r.publications || []).forEach(p => items.push({ title: p.title || '(без назви)', meta: 'Публікація · ' + (PUB_STATUS[p.status] || p.status || ''), url: `${TEAM}/hq/#publication/${p.id}` }));
      (r.tasks || []).forEach(t => items.push({ title: t.title || '(без назви)', meta: 'Задача · ' + (TASK_STATUS[t.status] || t.status || ''), url: `${TEAM}/tasks/#task=${t.id}` }));
      (r.creatives || []).forEach(c => items.push({ title: c.name || c.filename || '(без імені)', meta: 'Креатив' + ((c.type || c.kind) === 'video' ? ' · відео' : ''), url: `${TEAM}/hq/#library` }));
      (r.launches || []).forEach(l => items.push({ title: l.name || l.title || '(без назви)', meta: 'Проєкт · ' + (RUN_STATUS[l.status] || l.status || ''), url: `${TEAM}/projects/#project/${l.id}` }));
      (r.users || []).forEach(u => items.push({ title: u.name || '(без імені)', meta: 'Людина · ' + (u.role || '').toUpperCase(), url: `${TEAM}/info.html` }));
      if (!items.length) { section.style.display = 'none'; return; }
      section.style.display = 'block';
      container.innerHTML = items.map(it => `
        <a href="${it.url}" class="dc-gh-search-result">
          <div class="dc-gh-result-info">
            <div class="dc-gh-result-title">${highlight(it.title, q)}</div>
            <div class="dc-gh-result-meta">${escapeHtml(it.meta)}</div>
          </div>
        </a>`).join('');
    }

    function doSearch(q) { renderSystems(q); renderLocal(q); renderBrand(q); renderLive(q); }
    function openSearch() { buildSearchOverlay(); searchOverlay.classList.add('show'); const input = searchOverlay.querySelector('#dcGhSearchInput'); setTimeout(() => input.focus(), 50); doSearch(''); }
    function closeSearch() { if (searchOverlay) searchOverlay.classList.remove('show'); }
    searchBtn.addEventListener('click', openSearch);
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
      if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('show')) closeSearch();
    });
    window.__dcOpenSearch = openSearch;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectHeader);
  else injectHeader();
})();
