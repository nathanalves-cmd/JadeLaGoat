
/* =================== SCHÉMAS — IMMOBILIER, ACTIVITÉ 2, SÉANCE 4 : LA CONDUITE DE LA NÉGOCIATION =================== */

/* 1. La frise : des visites à l’acte authentique */
JLG.widget('phases', el => {
  const N = [
    {e:'🏠', t:'Visites', k:'pre', h:'<b class="w-t">Visites et pourparlers</b><p>Tu fais visiter, le client pose ses questions, vous discutez. Chacun est <b>libre</b> de commencer, de mener et de rompre (art. 1112), mais toujours de bonne foi.</p>'},
    {e:'✉️', t:'Offre', k:'pre', h:'<b class="w-t">L’offre d’achat</b><p>Le client propose un prix, de façon <b>ferme et précise</b> (art. 1114). Il peut la retirer tant qu’elle n’est pas arrivée chez le vendeur, puis il doit respecter le délai qu’il a fixé (art. 1115 et 1116).</p><p class="muted">Aucun versement d’argent avec une offre d’achat : sinon, nullité (art. 1589-1).</p>'},
    {e:'🤔', t:'Réponse', k:'pre', h:'<b class="w-t">La réponse du vendeur</b><p>Il peut <b>refuser</b>, se taire (le silence ne vaut pas acceptation, art. 1120) ou faire une <b>contre-offre</b> : un autre prix, c’est une nouvelle offre.</p>'},
    {e:'🤝', t:'Accord', k:'con', h:'<b class="w-t">L’acceptation sans réserve</b><p>Le vendeur accepte la même chose au même prix : le contrat peut être <b>formé</b> (art. 1113, 1121 et 1583). Il ne peut plus vendre à un autre, sauf si l’offre prévoyait d’attendre l’avant-contrat.</p>'},
    {e:'✍️', t:'Avant-contrat', k:'con', h:'<b class="w-t">L’avant-contrat</b><p>Promesse ou compromis de vente. Une fois notifié à l’acquéreur non professionnel d’un logement : <b>10 jours de rétractation</b> (art. L. 271-1 CCH).</p>'},
    {e:'🖋️', t:'Acte', k:'con', h:'<b class="w-t">L’acte authentique</b><p>La vente est signée chez le notaire, puis publiée au service de la publicité foncière : elle devient <b>opposable aux tiers</b>.</p>'}
  ];
  const D = [['Bonne foi', [1, 1, 1, 1, 1, 1]], ['Devoir d’information', [1, 1, 1, 1, 1, 1]], ['Confidentialité', [1, 1, 1, 1, 1, 1]], ['Liberté de rompre', [1, 1, 1, 0, 0, 0]], ['Rétractation 10 jours', [0, 0, 0, 0, 1, 0]]];
  el.innerHTML = `<div class="w w-ph">
    <div class="w-head"><span class="eyebrow">Schéma animé</span><b>De la visite à l’acte authentique</b><span class="muted">Touche une étape : la comète avance, les règles qui s’appliquent s’allument.</span></div>
    <div class="ph-bands"><span class="ph-band pre">Phase précontractuelle</span><span class="ph-band con">Le contrat est né</span></div>
    <div class="ph-rail" style="--n:${N.length}"><span class="ph-track"><i class="ph-fill"></i><i class="ph-dot"></i></span>${N.map((n, i) => `<button class="ph-node ${n.k}" data-i="${i}" aria-label="Étape ${i + 1} : ${n.t}"><span>${n.e}</span><small>${n.t}</small></button>`).join('')}</div>
    <div class="ph-duties">${D.map(d => `<span class="ph-d">${d[0]}</span>`).join('')}</div>
    <div class="ph-out" aria-live="polite"></div>
    <div class="btn-row"><button class="btn btn-sm" data-a="prev">← Avant</button><button class="btn btn-sm btn-primary" data-a="next">Après →</button></div></div>`;
  let i = 0;
  const draw = () => {
    const k = i / (N.length - 1); el.querySelector('.ph-rail').style.setProperty('--k', k.toFixed(3));
    $$('.ph-node', el).forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('done', j < i); b.setAttribute('aria-current', j === i ? 'step' : 'false'); });
    $$('.ph-d', el).forEach((c, j) => c.classList.toggle('lit', !!D[j][1][i]));
    $('.ph-out', el).innerHTML = `<div class="w-card ef-card">${N[i].h}</div>`;
    $('[data-a="prev"]', el).disabled = i === 0; $('[data-a="next"]', el).disabled = i === N.length - 1;
  };
  el.addEventListener('click', e => {
    const n = e.target.closest('.ph-node'), a = e.target.closest('[data-a]');
    if (n){ i = +n.dataset.i; sfx('tick'); draw(); }
    else if (a){ i = clamp(i + (a.dataset.a === 'next' ? 1 : -1), 0, N.length - 1); sfx('tick'); draw(); }
  });
  draw();
});

