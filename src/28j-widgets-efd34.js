/* =================== SCHÉMAS — ÉLÉMENTS FONDAMENTAUX DU DROIT, CHAPITRES 3 ET 4 : LA JUSTICE ET LES POUVOIRS PUBLICS =================== */

/* Petits outils partagés */
const efOpts = (a, pool, n = 4) => shuffle([a, ...shuffle(pool.filter(x => x !== a)).slice(0, n - 1)]);
const efDefi = (el, bank, cfg) => fmQuiz(el, {items:bank, n:cfg.n || 8, eyebrow:'Défi', hint:cfg.hint, title:cfg.title, perfect:cfg.perfect, again:cfg.again});

/* Onglets + carte de détail */
function efTabs(el, cfg){
  el.innerHTML = `<div class="w ${cfg.cls}">
    <div class="w-head"><span class="eyebrow">${cfg.eyebrow}</span><b>${cfg.title}</b><span class="muted">${cfg.sub}</span></div>
    <div class="ef-tabs" role="tablist">${cfg.tabs.map(t => `<button class="ef-tab" role="tab" data-k="${t.k}">${t.l}</button>`).join('')}</div>
    <div class="ef-out" aria-live="polite"></div></div>`;
  const out = $('.ef-out', el);
  const show = k => {
    const t = cfg.tabs.find(x => x.k === k);
    $$('.ef-tab', el).forEach(b => { const on = b.dataset.k === k; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    out.innerHTML = `<div class="w-card ef-card">${t.h}</div>`;
  };
  el.addEventListener('click', e => { const b = e.target.closest('.ef-tab'); if (b) show(b.dataset.k); });
  show(cfg.start || cfg.tabs[0].k);
}

/* Pas à pas avec lecture automatique */
function efStepper(el, cfg){
  const S = cfg.steps; let i = 0, timer = null;
  el.innerHTML = `<div class="w ${cfg.cls || ''}">
    ${cfg.head === false ? '' : `<div class="w-head"><span class="eyebrow">${cfg.eyebrow}</span><b>${cfg.title}</b><span class="muted">${cfg.sub}</span></div>`}
    <div class="ef-track${S.length > 5 ? ' ef-many' : ''}" style="--n:${S.length}">${S.map((s, k) => `<button class="ef-node" data-i="${k}" aria-label="Étape ${k + 1}"><span>${k + 1}</span><small>${s.t}</small></button>`).join('')}</div>
    <div class="ef-bar"><u></u></div>
    <div class="ef-step" aria-live="polite"></div>
    <div class="btn-row"><button class="btn" data-a="prev">← Précédent</button><button class="btn btn-primary" data-a="next">Suivant →</button><button class="btn" data-a="play">▶ Lecture</button></div></div>`;
  const stop = () => { if (timer){ clearInterval(timer); timer = null; } const p = $('[data-a="play"]', el); if (p) p.textContent = '▶ Lecture'; };
  const draw = () => {
    $$('.ef-node', el).forEach((n, k) => { n.classList.toggle('on', k === i); n.classList.toggle('done', k < i); });
    $('.ef-bar u', el).style.width = (S.length > 1 ? i / (S.length - 1) * 100 : 100) + '%';
    const s = S[i];
    $('.ef-step', el).innerHTML = `<div class="w-card ef-card"><span class="eyebrow">Étape ${i + 1} sur ${S.length}</span><b class="w-t">${s.t}</b><p>${s.d}</p>${s.who ? `<p class="ef-who">${s.who}</p>` : ''}</div>`;
    $('[data-a="prev"]', el).disabled = i === 0;
    $('[data-a="next"]', el).disabled = i === S.length - 1;
  };
  el.addEventListener('click', e => {
    const n = e.target.closest('.ef-node'), b = e.target.closest('[data-a]');
    if (n){ stop(); i = +n.dataset.i; draw(); }
    else if (b){
      const a = b.dataset.a;
      if (a === 'next'){ stop(); i = Math.min(S.length - 1, i + 1); draw(); }
      if (a === 'prev'){ stop(); i = Math.max(0, i - 1); draw(); }
      if (a === 'play'){
        if (timer) return stop();
        if (i === S.length - 1) i = 0; draw(); b.textContent = '❚❚ Pause';
        timer = setInterval(() => { if (!el.isConnected) return stop(); if (i >= S.length - 1) return stop(); i++; draw(); if (i >= S.length - 1) stop(); }, 2600);
      }
    }
  });
  draw();
}

/* 1. Les huit grands principes de la justice */
JLG.widget('principes', el => {
  const P = [
    {k:'C', t:'Collégialité', d:'Les décisions sont délibérées à plusieurs magistrats.', x:'Une affaire grave est jugée par trois juges : on croise les regards.', n:'Pas universelle : beaucoup d’affaires sont jugées par un juge unique.'},
    {k:'E', t:'Égalité', d:'La même procédure s’applique à toutes les personnes.', x:'Un particulier et une grande entreprise suivent les mêmes règles.', n:'Chacun a les mêmes droits devant le juge.'},
    {k:'G', t:'Gratuité', d:'Le justiciable ne paie pas le juge.', x:'Le juge est payé par l’État, pas par les plaideurs.', n:'Un avocat, un commissaire de justice ou une expertise peuvent coûter.'},
    {k:'P', t:'Publicité', d:'Les audiences sont publiques.', x:'Tout le monde peut assister à l’audience du tribunal.', n:'Le délibéré, lui, est secret.'},
    {k:'C', t:'Continuité', d:'Le fonctionnement de la justice est ininterrompu.', x:'Des permanences existent la nuit et le week-end.', n:'C’est une conséquence du service public.'},
    {k:'C', t:'Contradictoire', d:'Chaque partie connaît les éléments de l’autre et peut les discuter.', x:'Si ton adversaire envoie une pièce au juge, tu dois la recevoir.', n:'C’est la base d’un procès équitable.'},
    {k:'I', t:'Indépendance', d:'Les magistrats du siège sont inamovibles.', x:'On ne peut pas muter un juge parce que sa décision déplaît.', n:'Ne vaut pas pour le parquet, qui est hiérarchisé.'},
    {k:'D', t:'Double degré', d:'On peut faire juger son affaire une seconde fois.', x:'Le jugement du tribunal est rejugé par la cour d’appel.', n:'Fermé sous 5 000 € d’enjeu.'}
  ];
  el.innerHTML = `<div class="w w-prin">
    <div class="w-head"><span class="eyebrow">Document interactif</span><b>Les huit principes de la justice</b><span class="muted">Touche une lettre : « Chaque Élève Gagne Plus Car Chacun s’Investit Dur ».</span></div>
    <div class="pr-grid">${P.map((p, i) => `<button class="pr-t" data-i="${i}"><span class="pr-k">${p.k}</span><b>${p.t}</b></button>`).join('')}</div>
    <div class="pr-out" aria-live="polite"></div></div>`;
  const show = i => {
    const p = P[i]; $$('.pr-t', el).forEach((b, k) => b.classList.toggle('on', k === i));
    $('.pr-out', el).innerHTML = `<div class="w-card ef-card"><b class="w-t">${p.t}</b><p>${p.d}</p><p class="muted"><b>Exemple :</b> ${p.x}</p><p class="muted"><b>À nuancer :</b> ${p.n}</p></div>`;
  };
  el.addEventListener('click', e => { const b = e.target.closest('.pr-t'); if (b) show(+b.dataset.i); });
  show(0);
});

/* 2. Quel tribunal ? — ou défi */
const EF_T = {tj:'Tribunal judiciaire', pr:'Conseil de prud’hommes', co:'Tribunal de commerce', po:'Tribunal de police', cr:'Tribunal correctionnel', as:'Cour d’assises', ad:'Tribunal administratif'};
const EF_AFF = [
  {q:'Deux voisins se disputent la limite de leur terrain.', a:'tj', e:'Litige de droit privé : tribunal judiciaire, juridiction de droit commun.'},
  {q:'Un salarié conteste son licenciement.', a:'pr', e:'Litige individuel entre un employeur et un salarié à l’occasion du contrat de travail.'},
  {q:'Deux commerçants se disputent le paiement d’une marchandise livrée.', a:'co', e:'Litige entre commerçants, relatif à un acte de commerce.'},
  {q:'Un automobiliste roule 10 km/h au-dessus de la vitesse autorisée.', a:'po', e:'C’est une contravention : tribunal de police.'},
  {q:'Un homme est poursuivi pour vol d’un scooter.', a:'cr', e:'Le vol est un délit : tribunal correctionnel.'},
  {q:'Un meurtre est poursuivi.', a:'as', e:'Un crime : cour d’assises (ou, pour certains crimes, cour criminelle départementale).'},
  {q:'La mairie refuse un permis de construire.', a:'ad', e:'Litige avec l’administration : ordre administratif.'},
  {q:'Un couple divorcé demande la liquidation de son régime matrimonial.', a:'tj', e:'C’est le juge aux affaires familiales, qui siège au tribunal judiciaire.'},
  {q:'Des héritiers demandent le partage judiciaire d’une succession.', a:'tj', e:'Tribunal judiciaire, du lieu d’ouverture de la succession.'},
  {q:'Un fonctionnaire conteste une sanction disciplinaire.', a:'ad', e:'Litige avec l’administration.'},
  {q:'Une entreprise commerciale en difficulté demande l’ouverture d’un redressement judiciaire.', a:'co', e:'Les procédures collectives des commerçants relèvent du tribunal de commerce.'},
  {q:'Une personne est poursuivie pour escroquerie.', a:'cr', e:'L’escroquerie est un délit : tribunal correctionnel.'},
  {q:'Une commune est condamnée à indemniser un riverain après des travaux.', a:'ad', e:'Indemnisation d’un préjudice causé par l’administration : juge administratif.'},
  {q:'Un locataire demande à son bailleur privé de réparer le logement.', a:'tj', e:'Tribunal judiciaire (juge des contentieux de la protection).'}
];
JLG.widget('tribunal', (el, o) => {
  if (o && o.mode === 'defi'){
    const pool = Object.values(EF_T);
    return efDefi(el, EF_AFF.map(x => ({q:x.q, a:EF_T[x.a], o:efOpts(EF_T[x.a], pool), e:x.e})), {hint:'Quelle juridiction est compétente ?', title:'Quel tribunal ?', perfect:'Tu as la carte de la justice en tête.', again:'Reprends l’escalier : contravention, délit, crime (police, correctionnel, assises).'});
  }
  el.innerHTML = `<div class="w w-trib">
    <div class="w-head"><span class="eyebrow">Simulateur</span><b>Une affaire, un tribunal</b><span class="muted">Touche une affaire pour voir la juridiction compétente.</span></div>
    <div class="tb-list">${EF_AFF.slice(0, 10).map((x, i) => `<button class="tb-a" data-i="${i}">${x.q}</button>`).join('')}</div>
    <div class="tb-out" aria-live="polite"></div></div>`;
  const show = i => {
    const x = EF_AFF[i], ord = x.a === 'ad' ? 'Ordre administratif' : 'Ordre judiciaire';
    $$('.tb-a', el).forEach((b, k) => b.classList.toggle('on', k === i));
    $('.tb-out', el).innerHTML = `<div class="w-card ef-card"><span class="eyebrow">${ord}</span><b class="w-t">${EF_T[x.a]}</b><p>${x.e}</p></div>`;
  };
  el.addEventListener('click', e => { const b = e.target.closest('.tb-a'); if (b) show(+b.dataset.i); });
  show(0);
});

/* 3. Dans quelle ville ? — ou défi */
JLG.widget('territ', (el, o) => {
  if (o && o.mode === 'defi'){
    const CITIES = ['Lille', 'Lyon', 'Nancy', 'Metz', 'Nantes', 'Toulouse', 'Bordeaux', 'Rennes', 'Dijon', 'Brest', 'Marseille', 'Strasbourg'];
    const items = [];
    for (let i = 0; i < 12; i++){
      const [a, b, c] = shuffle(CITIES).slice(0, 3), t = i % 4;
      if (t === 0) items.push({q:`Règle générale. Le demandeur habite à <b>${a}</b>, le défendeur à <b>${b}</b>. Quel tribunal saisir ?`, a:b, o:[a, b, c], e:'On saisit le tribunal du lieu où demeure le défendeur : le demandeur suit le défendeur.'});
      if (t === 1) items.push({q:`Litige immobilier. Le demandeur habite à <b>${a}</b>, le défendeur à <b>${b}</b>, l’immeuble est situé à <b>${c}</b>. Quel tribunal ?`, a:c, o:[a, b, c], e:'En matière immobilière, c’est le lieu de situation de l’immeuble.'});
      if (t === 2) items.push({q:`Succession. Le défunt avait son dernier domicile à <b>${a}</b>. L’héritier demandeur habite à <b>${b}</b>, le notaire est à <b>${c}</b>. Quel tribunal ?`, a:a, o:[a, b, c], e:'Le lieu d’ouverture de la succession : le dernier domicile du défunt.'});
      if (t === 3) items.push({q:`Contrat. Le demandeur habite à <b>${a}</b>, le défendeur à <b>${b}</b>, la marchandise a été livrée à <b>${c}</b>. Quel tribunal le demandeur ne peut-il PAS saisir ?`, a:a, o:[a, b, c], e:'Il choisit entre le lieu de livraison et le domicile du défendeur, mais pas son propre domicile.'});
    }
    return efDefi(el, items, {hint:'Choisis la ville du tribunal compétent.', title:'Dans quelle ville ?', perfect:'Tu sais toujours où saisir le juge.', again:'Immeuble : lieu du bien. Succession : dernier domicile du défunt. Sinon : le défendeur.'});
  }
  const city = (ic, l, c, hit) => `<span class="tr-c${hit ? ' hit' : ''}"><i>${ic}</i><small>${l}</small><b>${c}</b></span>`;
  const sc = (cs, txt) => `<div class="tr-row">${cs.join('')}</div><p>${txt}</p>`;
  efTabs(el, {cls:'w-terr', eyebrow:'Simulateur', title:'Quel tribunal, selon la matière ?', sub:'Touche une matière : la ville du tribunal compétent s’allume.', tabs:[
    {k:'gen', l:'Règle générale', h:sc([city('🙋', 'Demandeur', 'Lille'), city('🧑‍💼', 'Défendeur', 'Lyon', 1)], '<b>Tribunal de Lyon</b> : le tribunal du lieu où demeure le <b>défendeur</b>. « Le demandeur suit le défendeur ».')},
    {k:'imm', l:'Immobilier', h:sc([city('🙋', 'Demandeur', 'Lille'), city('🧑‍💼', 'Défendeur', 'Lyon'), city('🏠', 'Immeuble', 'Nancy', 1)], '<b>Tribunal de Nancy</b> : le lieu de <b>situation de l’immeuble</b>.')},
    {k:'suc', l:'Succession', h:sc([city('🕯️', 'Dernier domicile du défunt', 'Metz', 1), city('🙋', 'Héritier demandeur', 'Lille'), city('📜', 'Notaire', 'Nancy')], '<b>Tribunal de Metz</b> : le lieu d’<b>ouverture de la succession</b>, c’est-à-dire le dernier domicile du défunt.')},
    {k:'con', l:'Contrat', h:sc([city('🙋', 'Demandeur', 'Lille'), city('🧑‍💼', 'Défendeur', 'Lyon', 1), city('📦', 'Livraison', 'Nancy', 1)], '<b>Au choix du demandeur</b> : Nancy (lieu de livraison de la chose) <b>ou</b> Lyon (domicile du défendeur). Pas Lille.')}
  ]});
});

/* 4. Appel ou cassation ? — ou défi */
JLG.widget('recours', (el, o) => {
  if (o && o.mode === 'defi'){
    const Q = (q, a, o2, e) => ({q, a, o:o2, e});
    const YN = ['Oui', 'Non'];
    return efDefi(el, [
      Q('Enjeu de 3 000 € : peut-on faire appel du jugement ?', 'Non', YN, 'Sous 5 000 €, le jugement est rendu en premier et dernier ressort.'),
      Q('Enjeu de 12 000 € : peut-on faire appel du jugement ?', 'Oui', YN, 'Au-dessus de 5 000 €, l’appel est ouvert.'),
      Q('Quel est le délai d’appel en matière contentieuse ?', '1 mois', ['15 jours', '1 mois', '2 mois', '6 mois'], 'Quinze jours seulement en matière gracieuse et en référé.'),
      Q('Quel est le délai du pourvoi en cassation en matière civile ?', '2 mois', ['15 jours', '1 mois', '2 mois', '1 an'], 'Deux mois.'),
      Q('Quelle juridiction réexamine les faits et le droit ?', 'La cour d’appel', ['La cour d’appel', 'La Cour de cassation'], 'La Cour de cassation ne rejuge pas les faits.'),
      Q('Quelle juridiction vérifie seulement le respect du droit ?', 'La Cour de cassation', ['La cour d’appel', 'La Cour de cassation'], 'Elle contrôle les juges du fond.'),
      Q('Un jugement rendu en dernier ressort peut-il faire l’objet d’un pourvoi en cassation ?', 'Oui', YN, 'Le pourvoi ne dépend pas du montant de l’enjeu.'),
      Q('Comment s’appelle la décision d’une cour d’appel ?', 'Un arrêt', ['Un jugement', 'Un arrêt', 'Une ordonnance', 'Un décret'], 'Le tribunal rend un jugement ; la cour d’appel, un arrêt.'),
      Q('Si la Cour de cassation casse la décision, que se passe-t-il en principe ?', 'L’affaire est renvoyée devant une autre juridiction', ['L’affaire est renvoyée devant une autre juridiction', 'Elle rejuge elle-même le fond', 'Les juges sont condamnés', 'Le procès s’arrête sans suite'], 'La juridiction de renvoi rejuge l’affaire.'),
      Q('Avec un enjeu de 4 800 €, le jugement est rendu…', 'en premier et dernier ressort', ['en premier et dernier ressort', 'en premier ressort seulement'], 'On ne peut pas faire appel.'),
      Q('Lequel est un cas d’ouverture du pourvoi en cassation ?', 'L’absence de base légale', ['L’absence de base légale', 'Un désaccord sur les faits', 'Un témoin qui change de version', 'Le coût du procès'], 'Violation de la loi, de la forme, incompétence, absence de base légale, excès de pouvoir.'),
      Q('Quel principe le droit d’appel illustre-t-il ?', 'Le double degré de juridiction', ['La collégialité', 'Le double degré de juridiction', 'La gratuité', 'La continuité'], 'On peut faire juger son affaire une seconde fois.')
    ], {hint:'Appel, cassation, délais et seuils.', title:'Appel ou cassation ?', perfect:'Tu connais les voies de recours.', again:'Appel : refait tout, 1 mois, au-dessus de 5 000 €. Cassation : le droit seulement, 2 mois.'});
  }
  el.innerHTML = `<div class="w w-rec">
    <div class="w-head"><span class="eyebrow">Simulateur</span><b>Quelles voies de recours ?</b><span class="muted">Fais glisser l’enjeu du litige : l’escalier s’adapte.</span></div>
    <label class="rp-f"><span>Enjeu du litige : <output class="rc-v">3 000</output> €</span><input type="range" min="500" max="15000" step="100" value="3000"></label>
    <div class="rc-ladder">
      <div class="rc-box on"><i>🏛️</i><b>Tribunal</b><small>Jugement</small></div>
      <div class="rc-arr app"><span>Appel</span></div>
      <div class="rc-box app"><i>⚖️</i><b>Cour d’appel</b><small>Arrêt</small></div>
      <div class="rc-arr cass"><span>Pourvoi</span></div>
      <div class="rc-box cass"><i>🏰</i><b>Cour de cassation</b><small>Le droit seulement</small></div>
    </div>
    <div class="rc-out w-card" aria-live="polite"></div></div>`;
  const inp = $('input', el);
  const calc = () => {
    const v = +inp.value, open = v > 5000;
    $('.rc-v', el).textContent = frN(v);
    $$('.app', el).forEach(n => n.classList.toggle('shut', !open));
    $('.rc-out', el).innerHTML = open
      ? `<b class="w-t">Premier ressort : l’appel est ouvert</b><p>Au-dessus de 5 000 €, tu peux faire <b>appel dans un mois</b> : la cour d’appel rejuge tout et rend un <b>arrêt</b>. Ensuite, un <b>pourvoi en cassation</b> reste possible, dans <b>deux mois</b>.</p>`
      : `<b class="w-t">Premier et dernier ressort : pas d’appel</b><p>Sous 5 000 €, l’appel est <b>fermé</b>. Il reste le <b>pourvoi en cassation</b> (deux mois), qui contrôle seulement l’application du droit.</p>`;
  };
  inp.addEventListener('input', calc); calc();
});

/* 5. Les quatre phases du procès civil */
JLG.widget('proced', el => {
  efStepper(el, {cls:'w-proc', eyebrow:'Pas à pas', title:'Le procès civil en quatre phases', sub:'Touche une étape, ou lance la lecture.', steps:[
    {t:'Demande', d:'Le demandeur saisit le tribunal par <b>assignation</b> (acte du commissaire de justice) ou par <b>requête conjointe</b>. La demande indique la juridiction, l’objet, l’argumentation et la comparution.', who:'Qui agit : le demandeur, un commissaire de justice'},
    {t:'Mise en état', d:'Le juge vérifie que le dossier est complet et que les parties se sont communiqué leurs arguments et leurs preuves. Il peut ordonner des mesures d’instruction, puis rend une <b>ordonnance de clôture</b>.', who:'Qui agit : le juge de la mise en état, les avocats'},
    {t:'Audience', d:'Elle est <b>publique</b> : audition des parties, plaidoiries et répliques des avocats, conclusions du ministère public.', who:'Qui agit : les avocats, le ministère public'},
    {t:'Jugement', d:'Les juges <b>délibèrent en secret</b>, puis le jugement est <b>prononcé</b>, rédigé et expédié aux parties. Ensuite : appel ou cassation si les conditions sont réunies.', who:'Qui agit : le tribunal'}
  ]});
});

/* 6. Les pouvoirs : qui fait quoi ? — ou défi */
JLG.widget('pouvoirs', (el, o) => {
  const P = ['Le Parlement', 'Le gouvernement', 'Le président de la République', 'Le Premier ministre', 'Le Conseil constitutionnel', 'Les juridictions'];
  if (o && o.mode === 'defi'){
    const q = (t, a, e) => ({q:t, a, o:efOpts(a, P), e});
    return efDefi(el, [
      q('Qui discute et vote les lois ?', 'Le Parlement', 'Le pouvoir législatif : Assemblée nationale et Sénat.'),
      q('Qui exécute les lois ?', 'Le gouvernement', 'Le pouvoir exécutif.'),
      q('Qui juge les litiges ?', 'Les juridictions', 'Le pouvoir judiciaire.'),
      q('Qui peut dissoudre l’Assemblée nationale ?', 'Le président de la République', 'Article 12 de la Constitution.'),
      q('Qui contrôle la conformité des lois à la Constitution ?', 'Le Conseil constitutionnel', 'Créé en 1958.'),
      q('Qui nomme le Premier ministre ?', 'Le président de la République', 'Il nomme ensuite les ministres sur proposition du Premier ministre.'),
      q('Qui promulgue les lois ?', 'Le président de la République', 'Puis elles sont publiées au Journal officiel.'),
      q('Qui dirige l’action du gouvernement ?', 'Le Premier ministre', 'Article 21 de la Constitution.'),
      q('Qui préside le Conseil des ministres ?', 'Le président de la République', 'Il réunit le gouvernement.'),
      q('Qui vérifie la régularité de l’élection présidentielle ?', 'Le Conseil constitutionnel', 'Et celle des autres élections nationales et des référendums.'),
      q('Qui peut être renversé par une motion de censure ?', 'Le gouvernement', 'L’Assemblée nationale peut le renverser (art. 49).'),
      q('Qui juge un citoyen poursuivi pour vol ?', 'Les juridictions', 'Le tribunal correctionnel.'),
      q('Qui est responsable devant l’Assemblée nationale ?', 'Le Premier ministre', 'Il engage la responsabilité du gouvernement (art. 49).')
    ], {hint:'Quelle institution, quel pouvoir ?', title:'Qui détient quel pouvoir ?', perfect:'La séparation des pouvoirs n’a plus de secret pour toi.', again:'V E J : le Parlement Vote, le gouvernement Exécute, les juges Jugent.'});
  }
  const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  efTabs(el, {cls:'w-pouv', eyebrow:'Schéma', title:'Les pouvoirs de l’État', sub:'Touche un pouvoir pour voir qui l’exerce.', tabs:[
    {k:'leg', l:'Législatif', h:`<b class="w-t">Voter la loi</b><p>Le <b>Parlement</b>, en deux chambres :</p>${li(['<b>Assemblée nationale</b> : 577 députés, 5 ans, suffrage direct', '<b>Sénat</b> : 348 sénateurs, 6 ans, suffrage indirect'])}<p class="muted">Il peut renverser le gouvernement (motion de censure).</p>`},
    {k:'exe', l:'Exécutif', h:`<b class="w-t">Exécuter la loi</b><p>Le <b>gouvernement</b> et le <b>président de la République</b> :</p>${li(['<b>Président</b> : élu 5 ans, nomme le Premier ministre, promulgue la loi, peut dissoudre l’Assemblée', '<b>Premier ministre</b> : dirige l’action du gouvernement, décrets', '<b>Ministres</b> : gèrent leur ministère, arrêtés'])}<p class="muted">Il est responsable devant l’Assemblée nationale (art. 49).</p>`},
    {k:'jud', l:'Judiciaire', h:`<b class="w-t">Juger</b><p>Les <b>juridictions</b>, en deux ordres :</p>${li(['<b>Ordre judiciaire</b> : Cour de cassation au sommet', '<b>Ordre administratif</b> : Conseil d’État au sommet'])}<p class="muted">Le Tribunal des conflits règle les conflits de compétence.</p>`},
    {k:'cc', l:'Conseil constitutionnel', h:`<b class="w-t">Garder la Constitution</b><p>Il ne fait pas partie des trois pouvoirs : il les <b>contrôle</b>.</p>${li(['<b>9 membres</b> pour 9 ans', 'Vérifie la conformité des lois à la Constitution', 'Vérifie la régularité des élections', 'QPC depuis 2008'])}`}
  ]});
});

/* 7. Le parcours d’une loi — ou défi */
JLG.widget('navette', (el, o) => {
  if (o && o.mode === 'defi'){
    const Q = (q, a, o2, e) => ({q, a, o:o2, e});
    return efDefi(el, [
      Q('Qui propose un projet de loi ?', 'Le gouvernement', ['Le gouvernement', 'Un député', 'Un sénateur', 'Le Conseil constitutionnel'], 'Une proposition de loi, elle, vient d’un parlementaire.'),
      Q('Qui dépose une proposition de loi ?', 'Un parlementaire', ['Le gouvernement', 'Un parlementaire', 'Le préfet', 'Un juge'], 'Député ou sénateur.'),
      Q('Comment s’appelle le va-et-vient d’un texte entre les deux chambres ?', 'La navette', ['La navette', 'La censure', 'La dissolution', 'La promulgation'], 'Jusqu’à adoption dans les mêmes termes.'),
      Q('Qu’est-ce qu’un amendement ?', 'Une modification proposée à un texte', ['Une modification proposée à un texte', 'Le vote final', 'Un recours devant un juge', 'Une élection'], 'On amende un texte en cours de discussion.'),
      Q('Composition de la commission mixte paritaire ?', '7 députés et 7 sénateurs', ['7 députés et 7 sénateurs', '5 députés et 5 sénateurs', '9 députés et 9 sénateurs', '577 députés et 348 sénateurs'], 'Elle cherche un texte commun.'),
      Q('Qui a le dernier mot si le désaccord persiste ?', 'L’Assemblée nationale', ['L’Assemblée nationale', 'Le Sénat', 'Le président', 'Le Conseil constitutionnel'], 'À la demande du gouvernement.'),
      Q('Qui promulgue la loi ?', 'Le président de la République', ['Le Premier ministre', 'Le président de la République', 'Le Sénat', 'Le préfet'], 'Dans un délai de quinze jours.'),
      Q('Où la loi est-elle publiée ?', 'Au Journal officiel', ['Au Journal officiel', 'À la préfecture seulement', 'Chez le notaire', 'Au greffe du tribunal'], 'Elle entre en vigueur après publication.'),
      Q('Dans quel délai le président promulgue-t-il la loi ?', '15 jours', ['48 heures', '15 jours', '3 mois', '1 an'], 'À compter de la transmission de la loi définitivement adoptée.'),
      Q('Qui peut saisir le Conseil constitutionnel avant la promulgation depuis 1974 ?', '60 députés ou 60 sénateurs', ['60 députés ou 60 sénateurs', 'Tout citoyen', 'Les maires', 'Les préfets'], 'En plus des quatre plus hautes autorités de l’État.'),
      Q('Pour être votée sans accord en commission mixte, un texte doit…', 'être adopté dans les mêmes termes par les deux chambres', ['être adopté dans les mêmes termes par les deux chambres', 'être voté par le Sénat seul', 'être signé par le président seul', 'être publié par le gouvernement'], 'Sinon, on passe par la commission mixte paritaire, puis le dernier mot.')
    ], {hint:'Du dépôt du texte à sa publication.', title:'Le parcours d’une loi', perfect:'Tu peux suivre une loi de bout en bout.', again:'Dépôt, deux chambres (navette), CMP si désaccord, dernier mot à l’Assemblée, promulgation, Journal officiel.'});
  }
  const common = [
    {t:'Dépôt', d:'Un <b>projet de loi</b> est déposé par le gouvernement (après un Conseil des ministres) ; une <b>proposition de loi</b> est déposée par un ou des parlementaires.', who:'Qui agit : le gouvernement ou les parlementaires'},
    {t:'1re chambre', d:'Le texte est étudié en <b>commission</b>, puis discuté en séance publique, <b>amendé</b>, et voté.', who:'Qui agit : députés ou sénateurs'},
    {t:'2e chambre', d:'La seconde chambre étudie à son tour le texte. Elle peut le voter tel quel, ou le <b>modifier</b>.', who:'Qui agit : l’autre assemblée'}
  ];
  const D = {
    acc:[...common, {t:'Accord', d:'Les deux chambres ont adopté <b>le même texte</b> : la loi est votée.'}, {t:'Contrôle', d:'Avant la promulgation, le <b>Conseil constitutionnel</b> peut être saisi (4 autorités, ou 60 députés ou 60 sénateurs).'}, {t:'Promulgation', d:'Le <b>président de la République promulgue</b> la loi dans les quinze jours. Elle est publiée au <b>Journal officiel</b>.'}],
    dis:[...common, {t:'Désaccord', d:'Les deux chambres votent des textes différents : la navette continue.'}, {t:'CMP', d:'Une <b>commission mixte paritaire</b> (7 députés, 7 sénateurs) cherche un texte de compromis.'}, {t:'Dernier mot', d:'Si elle échoue, après de nouvelles lectures, le gouvernement peut donner le <b>dernier mot à l’Assemblée nationale</b>.'}, {t:'Contrôle', d:'Le <b>Conseil constitutionnel</b> peut être saisi avant la promulgation.'}, {t:'Promulgation', d:'Le <b>président promulgue</b> la loi. Publication au <b>Journal officiel</b>.'}]
  };
  el.innerHTML = `<div class="w w-nav">
    <div class="w-head"><span class="eyebrow">Pas à pas</span><b>Le parcours d’une loi</b><span class="muted">Les deux chambres s’accordent-elles ? Choisis le scénario.</span></div>
    <div class="ef-tabs"><button class="ef-tab on" data-m="acc">Elles sont d’accord</button><button class="ef-tab" data-m="dis">Elles sont en désaccord</button></div>
    <div class="nv-in"></div></div>`;
  const mount = m => { $$('.ef-tab', el).forEach(b => b.classList.toggle('on', b.dataset.m === m)); efStepper($('.nv-in', el), {head:false, cls:'w-nvs', steps:D[m]}); const w = $('.nv-in .w', el); if (w){ w.style.padding = '0'; w.style.border = '0'; w.style.background = 'none'; } };
  el.addEventListener('click', e => { const b = e.target.closest('.ef-tab[data-m]'); if (b) mount(b.dataset.m); });
  mount('acc');
});

/* 8. La question prioritaire de constitutionnalité */
JLG.widget('qpc', el => {
  efStepper(el, {cls:'w-qpc', eyebrow:'Pas à pas', title:'Le parcours d’une QPC', sub:'Du procès au Conseil constitutionnel.', steps:[
    {t:'Un procès', d:'Un citoyen est partie à un <b>procès</b>. Son avocat soutient qu’une <b>loi déjà promulguée</b>, applicable au litige, porte atteinte à un droit garanti par la Constitution.', who:'Qui agit : une partie devant le juge saisi'},
    {t:'Le filtre du juge', d:'Le juge vérifie : une <b>loi</b> applicable au litige ? <b>Pas déjà déclarée conforme</b> ? Une question <b>nouvelle ou sérieuse</b> ?', who:'Qui agit : le tribunal ou la cour'},
    {t:'Transmission', d:'S’il est convaincu, il transmet à la <b>Cour de cassation</b> (ordre judiciaire) ou au <b>Conseil d’État</b> (ordre administratif).', who:'Qui agit : le juge'},
    {t:'Le second filtre', d:'La Cour de cassation ou le Conseil d’État décide de <b>saisir ou non</b> le Conseil constitutionnel.', who:'Qui agit : les cours suprêmes'},
    {t:'La décision', d:'Le <b>Conseil constitutionnel statue dans les trois mois</b>. Si la loi est inconstitutionnelle, elle est <b>abrogée</b>.', who:'Qui agit : le Conseil constitutionnel'}
  ]});
});

/* 9. Les collectivités locales — ou défi */
JLG.widget('collec', (el, o) => {
  if (o && o.mode === 'defi'){
    const L = ['La commune', 'Le département', 'La région'];
    const q = (t, a, e) => ({q:t, a, o:L, e});
    return efDefi(el, [
      q('Qui délivre le permis de construire ?', 'La commune', 'Urbanisme : mission de proximité.'),
      q('Qui gère les collèges ?', 'Le département', 'Les lycées relèvent de la région.'),
      q('Qui gère les lycées ?', 'La région', 'Elle assure aussi la formation professionnelle.'),
      q('Qui verse le RSA ?', 'Le département', 'L’action sociale est sa vocation prioritaire.'),
      q('Qui tient l’état civil (naissances, mariages, décès) ?', 'La commune', 'C’est le maire, en tant qu’officier d’état civil.'),
      q('Qui organise la formation professionnelle ?', 'La région', 'Avec l’aménagement du territoire.'),
      q('Qui gère les routes départementales ?', 'Le département', 'Grands équipements et voirie.'),
      q('Qui gère les écoles primaires ?', 'La commune', 'L’enseignement primaire est communal.'),
      q('Qui organise les transports régionaux (TER) ?', 'La région', 'Mission de planification.'),
      q('Qui finance le service départemental d’incendie et de secours (SDIS) ?', 'Le département', 'Secours et incendie.'),
      q('Qui s’occupe de l’aide sociale à l’enfance ?', 'Le département', 'Mission de solidarité.'),
      q('Qui adopte le plan local d’urbanisme (souvent au niveau intercommunal) ?', 'La commune', 'Urbanisme : commune ou intercommunalité.'),
      q('Qui planifie l’aménagement du territoire à grande échelle ?', 'La région', 'Mission de planification.'),
      q('Qui verse l’allocation personnalisée d’autonomie ?', 'Le département', 'Action sociale.')
    ], {hint:'Proximité, solidarité, planification.', title:'Commune, département ou région ?', perfect:'À chaque niveau, ses compétences.', again:'P.S.P. : Proximité (commune), Solidarité (département), Planification (région).'});
  }
  const li = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  efTabs(el, {cls:'w-col', eyebrow:'Schéma', title:'Trois niveaux de collectivités', sub:'Touche un niveau pour voir sa carte d’identité.', tabs:[
    {k:'com', l:'Commune', h:`<span class="eyebrow">Proximité</span><b class="w-t">La commune</b><p><b>34 875</b> communes (1er janvier 2026). Le plus ancien niveau : elle a remplacé la paroisse.</p><p class="muted">Conseil municipal, puis maire (élu par le conseil).</p>${li(['Urbanisme : plan local d’urbanisme, permis de construire', 'Écoles primaires, voirie communale', 'État civil, police du maire', 'Développement économique local'])}`},
    {k:'dep', l:'Département', h:`<span class="eyebrow">Solidarité</span><b class="w-t">Le département</b><p><b>101</b> départements (96 en métropole, 5 outre-mer). Créé à la Révolution.</p><p class="muted">Conseil départemental, puis son président.</p>${li(['Action sociale : ASE, RSA, APA', 'Routes départementales, ports, aérodromes', 'Collèges', 'Aménagement rural, secours et incendie (SDIS)'])}`},
    {k:'reg', l:'Région', h:`<span class="eyebrow">Planification</span><b class="w-t">La région</b><p><b>13</b> régions métropolitaines depuis 2016, plus l’outre-mer. Collectivité depuis 1982.</p><p class="muted">Conseil régional, puis son président.</p>${li(['Aménagement du territoire, environnement', 'Formation professionnelle, coordination de l’emploi', 'Développement économique', 'Lycées, transports régionaux'])}`}
  ]});
});
