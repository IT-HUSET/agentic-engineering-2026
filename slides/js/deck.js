/* Course deck behaviour – runs once reveal has turned the markdown into
   sections. The slide sources stay plain markdown; this turns them into
   IT-HUSET recipe slides (classes styled by ith-deck.css + deck-course.css):

   1. chrome     wordmark, counter and it-huset.se on every slide (playbook)
   2. roles      a plain slide becomes s-text on cream; "Principle: …" style
                 headings (i18n deck_roles) lift their prefix into the eyebrow,
                 other plain slides take the deck label; a trailing "(…)" in a
                 headline is set as a quiet aside
   3. loop       a paragraph of `step → step` code spans becomes .loop-strip
   4. cards      a slide whose only block list is 2–6 "**Term** – text" items
                 becomes the s-cards grid (the playbook's card recipe)
   5. fit        lowers --fit (body text only) until each slide fits 1080px;
                 slides that still overflow are reported in the console

   Classic script, no modules – the deck must also run from file://. */
(function () {
  'use strict';

  if (typeof Reveal === 'undefined') return;

  var CREAM = '#FBF8F3';
  var FIT_STEPS = [1, 0.94, 0.88, 0.82, 0.76, 0.7];

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function escapeRE(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  // ---- 2. roles -----------------------------------------------------------
  function classify(s, roles, label) {
    if (!s.classList.contains('ith')) {
      s.classList.add('ith', 's-text');
      s.setAttribute('data-background-color', CREAM);
    }
    if (s.classList.contains('s-text') || s.classList.contains('s-close')) s.classList.add('ith-prose');

    var h2 = s.querySelector(':scope > h2');
    if (!h2) return;
    var first = h2.firstChild;
    var hasEyebrow = h2.previousElementSibling && h2.previousElementSibling.classList.contains('eyebrow');
    if (!hasEyebrow && first && first.nodeType === 3) {
      for (var i = 0; i < roles.length; i++) {
        var m = first.nodeValue.match(new RegExp('^\\s*(' + escapeRE(roles[i]) + ')\\s*:\\s*', 'i'));
        if (!m) continue;
        var rest = first.nodeValue.slice(m[0].length);
        first.nodeValue = rest.charAt(0).toUpperCase() + rest.slice(1);
        h2.parentNode.insertBefore(el('p', 'eyebrow', m[1]), h2);
        hasEyebrow = true;
        break;
      }
    }
    if (!hasEyebrow && s.classList.contains('s-text') && label) {
      h2.parentNode.insertBefore(el('p', 'eyebrow', label), h2);
    }
    // "Bridge to F3 (Decide)" → aside for the parenthetical tail
    var last = h2.lastChild;
    if (last && last.nodeType === 3) {
      var p = last.nodeValue.match(/^([\s\S]*?\S)\s+(\([^()]+\))\s*$/);
      if (p) {
        last.nodeValue = p[1] + ' ';
        h2.appendChild(el('span', 'h-aside', p[2]));
      }
    }
  }

  // ---- 3. loop strip ------------------------------------------------------
  // A paragraph whose only text lives in code spans (some bolded = the
  // current step), joined by → or ->.
  var ARROW = /\s*(?:→|->)\s*/;
  function loopStrip(p) {
    var steps = [];
    var ok = true;
    p.childNodes.forEach(function (n) {
      if (n.nodeType === 3) {
        if (n.nodeValue.replace(/(?:→|->|\s)+/g, '') !== '') ok = false;
        return;
      }
      var code = n.nodeName === 'CODE' ? n : (n.nodeName === 'STRONG' && n.children.length === 1 && n.firstElementChild.nodeName === 'CODE' && n.textContent === n.firstElementChild.textContent ? n.firstElementChild : null);
      if (!code) { ok = false; return; }
      code.textContent.split(ARROW).forEach(function (t) {
        t = t.trim();
        if (t) steps.push({ text: t, current: n.nodeName === 'STRONG' });
      });
    });
    if (!ok || steps.length < 3 || !ARROW.test(p.textContent)) return;
    var ol = el('ol', 'loop-strip');
    steps.forEach(function (st) {
      var li = el('li', st.current ? 'is-current' : (st.text === '…' ? 'is-faint' : ''), st.text);
      ol.appendChild(li);
    });
    p.replaceWith(ol);
  }

  // ---- 4. cards -----------------------------------------------------------
  function startsWithStrong(li) {
    var n = li.firstChild;
    while (n && n.nodeType === 3 && !n.nodeValue.trim()) n = n.nextSibling;
    if (n && n.nodeName === 'P') { // loose list: <li><p><strong>…
      li.innerHTML = n.innerHTML + Array.prototype.slice.call(li.childNodes, 1).map(function (x) { return x.outerHTML || x.textContent; }).join('');
      n = li.firstChild;
    }
    return n && n.nodeName === 'STRONG';
  }

  function cards(s) {
    if (!s.classList.contains('s-text') || s.classList.contains('s-tool')) return;
    var blocks = Array.prototype.filter.call(s.children, function (c) {
      return !/^(H2|P|ASIDE)$/.test(c.nodeName);
    });
    if (blocks.length !== 1 || !/^(UL|OL)$/.test(blocks[0].nodeName)) return;
    var list = blocks[0];
    var items = Array.prototype.filter.call(list.children, function (c) { return c.nodeName === 'LI'; });
    if (items.length < 2 || items.length > 6) return;
    if (list.querySelector('input[type="checkbox"]')) return;
    if (!items.every(startsWithStrong)) return;
    items.forEach(function (li) {
      var t = li.firstChild.nextSibling; // text after the title: drop the "–" / ":" joint
      if (t && t.nodeType === 3) t.nodeValue = t.nodeValue.replace(/^\s*[–—:-]\s*/, ' ');
    });
    s.classList.remove('s-text', 'ith-prose');
    s.classList.add('s-cards');
    if (items.length <= 3) s.classList.add('large');
    else if (items.length >= 5) s.classList.add('cols-3');
  }

  // ---- chapter: move the markdown into the s-ghost right column -----------
  function chapter(s) {
    if (!s.classList.contains('s-chapter') || s.querySelector(':scope > .right')) return;
    var right = el('div', 'right ith-prose');
    Array.prototype.slice.call(s.children).forEach(function (c) {
      if (!c.classList.contains('left') && c.nodeName !== 'ASIDE') right.appendChild(c);
    });
    s.appendChild(right);
  }

  // ---- 1. chrome ----------------------------------------------------------
  function chrome(s, i, total, logos) {
    if (!s.querySelector(':scope > .wordmark')) {
      var img = el('img', 'wordmark');
      img.src = s.classList.contains('forest') ? logos.white : logos.black;
      img.alt = 'IT-HUSET';
      img.height = 36;
      s.insertBefore(img, s.firstChild);
    }
    var bare = s.classList.contains('s-title') || s.classList.contains('s-quote') || s.classList.contains('s-close');
    if (!bare && !s.querySelector(':scope > .counter')) {
      var pad = function (n) { return String(n).padStart(2, '0'); };
      s.appendChild(el('div', 'counter', pad(i + 1) + ' / ' + pad(total)));
      s.appendChild(el('div', 'url', 'it-huset.se'));
    }
  }

  // ---- 5. fit -------------------------------------------------------------
  function overflows(s) {
    var cs = getComputedStyle(s);
    var avail = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    var top = Infinity, bottom = -Infinity;
    Array.prototype.forEach.call(s.querySelectorAll(':scope > *, :scope > .right > *'), function (c) {
      if (c.classList.contains('right') || c.nodeName === 'ASIDE') return;
      var pos = getComputedStyle(c).position;
      if (pos === 'absolute' || pos === 'fixed') return;
      var r = c.getBoundingClientRect();
      if (!r.height) return;
      top = Math.min(top, r.top);
      bottom = Math.max(bottom, r.bottom);
    });
    if (bottom === -Infinity) return false;
    // code cards don't wrap: a line wider than the card is clipped
    var wide = Array.prototype.some.call(s.querySelectorAll('pre > code, table'), function (c) {
      return c.scrollWidth > c.clientWidth + 1;
    });
    if (wide) return true;
    // measured in screen px; the canvas is scaled, so compare in canvas px
    var scale = s.getBoundingClientRect().height / s.offsetHeight || 1;
    return (bottom - top) / scale > avail + 1;
  }

  function fit(s) {
    s.classList.add('measuring');
    var step = 0;
    s.style.removeProperty('--fit');
    while (overflows(s) && step < FIT_STEPS.length - 1) {
      step++;
      s.style.setProperty('--fit', FIT_STEPS[step]);
    }
    var over = overflows(s);
    s.classList.remove('measuring');
    return over;
  }

  function fitAll(sections) {
    var bad = [];
    sections.forEach(function (s, i) {
      if (fit(s)) {
        var h = s.querySelector('h2, h1');
        bad.push((i + 1) + ': ' + (h ? h.textContent.trim() : '(untitled)'));
      }
    });
    window.deckOverflow = bad; // read by tooling; empty when every slide fits
    if (bad.length) console.warn('[deck] slides overflow the 1080px canvas:\n  ' + bad.join('\n  '));
  }

  function run() {
    var root = document.querySelector('.reveal');
    var roles = (root.getAttribute('data-roles') || '').split('|').filter(Boolean);
    var label = root.getAttribute('data-label') || '';
    var logos = {
      black: document.getElementById('logo-black').src,
      white: document.getElementById('logo-white').src,
    };
    var sections = Array.prototype.slice.call(document.querySelectorAll('.reveal .slides > section'));
    sections.forEach(function (s, i) {
      classify(s, roles, label);
      Array.prototype.forEach.call(s.querySelectorAll(':scope > p'), loopStrip);
      cards(s);
      chapter(s);
      chrome(s, i, sections.length, logos);
    });
    Reveal.sync(); // pick up the data-background-color set on plain slides
    var go = function () { fitAll(sections); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();
  }

  if (Reveal.isReady()) run(); else Reveal.on('ready', run);
})();