/* 2. La balance : ce qu’une faute dans les négociations fait (ou ne fait pas) payer */
const FT_DEFI = [
  ['Les frais de diagnostics commandés pour préparer l’avant-contrat', 1, 'Une dépense réellement engagée : elle est réparée.'],
  ['Les frais de déplacement pour les visites', 1, 'Une perte subie à cause de la négociation : réparée.'],
  ['Les honoraires d’un géomètre', 1, 'Des frais engagés en vue du contrat : réparés.'],
  ['Un préjudice moral prouvé (atteinte à la réputation)', 1, 'Le préjudice subi est réparé, s’il est prouvé.'],
  ['Les frais d’une étude de sol', 1, 'Des frais d’étude engagés : réparés.'],
  ['Les frais d’avocat pour préparer le contrat', 1, 'Une dépense engagée à cause des négociations : réparée.'],
  ['La plus-value espérée à la revente du bien', 0, 'Un avantage attendu du contrat non conclu : jamais réparé (art. 1112 al. 2).'],
  ['La perte de chance de réaliser cette plus-value', 0, 'Exclue depuis la loi du 20 avril 2018.'],
  ['Les loyers que l’immeuble aurait rapportés', 0, 'Un gain espéré du contrat : non réparé.'],
  ['Les honoraires de négociation que le notaire espérait', 0, 'Aucun contrat n’a été conclu : pas d’honoraires espérés.'],
  ['Le bénéfice du commerce prévu dans les locaux', 0, 'Un avantage attendu du contrat : non réparé.'],
  ['La perte de chance de conclure le contrat', 0, 'La perte de chance d’obtenir les avantages du contrat n’est jamais indemnisée.']
];
JLG.widget('faute', (el, o) => {
  if (o && o.mode === 'defi'){
    const O = ['Oui, c’est réparé', 'Non, jamais réparé'];
    return efDefi(el, FT_DEFI.map(([q, ok, e]) => ({q:'<span class="muted">Après une rupture fautive, on peut obtenir :</span> ' + q, a:O[ok ? 0 : 1], o:O, e})), {hint:'Réparé, ou jamais réparé ?', title:'Réparé ou pas ?', perfect:'Tu sais exactement ce qu’une faute fait payer.', again:'Ce que tu as perdu, on te le rend ; ce que tu espérais, on l’oublie.'});
  }
  const C = [
    {t:'Frais de géomètre', v:1200, ok:1, e:'Une dépense réellement engagée pour la négociation : <b>réparée</b>.'},
    {t:'Honoraires d’architecte', v:2800, ok:1, e:'Des frais engagés en vue du contrat : <b>réparés</b>.'},
    {t:'Préjudice moral', v:1500, ok:1, e:'<b>Réparé</b>, à condition de le prouver.'},
    {t:'Plus-value espérée', v:60000, ok:0, e:'Un avantage attendu du contrat non conclu : <b>jamais réparé</b> (art. 1112 al. 2).'},
    {t:'Perte de chance de faire la plus-value', v:30000, ok:0, e:'<b>Exclue</b> depuis la loi du 20 avril 2018.'},
    {t:'Loyers qu’il aurait encaissés', v:18000, ok:0, e:'Encore un gain espéré : <b>non réparé</b>.'}
  ];
  el.innerHTML = `<div class="w w-ft">
    <div class="w-head"><span class="eyebrow">Simulateur</span><b>Ce que la faute fait payer</b><span class="muted">M. Bernard négociait depuis quatre mois. Le vendeur rompt la veille de la signature. Touche chaque demande : la balance tranche.</span></div>
    <svg class="ft-svg" viewBox="0 0 320 172" role="img" aria-label="Balance : à gauche ce qui est réparé, à droite ce qui ne l’est jamais">
      <path d="M160 46 L148 160 H172 Z" fill="var(--surface-3)"/><rect x="120" y="158" width="80" height="8" rx="4" fill="var(--surface-3)"/>
      <g class="ft-beam"><rect x="52" y="42" width="216" height="7" rx="3.5" fill="var(--accent)"/><circle cx="160" cy="45.5" r="8" fill="var(--accent-strong)" stroke="var(--surface)" stroke-width="3"/></g>
      <g class="ft-pan ft-l"><path d="M60 46 L36 104 M60 46 L84 104" stroke="var(--line-2)" stroke-width="1.5"/><path d="M28 104 h64 a32 14 0 0 1 -64 0z" fill="var(--good-soft)" stroke="var(--good)" stroke-width="2"/><g class="ft-coins"></g><text x="60" y="132" text-anchor="middle" class="ft-lab">Réparé</text></g>
      <g class="ft-pan ft-r"><path d="M260 46 L236 104 M260 46 L284 104" stroke="var(--line-2)" stroke-width="1.5"/><path d="M228 104 h64 a32 14 0 0 1 -64 0z" fill="var(--bad-soft)" stroke="var(--bad)" stroke-width="2"/><g class="ft-coins"></g><text x="260" y="132" text-anchor="middle" class="ft-lab">Jamais réparé</text></g>
    </svg>
    <div class="ft-sums"><div class="ft-sum ok"><span>Il obtient</span><b data-s="ok">0 €</b></div><div class="ft-sum ko"><span>Il n’obtiendra pas</span><b data-s="ko">0 €</b></div></div>
    <div class="ft-claims">${C.map((c, i) => `<button class="ft-c" data-i="${i}"><span>${c.t}</span><b>${eurN(c.v)}</b></button>`).join('')}</div>
    <div class="ft-out" aria-live="polite"><div class="w-card ef-card muted">Commence par une demande : les frais de géomètre, par exemple.</div></div>
    <div class="btn-row"><button class="btn btn-sm btn-primary" data-a="all">${icon('play')}Tout examiner</button><button class="btn btn-sm" data-a="reset">${icon('refresh')}Recommencer</button></div></div>`;
  const done = new Set(); let timer = 0;
  const update = () => {
    let ok = 0, ko = 0; done.forEach(i => { if (C[i].ok) ok += C[i].v; else ko += C[i].v; });
    countTo($('[data-s="ok"]', el), ok, eurN); countTo($('[data-s="ko"]', el), ko, eurN);
    const tot = ok + ko, a = tot ? clamp((ko - ok) / tot * 13, -13, 13) : 0, dy = Math.sin(a * Math.PI / 180) * 100;
    $('.ft-beam', el).style.transform = `rotate(${a.toFixed(2)}deg)`;
    $('.ft-l', el).style.transform = `translateY(${(-dy).toFixed(1)}px)`; $('.ft-r', el).style.transform = `translateY(${dy.toFixed(1)}px)`;
  };
  const coin = (side, n, v) => { const g = $(side === 'ok' ? '.ft-l .ft-coins' : '.ft-r .ft-coins', el), cx = side === 'ok' ? 60 : 260, r = 5 + Math.min(6, Math.log10(v) * 1.4); g.insertAdjacentHTML('beforeend', `<circle class="ft-coin" cx="${cx - 18 + (n % 3) * 18}" cy="${98 - Math.floor(n / 3) * 10}" r="${r.toFixed(1)}" fill="${side === 'ok' ? 'var(--good)' : 'var(--bad)'}" stroke="var(--surface)" stroke-width="1.5"/>`); };
  const play = i => {
    if (done.has(i)) return; const c = C[i]; const side = c.ok ? 'ok' : 'ko';
    const n = [...done].filter(j => !!C[j].ok === !!c.ok).length; done.add(i); coin(side, n, c.v);
    const b = $(`.ft-c[data-i="${i}"]`, el); b.classList.add('done', side); b.disabled = true;
    $('.ft-out', el).innerHTML = `<div class="w-card ef-card"><span class="eyebrow">${esc(c.t)} · ${eurN(c.v)}</span><p>${c.e}</p></div>`;
    sfx(c.ok ? 'coin' : 'ko'); update();
    if (done.size === C.length){ setTimeout(() => { $('.ft-out', el).innerHTML = `<div class="w-card ef-card"><b class="w-t">Verdict : ${eurN(5500)} sur ${eurN(113500)}</b><p>On lui rend ce qu’il a <b>perdu</b> (ses frais, son préjudice moral). Jamais ce qu’il <b>espérait gagner</b> : aucun contrat n’a été conclu. Fondement : la responsabilité extracontractuelle (art. 1240).</p></div>`; }, 900); }
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('.ft-c'); if (b){ play(+b.dataset.i); return; }
    const a = e.target.closest('[data-a]'); if (!a) return;
    clearInterval(timer);
    if (a.dataset.a === 'all'){ const rest = C.map((_, i) => i).filter(i => !done.has(i)); if (reduced()) rest.forEach(play); else { let k = 0; timer = setInterval(() => { if (!el.isConnected || k >= rest.length) return clearInterval(timer); play(rest[k++]); }, 750); } }
    else { done.clear(); $$('.ft-coins', el).forEach(g => { g.innerHTML = ''; }); $$('.ft-c', el).forEach(x => { x.disabled = false; x.classList.remove('done', 'ok', 'ko'); }); $('.ft-out', el).innerHTML = '<div class="w-card ef-card muted">Commence par une demande : les frais de géomètre, par exemple.</div>'; update(); }
  });
  update();
});

