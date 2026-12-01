/* ==========================================================================
   render.js — Gera todo o HTML a partir dos dados (JM.Store)
   --------------------------------------------------------------------------
   Nenhum texto de conteúdo é escrito aqui: tudo vem de data/projects.js.
   Funções públicas: JM.Render.all(data), JM.Render.caseHref(project)
   ========================================================================== */
(function () {
  'use strict';

  var JM = window.JM;
  var h = JM.h;
  var OVERVIEW = 'visao-geral';
  var TONE = { accent: 'tag--accent', teal: 'tag--teal', amber: 'tag--amber', rose: 'tag--rose', neutral: '' };
  var LINK_ICON = { github: 'code', colab: 'notebook', docs: 'doc', slides: 'slides', video: 'video', external: 'link', linkedin: 'linkedin', email: 'mail' };
  var STEPS = [
    { key: 'challenge', label: 'Desafio' },
    { key: 'architecture', label: 'Arquitetura' },
    { key: 'governance', label: 'Governança' },
    { key: 'impact', label: 'Impacto' }
  ];
  var filters = {}; // filtro ativo por categoria (sobrevive a re-renderizações)

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function categoryById(data, id) {
    for (var i = 0; i < data.categories.length; i++) if (data.categories[i].id === id) return data.categories[i];
    return null;
  }
  function projectsOf(data, catId) { return data.projects.filter(function (p) { return p.category === catId; }); }
  function imgSrc(img) { return JM.safeUrl(img.preview || img.src, { allowData: true }) || ''; }
  function caseHref(p) { return '#/' + p.category + '/' + p.id; }

  /* ---------- Imagem com fallback estável ------------------------------- */
  function picture(img, opts) {
    var src = imgSrc(img);
    if (!src) return fallback();
    var el = h('img', { src: src, alt: img.alt || img.caption || '', loading: opts && opts.eager ? 'eager' : 'lazy', decoding: 'async' });
    el.addEventListener('error', function () { el.replaceWith(fallback()); }, { once: true });
    return el;
  }
  function fallback() {
    return h('span', { class: 'img-fallback' }, JM.icon('image'), 'Imagem não encontrada');
  }

  function tag(text, tone, dot) {
    return h('span', { class: 'tag ' + (TONE[tone] || '') }, dot ? h('span', { class: 'tag__dot' }) : null, text);
  }
  function categoryTag(cat, short) {
    return cat ? tag(short ? (cat.short || cat.label) : cat.label, cat.tone, true) : null;
  }

  /* ---------- Header: ações e abas -------------------------------------- */
  function renderHeader(data, active) {
    var p = data.profile;
    document.querySelectorAll('[data-bind]').forEach(function (el) {
      var key = el.getAttribute('data-bind');
      if (p[key]) el.textContent = p[key];
    });

    var actions = document.getElementById('header-actions');
    actions.textContent = '';
    (p.links || []).forEach(function (l) {
      var url = JM.safeUrl(l.url);
      if (!url) return;
      actions.appendChild(h('a', {
        class: 'btn ' + (l.type === 'email' ? 'btn--primary' : 'btn--secondary'),
        href: url,
        target: JM.isExternal(url) ? '_blank' : null,
        rel: JM.isExternal(url) ? 'noopener noreferrer' : null,
        'aria-label': l.label
      }, JM.icon(LINK_ICON[l.type] || 'link'), h('span', { class: 'btn__label', text: l.label })));
    });

    var tabs = document.getElementById('tabs');
    tabs.textContent = '';
    var items = [{ id: OVERVIEW, short: 'Visão Geral' }].concat(data.categories);
    items.forEach(function (c) {
      var count = c.id === OVERVIEW ? null : projectsOf(data, c.id).length;
      tabs.appendChild(h('a', {
        class: 'tabs__item',
        role: 'tab',
        id: 'tab-' + c.id,
        href: '#/' + c.id,
        'aria-controls': 'panel-' + c.id,
        'aria-selected': String(c.id === active),
        tabindex: c.id === active ? '0' : '-1',
        dataset: { tab: c.id }
      }, c.short || c.label, count !== null ? h('span', { class: 'tabs__count', text: String(count) }) : null));
    });
  }

  /* ---------- Visão Geral ----------------------------------------------- */
  function renderOverview(data) {
    var p = data.profile;
    var panel = h('section', { class: 'panel', id: 'panel-' + OVERVIEW, role: 'tabpanel', 'aria-labelledby': 'tab-' + OVERVIEW, tabindex: '-1' });

    // Hero
    var email = (p.links || []).filter(function (l) { return l.type === 'email'; })[0];
    var firstCat = data.categories[0];
    panel.appendChild(h('div', { class: 'hero' },
      h('div', { class: 'hero__main' },
        h('p', { class: 'eyebrow' }, h('span', { class: 'eyebrow__num', text: '01' }), 'Visão geral & impacto'),
        h('h1', { class: 'h-display', text: p.name }),
        h('p', { class: 'hero__role' }, p.role, p.focus ? ' | ' : '', p.focus ? h('strong', { text: p.focus }) : null, p.seniority ? ' (' + p.seniority + ')' : ''),
        h('p', { class: 'lead', text: p.summary }),
        h('div', { class: 'hero__cta' },
          firstCat ? h('a', { class: 'btn btn--primary', href: '#/' + firstCat.id }, 'Ver estudos de caso', JM.icon('arrow')) : null,
          email && JM.safeUrl(email.url) ? h('a', { class: 'btn btn--secondary', href: JM.safeUrl(email.url) }, JM.icon('mail'), 'Entrar em contato') : null
        )
      ),
      h('aside', { class: 'profile-panel', 'aria-label': 'Credenciais e formação' },
        (p.credentials || []).length ? h('div', { class: 'profile-panel__group' },
          h('p', { class: 'eyebrow', text: 'Credenciais Microsoft' }),
          h('ul', { class: 'cred-list' }, p.credentials.map(function (c) {
            var done = /certific/i.test(c.status || '');
            return h('li', { class: 'cred' },
              h('span', { class: 'cred__code', text: c.code }),
              h('span', { class: 'cred__title', text: c.title, title: c.title }),
              tag(c.status || '', done ? 'teal' : 'neutral', done));
          }))
        ) : null,
        (p.education || []).length ? h('div', { class: 'profile-panel__group' },
          h('p', { class: 'eyebrow', text: 'Formação' }),
          h('ul', { class: 'edu-list' }, p.education.map(function (e) {
            return h('li', { class: 'edu' }, h('span', { class: 'edu__title', text: e.title }), h('span', { class: 'edu__org', text: e.org }));
          }))
        ) : null
      )
    ));

    // Métricas
    if (data.metrics.length) {
      panel.appendChild(h('section', { class: 'section', 'aria-labelledby': 'h-metrics' },
        h('div', { class: 'section__head' }, h('div', null,
          h('p', { class: 'eyebrow', text: 'Indicadores reais de produção' }),
          h('h2', { class: 'h3', id: 'h-metrics', text: 'Métricas de impacto' }))),
        h('div', { class: 'metrics' }, data.metrics.map(function (m, i) {
          return h('div', { class: 'metric' + (m.tone && m.tone !== 'accent' ? ' metric--' + m.tone : '') },
            h('span', { class: 'metric__index', text: pad(i + 1) + (m.index ? ' · ' + String(m.index).toUpperCase() : '') }),
            h('span', { class: 'metric__value', text: m.value }),
            h('span', { class: 'metric__label', text: m.label }),
            m.detail ? h('span', { class: 'metric__detail', text: m.detail }) : null);
        }))
      ));
    }

    // Diferencial
    if ((p.pillars || []).length) {
      panel.appendChild(h('section', { class: 'section', 'aria-labelledby': 'h-pillars' },
        h('div', { class: 'section__head' }, h('div', null,
          h('p', { class: 'eyebrow', text: 'Diferencial' }),
          h('h2', { class: 'h3', id: 'h-pillars', text: 'Ciência da Informação + IA + Processos' }))),
        h('div', { class: 'pillars' }, p.pillars.map(function (pl) {
          return h('article', { class: 'pillar' },
            h('span', { class: 'pillar__icon' }, JM.icon(pl.icon || 'layers')),
            h('h3', { class: 'pillar__title', text: pl.title }),
            h('p', { class: 'pillar__text', text: pl.text }));
        }))
      ));
    }

    // Destaques
    var featured = data.projects.filter(function (pr) { return pr.featured; });
    if (featured.length) {
      panel.appendChild(h('section', { class: 'section', 'aria-labelledby': 'h-featured' },
        h('div', { class: 'section__head' }, h('div', null,
          h('p', { class: 'eyebrow', text: 'Estudos de caso em destaque' }),
          h('h2', { class: 'h3', id: 'h-featured', text: 'Destaques' }))),
        h('div', { class: 'cards' }, featured.map(function (pr) { return caseCard(data, pr); }))
      ));
    }

    // Áreas
    panel.appendChild(h('section', { class: 'section', 'aria-labelledby': 'h-areas' },
      h('div', { class: 'section__head' }, h('div', null,
        h('p', { class: 'eyebrow', text: 'Navegue por área' }),
        h('h2', { class: 'h3', id: 'h-areas', text: 'Áreas de atuação' }))),
      h('div', { class: 'areas' }, data.categories.map(function (c, i) {
        var n = projectsOf(data, c.id).length;
        return h('a', { class: 'area', href: '#/' + c.id },
          h('span', { class: 'area__top' }, categoryTag(c, true), h('span', { class: 'area__count', text: pad(i + 2) })),
          h('h3', { class: 'area__title', text: c.label }),
          h('p', { class: 'area__text', text: c.description }),
          h('span', { class: 'link-arrow' }, n + (n === 1 ? ' estudo de caso' : ' estudos de caso'), JM.icon('arrow')));
      }))
    ));

    return panel;
  }

  function caseCard(data, p) {
    var cat = categoryById(data, p.category);
    var first = p.images[0];
    return h('article', { class: 'card' },
      first ? h('button', {
        class: 'card__media', type: 'button', 'aria-label': 'Ampliar imagem: ' + (first.caption || p.title),
        onClick: function () { JM.Lightbox.open(p.images, 0, p.title); }
      }, picture(first)) : null,
      h('div', { class: 'card__body' },
        h('div', { class: 'card__meta' }, categoryTag(cat, true), p.status ? tag(p.status) : null),
        h('h3', { class: 'card__title', text: p.title }),
        p.summary ? h('p', { class: 'card__text', text: p.summary }) : null,
        h('div', { class: 'card__foot' }, h('a', { class: 'link-arrow', href: caseHref(p) }, 'Ver estudo de caso', JM.icon('arrow')))
      ));
  }

  /* ---------- Aba de categoria ------------------------------------------ */
  function renderCategory(data, cat, index) {
    var list = projectsOf(data, cat.id);
    var panel = h('section', { class: 'panel', id: 'panel-' + cat.id, role: 'tabpanel', 'aria-labelledby': 'tab-' + cat.id, tabindex: '-1', hidden: true });

    // Tags para filtro (ordenadas por frequência)
    var counts = {};
    list.forEach(function (p) { p.tags.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; }); });
    var tagNames = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b, 'pt-BR'); });
    var active = filters[cat.id] && counts[filters[cat.id]] ? filters[cat.id] : null;

    var caseList = h('div', { class: 'case-list' });
    function paint() {
      caseList.textContent = '';
      var shown = list.filter(function (p) { return !active || p.tags.indexOf(active) >= 0; });
      shown.forEach(function (p) { caseList.appendChild(caseStudy(data, p, cat)); });
      if (!list.length) {
        caseList.appendChild(h('div', { class: 'empty' }, JM.icon('folder'),
          h('p', { class: 'h3', text: 'Nenhum estudo de caso publicado ainda' }),
          h('p', null, 'Adicione o primeiro pelo Modo de Edição (Ctrl+Shift+E) ou incluindo um objeto em data/projects.js com category "' + cat.id + '".')));
      }
    }

    var chips = null;
    if (tagNames.length > 1) {
      chips = h('div', { class: 'chips panel-head__filters', role: 'group', 'aria-label': 'Filtrar estudos de caso por tecnologia' });
      var makeChip = function (label, value, count) {
        return h('button', {
          class: 'chip', type: 'button', 'aria-pressed': String(active === value),
          onClick: function () {
            active = value;
            filters[cat.id] = value;
            chips.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === this)); }, this);
            paint();
          }
        }, label, h('span', { class: 'chip__count', text: String(count) }));
      };
      chips.appendChild(makeChip('Todos', null, list.length));
      tagNames.forEach(function (t) { chips.appendChild(makeChip(t, t, counts[t])); });
    }

    panel.appendChild(h('header', { class: 'panel-head' },
      h('p', { class: 'eyebrow' }, h('span', { class: 'eyebrow__num', text: pad(index + 2) }), cat.short || cat.label),
      h('h1', { class: 'h1', text: cat.label }),
      cat.description ? h('p', { class: 'lead', text: cat.description }) : null,
      chips));
    panel.appendChild(caseList);
    paint();
    return panel;
  }

  function richText(value) {
    var items = JM.asList(value);
    if (items.length > 1) return h('ul', null, items.map(function (t) { return h('li', { text: t }); }));
    return items.length ? h('p', { text: items[0] }) : null;
  }

  function caseStudy(data, p, cat) {
    var steps = STEPS.filter(function (s) { return JM.asList(p[s.key]).length; });
    var links = p.links.filter(function (l) { return JM.safeUrl(l.url); });

    var article = h('article', { class: 'case', id: 'case-' + p.id, 'aria-labelledby': 'case-title-' + p.id },
      h('header', { class: 'case__head' },
        h('div', { class: 'case__meta' }, categoryTag(cat), p.status ? tag(p.status) : null, p.year ? h('span', { class: 'tag tag--mono', text: p.year }) : null),
        h('h2', { class: 'case__title', id: 'case-title-' + p.id, text: p.title }),
        p.subtitle ? h('p', { class: 'case__subtitle', text: p.subtitle }) : null
      )
    );

    var hasAside = p.metrics.length || links.length || p.tags.length;
    if (steps.length || hasAside) {
      article.appendChild(h('div', { class: 'case__layout', style: hasAside ? null : { gridTemplateColumns: 'minmax(0, 1fr)' } },
        steps.length ? h('ol', { class: 'flow', 'aria-label': 'Estrutura do estudo de caso' }, steps.map(function (s, i) {
          return h('li', { class: 'flow__step' + (s.key === 'impact' ? ' flow__step--impact' : '') },
            h('span', { class: 'flow__num', 'aria-hidden': 'true', text: pad(STEPS.indexOf(s) + 1) }),
            h('div', null, h('p', { class: 'flow__label', text: s.label }), h('div', { class: 'flow__content' }, richText(p[s.key]))));
        })) : h('div'),
        hasAside ? h('aside', { class: 'case__aside', 'aria-label': 'Métricas, tecnologias e links' },
          p.metrics.length ? h('div', null, h('p', { class: 'case__section-label', text: 'Métricas' }),
            h('div', { class: 'stats' }, p.metrics.map(function (m) {
              return h('div', { class: 'stat' }, h('span', { class: 'stat__value', text: m.value }), h('span', { class: 'stat__label', text: m.label }));
            }))) : null,
          p.tags.length ? h('div', null, h('p', { class: 'case__section-label', text: 'Tecnologias & temas' }),
            h('div', { class: 'card__meta' }, p.tags.map(function (t) { return tag(t); }))) : null,
          links.length ? h('div', null, h('p', { class: 'case__section-label', text: 'Links' }),
            h('div', { class: 'links' }, links.map(function (l) {
              var url = JM.safeUrl(l.url);
              var ext = JM.isExternal(url);
              return h('a', { class: 'link-row', href: url, target: ext ? '_blank' : null, rel: ext ? 'noopener noreferrer' : null },
                h('span', { class: 'link-row__icon' }, JM.icon(LINK_ICON[l.type] || 'link')),
                h('span', { class: 'link-row__label', text: l.label }),
                ext ? JM.icon('external', 'link-row__ext') : null);
            }))) : null
        ) : null
      ));
    }

    if (p.images.length) {
      article.appendChild(h('div', null,
        h('p', { class: 'case__section-label', text: 'Diagramas & prints (' + p.images.length + ')' }),
        h('div', { class: 'gallery' }, p.images.map(function (img, i) {
          return h('button', {
            class: 'gallery__item', type: 'button',
            'aria-label': 'Ampliar: ' + (img.caption || img.alt || 'imagem ' + (i + 1)),
            onClick: function () { JM.Lightbox.open(p.images, i, p.title); }
          },
            h('span', { class: 'gallery__thumb' }, picture(img), h('span', { class: 'gallery__zoom', 'aria-hidden': 'true' }, JM.icon('zoomIn'))),
            img.caption ? h('span', { class: 'gallery__caption', text: img.caption }) : null);
        }))
      ));
    }
    return article;
  }

  /* ---------- Rodapé ----------------------------------------------------- */
  function renderFooter(data) {
    var p = data.profile, s = data.settings;
    var footer = document.getElementById('site-footer');
    footer.textContent = '';
    footer.appendChild(h('div', { class: 'container' },
      h('div', { class: 'site-footer__grid' },
        h('div', { class: 'nda', role: 'note', 'aria-label': s.ndaTitle || 'Aviso de confidencialidade' },
          h('span', { class: 'nda__seal' }, JM.icon('shield')),
          h('div', null, h('p', { class: 'nda__title', text: s.ndaTitle || 'Compliance & Confidencialidade' }), h('p', { class: 'nda__text', text: s.ndaNotice || '' }))),
        h('div', { class: 'site-footer__contact' },
          h('p', { class: 'eyebrow', text: 'Contato' }),
          h('p', { class: 'muted', style: { margin: 0 }, text: p.role + (p.focus ? ' · ' + p.focus : '') }),
          h('div', { class: 'site-footer__links' }, (p.links || []).map(function (l) {
            var url = JM.safeUrl(l.url);
            if (!url) return null;
            return h('a', { class: 'btn btn--secondary btn--sm', href: url, target: JM.isExternal(url) ? '_blank' : null, rel: JM.isExternal(url) ? 'noopener noreferrer' : null },
              JM.icon(LINK_ICON[l.type] || 'link'), l.label);
          })))
      ),
      h('div', { class: 'site-footer__bottom' },
        h('span', { text: '© ' + new Date().getFullYear() + ' ' + p.name + '. Conteúdo autoral; marcas citadas pertencem aos respectivos titulares.' }),
        s.showAdminButton !== false ? h('button', {
          class: 'btn btn--ghost btn--sm admin-trigger', type: 'button', 'aria-label': 'Abrir modo de edição (Ctrl+Shift+E)', title: 'Modo de edição (Ctrl+Shift+E)',
          onClick: function () { JM.Admin.open(); }
        }, JM.icon('edit'), 'Editar') : null)
    ));
  }

  /* ---------- Banner de rascunho ---------------------------------------- */
  function renderDraftBanner() {
    var el = document.getElementById('draft-banner');
    el.textContent = '';
    if (!JM.Store.hasDraft()) { el.hidden = true; return; }
    el.hidden = false;
    var when = JM.Store.draftDate();
    el.appendChild(h('div', { class: 'notice notice--accent', role: 'status' },
      JM.icon('eye', 'notice__icon'),
      h('div', { class: 'notice__body' },
        h('strong', { text: 'Pré-visualização local ativa. ' }),
        'Você está vendo um rascunho salvo neste navegador' + (when ? ' em ' + when.toLocaleString('pt-BR') : '') + '. Visitantes continuam vendo o data/projects.js publicado.',
        h('div', { class: 'notice__actions' },
          h('button', { class: 'btn btn--secondary btn--sm', type: 'button', onClick: function () { JM.Admin.open(); } }, JM.icon('edit'), 'Abrir edição'),
          h('button', { class: 'btn btn--secondary btn--sm', type: 'button', onClick: function () { JM.Admin.exportFile('js'); } }, JM.icon('download'), 'Exportar projects.js'),
          h('button', { class: 'btn btn--ghost btn--sm', type: 'button', onClick: function () { JM.Admin.confirmDiscard(); } }, 'Descartar rascunho')))));
  }

  /* ---------- API -------------------------------------------------------- */
  JM.Render = {
    OVERVIEW: OVERVIEW,
    caseHref: caseHref,
    categoryById: categoryById,
    imgSrc: imgSrc,
    all: function (data, active) {
      renderHeader(data, active);
      var panels = document.getElementById('panels');
      panels.textContent = '';
      panels.appendChild(renderOverview(data));
      data.categories.forEach(function (c, i) { panels.appendChild(renderCategory(data, c, i)); });
      renderFooter(data);
      renderDraftBanner();
    }
  };
})();
