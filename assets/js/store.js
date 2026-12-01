/* ==========================================================================
   store.js — Fonte de dados do site
   --------------------------------------------------------------------------
   • Lê window.PORTFOLIO_DATA (data/projects.js) e normaliza o esquema.
   • Se houver rascunho do modo de edição no localStorage, ele tem prioridade
     (pré-visualização local, visível só neste navegador).
   • Exporta projects.js / data.json prontos para substituir o arquivo oficial.
   ========================================================================== */
(function () {
  'use strict';

  var JM = window.JM;
  var KEY = 'jm-portfolio-draft-v1';
  var LINK_TYPES = ['github', 'colab', 'docs', 'slides', 'video', 'external'];
  var listeners = [];

  function str(v) { return typeof v === 'string' ? v : (v === null || v === undefined ? '' : String(v)); }
  function textOrList(v) {
    if (Array.isArray(v)) return v.map(str).filter(function (s) { return s.trim(); });
    return str(v);
  }

  /* Garante que qualquer dado (oficial, rascunho ou importado) tenha o formato esperado */
  function normalize(raw) {
    var d = raw && typeof raw === 'object' ? JM.clone(raw) : {};
    d.schemaVersion = 1;
    d.profile = d.profile || {};
    d.metrics = Array.isArray(d.metrics) ? d.metrics : [];
    d.categories = Array.isArray(d.categories) ? d.categories.filter(function (c) { return c && c.id; }) : [];
    d.settings = d.settings || {};

    var catIds = d.categories.map(function (c) { return c.id; });
    var seen = {};
    d.projects = (Array.isArray(d.projects) ? d.projects : []).filter(Boolean).map(function (p) {
      var id = JM.slugify(p.id || p.title);
      while (seen[id]) id = id + '-' + JM.uid();
      seen[id] = true;
      return {
        id: id,
        category: catIds.indexOf(p.category) >= 0 ? p.category : (catIds[0] || ''),
        title: str(p.title) || 'Case sem título',
        subtitle: str(p.subtitle),
        status: str(p.status),
        year: str(p.year),
        featured: !!p.featured,
        tags: (Array.isArray(p.tags) ? p.tags : []).map(str).map(function (t) { return t.trim(); }).filter(Boolean),
        summary: str(p.summary),
        challenge: textOrList(p.challenge),
        architecture: textOrList(p.architecture),
        governance: textOrList(p.governance),
        impact: textOrList(p.impact),
        metrics: (Array.isArray(p.metrics) ? p.metrics : []).filter(function (m) { return m && (m.value || m.label); })
          .map(function (m) { return { value: str(m.value), label: str(m.label) }; }),
        images: (Array.isArray(p.images) ? p.images : []).filter(function (i) { return i && (i.src || i.preview); })
          .map(function (i) {
            var img = { src: str(i.src), alt: str(i.alt), caption: str(i.caption) };
            if (i.preview) img.preview = str(i.preview);
            return img;
          }),
        links: (Array.isArray(p.links) ? p.links : []).filter(function (l) { return l && l.url; })
          .map(function (l) {
            return { type: LINK_TYPES.indexOf(l.type) >= 0 ? l.type : 'external', label: str(l.label) || str(l.url), url: str(l.url) };
          })
      };
    });
    return d;
  }

  function readDraft() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  var official = normalize(window.PORTFOLIO_DATA);
  var draft = readDraft();
  var current = draft ? normalize(draft.data) : official;

  function emit() { listeners.forEach(function (fn) { fn(current); }); }

  /* Remove o preview (base64) das imagens e devolve o objeto limpo para exportar */
  function forExport(data, embedImages) {
    var d = JM.clone(data);
    var pending = [];
    d.projects.forEach(function (p) {
      p.images.forEach(function (img) {
        if (img.preview) {
          if (embedImages) img.src = img.preview;
          else pending.push(img.src);
          delete img.preview;
        }
      });
    });
    return { data: d, pendingFiles: pending };
  }

  var HEADER = [
    '/* ==========================================================================',
    '   data/projects.js — CONTEÚDO DO PORTFÓLIO (gerado pelo Modo de Edição)',
    '   Exportado em: {{date}}',
    '   --------------------------------------------------------------------------',
    '   Substitua o arquivo data/projects.js por este. O esquema completo de cada',
    '   campo está documentado no README.md e no arquivo original.',
    '   Edição visual: abra o site e pressione Ctrl+Shift+E (ou use ?admin=1).',
    '   ========================================================================== */',
    ''
  ].join('\n');

  JM.Store = {
    get: function () { return current; },
    official: function () { return official; },
    hasDraft: function () { return !!readDraft(); },
    draftDate: function () { var d = readDraft(); return d && d.savedAt ? new Date(d.savedAt) : null; },
    normalize: normalize,
    linkTypes: LINK_TYPES,

    /* Salva rascunho local e re-renderiza. Retorna false se o navegador recusar (cota). */
    save: function (data) {
      var next = normalize(data);
      try {
        localStorage.setItem(KEY, JSON.stringify({ savedAt: new Date().toISOString(), data: next }));
      } catch (e) {
        JM.toast('Sem espaço no navegador para o rascunho. Use imagens menores ou informe apenas o caminho do arquivo.', 'error');
        return false;
      }
      current = next;
      emit();
      return true;
    },

    discard: function () {
      try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
      current = official;
      emit();
    },

    onChange: function (fn) { listeners.push(fn); },

    exportJS: function (embedImages) {
      var out = forExport(current, embedImages);
      var text = HEADER.replace('{{date}}', new Date().toLocaleString('pt-BR')) +
        'window.PORTFOLIO_DATA = ' + JSON.stringify(out.data, null, 2) + ';\n';
      return { text: text, pendingFiles: out.pendingFiles };
    },

    exportJSON: function (embedImages) {
      var out = forExport(current, embedImages);
      return { text: JSON.stringify(out.data, null, 2) + '\n', pendingFiles: out.pendingFiles };
    },

    /* Aceita data.json ou projects.js exportados */
    parseImport: function (text) {
      var t = String(text || '').trim();
      if (!t) throw new Error('Arquivo vazio.');
      if (t.charAt(0) !== '{') {
        var m = /PORTFOLIO_DATA\s*=\s*\{/.exec(t);
        var end = t.lastIndexOf('}');
        if (!m || end < m.index) throw new Error('Não encontrei "window.PORTFOLIO_DATA = {" no arquivo.');
        t = t.slice(m.index + m[0].length - 1, end + 1);
      }
      var obj = JSON.parse(t); // apenas JSON: nunca executa código importado
      if (!obj || !Array.isArray(obj.projects)) throw new Error('O arquivo não contém a lista "projects".');
      return normalize(obj);
    }
  };
})();