/* 3. Faut-il le dire ? L’article 1112-1 passe chaque situation au crible */
const INF = [
  {t:'La cave est inondée chaque hiver', w:'Le vendeur le sait.', g:[0, 1, 1]},
  {t:'Un voisin a un droit de passage dans le jardin', w:'Le vendeur le sait.', g:[0, 1, 1]},
  {t:'Le locataire en place a un droit de préemption', w:'Le vendeur le sait.', g:[0, 1, 1]},
  {t:'La toiture est à refaire d’ici deux ans', w:'Le vendeur a le devis.', g:[0, 1, 1]},
  {t:'Un projet d’autoroute à 200 m', w:'Le vendeur l’a lu dans le bulletin municipal.', g:[0, 1, 1]},
  {t:'La maison vaut 20 000 € de plus que le prix', w:'C’est l’avis de l’acheteur.', g:[1]},
  {t:'Le diagnostic termites est positif', w:'L’acheteur l’a déjà lu et signé.', g:[0, 1, 0]},
  {t:'La chambre a été repeinte en bleu l’an dernier', w:'Un détail de décoration.', g:[0, 0]}
];
const INF_DEFI = [
  ['Le vendeur sait que la cave est inondée chaque hiver.', 1, 'Information déterminante, ignorée de l’acheteur : il doit la donner (al. 1 et 3).'],
  ['Un voisin a un droit de passage dans le jardin.', 1, 'Une servitude a un lien direct avec le contenu du contrat : à dire.'],
  ['L’acheteur pense que la maison vaut bien plus que le prix demandé.', 0, 'Le devoir d’information ne porte pas sur l’estimation de la valeur (al. 2).'],
  ['Le vendeur a repeint une chambre l’an dernier.', 0, 'Un détail sans lien direct et nécessaire avec le contrat : pas déterminant.'],
  ['L’acheteur a déjà lu et signé le diagnostic termites positif.', 0, 'Il connaît l’information : elle n’est plus à donner.'],
  ['Un locataire en place a un droit de préemption.', 1, 'Il peut acheter avant ton client : c’est déterminant.'],
  ['La toiture est à refaire d’ici deux ans, le vendeur a le devis.', 1, 'Information déterminante que le vendeur connaît : à dire, sinon réticence dolosive.'],
  ['Le vendeur sait qu’un projet d’autoroute passera à 200 m.', 1, 'L’environnement du bien est déterminant pour le consentement : à dire.'],
  ['Le terrain est en zone inondable.', 1, 'Un risque majeur pour le bien : à dire (et le notaire doit mettre en garde).'],
  ['Le vendeur estime que les prix du quartier vont monter.', 0, 'Une estimation de valeur, pas un fait sur le bien : pas d’obligation.'],
  ['Une clause dit : « l’acquéreur renonce à toute information ». Le vendeur cache un défaut grave.', 1, 'Le devoir d’information ne peut être ni limité ni exclu (al. 5) : la clause ne vaut rien.'],
  ['Le règlement de copropriété interdit les locations de courte durée, et l’acheteur veut louer.', 1, 'Lien direct avec ce que l’acheteur veut faire du bien : déterminant.']
];
JLG.widget('info1112', (el, o) => {
  if (o && o.mode === 'defi'){
    const O = ['Oui, il faut le dire', 'Non, pas d’obligation'];
    return efDefi(el, INF_DEFI.map(([q, a, e]) => ({q, a:O[a ? 0 : 1], o:O, e})), {n:8, hint:'Article 1112-1 : faut-il le dire ?', title:'Faut-il le dire ?', perfect:'Ton réflexe 1112-1 est parfait.', again:'Trois questions : une estimation de valeur ? un lien direct et nécessaire ? l’autre l’ignore ?'});
  }
  const G = ['C’est seulement une <b>estimation de la valeur</b> ?', 'Un <b>lien direct et nécessaire</b> avec le contrat ou les parties ?', 'L’autre l’<b>ignore</b> légitimement, ou te fait confiance ?'];
  el.innerHTML = `<div class="w w-inf">
    <div class="w-head"><span class="eyebrow">Simulateur</span><b>Faut-il le dire ?</b><span class="muted">Choisis une situation : l’article 1112-1 la passe au crible, question par question.</span></div>
    <div class="inf-pick">${INF.map((s, i) => `<button class="inf-s" data-i="${i}">${s.t}</button>`).join('')}</div>
    <div class="inf-flow"><span class="inf-orb" aria-hidden="true"></span>${G.map((q, i) => `<div class="inf-g" data-g="${i}"><span class="inf-n">${i + 1}</span><span class="inf-q">${q}</span><span class="inf-a"></span></div>`).join('')}</div>
    <div class="inf-v" aria-live="polite"></div></div>`;
  let run = 0;
  const show = i => {
    const S1 = INF[i], my = ++run, ans = S1.g, slow = reduced() ? 0 : 520;
    $$('.inf-s', el).forEach((b, j) => b.classList.toggle('on', j === i));
    $$('.inf-g', el).forEach(g => { g.className = 'inf-g'; $('.inf-a', g).textContent = ''; });
    $('.inf-v', el).innerHTML = `<div class="w-card ef-card"><span class="eyebrow">${esc(S1.w)}</span><b class="w-t">${esc(S1.t)}</b></div>`;
    const orb = $('.inf-orb', el);
    const verdict = s => {
      const must = s.g.length === 3 && !s.g[0] && s.g[1] && s.g[2];
      const why = must ? 'Information déterminante que l’autre ignore : tu <b>dois</b> la donner (al. 1). Aucune clause ne peut l’écarter (al. 5). La cacher exprès, c’est un <b>dol</b> : nullité et dommages-intérêts.' : s.g[0] ? 'Le devoir d’information ne porte pas sur l’<b>estimation de la valeur</b> (al. 2). Ce n’est pas non plus un dol (art. 1137 al. 3).' : !s.g[1] ? 'Pas de lien direct et nécessaire avec le contrat : l’information n’est <b>pas déterminante</b> (al. 3).' : 'L’autre la <b>connaît déjà</b> : il n’y a plus rien à lui apprendre (al. 1).';
      orb.classList.remove('on');
      $('.inf-v', el).innerHTML = `<div class="w-card ef-card inf-res ${must ? 'must' : 'free'}"><span class="inf-stamp">${must ? 'À dire !' : 'Pas obligé'}</span><b class="w-t">${esc(s.t)}</b><p>${why}</p></div>`;
      sfx(must ? 'pop' : 'soft');
    };
    const step = k => {
      if (my !== run || !el.isConnected) return;
      const g = $(`.inf-g[data-g="${k}"]`, el); orb.style.transform = `translateY(${g.offsetTop + g.offsetHeight / 2 - 9}px)`; orb.classList.add('on');
      setTimeout(() => {
        if (my !== run) return;
        const yes = !!ans[k], go = k === 0 ? !yes : yes;
        g.classList.add(go ? 'yes' : 'no'); $('.inf-a', g).textContent = yes ? 'Oui' : 'Non'; sfx('tick');
        if (go && k < 2) setTimeout(() => step(k + 1), slow * .6); else setTimeout(() => verdict(S1), slow * .4);
      }, slow);
    };
    step(0);
  };
  el.addEventListener('click', e => { const b = e.target.closest('.inf-s'); if (b) show(+b.dataset.i); });
  show(0);
});

