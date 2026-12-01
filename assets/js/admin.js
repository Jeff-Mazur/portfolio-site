/* ==========================================================================
   admin.js — Modo de Edição / Construtor Visual (Admin Drawer)
   --------------------------------------------------------------------------
   Acesso: Ctrl+Shift+E (⌘+Shift+E no Mac) · index.html?admin=1 · botão
           "Editar" no rodapé.
   O que faz:
   • Lista, cria, edita, duplica, reordena e exclui cases.
   • Upload de imagens com pré-visualização (arrastar e soltar ou clicar).
   • Salva rascunho no localStorage → o site re-renderiza na hora.
   • Exporta projects.js / data.json completos para substituir o oficial.
   Segurança: roda apenas no navegador de quem edita; nada é enviado a
   servidores. Todos os textos são inseridos via textContent (sem XSS).
   ========================================================================== */
(function () {
  'use strict';

  var JM = window.JM;
  var h = JM.h;
  var STATUS_OPTIONS = ['Em produção', 'Concluído', 'Em andamento', 'Experimento'];
  var LINK_LABELS = { github: 'GitHub', colab: 'Google Colab', docs: 'Documentação', slides: 'Apresentação', video: 'Vídeo', external: 'Link externo' };
  var MAX_INLINE_BYTES = 1.2 * 1024 * 1024; // acima disso, reduz a imagem para o rascunho
  var MAX_SIDE = 2000;

  var backdrop, drawer, titleEl, subtitleEl, body, foot;
  var work = null;          // cópia de trabalho dos dados
  var view = 'list';        // 'list' | 'edit'
  var editing = null;       // case em edição (objeto)
  var editingIndex = -1;    // índice no array (-1 = novo)
  var dirty = false;
  var embedImages = false;
  var pendingFiles = [];
  var lastFocus = null;

  /* ---------- Estrutura do drawer --------------------------------------- */
  function build() {
    if (drawer) return;
    titleEl = h('h2', { class: 'drawer__title', id: 'drawer-title' });
    subtitleEl = h('p', { class: 'drawer__subtitle' });
    body = h('div', { class: 'drawer__body' });
    body.addEventListener('input', function () { if (view === 'edit') dirty = true; });
    foot = h('div', { class: 'drawer__foot' });
    backdrop = h('div', { class: 'drawer-backdrop', hidden: true, onClick: requestClose });
    drawer = h('aside', { class: 'drawer', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'drawer-title', hidden: true },
      h('div', { class: 'drawer__head' },
        h('div', { class: 'drawer__heading' }, titleEl, subtitleEl),
        h('button', { class: 'btn btn--ghost btn--icon btn--sm', type: 'button', 'aria-label': 'Fechar modo de edição', onClick: requestClose }, JM.icon('x'))),
      body, foot);
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !(JM.Lightbox && JM.Lightbox.isOpen())) { e.preventDefault(); requestClose(); }
      else JM.trapFocus(drawer, e);
    });
    var rootEl = document.getElementById('overlay-root');
    rootEl.appendChild(backdrop);
    rootEl.appendChild(drawer);
  }

  function open() {
    build();
    if (!drawer.hidden) return;
    lastFocus = document.activeElement;
    work = JM.clone(JM.Store.get());
    showList();
    backdrop.hidden = false; drawer.hidden = false;
    JM.lockScroll(true);
    void drawer.offsetWidth;
    backdrop.classList.add('is-open'); drawer.classList.add('is-open');
    setTimeout(function () { var f = body.querySelector('button, input'); if (f) f.focus(); }, 60);
  }

  function close() {
    if (!drawer || drawer.hidden) return;
    backdrop.classList.remove('is-open'); drawer.classList.remove('is-open');
    JM.lockScroll(false);
    setTimeout(function () { backdrop.hidden = true; drawer.hidden = true; }, 250);
    dirty = false;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function requestClose() {
    if (view === 'edit' && dirty && !window.confirm('Descartar as alterações deste case que ainda não foram salvas?')) return;
    close();
  }

  function persist(message) {
    if (!JM.Store.save(work)) return false;
    work = JM.clone(JM.Store.get());
    if (message) JM.toast(message);
    return true;
  }

  function setHead(title, subtitle) { titleEl.textContent = title; subtitleEl.textContent = subtitle; }
  function setFoot(nodes) { foot.textContent = ''; nodes.forEach(function (n) { if (n) foot.appendChild(n); }); }
  function catLabel(id) { var c = JM.Render.categoryById(work, id); return c ? c.label : id; }

  /* ======================================================================
     LISTA DE CASES
     ====================================================================== */
  function showList() {
    view = 'list'; editing = null; dirty = false;
    setHead('Modo de edição', JM.Store.hasDraft() ? 'Rascunho local ativo neste navegador' : 'Exibindo data/projects.js publicado');
    body.textContent = '';
    body.scrollTop = 0;

    body.appendChild(h('div', { class: 'notice notice--accent' }, JM.icon('info', 'notice__icon'),
      h('div', { class: 'notice__body' },
        h('strong', { text: 'Fluxo seguro: ' }),
        'edite os cases → cada alteração vira um rascunho local com pré-visualização imediata → ',
        h('strong', { text: 'Exportar projects.js' }),
        ' → substitua o arquivo em data/ e copie as imagens novas para assets/img/cases/. O CSS nunca é alterado.')));

    var importInput = h('input', { type: 'file', accept: '.json,.js,application/json,text/javascript', class: 'sr-only', tabindex: '-1', onChange: onImport });
    body.appendChild(h('div', { class: 'drawer__toolbar' },
      h('button', { class: 'btn btn--primary btn--sm', type: 'button', onClick: function () { showEdit(-1); } }, JM.icon('plus'), 'Novo case'),
      h('button', { class: 'btn btn--secondary btn--sm', type: 'button', onClick: function () { importInput.click(); } }, JM.icon('upload'), 'Importar arquivo'),
      importInput));

    // Cases agrupados por categoria
    var list = h('div', { class: 'admin-list' });
    work.categories.forEach(function (cat) {
      var items = [];
      work.projects.forEach(function (p, i) { if (p.category === cat.id) items.push({ p: p, i: i }); });
      list.appendChild(h('p', { class: 'admin-list__group', text: cat.label + ' (' + items.length + ')' }));
      if (!items.length) list.appendChild(h('p', { class: 'field__hint', style: { margin: 0 }, text: 'Nenhum case nesta categoria.' }));
      items.forEach(function (it, n) {
        list.appendChild(h('div', { class: 'admin-item' },
          h('span', { class: 'admin-item__title', title: it.p.title, text: it.p.title }),
          it.p.featured ? h('span', { class: 'tag tag--accent', title: 'Aparece nos destaques da Visão Geral', text: 'Destaque' }) : null,
          h('span', { class: 'admin-item__actions' },
            iconBtn('up', 'Mover para cima', n === 0, function () { swapWithin(cat.id, it.i, -1); }),
            iconBtn('down', 'Mover para baixo', n === items.length - 1, function () { swapWithin(cat.id, it.i, 1); }),
            iconBtn('copy', 'Duplicar', false, function () { duplicate(it.i); }),
            iconBtn('edit', 'Editar', false, function () { showEdit(it.i); }),
            iconBtn('trash', 'Excluir', false, function () { remove(it.i); }))));
      });
    });
    body.appendChild(list);

    // Exportação
    var embed = h('input', { type: 'checkbox', checked: embedImages, onChange: function (e) { embedImages = e.target.checked; } });
    body.appendChild(h('fieldset', { class: 'fieldset' }, h('legend', { text: 'Publicar alterações' }),
      h('p', { class: 'field__hint', style: { margin: 0 }, text: 'Baixe o arquivo completo e substitua data/projects.js no repositório. data.json serve para integrações futuras (CMS/API).' }),
      h('label', { class: 'check' }, embed, 'Incorporar imagens enviadas no arquivo (base64) — útil para testes; para produção, prefira copiar os arquivos.'),
      h('div', { class: 'drawer__toolbar' },
        h('button', { class: 'btn btn--secondary btn--sm', type: 'button', onClick: function () { exportFile('js'); } }, JM.icon('download'), 'Exportar projects.js'),
        h('button', { class: 'btn btn--secondary btn--sm', type: 'button', onClick: function () { exportFile('json'); } }, JM.icon('download'), 'Exportar data.json'),
        h('button', { class: 'btn btn--ghost btn--sm', type: 'button', onClick: copyJSON }, JM.icon('copy'), 'Copiar JSON')),
      pendingFiles.length ? h('div', { class: 'notice' }, JM.icon('alert', 'notice__icon'),
        h('div', { class: 'notice__body' }, h('strong', { text: 'Copie estes arquivos de imagem para o projeto: ' }),
          h('ul', { style: { margin: '6px 0 0', paddingLeft: '18px' } }, pendingFiles.map(function (f) { return h('li', null, h('code', { text: f })); })))) : null));

    if (JM.Store.hasDraft()) {
      body.appendChild(h('fieldset', { class: 'fieldset' }, h('legend', { text: 'Rascunho local' }),
        h('p', { class: 'field__hint', style: { margin: 0 }, text: 'Descartar remove todas as alterações salvas neste navegador e volta para o data/projects.js publicado.' }),
        h('div', null, h('button', { class: 'btn btn--danger btn--sm', type: 'button', onClick: confirmDiscard }, JM.icon('trash'), 'Descartar rascunho'))));
    }

    setFoot([h('button', { class: 'btn btn--secondary', type: 'button', onClick: close }, 'Fechar')]);
  }

  function iconBtn(icon, label, disabled, fn) {
    return h('button', { class: 'btn btn--ghost btn--icon btn--sm', type: 'button', 'aria-label': label, title: label, disabled: disabled, onClick: fn }, JM.icon(icon));
  }

  function swapWithin(catId, i, dir) {
    var idx = [];
    work.projects.forEach(function (p, n) { if (p.category === catId) idx.push(n); });
    var pos = idx.indexOf(i), other = idx[pos + dir];
    if (other === undefined) return;
    var tmp = work.projects[i]; work.projects[i] = work.projects[other]; work.projects[other] = tmp;
    persist('Ordem atualizada.');
    showList();
  }
  function duplicate(i) {
    var copy = JM.clone(work.projects[i]);
    copy.title = copy.title + ' (cópia)';
    copy.id = copy.id + '-copia-' + JM.uid();
    copy.featured = false;
    work.projects.splice(i + 1, 0, copy);
    persist('Case duplicado.');
    showList();
  }
  function remove(i) {
    if (!window.confirm('Excluir o case "' + work.projects[i].title + '"? Você pode desfazer descartando o rascunho.')) return;
    work.projects.splice(i, 1);
    persist('Case excluído do rascunho.');
    showList();
  }

  function confirmDiscard() {
    if (!window.confirm('Descartar o rascunho local e voltar ao data/projects.js publicado?')) return;
    JM.Store.discard();
    pendingFiles = [];
    work = JM.clone(JM.Store.get());
    JM.toast('Rascunho descartado.');
    if (drawer && !drawer.hidden) showList();
  }

  function onImport(e) {
    var file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JM.Store.parseImport(reader.result);
        if (!window.confirm('Substituir o conteúdo atual pelos ' + data.projects.length + ' cases de "' + file.name + '"? (fica como rascunho local)')) return;
        work = data;
        persist('Arquivo importado como rascunho.');
        showList();
      } catch (err) {
        JM.toast('Não foi possível importar: ' + err.message, 'error');
      }
    };
    reader.readAsText(file);
  }

  /* ---------- Exportação ------------------------------------------------- */
  function exportFile(kind) {
    var out = kind === 'json' ? JM.Store.exportJSON(embedImages) : JM.Store.exportJS(embedImages);
    if (kind === 'json') JM.download('data.json', out.text, 'application/json');
    else JM.download('projects.js', out.text, 'text/javascript');
    pendingFiles = out.pendingFiles;
    JM.toast(pendingFiles.length
      ? 'Exportado. Copie ' + pendingFiles.length + ' imagem(ns) nova(s) para assets/img/cases/.'
      : 'Arquivo exportado. Substitua o arquivo em data/ no repositório.');
    if (drawer && !drawer.hidden && view === 'list') showList();
  }
  function copyJSON() {
    var text = JM.Store.exportJSON(embedImages).text;
    var done = function () { JM.toast('JSON copiado para a área de transferência.'); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = h('textarea', { style: { position: 'fixed', opacity: '0' } });
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { JM.toast('Não foi possível copiar.', 'error'); }
      ta.remove();
    }
  }

  /* ======================================================================
     FORMULÁRIO DE CASE
     ====================================================================== */
  function blankProject() {
    return {
      id: '', category: (work.categories[0] || {}).id || '', title: '', subtitle: '', status: 'Em produção',
      year: String(new Date().getFullYear()), featured: false, tags: [], summary: '',
      challenge: '', architecture: '', governance: '', impact: '', metrics: [], images: [], links: []
    };
  }
  function toLines(v) { return JM.asList(v).join('\n'); }
  function fromLines(text) {
    var lines = String(text || '').split('\n').map(function (s) { return s.replace(/^\s*[-•*]\s+/, '').trim(); }).filter(Boolean);
    return lines.length > 1 ? lines : (lines[0] || '');
  }

  function showEdit(index) {
    view = 'edit'; editingIndex = index; dirty = false;
    editing = index >= 0 ? JM.clone(work.projects[index]) : blankProject();
    var idTouched = index >= 0;
    setHead(index >= 0 ? 'Editar case' : 'Novo case', 'Campos com * são obrigatórios · salvo como rascunho local');
    body.textContent = '';
    body.scrollTop = 0;

    // --- Campos básicos
    var fTitle = h('input', { class: 'input', required: true, value: editing.title, placeholder: 'Ex.: Agente Copilot analítico-consultivo' });
    var fId = h('input', { class: 'input', value: editing.id, placeholder: 'gerado a partir do título', spellcheck: 'false' });
    fTitle.addEventListener('input', function () { if (!idTouched) fId.value = JM.slugify(fTitle.value); fTitle.removeAttribute('aria-invalid'); });
    fId.addEventListener('input', function () { idTouched = true; fId.removeAttribute('aria-invalid'); });
    var fCat = h('select', { class: 'select' }, work.categories.map(function (c) {
      return h('option', { value: c.id, selected: c.id === editing.category, text: c.label });
    }));
    var statusList = h('datalist', { id: 'status-options' }, STATUS_OPTIONS.map(function (s) { return h('option', { value: s }); }));
    var fStatus = h('input', { class: 'input', value: editing.status, list: 'status-options', placeholder: 'Em produção' });
    var fYear = h('input', { class: 'input', value: editing.year, inputmode: 'numeric', maxlength: '9', placeholder: '2025' });
    var fFeatured = h('input', { type: 'checkbox', checked: editing.featured });
    var fTags = h('input', { class: 'input', value: editing.tags.join(', '), placeholder: 'Copilot Studio, RAG, Dataverse' });
    var fSubtitle = h('input', { class: 'input', value: editing.subtitle, placeholder: 'Uma frase de contexto' });
    var fSummary = h('textarea', { class: 'textarea', rows: '2', maxlength: '280', placeholder: 'Resumo curto para o card de destaque' });
    fSummary.value = editing.summary;

    body.appendChild(h('div', { class: 'form-grid' },
      field('Título *', fTitle, null, 'span-2'),
      field('Categoria *', fCat),
      field('Identificador (URL)', fId, 'Âncora: #/categoria/identificador'),
      field('Status', h('div', null, fStatus, statusList)),
      field('Ano', fYear),
      field('Tags', fTags, 'Separadas por vírgula · viram filtros na aba', 'span-2'),
      field('Subtítulo', fSubtitle, null, 'span-2'),
      field('Resumo do card', fSummary, 'Até ~180 caracteres', 'span-2'),
      h('label', { class: 'check span-2' }, fFeatured, 'Mostrar nos destaques da Visão Geral')));

    // --- Estudo de caso executivo
    var steps = [
      ['challenge', '01 · Desafio', 'Qual problema de negócio existia?'],
      ['architecture', '02 · Arquitetura', 'Componentes, integrações e decisões principais'],
      ['governance', '03 · Governança', 'DLP, ambientes, ADRs, curadoria, ALM…'],
      ['impact', '04 · Impacto / Métricas', 'Resultados mensuráveis (somente dados reais)']
    ];
    var stepFields = {};
    body.appendChild(h('fieldset', { class: 'fieldset' }, h('legend', { text: 'Estudo de caso executivo' }),
      steps.map(function (s) {
        var ta = h('textarea', { class: 'textarea', rows: '3', placeholder: s[2] });
        ta.value = toLines(editing[s[0]]);
        stepFields[s[0]] = ta;
        return field(s[1], ta, 'Uma linha por item → vira lista com marcadores');
      })));

    // --- Métricas
    var metricsBox = h('div', { class: 'repeater' });
    function paintMetrics() {
      metricsBox.textContent = '';
      editing.metrics.forEach(function (m, i) {
        metricsBox.appendChild(h('div', { class: 'repeater__row' },
          bound(h('input', { class: 'input', value: m.value, placeholder: 'Valor (ex.: 166)', 'aria-label': 'Valor da métrica ' + (i + 1) }), m, 'value'),
          bound(h('input', { class: 'input', value: m.label, placeholder: 'Rótulo (ex.: Fluxos governados)', 'aria-label': 'Rótulo da métrica ' + (i + 1) }), m, 'label'),
          iconBtn('trash', 'Remover métrica', false, function () { editing.metrics.splice(i, 1); dirty = true; paintMetrics(); })));
      });
    }
    paintMetrics();
    body.appendChild(h('fieldset', { class: 'fieldset' }, h('legend', { text: 'Métricas do case' }), metricsBox,
      h('div', null, h('button', { class: 'btn btn--secondary btn--sm', type: 'button', onClick: function () { editing.metrics.push({ value: '', label: '' }); dirty = true; paintMetrics(); } }, JM.icon('plus'), 'Adicionar métrica'))));

    // --- Imagens
    var imagesBox = h('div', { class: 'repeater' });
    function paintImages() {
      imagesBox.textContent = '';
      if (!editing.images.length) imagesBox.appendChild(h('p', { class: 'field__hint', style: { margin: 0 }, text: 'Nenhuma imagem. A primeira imagem vira a capa do card de destaque.' }));
      editing.images.forEach(function (img, i) {
        var thumbSrc = JM.Render.imgSrc(img);
        var thumb = thumbSrc ? h('img', { src: thumbSrc, alt: '' }) : h('span', { class: 'img-fallback' }, JM.icon('image'));
        if (thumbSrc) thumb.addEventListener('error', function () { thumb.replaceWith(h('span', { class: 'img-fallback' }, JM.icon('image'))); }, { once: true });
        imagesBox.appendChild(h('div', { class: 'img-row' },
          h('button', { class: 'img-row__thumb', type: 'button', style: { padding: 0, border: 0, cursor: 'zoom-in' }, 'aria-label': 'Pré-visualizar imagem ' + (i + 1),
            onClick: function () { JM.Lightbox.open(editing.images, i, editing.title || 'Pré-visualização'); } }, thumb),
          h('div', { class: 'img-row__fields' },
            bound(h('input', { class: 'input', value: img.src, placeholder: 'assets/img/cases/arquivo.png ou https://…', 'aria-label': 'Caminho da imagem ' + (i + 1), spellcheck: 'false' }), img, 'src', function () { if (!img.preview) paintImagesSoon(); }),
            bound(h('input', { class: 'input', value: img.alt, placeholder: 'Texto alternativo (acessibilidade)', 'aria-label': 'Texto alternativo da imagem ' + (i + 1) }), img, 'alt'),
            bound(h('input', { class: 'input', value: img.caption, placeholder: 'Legenda', 'aria-label': 'Legenda da imagem ' + (i + 1) }), img, 'caption'),
            img.preview ? h('span', { class: 'field__hint', text: 'Pré-visualização local. Ao publicar, copie o arquivo original para o caminho acima.' }) : null),
          h('div', { class: 'img-row__actions' },
            iconBtn('up', 'Mover imagem para cima', i === 0, function () { move(editing.images, i, -1); paintImages(); }),
            iconBtn('down', 'Mover imagem para baixo', i === editing.images.length - 1, function () { move(editing.images, i, 1); paintImages(); }),
            iconBtn('trash', 'Remover imagem', false, function () { editing.images.splice(i, 1); dirty = true; paintImages(); }))));
      });
    }
    var paintTimer;
    function paintImagesSoon() { clearTimeout(paintTimer); paintTimer = setTimeout(paintImages, 700); }
    paintImages();

    var fileInput = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml', multiple: true, class: 'sr-only',
      onChange: function (e) { addFiles(e.target.files); e.target.value = ''; } });
    var drop = h('label', { class: 'dropzone' }, fileInput, JM.icon('upload'),
      h('span', null, h('strong', { text: 'Arraste prints e diagramas' }), ' ou clique para escolher'),
      h('span', { class: 'field__hint', text: 'PNG, JPG, WebP, GIF ou SVG · vários de uma vez' }));
    ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('is-over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('is-over'); }); });
    drop.addEventListener('drop', function (e) { if (e.dataTransfer) addFiles(e.dataTransfer.files); });

    function addFiles(files) {
      var list = Array.prototype.slice.call(files || []);
      var base = JM.slugify(fId.value || fTitle.value || 'case');
      list.forEach(function (file) {
        if (!/^image\//.test(file.type)) { JM.toast('"' + file.name + '" não é uma imagem.', 'error'); return; }
        readImage(file).then(function (dataUrl) {
          var name = file.name.replace(/\.[^.]+$/, '');
          var ext = (file.name.match(/\.[^.]+$/) || ['.png'])[0].toLowerCase();
          editing.images.push({ src: 'assets/img/cases/' + base + '-' + JM.slugify(name) + ext, alt: '', caption: name.replace(/[-_]+/g, ' '), preview: dataUrl });
          dirty = true;
          paintImages();
        }).catch(function () { JM.toast('Não foi possível ler "' + file.name + '".', 'error'); });
      });
    }

    body.appendChild(h('fieldset', { class: 'fieldset' }, h('legend', { text: 'Imagens (diagramas e prints higienizados)' }),
      drop, imagesBox,
      h('div', null, h('button', { class: 'btn btn--secondary btn--sm', type: 'button', onClick: function () { editing.images.push({ src: '', alt: '', caption: '' }); dirty = true; paintImages(); } }, JM.icon('plus'), 'Adicionar por caminho ou URL'))));

    // --- Links
    var linksBox = h('div', { class: 'repeater' });
    function paintLinks() {
      linksBox.textContent = '';
      editing.links.forEach(function (l, i) {
        var type = h('select', { class: 'select', 'aria-label': 'Tipo do link ' + (i + 1) }, JM.Store.linkTypes.map(function (t) {
          return h('option', { value: t, selected: t === l.type, text: LINK_LABELS[t] });
        }));
        type.addEventListener('change', function () { l.type = type.value; dirty = true; });
        var url = bound(h('input', { class: 'input', value: l.url, placeholder: 'https://…', 'aria-label': 'URL do link ' + (i + 1), spellcheck: 'false', inputmode: 'url' }), l, 'url');
        url.dataset.linkUrl = '1';
        linksBox.appendChild(h('div', { class: 'repeater__row repeater__row--links' },
          type,
          bound(h('input', { class: 'input', value: l.label, placeholder: 'Rótulo', 'aria-label': 'Rótulo do link ' + (i + 1) }), l, 'label'),
          url,
          iconBtn('trash', 'Remover link', false, function () { editing.links.splice(i, 1); dirty = true; paintLinks(); })));
      });
    }
    paintLinks();
    body.appendChild(h('fieldset', { class: 'fieldset' }, h('legend', { text: 'Links (GitHub, Colab, Docs…)' }), linksBox,
      h('div', null, h('button', { class: 'btn btn--secondary btn--sm', type: 'button', onClick: function () { editing.links.push({ type: 'github', label: '', url: '' }); dirty = true; paintLinks(); } }, JM.icon('plus'), 'Adicionar link'))));

    // --- Rodapé do drawer
    setFoot([
      h('button', { class: 'btn btn--ghost', type: 'button', onClick: function () {
        if (dirty && !window.confirm('Descartar as alterações deste case?')) return;
        showList();
      } }, 'Voltar'),
      h('button', { class: 'btn btn--primary', type: 'button', onClick: save }, JM.icon('check'), 'Salvar case')
    ]);
    setTimeout(function () { fTitle.focus(); }, 30);

    function save() {
      var title = fTitle.value.trim();
      if (!title) { fTitle.setAttribute('aria-invalid', 'true'); fTitle.focus(); JM.toast('Informe o título do case.', 'error'); return; }
      var id = JM.slugify(fId.value || title);
      var clash = work.projects.some(function (p, n) { return p.id === id && n !== editingIndex; });
      if (clash) { fId.setAttribute('aria-invalid', 'true'); fId.focus(); JM.toast('Já existe um case com o identificador "' + id + '".', 'error'); return; }
      var badUrl = null;
      body.querySelectorAll('[data-link-url]').forEach(function (inp) {
        var ok = !inp.value.trim() || JM.safeUrl(inp.value);
        inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok && !badUrl) badUrl = inp;
      });
      if (badUrl) { badUrl.focus(); JM.toast('Link inválido: use https://, mailto: ou um caminho relativo.', 'error'); return; }

      var p = {
        id: id, category: fCat.value, title: title, subtitle: fSubtitle.value.trim(), status: fStatus.value.trim(),
        year: fYear.value.trim(), featured: fFeatured.checked,
        tags: fTags.value.split(',').map(function (t) { return t.trim(); }).filter(Boolean),
        summary: fSummary.value.trim(),
        challenge: fromLines(stepFields.challenge.value), architecture: fromLines(stepFields.architecture.value),
        governance: fromLines(stepFields.governance.value), impact: fromLines(stepFields.impact.value),
        metrics: editing.metrics.filter(function (m) { return m.value.trim() || m.label.trim(); }),
        images: editing.images.filter(function (i) { return (i.src || '').trim() || i.preview; }),
        links: editing.links.filter(function (l) { return (l.url || '').trim(); })
      };
      if (editingIndex >= 0) work.projects[editingIndex] = p; else work.projects.push(p);
      if (!persist('Case salvo como rascunho. Exporte para publicar.')) return;
      dirty = false;
      showList();
    }
  }

  /* ---------- Helpers do formulário ------------------------------------- */
  function field(label, control, hint, cls) {
    return h('label', { class: 'field' + (cls ? ' ' + cls : '') },
      h('span', { class: 'field__label', text: label }), control, hint ? h('span', { class: 'field__hint', text: hint }) : null);
  }
  function bound(input, obj, key, after) {
    input.addEventListener('input', function () { obj[key] = input.value; dirty = true; if (after) after(); });
    return input;
  }
  function move(arr, i, dir) {
    var j = i + dir;
    if (j < 0 || j >= arr.length) return;
    var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    dirty = true;
  }

  /* Lê a imagem; fotos grandes são reduzidas só para o rascunho (o original continua seu) */
  function readImage(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = reject;
      reader.onload = function () {
        var dataUrl = reader.result;
        if (file.type === 'image/svg+xml' || file.type === 'image/gif' || file.size <= MAX_INLINE_BYTES) { resolve(dataUrl); return; }
        var im = new Image();
        im.onload = function () {
          var scale = Math.min(1, MAX_SIDE / Math.max(im.width, im.height));
          var c = document.createElement('canvas');
          c.width = Math.round(im.width * scale); c.height = Math.round(im.height * scale);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/webp', 0.86));
        };
        im.onerror = reject;
        im.src = dataUrl;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ---------- Atalhos ---------------------------------------------------- */
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
      e.preventDefault();
      if (drawer && !drawer.hidden) requestClose(); else open();
    }
  });

  JM.Admin = { open: open, close: close, exportFile: exportFile, confirmDiscard: confirmDiscard };
})();
