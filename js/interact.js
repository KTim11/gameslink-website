/* Interactive layer: hover/tap tooltips on mock-ups and tables, an "Explore" pop-up for big visuals,
   and a detail pop-up for the game category tiles. All text here explains what an item means;
   numbers in the mock-ups are sample data. */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const firstText = (el) => {
    if (!el) return '';
    for (const n of el.childNodes) if (n.nodeType === 3 && n.textContent.trim()) return n.textContent.trim();
    return el.textContent.trim();
  };

  /* ---------------------------------------------------------------- tooltip content
     Each group: sel = the item, key = how to read its label, tips = label -> [title?, text] or text,
     fn = text built from the item itself, focus:false = mouse/tap only (dense items). */
  const GROUPS = [
    { sel: '.dash__side span', tips: {
      Overview: 'Today’s headline numbers at a glance.', Players: 'Search, view and manage every player account.',
      Agents: 'The agent tree, commissions and settlements.', Payments: 'Deposits, withdrawals and approvals.',
      Games: 'Providers, categories and lobby order per market.', Bonuses: 'Campaigns, wagering rules and claim rates.',
      Risk: 'Fraud alerts, KYC and responsible gaming limits.', Reports: 'Exportable reports by day, market, game and agent.' } },
    { sel: '.kpi', key: (el) => el.querySelector('small').textContent.trim(), tips: {
      'GGR today': 'Gross gaming revenue: total bets minus total wins, before bonuses and costs.',
      'Active players': 'Players who placed at least one bet today.',
      Deposits: 'Money players paid in today, across all payment methods.' } },
    { sel: '.chart', key: () => 'chart', tips: { chart: ['Revenue, last 24 h', 'Hourly revenue for the last day, compared with the day before.'] } },
    { sel: '.apac__m', key: (el) => el.dataset.name, tips: {
      Malaysia: ['Malaysia', 'Where Games Link is based. MYR with online banking, national QR, e-wallets and USDT.'],
      Thailand: ['Thailand', 'THB with bank transfer, QR payment, e-wallets and USDT.'],
      Vietnam: ['Vietnam', 'VND with bank transfer, QR payment, e-wallets and USDT.'],
      Philippines: ['Philippines', 'PHP with bank transfer, e-wallets, over-the-counter and USDT.'],
      Indonesia: ['Indonesia', 'IDR with bank transfer, virtual accounts, e-wallets and USDT.'] } },
    { sel: '.dash .feed', key: () => 'feed', tips: { feed: ['Live bets', 'Bets appear here the moment players place them. Sample data.'] } },
    { sel: '.alerts li', tips: {
      'All regions healthy': 'Every hosting region is passing its health checks.',
      '3 withdrawals awaiting review': 'Payouts held for a finance approver before they are sent.',
      'Traffic spike filtered at edge': 'Unusual traffic was absorbed by edge protection before it reached the platform.' } },

    { sel: '.skin', key: (el) => firstText(el.querySelector('.skin__top')), fn: (k) => [k, 'Sample brand. Same platform, with its own logo, colours and layout.'] },

    { sel: '.checklist > div', tips: {
      'Agreement signed': 'Commercial terms and responsibilities agreed and signed.',
      'Brand theme & domain': 'Logo, colours and domain applied to the player site.',
      'Payment channels connected': 'Deposit and payout methods tested end to end.',
      'Game lobby & promotions': 'Games switched on per market and launch offers set up.',
      'Final sign-off & go live': 'Final checks with your team, then a monitored launch.' } },

    { sel: '.arch__cells span', key: (el) => el.textContent.trim(), tips: {
      'Your domain': 'The web address players visit, registered to you.',
      'Your licence': 'The gaming licence you hold for your markets.',
      'Your apps': 'Player apps published under your brand.',
      CDN: ['CDN', 'Content delivery network: serves pages and images from servers close to players.'],
      'DDoS filter': ['DDoS filter', 'Absorbs floods of fake traffic meant to knock the site offline.'],
      WAF: ['WAF', 'Web application firewall: blocks malicious requests such as injection attacks.'],
      'Front end': 'The player website and apps.', 'Back office': 'The console your staff use to run the operation.',
      'Game hub': 'Connects providers’ games to your lobby and wallet.', 'Bonus engine': 'Runs offers, wagering rules and caps.',
      Wallet: 'Holds each player’s balance and records every transaction.',
      'Your PSPs': ['Your PSPs', 'Payment service providers you contract with directly.'],
      'Our PSPs': ['Our PSPs', 'Payment providers Games Link has already integrated.'],
      'Dedicated database & backups': 'A database used only by your brand, with regular backups.' } },

    { sel: '.kcard', key: (el) => el.querySelector('small').textContent.trim(), fn: (k, el) => [firstText(el),
      k === 'your request' ? 'Requested by your team. You can follow it from request to release.' : 'Platform work that every client receives.'] },

    { sel: '.endpoints > div', key: (el) => firstText(el.querySelector('span')), tips: {
      '/v1/games': 'Returns the game list with images, RTP and availability per market.',
      '/v1/games/launch': 'Creates a game session for a player and returns a URL to open it.',
      '/v1/wallet/debit · /credit': 'In seamless mode we call your wallet to take a stake and to pay a win.',
      '/v1/wallet/transfer': 'In transfer mode, moves balance into or out of the game wallet.',
      '/v1/rounds/{id}': 'Full detail of one round, with a replay link for disputes.',
      '/v1/reports/daily': 'Daily totals of bets, wins and GGR for your own reporting.' } },
    { sel: '.seq__msg span', tips: {
      'place bet $20': 'The player taps Bet in the game.',
      'POST /debit': 'Games Link asks your wallet to take $20 from the balance.',
      '200 OK · balance': 'Your wallet confirms and returns the new balance.',
      'POST /credit (win)': 'If the round wins, we ask your wallet to pay out.',
      'result shown': 'The player sees the result and the updated balance.' } },

    { sel: '.device', key: (el) => ['desk', 'tab', 'ph'].find((m) => el.classList.contains('device--' + m)), tips: {
      desk: ['Desktop', 'The full lobby with wide banners.'], tab: ['Tablet', 'The same site, laid out for touch.'],
      ph: ['Phone', 'A mobile-first layout, which is how most players play.'] } },
    { sel: '.phone__top b', key: () => 'bal', tips: { bal: ['Balance', 'The player’s wallet balance, always in view.'] } },
    { sel: '.phone__banner', key: () => 'ban', tips: { ban: ['Promotion banner', 'Set and scheduled from the back office, per market.'] } },
    { sel: '.phone__cats span, .lobby__chips span', fn: (k) => [k, k === 'All' ? 'Show every game in the lobby.' : `Filter the lobby to ${k.toLowerCase()} games.`] },

    { sel: '.pay > div', key: (el) => el.querySelector('b').textContent.trim(), tips: {
      'Primary colour': 'The main brand colour used on buttons and highlights.',
      'Logo & favicon': 'Your logo for the site header and the browser tab icon.',
      Languages: 'Languages switched on for this brand.', Currencies: 'Which currencies each market shows.',
      'Duplicate account suspected': 'Two accounts share a device, a common sign of multi-accounting.',
      'Bonus abuse pattern': 'Several accounts on one IP claiming the same offer.',
      'KYC documents approved': 'Identity documents checked and accepted.',
      'Deposit limit reached': 'The player set a limit and reached it, so further deposits are blocked.',
      'Deposit · Online banking': 'Paid from the player’s internet banking and matched to the account automatically.',
      'Deposit · QR payment': 'Paid by scanning a QR code in a banking or wallet app.',
      'Withdrawal · Crypto': 'A payout in USDT, held for review before it is sent.',
      'Deposit · E-wallet': 'Paid from a mobile e-wallet.',
      'Live casino · Provider A': 'Switched on: players in this market see these games.',
      'Slots · Provider B': 'Switched on: players in this market see these games.',
      'Sports · Provider C': 'Switched on: players in this market see these games.',
      'Fishing · Provider D': 'Switched off: hidden from players in this market.' } },

    { sel: '.tree > div', key: (el) => el.querySelector('b').textContent.trim(), tips: {
      'Master agent': 'Top of the tree. Earns commission on every player below, including sub-agents’ players.',
      'Agent · North': 'A regional agent under the master agent, with their own players.',
      'Sub-agent 07': 'Recruited by Agent · North. Commission is split down the tree.',
      'Agent · South': 'A second regional agent under the master agent.' } },
    { sel: '.flow__step', key: (el) => el.querySelector('b').textContent.trim(), tips: {
      'Request received': 'The player asks for a payout from their balance.',
      'Automatic risk check': 'Checks wagering requirements and fraud flags before anyone sees it.',
      'Finance approval': 'Amounts above your threshold need a second person to approve.',
      'Payout sent': 'Money goes out through the method the player chose.' } },

    { sel: '.svc', key: (el) => firstText(el.querySelector('p')), tips: {
      'Player front end': 'The player site and apps.', 'Back office': 'The staff console.',
      Payments: 'Deposit and payout services.', 'Game hub': 'Game launches and wallet calls to providers.' } },
    { sel: '.uptime i', focus: false, key: (el) => (el.classList.contains('w') ? 'w' : 'ok'), tips: {
      ok: ['Operational', 'No incidents in this period.'], w: ['Degraded', 'A short slowdown, resolved.'] } },
    { sel: '.bars > div', key: (el) => el.querySelector('span').textContent.trim(),
      fn: (k, el) => [k, `95% of requests in this region are answered within ${el.querySelector('b').textContent} at the edge (p95).`] },
    { sel: '.shield', key: () => 's', tips: { s: ['Attack filtered', 'A flood of traffic was dropped at the edge, so players were not affected.'] } },

    { sel: '.camp > div', key: (el) => firstText(el.querySelector('p')), fn: (k, el) => [k, ({
      'Welcome bonus': 'For new players on their first deposit.', 'Weekend reload': 'A bonus on deposits made over the weekend.',
      'VIP cashback': 'Part of net losses returned to VIP players.', 'Referral reward': 'Paid when a player invites a friend who signs up.',
    })[k] + ` ${el.querySelector('span').textContent.replace('Claimed ', '')} of eligible players claimed it.`] },
    { sel: '.vip__tier', key: (el) => el.querySelector('b').textContent.trim(), fn: (k) => [k, ({
      Diamond: 'The top 1% of players, by the rules you set.', Platinum: 'The top 5% of players.', Gold: 'The top 15% of players.',
      Silver: 'Regular active players.', Bronze: 'Where every new player starts.',
    })[k] + ' Players move between tiers automatically.'] },

    { sel: '.gcard', key: (el) => el.querySelector('i').dataset.l, fn: (k, el) => [k, ({
      Baccarat: 'Live dealer card game: bet on Player, Banker or Tie.', 'Dragon Reels': 'Sample video slot.',
      'Ocean Hunt': 'Sample multiplayer fishing game.', 'Rocket X': 'Sample crash game: cash out before the multiplier crashes.',
      Roulette: 'Live dealer wheel game.', 'Gold Rush': 'Sample video slot.',
      Football: 'Pre-match and in-play betting. Sports have no fixed RTP.', 'Sic Bo': 'Live dice game: bet on the total of three dice.',
    })[k] + (el.textContent.includes('%') ? ' RTP shown is a sample figure.' : '')] },

    { sel: '.mkt li', tips: {
      'Online banking': 'The player pays from their internet banking; the deposit is matched automatically.',
      'National QR': 'The national QR standard, accepted by most banking and e-wallet apps.',
      'E-wallets': 'Mobile wallet apps popular in the market.',
      USDT: ['USDT', 'A US-dollar stablecoin sent over a blockchain network.'],
      'Bank transfer': 'A standard transfer from the player’s bank account.',
      'QR payment': 'Scan a QR code with a banking or wallet app.',
      'Over the counter': 'Cash paid at a payment centre or convenience store.',
      'Virtual account': 'A unique bank account number per player, so transfers match automatically.',
      Cards: 'Visa and Mastercard, where providers allow it.', Crypto: 'Other cryptocurrencies, where permitted.',
      'On request': 'Tell us the market and we check what is available.' } },

    { sel: '.dtable tbody th', tips: {
      'Gaming licence': 'Who holds the licence the brand operates under.',
      Platform: 'Whether the software is shared with other brands or runs only for you.',
      'Front end & apps': 'The player website and mobile apps.',
      'Back office & agents': 'The staff console, including the agent system.',
      'Player data': 'Who owns the player database and can export it.',
      Payments: 'Whose payment channels process deposits and payouts.',
      'Hosting & security': 'Where the platform runs and who protects it.',
      'Custom features': 'Whether new features can be built just for you.',
      'Speed to launch': 'How quickly you can go live.', Commercials: 'How you pay for the model.',
      'View player profiles': 'See account details and history. Agents see only their own players.',
      'Adjust balances': 'Add or remove funds by hand, for example to correct an error. Every change is logged.',
      'Approve withdrawals': 'Sign off payouts in the approval flow.',
      'Create bonuses': 'Set up new offers and their wagering rules.',
      'Reply to players': 'Answer player messages and tickets.',
      'See commission reports': 'Agent commission statements. Agents see only their own.' } },
    { sel: '.dtable thead th', tips: {
      'White Label': 'Your brand on our platform and licence arrangement.',
      Turnkey: 'A dedicated platform under your own licence.', 'Game API': 'Our game content plugged into your platform.',
      Admin: 'Full access, usually the operator’s managers.', Finance: 'Handles money: balances, payouts and reports.',
      Support: 'Customer service staff.', Agent: 'External agents who bring in players.' } },
  ];

  /* ---------------------------------------------------------------- tooltip element */
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.id = 'gl-tip';
  tip.setAttribute('role', 'tooltip');
  tip.innerHTML = '<b></b><span></span>';
  document.body.appendChild(tip);
  let current = null;
  let shownAt = 0;

  const place = (el) => {
    const r = el.getBoundingClientRect();
    const t = tip.getBoundingClientRect();
    let x = r.left + r.width / 2 - t.width / 2;
    x = Math.max(10, Math.min(x, window.innerWidth - t.width - 10));
    let y = r.top - t.height - 10;
    tip.classList.toggle('tip--below', y < 10);
    if (y < 10) y = r.bottom + 10;
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  };
  const show = (el) => {
    if (current !== el) shownAt = Date.now();
    current = el;
    const host = el.closest('dialog') || document.body;
    if (tip.parentNode !== host) host.appendChild(tip);
    tip.querySelector('b').textContent = el.dataset.tipTitle || '';
    tip.querySelector('b').hidden = !el.dataset.tipTitle;
    tip.querySelector('span').textContent = el.dataset.tip;
    tip.classList.add('is-on');
    place(el);
  };
  const hide = () => { tip.classList.remove('is-on'); current = null; };

  const enhance = (root) => {
    GROUPS.forEach((g) => {
      root.querySelectorAll(g.sel).forEach((el) => {
        if (el.dataset.tip) return;
        const k = g.key ? g.key(el) : firstText(el);
        let v = g.fn ? g.fn(k, el) : g.tips && g.tips[k];
        if (!v || (Array.isArray(v) && !v[1])) return;
        const [title, text] = Array.isArray(v) ? v : [k, v];
        el.dataset.tip = text;
        el.dataset.tipTitle = title;
        el.classList.add('has-tip');
        if (g.focus !== false) { el.tabIndex = 0; el.setAttribute('aria-describedby', 'gl-tip'); }
        // the mock is now explorable, so expose its parts to assistive tech
        const img = el.closest('[role="img"]');
        if (img) { img.setAttribute('role', 'group'); img.querySelectorAll('[aria-hidden="true"]').forEach((h) => { if (!h.closest('svg') || h.tagName === 'svg') h.removeAttribute('aria-hidden'); }); }
      });
    });
  };
  enhance(document);

  document.addEventListener('mouseover', (e) => { const el = e.target.closest('.has-tip'); if (el && el !== current) show(el); });
  document.addEventListener('mouseout', (e) => { const el = e.target.closest('.has-tip'); if (el && !el.contains(e.relatedTarget)) hide(); });
  document.addEventListener('focusin', (e) => { const el = e.target.closest('.has-tip'); if (el) show(el); });
  document.addEventListener('focusout', (e) => { if (e.target.closest('.has-tip')) hide(); });
  document.addEventListener('click', (e) => { // touch: tap to toggle
    const el = e.target.closest('.has-tip');
    if (el && !el.closest('a')) { if (current === el && tip.classList.contains('is-on') && Date.now() - shownAt > 450) hide(); else show(el); }
    else if (!e.target.closest('.tip')) hide();
  });
  window.addEventListener('scroll', () => { if (current) place(current); }, { passive: true });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });

  /* ---------------------------------------------------------------- pop-up (dialog) */
  const dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.setAttribute('aria-labelledby', 'lb-h');
  dlg.innerHTML = '<div class="lb__head"><div><small class="lb__kicker"></small><h2 id="lb-h"></h2><p class="lb__text"></p></div><button class="lb__close" type="button" aria-label="Close">×</button></div><div class="lb__stage"></div><p class="lb__hint"></p>';
  document.body.appendChild(dlg);
  const stage = dlg.querySelector('.lb__stage');
  const close = () => { hide(); if (reduce) dlg.close(); else { dlg.classList.add('is-closing'); setTimeout(() => { dlg.classList.remove('is-closing'); dlg.close(); }, 160); } };
  dlg.querySelector('.lb__close').addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dlg.addEventListener('close', () => { stage.innerHTML = ''; });

  const open = ({ kicker, title, text, node, hint, cls }) => {
    dlg.className = 'lb' + (cls ? ` ${cls}` : '');
    dlg.querySelector('.lb__kicker').textContent = kicker || '';
    dlg.querySelector('#lb-h').textContent = title;
    dlg.querySelector('.lb__text').textContent = text || '';
    dlg.querySelector('.lb__hint').textContent = hint || '';
    stage.innerHTML = '';
    stage.appendChild(node);
    enhance(stage);
    dlg.showModal();
  };

  /* "Explore" on every big visual */
  const VIS = '.dash, .browser, .mock, .visual, .code, .devices, .phone, .netmap';
  const TITLES = { devices: 'Player site on every device', phone: 'Branded player app', netmap: 'Network and edge' };
  const titleOf = (v) => {
    const named = Object.keys(TITLES).find((c) => v.classList.contains(c));
    if (named) return TITLES[named];
    return (v.querySelector('.mock__title span, .dash__title, .code__bar span, .browser__url') || {}).textContent || 'Preview';
  };
  document.querySelectorAll(VIS).forEach((v) => {
    if (v.parentElement.closest(VIS) || v.closest('.tile__visual, dialog')) return;
    const label = v.getAttribute('aria-label') || '';
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'xbtn';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Explore</span>';
    b.setAttribute('aria-label', `Explore: ${label || titleOf(v)}`);
    if (getComputedStyle(v).position === 'static') v.style.position = 'relative';
    v.appendChild(b);
    b.addEventListener('click', () => {
      const c = v.cloneNode(true);
      c.querySelectorAll('[data-tip]').forEach((n) => { delete n.dataset.tip; n.classList.remove('has-tip'); n.removeAttribute('tabindex'); n.removeAttribute('aria-describedby'); });
      c.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'));
      c.querySelector('.xbtn').remove();
      c.classList.remove('reveal', 'reveal-up');
      open({ kicker: 'Interactive preview', title: titleOf(v).trim(), text: label ? label.charAt(0).toUpperCase() + label.slice(1) + '.' : '',
        node: c, hint: 'Hover or tap any item for a short explanation. Figures are sample data.' });
    });
  });

  /* game category tiles */
  const HOW = {
    'Live casino': 'A real dealer runs the table on a video stream, and players bet from the lobby in real time.',
    Slots: 'Players spin the reels; wins come from matching symbols on paylines.',
    'Sports betting': 'Players bet on match results and events, before kick-off or while the game is live.',
    Lottery: 'Players pick numbers and wait for a scheduled draw.',
    'Card & board': 'Table games played against other players or the house.',
    Esports: 'Betting on professional video-game matches, by match or by map.',
    'Fishing & arcade': 'Players shoot at fish worth different multipliers, with several players sharing one screen.',
    'Crash & mini games': 'A multiplier rises from 1x, and players cash out before it crashes.',
  };
  document.querySelectorAll('.games__grid .game').forEach((g) => {
    const name = g.querySelector('h3').textContent.trim();
    g.tabIndex = 0;
    g.setAttribute('role', 'button');
    g.setAttribute('aria-haspopup', 'dialog');
    g.classList.add('game--open');
    g.insertAdjacentHTML('beforeend', '<span class="game__hint" aria-hidden="true">Tap for details</span>');
    const go = () => {
      const art = document.createElement('div');
      art.className = 'lb__art';
      art.style.setProperty('--g', g.style.getPropertyValue('--g'));
      art.appendChild(g.querySelector('.game__art').cloneNode(true));
      const how = document.createElement('div');
      how.className = 'lb__how';
      how.innerHTML = `<small>How it plays</small><p></p><small>On Games Link</small><p>Switch this category on or off per market, set its lobby order and see its results by provider.</p>`;
      how.querySelector('p').textContent = HOW[name] || '';
      const box = document.createElement('div');
      box.className = 'lb__split';
      box.append(art, how);
      open({ kicker: 'Game category', title: name, text: g.querySelector('p').textContent, node: box, cls: 'lb--game' });
    };
    g.addEventListener('click', go);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
})();