/* 4. Informer, mettre en garde, conseiller : trois orbites autour du client */
JLG.widget('devoirs', el => {
  const K = [
    {k:'info', r:58, l:'Information', c:'var(--good)', h:'<b class="w-t">Le devoir d’information</b><p>L’obligation générale de <b>renseignement</b> : tout ce qui est utile sur le bien et l’opération.</p><ul><li>Surface habitable, superficie du terrain</li><li>Copropriété, servitudes, interdiction de bâtir</li><li>Locataire en place, prix, honoraires et qui les paie</li></ul>'},
    {k:'mg', r:98, l:'Mise en garde', c:'var(--warn)', h:'<b class="w-t">Le devoir de mise en garde</b><p>Le notaire <b>alerte</b> sur les risques et les nuisances.</p><ul><li>Plomb, amiante, termites, mérule</li><li>Électricité ou gaz défectueux</li><li>Inondation, séisme, sol pollué, bruit d’un aéroport</li></ul>'},
    {k:'cons', r:138, l:'Conseil', c:'var(--accent)', h:'<b class="w-t">Le devoir de conseil</b><p>Le plus large : un <b>avis objectif</b> sur les effets de l’engagement. Il vient de la jurisprudence (création prétorienne).</p><ul><li>Un achat trop lourd pour les revenus</li><li>Une défiscalisation impossible</li><li>Les conséquences juridiques de l’acquisition</li></ul>'}
  ];
  el.innerHTML = `<div class="w w-dv">
    <div class="w-head"><span class="eyebrow">Schéma animé</span><b>Les trois devoirs du notaire</b><span class="muted">Trois orbites de plus en plus larges autour d’un seul but : éclairer le client. Touche une orbite.</span></div>
    <div class="dv-wrap"><svg class="dv-svg" viewBox="0 0 320 320" role="img" aria-label="Trois cercles : information, mise en garde, conseil">
      <defs><radialGradient id="dvSun"><stop offset="0" stop-color="#FFF7E0"/><stop offset=".55" stop-color="#FFD27A"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient></defs>
      ${K.map(x => `<circle class="dv-ring" data-k="${x.k}" cx="160" cy="160" r="${x.r}" fill="none" stroke="${x.c}"/>`).join('')}
      ${K.map((x, i) => `<g class="dv-orb" style="animation-duration:${10 + i * 7}s"><circle cx="${160 + x.r}" cy="160" r="${7 - i}" fill="${x.c}"/></g>`).join('')}
      <circle cx="160" cy="160" r="34" fill="url(#dvSun)" class="dv-sun"/><text x="160" y="156" text-anchor="middle" class="dv-t">Client</text><text x="160" y="170" text-anchor="middle" class="dv-t">éclairé</text>
    </svg>
    <div class="dv-legend">${K.map(x => `<button class="dv-b" data-k="${x.k}" style="--c:${x.c}"><i></i>${x.l}</button>`).join('')}</div></div>
    <div class="dv-out" aria-live="polite"></div></div>`;
  const show = k => {
    const x = K.find(y => y.k === k);
    $$('.dv-ring', el).forEach(r => r.classList.toggle('on', r.dataset.k === k)); $$('.dv-b', el).forEach(b => b.classList.toggle('on', b.dataset.k === k));
    $('.dv-out', el).innerHTML = `<div class="w-card ef-card">${x.h}</div>`;
  };
  el.addEventListener('click', e => { const t = e.target.closest('[data-k]'); if (t){ show(t.dataset.k); sfx('tick'); } });
  show('info');
});

