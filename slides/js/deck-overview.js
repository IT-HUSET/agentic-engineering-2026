/* IT-HUSET deck – slide-sorter overview.

   reveal's stock overview (ESC / O) lays every slide out in ONE horizontal
   row, so a 40-slide deck shows ~4 thumbs at a time and arrow keys are the
   only way through it. This re-transforms the very same sections – no clones,
   no fork of reveal – into a wrapping grid, adds wheel/trackpad scrolling and
   row-wise arrow keys, and turns ESC into a real slide picker.

   Load after Reveal.initialize(). The OVERVIEW CSS supplies the grid styling.

   How it stays in sync with reveal: reveal writes inline transforms on
   .slides (container pan + scale) and on each section (row position). We
   overwrite both, and a MutationObserver re-applies our grid whenever reveal
   rewrites them (slide change, resize, sync). takeRecords() after each write
   swallows our own mutations so the observer can't loop.

   One reveal constraint the CSS has to cover: inside the overview reveal
   hardcodes its view distance to 10 slides (config.viewDistance is ignored),
   so it hides the slides and slide-backgrounds further out. The OVERVIEW CSS
   forces both visible for the grid. A deck using data-background-image (these
   don't – colours only) would show the fallback colour on distant thumbs.

   Classic script, no modules – the deck must also run from file://. */
