/* ==========================================================================
   lightbox.js — Modal de zoom com carrossel
   --------------------------------------------------------------------------
   API: JM.Lightbox.open(images, startIndex, title)
        images = [{ src, alt, caption, preview? }]
   Teclado: Esc fecha · ← → navega · Z alterna zoom · Home/End
   Mouse:   clique na imagem alterna zoom; arrastar move quando ampliada
   Toque:   deslizar para os lados troca de imagem
   ========================================================================== */
(function () {
  'use strict';

  var JM = window.JM;
  var h = JM.h;
  var root, stage, img, titleEl, counterEl, captionEl, thumbsEl, zoomBtn, openBtn;
  var images = [], index = 0, zoomed = false, lastFocus = null;

  function build() {
    if (root) return;
    titleEl = h('span', { class: 'lightbox__title', id: 'lightbox-title' });
    counterEl = h('span', { class: 'lightbox__counter', 'aria-live': 'polite' });
    zoomBtn = h('button', { class: 'btn btn--ghost btn--icon btn--sm', type: 'button', 'aria-label': 'Ampliar (Z)', title: 'Ampliar (Z)', onClick: toggleZoom }, JM.icon('zoomIn'));
    openBtn = h('a', { class: 'btn btn--ghost btn--icon btn--sm', target: '_blank', rel: 'noopener', 'aria-label': 'Abrir original em nova aba', title: 'Abrir original' }, JM.icon('external'));
    img = h('img', { class: 'lightbox__img', alt: '', draggable: 'false' });
    stage = h('div', { class: 'lightbox__stage' }, img);
    captionEl = h('p', { class: 'lightbox__caption' });
    thumbsEl = h('div', { class: 'lightbox__thumbs', role: 'group', 'aria-label': 'Miniaturas' });

    root = h('div', { class: 'lightbox', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'lightbox-title', hidden: true },
      h('div', { class: 'lightbox__bar' },
        titleEl, counterEl, zoomBtn, openBtn,
        h('button', { class: 'btn btn--ghost btn--icon btn--sm', type: 'button', 'aria-label': 'Fechar (Esc)', title: 'Fechar (Esc)', onClick: close }, JM.icon('x'))),
      stage,
      h('button', { class: 'lightbox__nav lightbox__nav--prev', type: 'button', 'aria-label': 'Imagem anterior', onClick: function () { go(index - 1); } }, JM.icon('chevL')),
      h('button', { class: 'lightbox__nav lightbox__nav--next', type: 'button', 'aria-label': 'Próxima imagem', onClick: function () { go(index + 1); } }, JM.icon('chevR')),
      h('div', { class: 'lightbox__foot' }, captionEl, thumbsEl));

    document.getElementById('overlay-root').appendChild(root);

    root.addEventListener('keydown', onKey);
    // Clique no fundo (fora da imagem) fecha
    stage.addEventListener('click', function (e) { if (e.target === stage && !zoomed && !moved) close(); });
    img.addEventListener('click', function (e) { if (!moved) toggleZoom(e); });
    img.addEventListener('error', function () {
      img.removeAttribute('src');
      captionEl.textContent = 'Imagem não encontrada: verifique o caminho "' + (images[index] && images[index].src) + '".';
    });
    bindPointer();
  }

  /* ---------- Arrastar (pan) quando ampliado / deslizar quando não ------- */
  var moved = false;
  function bindPointer() {
    var startX = 0, startY = 0, scrollL = 0, scrollT = 0, active = false;
    stage.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      active = true; moved = false;
      startX = e.clientX; startY = e.clientY;
      scrollL = stage.scrollLeft; scrollT = stage.scrollTop;
      if (zoomed) { stage.classList.add('is-panning'); stage.setPointerCapture(e.pointerId); }
    });
    stage.addEventListener('pointermove', function (e) {
      if (!active) return;
      var dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      if (zoomed) { stage.scrollLeft = scrollL - dx; stage.scrollTop = scrollT - dy; }
    });
    function end(e) {
      if (!active) return;
      active = false;
      stage.classList.remove('is-panning');
      var dx = e.clientX - startX;
      if (!zoomed && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(e.clientY - startY)) go(index + (dx < 0 ? 1 : -1));
      setTimeout(function () { moved = false; }, 0);
    }
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', function () { active = false; stage.classList.remove('is-panning'); });
  }

  function setZoom(on, clickEvent) {
    zoomed = on && !!img.getAttribute('src');
    stage.classList.toggle('is-zoomed', zoomed);
    zoomBtn.replaceChildren(JM.icon(zoomed ? 'zoomOut' : 'zoomIn'));
    zoomBtn.setAttribute('aria-label', zoomed ? 'Reduzir (Z)' : 'Ampliar (Z)');
    if (zoomed) {
      // Mostra em alta: o maior entre o tamanho natural e 2× o encaixe na tela
      var rect = stage.getBoundingClientRect();
      var natW = img.naturalWidth || rect.width, natH = img.naturalHeight || rect.height;
      var fit = Math.min(rect.width / natW, rect.height / natH, 1);
      var scale = Math.max(1, fit * 2);
      var w = Math.round(natW * scale);
      img.style.width = w + 'px';
      img.style.height = 'auto';
      // centraliza no ponto clicado (ou no centro)
      requestAnimationFrame(function () {
        var rx = 0.5, ry = 0.5;
        if (clickEvent && clickEvent.target === img) {
          var r = img.getBoundingClientRect();
          rx = (clickEvent.clientX - r.left) / r.width; ry = (clickEvent.clientY - r.top) / r.height;
        }
        stage.scrollLeft = Math.max(0, stage.scrollWidth * rx - rect.width / 2);
        stage.scrollTop = Math.max(0, stage.scrollHeight * ry - rect.height / 2);
      });
    } else {
      img.style.width = '';
      img.style.height = '';
      stage.scrollLeft = 0; stage.scrollTop = 0;
    }
  }
  function toggleZoom(e) { setZoom(!zoomed, e); }

  function go(i) {
    if (!images.length) return;
    index = (i + images.length) % images.length;
    setZoom(false);
    var item = images[index];
    var src = JM.Render.imgSrc(item);
    if (src) img.setAttribute('src', src); else img.removeAttribute('src');
    img.alt = item.alt || item.caption || '';
    captionEl.textContent = item.caption || item.alt || '';
    counterEl.textContent = (index + 1) + ' / ' + images.length;
    var canOpen = src && src.indexOf('data:') !== 0;
    openBtn.hidden = !canOpen;
    if (canOpen) openBtn.href = src;
    Array.prototype.forEach.call(thumbsEl.children, function (t, n) {
      t.setAttribute('aria-current', String(n === index));
      if (n === index && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', inline: 'center' });
    });
    // pré-carrega a próxima
    var next = images[(index + 1) % images.length];
    if (next) { var pre = new Image(); pre.src = JM.Render.imgSrc(next); }
  }

  function onKey(e) {
    if (e.key === 'Escape') { e.preventDefault(); if (zoomed) setZoom(false); else close(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(images.length - 1); }
    else if ((e.key === 'z' || e.key === 'Z') && !e.ctrlKey && !e.metaKey) { e.preventDefault(); toggleZoom(); }
    else JM.trapFocus(root, e);
  }

  function open(list, start, title) {
    build();
    images = (list || []).filter(function (i) { return JM.Render.imgSrc(i); });
    if (!images.length) { JM.toast('Este case ainda não tem imagens válidas.', 'error'); return; }
    lastFocus = document.activeElement;
    titleEl.textContent = title || '';
    root.setAttribute('data-single', String(images.length === 1));
    thumbsEl.textContent = '';
    images.forEach(function (item, n) {
      var t = h('img', { src: JM.Render.imgSrc(item), alt: '', loading: 'lazy' });
      t.addEventListener('error', function () { t.replaceWith(JM.icon('image')); }, { once: true });
      thumbsEl.appendChild(h('button', { class: 'lightbox__thumb', type: 'button', 'aria-label': 'Ver imagem ' + (n + 1) + (item.caption ? ': ' + item.caption : ''), onClick: function () { go(n); } }, t));
    });
    root.hidden = false;
    JM.lockScroll(true);
    void root.offsetWidth;
    root.classList.add('is-open');
    go(Math.min(Math.max(start || 0, 0), images.length - 1));
    root.querySelector('.lightbox__bar .btn:last-child').focus();
  }

  function close() {
    if (!root || root.hidden) return;
    setZoom(false);
    root.classList.remove('is-open');
    JM.lockScroll(false);
    setTimeout(function () { root.hidden = true; }, 200);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  JM.Lightbox = { open: open, close: close, isOpen: function () { return !!root && !root.hidden; } };
})();