/* 5. Le bon registre de langage */
const RG = [
  {s:'Annoncer le prix', f:'« 289 000 balles, c’est donné ! »', c:'« Le prix demandé est de 289 000 €, cohérent avec les ventes du quartier. »', t:'« Le prix stipulé s’inscrit dans la fourchette des valeurs vénales issues de la base PERVAL. »'},
  {s:'Signaler un défaut', f:'« La toiture ? Bof, elle tient encore un peu… »', c:'« La toiture sera à refaire d’ici deux ans : voici le devis du couvreur. »', t:'« La couverture présente une obsolescence appelant une réfection à brève échéance. »'},
  {s:'Expliquer une servitude', f:'« Le voisin peut passer chez vous, c’est comme ça. »', c:'« Votre voisin a le droit de traverser le jardin pour rejoindre sa maison : c’est une servitude de passage. »', t:'« Le fonds est grevé d’une servitude conventionnelle de passage au profit du fonds dominant. »'},
  {s:'Parler des honoraires', f:'« Nous, on prend 4 %, c’est le jeu. »', c:'« Nos honoraires de négociation sont de 4 % du prix, à votre charge ; ils figurent dans l’annonce. »', t:'« Les honoraires de négociation, assis sur le prix, incombent à l’acquéreur en vertu du mandat. »'},
  {s:'Prendre congé', f:'« Bon, ben, salut, à plus ! »', c:'« Merci de votre visite. Je vous laisse ma carte : appelez-moi pour une deuxième visite. »', t:'« Je vous saurais gré de bien vouloir me faire connaître votre décision dans les meilleurs délais. »'}
];
const RG_MORE = [
  {s:'Accueillir', f:'« Salut ! Ça roule ? »', c:'« Bonjour Madame, bienvenue à l’étude. Je suis Jade. »', t:'« Je vous présente mes salutations distinguées ; veuillez prendre place. »'},
  {s:'Répondre « c’est trop cher »', f:'« Ben c’est le prix, hein. »', c:'« Je comprends. Comparons avec les maisons vendues dans la rue cette année. »', t:'« Votre objection procède d’une appréciation subjective de la valeur vénale. »'},
  {s:'Parler du DPE', f:'« Le DPE ? Franchement, on s’en fiche. »', c:'« Le diagnostic de performance énergétique classe la maison en D : voici ce que ça veut dire pour vos factures. »', t:'« Le DPE fait ressortir une consommation conventionnelle d’énergie primaire de classe D. »'},
  {s:'Proposer une 2e visite', f:'« Revenez quand vous voulez, on verra bien. »', c:'« Voulez-vous revenir samedi, avec vos enfants, pour une deuxième visite ? »', t:'« Une seconde visite contradictoire pourrait utilement être diligentée. »'},
  {s:'Parler du quartier', f:'« Le quartier ? Trop bien, c’est chill. »', c:'« Le quartier est calme, avec une école et des commerces à cinq minutes à pied. »', t:'« L’environnement immédiat bénéficie d’une desserte en équipements de proximité. »'}
];
JLG.widget('registre', (el, o) => {
  if (o && o.mode === 'defi'){
    return efDefi(el, RG.concat(RG_MORE).map(x => ({q:'<span class="muted">' + esc(x.s) + ' :</span> quelle phrase est la plus professionnelle ?', a:x.c, o:[x.f, x.c, x.t], e:'Le registre courant : clair, poli, compréhensible. Le familier abîme l’image de l’étude ; le trop technique perd le client.'})), {n:8, hint:'Familier, courant ou trop technique ?', title:'Le bon registre', perfect:'Tu parles comme une pro : claire et compréhensible.', again:'Ni « baraque », ni jargon : le registre courant, toujours.'});
  }
  const R = [{k:'f', l:'Familier', face:'😬', v:'Pas très pro… L’étude perd en crédibilité.'}, {k:'c', l:'Courant', face:'😊', v:'Clair, poli, compréhensible : c’est le bon registre.'}, {k:'t', l:'Soutenu ou technique', face:'😵‍💫', v:'Le client n’a rien compris… et n’ose pas le dire.'}];
  el.innerHTML = `<div class="w w-rg">
    <div class="w-head"><span class="eyebrow">Simulateur</span><b>Le bon registre</b><span class="muted">Choisis une situation, puis un registre : regarde la réaction du client.</span></div>
    <div class="ef-tabs rg-sit">${RG.map((x, i) => `<button class="ef-tab" data-s="${i}">${x.s}</button>`).join('')}</div>
    <div class="seg-ctrl rg-reg" role="tablist" aria-label="Registre">${R.map(r => `<button role="tab" data-r="${r.k}">${r.l}</button>`).join('')}</div>
    <div class="rg-scene"><div class="rg-me"><span class="rg-av">Toi</span><p class="rg-bub"></p></div><div class="rg-cl"><span class="rg-face" aria-hidden="true"></span><p class="rg-v"></p></div></div></div>`;
  let s = 0, r = 'c';
  const draw = () => {
    $$('.rg-sit .ef-tab', el).forEach(b => b.classList.toggle('on', +b.dataset.s === s));
    $$('.rg-reg button', el).forEach(b => b.setAttribute('aria-selected', String(b.dataset.r === r)));
    const R1 = R.find(x => x.k === r), sc = $('.rg-scene', el);
    sc.dataset.r = r; $('.rg-bub', el).textContent = RG[s][r];
    $('.rg-face', el).textContent = R1.face; $('.rg-v', el).textContent = R1.v;
    sc.classList.remove('pop'); void sc.offsetWidth; sc.classList.add('pop');
  };
  el.addEventListener('click', e => {
    const a = e.target.closest('[data-s]'), b = e.target.closest('[data-r]');
    if (a){ s = +a.dataset.s; draw(); } else if (b){ r = b.dataset.r; sfx(r === 'c' ? 'ok' : 'soft'); draw(); }
  });
  draw();
});

