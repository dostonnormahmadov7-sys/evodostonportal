/* =============================================
   evoDOSTON — App Logic
   ============================================= */

'use strict';

// ── STORAGE KEY ──
const KEY = 'evodoston_v3';
const PER_PAGE = 10;

// ── EMAILJS CONFIG ──
const EJS_PUBLIC_KEY  = 'wnEswNkbKyeQk09Be';
const EJS_SERVICE_ID  = 'service_hl0d73e';
const EJS_TEMPLATE_NEW   = 'template_phy2vz4'; // письмо вам — новое обращение
const EJS_TEMPLATE_REPLY = 'template_5mxc3sl'; // письмо пользователю — ваш ответ
// ⚠️ Если хотите разные шаблоны для двух писем — создайте второй шаблон
//    в EmailJS и замените EJS_TEMPLATE_REPLY на его ID

// ── STATE ──
let state = {
  lang: 'ru',
  selectedType: 'suggestion',
  isAdminLoggedIn: false,
  currentPage: 1,
  editIdx: -1,
};

// ── TRANSLATIONS ──
const i18n = {
  ru: {
    logoSub:      "Портал обращений",
    ytBadge:      "YouTube",
    tabUser:      "Написать",
    tabAdmin:     "Админ",
    eyebrow:      "Платформа обратной связи",

    // ── ИСПРАВЛЕННЫЙ ЗАГОЛОВОК ──
    heroTitle1:   "Ваше обращение",
    heroTitle2:   "важно для нас",

    heroDesc:     "Предложите идею, задайте вопрос или оставьте отзыв — мы читаем каждое обращение",
    typeSugg:     "Предложение",
    typeQues:     "Вопрос",
    typeFeed:     "Отзыв",
    lbName:       "Ваше имя",
    lbPhone:      "Телефон (необязательно)",
    phonePh:      "+998 90 000 00 00",
    lbMsg:        "Ваше сообщение",
    msgPh:        "Напишите здесь…",
    submitBtn:    "Отправить обращение",
    successTitle: "Обращение отправлено!",
    successDesc:  "Спасибо! Мы обязательно прочитаем ваше сообщение.",
    backBtn:      "← Отправить ещё",

    loginTitle:   "Вход в панель",
    loginSub:     "Только для администратора",
    lbLogin:      "Логин",
    lbPass:       "Пароль",
    loginErr:     "Неверный логин или пароль",
    loginBtn:     "Войти",
    logoutBtn:    "Выйти",

    panelTitle:   "Управление обращениями",
    statTotal:    "Всего",
    statSugg:     "Предложений",
    statQues:     "Вопросов",
    statFeed:     "Отзывов",
    chartWeek:    "Активность за неделю",
    chartDist:    "Распределение",
    toolSearch:   "Поиск…",
    filterAll:    "Все типы",
    filterSugg:   "Предложения",
    filterQues:   "Вопросы",
    filterFeed:   "Отзывы",
    sortNew:      "Сначала новые",
    sortOld:      "Сначала старые",
    sortName:     "По имени",
    exportJSON:   "JSON",
    exportCSV:    "CSV",
    clearAll:     "Очистить",
    msgsHeader:   "Обращения",

    editTitle:    "Редактировать обращение",
    editName:     "Имя",
    editMsg:      "Сообщение",
    editReply:    "Ответ администратора",
    editReplyPh:  "Введите ответ…",
    btnCancel:    "Отмена",
    btnSave:      "Сохранить",

    footerText:   "© 2025 evoDOSTON — Портал обращений",
    footerSub:    "Сделано с ❤️ для зрителей канала",
  },

  en: {
    logoSub:      "Feedback Portal",
    ytBadge:      "YouTube",
    tabUser:      "Submit",
    tabAdmin:     "Admin",
    eyebrow:      "Feedback Platform",

    heroTitle1:   "Your message",
    heroTitle2:   "matters to us",

    heroDesc:     "Share an idea, ask a question or leave a review — we read every submission",
    typeSugg:     "Suggestion",
    typeQues:     "Question",
    typeFeed:     "Review",
    lbName:       "Your name",
    lbPhone:      "Phone (optional)",
    phonePh:      "+1 000 000 0000",
    lbMsg:        "Your message",
    msgPh:        "Write here…",
    submitBtn:    "Send message",
    successTitle: "Message sent!",
    successDesc:  "Thank you! We will read your message.",
    backBtn:      "← Send another",

    loginTitle:   "Admin login",
    loginSub:     "Administrators only",
    lbLogin:      "Username",
    lbPass:       "Password",
    loginErr:     "Incorrect username or password",
    loginBtn:     "Log in",
    logoutBtn:    "Log out",

    panelTitle:   "Manage submissions",
    statTotal:    "Total",
    statSugg:     "Suggestions",
    statQues:     "Questions",
    statFeed:     "Reviews",
    chartWeek:    "Activity this week",
    chartDist:    "Distribution",
    toolSearch:   "Search…",
    filterAll:    "All types",
    filterSugg:   "Suggestions",
    filterQues:   "Questions",
    filterFeed:   "Reviews",
    sortNew:      "Newest first",
    sortOld:      "Oldest first",
    sortName:     "By name",
    exportJSON:   "JSON",
    exportCSV:    "CSV",
    clearAll:     "Clear all",
    msgsHeader:   "Submissions",

    editTitle:    "Edit submission",
    editName:     "Name",
    editMsg:      "Message",
    editReply:    "Admin reply",
    editReplyPh:  "Enter reply…",
    btnCancel:    "Cancel",
    btnSave:      "Save",

    footerText:   "© 2025 evoDOSTON — Feedback Portal",
    footerSub:    "Made with ❤️ for the channel viewers",
  },

  uz: {
    logoSub:      "Murojaat portali",
    ytBadge:      "YouTube",
    tabUser:      "Yozish",
    tabAdmin:     "Admin",
    eyebrow:      "Fikr-mulohaza platformasi",

    // ── ИСПРАВЛЕННЫЙ УЗБЕКСКИЙ ЗАГОЛОВОК (короткий, не расплывается) ──
    heroTitle1:   "Murojaatingiz",
    heroTitle2:   "biz uchun muhim",

    heroDesc:     "G'oya taklif qiling, savol bering yoki fikr qoldiring — har bir murojaatni o'qiymiz",
    typeSugg:     "Taklif",
    typeQues:     "Savol",
    typeFeed:     "Sharh",
    lbName:       "Ismingiz",
    lbPhone:      "Telefon (ixtiyoriy)",
    phonePh:      "+998 90 000 00 00",
    lbMsg:        "Xabaringiz",
    msgPh:        "Bu yerga yozing…",
    submitBtn:    "Yuborish",
    successTitle: "Murojaat yuborildi!",
    successDesc:  "Rahmat! Xabaringizni albatta o'qiymiz.",
    backBtn:      "← Yana yuborish",

    loginTitle:   "Boshqaruv paneli",
    loginSub:     "Faqat administrator uchun",
    lbLogin:      "Login",
    lbPass:       "Parol",
    loginErr:     "Login yoki parol noto'g'ri",
    loginBtn:     "Kirish",
    logoutBtn:    "Chiqish",

    panelTitle:   "Murojaatlarni boshqarish",
    statTotal:    "Jami",
    statSugg:     "Takliflar",
    statQues:     "Savollar",
    statFeed:     "Sharhlar",
    chartWeek:    "Haftalik faollik",
    chartDist:    "Taqsimlash",
    toolSearch:   "Qidirish…",
    filterAll:    "Barcha turlar",
    filterSugg:   "Takliflar",
    filterQues:   "Savollar",
    filterFeed:   "Sharhlar",
    sortNew:      "Avval yangi",
    sortOld:      "Avval eski",
    sortName:     "Ismga ko'ra",
    exportJSON:   "JSON",
    exportCSV:    "CSV",
    clearAll:     "Tozalash",
    msgsHeader:   "Murojaatlar",

    editTitle:    "Murojaatni tahrirlash",
    editName:     "Ism",
    editMsg:      "Xabar",
    editReply:    "Admin javobi",
    editReplyPh:  "Javob kiriting…",
    btnCancel:    "Bekor qilish",
    btnSave:      "Saqlash",

    footerText:   "© 2025 evoDOSTON — Murojaat portali",
    footerSub:    "Kanal tomoshabinlari uchun ❤️ bilan yaratildi",
  }
};

