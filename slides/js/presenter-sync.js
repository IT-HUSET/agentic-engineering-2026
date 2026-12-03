// Reveal's speaker view syncs slides and fragments only. This replays a click
// or a handled key on an interactive slide element (a card that turns over, a
// figure region, the Studio slideshow) in the other window, so the audience
// sees what the speaker does in the current-slide preview and the other way
// round. The speaker view opens a window whose current-slide iframe loads this
// deck with `receiver` and `postMessageEvents=true`; that iframe introduces
// itself to the deck through the speaker window's opener, and the deck keeps
// it as a peer. The upcoming-slide iframe does not take part.
function ithPresenterSync(reveal) {
  const NAMESPACE = 'ith-presenter-sync';
  const params = new URLSearchParams(location.search);
  const isPreview = params.has('receiver') && params.get('postMessageEvents') === 'true';
  if (params.has('receiver') && !isPreview) return;
  const peers = new Set();
  let replaying = false;

  const slides = () => Array.from(document.querySelectorAll('.reveal .slides > section.ith'));
  const targetsOf = slide => Array.from(slide.querySelectorAll('[role="button"]'));

  function address(element) {
    // A key dispatched on the document has no element to look up from.
    const target = element instanceof Element && element.closest('[role="button"]');
    const slide = target && target.closest('.reveal .slides > section.ith');
    if (!slide) return null;
    return { slide: slides().indexOf(slide), target: targetsOf(slide).indexOf(target) };
  }

  function send(message) {
    const payload = JSON.stringify(Object.assign({ namespace: NAMESPACE }, message));
    if (isPreview) {
      const deck = window.parent && window.parent.opener;
      if (deck) deck.postMessage(payload, '*');
    } else {
      peers.forEach(peer => {
        if (peer.closed) peers.delete(peer);
        else peer.postMessage(payload, '*');
      });
    }
  }

  document.addEventListener('click', event => {
    if (replaying || reveal.isOverview()) return;
    const where = address(event.target);
    if (where) send({ type: 'click', where });
  }, true);

  // A key counts only when the element handled it. Others are Reveal's own
  // navigation, which the speaker view already syncs.
  document.addEventListener('keydown', event => {
    if (replaying || reveal.isOverview()) return;
    const where = address(event.target);
    if (!where) return;
    setTimeout(() => {
      if (event.defaultPrevented) send({ type: 'keydown', where, key: event.key });
    });
  }, true);

  window.addEventListener('message', event => {
    let data;
    try { data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data; } catch (e) { return; }
    if (!data || data.namespace !== NAMESPACE) return;
    // Any message from a preview (re)registers it, so a reloaded deck finds
    // the speaker view again at its first interaction there.
    if (!isPreview && event.source) peers.add(event.source);
    if (data.type === 'hello') return;
    if (data.type === 'toggle-controls') {
      if (!isPreview) toggleControls();
      return;
    }
    const slide = slides()[data.where.slide];
    const target = slide && targetsOf(slide)[data.where.target];
    if (!target) return;
    replaying = true;
    try {
      if (data.type === 'click') target.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      else target.dispatchEvent(new KeyboardEvent('keydown', { key: data.key, bubbles: true, cancelable: true }));
    } finally {
      replaying = false;
    }
  });

  // C shows or hides the navigation arrows. The speaker window passes its keys
  // to the current-slide preview, which hands the toggle on to the deck. The
  // arrows hide when the speaker view connects, since the speaker then
  // navigates from there.
  function toggleControls() { reveal.configure({ controls: !reveal.getConfig().controls }); }
  reveal.addKeyBinding({ keyCode: 67, key: 'C', description: 'Show or hide the navigation arrows' },
    () => isPreview ? send({ type: 'toggle-controls' }) : toggleControls());
  if (isPreview) {
    send({ type: 'hello' });
    return;
  }
  window.addEventListener('message', event => {
    let data;
    try { data = typeof event.data === 'string' ? JSON.parse(event.data) : event.data; } catch (e) { return; }
    if (data && data.namespace === 'reveal-notes' && data.type === 'connected') reveal.configure({ controls: false });
  });
}
