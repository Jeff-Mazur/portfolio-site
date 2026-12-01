/* ==========================================================================
   app.js — Inicialização e roteamento por hash (sem recarregar a página)
   --------------------------------------------------------------------------
   Rotas:  #/visao-geral · #/<categoria> · #/<categoria>/<id-do-case>
   ========================================================================== */
(function () {
  'use strict';

  var JM = window.JM;
  var active = JM.Render.OVERVIEW;

  function parseHash() {
    var parts = (location.hash || '').replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    return { tab: parts[0] || JM.Render.OVERVIEW, caseId: parts[1] || null };
  }

  function validTab(id) {
    return id === JM.Render.OVERVIEW || !!JM.Render.categoryById(JM.Store.get(), id);
  }

  function activate(tabId, opts) {
    opts = opts || {};
    if (!validTab(tabId)) tabId = JM.Render.OVERVIEW;
    var changed = tabId !== active;
    active = tabId;

    document.querySelectorAll('.tabs__item').forEach(function (t) {
      var on = t.dataset.tab === tabId;
      t.setAttribute('aria-selected', String(on));
      t.setAttribute('tabindex', on ? '0' : '-1');
      if (on && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
    document.querySelectorAll('#panels > .panel').forEach(function (p) {
      p.hidden = p.id !== 'panel-' + tabId;
    });

    var cat = JM.Render.categoryById(JM.Store.get(), tabId);
    document.title = (cat ? cat.label + ' — ' : '') + JM.Store.get().profile.name + ' | Portfólio';

    if (opts.caseId) {
      var el = document.getElementById('case-' + opts.caseId);
      if (el) {
        document.querySelectorAll('.case.is-highlight').forEach(function (c) { c.classList.remove('is-highlight'); });
        el.classList.add('is-highlight');
        requestAnimationFrame(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
        return;
      }
    }
    if (changed && !opts.keepScroll) window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function onRoute() {
    var r = parseHash();
    activate(r.tab, { caseId: r.caseId });
  }

  function renderAll(keepScroll) {
    var y = window.scrollY;
    JM.Render.all(JM.Store.get(), active);
    var r = parseHash();
    activate(validTab(r.tab) ? r.tab : JM.Render.OVERVIEW, { keepScroll: true });
    if (keepScroll) window.scrollTo(0, y);
  }

  /* Navegação por teclado nas abas (← → Home End), padrão WAI-ARIA */
  document.getElementById('tabs').addEventListener('keydown', function (e) {
    var tabs = Array.prototype.slice.call(this.querySelectorAll('.tabs__item'));
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var next = null;
    if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
    else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === 'Home') next = tabs[0];
    else if (e.key === 'End') next = tabs[tabs.length - 1];
    if (next) { e.preventDefault(); next.focus(); next.click(); }
  });

  window.addEventListener('hashchange', onRoute);
  JM.Store.onChange(function () { renderAll(true); });

  renderAll(false);
  onRoute();

  // Acesso ao modo de edição pela URL: index.html?admin=1
  if (/[?&]admin=1\b/.test(location.search)) JM.Admin.open();
})();
