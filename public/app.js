(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cfg = window.LP_CONFIG || {};
  window.dataLayer = window.dataLayer || [];
  if (cfg.gtmId) {
    dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(cfg.gtmId);
    document.head.append(s);
  }
  // createContextualFragment executa os <script> do embed; innerHTML não executaria.
  const embed = (sel, html) => $(sel).replaceChildren(document.createRange().createContextualFragment(html));
  if (cfg.chatHtml) embed('#chat', cfg.chatHtml);
  if (cfg.formHtml) embed('#form-slot', cfg.formHtml);

  // Tabela OIL-X
  const rows = [['PX010', '1/4" a 1/2"', '36'], ['PX015', '3/8" a 1/2"', '72'], ['PX020', '1/2" a 3/4"', '108'], ['PX025', '3/4" a 1"', '216'], ['PX030', '1" a 1 1/2"', '396'],
    ['PX035', '1 1/2"', '576'], ['PX040', '2"', '792'], ['PX045', '2" a 2 1/2"', '1.188'], ['PX050', '2 1/2"', '1.548'], ['PX055', '2 1/2" a 3"', '2.232']];
  const REPO = 'Reposição de elemento filtrante';
  $('tbody').innerHTML = rows.map(([m, c, v]) => { const e = m.replace('PX', 'P') + 'AA';
    return `<tr><td>${m}</td><td>${c}</td><td>${v}</td><td><a href="#cotacao" data-pick="${REPO}" data-code="${e}" aria-label="Cotar elemento ${e}">${e}</a></td></tr>`; }).join('');

  // Seletor do hero (ocupa o espaço do chat até o embed ser configurado)
  const needs = [
    ['Água condensada na linha', 'ws', 'Separador de condensado WS', 'Separa líquidos a granel antes de secadores e filtros.'],
    ['Óleo, água e partículas no ar', 'oilx-pre', 'Filtros OIL-X', 'Graus AO e AA, conforme a aplicação.', 'Filtro OIL-X pré-filtro'],
    ['Vapor de óleo', 'acs', 'Carvão ativado OVR ou ACS', 'Tratamento complementar, após a pré-filtração.', 'Filtro de carvão ativado OVR ou ACS'],
    ['Drenar o condensado', 'hyperdrain', 'Drenos Hyperdrain', 'Temporizado, eletrônico ou mecânico.'],
    ['Repor um elemento filtrante', 'oilx-pos', 'Elemento filtrante Parker', 'Tenha em mãos o código do elemento atual.', REPO]];
  const opts = $('.opts');
  if (opts) {
    const show = (i) => {
      const [, img, name, txt, pick] = needs[i];
      $$('button', opts).forEach((b, j) => b.setAttribute('aria-pressed', i === j));
      $('.answer').innerHTML = `<img src="/img/${img}.webp" alt=""><div><b>${name}</b>${txt}</div><a class="btn" href="#cotacao" data-pick="${pick || name}">Solicitar cotação</a>`;
    };
    opts.innerHTML = needs.map((n) => `<button type="button">${n[0]}</button>`).join('');
    $$('button', opts).forEach((b, i) => b.addEventListener('click', () => show(i)));
    show(1);
  }

  const form = $('#lead');
  if (!form) return;
  const sel = form.elements.interesse;
  new Set([...$$('[data-pick]').map((a) => a.dataset.pick), 'Drenos Hyperdrain']).forEach((p) => sel.add(new Option(p)));

  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-pick]');
    if (!a) return;
    sel.value = a.dataset.pick;
    const msg = form.elements.mensagem, code = a.dataset.code;
    if (code && !msg.value.includes(code)) msg.value = (msg.value ? msg.value.trimEnd() + '\n' : '') + 'Elemento ' + code;
  });

  const check = (el) => {
    const v = el.value.trim();
    const m = el.required && !v ? 'Preencha este campo.' : el.type === 'email' && !/^\S+@\S+\.\S+$/.test(v) ? 'Informe um e-mail válido.' : el.type === 'tel' && v.replace(/\D/g, '').length < 10 ? 'Informe o telefone com DDD.' : '';
    let p = $('.err', el.parentNode);
    if (m && !p) { p = document.createElement('p'); p.className = 'err'; p.id = el.id + '-err'; el.after(p); }
    if (p) m ? p.textContent = m : p.remove();
    el.setAttribute('aria-invalid', !!m);
    m ? el.setAttribute('aria-describedby', el.id + '-err') : el.removeAttribute('aria-describedby');
    return !m;
  };
  const required = $$('[required]', form);
  required.forEach((el) => el.addEventListener('input', () => el.getAttribute('aria-invalid') === 'true' && check(el)));

  const status = $('.status', form), btn = $('button', form);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.className = 'status'; status.textContent = '';
    const bad = required.filter((el) => !check(el));
    if (bad.length) return bad[0].focus();
    const data = Object.fromEntries(new FormData(form)), q = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'gbraid', 'wbraid'].forEach((k) => { if (q.get(k)) data[k] = q.get(k); });
    data.pagina = location.origin + location.pathname;
    btn.disabled = true; btn.textContent = 'Enviando…';
    try {
      const r = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error(r.status);
      const interesse = data.interesse;
      form.reset();
      status.classList.add('ok');
      status.textContent = 'Solicitação enviada. Nossa equipe avaliará as informações e entrará em contato.';
      dataLayer.push({ event: 'lead_enviado', interesse });
    } catch {
      status.innerHTML = 'Não foi possível enviar agora. Seus dados continuam preenchidos: tente de novo ou use a <a href="https://www.profiltro.com.br/contato" target="_blank" rel="noopener">página de contato da PROFILTRO</a>.';
    } finally { btn.disabled = false; btn.textContent = 'Solicitar cotação'; }
  });
})();