(function () {
  'use strict';

  if (typeof Reveal === 'undefined' || typeof Reveal.on !== 'function') return;

  var GAP = 150;                 // gutter between thumbs, in authored slide px
  var MIN_ROW_GAP = 24;          // room for the number at small scales, screen px
  var PAD = 40;                  // viewport margin around the grid, screen px
  var NUM_GAP = 5;               // slide number's offset below its thumb, screen px
  var TARGET_THUMB = 340;        // preferred thumb width, screen px
  var MAX_THUMB = 520;           // …but don't balloon a short deck
  var MIN_VIEWPORT = 200;        // below this the host isn't rendered yet

  var slidesEl = null;
  var geo = null;                // grid geometry, recomputed on every apply()
  var scroll = 0;                // screen px from the top of the grid
  var observer = null;
  var numbers = null;            // screen-space layer of slide numbers
  var frame = 0;
  var retries = 0;

  /* Measure the deck viewport, not the window: reveal lays out against the
     .reveal element, and window.inner* reads 0 in some hosts (hidden panes,
     embeds). A zero read means "not rendered yet" – defer instead of laying
     out a degenerate grid. */
  function viewport() {
    var el = document.querySelector('.reveal');
    return {
      w: (el && el.clientWidth) || window.innerWidth || 0,
      h: (el && el.clientHeight) || window.innerHeight || 0
    };
  }

  function ready(vp) {
    return vp.w >= MIN_VIEWPORT && vp.h >= MIN_VIEWPORT;
  }

  /* Retry on the next frame. rAF is paused while the page is hidden, so this
     resumes exactly when the deck becomes visible and costs nothing until. */
  function defer(fn) {
    if (frame || retries++ > 120) return;
    frame = requestAnimationFrame(function () {
      frame = 0;
      if (Reveal.isOverview()) fn();
    });
  }

  function measure(vp) {
    var size = Reveal.getComputedSlideSize();       // authored canvas (1920×1080)
    var secs = Reveal.getHorizontalSlides();
    var cols = Math.min(secs.length, Math.max(2, Math.round((vp.w - 2 * PAD) / TARGET_THUMB)));
    var rows = Math.ceil(secs.length / cols);
    var stepX = size.width + GAP;
    var gridW = cols * stepX - GAP;
    var scale = Math.min((vp.w - 2 * PAD) / gridW, MAX_THUMB / size.width);
    var stepY = size.height + Math.max(GAP, MIN_ROW_GAP / scale);
    var gridH = (rows - 1) * stepY + size.height;
    return {
      secs: secs, w: size.width, h: size.height,
      cols: cols, stepX: stepX, stepY: stepY, scale: scale, vh: vp.h,
      left: (vp.w - gridW * scale) / 2,
      maxScroll: Math.max(0, gridH * scale + 2 * PAD - vp.h)
    };
  }

  /* Lay the sections out as a grid and pan the container to `scroll`. */
  function apply() {
    var vp = viewport();
    if (!ready(vp)) { defer(apply); return; }
    retries = 0;

    geo = measure(vp);
    scroll = Math.max(0, Math.min(scroll, geo.maxScroll));

    // Reveal drops its 50% offsets at scale 1 (e.g. a 1920×1080 screen).
    // Read its layout position and account for scaling about the centre.
    var dx = geo.left - slidesEl.offsetLeft - geo.w * (1 - geo.scale) / 2;
    var dy = PAD - scroll - slidesEl.offsetTop - geo.h * (1 - geo.scale) / 2;
    slidesEl.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) scale(' + geo.scale + ')';

    var bgs = backgrounds();
    for (var i = 0; i < geo.secs.length; i++) {
      var t = 'translate3d(' + (i % geo.cols) * geo.stepX + 'px, ' +
              Math.floor(i / geo.cols) * geo.stepY + 'px, 0)';
      geo.secs[i].style.transform = t;
      if (bgs[i]) bgs[i].style.transform = t;   // backgrounds carry the slide colour
    }

    placeNumbers();
    if (observer) observer.takeRecords();        // ignore the writes we just made
  }

  /* Slide numbers. They belong in the gutter under each thumb, and a section
     clips to its 1920×1080 canvas (overflow:hidden), so they can't be authored
     inside one – they ride in a screen-space layer over .reveal instead, at a
     fixed 12px whatever the grid scale is. Same arithmetic apply() just used:
     the grid is centred horizontally and its top edge sits at PAD - scroll. */
  function placeNumbers() {
    if (!numbers) return;
    var top0 = PAD - scroll + geo.h * geo.scale + NUM_GAP;
    var current = Reveal.getIndices().h;
    var els = numbers.children;
    for (var i = 0; i < els.length; i++) {
      var top = top0 + Math.floor(i / geo.cols) * geo.stepY * geo.scale;
      // a label whose thumb has scrolled off the top would sit in the gutter
      // above the next row and read as that row's number – drop it instead
      els[i].hidden = top - NUM_GAP < 1;
      els[i].style.left = (geo.left + (i % geo.cols) * geo.stepX * geo.scale) + 'px';
      els[i].style.top = top + 'px';
      els[i].classList.toggle('is-current', i === current);
    }
  }

  function buildNumbers(count) {
    if (numbers && numbers.children.length === count) return;
    if (numbers) numbers.remove();
    numbers = document.createElement('div');
    numbers.className = 'ov-numbers';
    numbers.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < count; i++) {
      var el = document.createElement('div');
      el.className = 'ov-num';
      el.textContent = String(i + 1).padStart(2, '0');
      numbers.appendChild(el);
    }
    document.querySelector('.reveal').appendChild(numbers);
  }

  function backgrounds() {
    return document.querySelectorAll('.reveal .backgrounds > .slide-background');
  }

  /* Bring a slide into view: centred (on open) or minimally (on navigation). */
  function scrollToSlide(index, center) {
    var vp = viewport();
    if (!ready(vp)) {
      defer(function () { scrollToSlide(index, center); });
      return;
    }
    geo = measure(vp);
    var top = Math.floor(index / geo.cols) * geo.stepY * geo.scale;
    var thumb = geo.h * geo.scale;
    if (center) {
      scroll = top + thumb / 2 + PAD - geo.vh / 2;
    } else if (PAD - scroll + top < PAD) {
      scroll = top;
    } else if (PAD - scroll + top + thumb > geo.vh - PAD) {
      scroll = top + thumb + 2 * PAD - geo.vh;
    }
    apply();
  }

  function start() {
    slidesEl = document.querySelector('.reveal .slides');
    if (!slidesEl) return;
    if (!observer) {
      observer = new MutationObserver(function () {
        if (!Reveal.isOverview()) { stop(); return; }
        apply();
      });
    }
    observer.observe(slidesEl, { attributes: true, attributeFilter: ['style'], subtree: true });
    buildNumbers(Reveal.getHorizontalSlides().length);
    retries = 0;
    scrollToSlide(Reveal.getIndices().h, true);
  }

  function stop() {
    if (observer) observer.disconnect();
    if (numbers) { numbers.remove(); numbers = null; }
    geo = null;
    scroll = 0;
  }

  Reveal.on('overviewshown', start);
  Reveal.on('overviewhidden', stop);
  Reveal.on('slidechanged', function () {
    if (Reveal.isOverview()) scrollToSlide(Reveal.getIndices().h, false);
  });

  document.addEventListener('wheel', function (e) {
    if (!Reveal.isOverview() || !geo) return;
    e.preventDefault();
    var d = e.deltaY;
    if (e.deltaMode === 1) d *= 24;             // lines
    else if (e.deltaMode === 2) d *= geo.vh;    // pages
    scroll += d;
    apply();
  }, { passive: false });

  /* Up/Down move a whole row in the grid. Capture phase so reveal's own
     (no-op on a flat deck) vertical navigation never sees the key. */
  document.addEventListener('keydown', function (e) {
    if (!Reveal.isOverview() || !geo) return;
    if (e.keyCode !== 38 && e.keyCode !== 40) return;
    e.preventDefault();
    e.stopPropagation();
    var last = Reveal.getHorizontalSlides().length - 1;
    var next = Reveal.getIndices().h + (e.keyCode === 40 ? geo.cols : -geo.cols);
    Reveal.slide(Math.max(0, Math.min(last, next)));
  }, true);
})();
