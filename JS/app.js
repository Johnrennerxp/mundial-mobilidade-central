/**
 * Mundial Mobilidade — Central Comercial Corporativa
 * Scripts · Quebra de Objeções · Processo Comercial · Simulador & Entrega · Consulta Rápida
 */

(function () {
  'use strict';

  const DATA = window.MUNDIAL_DATA;

  // =========================================================
  // HELPERS
  // =========================================================
  function norm(str) {
    return (str || '')
      .toString()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\w\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function esc(str) {
    return (str || '')
      .toString()
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function mdLite(str) {
    return esc(str)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.08);padding:1px 5px;border-radius:4px;color:var(--accent-hover);">$1</code>')
      .replace(/\n/g, '<br>');
  }

  function formatBRL(v) {
    return Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  function computeInstallment(price, entry, inst) {
    const remaining = Math.max(0, (Number(price) || 0) - (Number(entry) || 0));
    const ratePct = DATA.infiniteTapRates[inst] || 12.40;
    const grossTotal = remaining / (1 - ratePct / 100);
    return {
      remaining,
      ratePct,
      grossTotal,
      perInstallment: grossTotal / inst
    };
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function copyText(text, msg = 'Mensagem copiada para a área de transferência.') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(msg);
  }

  // =========================================================
  // LIVE VARIABLES FOR SCRIPTS & OBJECTIONS
  // =========================================================
  function getVars() {
    return {
      nome: document.getElementById('var-nome')?.value.trim() || '[Nome]',
      cidade: document.getElementById('var-cidade')?.value || 'Belém',
      modelo: document.getElementById('var-modelo')?.value.trim() || 'Scooter ZY Aro 14',
      valor: document.getElementById('var-valor')?.value.trim() || 'R$ 3.890'
    };
  }

  function getCityAddress(cityName) {
    const store = DATA.stores.find((s) => norm(s.city).includes(norm(cityName)));
    return store ? store.address : `loja parceira em ${cityName}`;
  }

  function fillVars(text) {
    const v = getVars();
    return (text || '')
      .replace(/\[Nome\]/g, v.nome)
      .replace(/\[Cidade\]/g, v.cidade)
      .replace(/\[Modelo\]/g, v.modelo)
      .replace(/\[Valor\]/g, v.valor)
      .replace(/\[Endereço\]/g, getCityAddress(v.cidade));
  }

  // =========================================================
  // NAVIGATION
  // =========================================================
  const VIEW_TITLES = {
    scripts: 'Scripts de Vendas',
    objections: 'Quebra de Objeções',
    process: 'Processo Comercial',
    tools: 'Simulador & Consulta de Entrega',
    qa: 'Consulta Rápida'
  };

  function switchView(viewId) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.view === viewId);
    });
    document.getElementById(`view-${viewId}`)?.classList.add('active');
    const t = document.getElementById('topbar-title');
    if (t) t.textContent = VIEW_TITLES[viewId] || 'Mundial Mobilidade';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function initNav() {
    document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    const openQA = () => {
      switchView('qa');
      setTimeout(() => document.getElementById('qa-input')?.focus(), 80);
    };
    document.getElementById('quick-search-btn')?.addEventListener('click', openQA);
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openQA();
      }
    });
  }

  // =========================================================
  // 1. SCRIPTS DE VENDAS
  // =========================================================
  let rerenderObjections = null;

  function renderScriptCard({ id, leftTag, rightTag, title, guidance, rawText }) {
    const filled = fillVars(rawText);
    const lines = filled.split('\n').filter((l) => l.trim()).length;
    return `
      <div class="script-card">
        <div class="script-card-head">
          <span class="tag tag-gold">${esc(leftTag)}</span>
          ${rightTag ? `<span class="tag tag-slate">${esc(rightTag)}</span>` : ''}
        </div>
        <div class="script-title">${esc(title)}</div>
        <div class="guidance-note"><strong>Orientação:</strong> ${esc(guidance)}</div>
        <div class="message-box">${esc(filled)}</div>
        <div class="script-actions">
          <span class="line-info">${lines} linha${lines > 1 ? 's' : ''}</span>
          <button type="button" class="btn btn-primary btn-sm copy-btn" data-copy-key="${esc(id)}">Copiar Mensagem</button>
        </div>
      </div>
    `;
  }

  function initScripts() {
    document.querySelectorAll('#script-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.stab;
        document.querySelectorAll('#script-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        ['abertura', 'fechamento', 'followup'].forEach((id) => {
          const el = document.getElementById(`stab-${id}`);
          if (el) el.style.display = id === target ? 'block' : 'none';
        });
      });
    });

    const renderAll = () => {
      const aberturaList = DATA.scriptLibrary.filter((s) => s.group === 'Primeira Mensagem' || s.group === 'Qualificação por Uso');
      const fechamentoList = DATA.scriptLibrary.filter((s) => s.group === 'Condução & Fechamento');

      const abGrid = document.getElementById('scripts-abertura-grid');
      abGrid.innerHTML = aberturaList
        .map((s) => renderScriptCard({ id: s.id, leftTag: s.group, rightTag: s.tag, title: s.title, guidance: s.guidance, rawText: s.text }))
        .join('');

      const feGrid = document.getElementById('scripts-fechamento-grid');
      feGrid.innerHTML = fechamentoList
        .map((s) => renderScriptCard({ id: s.id, leftTag: s.tag, rightTag: 'Fechamento', title: s.title, guidance: s.guidance, rawText: s.text }))
        .join('');

      const fuGrid = document.getElementById('scripts-followup-grid');
      fuGrid.innerHTML = DATA.followUp7Days
        .map((f, i) =>
          renderScriptCard({
            id: `fu_${i}`,
            leftTag: `${f.day} · ${f.timing}`,
            rightTag: f.scenario,
            title: `${f.day} — ${f.scenario}`,
            guidance: f.guidance,
            rawText: f.message
          })
        )
        .join('');

      document.querySelectorAll('#view-scripts .copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.dataset.copyKey;
          let raw = null;
          if (key.startsWith('fu_')) {
            raw = DATA.followUp7Days[parseInt(key.slice(3), 10)]?.message;
          } else {
            raw = DATA.scriptLibrary.find((s) => s.id === key)?.text;
          }
          if (raw) copyText(fillVars(raw), 'Script copiado.');
        });
      });

      if (typeof rerenderObjections === 'function') rerenderObjections();
    };

    ['var-nome', 'var-cidade', 'var-modelo', 'var-valor'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', renderAll);
    });

    renderAll();
  }

  // =========================================================
  // 2. QUEBRA DE OBJEÇÕES
  // =========================================================
  function initObjections() {
    const cats = ['Todas', ...new Set(DATA.objections.map((o) => o.category))];
    let activeCat = 'Todas';
    const filtersEl = document.getElementById('obj-filters');
    const searchEl = document.getElementById('obj-search');
    const gridEl = document.getElementById('obj-grid');

    filtersEl.innerHTML = cats
      .map((c) => `<button type="button" class="chip ${c === 'Todas' ? 'active' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`)
      .join('');

    const render = () => {
      const q = norm(searchEl.value);
      const list = DATA.objections.filter((o) => {
        if (activeCat !== 'Todas' && o.category !== activeCat) return false;
        if (!q) return true;
        return norm(`${o.symptom} ${o.guidance} ${o.response} ${o.category}`).includes(q);
      });

      if (!list.length) {
        gridEl.innerHTML = `<div class="card" style="grid-column:1/-1;color:var(--text-2);text-align:center;">Nenhuma objeção encontrada para "${esc(searchEl.value)}".</div>`;
        return;
      }

      gridEl.innerHTML = list
        .map((o) =>
          renderScriptCard({
            id: o.id,
            leftTag: o.category,
            rightTag: 'Quebra de Objeção',
            title: o.symptom,
            guidance: o.guidance,
            rawText: o.response
          })
        )
        .join('');

      gridEl.querySelectorAll('.copy-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const obj = DATA.objections.find((o) => o.id === btn.dataset.copyKey);
          if (obj) copyText(fillVars(obj.response), 'Resposta de objeção copiada.');
        });
      });
    };

    filtersEl.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCat = chip.dataset.cat;
        filtersEl.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        render();
      });
    });

    searchEl.addEventListener('input', render);
    rerenderObjections = render;
    render();
  }

  // =========================================================
  // 3. PROCESSO COMERCIAL
  // =========================================================
  function initProcess() {
    const container = document.getElementById('process-list');
    container.innerHTML = DATA.commercialProcess
      .map(
        (p) => `
        <div class="process-card">
          <div class="process-num">${esc(p.step)}</div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;">
              <h3 style="font-size:1rem;">${esc(p.title)}</h3>
              <span style="font-size:0.78rem;color:var(--text-3);">${esc(p.goal)}</span>
            </div>
            <ul class="process-ul">
              ${p.actions.map((a) => `<li>${esc(a)}</li>`).join('')}
            </ul>
            <div class="process-rule"><strong>Diretriz:</strong> ${esc(p.rule)}</div>
          </div>
        </div>
      `
      )
      .join('');
  }

  // =========================================================
  // 4. SIMULADOR & CONSULTA DE ENTREGA
  // =========================================================
  function initTools() {
    const modelSel = document.getElementById('calc-model');
    const priceIn = document.getElementById('calc-price');
    const entryIn = document.getElementById('calc-entry');
    const instSel = document.getElementById('calc-inst');
    const discChk = document.getElementById('calc-discount');

    modelSel.innerHTML =
      `<option value="custom">Valor personalizado</option>` +
      DATA.models
        .map((m) => {
          const base = m.promoPrice || m.priceCash;
          return `<option value="${base}">${esc(m.name)} — ${formatBRL(base)}</option>`;
        })
        .join('');
    modelSel.value = '3890';

    let calcMsg = '';

    const updateCalc = () => {
      const price = Math.max(0, parseFloat(priceIn.value) || 0);
      const cash = discChk.checked ? Math.max(0, price - 100) : price;
      const entry = Math.min(price, Math.max(0, parseFloat(entryIn.value) || 0));
      const inst = parseInt(instSel.value, 10) || 12;
      const r = computeInstallment(price, entry, inst);

      document.getElementById('calc-summary').innerHTML = `
        <div>
          <div style="font-size:0.74rem;color:var(--text-3);text-transform:uppercase;font-weight:600;">
            ${entry > 0 ? `Entrada ${formatBRL(entry)} + Cartão de Crédito` : 'Cartão de Crédito'}
          </div>
          <div class="calc-price">${inst}x de ${formatBRL(r.perInstallment)}</div>
          <div style="font-size:0.78rem;color:var(--text-2);margin-top:2px;">
            Total cartão: ${formatBRL(r.grossTotal)} (taxa ${r.ratePct.toFixed(2)}%)
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:0.74rem;color:var(--green);text-transform:uppercase;font-weight:600;">À Vista (PIX)</div>
          <div style="font-size:1.2rem;font-weight:700;color:var(--green);">${formatBRL(cash)}</div>
          <div style="font-size:0.72rem;color:var(--text-3);">${discChk.checked ? 'Com desc. de R$ 100' : 'Tabela padrão'}</div>
        </div>
      `;

      // Strictly 2 lines for WhatsApp!
      calcMsg =
        entry > 0
          ? `Simulação: ${formatBRL(cash)} à vista no PIX, ou ${formatBRL(entry)} de entrada + ${inst}x de ${formatBRL(r.perInstallment)} no cartão de crédito.\nVocê prefere fechar à vista ou parcelado no cartão?`
          : `Simulação: ${formatBRL(cash)} à vista no PIX, ou ${inst}x de ${formatBRL(r.perInstallment)} no cartão de crédito (sem precisar de entrada).\nVocê prefere fechar à vista ou parcelado no cartão?`;

      const rows = [...new Set([1, 3, 6, 10, 12, inst])].sort((a, b) => a - b);
      document.getElementById('calc-table').innerHTML = rows
        .map((n) => {
          const x = computeInstallment(price, entry, n);
          return `<tr class="${n === inst ? 'active-row' : ''}"><td>${n}x</td><td>${formatBRL(x.perInstallment)}</td><td>${formatBRL(x.grossTotal)}</td><td>${x.ratePct.toFixed(2)}%</td></tr>`;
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
    document.getElementById('copy-calc-btn')?.addEventListener('click', () => copyText(calcMsg, 'Simulação copiada.'));
    updateCalc();

    // Cidades
    const citySearch = document.getElementById('city-search');
    const cityFilters = document.getElementById('city-filters');
    let activeStatus = 'all';

    const renderCities = () => {
      const q = norm(citySearch.value);
      const list = DATA.cities.filter((c) => {
        if (activeStatus !== 'all' && c.status !== activeStatus) return false;
        if (!q) return true;
        return norm(`${c.name} ${c.state} ${c.store} ${c.note}`).includes(q);
      });

      const box = document.getElementById('city-list');
      if (!list.length) {
        box.innerHTML = `<div class="city-item"><div class="city-item-head"><strong>"${esc(citySearch.value)}" não encontrada</strong><span class="tag tag-red">Fora da lista</span></div><div class="city-item-meta">Atuação exclusiva no Pará (PA) e Amazonas (AM). Para interior não listado, validar com a operação.</div></div>`;
        return;
      }

      const tagMap = {
        free: '<span class="tag tag-green">Entrega Direta (COD)</span>',
        dispatch: '<span class="tag tag-amber">Barco / Antecipado</span>',
        restricted: '<span class="tag tag-amber">Somente Desmontada</span>',
        none: '<span class="tag tag-red">Fora da Área</span>'
      };

      box.innerHTML = list
        .map(
          (c) => `
          <div class="city-item">
            <div class="city-item-head">
              <strong style="font-size:0.88rem;">${esc(c.name)} — ${esc(c.state)}</strong>
              ${tagMap[c.status] || ''}
            </div>
            <div class="city-item-meta">
              CRM: <strong>${esc(c.store)}</strong> · Frete: ${esc(c.shipping)} · Pagamento: ${esc(c.payment)}
            </div>
          </div>
        `
        )
        .join('');
    };

    cityFilters.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeStatus = chip.dataset.status;
        cityFilters.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderCities();
      });
    });
    citySearch.addEventListener('input', renderCities);
    renderCities();

    // Lojas
    const storesGrid = document.getElementById('stores-grid');
    storesGrid.innerHTML = DATA.stores
      .map(
        (s) => `
        <div class="card" style="background:var(--input);display:flex;flex-direction:column;gap:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <strong style="font-size:0.92rem;">${esc(s.city)}</strong>
            <span class="tag tag-gold">${esc(s.crmTag)}</span>
          </div>
          <div style="font-size:0.82rem;color:var(--text);">${esc(s.address)}</div>
          <div style="font-size:0.77rem;color:var(--text-2);">${esc(s.hoursWeek)} · ${esc(s.hoursSat)}</div>
          <div style="font-size:0.76rem;color:var(--text-3);">${esc(s.deliveryRule)}</div>
          <button type="button" class="btn btn-secondary btn-sm store-copy-btn" data-id="${s.id}" style="margin-top:auto;align-self:flex-start;">Copiar Endereço</button>
        </div>
      `
      )
      .join('');

    storesGrid.querySelectorAll('.store-copy-btn').forEach((b) => {
      b.addEventListener('click', () => {
        const s = DATA.stores.find((st) => st.id === b.dataset.id);
        if (s) copyText(`Loja parceira em ${s.city}: ${s.address} (${s.hoursWeek} | ${s.hoursSat}).\nPrefere agendar uma visita ou receber montada em casa?`, `Endereço de ${s.city} copiado.`);
      });
    });

    // Modelos
    document.getElementById('models-grid').innerHTML = DATA.models
      .map((m) => {
        const p = m.promoPrice || m.priceCash;
        const r12 = computeInstallment(p, 0, 12);
        return `
          <div class="model-card">
            <img src="${m.image}" alt="${esc(m.name)}" class="model-img" loading="lazy" />
            <div class="model-body">
              <span class="tag tag-slate" style="align-self:flex-start;">${esc(m.cityRef)}</span>
              <h4 style="font-size:0.92rem;">${esc(m.name)}</h4>
              <div style="font-size:1.15rem;font-weight:700;color:var(--accent-hover);">${formatBRL(p)}</div>
              <div style="font-size:0.78rem;color:var(--green);">ou 12x de ${formatBRL(r12.perInstallment)} no cartão</div>
              <div style="font-size:0.77rem;color:var(--text-2);">${esc(m.power)} · ${esc(m.autonomy)} · Suporta ${esc(m.maxLoad)} · Máx. ${esc(m.maxSpeed)}</div>
              <div style="font-size:0.76rem;color:var(--text-3);margin-top:2px;">${esc(m.features)}</div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // =========================================================
  // 5. CONSULTA RÁPIDA (BASE OFICIAL)
  // =========================================================
  function initQA() {
    const form = document.getElementById('qa-form');
    const input = document.getElementById('qa-input');
    const resultBox = document.getElementById('qa-result');
    const faqList = document.getElementById('faq-list');

    const renderAnswer = (title, body, tag) => {
      resultBox.innerHTML = `
        <div class="qa-answer-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <h3 style="font-size:1rem;">${esc(title)}</h3>
            <span class="tag tag-gold">${esc(tag || 'Base Oficial')}</span>
          </div>
          <div style="font-size:0.89rem;color:#cbd5e1;line-height:1.6;">${mdLite(body)}</div>
        </div>
      `;
    };

    const runQuery = (raw) => {
      const q = (raw || '').trim();
      const qNorm = norm(q);
      if (!qNorm) return;

      // 1. Installment math
      if (/(parcel|simul|entrada|12x|10x|cartao)/.test(qNorm)) {
        const instM = qNorm.match(/(\d{1,2})\s*x/);
        const inst = instM ? Math.min(12, Math.max(1, parseInt(instM[1], 10))) : 12;
        const nums = q.replace(/\d{1,2}\s*x/gi, '').match(/\d+(?:[.,]\d{3})*(?:[.,]\d{1,2})?/g);
        if (nums && nums.length) {
          const parsed = nums.map((n) => parseFloat(n.replace(/\./g, '').replace(',', '.'))).filter((n) => !isNaN(n) && n >= 100);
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
            renderAnswer(
              `Simulação InfiniteTap (${inst}x no Cartão)`,
              `• **Valor:** ${formatBRL(price)} | **Entrada:** ${formatBRL(entry)} | **Saldo:** ${formatBRL(r.remaining)}\n• **Parcelas (${inst}x · taxa ${r.ratePct.toFixed(2)}%):** **${inst}x de ${formatBRL(r.perInstallment)}** (total cartão: ${formatBRL(r.grossTotal)})`,
              'Simulação'
            );
            return;
          }
        }
      }

      // 2. City check
      const city = DATA.cities.find((c) => {
        const cn = norm(c.name);
        const first = cn.split(' ')[0];
        return qNorm.includes(cn) || (first.length >= 5 && qNorm.includes(first));
      });

      // 3. KB scoring
      const tokens = qNorm.split(' ').filter((t) => t.length >= 2);
      const scored = DATA.kbItems
        .map((item) => {
          let score = 0;
          const tN = norm(item.title);
          const tags = item.tags.map(norm);
          const bN = norm(item.answer);
          if (tN.includes(qNorm)) score += 40;
          tokens.forEach((tok) => {
            if (tags.includes(tok)) score += 20;
            else if (tags.some((tg) => tg.includes(tok))) score += 12;
            if (tN.includes(tok)) score += 12;
            if (bN.includes(tok)) score += 4;
          });
          return { item, score };
        })
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score);

      if (city && (!scored[0] || scored[0].score < 24 || /(entreg|frete|enderec|horario|loja|barco|cidade)/.test(qNorm))) {
        const store = DATA.stores.find((s) => norm(s.city).includes(norm(city.name).split(' ')[0]) || norm(s.crmTag) === norm(city.store));
        let ans = `• **Loja / Tag CRM:** ${city.store}\n• **Frete:** ${city.shipping}\n• **Pagamento:** ${city.payment}\n• **Observação:** ${city.note}`;
        if (store) ans += `\n• **Endereço:** ${store.address}\n• **Horários:** ${store.hoursWeek} | ${store.hoursSat}`;
        renderAnswer(`Logística: ${city.name} (${city.state})`, ans, 'Entrega');
        return;
      }

      if (scored.length) {
        renderAnswer(scored[0].item.title, scored[0].item.answer, scored[0].item.category);
        return;
      }

      renderAnswer(
        'Sem correspondência direta',
        'Tente buscar termos como **CNH**, **farol de LED**, **peso**, **ladeira**, **chuva**, **garantia**, **boleto**, **desconto**, **CRM**, o nome de uma **cidade (PA/AM)** ou uma simulação de parcela.',
        'Consulta'
      );
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runQuery(input.value);
    });

    document.querySelectorAll('#qa-quick-chips .chip').forEach((c) => {
      c.addEventListener('click', () => {
        input.value = c.dataset.q;
        runQuery(c.dataset.q);
      });
    });

    faqList.innerHTML = DATA.kbItems
      .map(
        (item) => `
        <div class="faq-item" data-id="${item.id}">
          <h4>${esc(item.title)}</h4>
          <p>${esc(item.summary)}</p>
        </div>
      `
      )
      .join('');

    faqList.querySelectorAll('.faq-item').forEach((el) => {
      el.addEventListener('click', () => {
        const item = DATA.kbItems.find((i) => i.id === el.dataset.id);
        if (item) renderAnswer(item.title, item.answer, item.category);
      });
    });

    renderAnswer(DATA.kbItems[0].title, DATA.kbItems[0].answer, DATA.kbItems[0].category);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initScripts();
    initObjections();
    initProcess();
    initTools();
    initQA();
  });
})();