/* 6. Lis le client : un personnage qui change de posture */
JLG.widget('posture', el => {
  const P = {
    ferme:{l:'Bras croisés, à distance', x:236, arms:['-64deg', '64deg'], lean:'0deg', eye:'5px', smile:0, d:'≈ 2,5 m', sig:'Réticence', tone:'warn', h:'Il garde ses distances et se protège : il n’a pas encore confiance dans tes propos.', act:'Ne force pas. Souris, pose une question ouverte, montre que tu l’écoutes : laisse-le venir à toi.'},
    ouvert:{l:'Proche, regard franc', x:150, arms:['8deg', '-8deg'], lean:'0deg', eye:'-5px', smile:1, d:'≈ 1 m', sig:'Intérêt', tone:'good', h:'Il s’approche à quelques pas et te regarde dans les yeux : la discussion l’intéresse.', act:'C’est le moment d’argumenter : ton argument le plus fort, avec des preuves.'},
    penche:{l:'Penché en avant', x:160, arms:['22deg', '-40deg'], lean:'-13deg', eye:'-5px', smile:1, d:'≈ 1 m', sig:'Fort intérêt', tone:'good', h:'Il se penche vers toi : il est prêt à s’engager.', act:'Propose la suite : une deuxième visite, ou faire une offre.'},
    presse:{l:'Regarde sa montre', x:248, arms:['8deg', '142deg'], lean:'0deg', eye:'6px', smile:0, d:'≈ 3 m', sig:'Impatience', tone:'bad', h:'Il regarde l’heure et se tourne vers la porte : il veut partir.', act:'Va à l’essentiel : résume en une phrase et propose un autre rendez-vous.'}
  };
  el.innerHTML = `<div class="w w-ps">
    <div class="w-head"><span class="eyebrow">Schéma animé</span><b>Lis le client</b><span class="muted">Son corps parle avant lui. Choisis une attitude et observe.</span></div>
    <div class="ps-tabs">${Object.keys(P).map(k => `<button class="ef-tab" data-p="${k}">${P[k].l}</button>`).join('')}</div>
    <svg class="ps-svg" viewBox="0 0 340 210" role="img" aria-label="La négociatrice à gauche, le client à droite">
      <rect x="296" y="58" width="34" height="132" rx="3" fill="var(--surface-3)" stroke="var(--line-2)"/><circle cx="303" cy="126" r="2.6" fill="var(--muted)"/>
      <line x1="10" y1="190" x2="330" y2="190" stroke="var(--line-2)" stroke-width="2"/>
      <g class="ps-me"><circle cx="66" cy="72" r="15" fill="var(--accent)"/><path d="M52 66 q14 -18 28 0 q-4 -16 -14 -15 q-10 0 -14 15z" fill="var(--accent-deep)"/><rect x="50" y="90" width="32" height="54" rx="12" fill="var(--accent)"/><rect x="54" y="142" width="10" height="46" rx="5" fill="var(--accent-deep)"/><rect x="68" y="142" width="10" height="46" rx="5" fill="var(--accent-deep)"/><rect x="78" y="94" width="8" height="40" rx="4" fill="var(--accent)" transform="rotate(-14 82 94)"/><text x="66" y="206" text-anchor="middle" class="ps-lab">Toi</text></g>
      <line class="ps-dist" x1="90" y1="200" x2="200" y2="200" stroke="var(--muted)" stroke-dasharray="4 4"/><text class="ps-dt" x="145" y="196" text-anchor="middle"></text>
      <g class="ps-cl">
        <circle class="ps-aura" cx="0" cy="110" r="58"/>
        <rect x="-12" y="140" width="10" height="48" rx="5" fill="#4A4A6A"/><rect x="2" y="140" width="10" height="48" rx="5" fill="#4A4A6A"/>
        <g class="ps-torso">
          <rect x="-16" y="88" width="32" height="56" rx="12" fill="#E7A86B"/>
          <circle cx="0" cy="70" r="15" fill="#F2C9A0"/><path d="M-16 66 q2 -20 18 -19 q16 1 14 21 q-6 -10 -16 -9 q-10 1 -16 7z" fill="#5B3A29"/>
          <g class="ps-eyes"><circle cx="-5" cy="70" r="1.9" fill="#2A2140"/><circle cx="5" cy="70" r="1.9" fill="#2A2140"/></g>
          <path class="ps-m ps-sm" d="M-5 77 q5 5 10 0" fill="none" stroke="#2A2140" stroke-width="1.8" stroke-linecap="round"/><path class="ps-m ps-fl" d="M-5 79 h10" fill="none" stroke="#2A2140" stroke-width="1.8" stroke-linecap="round"/>
          <g class="ps-arm ps-a1"><rect x="-20" y="90" width="8" height="40" rx="4" fill="#D9935A"/><circle cx="-16" cy="131" r="4.5" fill="#F2C9A0"/></g>
          <g class="ps-arm ps-a2"><rect x="12" y="90" width="8" height="40" rx="4" fill="#D9935A"/><circle cx="16" cy="131" r="4.5" fill="#F2C9A0"/><rect x="12.5" y="121" width="7" height="5" rx="1.5" fill="#2A2140"/></g>
        </g>
      </g>
    </svg>
    <div class="ps-out" aria-live="polite"></div></div>`;
  const cl = $('.ps-cl', el);
  const show = k => {
    const p = P[k];
    $$('.ps-tabs .ef-tab', el).forEach(b => b.classList.toggle('on', b.dataset.p === k));
    cl.style.transform = `translateX(${p.x}px)`; cl.dataset.tone = p.tone;
    $('.ps-a1', el).style.transform = `rotate(${p.arms[0]})`; $('.ps-a2', el).style.transform = `rotate(${p.arms[1]})`;
    $('.ps-torso', el).style.transform = `rotate(${p.lean})`; $('.ps-eyes', el).style.transform = `translateX(${p.eye})`;
    $('.ps-sm', el).style.opacity = p.smile ? 1 : 0; $('.ps-fl', el).style.opacity = p.smile ? 0 : 1;
    $('.ps-dist', el).setAttribute('x2', String(p.x - 22)); const dt = $('.ps-dt', el); dt.setAttribute('x', String((90 + p.x - 22) / 2)); dt.textContent = p.d;
    $('.ps-out', el).innerHTML = `<div class="w-card ef-card"><span class="tag ${p.tone === 'good' ? 'good' : 'warn'}">${p.sig}</span><p>${p.h}</p><p><b>Ce que tu fais :</b> ${p.act}</p></div>`;
  };
  el.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b){ show(b.dataset.p); sfx('tick'); } });
  show('ferme');
});

/* 7. Les 20 premières secondes : le chrono des 4 × 20 */
JLG.widget('x20', el => {
  const T = [
    {k:'s', at:0, e:'⏱️', t:'20 secondes', h:'La première impression : ponctualité, tenue soignée, sourire. Une conversation mal partie se rattrape difficilement.'},
    {k:'m', at:5, e:'💬', t:'20 mots', h:'« Bonjour Madame Martin, je suis Jade, de l’étude… » : des mots simples et positifs, le nom du client.'},
    {k:'g', at:10, e:'🤝', t:'20 gestes', h:'Une poignée de main franche, des gestes ouverts : ni bras croisés, ni téléphone à la main.'},
    {k:'c', at:15, e:'📏', t:'20 centimètres', h:'La bonne distance : ni trop près, ni trop loin. Et ton visage : le sourire et le regard.'}
  ];
  const C = 2 * Math.PI * 52;
  el.innerHTML = `<div class="w w-x20">
    <div class="w-head"><span class="eyebrow">Chrono</span><b>Les 20 premières secondes</b><span class="muted">Lance le chrono : pendant ces 20 secondes, tout se joue. Touche une carte pour la lire.</span></div>
    <div class="x2-stage"><div class="x2-ring"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="none" stroke="var(--surface-3)" stroke-width="9"/><circle class="x2-arc" cx="60" cy="60" r="52" fill="none" stroke="var(--accent)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 60 60)"/></svg><div class="x2-n"><b>20</b><span>secondes</span></div></div>
      <div class="x2-tiles">${T.map(t => `<button class="x2-t" data-k="${t.k}"><span>${t.e}</span><b>${t.t}</b></button>`).join('')}</div></div>
    <div class="x2-out" aria-live="polite"><div class="w-card ef-card muted">La méthode des 4 × 20 : secondes, mots, gestes, centimètres.</div></div>
    <div class="x2-par"><span>Loi de Pareto</span><div class="x2-bar"><i></i><b>80 % de la vente</b></div></div>
    <div class="btn-row"><button class="btn btn-primary btn-sm" data-a="go">${icon('play')}Lancer le chrono</button></div></div>`;
  let raf = 0, t0 = 0, lit = -1;
  const tile = k => { const t = T.find(x => x.k === k); $$('.x2-t', el).forEach(b => b.classList.toggle('on', b.dataset.k === k)); $('.x2-out', el).innerHTML = `<div class="w-card ef-card"><b class="w-t">${t.e} ${t.t}</b><p>${t.h}</p></div>`; };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  const frame = now => {
    if (!el.isConnected) return stop();
    const s = (now - t0) / 1000, left = Math.max(0, 20 - s);
    $('.x2-arc', el).style.strokeDashoffset = (C * (1 - left / 20)).toFixed(1);
    $('.x2-n b', el).textContent = Math.ceil(left);
    const k = T.filter(t => s >= t.at).length - 1;
    if (k !== lit){ lit = k; if (k >= 0){ tile(T[k].k); $$('.x2-t', el)[k].classList.add('lit'); sfx('tick'); } }
    if (left > 0){ raf = requestAnimationFrame(frame); return; }
    stop(); el.querySelector('.x2-par').classList.add('done'); sfx('gong'); gxShoot();
    $('.x2-out', el).innerHTML = '<div class="w-card ef-card"><b class="w-t">Temps écoulé !</b><p>Selon ton cours, <b>80 % de la vente</b> vient de se jouer. D’où l’importance de te préparer avant chaque rendez-vous.</p></div>';
    $('[data-a="go"]', el).innerHTML = icon('refresh') + 'Relancer';
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('.x2-t'); if (b){ tile(b.dataset.k); return; }
    if (e.target.closest('[data-a="go"]')){
      stop(); lit = -1; $$('.x2-t', el).forEach(x => x.classList.remove('lit', 'on')); el.querySelector('.x2-par').classList.remove('done');
      if (reduced()){ $('.x2-arc', el).style.strokeDashoffset = C.toFixed(1); $('.x2-n b', el).textContent = '0'; el.querySelector('.x2-par').classList.add('done'); $$('.x2-t', el).forEach(x => x.classList.add('lit')); return; }
      t0 = performance.now(); raf = requestAnimationFrame(frame);
    }
  });
});

