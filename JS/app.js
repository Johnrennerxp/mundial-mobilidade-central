/**
 * Portal do Vendedor — Mundial Mobilidade Elétrica
 * Triagem Inicial + 5 Módulos:
 * 1. Scripts & Follow-ups (com Trava de Leitura Obrigatória + 7 Follow-ups + Montador)
 * 2. Simulação com Entrada (InfiniteTap 1 Dia Útil)
 * 3. Consulta de Entrega & Lojas Parceiras (PA & AM)
 * 4. Tira-Dúvidas Rápido (Busca Livre Oficial)
 * 5. Treinamento Inicial (Onboarding + Academia + Prova)
 */

(function () {
  'use strict';

  const DATA = window.MUNDIAL_DATA;
  const USERS_DB_KEY = 'mundial_portal_users_v3';
  const ACTIVE_EMAIL_KEY = 'mundial_portal_active_email_v3';

  // =========================================================
  // MULTI-USER PASSWORDLESS STATE & PERSISTENCE (BY EMAIL)
  // =========================================================
  const defaultState = {
    role: null, // 'onboarding' (Recém-chegado) | 'veteran' (Consultor da Casa)
    onboardingDone: false,
    onboardingStep: 0,
    onboardingCompletedSteps: [],
    onboardingCompletedAt: null,
    sellerName: '',
    sellerEmail: '',
    completedModules: [],
    checkedItems: {},
    roleplayBest: {},
    flashcardsSeen: 0,
    examBestScore: null,
    examCertified: false,
    examDate: null
  };

  function getUsersDB() {
    try {
      return JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}') || {};
    } catch {
      return {};
    }
  }

  function saveUsersDB(db) {
    try {
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
    } catch { /* ignore */ }
  }

  function getActiveEmail() {
    try {
      return (localStorage.getItem(ACTIVE_EMAIL_KEY) || '').trim().toLowerCase();
    } catch {
      return '';
    }
  }

  function setActiveEmail(email) {
    try {
      if (email) localStorage.setItem(ACTIVE_EMAIL_KEY, email.trim().toLowerCase());
      else localStorage.removeItem(ACTIVE_EMAIL_KEY);
    } catch { /* ignore */ }
  }

  let state = loadState();

  function loadState() {
    const active = getActiveEmail();
    const db = getUsersDB();
    if (active && db[active]) {
      return { ...defaultState, ...db[active] };
    }
    return { ...defaultState };
  }

  function isTrainingLocked() {
    return !!state.sellerEmail && state.role === 'onboarding' && !state.onboardingDone;
  }

  function updateLockUI() {
    const locked = isTrainingLocked();
    const salesViews = new Set(['scripts', 'sim', 'delivery', 'qa']);

    document.querySelectorAll('.nav-btn, .mb-nav-btn').forEach((btn) => {
      const v = btn.dataset.view;
      btn.classList.toggle('nav-locked', locked && salesViews.has(v));
    });

    const skipBtn = document.getElementById('finish-onboarding-btn');
    if (skipBtn) {
      skipBtn.style.display = locked ? 'none' : 'inline-flex';
    }

    const qSearch = document.getElementById('quick-search-btn');
    if (qSearch) {
      qSearch.style.opacity = locked ? '0.45' : '1';
    }
  }

  function saveState() {
    if (state.sellerEmail) {
      const key = state.sellerEmail.trim().toLowerCase();
      const db = getUsersDB();
      db[key] = { ...state, sellerEmail: key };
      saveUsersDB(db);
    }
    updateProgressUI();
    updateLockUI();
  }

  function calcXP() {
    let xp = state.onboardingDone ? 250 : (state.onboardingCompletedSteps?.length || 0) * 35;
    state.completedModules.forEach((id) => {
      const mod = DATA.trainingModules.find((m) => m.id === id);
      if (mod) xp += mod.xp;
    });
    Object.values(state.roleplayBest).forEach((pts) => {
      xp += Number(pts) || 0;
    });
    if (state.examBestScore !== null) xp += state.examBestScore * 20;
    if (state.examCertified) xp += 250;
    return xp;
  }

  function getSellerLevel(xp) {
    if (xp >= 1800) return 'Mestre Mundial ⚡';
    if (xp >= 1200) return 'Closer Alta Perf.';
    if (xp >= 650) return 'Consultor Mundial';
    if (xp >= 150) return 'Operador CRM';
    return 'Recém-chegado';
  }

  function updateProgressUI() {
    const xp = calcXP();
    const pct = Math.min(100, Math.round((xp / 2000) * 100));
    const stepDone = state.onboardingCompletedSteps?.length || 0;
    const totalSteps = DATA.guidedOnboardingSteps?.length || 6;

    const levelEl = document.getElementById('seller-level');
    const xpEl = document.getElementById('seller-xp');
    const barEl = document.getElementById('xp-bar-fill');
    const modTxt = document.getElementById('modules-done-text');
    const certTxt = document.getElementById('cert-status-text');
    const sidebarNameIn = document.getElementById('seller-name-input');
    const emailDisplay = document.getElementById('seller-email-display');

    if (levelEl) levelEl.textContent = getSellerLevel(xp);
    if (xpEl) xpEl.textContent = `${xp} XP`;
    if (barEl) barEl.style.width = `${pct}%`;
    if (sidebarNameIn && document.activeElement !== sidebarNameIn) {
      sidebarNameIn.value = state.sellerName || '';
    }
    if (emailDisplay) {
      emailDisplay.textContent = state.sellerEmail ? `✉ ${state.sellerEmail}` : '';
    }
    if (modTxt) {
      modTxt.textContent = state.onboardingDone
        ? '✅ Formação Concluída!'
        : `Passo ${stepDone}/${totalSteps} concluído`;
    }
    if (certTxt) {
      certTxt.textContent = state.examCertified ? '✅ Certificado!' : 'Prova pendente';
      certTxt.style.color = state.examCertified ? 'var(--emerald)' : 'var(--text-secondary)';
    }
  }

  // =========================================================
  // HELPERS
  // =========================================================
  function normalize(str) {
    return (str || '')
      .toString()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function escapeHtml(str) {
    return (str || '')
      .toString()
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMarkdownLite(str) {
    return escapeHtml(str)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.08);padding:1px 5px;border-radius:4px;color:var(--volt);">$1</code>')
      .replace(/\n/g, '<br>');
  }

  function formatBRL(value) {
    return Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function copyText(text, label = 'Mensagem copiada! Cole no WhatsApp do cliente.') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(label);
  }

  function computeInstallment(totalPrice, entryValue, installments) {
    const remaining = Math.max(0, totalPrice - entryValue);
    const ratePct = DATA.infiniteTapRates[installments] || 12.40;
    const grossTotal = remaining / (1 - ratePct / 100);
    return {
      remaining,
      ratePct,
      grossTotal,
      perInstallment: grossTotal / installments
    };
  }

  // =========================================================
  // NAVIGATION & TELA DE ENTRADA (TRIAGEM)
  // =========================================================
  const VIEW_TITLES = {
    scripts: 'Scripts, Dúvidas & 7 Follow-ups (Trava de Leitura)',
    sim: 'Simulação de Parcelas com Entrada (InfiniteTap)',
    delivery: 'Consulta de Entrega & Lojas Parceiras (PA & AM)',
    qa: 'Tira-Dúvidas Rápido — Base Oficial',
    onboarding: 'Treinamento Inicial (Onboarding) & Certificação'
  };

  function switchView(viewId, force = false) {
    if (!force && isTrainingLocked() && viewId !== 'onboarding') {
      showToast('🔒 Conclua os 6 passos da Jornada de Formação para liberar o Painel de Vendas!');
      viewId = 'onboarding';
    }

    document.querySelectorAll('.view-panel').forEach((p) => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.mb-nav-btn').forEach((b) => b.classList.remove('active'));

    document.getElementById(`view-${viewId}`)?.classList.add('active');
    document.querySelector(`.nav-btn[data-view="${viewId}"]`)?.classList.add('active');
    document.querySelector(`.mb-nav-btn[data-view="${viewId}"]`)?.classList.add('active');

    const titleEl = document.getElementById('topbar-title');
    if (titleEl) titleEl.textContent = VIEW_TITLES[viewId] || 'Portal do Vendedor';

    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeMobileMenu() {
    document.getElementById('sidebar')?.classList.remove('open');
    document.getElementById('sidebar-backdrop')?.classList.remove('open');
  }

  let refreshGuidedUI = null;

  function initTriageAndNav() {
    const overlay = document.getElementById('triage-overlay');
    const signupForm = document.getElementById('auth-signup-form');
    const loginForm = document.getElementById('auth-login-form');
    const signupName = document.getElementById('signup-name');
    const signupEmail = document.getElementById('signup-email');
    const signupErr = document.getElementById('signup-error');
    const loginEmail = document.getElementById('login-email');
    const loginErr = document.getElementById('login-error');
    const sidebarNameIn = document.getElementById('seller-name-input');

    const switchAuthTab = (tab) => {
      document.querySelectorAll('#auth-tabs .auth-tab').forEach((b) => {
        b.classList.toggle('active', b.dataset.authtab === tab);
      });
      if (signupForm) signupForm.style.display = tab === 'signup' ? 'block' : 'none';
      if (loginForm) loginForm.style.display = tab === 'login' ? 'block' : 'none';
      if (signupErr) signupErr.style.display = 'none';
      if (loginErr) loginErr.style.display = 'none';
    };

    document.querySelectorAll('#auth-tabs .auth-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchAuthTab(btn.dataset.authtab));
    });

    // Role radio visual toggle
    document.querySelectorAll('input[name="seller-role"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        document.getElementById('role-opt-new')?.classList.toggle('selected', radio.value === 'onboarding');
        document.getElementById('role-opt-vet')?.classList.toggle('selected', radio.value === 'veteran');
      });
    });

    const renderQuickAccounts = () => {
      const db = getUsersDB();
      const users = Object.values(db);
      const box = document.getElementById('quick-accounts-box');
      const list = document.getElementById('quick-accounts-list');
      if (!box || !list) return;
      if (!users.length) {
        box.style.display = 'none';
        return;
      }
      box.style.display = 'block';
      list.innerHTML = users
        .map(
          (u) => `
          <button type="button" class="chip quick-login-chip" data-email="${escapeHtml(u.sellerEmail)}">
            👤 ${escapeHtml(u.sellerName)} (${escapeHtml(u.sellerEmail)})
          </button>
        `
        )
        .join('');
      list.querySelectorAll('.quick-login-chip').forEach((chip) => {
        chip.addEventListener('click', () => loginByEmail(chip.dataset.email));
      });
    };

    const enterPortalForUser = (userObj, welcomeMsg) => {
      state = { ...defaultState, ...userObj };
      setActiveEmail(state.sellerEmail);
      saveState();
      overlay?.classList.remove('open');
      if (typeof refreshGuidedUI === 'function') refreshGuidedUI();
      if (isTrainingLocked()) {
        switchView('onboarding', true);
      } else {
        switchView('scripts', true);
      }
      showToast(welcomeMsg);
    };

    const loginByEmail = (rawEmail) => {
      const email = (rawEmail || '').trim().toLowerCase();
      const db = getUsersDB();
      if (!email || !email.includes('@')) {
        if (loginErr) {
          loginErr.textContent = '⚠️ Digite um e-mail válido.';
          loginErr.style.display = 'block';
        }
        return;
      }
      if (!db[email]) {
        if (loginErr) {
          loginErr.textContent = '⚠️ E-mail não encontrado neste aparelho. Clique em "Novo Cadastro" para criar seu acesso!';
          loginErr.style.display = 'block';
        }
        return;
      }
      const user = db[email];
      const msg =
        user.role === 'onboarding' && !user.onboardingDone
          ? `Bem-vindo(a) de volta, ${user.sellerName}! Continue sua Jornada de Formação 🔒`
          : `Bem-vindo(a) de volta, ${user.sellerName}! Boas vendas ⚡`;
      enterPortalForUser(user, msg);
    };

    signupForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (signupName?.value || '').trim();
      const email = (signupEmail?.value || '').trim().toLowerCase();
      const role = document.querySelector('input[name="seller-role"]:checked')?.value || 'onboarding';

      if (name.length < 2) {
        signupErr.textContent = '⚠️ Digite seu nome completo.';
        signupErr.style.display = 'block';
        signupName?.focus();
        return;
      }
      if (!email || !email.includes('@') || !email.includes('.')) {
        signupErr.textContent = '⚠️ Digite um e-mail válido (ex: seunome@gmail.com).';
        signupErr.style.display = 'block';
        signupEmail?.focus();
        return;
      }

      const db = getUsersDB();
      if (db[email]) {
        signupErr.textContent = '⚠️ Esse e-mail já está cadastrado! Clique em "Já tenho cadastro" acima para entrar direto.';
        signupErr.style.display = 'block';
        return;
      }

      const newUser = {
        ...defaultState,
        sellerName: name,
        sellerEmail: email,
        role,
        onboardingDone: role === 'veteran'
      };
      db[email] = newUser;
      saveUsersDB(db);

      const msg =
        role === 'onboarding'
          ? `Cadastro criado, ${name}! Conclua os 6 passos para liberar o Painel de Vendas 🚀`
          : `Cadastro criado, ${name}! Painel de Vendas liberado ⚡`;
      enterPortalForUser(newUser, msg);
    });

    loginForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      loginByEmail(loginEmail?.value);
    });

    const openAuth = () => {
      renderQuickAccounts();
      const hasUsers = Object.keys(getUsersDB()).length > 0;
      switchAuthTab(hasUsers ? 'login' : 'signup');
      overlay?.classList.add('open');
    };

    document.getElementById('reopen-triage-btn')?.addEventListener('click', () => {
      closeMobileMenu();
      setActiveEmail('');
      state = { ...defaultState };
      updateProgressUI();
      updateLockUI();
      openAuth();
    });

    // Boot routing
    if (!state.sellerEmail) {
      openAuth();
    } else if (isTrainingLocked()) {
      switchView('onboarding', true);
    } else {
      switchView('scripts', true);
    }
    updateLockUI();

    // Desktop sidebar + Mobile bottom nav
    document.querySelectorAll('.nav-btn, .mb-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
      document.getElementById('sidebar')?.classList.toggle('open');
      document.getElementById('sidebar-backdrop')?.classList.toggle('open');
    });
    document.getElementById('sidebar-backdrop')?.addEventListener('click', closeMobileMenu);

    const openQuickQA = () => {
      if (isTrainingLocked()) {
        showToast('🔒 Conclua os 6 passos da Jornada de Formação para liberar o Tira-Dúvidas!');
        return;
      }
      switchView('qa');
      setTimeout(() => document.getElementById('chat-input')?.focus(), 100);
    };

    document.getElementById('quick-search-btn')?.addEventListener('click', openQuickQA);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openQuickQA();
      }
    });

    if (sidebarNameIn) {
      sidebarNameIn.value = state.sellerName || '';
      sidebarNameIn.addEventListener('input', (e) => {
        state.sellerName = e.target.value.trim();
        saveState();
        if (typeof refreshGuidedUI === 'function') refreshGuidedUI();
      });
    }
  }

  // =========================================================
  // MÓDULO D: SCRIPTS, DÚVIDAS, 7 FOLLOW-UPS & MONTADOR (COM TRAVA DE LEITURA!)
  // =========================================================
  function initScriptsModule() {
    const varInputs = {
      nome: document.getElementById('var-nome'),
      cidade: document.getElementById('var-cidade'),
      modelo: document.getElementById('var-modelo'),
      valor: document.getElementById('var-valor')
    };

    const getCityAddress = (cityName) => {
      const store = DATA.stores.find((s) => normalize(s.city).includes(normalize(cityName)));
      return store ? store.address : `nossa loja parceira em ${cityName}`;
    };

    const interpolate = (text) => {
      const cidade = varInputs.cidade.value || 'Belém';
      return (text || '')
        .replace(/\[Nome\]/g, varInputs.nome.value.trim() || '[Nome]')
        .replace(/\[Cidade\]/g, cidade)
        .replace(/\[Modelo\]/g, varInputs.modelo.value.trim() || 'Scooter Elétrica')
        .replace(/\[Valor\]/g, varInputs.valor.value.trim() || 'R$ 3.890')
        .replace(/\[Endereço\]/g, getCityAddress(cidade))
        .replace(/\[Dia\]/g, 'amanhã')
        .replace(/\[Turno\]/g, 'tarde');
    };

    // Keep track of which cards are unlocked in this session
    const unlockedMap = {};

    function renderReadLockCard({
      id,
      topBadgeLeft,
      topBadgeRight,
      title,
      subtitle,
      instruction,
      checkboxLabel,
      shortcut,
      message
    }) {
      const isUnlocked = !!unlockedMap[id];
      const finalMsg = interpolate(message);
      return `
        <div class="read-lock-card ${isUnlocked ? 'unlocked' : ''}" data-lock-card="${id}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="badge badge-volt">${escapeHtml(topBadgeLeft)}</span>
            ${topBadgeRight ? `<span class="badge badge-sky">${escapeHtml(topBadgeRight)}</span>` : ''}
          </div>
          <div>
            <h4 style="font-size:1rem;color:var(--text-primary);">${escapeHtml(title)}</h4>
            ${subtitle ? `<p style="font-size:0.79rem;color:var(--text-secondary);margin-top:2px;">${escapeHtml(subtitle)}</p>` : ''}
          </div>

          <!-- BLOCO 1: INSTRUÇÃO PARA O VENDEDOR (NÃO COPIÁVEL) -->
          <div class="lock-instruction">
            <div class="lock-instruction-label">
              <span>📌 Bloco 1 — Ação Obrigatória do Vendedor</span>
              <span>Não copiável</span>
            </div>
            <div>${escapeHtml(instruction)}</div>
            ${
              shortcut
                ? `<div style="margin-top:9px;">
                     <button type="button" class="btn btn-secondary btn-sm lock-shortcut-btn" data-goto="${shortcut.view}">
                       ${escapeHtml(shortcut.label)}
                     </button>
                   </div>`
                : ''
            }
          </div>

          <!-- CHECKBOX DE CONFIRMAÇÃO -->
          <label class="lock-check-row">
            <input type="checkbox" class="lock-checkbox" data-lock-id="${id}" ${isUnlocked ? 'checked' : ''} />
            <span>${escapeHtml(checkboxLabel)}</span>
          </label>

          <!-- BLOCO 2: MENSAGEM PARA O CLIENTE -->
          <div>
            <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:${isUnlocked ? 'var(--emerald)' : 'var(--text-muted)'};margin-bottom:5px;">
              💬 Bloco 2 — Mensagem Limpa para o Cliente
            </div>
            <div class="lock-message-box">${escapeHtml(finalMsg)}</div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:auto;">
            <button
              type="button"
              class="btn ${isUnlocked ? 'btn-primary' : 'btn-locked'} btn-sm lock-copy-btn"
              data-lock-copy="${id}"
              ${isUnlocked ? '' : 'disabled'}
            >
              ${isUnlocked ? '📋 Copiar Mensagem' : '🔒 Marque a instrução acima para liberar'}
            </button>
          </div>
        </div>
      `;
    }

    function wireReadLockEvents(container, getMessageById) {
      container.querySelectorAll('.lock-checkbox').forEach((cb) => {
        cb.addEventListener('change', () => {
          const id = cb.dataset.lockId;
          unlockedMap[id] = cb.checked;
          const card = container.querySelector(`[data-lock-card="${id}"]`);
          const copyBtn = container.querySelector(`[data-lock-copy="${id}"]`);
          if (card) card.classList.toggle('unlocked', cb.checked);
          if (copyBtn) {
            copyBtn.disabled = !cb.checked;
            copyBtn.className = `btn ${cb.checked ? 'btn-primary' : 'btn-locked'} btn-sm lock-copy-btn`;
            copyBtn.textContent = cb.checked ? '📋 Copiar Mensagem' : '🔒 Marque a instrução acima para liberar';
          }
        });
      });

      container.querySelectorAll('.lock-copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.disabled) return;
          const id = btn.dataset.lockCopy;
          const msg = getMessageById(id);
          if (msg) copyText(interpolate(msg), 'Mensagem limpa copiada! Lembre de enviar o vídeo/link junto.');
        });
      });

      container.querySelectorAll('.lock-shortcut-btn').forEach((btn) => {
        btn.addEventListener('click', () => switchView(btn.dataset.goto));
      });
    }

    // Subtabs switch
    document.querySelectorAll('#scripts-subtabs .subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.scripttab;
        document.querySelectorAll('#scripts-subtabs .subtab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        ['doubts', 'followups', 'builder'].forEach((id) => {
          const el = document.getElementById(`scripttab-${id}`);
          if (el) el.style.display = id === target ? 'block' : 'none';
        });
      });
    });

    // ---- SUB-ABA 1: DÚVIDAS DO CLIENTE ----
    const doubtCats = ['Todas', ...new Set(DATA.doubtScripts.map((d) => d.category))];
    let activeDoubtCat = 'Todas';
    const doubtCatBar = document.getElementById('doubts-cat-filters');
    const doubtSearch = document.getElementById('doubts-search');

    doubtCatBar.innerHTML = doubtCats
      .map((c) => `<button class="chip ${c === 'Todas' ? 'active' : ''}" data-dcat="${escapeHtml(c)}">${escapeHtml(c)}</button>`)
      .join('');

    const renderDoubts = () => {
      const q = normalize(doubtSearch.value);
      const grid = document.getElementById('doubts-grid');
      const filtered = DATA.doubtScripts.filter((d) => {
        if (activeDoubtCat !== 'Todas' && d.category !== activeDoubtCat) return false;
        if (!q) return true;
        return normalize(`${d.doubt} ${d.category} ${d.instruction} ${d.message}`).includes(q);
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;color:var(--text-secondary);">Nenhuma dúvida encontrada para "${escapeHtml(doubtSearch.value)}". Tente na aba <b>Tira-Dúvidas Rápido</b>!</div>`;
        return;
      }

      grid.innerHTML = filtered
        .map((d) =>
          renderReadLockCard({
            id: d.id,
            topBadgeLeft: d.category,
            topBadgeRight: 'Dúvida do Cliente',
            title: `“${d.doubt}”`,
            instruction: d.instruction,
            checkboxLabel: d.checkboxLabel,
            shortcut: d.shortcut,
            message: d.message
          })
        )
        .join('');

      wireReadLockEvents(grid, (id) => DATA.doubtScripts.find((d) => d.id === id)?.message);
    };

    doubtCatBar.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeDoubtCat = chip.dataset.dcat;
        doubtCatBar.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderDoubts();
      });
    });
    doubtSearch.addEventListener('input', renderDoubts);

    // ---- SUB-ABA 2: CADÊNCIA DOS 7 FOLLOW-UPS ----
    const renderFollowups = () => {
      const list = document.getElementById('followups-list');
      list.innerHTML = DATA.followUp7Days
        .map((f, idx) =>
          renderReadLockCard({
            id: `fu_${idx}`,
            topBadgeLeft: `${f.day} · ${f.timing}`,
            topBadgeRight: f.scenario,
            title: `${f.day} — ${f.scenario}`,
            instruction: f.instruction,
            checkboxLabel: f.checkboxLabel,
            shortcut: f.shortcut,
            message: f.message
          })
        )
        .join('');

      wireReadLockEvents(list, (id) => {
        const idx = parseInt(id.replace('fu_', ''), 10);
        return DATA.followUp7Days[idx]?.message;
      });
    };

    // ---- SUB-ABA 3: MONTADOR MULTI-DÚVIDAS + SCRIPTS PRONTOS ----
    const selectedTopics = new Set(['rb-cnh', 'rb-carga']);

    const renderBuilder = () => {
      const topicsBox = document.getElementById('builder-topics');
      topicsBox.innerHTML = DATA.responseBuilderTopics
        .map(
          (t) => `
          <button type="button" class="topic-toggle ${selectedTopics.has(t.id) ? 'selected' : ''}" data-topic="${t.id}">
            <span>${selectedTopics.has(t.id) ? '☑' : '☐'}</span>
            <span>${escapeHtml(t.label)}</span>
          </button>
        `
        )
        .join('');

      topicsBox.querySelectorAll('.topic-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.topic;
          if (selectedTopics.has(id)) selectedTopics.delete(id);
          else selectedTopics.add(id);
          unlockedMap.builder_custom = false;
          renderBuilder();
        });
      });

      const outCard = document.getElementById('builder-output-card');
      const chosen = DATA.responseBuilderTopics.filter((t) => selectedTopics.has(t.id));

      if (!chosen.length) {
        outCard.className = 'read-lock-card';
        outCard.innerHTML = `
          <div class="card-title">💬 Resposta Montada</div>
          <p style="font-size:0.86rem;color:var(--text-secondary);">Selecione ao menos 1 dúvida à esquerda para montar sua resposta personalizada com trava de leitura.</p>
        `;
        return;
      }

      const combinedInstruction = chosen.map((c, i) => `${i + 1}) ${c.mediaInstruction}`).join(' | ');
      const joinedPoints = chosen.map((c) => c.snippet).join('; ');
      const assembledMessage =
        `Oi, [Nome]! Sobre a [Modelo]: ${joinedPoints}. ⚡\nFicou alguma dúvida ou já vemos a entrega em [Cidade]?`;

      const isUnlocked = !!unlockedMap.builder_custom;
      outCard.className = `read-lock-card ${isUnlocked ? 'unlocked' : ''}`;
      outCard.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <span class="badge badge-volt">Montador Inteligente (${chosen.length} tópico${chosen.length > 1 ? 's' : ''})</span>
          <span class="badge badge-emerald">Pronto p/ WhatsApp</span>
        </div>

        <div class="lock-instruction">
          <div class="lock-instruction-label">
            <span>📌 Bloco 1 — Instruções de Mídia / Conferência</span>
            <span>Não copiável</span>
          </div>
          <div>${escapeHtml(combinedInstruction)}</div>
        </div>

        <label class="lock-check-row">
          <input type="checkbox" id="builder-lock-cb" ${isUnlocked ? 'checked' : ''} />
          <span>Li as instruções acima e separei o(s) vídeo(s)/informações necessárias</span>
        </label>

        <div>
          <div style="font-size:0.72rem;font-weight:700;text-transform:uppercase;color:${isUnlocked ? 'var(--emerald)' : 'var(--text-muted)'};margin-bottom:5px;">
            💬 Bloco 2 — Resposta Montada para o Cliente
          </div>
          <div class="lock-message-box">${escapeHtml(interpolate(assembledMessage))}</div>
        </div>

        <button type="button" id="builder-copy-btn" class="btn ${isUnlocked ? 'btn-primary' : 'btn-locked'}" ${isUnlocked ? '' : 'disabled'}>
          ${isUnlocked ? '📋 Copiar e Enviar Resposta' : '🔒 Marque a instrução acima para liberar'}
        </button>
      `;

      document.getElementById('builder-lock-cb')?.addEventListener('change', (e) => {
        unlockedMap.builder_custom = e.target.checked;
        renderBuilder();
      });

      document.getElementById('builder-copy-btn')?.addEventListener('click', () => {
        if (!unlockedMap.builder_custom) return;
        copyText(interpolate(assembledMessage), 'Resposta montada copiada! Cole no WhatsApp.');
      });
    };

    document.getElementById('builder-clear-btn')?.addEventListener('click', () => {
      selectedTopics.clear();
      unlockedMap.builder_custom = false;
      renderBuilder();
    });

    // Ready operational scripts (Abertura, Catálogo, Delivery, Recibo, NF)
    const renderReadyScripts = () => {
      const grid = document.getElementById('ready-scripts-grid');
      const ready = DATA.scripts.filter((s) =>
        ['1º Contato', 'Qualificação', 'Transição (SQL)', 'Fechamento Delivery', 'Agendamento Loja', 'Pós-Venda / NF'].includes(s.stage)
      );

      grid.innerHTML = ready
        .map((s) =>
          renderReadLockCard({
            id: `rs_${s.id}`,
            topBadgeLeft: s.stage,
            topBadgeRight: s.badge,
            title: s.title,
            instruction: s.note,
            checkboxLabel: 'Li a instrução operacional deste script',
            shortcut: null,
            message: s.text
          })
        )
        .join('');

      wireReadLockEvents(grid, (id) => {
        const realId = id.replace('rs_', '');
        return DATA.scripts.find((s) => s.id === realId)?.text;
      });
    };

    const renderAllScripts = () => {
      renderDoubts();
      renderFollowups();
      renderBuilder();
      renderReadyScripts();
    };

    Object.values(varInputs).forEach((el) => el.addEventListener('input', renderAllScripts));
    renderAllScripts();
  }

  // =========================================================
  // MÓDULO B: SIMULAÇÃO COM ENTRADA (INFINITETAP)
  // =========================================================
  function initSimModule() {
    const modelSel = document.getElementById('calc-model');
    const priceIn = document.getElementById('calc-price');
    const entryIn = document.getElementById('calc-entry');
    const instSel = document.getElementById('calc-installments');
    const discChk = document.getElementById('calc-cash-discount');

    modelSel.innerHTML =
      `<option value="custom">Valor personalizado</option>` +
      DATA.models
        .map((m) => {
          const base = m.promoPrice || m.priceCash;
          return `<option value="${base}">${escapeHtml(m.name)} — ${formatBRL(base)}</option>`;
        })
        .join('');
    modelSel.value = '3890';

    let lastCalcMessage = '';

    const updateCalc = () => {
      const basePrice = Math.max(0, parseFloat(priceIn.value) || 0);
      const cashPrice = discChk.checked ? Math.max(0, basePrice - 100) : basePrice;
      const entry = Math.min(basePrice, Math.max(0, parseFloat(entryIn.value) || 0));
      const inst = parseInt(instSel.value, 10) || 12;

      const res = computeInstallment(basePrice, entry, inst);

      document.getElementById('calc-output').innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;">
          <div>
            <div style="font-size:0.75rem;color:var(--text-secondary);text-transform:uppercase;font-weight:700;">
              ${entry > 0 ? `Entrada ${formatBRL(entry)} + Cartão de Crédito` : 'Parcelado no Cartão de Crédito'}
            </div>
            <div class="calc-big-price">${inst}x de ${formatBRL(res.perInstallment)}</div>
            <div style="font-size:0.8rem;color:var(--text-secondary);margin-top:4px;">
              Saldo parcelado: ${formatBRL(res.remaining)} · Total cartão: <strong>${formatBRL(res.grossTotal)}</strong> (${res.ratePct.toFixed(2)}%)
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.75rem;color:var(--emerald);text-transform:uppercase;font-weight:700;">À Vista (PIX/Dinheiro)</div>
            <div style="font-family:'Space Grotesk',sans-serif;font-size:1.35rem;font-weight:700;color:var(--emerald);">
              ${formatBRL(cashPrice)}
            </div>
            <div style="font-size:0.74rem;color:var(--text-secondary);">
              ${discChk.checked ? 'Com desc. máx. de R$ 100 aplicado' : 'Tabela (margem à vista até -R$ 100)'}
            </div>
          </div>
        </div>
      `;

      lastCalcMessage =
        entry > 0
          ? `Simulei para você! ⚡\n• À vista no PIX: ${formatBRL(cashPrice)}\n• Ou com ${formatBRL(entry)} de entrada + ${inst}x de ${formatBRL(res.perInstallment)} no cartão de crédito!\nLembrando que nas regiões de entrega direta você só paga quando receber a scooter montada. Qual cor você prefere?`
          : `Simulei para você! ⚡\n• À vista no PIX: ${formatBRL(cashPrice)}\n• Ou em ${inst}x de ${formatBRL(res.perInstallment)} no cartão de crédito (sem precisar de entrada)!\nVocê prefere fechar à vista ou parcelado no cartão?`;

      const keyInsts = [...new Set([1, 3, 6, 10, 12, inst])].sort((a, b) => a - b);
      document.getElementById('calc-table-body').innerHTML = keyInsts
        .map((n) => {
          const r = computeInstallment(basePrice, entry, n);
          return `
            <tr class="${n === inst ? 'highlight-row' : ''}">
              <td>${n}x no cartão</td>
              <td>${formatBRL(r.perInstallment)}</td>
              <td>${formatBRL(r.grossTotal)}</td>
              <td>${r.ratePct.toFixed(2)}%</td>
            </tr>
          `;
        })
        .join('');
    };

    modelSel.addEventListener('change', () => {
      if (modelSel.value !== 'custom') {
        priceIn.value = modelSel.value;
        updateCalc();
      }
    });
    [priceIn, entryIn, instSel, discChk].forEach((el) => el.addEventListener('input', updateCalc));
    document.getElementById('copy-calc-btn')?.addEventListener('click', () => copyText(lastCalcMessage, 'Simulação copiada! Cole no WhatsApp do cliente.'));
    updateCalc();
  }

  // =========================================================
  // MÓDULO C: CONSULTA DE ENTREGA, LOJAS E CATÁLOGO
  // =========================================================
  function initDeliveryModule() {
    const citySearch = document.getElementById('city-search-input');
    const statusFilterBar = document.getElementById('city-status-filters');
    let activeCityStatus = 'all';

    const renderCities = () => {
      const q = normalize(citySearch.value);
      const box = document.getElementById('cities-results');
      const filtered = DATA.cities.filter((c) => {
        if (activeCityStatus !== 'all' && c.status !== activeCityStatus) return false;
        if (!q) return true;
        return normalize(`${c.name} ${c.state} ${c.store} ${c.note}`).includes(q);
      });

      if (!filtered.length) {
        box.innerHTML = `
          <div class="city-result-card" style="grid-column:1/-1;border-color:rgba(244,63,94,0.35);">
            <div class="city-result-top">
              <strong>"${escapeHtml(citySearch.value)}" não encontrada na lista</strong>
              <span class="badge badge-rose">Conferir Estado</span>
            </div>
            <p style="font-size:0.83rem;color:var(--text-secondary);">
              <strong>Regra de Ouro:</strong> Só temos lojas e entregas no <strong>Pará (PA)</strong> e <strong>Amazonas (AM)</strong>. Se for outro estado, <strong>desqualifique</strong> o lead. Se for interior do PA/AM, consulte <strong>@Dant</strong> no grupo.
            </p>
          </div>
        `;
        return;
      }

      box.innerHTML = filtered
        .map((c) => {
          const badgeMap = {
            free: '<span class="badge badge-emerald">🟢 Domicílio Grátis (COD)</span>',
            dispatch: '<span class="badge badge-amber">🟡 Barco / Transportadora</span>',
            restricted: '<span class="badge badge-amber">🟠 Só Desmontada</span>',
            none: '<span class="badge badge-rose">🔴 Não Atendemos</span>'
          };
          const prazo =
            c.status === 'free'
              ? 'Hoje ou próximo dia útil (confirmar rota)'
              : c.status === 'dispatch'
                ? 'Embarque após pagamento antecipado'
                : '—';
          return `
            <div class="city-result-card" style="margin-bottom:0;">
              <div class="city-result-top">
                <strong style="font-size:0.95rem;">${escapeHtml(c.name)} — ${escapeHtml(c.state)}</strong>
                ${badgeMap[c.status] || ''}
              </div>
              <div class="city-meta-grid">
                <div><strong>Tag CRM:</strong> ${escapeHtml(c.store)}</div>
                <div><strong>Frete:</strong> ${escapeHtml(c.shipping)}</div>
                <div><strong>Pagamento:</strong> ${escapeHtml(c.payment)}</div>
                <div><strong>Prazo médio:</strong> ${escapeHtml(prazo)}</div>
              </div>
              <div style="font-size:0.78rem;color:var(--text-muted);margin-top:6px;">📌 ${escapeHtml(c.note)}</div>
            </div>
          `;
        })
        .join('');
    };

    statusFilterBar.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCityStatus = chip.dataset.status;
        statusFilterBar.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderCities();
      });
    });
    citySearch.addEventListener('input', renderCities);
    renderCities();

    // Stores
    const storesGrid = document.getElementById('stores-grid');
    storesGrid.innerHTML = DATA.stores
      .map(
        (s) => `
        <div class="card" style="background:rgba(10,14,20,0.55);display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <strong style="color:var(--volt);font-size:0.98rem;">${escapeHtml(s.city)}</strong>
            <span class="badge badge-sky">${escapeHtml(s.crmTag)}</span>
          </div>
          <div style="font-size:0.82rem;color:var(--text-primary);">📍 ${escapeHtml(s.address)}</div>
          <div style="font-size:0.78rem;color:var(--text-secondary);">🕒 ${escapeHtml(s.hoursWeek)}<br/>🕒 ${escapeHtml(s.hoursSat)}</div>
          <div style="font-size:0.78rem;color:var(--emerald);">🚚 ${escapeHtml(s.deliveryRule)}</div>
          <button class="btn btn-secondary btn-sm copy-store-btn" data-store-id="${s.id}" style="margin-top:auto;">
            📋 Copiar Endereço &amp; Horário
          </button>
        </div>
      `
      )
      .join('');

    storesGrid.querySelectorAll('.copy-store-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const s = DATA.stores.find((st) => st.id === btn.dataset.storeId);
        if (!s) return;
        const txt = `Nossa loja parceira em ${s.city}:\n📍 ${s.address}\n🕒 ${s.hoursWeek} | ${s.hoursSat}\nSe preferir comodidade, também entregamos montada na sua casa e você só paga na entrega!`;
        copyText(txt, `Endereço de ${s.city} copiado!`);
      });
    });

    // Models
    document.getElementById('models-grid').innerHTML = DATA.models
      .map((m) => {
        const displayPrice = m.promoPrice || m.priceCash;
        const inst12 = computeInstallment(displayPrice, 0, 12);
        return `
          <div class="model-card">
            <img src="${m.image}" alt="${escapeHtml(m.name)}" class="model-card-img" loading="lazy" />
            <div class="model-card-body">
              <span class="badge badge-volt" style="align-self:flex-start;">${escapeHtml(m.cityRef)}</span>
              <h4 style="font-size:0.96rem;">${escapeHtml(m.name)}</h4>
              <div class="model-price-row">
                <span class="model-price">${formatBRL(displayPrice)}</span>
                ${m.promoPrice ? `<span style="font-size:0.78rem;text-decoration:line-through;color:var(--text-muted);">${formatBRL(m.priceCash)}</span>` : ''}
              </div>
              <div style="font-size:0.78rem;color:var(--emerald);">ou 12x de ${formatBRL(inst12.perInstallment)} no cartão</div>
              <div class="model-specs">
                <div>⚡ <strong>${escapeHtml(m.power)}</strong></div>
                <div>🔋 <strong>${escapeHtml(m.autonomy)}</strong></div>
                <div>⚖️ Suporta <strong>${escapeHtml(m.maxLoad)}</strong></div>
                <div>🏁 Máx. <strong>${escapeHtml(m.maxSpeed)}</strong></div>
              </div>
              <p style="font-size:0.78rem;color:var(--text-secondary);">${escapeHtml(m.features)}</p>
              <div style="font-size:0.75rem;color:var(--volt);margin-top:auto;padding-top:6px;border-top:1px solid var(--border-subtle);">
                💰 Comissão est.: <strong>${escapeHtml(m.commission)}</strong>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // =========================================================
  // MÓDULO E: TIRA-DÚVIDAS RÁPIDO (BUSCA LIVRE OFICIAL)
  // =========================================================
  const STOPWORDS = new Set([
    'a', 'o', 'e', 'de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas',
    'um', 'uma', 'para', 'pra', 'pro', 'por', 'com', 'sem', 'que', 'qual', 'quais',
    'como', 'onde', 'quando', 'quanto', 'se', 'eu', 'voce', 'vc', 'ele', 'ela',
    'nos', 'gente', 'tem', 'pode', 'posso', 'aqui', 'la', 'essa', 'esse', 'isso',
    'sobre', 'mais', 'muito', 'bem', 'ser', 'esta', 'sao', 'foi', 'vai', 'fazer'
  ]);

  function searchOfficialBase(query) {
    const qNorm = normalize(query);
    if (!qNorm) return [];
    const results = [];

    // 1. Farol de LED / Painel / Baú / Cesta / Pedal direct check
    if (/(farol|led|painel|bau|cesta|pedal|especific|ficha)/.test(qNorm)) {
      results.push({
        title: 'Itens de Série: Farol de LED, Painel Digital, Baú/Cesta e Pedal',
        answer:
          'Sim! Os modelos a pronta entrega da Mundial vêm equipados com **Farol de LED**, **Painel Digital de LED**, **Cesta/Baú para carga** (mochila, compras) e encosto para garupa. Os modelos de entrada/Aro 14 e Aro 16 (ex: Manaus) também contam com **pedal assistido**.',
        script: 'Sim! Nossas scooters já vêm completas com farol de LED, painel digital e cesta/baú super prático para mochila ou compras! Qual cidade você está para eu te mandar o catálogo?',
        alert: 'Sempre confira no Catálogo do CRM da cidade do cliente os detalhes visuais do modelo específico em estoque.',
        source: 'Playbook Comercial + Fichas Técnicas Oficiais'
      });
    }

    // 2. Smart installment simulation
    if (/(parcel|simul|entrada|12x|10x|cartao)/.test(qNorm)) {
      const instMatch = qNorm.match(/(\d{1,2})\s*x/);
      const inst = instMatch ? Math.min(12, Math.max(1, parseInt(instMatch[1], 10))) : 12;
      const cleanNums = query.replace(/\d{1,2}\s*x/gi, '').match(/\d+(?:[.,]\d{3})*(?:[.,]\d{1,2})?/g);
      if (cleanNums && cleanNums.length) {
        const parsed = cleanNums.map((n) => parseFloat(n.replace(/\./g, '').replace(',', '.'))).filter((n) => !isNaN(n) && n >= 100);
        if (parsed.length) {
          let price = parsed[0];
          let entry = 0;
          if (parsed.length >= 2) {
            price = Math.max(parsed[0], parsed[1]);
            entry = Math.min(parsed[0], parsed[1]);
          } else if (price < 2000) {
            entry = price;
            price = 3890;
          }
          const r = computeInstallment(price, entry, inst);
          results.push({
            title: `Simulação InfiniteTap (${inst}x no Cartão)`,
            answer:
              `• **Valor:** ${formatBRL(price)} | **Entrada:** ${formatBRL(entry)} | **Saldo:** ${formatBRL(r.remaining)}\n` +
              `• **Resultado (${inst}x · taxa ${r.ratePct.toFixed(2)}%):** **${inst}x de ${formatBRL(r.perInstallment)}** (total cartão: ${formatBRL(r.grossTotal)})`,
            script:
              entry > 0
                ? `Com ${formatBRL(entry)} de entrada no PIX, o restante fica em ${inst}x de ${formatBRL(r.perInstallment)} no cartão de crédito! Qual cor você prefere?`
                : `Fica em ${inst}x de ${formatBRL(r.perInstallment)} no cartão de crédito (sem precisar de entrada)! Vamos garantir a sua?`,
            alert: 'Perguntou parcela ou entrega? PARE DE DIGITAR E LIGUE!',
            source: 'Calculadora InfiniteTap (1 Dia Útil)'
          });
        }
      }
    }

    // 3. Smart city lookup
    const city = DATA.cities.find((c) => {
      const cn = normalize(c.name);
      const first = cn.split(' ')[0];
      return qNorm.includes(cn) || (first.length >= 5 && qNorm.includes(first));
    });

    const tokens = qNorm.split(' ').filter((t) => t.length >= 2 && !STOPWORDS.has(t));
    const scoredKB = DATA.kbItems
      .map((item) => {
        const tNorm = normalize(item.title);
        const tags = item.tags.map(normalize);
        const sNorm = normalize(item.summary);
        const bNorm = normalize(item.answer);
        let score = 0;
        if (tNorm.includes(qNorm)) score += 45;
        tokens.forEach((tok) => {
          if (tags.includes(tok)) score += 22;
          else if (tags.some((tg) => tg.includes(tok) || tok.includes(tg))) score += 13;
          if (tNorm.includes(tok)) score += 14;
          if (sNorm.includes(tok)) score += 8;
          if (bNorm.includes(tok)) score += 4;
        });
        return { item, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (city && (!scoredKB[0] || scoredKB[0].score < 32 || /(entreg|frete|enderec|horario|loja|barco|onde|mora|cidade)/.test(qNorm))) {
      const storeObj = DATA.stores.find(
        (s) => normalize(s.city).includes(normalize(city.name).split(' ')[0]) || normalize(s.crmTag) === normalize(city.store)
      );
      const statusLbl =
        city.status === 'free'
          ? '🟢 ENTREGA GRÁTIS + PAGAMENTO NA ENTREGA (COD)'
          : city.status === 'dispatch'
            ? '🟡 ENVIO BARCO / TRANSPORTADORA (PAGAMENTO ANTECIPADO)'
            : city.status === 'restricted'
              ? '🟠 RESTRITO (SOMENTE DESMONTADA)'
              : '🔴 NÃO ATENDEMOS — DESQUALIFICAR LEAD';
      let ans = `**${city.name} (${city.state}):** ${statusLbl}\n• **Tag CRM:** ${city.store}\n• **Frete:** ${city.shipping}\n• **Pagamento:** ${city.payment}\n• **Nota:** ${city.note}`;
      if (storeObj) ans += `\n• **Endereço:** ${storeObj.address}\n• **Horários:** ${storeObj.hoursWeek} | ${storeObj.hoursSat}`;

      results.push({
        title: `Entrega & Loja: ${city.name} - ${city.state}`,
        answer: ans,
        script:
          city.status === 'free'
            ? `Entregamos em ${city.name} sim! Levamos montada na sua porta sem taxa e você só paga na entrega. Qual cor você prefere?`
            : city.status === 'dispatch'
              ? `Enviamos para ${city.name} sim (${city.shipping}) com pagamento antecipado (PIX ou cartão). Quer ver as cores disponíveis?`
              : `No momento atendemos somente Pará (PA) e Amazonas (AM), então ainda não entregamos em ${city.name}. Obrigado pelo contato!`,
        alert: city.status === 'none' ? 'Desqualifique o lead no CRM.' : `Selecione "${city.store}" no Card do Lead no CRM.`,
        source: 'Base Oficial de Entrega (PA & AM)'
      });
    }

    scoredKB.slice(0, 2).forEach(({ item }) => {
      results.push({
        title: item.title,
        answer: item.answer,
        script: item.script,
        alert: item.alert,
        source: item.source
      });
    });

    return results;
  }

  function initQAModule() {
    const messages = document.getElementById('chat-messages');

    const appendUser = (text) => {
      const div = document.createElement('div');
      div.className = 'msg msg-user';
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    };

    const appendBot = (payload) => {
      const div = document.createElement('div');
      div.className = 'msg msg-bot';
      const scriptId = 'qa_scr_' + Math.random().toString(36).slice(2, 8);
      let html = `<div class="msg-bot-title">${escapeHtml(payload.title)}</div>`;
      html += `<div>${formatMarkdownLite(payload.answer)}</div>`;
      if (payload.script) {
        html += `
          <div class="msg-script-box">
            <div class="msg-script-head">
              <span>💬 Resposta pronta para o cliente</span>
              <button class="btn btn-emerald btn-sm" data-copy-id="${scriptId}">Copiar</button>
            </div>
            <div class="msg-script-text">${escapeHtml(payload.script)}</div>
          </div>
        `;
      }
      if (payload.alert) html += `<div class="msg-alert"><strong>⚠️ Atenção:</strong> ${escapeHtml(payload.alert)}</div>`;
      if (payload.source) html += `<div class="msg-source">Fonte: ${escapeHtml(payload.source)}</div>`;
      div.innerHTML = html;
      messages.appendChild(div);
      div.querySelector(`[data-copy-id="${scriptId}"]`)?.addEventListener('click', () => copyText(payload.script));
      messages.scrollTop = messages.scrollHeight;
    };

    const resetChat = () => {
      messages.innerHTML = '';
      appendBot({
        title: 'Busca Oficial Mundial Mobilidade ⚡',
        answer:
          'Digite qualquer dúvida pontual (ex: *"tem farol de LED?"*, *"aguenta quantos quilos?"*, *"precisa emplacar?"*, *"pode pegar chuva?"*, *"Barcarena"*, *"4890 com 400 de entrada em 12x"*).\n\nTudo aqui puxa 100% da ficha técnica e regras reais da nossa operação!',
        source: 'Playbooks + Operação Real'
      });
    };

    const handleQuestion = (q) => {
      const clean = (q || '').trim();
      if (!clean) return;
      appendUser(clean);
      const hits = searchOfficialBase(clean);
      if (!hits.length) {
        appendBot({
          title: 'Sem correspondência exata na base oficial',
          answer:
            'Tente buscar termos diretos como: **farol de LED**, **quilos / peso**, **CNH / emplacar**, **chuva**, **ladeira**, **garantia**, **bateria / lítio**, **3000W**, **boleto**, **desconto**, **Manaus**, **Santarém**, **Barcarena** ou uma simulação de parcela.\n\nPara estoque de cor específica, pergunte para **@Dant** no grupo comercial!',
          source: 'Busca Oficial Mundial'
        });
        return;
      }
      appendBot(hits[0]);
      if (hits.length > 1 && hits[0].title !== hits[1].title) {
        appendBot({
          title: `Relacionado: ${hits[1].title}`,
          answer: hits[1].answer,
          script: hits[1].script,
          source: hits[1].source
        });
      }
    };

    resetChat();
    document.getElementById('clear-chat-btn')?.addEventListener('click', resetChat);
    document.getElementById('chat-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chat-input');
      if (!input.value.trim()) return;
      handleQuestion(input.value);
      input.value = '';
    });
    document.querySelectorAll('.quick-prompt-btn').forEach((btn) => {
      btn.addEventListener('click', () => handleQuestion(btn.dataset.q));
    });

    // FAQ Explorer
    const categories = ['Todas', ...new Set(DATA.kbItems.map((i) => i.category))];
    let activeCat = 'Todas';
    const filterBar = document.getElementById('kb-category-filters');
    const kbSearch = document.getElementById('kb-search-input');

    const renderKB = () => {
      const q = normalize(kbSearch.value);
      const list = document.getElementById('kb-list');
      const filtered = DATA.kbItems.filter((item) => {
        if (activeCat !== 'Todas' && item.category !== activeCat) return false;
        if (!q) return true;
        return normalize(`${item.title} ${item.summary} ${item.answer} ${item.tags.join(' ')}`).includes(q);
      });

      list.innerHTML = filtered
        .map(
          (item) => `
          <div class="kb-item" data-kb-id="${item.id}">
            <div class="kb-item-head">
              <h4>${escapeHtml(item.title)}</h4>
              <span class="badge badge-volt">${escapeHtml(item.category)}</span>
            </div>
            <p>${escapeHtml(item.summary)}</p>
          </div>
        `
        )
        .join('');

      list.querySelectorAll('.kb-item').forEach((el) => {
        el.addEventListener('click', () => {
          const item = DATA.kbItems.find((i) => i.id === el.dataset.kbId);
          if (!item) return;
          appendUser(item.title);
          appendBot(item);
        });
      });
    };

    filterBar.innerHTML = categories
      .map((cat) => `<button class="chip ${cat === 'Todas' ? 'active' : ''}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`)
      .join('');

    filterBar.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCat = chip.dataset.cat;
        filterBar.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderKB();
      });
    });
    kbSearch.addEventListener('input', renderKB);
    renderKB();
  }

  // =========================================================
  // MÓDULO A: TREINAMENTO INICIAL GUIADO PASSO A PASSO + CARD DE PARABÉNS
  // =========================================================
  function initOnboardingModule() {
    const steps = DATA.guidedOnboardingSteps || [];
    let reviewingSteps = false;
    let selectedCheckOpt = null;

    if (!Array.isArray(state.onboardingCompletedSteps)) state.onboardingCompletedSteps = [];

    const completeAllAndShowCard = () => {
      state.onboardingDone = true;
      state.onboardingCompletedSteps = steps.map((s) => s.step);
      if (!state.onboardingCompletedAt) {
        state.onboardingCompletedAt = new Date().toLocaleString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      }
      reviewingSteps = false;
      saveState();
      renderGuidedOnboarding();
      showToast(`🎉 Parabéns, ${state.sellerName || 'Vendedor(a)'}! Treinamento concluído (+250 XP)!`);
    };

    document.getElementById('finish-onboarding-btn')?.addEventListener('click', () => {
      switchView('scripts');
      showToast('Painel de Vendas aberto! Você pode continuar seu treinamento quando quiser.');
    });

    const renderGuidedOnboarding = () => {
      const root = document.getElementById('guided-onboarding-root');
      if (!root) return;

      const seller = state.sellerName || 'Vendedor(a)';
      const doneSet = new Set(state.onboardingCompletedSteps || []);
      const total = steps.length;
      const doneCount = doneSet.size;
      const pct = Math.round((doneCount / total) * 100);

      // CARD DE PARABÉNS AO FINAL DO TREINAMENTO
      if (state.onboardingDone && !reviewingSteps) {
        const finishedAt = state.onboardingCompletedAt || new Date().toLocaleDateString('pt-BR');
        root.innerHTML = `
          <div class="congrats-card" id="congrats-printable">
            <div class="congrats-trophy">🏆</div>
            <span class="badge badge-emerald" style="font-size:0.78rem;padding:5px 14px;">
              TREINAMENTO INICIAL CONCLUÍDO COM SUCESSO
            </span>
            <h2 style="font-size:1.7rem;margin-top:14px;">Parabéns por concluir o treinamento,</h2>
            <div class="congrats-name">${escapeHtml(seller)}! 🎉</div>
            <p style="max-width:580px;margin:0 auto;color:var(--text-secondary);font-size:0.95rem;">
              Você completou todos os <strong>${total} passos de estudo</strong> da <strong>Mundial Mobilidade Elétrica</strong> e dominou o fluxo de vendas, argumentos de ouro, regras de entrega (PA &amp; AM), simulações InfiniteTap, garantia de 90 dias e o uso dos scripts com Trava de Leitura!
            </p>

            <div class="congrats-badges">
              <span class="badge badge-emerald">✅ ${total}/${total} Passos Concluídos</span>
              <span class="badge badge-volt">⚡ +250 XP Desbloqueados</span>
              <span class="badge badge-sky">📅 Concluído em ${escapeHtml(finishedAt)}</span>
            </div>

            <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="congrats-go-panel">
                🚀 Ir para o Painel de Vendas
              </button>
              <button type="button" class="btn btn-emerald" id="congrats-copy-proof">
                📋 Copiar Comprovante p/ Grupo WhatsApp
              </button>
              <button type="button" class="btn btn-secondary" onclick="window.print()">
                🖨️ Salvar / Imprimir Card
              </button>
              <button type="button" class="btn btn-secondary" id="congrats-review-btn">
                📖 Revisar Passos
              </button>
            </div>
          </div>
        `;

        document.getElementById('congrats-go-panel')?.addEventListener('click', () => {
          state.triaged = 'experienced';
          saveState();
          switchView('scripts');
          showToast(`Boas vendas, ${seller}! ⚡`);
        });

        document.getElementById('congrats-copy-proof')?.addEventListener('click', () => {
          const proof =
            `✅ *Treinamento Inicial Concluído — Mundial Mobilidade* ⚡\n` +
            `• Vendedor(a): ${seller}\n` +
            `• Progresso: ${total}/${total} passos concluídos (100%)\n` +
            `• Data: ${finishedAt}\n` +
            `Pronto(a) para iniciar os atendimentos! 🚀`;
          copyText(proof, 'Comprovante copiado! Cole no grupo Comercial.');
        });

        document.getElementById('congrats-review-btn')?.addEventListener('click', () => {
          reviewingSteps = true;
          state.onboardingStep = 0;
          selectedCheckOpt = null;
          renderGuidedOnboarding();
        });
        return;
      }

      // STEPPER GUIADO PASSO A PASSO
      const idx = Math.max(0, Math.min(total - 1, state.onboardingStep || 0));
      const cur = steps[idx];
      const isStepDone = doneSet.has(cur.step);
      const maxUnlockedIdx = Math.min(total - 1, doneCount);

      root.innerHTML = `
        ${
          isTrainingLocked()
            ? `<div class="mandatory-lock-banner">
                 <span style="font-size:1.25rem;">🔒</span>
                 <div><strong>Jornada de Formação Obrigatória:</strong> Conclua os ${total} passos abaixo para liberar automaticamente o Painel de Vendas (Scripts, Simulação, Entrega e Tira-Dúvidas)!</div>
               </div>`
            : ''
        }
        <div class="stepper-header">
          <div class="stepper-top-row">
            <div>
              <div style="font-size:0.8rem;color:var(--volt);font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">
                Acompanhamento de Estudo · Olá, ${escapeHtml(seller)}!
              </div>
              <div style="font-size:0.86rem;color:var(--text-secondary);margin-top:2px;">
                Siga a ordem do Passo 1 ao Passo ${total}. Ao concluir todos, seu <strong>Card de Parabéns</strong> será liberado!
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="badge badge-volt">${doneCount}/${total} concluídos (${pct}%)</span>
              ${state.onboardingDone ? `<button type="button" class="btn btn-emerald btn-sm" id="back-to-congrats-btn">🏆 Ver meu Card</button>` : ''}
            </div>
          </div>

          <div class="xp-bar" style="margin-bottom:14px;height:8px;">
            <div class="xp-bar-fill" style="width:${pct}%;"></div>
          </div>

          <div class="stepper-dots">
            ${steps
              .map((s, i) => {
                const done = doneSet.has(s.step);
                const active = i === idx;
                const locked = i > maxUnlockedIdx && !done;
                return `
                  <button
                    type="button"
                    class="step-pill ${active ? 'active' : ''} ${done && !active ? 'done' : ''}"
                    data-step-idx="${i}"
                    ${locked ? 'disabled' : ''}
                  >
                    <span class="step-pill-num">${done ? '✓' : s.step}</span>
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Passo ${s.step}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
            <div>
              <span class="badge badge-volt">PASSO ${cur.step} DE ${total} · ⏱ ${escapeHtml(cur.duration)}</span>
              <h3 style="font-size:1.35rem;margin-top:8px;">${escapeHtml(cur.title)}</h3>
              <p style="font-size:0.9rem;color:var(--text-secondary);margin-top:3px;">${escapeHtml(cur.subtitle)}</p>
            </div>
            ${isStepDone ? '<span class="badge badge-emerald" style="padding:6px 12px;">✅ Passo Concluído</span>' : ''}
          </div>

          <div class="grid-2">
            ${cur.cards
              .map(
                (c) => `
                <div class="lesson-block" style="margin:0;">
                  <h4>${escapeHtml(c.heading)}</h4>
                  <p>${formatMarkdownLite(c.text)}</p>
                </div>
              `
              )
              .join('')}
          </div>

          <!-- CHECK DE APRENDIZADO DO PASSO -->
          <div class="step-check-box">
            <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;color:var(--volt);letter-spacing:0.05em;margin-bottom:6px;">
              🎯 Check de Aprendizado (para liberar o próximo passo)
            </div>
            <div style="font-weight:600;font-size:0.95rem;margin-bottom:12px;">${escapeHtml(cur.check.question)}</div>

            <div>
              ${cur.check.options
                .map((opt, optIdx) => {
                  const chosen = isStepDone ? cur.check.correct : selectedCheckOpt;
                  let cls = 'quiz-option';
                  if (chosen !== null) {
                    if (optIdx === cur.check.correct && (isStepDone || chosen === cur.check.correct)) cls += ' correct';
                    else if (optIdx === chosen && chosen !== cur.check.correct) cls += ' wrong';
                  }
                  return `
                    <button type="button" class="${cls}" data-step-opt="${optIdx}" ${isStepDone ? 'disabled' : ''}>
                      <strong style="color:var(--volt);">${String.fromCharCode(65 + optIdx)})</strong>
                      <span>${escapeHtml(opt)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            ${
              isStepDone
                ? `<div style="margin-top:10px;padding:11px 13px;border-radius:10px;background:var(--emerald-soft);color:#dcfce7;font-size:0.86rem;">
                     ✅ <strong>${escapeHtml(cur.check.successMsg)}</strong>
                   </div>`
                : selectedCheckOpt !== null && selectedCheckOpt !== cur.check.correct
                  ? `<div style="margin-top:10px;padding:11px 13px;border-radius:10px;background:var(--rose-soft);color:#fecdd3;font-size:0.86rem;">
                       ❌ ${escapeHtml(cur.check.errorMsg)} Tente selecionar a alternativa correta acima!
                     </div>`
                  : ''
            }
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:12px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary" id="step-prev-btn" ${idx === 0 ? 'disabled' : ''}>
              ← Passo Anterior
            </button>

            ${
              idx + 1 < total
                ? `<button type="button" class="btn ${isStepDone ? 'btn-primary' : 'btn-locked'}" id="step-next-btn" ${isStepDone ? '' : 'disabled'}>
                     ${isStepDone ? `Avançar para o Passo ${cur.step + 1} →` : '🔒 Responda o check acima para avançar'}
                   </button>`
                : `<button type="button" class="btn ${isStepDone ? 'btn-emerald' : 'btn-locked'}" id="step-finish-btn" ${isStepDone ? '' : 'disabled'}>
                     ${isStepDone ? '🏆 Finalizar Treinamento &amp; Ver Card de Parabéns!' : '🔒 Responda o check final para concluir'}
                   </button>`
            }
          </div>
        </div>
      `;

      // Wire step dot clicks
      root.querySelectorAll('.step-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.disabled) return;
          state.onboardingStep = parseInt(btn.dataset.stepIdx, 10);
          selectedCheckOpt = null;
          saveState();
          renderGuidedOnboarding();
        });
      });

      document.getElementById('back-to-congrats-btn')?.addEventListener('click', () => {
        reviewingSteps = false;
        renderGuidedOnboarding();
      });

      // Wire quick check options
      root.querySelectorAll('[data-step-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const optIdx = parseInt(btn.dataset.stepOpt, 10);
          selectedCheckOpt = optIdx;
          if (optIdx === cur.check.correct) {
            if (!state.onboardingCompletedSteps.includes(cur.step)) {
              state.onboardingCompletedSteps.push(cur.step);
              saveState();
            }
            showToast(`Passo ${cur.step} concluído! (+35 XP)`);
          }
          renderGuidedOnboarding();
        });
      });

      document.getElementById('step-prev-btn')?.addEventListener('click', () => {
        if (idx > 0) {
          state.onboardingStep = idx - 1;
          selectedCheckOpt = null;
          saveState();
          renderGuidedOnboarding();
        }
      });

      document.getElementById('step-next-btn')?.addEventListener('click', () => {
        if (!isStepDone) return;
        state.onboardingStep = idx + 1;
        selectedCheckOpt = null;
        saveState();
        renderGuidedOnboarding();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });

      document.getElementById('step-finish-btn')?.addEventListener('click', () => {
        if (!isStepDone) return;
        completeAllAndShowCard();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    };

    refreshGuidedUI = renderGuidedOnboarding;
    renderGuidedOnboarding();

    // Onboarding subtabs
    document.querySelectorAll('#onboarding-subtabs .subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.onbtab;
        document.querySelectorAll('#onboarding-subtabs .subtab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        ['quickstart', 'academy', 'practice'].forEach((id) => {
          const el = document.getElementById(`onbtab-${id}`);
          if (el) el.style.display = id === target ? 'block' : 'none';
        });
      });
    });

    // Academy 6 modules
    let activeModId = DATA.trainingModules[0].id;
    const renderModuleList = () => {
      const container = document.getElementById('module-list');
      container.innerHTML = DATA.trainingModules
        .map((m) => {
          const isDone = state.completedModules.includes(m.id);
          return `
            <button class="module-tab ${m.id === activeModId ? 'active' : ''} ${isDone ? 'completed' : ''}" data-mod-id="${m.id}">
              <div class="module-num">${isDone ? '✓' : m.number}</div>
              <div>
                <div style="font-weight:700;font-size:0.88rem;color:var(--text-primary);margin-bottom:3px;">${escapeHtml(m.title)}</div>
                <div style="font-size:0.74rem;color:var(--text-secondary);">⏱ ${m.duration} · +${m.xp} XP</div>
              </div>
            </button>
          `;
        })
        .join('');
      container.querySelectorAll('.module-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeModId = btn.dataset.modId;
          renderModuleList();
          renderModuleDetail();
        });
      });
    };

    const renderModuleDetail = () => {
      const mod = DATA.trainingModules.find((m) => m.id === activeModId);
      if (!mod) return;
      const isDone = state.completedModules.includes(mod.id);
      const idx = DATA.trainingModules.findIndex((m) => m.id === mod.id);
      const nextMod = DATA.trainingModules[idx + 1];

      const detail = document.getElementById('module-detail');
      detail.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
          <div>
            <span class="badge badge-volt">MÓDULO ${mod.number} · ${mod.duration} · +${mod.xp} XP</span>
            <h3 style="font-size:1.3rem;margin-top:8px;">${escapeHtml(mod.title)}</h3>
            <p style="font-size:0.88rem;color:var(--text-secondary);margin-top:4px;">${escapeHtml(mod.summary)}</p>
          </div>
          ${isDone ? '<span class="badge badge-emerald">✅ Concluído</span>' : ''}
        </div>
        ${mod.lessons.map((l) => `<div class="lesson-block"><h4>${escapeHtml(l.heading)}</h4><p>${formatMarkdownLite(l.body)}</p></div>`).join('')}
        <div style="margin-top:16px;">
          ${mod.checklist
            .map((item, i) => {
              const key = `${mod.id}_${i}`;
              return `<label class="checklist-item"><input type="checkbox" data-check-key="${key}" ${state.checkedItems[key] ? 'checked' : ''} /><span>${escapeHtml(item)}</span></label>`;
            })
            .join('')}
        </div>
        <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap;">
          <button class="btn ${isDone ? 'btn-secondary' : 'btn-primary'}" id="toggle-mod-done-btn">${isDone ? 'Desmarcar' : `✅ Concluir Módulo (+${mod.xp} XP)`}</button>
          ${nextMod ? `<button class="btn btn-secondary" id="next-mod-btn">Próximo (${nextMod.number}) →</button>` : ''}
        </div>
      `;

      detail.querySelectorAll('input[data-check-key]').forEach((cb) => {
        cb.addEventListener('change', () => {
          state.checkedItems[cb.dataset.checkKey] = cb.checked;
          saveState();
        });
      });
      document.getElementById('toggle-mod-done-btn')?.addEventListener('click', () => {
        if (state.completedModules.includes(mod.id)) {
          state.completedModules = state.completedModules.filter((x) => x !== mod.id);
        } else {
          state.completedModules.push(mod.id);
          mod.checklist.forEach((_, i) => (state.checkedItems[`${mod.id}_${i}`] = true));
          showToast(`Módulo ${mod.number} concluído! +${mod.xp} XP`);
        }
        saveState();
        renderModuleList();
        renderModuleDetail();
      });
      document.getElementById('next-mod-btn')?.addEventListener('click', () => {
        activeModId = nextMod.id;
        renderModuleList();
        renderModuleDetail();
      });
    };

    renderModuleList();
    renderModuleDetail();

    // Practice inner tabs
    document.querySelectorAll('#practice-inner-tabs .subtab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.subtab;
        document.querySelectorAll('#practice-inner-tabs .subtab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        ['roleplay', 'flashcards', 'exam'].forEach((id) => {
          const panel = document.getElementById(`subtab-${id}`);
          if (panel) panel.style.display = id === target ? 'block' : 'none';
        });
      });
    });

    initRoleplay();
    initFlashcards();
    initExam();
  }

  function initRoleplay() {
    let activeIdx = 0;
    let stepIdx = 0;
    let score = 0;
    let history = [];
    let lastFeedback = null;
    let answeredCurrent = false;
    const selector = document.getElementById('rp-scenario-selector');

    const loadScenario = (idx) => {
      activeIdx = idx;
      stepIdx = 0;
      score = 0;
      history = [];
      lastFeedback = null;
      answeredCurrent = false;
      renderSelector();
      renderRoleplay();
    };

    const renderSelector = () => {
      selector.innerHTML = DATA.roleplayScenarios
        .map((sc, i) => `<button class="chip ${i === activeIdx ? 'active' : ''}" data-rp-idx="${i}">${escapeHtml(sc.title.split(':')[0])} ${state.roleplayBest[sc.id] ? `(${state.roleplayBest[sc.id]} pts)` : ''}</button>`)
        .join('');
      selector.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => loadScenario(parseInt(c.dataset.rpIdx, 10))));
    };

    const renderRoleplay = () => {
      const sc = DATA.roleplayScenarios[activeIdx];
      const step = sc.steps[stepIdx];
      const finished = stepIdx >= sc.steps.length;
      const phone = document.getElementById('rp-phone');
      const coach = document.getElementById('rp-coach-panel');

      let bubbles = history.map((h) => `<div class="wa-bubble-in">${escapeHtml(h.customer)}</div><div class="wa-bubble-out">${escapeHtml(h.choice)}</div>`).join('');
      if (!finished) bubbles += `<div class="wa-bubble-in">${escapeHtml(step.customer)}</div>`;

      phone.innerHTML = `
        <div class="rp-header">
          <div style="display:flex;align-items:center;gap:10px;">
            <div style="width:36px;height:36px;border-radius:50%;background:var(--volt);color:#090d14;font-weight:800;display:grid;place-items:center;">${sc.leadAvatar}</div>
            <div><div style="font-weight:700;font-size:0.9rem;">${escapeHtml(sc.leadName)}</div><div style="font-size:0.72rem;color:var(--emerald);">● online · ${escapeHtml(sc.leadTag)}</div></div>
          </div>
          <span class="badge badge-volt">Score: ${score}/100</span>
        </div>
        <div class="rp-body">${bubbles}</div>
        <div style="padding:16px 18px;border-top:1px solid rgba(255,255,255,0.08);background:rgba(13,19,29,0.9);">
          ${
            finished
              ? `<div style="text-align:center;"><h3 style="color:var(--volt);margin-bottom:8px;">Concluído! Score: ${score}/100</h3><button class="btn btn-primary" id="rp-restart-btn">🔄 Refazer</button></div>`
              : answeredCurrent
                ? `<button class="btn btn-primary" id="rp-next-btn" style="width:100%;">Continuar →</button>`
                : step.options.map((opt, idx) => `<button class="rp-option-btn" data-opt-idx="${idx}">${escapeHtml(opt.text)}</button>`).join('')
          }
        </div>
      `;

      coach.innerHTML = `
        <div class="card-title">🎯 Mentor Comercial</div>
        <h4 style="font-size:0.96rem;margin-bottom:4px;">${escapeHtml(sc.title)}</h4>
        <p style="font-size:0.82rem;color:var(--text-secondary);margin-bottom:12px;">${escapeHtml(sc.subtitle)}</p>
        ${!finished ? `<div style="padding:10px 12px;border-radius:10px;background:var(--volt-soft);font-size:0.82rem;margin-bottom:12px;"><strong style="color:var(--volt);">Contexto:</strong> ${escapeHtml(step.context)}</div>` : ''}
        ${lastFeedback ? `<div style="padding:12px;border-radius:10px;background:${lastFeedback.correct ? 'var(--emerald-soft)' : 'var(--rose-soft)'};"><strong style="color:${lastFeedback.correct ? 'var(--emerald)' : 'var(--rose)'};">${lastFeedback.correct ? `✅ Acertou (+${lastFeedback.points} pts)` : `❌ Atenção (+${lastFeedback.points} pts)`}</strong><p style="font-size:0.84rem;margin-top:4px;">${escapeHtml(lastFeedback.feedback)}</p></div>` : ''}
      `;

      phone.querySelectorAll('.rp-option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const opt = step.options[parseInt(btn.dataset.optIdx, 10)];
          score += opt.points;
          lastFeedback = opt;
          history.push({ customer: step.customer, choice: opt.text });
          answeredCurrent = true;
          renderRoleplay();
        });
      });
      document.getElementById('rp-next-btn')?.addEventListener('click', () => {
        stepIdx++;
        answeredCurrent = false;
        if (stepIdx >= sc.steps.length && score > (state.roleplayBest[sc.id] || 0)) {
          state.roleplayBest[sc.id] = score;
          saveState();
          renderSelector();
        }
        renderRoleplay();
      });
      document.getElementById('rp-restart-btn')?.addEventListener('click', () => loadScenario(activeIdx));
    };

    loadScenario(0);
  }

  function initFlashcards() {
    let idx = 0;
    let flipped = false;
    const renderCard = () => {
      const card = DATA.flashcards[idx];
      document.getElementById('flashcard-stage').innerHTML = `
        <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
          <span class="badge badge-volt">Card ${idx + 1}/${DATA.flashcards.length}</span>
          <span style="font-size:0.8rem;color:var(--text-secondary);">Clique para virar</span>
        </div>
        <div class="flashcard-card ${flipped ? 'flipped' : ''}" id="fc-card">
          <span class="badge ${flipped ? 'badge-emerald' : 'badge-sky'}">${flipped ? '✅ RESPOSTA OFICIAL' : '❓ PERGUNTA'}</span>
          <div style="font-family:'Space Grotesk',sans-serif;font-size:1.18rem;font-weight:700;">${escapeHtml(flipped ? card.a : card.q)}</div>
        </div>
        <div style="display:flex;justify-content:center;gap:10px;margin-top:16px;flex-wrap:wrap;">
          <button class="btn btn-secondary" id="fc-prev">← Anterior</button>
          <button class="btn btn-primary" id="fc-flip">🔄 Virar</button>
          <button class="btn btn-secondary" id="fc-next">Próximo →</button>
        </div>
      `;
      const flip = () => { flipped = !flipped; renderCard(); };
      document.getElementById('fc-card')?.addEventListener('click', flip);
      document.getElementById('fc-flip')?.addEventListener('click', flip);
      document.getElementById('fc-prev')?.addEventListener('click', () => { idx = (idx - 1 + DATA.flashcards.length) % DATA.flashcards.length; flipped = false; renderCard(); });
      document.getElementById('fc-next')?.addEventListener('click', () => { idx = (idx + 1) % DATA.flashcards.length; flipped = false; renderCard(); });
    };
    renderCard();
  }

  function initExam() {
    let started = false;
    let qIdx = 0;
    let answers = [];
    let finished = false;
    const container = document.getElementById('exam-container');

    const renderCert = (pct) => `
      <div class="certificate-box" id="certificate-printable">
        <div style="font-size:2rem;margin-bottom:6px;">⚡🏆⚡</div>
        <div style="font-size:0.78rem;letter-spacing:0.16em;text-transform:uppercase;color:var(--volt);font-weight:700;">Certificado Oficial Mundial Mobilidade</div>
        <h2 style="font-size:1.65rem;margin:10px 0;">${escapeHtml(state.sellerName || 'Vendedor(a) Mundial')}</h2>
        <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:16px;">Aprovado(a) com <strong>${pct}%</strong> em Operação CRM, Scripts, Simulações InfiniteTap e Logística PA/AM (${state.examDate || new Date().toLocaleDateString('pt-BR')}).</p>
        <button class="btn btn-primary" onclick="window.print()">🖨️ Imprimir / Salvar PDF</button>
      </div>
    `;

    const renderExam = () => {
      const total = DATA.quizQuestions.length;
      if (!started && !finished) {
        container.innerHTML = `
          <div style="text-align:center;padding:18px;">
            <span class="badge badge-volt">PROVA DE CERTIFICAÇÃO</span>
            <h3 style="font-size:1.4rem;margin:10px 0 8px;">Avaliação Oficial do Vendedor (${total} questões)</h3>
            <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:16px;">Acerte 80% ou mais (${Math.ceil(total * 0.8)}/${total}) para gerar seu Certificado Digital.</p>
            <button class="btn btn-primary" id="start-exam-btn">🚀 Iniciar Prova</button>
          </div>
        `;
        document.getElementById('start-exam-btn')?.addEventListener('click', () => { started = true; qIdx = 0; answers = []; renderExam(); });
        return;
      }

      if (started && !finished) {
        const cur = DATA.quizQuestions[qIdx];
        const chosen = answers[qIdx];
        const done = chosen !== undefined;
        container.innerHTML = `
          <div style="margin-bottom:12px;"><span class="badge badge-volt">Questão ${qIdx + 1}/${total}</span></div>
          <h3 style="font-size:1.1rem;margin-bottom:14px;">${escapeHtml(cur.q)}</h3>
          ${cur.options
            .map((opt, idx) => {
              let cls = 'quiz-option';
              if (done) {
                if (idx === cur.correct) cls += ' correct';
                else if (idx === chosen) cls += ' wrong';
              }
              return `<button class="${cls}" data-qopt="${idx}" ${done ? 'disabled' : ''}><strong style="color:var(--volt);">${String.fromCharCode(65 + idx)})</strong><span>${escapeHtml(opt)}</span></button>`;
            })
            .join('')}
          ${done ? `<div style="margin-top:12px;padding:12px;border-radius:10px;background:rgba(255,255,255,0.04);font-size:0.86rem;"><strong>${chosen === cur.correct ? '✅ Correta!' : '❌ Incorreta!'}</strong> ${escapeHtml(cur.explain)}</div><button class="btn btn-primary" id="exam-next-btn" style="margin-top:14px;">${qIdx + 1 < total ? 'Próxima →' : 'Finalizar →'}</button>` : ''}
        `;
        container.querySelectorAll('.quiz-option').forEach((b) => b.addEventListener('click', () => { answers[qIdx] = parseInt(b.dataset.qopt, 10); renderExam(); }));
        document.getElementById('exam-next-btn')?.addEventListener('click', () => {
          if (qIdx + 1 < total) { qIdx++; renderExam(); }
          else {
            const score = answers.filter((a, i) => a === DATA.quizQuestions[i].correct).length;
            const pct = Math.round((score / total) * 100);
            state.examBestScore = Math.max(state.examBestScore || 0, score);
            if (pct >= 80) { state.examCertified = true; state.examDate = new Date().toLocaleDateString('pt-BR'); }
            saveState();
            finished = true;
            started = false;
            container.innerHTML = `
              <div style="text-align:center;">
                <h3>Resultado: ${score}/${total} (${pct}%)</h3>
                ${pct >= 80 ? renderCert(pct) : '<p style="color:var(--text-secondary);margin:10px 0;">Mínimo de 80% para certificação. Revise e tente novamente!</p>'}
                <button class="btn btn-secondary" id="retry-exam-btn" style="margin-top:16px;">🔄 Refazer Prova</button>
              </div>
            `;
            document.getElementById('retry-exam-btn')?.addEventListener('click', () => { started = true; finished = false; qIdx = 0; answers = []; renderExam(); });
          }
        });
      }
    };

    renderExam();
  }

  // =========================================================
  // BOOTSTRAP
  // =========================================================
  document.addEventListener('DOMContentLoaded', () => {
    initTriageAndNav();
    initScriptsModule();
    initSimModule();
    initDeliveryModule();
    initQAModule();
    initOnboardingModule();
    updateProgressUI();
  });
})();