function t(key) { return (i18n[state.lang] || i18n.ru)[key] || i18n.ru[key] || key; }

// ── DATA ──
function getData() {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]'); }
  catch(e) { return []; }
}
function setData(arr) { localStorage.setItem(KEY, JSON.stringify(arr)); }

// ── SECURITY: XSS escape ──
function esc(str) {
  return String(str || '')
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;')
    .replace(/'/g,'&#x27;')
    .replace(/\//g,'&#x2F;');
}

// ── DATE UTILS ──
function fmtDate(ts) {
  const d = new Date(ts);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today); yesterday.setDate(today.getDate()-1);
  const msgDay = new Date(d.getFullYear(), d.getMonth(), d.getDate());

  if (msgDay.getTime() === today.getTime()) return t('today');
  if (msgDay.getTime() === yesterday.getTime()) return t('yesterday');

  const locale = state.lang === 'en' ? 'en-US' : state.lang === 'uz' ? 'uz-UZ' : 'ru-RU';
  return d.toLocaleDateString(locale, { day:'2-digit', month:'short', year:'numeric' });
}

function fmtDateTime(ts) {
  const d = new Date(ts);
  const locale = state.lang === 'en' ? 'en-US' : 'ru-RU';
  return d.toLocaleString(locale, { day:'2-digit', month:'short', hour:'2-digit', minute:'2-digit' });
}

// ── TOAST ──
let toastTimer = null;
function showToast(msg, type='success') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = `toast ${type} show`;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

// ── TABS ──
function showTab(tab) {
  document.getElementById('pagUser').classList.toggle('active', tab === 'user');
  document.getElementById('pagAdmin').classList.toggle('active', tab === 'admin');
  document.getElementById('tabUser').classList.toggle('active', tab === 'user');
  document.getElementById('tabAdmin').classList.toggle('active', tab === 'admin');
}

// ── LANGUAGE ──
function setLang(lang) {
  const t = i18n[lang] || i18n.ru;
  state.lang = lang;

  // Переключить кнопки языка
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Применить текстовые переводы
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.dataset.t;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  // Применить переводы атрибутов (placeholder и др.)
  document.querySelectorAll('[data-t-prop]').forEach(el => {
    const prop = el.dataset.tProp;
    const key  = el.dataset.t;
    if (t[key] !== undefined) el[prop] = t[key];
  });

  // Hero-заголовок (два span'а)
  const h1 = document.getElementById('heroTitle1');
  const h2 = document.getElementById('heroTitle2');
  if (h1 && t.heroTitle1) h1.textContent = t.heroTitle1 + ' ';
  if (h2 && t.heroTitle2) h2.textContent = t.heroTitle2;

  localStorage.setItem('lang', lang);
}


function applyLang() {
  // Update all [data-t] elements
  document.querySelectorAll('[data-t]').forEach(el => {
    const key = el.dataset.t;
    const prop = el.dataset.tprop || 'textContent';
    if (prop === 'placeholder') el.placeholder = t(key);
    else el.textContent = t(key);
  });
  // Hero title (special split)
  const ht1 = document.getElementById('heroTitle1');
  const ht2 = document.getElementById('heroTitle2');
  if (ht1) ht1.textContent = t('heroTitle1');
  if (ht2) ht2.textContent = t('heroTitle2');
}

// ── TYPE SELECT ──
function selectType(type) {
  state.selectedType = type;
  document.querySelectorAll('.type-card').forEach(c =>
    c.classList.toggle('active', c.dataset.t === type)
  );
}

// ── SUBMIT FORM ──
function submitForm() {
  const name = document.getElementById('inName').value.trim();
  const email = document.getElementById('inEmail').value.trim();
  const subject = document.getElementById('inSubject')?.value.trim() || '';
  const phone = document.getElementById('inPhone').value.trim();
  const msg = document.getElementById('inMsg').value.trim();

  if (!name || !email || !msg) { showToast(t('toastFillAll'), 'error'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showToast(t('toastEmailBad'), 'error'); return; }

  const arr = getData();
  arr.push({
    id: Date.now() + Math.random().toString(36).slice(2),
    name: esc(name),
    email: esc(email),
    phone: esc(phone),
    subject: esc(subject),
    message: esc(msg),
    type: state.selectedType,
    date: Date.now(),
    reply: '',
    read: false,
  });
  setData(arr);

  // Отправить письмо на ваш email (уведомление о новом обращении)
  const typeNames = { suggestion: 'Предложение', question: 'Вопрос', feedback: 'Отзыв' };
  if (typeof emailjs !== 'undefined') {
    emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_NEW, {
      to_name:      'Dosya',
      from_name:    name,
      from_email:   email,
      reply_to:     email,
      phone:        phone || '—',
      subject:      subject || '—',
      message:      msg,
      type:         typeNames[state.selectedType] || state.selectedType,
      sent_at:      new Date().toLocaleString('ru-RU'),
    }).catch(err => console.warn('EmailJS new submission error:', err));
  }
  document.getElementById('formWrap').classList.add('hidden');
  document.getElementById('successState').classList.remove('hidden');
  showToast(t('toastSent'));
}

function resetForm() {
  document.getElementById('inName').value = '';
  document.getElementById('inEmail').value = '';
  document.getElementById('inPhone').value = '';
  const subjectEl = document.getElementById('inSubject');
  if (subjectEl) subjectEl.value = '';
  document.getElementById('inMsg').value = '';
  document.getElementById('charCount').textContent = '0 / 500';
  selectType('suggestion');
  document.getElementById('formWrap').classList.remove('hidden');
  document.getElementById('successState').classList.add('hidden');
}

// ── ADMIN LOGIN ──
function loginAdmin() {
  const login = document.getElementById('adminLogin').value;
  const pass = document.getElementById('adminPass').value;
  const errEl = document.getElementById('loginError');

  if (login === 'Dosya' && pass === 'Dosya123') {
    state.isAdminLoggedIn = true;
    document.getElementById('loginWrap').classList.add('hidden');
    document.getElementById('adminPanel').classList.remove('hidden');
    renderAdmin();
  } else {
    errEl.textContent = t('loginErr');
    errEl.classList.remove('hidden');
    document.getElementById('adminLogin').style.borderColor = 'var(--accent)';
    document.getElementById('adminPass').style.borderColor = 'var(--accent)';
    setTimeout(() => {
      errEl.classList.add('hidden');
      document.getElementById('adminLogin').style.borderColor = '';
      document.getElementById('adminPass').style.borderColor = '';
    }, 3000);
  }
}

function logoutAdmin() {
  state.isAdminLoggedIn = false;
  document.getElementById('adminPanel').classList.add('hidden');
  document.getElementById('loginWrap').classList.remove('hidden');
  document.getElementById('adminLogin').value = '';
  document.getElementById('adminPass').value = '';
}

// ── RENDER ADMIN ──
function renderAdmin() {
  renderStats();
  renderCharts();
  renderMessages();
}

// ── STATS ──
function renderStats() {
  const arr = getData();
  const today = new Date().toDateString();
  const todayCount = arr.filter(x => new Date(x.date).toDateString() === today).length;

  document.getElementById('stTotal').textContent = arr.length;
  document.getElementById('stSugg').textContent = arr.filter(x=>x.type==='suggestion').length;
  document.getElementById('stQues').textContent = arr.filter(x=>x.type==='question').length;
  document.getElementById('stFeed').textContent = arr.filter(x=>x.type==='feedback').length;
  document.getElementById('stToday').textContent = `+${todayCount} ${t('statToday')}`;
}

// ── CHARTS ──
function renderCharts() {
  const arr = getData();

  // Bar chart — last 7 days
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(); d.setDate(d.getDate() - i);
    const ds = d.toDateString();
    const locale = state.lang === 'en' ? 'en-US' : 'ru-RU';
    const label = d.toLocaleDateString(locale, { day:'numeric', month:'numeric' });
    const dayItems = arr.filter(x => new Date(x.date).toDateString() === ds);
    days.push({
      label,
      sugg: dayItems.filter(x=>x.type==='suggestion').length,
      ques: dayItems.filter(x=>x.type==='question').length,
      feed: dayItems.filter(x=>x.type==='feedback').length,
      total: dayItems.length,
    });
  }

  const maxVal = Math.max(1, ...days.map(d => d.total));
  const barChart = document.getElementById('barChart');
  if (barChart) {
    barChart.innerHTML = days.map(d => `
      <div class="bar-col">
        <div style="display:flex;flex-direction:column;gap:2px;align-items:center;width:100%;flex:1;justify-content:flex-end">
          <div class="bar-fill" style="background:var(--green);height:${(d.feed/maxVal)*80}px"></div>
          <div class="bar-fill" style="background:var(--yellow);height:${(d.ques/maxVal)*80}px"></div>
          <div class="bar-fill" style="background:var(--blue);height:${(d.sugg/maxVal)*80}px"></div>
        </div>
        <div class="bar-lbl">${d.label}</div>
      </div>
    `).join('');
  }

  // Donut chart
  const total = arr.length || 1;
  const sugg = arr.filter(x=>x.type==='suggestion').length;
  const ques = arr.filter(x=>x.type==='question').length;
  const feed = arr.filter(x=>x.type==='feedback').length;

  const donutSvg = document.getElementById('donutSvg');
  if (donutSvg) {
    const cx = 50, cy = 50, r = 38, stroke = 14;
    const circ = 2 * Math.PI * r;
    function seg(val, color, offset) {
      const pct = total > 0 ? val/total : 0;
      const dash = pct * circ;
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-dasharray="${dash} ${circ}" stroke-dashoffset="${-offset}" stroke-linecap="butt" transform="rotate(-90 ${cx} ${cy})"/>`;
    }
    const off0 = 0;
    const off1 = (sugg/total) * circ;
    const off2 = off1 + (ques/total) * circ;

    donutSvg.innerHTML = `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--surface3)" stroke-width="${stroke}"/>
      ${seg(sugg, 'var(--blue)', off0)}
      ${seg(ques, 'var(--yellow)', off1)}
      ${seg(feed, 'var(--green)', off2)}
      <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" fill="var(--text)" font-size="14" font-family="Syne" font-weight="800">${total}</text>
    `;
  }

  // Donut legend values
  const setLegVal = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setLegVal('legSuggVal', sugg);
  setLegVal('legQuesVal', ques);
  setLegVal('legFeedVal', feed);
}

// ── MESSAGES ──
function getFiltered() {
  let arr = getData();
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const ft = document.getElementById('filterType')?.value || 'all';
  const sort = document.getElementById('sortBy')?.value || 'date-desc';

  if (q) arr = arr.filter(x =>
    x.name.toLowerCase().includes(q) ||
    x.email.toLowerCase().includes(q) ||
    (x.message || '').toLowerCase().includes(q) ||
    (x.subject || '').toLowerCase().includes(q)
  );
  if (ft !== 'all') arr = arr.filter(x => x.type === ft);

  if (sort === 'date-desc') arr.sort((a,b) => b.date - a.date);
  else if (sort === 'date-asc') arr.sort((a,b) => a.date - b.date);
  else if (sort === 'name-asc') arr.sort((a,b) => a.name.localeCompare(b.name));

  return arr;
}

function renderMessages() {
  renderStats();
  renderCharts();

  const filtered = getFiltered();
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  if (state.currentPage > totalPages) state.currentPage = totalPages;

  const start = (state.currentPage - 1) * PER_PAGE;
  const page = filtered.slice(start, start + PER_PAGE);

  // Count label
  const countEl = document.getElementById('msgsCount');
  if (countEl) countEl.textContent = t('showingOf').replace('{0}', Math.min(total, PER_PAGE)).replace('{1}', total);

  const list = document.getElementById('messagesList');
  if (!list) return;

  if (!page.length) {
    list.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📭</div>
        <div class="empty-title">${t('emptyTitle')}</div>
        <div class="empty-desc">${t('emptyDesc')}</div>
      </div>`;
    document.getElementById('pagination').innerHTML = '';
    return;
  }

  const fullArr = getData();
  const typeClass = { suggestion: 'badge-s', question: 'badge-q', feedback: 'badge-f' };
  const typeName  = { suggestion: t('badgeSugg'), question: t('badgeQues'), feedback: t('badgeFeed') };

  list.innerHTML = page.map(item => {
    const origIdx = fullArr.findIndex(x => x.id === item.id || (x.date === item.date && x.email === item.email));
    const replyHtml = item.reply ? `
      <div class="msg-reply">
        <strong>${esc(t('replyLabel'))}</strong>
        ${esc(item.reply)}
      </div>` : '';
    return `
    <div class="msg-item">
      <div class="msg-badge-col">
        <span class="msg-badge ${typeClass[item.type]||'badge-s'}">${esc(typeName[item.type]||item.type)}</span>
      </div>
      <div class="msg-main">
        <div class="msg-row1">
          <span class="msg-name">${esc(item.name)}</span>
          <span class="msg-email">${esc(item.email)}</span>
          ${item.phone ? `<span class="msg-date">${esc(item.phone)}</span>` : ''}
        </div>
        ${item.subject ? `<div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;font-weight:500">📌 ${esc(item.subject)}</div>` : ''}
        <div class="msg-text">${esc(item.message)}</div>
        ${replyHtml}
        <div class="msg-date" style="margin-top:8px">${esc(fmtDateTime(item.date))}</div>
      </div>
      <div class="msg-actions">
        <button class="icon-btn edit" onclick="openEdit(${origIdx})" title="Edit">✏️</button>
        <button class="icon-btn" onclick="deleteMsg(${origIdx})" title="Delete">🗑</button>
      </div>
    </div>`;
  }).join('');

  renderPagination(totalPages);
}

// ── PAGINATION ──
function renderPagination(totalPages) {
  const el = document.getElementById('pagination');
  if (!el) return;
  if (totalPages <= 1) { el.innerHTML = ''; return; }

  let html = `<button class="page-btn" onclick="goPage(${state.currentPage-1})" ${state.currentPage===1?'disabled':''}>‹</button>`;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - state.currentPage) <= 1) {
      html += `<button class="page-btn ${i===state.currentPage?'active':''}" onclick="goPage(${i})">${i}</button>`;
    } else if (Math.abs(i - state.currentPage) === 2) {
      html += `<span class="page-info">…</span>`;
    }
  }
  html += `<button class="page-btn" onclick="goPage(${state.currentPage+1})" ${state.currentPage===totalPages?'disabled':''}>›</button>`;
  el.innerHTML = html;
}

function goPage(n) {
  const arr = getFiltered();
  const total = Math.max(1, Math.ceil(arr.length / PER_PAGE));
  state.currentPage = Math.max(1, Math.min(n, total));
  renderMessages();
  document.getElementById('messagesList')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── DELETE ──
function deleteMsg(i) {
  if (!confirm(t('confirmDelete'))) return;
  const arr = getData();
  arr.splice(i, 1);
  setData(arr);
  showToast(t('toastDeleted'));
  renderMessages();
}

// ── CLEAR ALL ──
function clearAllMsgs() {
  if (!confirm(t('confirmClear'))) return;
  setData([]);
  showToast(t('toastCleared'));
  state.currentPage = 1;
  renderMessages();
}

// ── EDIT MODAL ──
function openEdit(i) {
  const arr = getData();
  if (i < 0 || i >= arr.length) return;
  const item = arr[i];
  state.editIdx = i;
  document.getElementById('editName').value = item.name || '';
  document.getElementById('editEmail').value = item.email || '';
  document.getElementById('editMsg').value = item.message || '';
  document.getElementById('editReply').value = item.reply || '';
  document.getElementById('editModal').classList.add('open');
}

function closeModal() {
  document.getElementById('editModal').classList.remove('open');
  state.editIdx = -1;
}

function saveEdit() {
  if (state.editIdx < 0) return;
  const arr = getData();
  arr[state.editIdx].name    = esc(document.getElementById('editName').value.trim());
  arr[state.editIdx].email   = document.getElementById('editEmail').value.trim();
  arr[state.editIdx].message = esc(document.getElementById('editMsg').value.trim());
  arr[state.editIdx].reply   = esc(document.getElementById('editReply').value.trim());
  setData(arr);

  // Отправить письмо пользователю с ответом (если ответ заполнен)
  const replyText = document.getElementById('editReply').value.trim();
  const userEmail = document.getElementById('editEmail').value.trim();
  const userName  = document.getElementById('editName').value.trim();
  if (replyText && userEmail && typeof emailjs !== 'undefined') {
    emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_REPLY, {
      to_name:    userName,
      to_email:   userEmail,
      reply_to:   'evodostonpubg@gmail.com', // ваш email — пользователь может ответить напрямую
      from_name:  'evoDOSTON',
      message:    replyText,
      orig_msg:   arr[state.editIdx]?.message || '',
      sent_at:    new Date().toLocaleString('ru-RU'),
    }).then(() => {
      showToast('✅ Ответ сохранён и отправлен на email');
    }).catch(err => {
      console.warn('EmailJS reply error:', err);
      showToast('Сохранено, но письмо не отправлено', 'error');
    });
  } else {
    showToast(t('toastSaved'));
  }
  closeModal();
  renderMessages();
}

// ── EXPORT ──
function exportJSON() {
  const data = localStorage.getItem(KEY) || '[]';
  downloadFile(data, 'evodoston_messages.json', 'application/json');
  showToast(t('toastExported'));
}

function exportCSV() {
  const arr = getData();
  const header = ['name','email','phone','subject','type','date','message','reply'].join(',');
  const rows = arr.map(x =>
    ['name','email','phone','subject','type','date','message','reply'].map(k => {
      const v = k === 'date' ? new Date(x[k]).toLocaleString('ru-RU') : (x[k] || '');
      return `"${String(v).replace(/"/g,'""')}"`;
    }).join(',')
  );
  downloadFile([header, ...rows].join('\n'), 'evodoston_messages.csv', 'text/csv;charset=utf-8;');
  showToast(t('toastExported'));
}