/* 8. Le simulateur de visite : mène l’entretien de A à Z */
const VS = [
  {st:'Prise de contact', sc:'Samedi, 10 h. Camille Martin arrive pour visiter la maison des Lilas, avec dix minutes de retard. Elle a l’air pressée.', cl:'Bonjour… désolée, je me suis perdue.', ch:[
    {t:'Bonjour Madame Martin ! Je suis Jade, de l’étude. Ce n’est rien : vous avez trouvé, c’est l’essentiel. On commence par le jardin ?', s:2, f:'Sourire, ton nom, des mots positifs, aucun reproche : tes 20 premières secondes sont réussies.'},
    {t:'Ah, enfin ! J’ai un autre rendez-vous à 11 h, on va devoir faire vite.', s:0, f:'Tu lui reproches son retard et tu la presses : la conversation démarre mal, et elle se rattrape difficilement.'},
    {t:'Bonjour. Bon, voilà la cuisine.', s:1, f:'Pas de faute, mais pas de chaleur : ni présentation, ni sourire.'}]},
  {st:'Découverte des besoins', sc:'Vous êtes dans le salon. Camille regarde autour d’elle sans rien dire.', cl:'', ch:[
    {t:'Qu’est-ce qui compte le plus pour vous dans votre futur logement ?', s:2, f:'Une question ouverte : elle peut développer ses envies. C’est la base de l’écoute active.'},
    {t:'Alors, vous l’achetez ou pas ?', s:0, f:'Une question fermée, beaucoup trop tôt : tu la mets sous pression.'},
    {t:'Vous allez adorer, cette maison est parfaite pour vous.', s:0, f:'Tu argumentes avant même de connaître ses besoins. Écoute d’abord !'}]},
  {st:'Reformulation', sc:'Camille se détend un peu.', cl:'Il nous faut trois chambres, un jardin pour les enfants… et surtout pas de gros travaux.', ch:[
    {t:'Si je comprends bien : trois chambres, un jardin, et pas de gros chantier à prévoir. C’est bien ça ?', s:2, f:'Une reformulation : tu vérifies que tu as compris et tu lui montres que tu l’écoutes.'},
    {t:'D’accord. Et votre budget, c’est combien ?', s:1, f:'Une question fermée utile, mais sans reformulation : elle ne sait pas si tu l’as écoutée.'},
    {t:'Pas de travaux ? Ça n’existe pas, une maison sans travaux !', s:0, f:'Tu juges ses envies : l’écoute active exige de rester bienveillante.'}]},
  {st:'Argumentation', sc:'Vous sortez dans le jardin.', cl:'Alors, qu’est-ce qu’elle a de bien, cette maison ?', ch:[
    {t:'Le jardin de 600 m² est plein sud, et l’école primaire est à cinq minutes à pied.', s:2, f:'L’argument le plus fort en premier, adapté à ses besoins (les enfants, le jardin) et vérifiable.'},
    {t:'Le grenier est aménageable, ça peut toujours servir.', s:1, f:'Un vrai atout, mais pas celui qui répond à ses besoins : garde-le pour plus tard.'},
    {t:'Franchement, c’est une super affaire, faites-moi confiance.', s:0, f:'Un registre familier et aucune preuve : l’argument ne convainc pas.'}]},
  {st:'Devoir d’information', sc:'Camille lève les yeux vers le toit. Tu sais, par le vendeur, que la toiture sera à refaire d’ici deux ans (devis : 18 000 €).', cl:'Et la toiture ? Elle a l’air ancienne…', ch:[
    {t:'Oui : elle sera à refaire d’ici deux ans. Voici le devis du couvreur, 18 000 €. Pensez à l’intégrer à votre budget.', s:2, f:'Tu donnes une information déterminante (art. 1112-1) et tu mets en garde : c’est loyal, et c’est ce qui crée la confiance.'},
    {t:'Elle tiendra encore longtemps, ne vous inquiétez pas.', s:0, f:'Tu caches une information que tu sais déterminante : c’est une réticence dolosive. La vente pourrait être annulée.'},
    {t:'Je ne sais pas, il faudra demander au vendeur.', s:0, f:'Tu le sais ! Te taire, c’est manquer au devoir d’information.'}]},
  {st:'Objection', sc:'Camille fronce les sourcils.', cl:'289 000 €, c’est trop cher pour une maison avec des travaux.', ch:[
    {t:'Je comprends. Regardons ensemble : les maisons vendues dans la rue cette année tournent autour de 3 000 €/m² ; celle-ci est à 2 890 €/m², toiture comprise dans le prix.', s:2, f:'Calme, empathie et preuves vérifiables (les ventes du quartier) : l’objection devient un argument.'},
    {t:'C’est le prix. C’est à prendre ou à laisser.', s:0, f:'Tu fermes la discussion : elle se sent rejetée et ira voir ailleurs.'},
    {t:'Vous ne trouverez pas moins cher, de toute façon.', s:0, f:'Une affirmation sans preuve, qui ressemble à de la pression.'}]},
  {st:'Confidentialité', sc:'Tu sais que les vendeurs divorcent et veulent vendre vite.', cl:'Pourquoi les propriétaires vendent-ils ? Ils sont pressés ?', ch:[
    {t:'Je ne peux pas vous parler de leur situation personnelle. Je peux en revanche tout vous dire sur la maison et le quartier.', s:2, f:'Confidentialité (art. 1112-2) et secret professionnel respectés, avec tact.'},
    {t:'Entre nous, ils divorcent : proposez beaucoup moins, ils accepteront.', s:0, f:'Tu divulgues une information confidentielle et tu trahis ton mandant : faute grave.'},
    {t:'Oui, ils sont très pressés.', s:0, f:'Même à demi-mot, c’est une information confidentielle que tu n’as pas le droit de donner.'}]},
  {st:'Prise de congé', sc:'La visite se termine devant le portail.', cl:'Bon… on va réfléchir.', ch:[
    {t:'Bien sûr, c’est une grande décision. Je vous laisse ma carte et le dossier des diagnostics. On prévoit une deuxième visite samedi, avec les enfants ?', s:2, f:'Tu laisses une bonne image et tu lui donnes envie de revenir : prise de congé réussie.'},
    {t:'D’accord. Au revoir.', s:1, f:'Poli, mais tu la laisses partir sans rien : aucune raison de revenir vers toi.'},
    {t:'Ne réfléchissez pas trop, un autre couple est très intéressé.', s:0, f:'De la pression… et si c’est faux, c’est une manœuvre déloyale.'}]}
];
JLG.widget('visite', el => {
  let k = 0, score = 0, trust = 50, miss = [];
  const face = () => trust >= 70 ? '😊' : trust >= 40 ? '😐' : '😟';
  el.innerHTML = `<div class="w w-vis">
    <div class="w-head"><span class="eyebrow">Simulateur de visite</span><b>La maison des Lilas</b><span class="muted">Tu es la négociatrice. Camille Martin visite. À chaque réplique, choisis ta réponse : sa confiance monte… ou chute.</span></div>
    <div class="vs-top"><div class="vs-steps">${VS.map((s, i) => `<i data-i="${i}" title="${esc(s.st)}"></i>`).join('')}</div><div class="vs-meter"><span class="vs-face" aria-hidden="true">😐</span><span class="vs-bar"><i></i></span><b class="vs-pct">50 %</b><span class="sr-only">de confiance</span></div></div>
    <div class="vs-chat" aria-live="polite"></div>
    <div class="vs-choices"></div></div>`;
  const chat = $('.vs-chat', el), box = $('.vs-choices', el);
  const scroll = () => { chat.scrollTop = chat.scrollHeight; };
  const meter = () => { $('.vs-bar i', el).style.width = trust + '%'; $('.vs-pct', el).textContent = trust + ' %'; const f = $('.vs-face', el); f.textContent = face(); f.classList.remove('bump'); void f.offsetWidth; f.classList.add('bump'); el.querySelector('.vs-meter').dataset.lv = trust >= 70 ? 'hi' : trust >= 40 ? 'mid' : 'lo'; };
  const add = html => { chat.insertAdjacentHTML('beforeend', html); scroll(); };
  const step = () => {
    if (!el.isConnected) return;
    if (k >= VS.length) return end();
    const s = VS[k];
    $$('.vs-steps i', el).forEach((x, j) => { x.className = j < k ? 'done' : j === k ? 'on' : ''; });
    add(`<div class="vs-st">${esc(s.st)}</div><p class="vs-sc">${esc(s.sc)}</p>`);
    box.innerHTML = '';
    const showChoices = () => { box.innerHTML = `<p class="vs-ask">Ta réponse :</p>` + shuffle(s.ch).map(c => `<button class="vs-c" data-t="${esc(c.t)}">${esc(c.t)}</button>`).join(''); };
    if (!s.cl){ add('<div class="vs-msg cl"><span class="vs-av">C</span><p class="vs-b vs-silent">(silence)</p></div>'); showChoices(); return; }
    add('<div class="vs-msg cl vs-typing"><span class="vs-av">C</span><p class="vs-b"><i></i><i></i><i></i></p></div>');
    setTimeout(() => { const t = $('.vs-typing', chat); if (!t) return; t.classList.remove('vs-typing'); $('.vs-b', t).textContent = s.cl; scroll(); showChoices(); }, reduced() ? 0 : 750);
  };
  const choose = (b, ev) => {
    const s = VS[k], c = s.ch.find(x => x.t === b.dataset.t); if (!c) return;
    $$('.vs-c', box).forEach(x => { x.disabled = true; });
    score += c.s; trust = clamp(trust + (c.s === 2 ? 12 : c.s === 1 ? 2 : -14), 0, 100);
    if (c.s < 2) miss.push({st:s.st, best:s.ch.find(x => x.s === 2).t});
    add(`<div class="vs-msg me"><p class="vs-b">${esc(c.t)}</p><span class="vs-av">Toi</span></div><div class="vs-fb ${c.s === 2 ? 'good' : c.s === 1 ? 'mid' : 'bad'}"><b>${c.s === 2 ? 'Excellent' : c.s === 1 ? 'Bof' : 'Aïe'}</b> ${esc(c.f)}</div>`);
    if (c.s === 2){ sfx('ok', k); addXP(5, ev); gxShoot(); } else sfx(c.s ? 'soft' : 'ko');
    meter();
    box.innerHTML = `<button class="btn btn-primary" data-a="next">${k + 1 < VS.length ? 'Continuer la visite' : 'Voir la décision de Camille'}${icon('arrow')}</button>`;
  };
  const end = () => {
    $$('.vs-steps i', el).forEach(x => { x.className = 'done'; });
    const max = VS.length * 2, p = score / max;
    const out = p >= .85 ? {s:'planet', c:'Offre signée !', t:'Camille revient samedi avec ses enfants… et fait une offre au prix !', d:'Contact, besoins, arguments, loyauté, confidentialité : une négociation de pro.'} : p >= .6 ? {s:'rocket', c:'Presque !', t:'Camille hésite : elle rappellera peut-être.', d:'Quelques maladresses ont coûté de la confiance. Relis tes erreurs ci-dessous.'} : {s:null, c:'', t:'Camille est partie voir une autre agence.', d:'La confiance n’est jamais venue. Reprends les étapes C-B-A-O-C et retente ta chance.'};
    addXP(15, {target:el});
    if (p >= .85){ confetti(120); celebrate(1); } else if (p >= .6) sfx('win'); else sfx('ko');
    box.innerHTML = `<div class="result vs-end">${out.s ? stickerHTML(out.s, out.c) : ''}<div class="eyebrow">Fin de la visite · ${score}/${max} points · confiance ${trust} %</div><h2>${out.t}</h2><p class="muted">${out.d}</p>
      ${miss.length ? `<div class="mistakes"><div class="eyebrow">Ce qu’il fallait répondre</div>${miss.map(m => `<div class="mistake"><b>${esc(m.st)}</b>${esc(m.best)}</div>`).join('')}</div>` : ''}
      <div class="btn-row" style="justify-content:center"><button class="btn btn-primary" data-a="again">${icon('refresh')}Rejouer la visite</button></div></div>`;
  };
  box.addEventListener('click', e => {
    const c = e.target.closest('.vs-c'); if (c){ choose(c, e); return; }
    const a = e.target.closest('[data-a]'); if (!a) return;
    if (a.dataset.a === 'next'){ k++; step(); }
    else if (a.dataset.a === 'again'){ k = 0; score = 0; trust = 50; miss = []; chat.innerHTML = ''; meter(); step(); }
  });
  meter(); step();
});
