// Agentic Engineering Playbook – editorial page behaviour.
// Initialises Mermaid (IT-HUSET palette resolved from CSS variables), builds a
// TOC with scroll-spy from the prose headings, and wires the click-to-enlarge
// lightbox over figure cards rendered server-side by Hugo's mermaid render hook.
//
// CLASSIC script (not an ES module) so the site works opened from disk via
// file:// (ES module imports need CORS, which file:// can't perform). Mermaid
// is loaded by a separate classic <script> in head.html as window.mermaid.

/* global mermaid */
(async () => {
  const cs = getComputedStyle(document.body);
  const cssVar = (name, fallback) => (cs.getPropertyValue(name).trim() || fallback);
  const cream   = cssVar('--bg-1', '#FBF8F3');
  const card    = cssVar('--bg-2', '#FFFFFF');
  const subtle  = cssVar('--bg-3', '#F5F0E7');
  const ink     = cssVar('--fg-1', '#1A140E');
  const ink2    = cssVar('--fg-2', '#5E564C');
  const line    = cssVar('--line-strong', 'rgba(26,20,14,0.18)');
  const forest  = cssVar('--itg-green-500', '#3E6E48');
  const rust    = cssVar('--itg-rust-500', '#C46326');
  const sage    = cssVar('--itg-sage-200', '#C9D9C2');

  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'base',
      securityLevel: 'loose',
      themeVariables: {
        background: cream,
        primaryColor: card,
        primaryTextColor: ink,
        primaryBorderColor: forest,
        lineColor: ink2,
        secondaryColor: subtle,
        tertiaryColor: sage,
        mainBkg: card,
        textColor: ink,
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: '14px',
        clusterBkg: subtle,
        clusterBorder: line,
        titleColor: ink,
        edgeLabelBackground: cream,
        actorBkg: card,
        actorBorder: forest,
        actorTextColor: ink,
        signalColor: ink,
        signalTextColor: ink,
        noteBkgColor: '#FBF3ED',
        noteBorderColor: rust,
        noteTextColor: ink,
        altBackground: subtle,
      },
      flowchart: { htmlLabels: true, curve: 'basis', nodeSpacing: 50, rankSpacing: 55, padding: 12, useMaxWidth: true },
      sequence: { actorMargin: 50, useMaxWidth: true,
                  noteFontFamily: 'Inter, system-ui, sans-serif', actorFontFamily: 'Inter, system-ui, sans-serif' },
    });

    const mermaidNodes = document.querySelectorAll('.figure-inner.mermaid');
    if (mermaidNodes.length) {
      try { await mermaid.run({ nodes: mermaidNodes }); }
      catch (err) { console.error('Mermaid render error:', err); }
    }
  }

  // -- TOC: build from h2/h3 in the prose column, with scroll-spy + smooth scroll --
  const mainContent = document.querySelector('main.prose');
  const tocList = document.getElementById('toc-list');
  if (mainContent && tocList) {
    const used = new Set();
    const slugify = (s) => {
      const base = s.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
      let id = base || 'section', i = 2;
      while (used.has(id)) { id = base + '-' + i++; }
      used.add(id);
      return id;
    };
    mainContent.querySelectorAll('h2, h3').forEach((h) => {
      if (h.id) used.add(h.id); else h.id = slugify(h.textContent.trim());
    });

    // Chapters (h2) as top-level rows – numbered ones get a mono numeral and a
    // label truncated at the first colon ("6. The workflow: Specify → …" →
    // "06 The workflow").
    //
    // h3s nest inside their chapter and only show while that chapter is active
    // (accordion) – but only on documents whose h2s are *unnumbered sections*
    // (the Evidence Base, whose h3s are its index; The Rhythm's eight
    // sections). A numbered-chapter document navigates by chapter: its h3s are
    // points inside an argument, they're spread unevenly (10 of the playbook's
    // 17 chapter rows have none, §11 has seven), and the accordion made the
    // sidebar grow and shrink by up to ~170px as you scrolled past them. Same
    // "does this document have chapters" test as single.html's meta line.
    const chapters = [...mainContent.querySelectorAll('h2')];
    const subsEnabled = !chapters.some((h) => /^\d+\.\s/.test(h.textContent.trim()));
    const chapterOf = new Map(); // heading id → its chapter <li>
    let currentLi = null;
    let currentSubs = null;
    // Part dividers ({{< part >}}) interleave with the chapters and become
    // non-link group labels, so the 15-chapter list scans as four clusters.
    mainContent.querySelectorAll('.part-divider, h2, h3').forEach((h) => {
      if (h.classList.contains('part-divider')) {
        const li = document.createElement('li');
        li.className = 'toc-part';
        const kicker = h.querySelector('.part-kicker');
        const title = h.querySelector('.part-title');
        if (kicker) {
          const k = document.createElement('span');
          k.className = 'toc-part-num';
          k.textContent = kicker.textContent.trim();
          li.appendChild(k);
        }
        li.appendChild(document.createTextNode(title ? title.textContent.trim() : ''));
        tocList.appendChild(li);
        return;
      }
      if (h.tagName === 'H3' && !subsEnabled) return;
      const full = h.textContent.trim();
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + h.id;
      if (h.tagName === 'H2') {
        const m = full.match(/^(\d+)\.\s*(.*)$/);
        if (m) {
          const num = document.createElement('span');
          num.className = 'toc-num';
          num.textContent = m[1].padStart(2, '0');
          a.appendChild(num);
        }
        a.appendChild(document.createTextNode((m ? m[2] : full).split(':')[0].trim()));
        li.appendChild(a);
        if (subsEnabled) {
          currentSubs = document.createElement('ol');
          currentSubs.className = 'toc-subs';
          const wrap = document.createElement('div');
          wrap.className = 'toc-subwrap';
          wrap.appendChild(currentSubs);
          li.appendChild(wrap);
        }
        tocList.appendChild(li);
        currentLi = li;
        chapterOf.set(h.id, li);
      } else {
        a.textContent = full;
        li.appendChild(a);
        (currentSubs || tocList).appendChild(li);
        if (currentLi) chapterOf.set(h.id, currentLi);
      }
    });

    // Scroll-spy: the current section is the last heading at or above the
    // reading line (~140px below the viewport top). A plain scroll handler
    // (rAF-throttled) rather than an IntersectionObserver band, so anchor
    // jumps and fast scrolling always land on a definite section – the
    // accordion depends on it.
    const tocLinks = new Map();
    document.querySelectorAll('.toc a').forEach((a) => tocLinks.set(a.getAttribute('href').slice(1), a));
    // The chapter list outgrows the viewport on a laptop-height screen, so the
    // aside scrolls on its own. Flag which edges have content past them, so the
    // .toc-edge fades show only where the clip actually cuts a row. Deliberately
    // NOT scrolling the list to follow the active chapter: tried, and a sidebar
    // that jumps on every chapter boundary while you scroll reads as broken.
    const aside = document.querySelector('.doc-aside');
    const updateEdges = () => {
      const over = aside.scrollHeight - aside.clientHeight;
      aside.classList.toggle('is-scrolled', aside.scrollTop > 2);
      aside.classList.toggle('has-more', over > 2 && aside.scrollTop < over - 2);
    };
    const setActive = (id) => {
      tocLinks.forEach((a, key) => a.classList.toggle('active', key === id));
      const chapter = chapterOf.get(id);
      tocList.querySelectorAll(':scope > li').forEach((li) => li.classList.toggle('open', li === chapter));
    };
    aside.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges, { passive: true });
    // The list's height settles after this runs (webfonts, zoom, the accordion
    // on the section-navigated documents), and nothing else would fire then.
    new ResizeObserver(updateEdges).observe(document.querySelector('.toc-drawer'));
    updateEdges();
    // Without sub-rows there is nothing for an h3 to light up, so the spy runs
    // over chapters only and the current chapter stays lit inside it.
    const headings = subsEnabled ? [...mainContent.querySelectorAll('h2, h3')] : chapters;
    let spyQueued = false;
    let spyMutedUntil = 0; // anchor clicks mute the spy while smooth scroll animates
    const spy = () => {
      spyQueued = false;
      if (Date.now() < spyMutedUntil) return;
      let id = headings.length ? headings[0].id : null;
      for (const h of headings) {
        if (h.getBoundingClientRect().top <= 140) id = h.id; else break;
      }
      if (id) setActive(id);
    };
    document.addEventListener('scroll', () => {
      if (!spyQueued) { spyQueued = true; requestAnimationFrame(spy); }
    }, { passive: true });
    spy();

    // Every in-page anchor (TOC, chapter map, inline links): pin the target
    // as active immediately, then mute the spy so the smooth scroll doesn't
    // cascade the accordion through every chapter it passes.
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = decodeURIComponent(a.getAttribute('href').slice(1));
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      spyMutedUntil = Date.now() + 1200;
      if (tocLinks.has(id)) setActive(id);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#' + id);
    });
  }

  // -- Reading progress bar (doc pages only; the span exists via nav.html) --
  const progressBar = document.getElementById('read-progress-bar');
  if (progressBar) {
    const setProgress = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      progressBar.style.width = max > 0 ? `${Math.min(100, (window.scrollY / max) * 100)}%` : '0';
    };
    document.addEventListener('scroll', setProgress, { passive: true });
    window.addEventListener('resize', setProgress, { passive: true });
    setProgress();
  }

  // -- Phone header: the document links are a sideways-scrolling strip below
  //    640px (editorial.css). Start it on the current document so the active
  //    link isn't off-screen; scrollLeft, not scrollIntoView, so the page's
  //    own scroll position is never touched. No-op when nothing overflows. --
  const activeNav = document.querySelector('.nav-links a.active');
  const navStrip = activeNav && activeNav.parentElement;
  if (navStrip && navStrip.scrollWidth > navStrip.clientWidth) {
    const left = activeNav.getBoundingClientRect().left - navStrip.getBoundingClientRect().left + navStrip.scrollLeft;
    navStrip.scrollLeft = Math.max(0, left - (navStrip.clientWidth - activeNav.offsetWidth) / 2);
  }

  // -- Mobile TOC drawer: starts closed below the sidebar breakpoint --
  const tocDrawer = document.querySelector('.toc-drawer');
  if (tocDrawer && window.matchMedia('(max-width: 900px)').matches) {
    tocDrawer.removeAttribute('open');
  }

  // -- Fold cards: "Expand all" toggle + auto-open for printing --
  const folds = document.querySelectorAll('details.fold');
  const foldToggle = document.getElementById('fold-toggle');
  if (folds.length && foldToggle) {
    foldToggle.hidden = false;
    foldToggle.addEventListener('click', () => {
      const expand = [...folds].some((f) => !f.open);
      folds.forEach((f) => { f.open = expand; });
      // Labels come from data-* on the button (single.html renders them through
      // i18n) so this stays language-agnostic; the English strings are fallbacks.
      const labelExpand = foldToggle.dataset.expand || 'Expand all detail';
      const labelCollapse = foldToggle.dataset.collapse || 'Collapse all detail';
      foldToggle.textContent = expand ? labelCollapse : labelExpand;
    });
  }
  if (folds.length) {
    let openBeforePrint = null;
    window.addEventListener('beforeprint', () => {
      openBeforePrint = [...folds].map((f) => f.open);
      folds.forEach((f) => { f.open = true; });
    });
    window.addEventListener('afterprint', () => {
      if (openBeforePrint) folds.forEach((f, i) => { f.open = openBeforePrint[i]; });
      openBeforePrint = null;
    });
  }

  // -- Interactive figures: SVG [data-hotspot] regions drive the detail panel --
  document.querySelectorAll('.figure-x').forEach((fig) => {
    const hotspots = [...fig.querySelectorAll('.figure-inner [data-hotspot]')];
    const details = [...fig.querySelectorAll('.figx-detail')];
    if (!hotspots.length || !details.length) return;
    const select = (key) => {
      hotspots.forEach((h) => {
        const selected = h.getAttribute('data-hotspot') === key;
        h.classList.toggle('sel', selected);
        h.setAttribute('aria-pressed', String(selected));
      });
      details.forEach((d) => d.classList.toggle('active', d.getAttribute('data-key') === key));
    };
    hotspots.forEach((h) => {
      h.setAttribute('tabindex', '0');
      h.setAttribute('role', 'button');
      // stopPropagation: a hotspot click selects, it must not bubble to the
      // figure's lightbox-zoom handler.
      h.addEventListener('click', (e) => { e.stopPropagation(); select(h.getAttribute('data-hotspot')); });
      h.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); select(h.getAttribute('data-hotspot')); }
      });
    });
    const panel = fig.querySelector('.figx-panel');
    if (panel) panel.addEventListener('click', (e) => e.stopPropagation());
    select(hotspots[0].getAttribute('data-hotspot'));
  });

  // -- Sidenote rail (≥1480px): each lens callout is absolutely positioned in
  // the rail beside the element it follows in the source; consecutive notes
  // stack without overlapping. Below the breakpoint the callouts are static
  // and the inline top is cleared.
  const railNotes = [...document.querySelectorAll('main.prose .lens')];
  const railQuery = window.matchMedia('(min-width: 1480px)');
  const layoutRail = () => {
    if (!railNotes.length) return;
    const prose = document.querySelector('main.prose');
    if (!railQuery.matches) { railNotes.forEach((n) => { n.style.top = ''; }); return; }
    const proseTop = prose.getBoundingClientRect().top;
    let lastBottom = -Infinity;
    railNotes.forEach((n) => {
      // Anchor to the nearest previous in-flow (non-lens) sibling.
      let anchor = n.previousElementSibling;
      while (anchor && anchor.classList.contains('lens')) anchor = anchor.previousElementSibling;
      const y = Math.max(anchor ? anchor.getBoundingClientRect().top - proseTop : 0, lastBottom + 14);
      n.style.top = y + 'px';
      lastBottom = y + n.offsetHeight;
    });
  };
  if (railNotes.length) {
    layoutRail();
    window.addEventListener('load', layoutRail);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutRail);
    window.addEventListener('resize', layoutRail, { passive: true });
    // Folds opening/closing move the anchors; 'toggle' doesn't bubble, so capture.
    document.addEventListener('toggle', layoutRail, true);
    railQuery.addEventListener('change', layoutRail);
  }

  // -- Lightbox: click any .figure to open its artwork at readable scale --
  const lb = document.getElementById('lightbox');
  const lbContent = document.getElementById('lb-content');
  const lbTitle = document.getElementById('lb-title');
  const lbClose = document.getElementById('lb-close');
  const lbFrame = document.getElementById('lb-frame');
  if (lb && lbContent && lbClose && lbFrame) {
    let activeFigure = null;
    let cleanupTimer = null;
    function configureRaster(artwork, clone) {
      const fitsLarger = artwork.naturalHeight > 0
        && window.innerHeight * 0.8 * (artwork.naturalWidth / artwork.naturalHeight) > artwork.getBoundingClientRect().width;
      clone.style.maxHeight = fitsLarger ? '80vh' : 'none';
      lbFrame.tabIndex = fitsLarger ? -1 : 0;
      if (fitsLarger && document.activeElement === lbFrame) lbClose.focus({ preventScroll: true });
    }
    function openFigure(figure) {
      const artwork = figure.querySelector('.figure-inner > svg, .figure-inner > img');
      if (!artwork) return;
      if (cleanupTimer !== null) {
        clearTimeout(cleanupTimer);
        cleanupTimer = null;
      }
      const clone = artwork.cloneNode(true);
      const isSvg = clone.tagName.toLowerCase() === 'svg';
      clone.removeAttribute('width');
      clone.removeAttribute('height');
      clone.removeAttribute('loading');
      clone.style.maxWidth = isSvg ? 'calc(92vw - 5rem)' : 'calc(100vw - 1rem)';
      clone.style.maxHeight = '80vh';
      lbFrame.tabIndex = -1;
      clone.style.width = 'auto';
      clone.style.height = 'auto';
      clone.style.display = 'block';
      if (isSvg) {
        // Cap SVG width to the frame's content area while preserving its
        // viewBox ratio, so wide diagrams do not clip at the right edge.
        clone.style.width = 'min(calc(92vw - 5rem), calc(80vh * (var(--vb-ratio, 1.6))))';
        const vb = clone.getAttribute('viewBox');
        if (vb) {
          const parts = vb.split(/\s+/).map(Number);
          if (parts.length === 4 && parts[3] > 0) clone.style.setProperty('--vb-ratio', String(parts[2] / parts[3]));
        }
      }
      if (!isSvg) configureRaster(artwork, clone);
      lbContent.innerHTML = '';
      lbContent.appendChild(clone);
      const lightboxTitle = figure.dataset.lightboxTitle;
      const idx = figure.dataset.figureIndex || '';
      lbTitle.textContent = lightboxTitle !== undefined
        ? lightboxTitle
        : (idx ? `FIG ${String(idx).padStart(2, '0')}` : 'FIGURE');
      activeFigure = figure;
      lb.classList.toggle('lightbox-raster', !isSvg);
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lb-open');
      lbClose.focus({ preventScroll: true });
    }
    function closeFigure() {
      const returnFocus = activeFigure;
      activeFigure = null;
      lb.classList.remove('open');
      lb.classList.remove('lightbox-raster');
      lb.setAttribute('aria-hidden', 'true');
      lbFrame.tabIndex = -1;
      document.body.classList.remove('lb-open');
      cleanupTimer = setTimeout(() => {
        if (!lb.classList.contains('open')) lbContent.innerHTML = '';
        cleanupTimer = null;
      }, 200);
      if (returnFocus && returnFocus.isConnected) returnFocus.focus({ preventScroll: true });
    }
    document.querySelectorAll('.figure').forEach((fig) => {
      fig.addEventListener('click', () => openFigure(fig));
      fig.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFigure(fig); }
      });
    });
    lbClose.addEventListener('click', closeFigure);
    lb.addEventListener('click', (e) => { if (e.target === lb) closeFigure(); });
    window.addEventListener('resize', () => {
      if (!lb.classList.contains('open') || !lb.classList.contains('lightbox-raster') || !activeFigure) return;
      const artwork = activeFigure.querySelector('.figure-inner > img');
      const clone = lbContent.querySelector('img');
      if (artwork && clone) configureRaster(artwork, clone);
    });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeFigure();
      if (e.key === 'Tab') {
        e.preventDefault();
        if (lbFrame.tabIndex === 0) {
          const next = document.activeElement === lbClose ? lbFrame : lbClose;
          next.focus();
        } else {
          lbClose.focus();
        }
      }
    });
  }

  // -- Command cards: per-row copy button (commands render hook) --
  // navigator.clipboard is undefined off https (the file:// build), so fall
  // back to a hidden textarea + execCommand there.
  function copyFallback(text) {
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      ok ? resolve() : reject(new Error('copy failed'));
    });
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => copyFallback(text));
    }
    return copyFallback(text);
  }
  document.querySelectorAll('.cmdlist-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(btn.dataset.copy || '').then(() => {
        btn.textContent = btn.dataset.done || 'Copied';
        btn.classList.add('is-done');
        clearTimeout(btn._t);
        btn._t = setTimeout(() => { btn.textContent = btn.dataset.label || 'Copy'; btn.classList.remove('is-done'); }, 1800);
      }).catch(() => {});
    });
  });
})();
