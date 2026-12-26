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
      cp.shots.forEach(function (x) { h += '<figure><img src="' + img + x[0] + '" width="800" height="1035" alt="' + x[1] + '" loading="lazy"></figure>'; });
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