function downloadFile(content, filename, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([content], {type}));
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

// ── CHAR COUNTER ──
function updateCharCount() {
  const msg = document.getElementById('inMsg');
  const counter = document.getElementById('charCount');
  if (msg && counter) {
    const len = msg.value.length;
    counter.textContent = `${len} / 500`;
    counter.style.color = len > 450 ? 'var(--accent)' : '';
    if (len > 500) msg.value = msg.value.slice(0, 500);
  }
}

// ── LOGIN ENTER KEY ──
function handleLoginKey(e) { if (e.key === 'Enter') loginAdmin(); }

// ── MODAL CLOSE ON OVERLAY ──
document.addEventListener('click', function(e) {
  const modal = document.getElementById('editModal');
  if (e.target === modal) closeModal();
});

// ── KEYBOARD SHORTCUTS ──
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeModal();
});

// ── ADMIN FILTER RESET ON SEARCH ──
function onSearch() { state.currentPage = 1; renderMessages(); }

// ── INIT ──
document.addEventListener('DOMContentLoaded', function() {
  // Инициализация EmailJS
  if (typeof emailjs !== 'undefined') {
    emailjs.init(EJS_PUBLIC_KEY);
  }

  applyLang();
  selectType('suggestion');

  // Char counter
  const msgInput = document.getElementById('inMsg');
  if (msgInput) msgInput.addEventListener('input', updateCharCount);

  // Login enter
  const loginInputs = document.querySelectorAll('#adminLogin, #adminPass');
  loginInputs.forEach(el => el.addEventListener('keydown', handleLoginKey));
});
