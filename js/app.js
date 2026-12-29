(() => {
  'use strict';

  const STORAGE_KEY = 'tarot_thoth_history_v1';
  const PREF_REV_KEY = 'tarot_thoth_allow_rev_v1';
  const PREF_IMG_KEY = 'tarot_thoth_local_img_v1';
  const MAX_HISTORY = 100;

  const DECK = window.THOTH_DECK || [];
  const SPREADS = window.THOTH_SPREADS || [];
  const ART = window.THOTH_ART;

  function secureRandomInt(max) {
    if (max <= 1) return 0;
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      const limit = Math.floor(0x100000000 / max) * max;
      const buf = new Uint32Array(1);
      let v;
      do { window.crypto.getRandomValues(buf); v = buf[0]; } while (v >= limit);
      return v % max;
    }
    return Math.floor(Math.random() * max);
  }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const genId = () => `th-${Date.now().toString(36)}-${secureRandomInt(0xffffff).toString(36)}`;
  const fmtTime = (iso) => {
    try { const d = new Date(iso); const p = n => String(n).padStart(2,'0'); return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; }
    catch { return ''; }
  };

  const state = {
    category: 'all',
    currentSpread: null,
    deckPool: [],
    drawn: [],
    question: '',
    allowReversed: false, // 透特正统默认仅正位
    useLocalImg: false,
    activeRecordId: null,
    clearArmed: false,
    lightboxIdx: -1,
    history: []
  };

  const el = {
    btnBackHome: document.getElementById('btnBackHome'),
    brandLogo: document.getElementById('brandLogo'),
    headerSpreadTitle: document.getElementById('headerSpreadTitle'),
    topSpreadName: document.getElementById('topSpreadName'),
    topSpreadCount: document.getElementById('topSpreadCount'),
    btnResetDraw: document.getElementById('btnResetDraw'),
    btnOpenHistory: document.getElementById('btnOpenHistory'),
    historyBadge: document.getElementById('historyBadge'),
    viewSpreads: document.getElementById('viewSpreads'),
    viewDraw: document.getElementById('viewDraw'),
    toggleReversed: document.getElementById('toggleReversed'),
    toggleLocalImg: document.getElementById('toggleLocalImg'),
    spreadGrid: document.getElementById('spreadGrid'),
    questionInput: document.getElementById('questionInput'),
    btnSaveQuestion: document.getElementById('btnSaveQuestion'),
    sampleQuestions: document.getElementById('sampleQuestions'),
    drawStatusText: document.getElementById('drawStatusText'),
    btnDrawAll: document.getElementById('btnDrawAll'),
    btnRevealAll: document.getElementById('btnRevealAll'),
    btnShuffleAgain: document.getElementById('btnShuffleAgain'),
    spreadBoard: document.getElementById('spreadBoard'),
    readingSection: document.getElementById('readingSection'),
    readingMeta: document.getElementById('readingMeta'),
    readingList: document.getElementById('readingList'),
    readingNoteInput: document.getElementById('readingNoteInput'),
    noteSavedHint: document.getElementById('noteSavedHint'),
    btnSaveNote: document.getElementById('btnSaveNote'),
    historyBackdrop: document.getElementById('historyBackdrop'),
    historyDrawer: document.getElementById('historyDrawer'),
    btnCloseHistory: document.getElementById('btnCloseHistory'),
    historyList: document.getElementById('historyList'),
    historySubtitle: document.getElementById('historySubtitle'),
    btnClearHistory: document.getElementById('btnClearHistory'),
    cardLightbox: document.getElementById('cardLightbox'),
    lightboxBackdrop: document.getElementById('lightboxBackdrop'),
    btnCloseLightbox: document.getElementById('btnCloseLightbox'),
    lightboxPos: document.getElementById('lightboxPos'),
    lightboxTitle: document.getElementById('lightboxTitle'),
    lightboxCardWrap: document.getElementById('lightboxCardWrap'),
    btnLightboxPrev: document.getElementById('btnLightboxPrev'),
    btnLightboxNext: document.getElementById('btnLightboxNext'),
    lightboxSub: document.getElementById('lightboxSub'),
    lightboxCounter: document.getElementById('lightboxCounter'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2200);
  }

  function loadPrefs() {
    try { state.allowReversed = localStorage.getItem(PREF_REV_KEY) === '1'; } catch {}
    try { state.useLocalImg = localStorage.getItem(PREF_IMG_KEY) === '1'; } catch {}
    el.toggleReversed.checked = state.allowReversed;
    el.toggleLocalImg.checked = state.useLocalImg;
  }

  function loadHistory() {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      state.history = Array.isArray(p) ? p : [];
    } catch { state.history = []; }
    updateBadge();
  }
  function persistHistory() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history.slice(0, MAX_HISTORY))); } catch {}
    updateBadge();
  }
  function updateBadge() {
    const n = state.history.length;
    el.historyBadge.textContent = String(n);
    el.historyBadge.classList.toggle('hidden', n === 0);
  }

  function getCardById(id) { return DECK.find(c => c.id === id) || null; }
  function getSpreadById(id) { return SPREADS.find(s => s.id === id) || null; }

  function renderCardFaceHtml(card) {
    const sub = card.arcana === 'major' ? card.en : card.title;
    const topRight = card.hebrew ? card.hebrew : (card.sephirah ? card.sephirah.split('·')[1].trim() : '');
    const svgFallback = `
      <div class="th-card-face suit-${card.suit}">
        <div class="th-card-top"><span>${esc(card.numeral)}</span><span>${esc(topRight)}</span></div>
        <div class="th-emblem">${ART.renderCardSvg(card)}</div>
        <div class="th-card-foot">
          <div class="th-cname">${esc(card.name)}</div>
          <div class="th-csub">${esc(sub)}</div>
        </div>
      </div>`;
    if (state.useLocalImg) {
      return `<img class="th-custom-img" src="cards/${esc(card.id)}.jpg" alt="${esc(card.name)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"><div class="th-card-face suit-${card.suit}" style="display:none;"><div class="th-card-top"><span>${esc(card.numeral)}</span><span>${esc(topRight)}</span></div><div class="th-emblem">${ART.renderCardSvg(card)}</div><div class="th-card-foot"><div class="th-cname">${esc(card.name)}</div><div class="th-csub">${esc(sub)}</div></div></div>`;
    }
    return svgFallback;
  }

  function renderSpreadGrid() {
    const list = state.category === 'all' ? SPREADS : SPREADS.filter(s => s.category === state.category);
    el.spreadGrid.innerHTML = list.map(s => `
      <article class="spread-card" data-sid="${s.id}">
        <div class="sc-top"><span class="sc-cat">${esc(s.categoryLabel)}</span><span>${s.count} 张</span></div>
        <div class="sc-preview">${Array.from({ length: Math.min(s.count, 5) }).map(() => '<span class="mini-slot"></span>').join('')}</div>
        <div><div class="sc-name">${esc(s.name)}</div><div class="sc-sub">${esc(s.subtitle)}</div></div>
        <p class="sc-desc">${esc(s.description)}</p>
        <div class="sc-foot">
          <div class="sc-tags">${s.tags.map(t => `<span class="sc-tag">${esc(t)}</span>`).join('')}</div>
          <span class="sc-go">进入抽牌 →</span>
        </div>
      </article>
    `).join('');
    el.spreadGrid.querySelectorAll('.spread-card').forEach(c => c.addEventListener('click', () => startSpread(c.dataset.sid)));
  }

  function startSpread(spreadId) {
    const s = getSpreadById(spreadId);
    if (!s) return;
    state.currentSpread = s;
    state.question = '';
    state.activeRecordId = null;
    resetDraw();
    el.viewSpreads.classList.add('hidden');
    el.viewDraw.classList.remove('hidden');
    el.btnBackHome.classList.remove('hidden');
    el.brandLogo.classList.add('hidden');
    el.headerSpreadTitle.classList.remove('hidden');
    el.btnResetDraw.classList.remove('hidden');
    el.topSpreadName.textContent = s.name;
    el.topSpreadCount.textContent = `${s.count} 张`;
    el.questionInput.value = '';
    el.readingNoteInput.value = '';
    el.sampleQuestions.innerHTML = (s.sampleQuestions || []).map(q => `<button type="button" class="sample-q">${esc(q)}</button>`).join('');
    el.sampleQuestions.querySelectorAll('.sample-q').forEach(b => b.addEventListener('click', () => {
      el.questionInput.value = b.textContent;
      state.question = b.textContent;
    }));
  }

  function backHome() {
    el.viewDraw.classList.add('hidden');
    el.viewSpreads.classList.remove('hidden');
    el.btnBackHome.classList.add('hidden');
    el.brandLogo.classList.remove('hidden');
    el.headerSpreadTitle.classList.add('hidden');
    el.btnResetDraw.classList.add('hidden');
    state.currentSpread = null;
  }

  function resetDraw() {
    if (!state.currentSpread) return;
    state.deckPool = shuffle(DECK);
    state.drawn = Array(state.currentSpread.count).fill(null);
    state.activeRecordId = null;
    el.readingNoteInput.value = '';
    renderBoard();
    renderReading();
  }

  function drawAt(idx, autoReveal) {
    if (!state.currentSpread || state.drawn[idx]) return;
    const card = state.deckPool.pop();
    if (!card) return;
    state.drawn[idx] = {
      card,
      reversed: state.allowReversed && secureRandomInt(2) === 1,
      revealed: !!autoReveal
    };
    renderBoard();
    checkAllRevealed();
  }

  function revealAt(idx) {
    const slot = state.drawn[idx];
    if (!slot || slot.revealed) return;
    slot.revealed = true;
    renderBoard();
    checkAllRevealed();
  }

  function drawAllAndReveal() {
    if (!state.currentSpread) return;
    for (let i = 0; i < state.currentSpread.count; i++) {
      if (!state.drawn[i]) {
        const card = state.deckPool.pop();
        if (card) state.drawn[i] = { card, reversed: state.allowReversed && secureRandomInt(2) === 1, revealed: true };
      } else {
        state.drawn[i].revealed = true;
      }
    }
    renderBoard();
    checkAllRevealed();
  }

  function checkAllRevealed() {
    const done = state.currentSpread && state.drawn.every(d => d && d.revealed);
    const hasHidden = state.drawn.some(d => d && !d.revealed);
    el.btnRevealAll.classList.toggle('hidden', !hasHidden);
    el.btnDrawAll.classList.toggle('hidden', done);
    if (done) {
      el.drawStatusText.textContent = '已全部翻开，点牌面可放大查看细节';
      saveCurrentReading();
    } else {
      const n = state.drawn.filter(Boolean).length;
      el.drawStatusText.textContent = n === 0 ? '点击牌阵位置逐张抽取，或一键全抽' : `已抽 ${n} / ${state.currentSpread.count} 张，点击牌背翻开`;
    }
    renderReading();
  }

  function saveCurrentReading() {
    if (!state.currentSpread || !state.drawn.every(d => d && d.revealed)) return;
    const rec = {
      id: state.activeRecordId || genId(),
      createdAt: new Date().toISOString(),
      spreadId: state.currentSpread.id,
      spreadName: state.currentSpread.name,
      question: el.questionInput.value.trim(),
      allowReversed: state.allowReversed,
      note: el.readingNoteInput.value.trim(),
      cards: state.drawn.map((d, idx) => ({
        posIndex: idx,
        cardId: d.card.id,
        cardName: d.card.name,
        reversed: !!d.reversed
      }))
    };
    const idx = state.history.findIndex(r => r.id === rec.id);
    if (idx >= 0) {
      rec.createdAt = state.history[idx].createdAt;
      state.history[idx] = rec;
    } else {
      state.activeRecordId = rec.id;
      state.history.unshift(rec);
      if (state.history.length > MAX_HISTORY) state.history.length = MAX_HISTORY;
      showToast(window.PaipanCloudAuth && window.PaipanCloudAuth.isLoggedIn() ? '已保存并同步到云端' : '已自动保存到本机记录');
    }
    persistHistory();
    if (window.PaipanCloudAuth) window.PaipanCloudAuth.syncRecord(rec);
  }

  function renderBoard() {
    if (!state.currentSpread) return;
    el.spreadBoard.innerHTML = state.currentSpread.positions.map((pos, idx) => {
      const slot = state.drawn[idx];
      let inner = '';
      let meta = '';
      if (!slot) {
        inner = `<div class="slot-empty"><strong>${idx + 1}</strong><span>点击抽牌</span></div>`;
      } else if (!slot.revealed) {
        inner = ART.backSvg;
        meta = '点击翻开';
      } else {
        inner = renderCardFaceHtml(slot.card);
        meta = `${esc(slot.card.numeral)} ${esc(slot.card.name)}${slot.reversed ? '<span class="rev-tag">逆</span>' : ''}`;
      }
      return `
        <div class="board-slot" data-idx="${idx}">
          <span class="slot-pos">${esc(pos.short)}</span>
          <div class="card-frame${slot && slot.revealed && slot.reversed ? ' reversed' : ''}">${inner}</div>
          <span class="slot-meta">${meta}</span>
        </div>`;
    }).join('');
    el.spreadBoard.querySelectorAll('.board-slot').forEach(node => {
      node.addEventListener('click', () => {
        const i = Number(node.dataset.idx);
        const slot = state.drawn[i];
        if (!slot) drawAt(i, false);
        else if (!slot.revealed) revealAt(i);
        else openLightbox(i);
      });
    });
  }

  function renderReading() {
    const revealed = state.drawn.filter(d => d && d.revealed);
    el.readingSection.classList.toggle('hidden', revealed.length === 0);
    if (!revealed.length || !state.currentSpread) return;
    el.readingMeta.textContent = `${revealed.length} / ${state.currentSpread.count} 张已翻开 · ${state.allowReversed ? '正逆位模式' : '透特正统仅正位'}`;
    el.readingList.innerHTML = state.currentSpread.positions.map((pos, idx) => {
      const slot = state.drawn[idx];
      if (!slot || !slot.revealed) return '';
      const c = slot.card;
      const isRev = !!slot.reversed;
      const mainSet = isRev ? c.ill : c.upright;
      const altBlock = isRev
        ? `<div class="r-ill"><b>正位原型参考：</b>${esc(c.upright.keywords.join(' · '))} — ${esc(c.upright.summary)}</div>`
        : `<div class="r-ill"><b>失势 / 逆位提示：</b>${esc(c.ill.keywords.join(' · '))} — ${esc(c.ill.summary)}</div>`;
      const kabb = c.arcana === 'major' ? `希伯来 ${c.hebrew} · 路径 ${c.path}` : `质点 ${c.sephirah}`;
      return `
        <article class="r-card">
          <div class="r-head">
            <div class="r-left">
              <span class="r-pos">${esc(pos.label)}</span>
              <span class="r-name">${esc(c.numeral)} · ${esc(c.name)}</span>
              <span class="r-en">${esc(c.title || c.en)}</span>
            </div>
            <span class="r-orient${isRev ? ' rev' : ''}">${isRev ? '逆位 / 失势' : '正位'}</span>
          </div>
          <div class="r-attrs">
            <span class="r-attr">${esc(c.suitName)}</span>
            <span class="r-attr">元素：${esc(c.element)}</span>
            <span class="r-attr">占星：${esc(c.astro)}</span>
            <span class="r-attr">${esc(kabb)}</span>
          </div>
          <div class="r-kws">${mainSet.keywords.map(k => `<span class="r-kw">${esc(k)}</span>`).join('')}</div>
          <p class="r-sum">${esc(mainSet.summary)}</p>
          ${altBlock}
        </article>`;
    }).join('');
  }

  function renderHistoryList() {
    el.historySubtitle.textContent = `共 ${state.history.length} 条记录`;
    el.btnClearHistory.classList.toggle('hidden', state.history.length === 0);
    if (!state.history.length) {
      el.historyList.innerHTML = '<div style="text-align:center;color:var(--text-muted);padding:34px 0;font-size:12.5px;">暂无透特抽牌记录</div>';
      return;
    }
    el.historyList.innerHTML = state.history.map(r => `
      <div class="history-item">
        <div class="hi-top"><span>${esc(r.spreadName)}</span><span class="hi-time">${fmtTime(r.createdAt)}</span></div>
        <div class="hi-q">${r.question ? esc(r.question) : '<span style="color:var(--text-muted)">未填问题 · 静默抽取</span>'}</div>
        <div class="hi-chips">${(r.cards || []).map(c => `<span class="h-chip${c.reversed ? ' rev' : ''}">${esc(c.cardName)}${c.reversed ? '·逆' : ''}</span>`).join('')}</div>
        ${r.note ? `<div style="font-size:11.5px;color:var(--text-sub);border-left:2px solid var(--border);padding-left:7px;">${esc(r.note)}</div>` : ''}
        <div class="hi-acts">
          <button type="button" class="hi-btn open-rec" data-id="${esc(r.id)}">查看详情</button>
          <button type="button" class="hi-btn del del-rec" data-id="${esc(r.id)}">删除</button>
        </div>
      </div>`).join('');
    el.historyList.querySelectorAll('.open-rec').forEach(b => b.addEventListener('click', () => loadRecord(b.dataset.id)));
    el.historyList.querySelectorAll('.del-rec').forEach(b => b.addEventListener('click', () => {
      const id = b.dataset.id;
      state.history = state.history.filter(x => x.id !== id);
      if (state.activeRecordId === id) state.activeRecordId = null;
      persistHistory();
      if (window.PaipanCloudAuth) window.PaipanCloudAuth.deleteRecord(id);
      renderHistoryList();
      showToast('已删除该条记录');
    }));
  }

  function loadRecord(id) {
    const rec = state.history.find(r => r.id === id);
    const s = rec && getSpreadById(rec.spreadId);
    if (!s) return;
    startSpread(s.id);
    state.activeRecordId = rec.id;
    state.question = rec.question || '';
    state.allowReversed = !!rec.allowReversed;
    el.toggleReversed.checked = state.allowReversed;
    el.questionInput.value = state.question;
    el.readingNoteInput.value = rec.note || '';
    state.drawn = (rec.cards || []).map(c => ({ card: getCardById(c.cardId) || DECK[0], reversed: !!c.reversed, revealed: true }));
    closeHistory();
    renderBoard();
    checkAllRevealed();
  }

  function openHistory() {
    state.clearArmed = false;
    el.btnClearHistory.textContent = '清空全部记录';
    renderHistoryList();
    el.historyBackdrop.classList.remove('hidden');
    el.historyDrawer.classList.remove('hidden');
  }
  function closeHistory() {
    el.historyBackdrop.classList.add('hidden');
    el.historyDrawer.classList.add('hidden');
  }

  function openLightbox(idx) {
    state.lightboxIdx = idx;
    updateLightbox();
    el.cardLightbox.classList.remove('hidden');
  }
  function closeLightbox() { el.cardLightbox.classList.add('hidden'); }
  function updateLightbox() {
    const slot = state.drawn[state.lightboxIdx];
    if (!slot || !state.currentSpread) return;
    const pos = state.currentSpread.positions[state.lightboxIdx];
    el.lightboxPos.textContent = pos.label;
    el.lightboxTitle.textContent = `${slot.card.numeral} · ${slot.card.name}${slot.reversed ? '（逆位）' : ''}`;
    el.lightboxCardWrap.innerHTML = `<div class="card-frame${slot.reversed ? ' reversed' : ''}" style="border:none;height:100%;">${renderCardFaceHtml(slot.card)}</div>`;
    el.lightboxSub.textContent = `${slot.card.title || slot.card.en} · ${slot.card.astro}`;
    el.lightboxCounter.textContent = `${state.lightboxIdx + 1} / ${state.currentSpread.count}`;
  }
  function stepLightbox(dir) {
    if (!state.currentSpread) return;
    const n = state.currentSpread.count;
    for (let k = 1; k <= n; k++) {
      const next = (state.lightboxIdx + dir * k + n) % n;
      if (state.drawn[next] && state.drawn[next].revealed) { state.lightboxIdx = next; updateLightbox(); break; }
    }
  }

  function bindEvents() {
    document.querySelectorAll('.filter-tab').forEach(tab => tab.addEventListener('click', () => {
      state.category = tab.dataset.category;
      document.querySelectorAll('.filter-tab').forEach(t => { t.classList.toggle('active', t === tab); t.setAttribute('aria-selected', t === tab); });
      renderSpreadGrid();
    }));
    el.toggleReversed.addEventListener('change', () => {
      state.allowReversed = el.toggleReversed.checked;
      try { localStorage.setItem(PREF_REV_KEY, state.allowReversed ? '1' : '0'); } catch {}
      showToast(state.allowReversed ? '已开启：包含逆位' : '已切换：透特正统仅正位');
    });
    el.toggleLocalImg.addEventListener('change', () => {
      state.useLocalImg = el.toggleLocalImg.checked;
      try { localStorage.setItem(PREF_IMG_KEY, state.useLocalImg ? '1' : '0'); } catch {}
      if (state.currentSpread) renderBoard();
      showToast(state.useLocalImg ? '已切换：优先加载本地 cards/ID.jpg' : '已切换：内置炼金几何矢量牌面');
    });
    el.btnBackHome.addEventListener('click', backHome);
    el.btnResetDraw.addEventListener('click', () => { resetDraw(); showToast('已重新洗牌'); });
    el.btnShuffleAgain.addEventListener('click', () => { resetDraw(); showToast('已重新洗牌'); });
    el.btnDrawAll.addEventListener('click', drawAllAndReveal);
    el.btnRevealAll.addEventListener('click', () => { state.drawn.forEach(d => { if (d) d.revealed = true; }); renderBoard(); checkAllRevealed(); });
    el.btnSaveQuestion.addEventListener('click', () => {
      state.question = el.questionInput.value.trim();
      if (state.activeRecordId) {
        const idx = state.history.findIndex(r => r.id === state.activeRecordId);
        if (idx >= 0) { state.history[idx].question = state.question; persistHistory(); if (window.PaipanCloudAuth) window.PaipanCloudAuth.syncRecord(state.history[idx]); }
      }
      showToast('问题已保存');
    });
    el.btnSaveNote.addEventListener('click', () => {
      if (!state.activeRecordId) { saveCurrentReading(); return; }
      const idx = state.history.findIndex(r => r.id === state.activeRecordId);
      if (idx >= 0) {
        state.history[idx].note = el.readingNoteInput.value.trim();
        persistHistory();
        if (window.PaipanCloudAuth) window.PaipanCloudAuth.syncRecord(state.history[idx]);
        el.noteSavedHint.textContent = '随记已保存 ✓';
        showToast('随记已保存');
        setTimeout(() => { el.noteSavedHint.textContent = '自动同步到记录'; }, 2000);
      }
    });
    el.btnOpenHistory.addEventListener('click', openHistory);
    el.btnCloseHistory.addEventListener('click', closeHistory);
    el.historyBackdrop.addEventListener('click', closeHistory);
    el.btnClearHistory.addEventListener('click', () => {
      if (!state.clearArmed) {
        state.clearArmed = true;
        el.btnClearHistory.textContent = '再次点击确认清空';
        setTimeout(() => { if (state.clearArmed) { state.clearArmed = false; el.btnClearHistory.textContent = '清空全部记录'; } }, 3500);
        return;
      }
      state.history = []; state.activeRecordId = null; state.clearArmed = false;
      el.btnClearHistory.textContent = '清空全部记录';
      persistHistory();
      if (window.PaipanCloudAuth) window.PaipanCloudAuth.clearAll();
      renderHistoryList();
      showToast('已清空全部透特记录');
    });
    el.btnCloseLightbox.addEventListener('click', closeLightbox);
    el.lightboxBackdrop.addEventListener('click', closeLightbox);
    el.btnLightboxPrev.addEventListener('click', () => stepLightbox(-1));
    el.btnLightboxNext.addEventListener('click', () => stepLightbox(1));
  }

  loadPrefs();
  loadHistory();
  renderSpreadGrid();
  bindEvents();
  if (window.PaipanCloudAuth) {
    window.PaipanCloudAuth.init({
      appType: 'thoth',
      getHistory: () => state.history,
      setHistory: (arr) => { state.history = arr; persistHistory(); },
      onSync: () => { if (!el.historyDrawer.classList.contains('hidden')) renderHistoryList(); },
      onToast: showToast
    });
  }
})();
