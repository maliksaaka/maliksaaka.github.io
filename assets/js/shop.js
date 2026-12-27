// Renders the guides shop (grid and detail views) from window.SHOP_CONFIG and handles Buy clicks.
// Markup uses sk-* classes. Each site styles them in its own CSS.
window.ShopKit = (function () {
  var C = window.SHOP_CONFIG || { products: [] };
  var PREVIEW_NOTE = 'Preview only. Checkout is not connected yet.';
  var INTRO = 'Guides for running Claude and Grok Bot together.';
  var CONTENTS = {
    'guide-1': [
      ['Quick Welcome', '02'],
      ['Why run both Claude and Grok Bot', '03'],
      ['The hub-and-spoke setup', '08'],
      ['Build your 4 core agents', '15'],
      ['Routines that run while you sleep', '20'],
      ['Managing usage like a pro', '25'],
      ['The copy-paste agent setup pack', '29'],
      ['Closing, what to set up next', '38']
    ],
    'guide-2': [
      ['Quick Welcome', '02'],
      ['Why most AI content sounds the same', '03'],
      ['Build your voice bible in Claude', '05'],
      ['Research and listening with Grok Bot', '10'],
      ['The draft studio', '15'],
      ['The anti-slop QA checklist and approval gate', '19'],
      ['The channel queue and publishing routines', '23'],
      ['The copy-paste content setup pack', '26'],
      ['Closing, what to set up next', '37']
    ],
    'guide-3': [
      ['Quick Welcome', '02'],
      ['What you can realistically ship', '03'],
      ['Write the spec before touching code', '05'],
      ['Build with Claude Code', '08'],
      ['Connect the tools', '12'],
      ['Preview, QA and ship', '15'],
      ['Keep it running with Grok Bot', '18'],
      ['The copy-paste build setup pack', '21'],
      ['Closing, what to set up next', '25']
    ],
    'guide-4': [
      ['Quick Welcome', '02'],
      ['Why usage runs out', '03'],
      ['Choose the right tiers', '05'],
      ['Routing rules', '08'],
      ['Context and rate-limit hygiene', '11'],
      ['Routines that do not drain your quota', '14'],
      ['The cost-control audit', '17'],
      ['The copy-paste usage setup pack', '20'],
      ['Closing, what to set up next', '24']
    ],
    'guide-5': [
      ['Quick Welcome', '02'],
      ['Voice-to-chat direction', '04'],
      ['Two-model adversarial QC', '06'],
      ['Agent-to-agent handoffs in shared rooms', '08'],
      ['The single-artifact brief', '10'],
      ['Screenshot-before-ship gatekeeping', '12'],
      ['Hard compute freezes to protect usage', '14'],
      ['Deleting outdated styles across every agent', '16'],
      ['Mechanical anti-tell copy bans', '17'],
      ['Inbox triage and orderly email', '20'],
      ['Desktop and local folder cleanup', '22'],
      ['External hard drive indexing', '23'],
      ['Google Drive setup and maintenance', '25'],
      ['The copy-paste setup pack', '27'],
      ['Closing, what to set up next', '31']
    ]
  };
  // Detail copy per guide. Written from each guide's own welcome text and contents. {n} is the page count from SHOP_CONFIG.
  var COPY = {
    'guide-1': {
      works: 'Claude and Grok Bot',
      d1: 'Build one main agent in Claude and Grok Bot that acts as your chief of staff. Connect it to your inbox, calendar, notes and finance data, put four specialized agents under it, then schedule routines for morning inbox triage, calendar conflict checks and a Sunday weekly reset.',
      d2: '{n} pages with annotated screen guides for Claude and Grok Bot, a chapter on managing your usage, and a copy-paste setup pack of agent prompts, standing rules and Claude Project instructions. Every agent starts read-only or draft-only, so nothing sends or pays without your approval. No coding needed.',
      shots: [['page-claude-project.webp', 'Guide page showing a Claude Project setup screen with annotations'], ['page-grok-bot-agent.webp', 'Guide page showing a Grok Bot agent setup screen with annotations']]
    },
    'guide-2': {
      works: 'Claude and Grok Bot',
      d1: 'Replace the blank-chat habit with a content system that sounds like you. Write a voice bible in a Claude Project, add Grok Bot research and listening agents that save sources you can check, then follow a repeatable path from brief to outline to long piece to versions for each channel.',
      d2: '{n} pages with annotated screen guides for Claude and Grok Bot, an anti-slop QA checklist with a voice-QA prompt, a channel queue with publishing routines, and a copy-paste setup pack that includes a voice bible template. Nothing posts until you approve it. No coding needed.',
      shots: [['page-g2-voice-bible.webp', 'Guide page showing a Claude Project voice bible screen with annotations'], ['page-g2-voice-qa.webp', 'Guide page showing a voice-QA report screen and the approval gate']]
    },
    'guide-3': {
      works: 'Claude Code and Grok Bot',
      d1: 'Spec, build, preview and ship real websites, landing pages and simple digital products without a development team. Write a one-page spec before any code exists, have Claude Code build in small steps and show you every change, connect only the tools the project needs, then preview, run a checklist and publish.',
      d2: '{n} pages with annotated screen guides for Claude, Claude Code and Grok Bot, a QA checklist, a rollback plan, and a monitoring routine with a hand-off brief for future changes. The copy-paste setup pack includes a spec template and a Claude Code kickoff prompt. You make the final call on every publish. No developer background needed.',
      shots: [['page-g3-code-session.webp', 'Guide page showing a Claude Code session screen with annotations'], ['page-g3-diff-review.webp', 'Guide page showing a Claude Code diff review screen with annotations']]
    },
    'guide-4': {
      works: 'Claude and Grok Bot',
      d1: 'Stop hitting usage walls. See where your Claude and Grok Bot allowance actually goes, choose the right tiers with a simple rule for when to upgrade, and route each kind of task to the tool best suited to carry it, with lean threads and routines that have limits built in.',
      d2: '{n} pages with interface mockups of the Claude and Grok Bot usage screens, a routing table, a monthly cost-control audit you can finish in under an hour, and a copy-paste setup pack with routing rules, a weekly usage check routine and trim prompts. Plans and limits change, so treat every number as a snapshot and confirm it on the official pricing pages.',
      shots: [['page-g4-hub-map.webp', 'Guide page showing the hub-and-spoke map of connected apps, Bots and Claude'], ['page-g4-routing-table.webp', 'Guide page showing the routing table for which tool carries each type of task']]
    },
    'guide-5': {
      works: 'Claude and Grok Bot',
      d1: 'Keep the system you already built sharp. Part I covers eight preparation habits that decide what goes into your agents and what is allowed to come out: talking instead of typing, two-model adversarial QC, agent handoffs in shared rooms, single-artifact briefs, screenshot gates, hard compute freezes, global style deletion and mechanical copy bans.',
      d2: '{n} pages. Part II has four organization chapters for your inbox, desktop, external drives and Google Drive, so everything stays searchable in seconds. Nothing is moved, renamed or deleted without a dry-run list you approve first. Interface mockups throughout, a copy-paste pack of five ready prompts and checklists, and a plan for your first seven days. It assumes the hub from the earlier guides is already built.',
      shots: [['page-g5-voice-direction.webp', 'Guide page showing a spoken direction in a Claude chat with a three-sentence restatement'], ['page-g5-inbox-triage.webp', 'Guide page showing a Grok Bot morning inbox triage summary with drafted replies']]
    }
  };
  var LABEL = { 'available': 'Available now', 'coming-soon': 'Coming soon', 'waitlist': 'Waitlist', 'preorder': 'Pre-order' };
  var BTN = { 'available': 'Buy now', 'waitlist': 'Join the waitlist', 'preorder': 'Pre-order' };
  var GUIDES = ['guide-1', 'guide-2', 'guide-3', 'guide-4', 'guide-5'];

  function get(id) { return C.products.filter(function (p) { return p.id === id; })[0]; }
  function priceOf(p) { return p.id === 'bundle' ? C.bundlePrice : p.price; }
  function money(n) { return '$' + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ''); }
  function state(p) { return p.status === 'available' ? 'available' : (p.mode || C.unreleasedMode || 'coming-soon'); }
  function num(id) { return '0' + id.slice(-1); }
  function cover(img, id) { return img + 'cover-' + id.slice(-1) + '.webp?v=color5b'; }
  function alt(p) { return 'Cover of ' + p.title + ', Guide ' + num(p.id) + ', digital edition'; }
  function isId(id) { return !!id && !!get(id); }

  function action(p) {
    var s = state(p);
    if (!BTN[s]) return '<span class="sk-state">' + LABEL[s] + '</span>';
    return '<button class="sk-btn" type="button" data-buy="' + p.id + '">' + BTN[s] + ' <span aria-hidden="true">&rarr;&#xFE0E;</span></button>';
  }

  function grid(o) {
    var img = o.imgBase, href = o.href, bundle = get('bundle');
    var h = '<div class="sk sk-gridview"><p class="sk-intro">' + INTRO + '</p><ul class="sk-grid">';
    GUIDES.map(get).forEach(function (p) {
      h += '<li><a class="sk-tile" href="' + href(p.id) + '" data-sk-nav="' + p.id + '"' + (o.linkAttr || '') + '>';
      h += '<span class="sk-cv"><img src="' + cover(img, p.id) + '" width="900" height="1165" alt="' + alt(p) + '"></span>';
      h += '<span class="sk-cap"><span class="sk-nm">(' + p.title + ')</span><span class="sk-pr">' + money(priceOf(p)) + '</span></span>';
      h += '<span class="sk-st">' + LABEL[state(p)] + '</span></a></li>';
    });
    h += '</ul><a class="sk-bar" href="' + href('bundle') + '" data-sk-nav="bundle"' + (o.linkAttr || '') + '><span class="sk-nm">(' + bundle.title + ')</span><span class="sk-pr">' + money(priceOf(bundle)) + '</span><span class="sk-go" aria-hidden="true">&rarr;&#xFE0E;</span></a></div>';
    return h;
  }

  function detail(id, o) {
    var img = o.imgBase, p = get(id);
    var sum = C.products.filter(function (x) { return x.id !== 'bundle'; }).reduce(function (a, x) { return a + x.price; }, 0);
    var h = '<div class="sk sk-detailview"><a class="sk-back" href="' + o.backHref + '" data-sk-nav=""' + (o.linkAttr || '') + '><span aria-hidden="true">&larr;&#xFE0E;</span> ' + (o.backLabel || 'Back to shop') + '</a>';
    h += '<article class="sk-feature" data-id="' + p.id + '">';
    if (id === 'bundle') {
      h += '<div class="sk-covers">' + GUIDES.map(get).map(function (x) { return '<figure class="sk-cover"><img src="' + cover(img, x.id) + '" width="900" height="1165" alt="' + alt(x) + '"></figure>'; }).join('') + '</div>';
    } else {
      h += '<figure class="sk-cover"><img src="' + cover(img, id) + '" width="900" height="1165" alt="' + alt(p) + '"></figure>';
    }
    h += '<div class="sk-body"><p class="sk-kicker">' + (id === 'bundle' ? '<span>' + GUIDES.length + ' guides</span>' : '<span class="sk-no">' + num(id) + '</span>') + '<span>' + LABEL[state(p)] + '</span>' + (p.status === 'available' ? '<span>Instant PDF</span>' : '') + '</p>';
    h += '<h2 class="sk-title">' + p.title + '</h2>';
    var cp = COPY[id];
    if (cp) {
      h += '<p class="sk-desc">' + cp.d1 + '</p>';
      h += '<p class="sk-desc">' + cp.d2.replace('{n}', p.pages) + '</p>';
    } else {
      var total = GUIDES.map(get).reduce(function (a, x) { return a + x.pages; }, 0);
      h += '<p class="sk-desc">All ' + ['zero','one','two','three','four','five','six'][GUIDES.length] + ' guides in one purchase. Bought separately they come to ' + money(sum) + ', so the bundle saves ' + money(sum - C.bundlePrice) + '.</p>';
      h += '<p class="sk-desc">Includes ' + GUIDES.map(get).map(function (x) { return x.title; }).join(', ').replace(/, ([^,]*)$/, ' and $1') + ', ' + total + ' pages in total.</p>';
    }
    h += '<div class="sk-buy"><span class="sk-price">' + money(priceOf(p)) + '</span>' + action(p) + '</div>';
    h += '<p class="sk-note" role="status" aria-live="polite" hidden></p>';
    if (cp) h += '<dl class="sk-facts"><div><dt>Format</dt><dd>PDF, ' + p.pages + ' pages</dd></div>' + (p.status === 'available' ? '<div><dt>Delivery</dt><dd>Instant download</dd></div>' : '<div><dt>Availability</dt><dd>' + LABEL[state(p)] + '</dd></div>') + '<div><dt>Works in</dt><dd>' + cp.works + '</dd></div><div><dt>Edition</dt><dd>December 2026</dd></div></dl>';
    h += '</div></article>';
    if (cp) {
      h += '<div class="sk-look"><p class="sk-label">Inside the guide</p><div class="sk-shots">';
      cp.shots.forEach(function (x) { h += '<figure><button type="button" class="sk-zoom" data-sk-lg="' + img + x[0].replace(/\.webp$/, '-lg.webp') + '" aria-haspopup="dialog" aria-label="Enlarge: ' + x[1] + '"><img src="' + img + x[0] + '" width="800" height="1035" alt="' + x[1] + '" loading="lazy"></button></figure>'; });
      h += '</div></div>';
      h += '<div class="sk-contents"><p class="sk-label">What is inside</p><ol>' + CONTENTS[id].map(function (c) { return '<li><span>' + c[0] + '</span><span class="sk-pg">p. ' + c[1] + '</span></li>'; }).join('') + '</ol></div>';
    }
    return h + '</div>';
  }

  // o: { imgBase, href(id), backHref, linkAttr, id }. No id (or an unknown id) renders the grid.
  function html(o) { return isId(o.id) ? detail(o.id, o) : grid(o); }

  function buy(id, root) {
    var p = get(id); if (!p) return;
    var s = state(p);
    var url = s === 'waitlist' ? p.waitlistUrl : p.checkoutUrl;
    var host = root.closest('[data-id]');
    var note = host && host.querySelector('.sk-note');
    if (!C.preview && url) { window.location.href = url; return; }
    if (note) { note.textContent = PREVIEW_NOTE; note.hidden = false; }
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-buy]');
    if (b) buy(b.getAttribute('data-buy'), b);
  });

  // Lightbox for the "Inside the guide" images. The DOM is built on first open and styled by each site (sk-lb-*).
  // Thumbnails stay at 800px; the viewer shows the thumbnail at once, then swaps in the -lg file when it has loaded.
  var ZOOM = 2.5, ZMAX = 5, TAP_MS = 320;
  var lb = null, items = [], cur = 0, sc = 1, tx = 0, ty = 0, fw = 0, fh = 0, sw = 0, sh = 0, token = 0;
  var ptrs = [], gest = null, pinch = null, lastTap = null, tapOut = false, saved = null, animT = 0, raf = 0;

  function lbBuild() {
    var r = document.createElement('div');
    r.className = 'sk-lb'; r.hidden = true;
    r.setAttribute('role', 'dialog'); r.setAttribute('aria-modal', 'true'); r.setAttribute('aria-label', 'Guide page viewer');
    r.innerHTML = '<div class="sk-lb-bar"><span class="sk-lb-count" aria-live="polite"></span><span class="sk-lb-tools">' +
      '<button type="button" class="sk-lb-b" data-lb="zoom" aria-pressed="false">Zoom</button>' +
      '<button type="button" class="sk-lb-b" data-lb="close">Close</button></span></div>' +
      '<div class="sk-lb-stage"><img class="sk-lb-img" alt="" draggable="false"></div>' +
      '<div class="sk-lb-bar sk-lb-nav"><button type="button" class="sk-lb-b" data-lb="prev"><span aria-hidden="true">&larr;&#xFE0E;</span> Prev</button>' +
      '<button type="button" class="sk-lb-b" data-lb="next">Next <span aria-hidden="true">&rarr;&#xFE0E;</span></button></div>';
    document.body.appendChild(r);
    lb = { root: r, stage: r.querySelector('.sk-lb-stage'), img: r.querySelector('.sk-lb-img'), count: r.querySelector('.sk-lb-count'), zoom: r.querySelector('[data-lb=zoom]') };
    r.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lb]'), a = b && b.getAttribute('data-lb');
      if (a === 'close' || e.target === r) lbClose();
      else if (a === 'prev') lbShow(cur - 1);
      else if (a === 'next') lbShow(cur + 1);
      else if (a === 'zoom') lbToggle(0, 0);
    });
    // Keep touches inside the viewer from reaching page-level swipe handlers (SUSA swipes between pages).
    ['touchstart', 'touchmove', 'touchend'].forEach(function (t) { r.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
    lb.stage.addEventListener('pointerdown', onDown);
    lb.stage.addEventListener('pointermove', onMove);
    lb.stage.addEventListener('pointerup', onUp);
    lb.stage.addEventListener('pointercancel', onCancel);
    // A tap on the empty backdrop closes on the click that follows it, so the click cannot reach the page underneath.
    lb.stage.addEventListener('click', function () { if (tapOut) { tapOut = false; lbClose(); } });
    lb.stage.addEventListener('wheel', onWheel, { passive: false });
    lb.stage.addEventListener('dragstart', function (e) { e.preventDefault(); });
    window.addEventListener('resize', function () {
      if (!lb.root.hidden && !raf) raf = requestAnimationFrame(function () { raf = 0; lbLayout(); });
    }, { passive: true });
    window.addEventListener('popstate', function () { if (!lb.root.hidden) lbClose(); });
    window.addEventListener('hashchange', function () { if (!lb.root.hidden) lbClose(); });
  }

  function lbLock() {
    var b = document.body, y = window.pageYOffset, x = window.pageXOffset;
    var bar = window.innerWidth - document.documentElement.clientWidth;
    saved = { y: y, x: x, style: b.getAttribute('style') };
    if (bar > 0) b.style.paddingRight = (parseFloat(getComputedStyle(b).paddingRight) || 0) + bar + 'px';
    b.style.position = 'fixed'; b.style.top = -y + 'px'; b.style.left = -x + 'px'; b.style.right = '0'; b.style.overflow = 'hidden';
  }
  function lbUnlock() {
    var b = document.body;
    if (!saved) return;
    if (saved.style === null) b.removeAttribute('style'); else b.setAttribute('style', saved.style);
    window.scrollTo({ left: saved.x, top: saved.y, behavior: 'instant' });
    saved = null;
  }

  function lbOpen(btn) {
    var group = btn.closest('.sk-shots') || btn.parentNode;
    items = [].slice.call(group.querySelectorAll('.sk-zoom')).map(function (b) {
      var im = b.querySelector('img');
      return { btn: b, thumb: im.currentSrc || im.src, lg: b.getAttribute('data-sk-lg'), alt: im.alt, ar: (im.getAttribute('width') || 800) / (im.getAttribute('height') || 1035) };
    });
    if (!lb) lbBuild();
    lbLock();
    lb.root.hidden = false;
    document.addEventListener('keydown', onKey, true);
    lbShow(items.map(function (i) { return i.btn; }).indexOf(btn));
    lb.root.offsetWidth;
    lb.root.classList.add('is-open');
    lb.root.querySelector('[data-lb=close]').focus({ preventScroll: true });
  }

  function lbClose() {
    var btn = items[cur] && items[cur].btn;
    token++;
    lb.root.classList.remove('is-open', 'is-zoomed', 'is-drag');
    lb.root.hidden = true;
    ptrs = []; gest = pinch = lastTap = null; tapOut = false;
    document.removeEventListener('keydown', onKey, true);
    lbUnlock();
    if (btn && btn.isConnected) btn.focus({ preventScroll: true });
  }

  function lbShow(i) {
    var it, n = items.length, mine = ++token, L;
    cur = (i % n + n) % n; it = items[cur];
    sc = 1; tx = ty = 0;
    lb.img.classList.remove('sk-lb-anim');
    lb.img.alt = it.alt;
    lb.img.src = it.thumb;
    lb.count.textContent = (cur + 1) + ' / ' + n;
    lbLayout();
    L = new Image();
    L.onload = function () {
      if (mine !== token) return;
      lb.img.src = it.lg;
      if (n > 1) new Image().src = items[(cur + 1) % n].lg;
    };
    L.src = it.lg;
  }

  function lbLayout() {
    var it = items[cur], pad = 12;
    sw = lb.stage.clientWidth; sh = lb.stage.clientHeight;
    fw = Math.max(1, Math.min(sw - 2 * pad, (sh - 2 * pad) * it.ar)); fh = fw / it.ar;
    lb.img.style.width = fw + 'px'; lb.img.style.height = fh + 'px';
    lbApply();
  }

  function lbApply() {
    var mx = Math.max(0, (fw * sc - sw) / 2), my = Math.max(0, (fh * sc - sh) / 2);
    tx = Math.min(mx, Math.max(-mx, tx)); ty = Math.min(my, Math.max(-my, ty));
    lb.img.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0) scale(' + sc + ')';
    var z = sc > 1.01;
    lb.root.classList.toggle('is-zoomed', z);
    lb.zoom.setAttribute('aria-pressed', z ? 'true' : 'false');
  }

  // Zoom to ns keeping the stage point (px, py), measured from the stage centre, fixed on screen.
  function lbZoomAt(ns, px, py) {
    ns = Math.min(ZMAX, Math.max(1, ns));
    var k = ns / sc;
    tx = px - (px - tx) * k; ty = py - (py - ty) * k; sc = ns;
    if (sc <= 1) tx = ty = 0;
    lbApply();
  }
  function lbToggle(px, py) {
    lb.img.classList.add('sk-lb-anim');
    clearTimeout(animT);
    animT = setTimeout(function () { lb.img.classList.remove('sk-lb-anim'); }, 260);
    lbZoomAt(sc > 1.01 ? 1 : ZOOM, px, py);
  }
  function rel(e) {
    var r = lb.stage.getBoundingClientRect();
    return [e.clientX - r.left - sw / 2, e.clientY - r.top - sh / 2];
  }

  function pidx(id) { for (var i = 0; i < ptrs.length; i++) if (ptrs[i].id === id) return i; return -1; }
  function onDown(e) {
    if (e.pointerType === 'mouse' && e.button) return;
    var p = { id: e.pointerId, x: e.clientX, y: e.clientY, type: e.pointerType };
    try { lb.stage.setPointerCapture(e.pointerId); } catch (_) {}
    ptrs.push(p);
    tapOut = false;
    if (ptrs.length === 1) {
      gest = { x: e.clientX, y: e.clientY, t: e.timeStamp, tx: tx, ty: ty, moved: false, multi: false };
    } else if (ptrs.length === 2) {
      var a = ptrs[0], b = ptrs[1], mid = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      gest.multi = true;
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: sc, tx: tx, ty: ty, mx: mid[0], my: mid[1] };
    }
  }
  function onMove(e) {
    var i = pidx(e.pointerId);
    if (i < 0) return;
    ptrs[i].x = e.clientX; ptrs[i].y = e.clientY;
    if (ptrs.length >= 2 && pinch) {
      var a = ptrs[0], b = ptrs[1], mid = rel({ clientX: (a.x + b.x) / 2, clientY: (a.y + b.y) / 2 });
      var ns = Math.min(ZMAX, Math.max(1, pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d));
      sc = ns;
      tx = mid[0] - (pinch.mx - pinch.tx) * ns / pinch.s; ty = mid[1] - (pinch.my - pinch.ty) * ns / pinch.s;
      if (sc <= 1) tx = ty = 0;
      lbApply();
      return;
    }
    if (!gest || (gest.multi && ptrs.length > 1)) return;
    var dx = e.clientX - gest.x, dy = e.clientY - gest.y;
    if (!gest.moved && Math.hypot(dx, dy) > 6) { gest.moved = true; if (sc > 1.01) lb.root.classList.add('is-drag'); }
    if (gest.moved && sc > 1.01) { tx = gest.tx + dx; ty = gest.ty + dy; lbApply(); }
  }
  function onUp(e) {
    var i = pidx(e.pointerId), g = gest;
    if (i < 0) return;
    var p = ptrs.splice(i, 1)[0];
    lb.root.classList.remove('is-drag');
    if (!g) return;
    if (g.multi) {
      pinch = null;
      if (ptrs.length === 1) gest = { x: ptrs[0].x, y: ptrs[0].y, t: e.timeStamp, tx: tx, ty: ty, moved: true, multi: true };
      else if (!ptrs.length) { gest = null; if (sc <= 1.01) { sc = 1; tx = ty = 0; lbApply(); } }
      return;
    }
    if (ptrs.length) return;
    gest = null;
    var dx = e.clientX - g.x, dy = e.clientY - g.y;
    if (!g.moved) {
      var r = lb.img.getBoundingClientRect();
      var on = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!on) { tapOut = true; return; }
      var c = rel(e);
      if (p.type === 'touch') {
        if (lastTap && e.timeStamp - lastTap.t < TAP_MS && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 40) { lastTap = null; lbToggle(c[0], c[1]); }
        else lastTap = { t: e.timeStamp, x: e.clientX, y: e.clientY };
      } else lbToggle(c[0], c[1]);
    } else if (sc <= 1.01 && Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) {
      lbShow(cur + (dx < 0 ? 1 : -1));
    }
  }
  function onCancel(e) {
    var i = pidx(e.pointerId);
    if (i >= 0) ptrs.splice(i, 1);
    if (!ptrs.length) { gest = pinch = null; lb.root.classList.remove('is-drag'); }
  }
  function onWheel(e) {
    e.preventDefault();
    if (e.ctrlKey) { var c = rel(e); lbZoomAt(sc * Math.exp(-e.deltaY * 0.01), c[0], c[1]); }
    else if (sc > 1.01) { tx -= e.deltaX; ty -= e.deltaY; lbApply(); }
  }

  function onKey(e) {
    e.stopPropagation();
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var k = e.key, z = sc > 1.01, step = 80;
    if (k === 'Escape') lbClose();
    else if (k === 'Tab') {
      var f = [].slice.call(lb.root.querySelectorAll('button:not([disabled])')), a = document.activeElement;
      if (!lb.root.contains(a)) f[0].focus();
      else if (e.shiftKey && a === f[0]) f[f.length - 1].focus();
      else if (!e.shiftKey && a === f[f.length - 1]) f[0].focus();
      else return;
    }
    else if (k === 'ArrowLeft' || k === 'ArrowRight') {
      if (e.shiftKey && z) { tx += k === 'ArrowLeft' ? step : -step; lbApply(); }
      else lbShow(cur + (k === 'ArrowLeft' ? -1 : 1));
    }
    else if (z && (k === 'ArrowUp' || k === 'ArrowDown' || k === 'PageUp' || k === 'PageDown')) {
      ty += (k === 'ArrowUp' || k === 'PageUp' ? 1 : -1) * (k.charAt(0) === 'P' ? sh * 0.8 : step); lbApply();
    }
    else return;
    e.preventDefault();
  }

  document.addEventListener('click', function (e) {
    var z = e.target.closest && e.target.closest('.sk-zoom');
    if (z && z.getAttribute('data-sk-lg')) lbOpen(z);
  });

  // Hash-routed mount for static pages: /shop/ is the grid, /shop/#guide-1 is a detail view.
  function mount(el, o) {
    function draw(scroll) {
      var id = location.hash.slice(1);
      el.innerHTML = html({ imgBase: o.imgBase, id: id, href: function (i) { return '#' + i; }, backHref: location.pathname, linkAttr: ' data-sk-link' });
      var t = isId(id) ? get(id).title + ' | Shop | Malik Saaka' : 'Malik Saaka | Shop';
      document.title = t;
      if (scroll) window.scrollTo(0, 0);
    }
    el.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-sk-link]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault();
      var id = a.getAttribute('data-sk-nav');
      history.pushState(null, '', location.pathname + (id ? '#' + id : ''));
      draw(true);
    });
    window.addEventListener('popstate', function () { draw(true); });
    window.addEventListener('hashchange', function () { draw(true); });
    draw(false);
  }

  return { html: html, get: get, state: state, isId: isId, mount: mount, title: function (id) { return get(id).title; } };
})();
