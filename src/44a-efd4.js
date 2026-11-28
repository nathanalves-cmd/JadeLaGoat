JLG.chapter({
  id:'efd4', subject:'efd', order:4, num:'4', added:'2026-11-28', minutes:50,
  kicker:'Chapitre 4', short:'Les pouvoirs publics', title:'Les pouvoirs publics', titleHtml:'Les pouvoirs <em>publics</em>',
  intro:'Qui fait la loi ? Qui l’applique ? Qui vérifie qu’elle respecte la Constitution ? Et qui s’occupe de ta commune, de ton collège ou de ta route ? Ce chapitre te présente les institutions de l’État (Parlement, gouvernement, Conseil constitutionnel) puis les collectivités locales (communes, départements, régions). Pour un collaborateur de notaire, c’est la base : tu rédiges des actes qui s’appliquent sous l’autorité de ces pouvoirs, et tu perçois pour eux une partie des impôts de chaque vente.',
  objectives:['Définir les pouvoirs publics et la séparation des pouvoirs', 'Décrire le Parlement, le président de la République, le Premier ministre et les ministres', 'Expliquer le rôle du Conseil constitutionnel et la question prioritaire de constitutionnalité (QPC)', 'Distinguer déconcentration et décentralisation', 'Citer les trois collectivités locales, leurs organes et leurs compétences', 'Relier les pouvoirs publics à la pratique notariale (urbanisme, droits de mutation)'],
  prereq:'<a href="#ch-efd1" data-go="ch-efd1">les droits objectifs</a> (la hiérarchie des normes : Constitution, loi, règlement) et <a href="#ch-efd3" data-go="ch-efd3">l’organisation judiciaire</a> (le pouvoir judiciaire).',
  traps:[
    {t:'Sénat : six ans, par moitié', h:'Ton cours écrit « 3 ans, renouvelables par tiers tous les trois ans ». C’est l’ancien système. Les sénateurs sont élus pour <b>6 ans</b> et le Sénat est <b>renouvelé par moitié tous les 3 ans</b>.'},
    {t:'Trois « Conseils » à ne pas confondre', h:'Le <b>Conseil constitutionnel</b> contrôle les lois. Le <b>Conseil d’État</b> juge l’administration et conseille le gouvernement. Le <b>Conseil des ministres</b> réunit le président et le gouvernement.'},
    {t:'Les chiffres 5-5-6-6', h:'Assemblée nationale : <b>5 ans</b>. Président de la République : <b>5 ans</b>. Sénat : <b>6 ans</b>. Conseils locaux (municipal, départemental, régional) : <b>6 ans</b>.'},
    {t:'Déconcentration ≠ décentralisation', h:'<b>Déconcentrer</b> : l’État envoie ses représentants (le préfet) sur le terrain. <b>Décentraliser</b> : l’État transfère des compétences à des collectivités élues, autonomes.'},
    {t:'Gouvernement ou Premier ministre ?', h:'La Constitution dit que c’est le <b>gouvernement</b> qui « détermine et conduit la politique de la Nation » (art. 20). Le Premier ministre « dirige l’action du gouvernement » (art. 21).'},
    {t:'Contrôle a priori ≠ QPC', h:'Avant la promulgation, seules des autorités (président, Premier ministre, présidents des assemblées, 60 députés ou 60 sénateurs) saisissent le Conseil. Après la promulgation, <b>tout citoyen</b> peut soulever une <b>QPC</b> à l’occasion d’un procès.'},
    {t:'Deux lois de 2015, deux sujets', h:'La <b>loi du 16 janvier 2015</b> a redessiné la carte des régions (22 devenant 13). La <b>loi NOTRe du 7 août 2015</b> a réparti leurs compétences. Ton cours les mélange.'},
    {t:'Combien de communes ?', h:'Ton cours dit 36 500. Au 1er janvier 2026, la France compte <b>34 875 communes</b> (fusions depuis les années 2000).'},
    {t:'Décret ou arrêté ?', h:'Un <b>décret</b> est pris par le président ou le Premier ministre. Un <b>arrêté</b> est pris par un ministre, un préfet ou un maire.'},
    {t:'DGF, pas DGD', h:'La grande dotation de l’État aux collectivités est la <b>DGF</b> (dotation globale de fonctionnement). La DGD (dotation générale de décentralisation) compense seulement certains transferts de compétences.'}
  ],
  sections:[
    {id:'trois', n:'I', eyebrow:'Le principe', title:'Les trois grands pouvoirs', blocks:[
      {t:'def', term:'Pouvoirs publics', h:'Les organes de représentation qui peuvent <b>prendre des décisions</b> pour la collectivité qu’ils représentent et <b>les faire respecter par la contrainte</b>.'},
      {t:'p', h:'Notre nation repose sur la <b>séparation des pouvoirs</b> : trois fonctions, confiées à trois organes différents, pour qu’aucun n’abuse de sa force.'},
      {t:'widget', w:'pouvoirs'},
      {t:'table', head:['Pouvoir', 'Sa fonction', 'Qui l’exerce'], rows:[
        ['<b>Législatif</b>', 'Discuter et voter les lois', 'Le <b>Parlement</b> (Assemblée nationale et Sénat)'],
        ['<b>Exécutif</b>', 'Exécuter les lois', 'Le <b>gouvernement</b> (et le président de la République)'],
        ['<b>Judiciaire</b>', 'Juger', 'Les <b>juridictions</b>']]},
      {t:'tip', k:'memo', title:'V.E.J.', h:'Le Parlement <b>V</b>ote, le gouvernement <b>E</b>xécute, les juges <b>J</b>ugent : <b>V E J</b>.'},
      {t:'tip', k:'info', h:'La séparation des pouvoirs vient de <b>Montesquieu</b> et figure à l’article 16 de la Déclaration des droits de l’homme et du citoyen de 1789. Sous la Ve République, elle est « souple » : le gouvernement et le Parlement collaborent et se contrôlent, par exemple avec la motion de censure ou la dissolution.'}
    ]},
    {id:'parlement', n:'II', eyebrow:'Le pouvoir législatif', title:'Le Parlement', blocks:[
      {t:'p', h:'Le Parlement se compose de <b>deux chambres</b> : l’Assemblée nationale et le Sénat. On parle de « bicamérisme ».'},
      {t:'vs', a:{title:'Assemblée nationale', items:['<b>577 députés</b>', 'Élus au suffrage universel <b>direct</b>', 'Mandat de <b>5 ans</b>', 'Peut être dissoute par le président de la République', 'Peut renverser le gouvernement']}, b:{title:'Sénat', items:['<b>348 sénateurs</b>', 'Élus au suffrage universel <b>indirect</b> (par des grands électeurs : élus locaux)', 'Mandat de <b>6 ans</b>', 'Renouvelé par <b>moitié</b> tous les 3 ans', 'Ne peut pas être dissous']}},
      {t:'tip', k:'prof', title:'Sénat : une correction importante', h:'Ton cours écrit que les sénateurs sont élus « pour 3 ans renouvelables par tiers tous les trois ans ». C’est inexact aujourd’hui. Le mandat est de <b>6 ans</b>, et le Sénat se renouvelle par <b>moitié</b> tous les <b>trois ans</b> (depuis 2003, le mandat est passé de 9 à 6 ans, et le renouvellement par tiers a été remplacé par un renouvellement par moitié).'},
      {t:'h3', h:'Comment une loi est votée : la navette'},
      {t:'p', h:'Les <b>projets de loi</b> viennent du gouvernement ; les <b>propositions de loi</b> viennent de parlementaires. Le texte passe <b>successivement devant les deux chambres</b>, qui le modifient par des <b>amendements</b>, jusqu’à ce qu’elles l’adoptent <b>dans les mêmes termes</b> : c’est la <b>navette</b>.'},
      {t:'widget', w:'navette'},
      {t:'list', items:['<b>Si les deux chambres ne s’accordent pas</b> : une <b>commission mixte paritaire</b> (7 députés, 7 sénateurs) cherche un texte de compromis.', '<b>Si le désaccord persiste</b> : le gouvernement peut demander à l’<b>Assemblée nationale</b> de décider en dernier ressort (« le dernier mot »).', '<b>Après le vote</b> : le Conseil constitutionnel peut être saisi, puis le président de la République <b>promulgue</b> la loi, qui est publiée au <b>Journal officiel</b>.']},
      {t:'p', h:'Le Parlement se réunit en <b>sessions</b> (la session ordinaire dure d’octobre à fin juin). Les séances sont <b>publiques</b>, le vote se fait notamment par voie <b>électronique</b>.'},
      {t:'tip', k:'ex', h:'La loi qui a créé le PACS (1999) ou celle qui a réformé les successions (2006) sont passées par cette navette. Comme futur collaborateur de notaire, tu appliqueras chaque jour des lois votées de cette façon.'}
    ]},
    {id:'executif', n:'III', eyebrow:'Le pouvoir exécutif', title:'Le gouvernement : président, Premier ministre, ministres', blocks:[
      {t:'h3', h:'Le président de la République'},
      {t:'p', h:'Il est élu au <b>suffrage universel direct</b> pour <b>5 ans</b> (le quinquennat date de 2000, et il est limité à deux mandats consécutifs depuis 2008). Il incarne l’État.'},
      {t:'list', items:['<b>Représentant de l’État et chef des armées</b> ; garant de l’indépendance nationale et de l’intégrité du territoire.', 'Il <b>veille au respect de la Constitution</b> et des traités.', 'Il <b>nomme le Premier ministre</b>, puis les membres du gouvernement <b>sur proposition</b> de celui-ci.', 'Il <b>préside le Conseil des ministres</b>.', 'Il peut <b>dissoudre l’Assemblée nationale</b> (art. 12), avoir recours au <b>référendum</b> et <b>promulguer les lois</b>.']},
      {t:'tip', k:'ex', h:'Dernière dissolution en date : le <b>9 juin 2024</b>. Elle a provoqué des élections législatives anticipées quelques semaines plus tard (les 30 juin et 7 juillet 2024).'},
      {t:'h3', h:'Le Premier ministre'},
      {t:'p', h:'Il est <b>nommé par le président</b>. Il <b>dirige l’action du gouvernement</b>, dispose du <b>pouvoir réglementaire</b> (il prend des décrets) et prépare des <b>projets de loi</b>. Il est <b>responsable devant l’Assemblée nationale</b>, qui peut renverser le gouvernement par :'},
      {t:'list', items:['la <b>question de confiance</b> (le gouvernement engage sa responsabilité, art. 49)', 'la <b>motion de censure</b> (l’Assemblée vote contre le gouvernement, art. 49)']},
      {t:'tip', k:'prof', title:'Qui détermine la politique de la Nation ?', h:'Ton cours attribue ce rôle au Premier ministre. La Constitution (art. 20) l’attribue au <b>gouvernement</b> tout entier. Le Premier ministre, lui, <b>dirige l’action du gouvernement</b> (art. 21). Cette nuance compte surtout en période de <b>cohabitation</b> (président et majorité de bords opposés).'},
      {t:'h3', h:'Les ministres'},
      {t:'p', h:'Nommés par le président <b>sur proposition du Premier ministre</b>, ils dirigent leur ministère, peuvent prendre des <b>arrêtés</b> dans leur domaine, et ont un <b>pouvoir hiérarchique</b> sur les fonctionnaires.'},
      {t:'table', head:['', 'Président', 'Premier ministre', 'Ministres'], rows:[
        ['<b>Désignation</b>', 'Élu (suffrage direct, 5 ans)', 'Nommé par le président', 'Nommés par le président, sur proposition du Premier ministre'],
        ['<b>Acte typique</b>', 'Promulgue la loi, décrets en Conseil des ministres', 'Décrets', 'Arrêtés'],
        ['<b>Contrôle</b>', 'Peut dissoudre l’Assemblée', 'Responsable devant l’Assemblée nationale', 'Dépendent du gouvernement']]}
    ]},
    {id:'constit', n:'IV', eyebrow:'Le gardien de la Constitution', title:'Le Conseil constitutionnel', blocks:[
      {t:'p', h:'Créé par la Constitution de <b>1958</b>, il vérifie la <b>conformité des lois à la Constitution</b> et la <b>régularité des élections</b> (présidentielle, législatives, sénatoriales, référendum).'},
      {t:'chips', groups:[{label:'À retenir sur le Conseil', items:[
        {l:'Composition', h:'<b>9 membres</b> nommés pour <b>9 ans</b> (non renouvelable) : 3 par le président de la République, 3 par le président de l’Assemblée nationale, 3 par le président du Sénat. Le Conseil se renouvelle par tiers tous les 3 ans.'},
        {l:'Membres de droit', h:'Les <b>anciens présidents de la République</b> sont membres de droit (certains ont renoncé à siéger).'},
        {l:'Saisine avant la promulgation', h:'Jusqu’en 1974 : seulement le président de la République, le Premier ministre, le président de l’Assemblée et celui du Sénat. <b>Depuis la révision de 1974</b> : aussi <b>60 députés ou 60 sénateurs</b> (l’article 61).'},
        {l:'Question prioritaire de constitutionnalité', h:'<b>Révision du 23 juillet 2008</b> (article 61-1) : tout citoyen peut contester la constitutionnalité d’une <b>loi déjà promulguée</b>, à l’occasion d’un procès.'}]}]},
      {t:'widget', w:'qpc'},
      {t:'steps', items:[
        {l:'<b>Dans un procès</b>, une partie soulève la QPC devant le juge (tribunal ou cour).'},
        {l:'Le juge vérifie que la question est <b>recevable</b> : une loi applicable au litige, pas déjà jugée conforme, une question nouvelle ou sérieuse.'},
        {l:'Il la <b>transmet</b> à la <b>Cour de cassation</b> (ordre judiciaire) ou au <b>Conseil d’État</b> (ordre administratif).'},
        {l:'Ces cours décident de la renvoyer, ou non, au <b>Conseil constitutionnel</b>.'},
        {l:'Le Conseil <b>statue dans les trois mois</b>. Si la loi est inconstitutionnelle, elle est abrogée.'}]},
      {t:'tip', k:'memo', title:'Le Conseil des 9', h:'<b>9 membres, 9 ans</b>. Et pour la QPC : « <b>Q</b>uestion <b>P</b>osée <b>C</b>hez le juge » : c’est toujours à l’occasion d’un procès.'},
      {t:'tip', k:'piege', title:'Ne confonds pas', h:'<b>Conseil constitutionnel</b> : contrôle la loi. <b>Conseil d’État</b> : juge suprême de l’administration. <b>Conseil des ministres</b> : réunion du gouvernement autour du président.'}
    ]},
    {id:'local', n:'V', eyebrow:'Au plus près des citoyens', title:'Les pouvoirs publics locaux', blocks:[
      {t:'p', h:'L’État n’agit pas seulement depuis Paris. Pour être plus proche des citoyens, il utilise deux mécanismes très différents.'},
      {t:'vs', a:{title:'La déconcentration', items:['<b>L’État</b> envoie ses <b>représentants</b> sur le terrain', 'Décisions plus adaptées, <b>mais toujours au nom de l’État</b>', 'Son organe : le <b>préfet</b>', 'Exemple : la préfecture instruit un titre de séjour ou un permis de conduire']}, b:{title:'La décentralisation', items:['<b>L’État transfère</b> des compétences à des <b>collectivités locales</b>', 'Elles ont <b>leur propre autonomie</b> et leurs élus', 'Date de <b>1982</b> (loi Defferre)', 'Exemple : le département gère les collèges']}},
      {t:'p', h:'La décentralisation de <b>1982</b> (loi Defferre) voulait corriger les effets d’une <b>centralisation excessive</b>, héritée d’une tradition « jacobine » de l’État français. En France, la <b>déconcentration</b> a peu à peu laissé la place à la <b>décentralisation</b>.'},
      {t:'table', head:['Date', 'Étape de la décentralisation'], rows:[
        ['<b>1982</b>', 'Premières lois Defferre : les collectivités deviennent autonomes'],
        ['<b>2003</b>', 'Révision de la Constitution : la République a une « organisation décentralisée »'],
        ['<b>2015</b>', 'Loi du 16 janvier (carte des régions), puis loi NOTRe du 7 août (compétences)']]},
      {t:'tip', k:'notaire', title:'Le préfet et le notaire', h:'Le préfet <b>contrôle la légalité</b> des actes des collectivités. Côté notaire, beaucoup d’informations à donner à l’acheteur viennent d’<b>arrêtés préfectoraux</b> : la liste des communes concernées par un <b>risque naturel ou technologique</b>, par exemple, ou certains <b>périmètres de protection</b>.'}
    ]},
    {id:'collectivites', n:'VI', eyebrow:'Communes, départements, régions', title:'Les collectivités locales', blocks:[
      {t:'p', h:'Les trois grandes <b>collectivités locales</b> (ou territoriales) sont la <b>commune</b>, le <b>département</b> et la <b>région</b>. Chacune est dirigée par des <b>organes élus</b>, a la <b>personnalité juridique</b> (un patrimoine, le droit de passer des contrats, d’agir en justice) et son <b>propre budget</b>.'},
      {t:'widget', w:'collec'},
      {t:'table', head:['', 'Commune', 'Département', 'Région'], rows:[
        ['<b>Création</b>', 'Remplace les paroisses de l’Ancien Régime (1789)', 'Créé à la Révolution (1790)', 'Collectivité depuis 1982'],
        ['<b>Nombre</b>', '34 875 (1er janvier 2026)', '101 (96 en métropole + 5 outre-mer)', '13 en métropole (depuis 2016) + 5 outre-mer'],
        ['<b>Organe délibérant</b>', 'Conseil municipal', 'Conseil départemental', 'Conseil régional'],
        ['<b>Exécutif</b>', 'Le maire', 'Président du conseil départemental', 'Président du conseil régional'],
        ['<b>Mission</b>', '<b>Proximité</b>', '<b>Solidarité</b>', '<b>Planification</b>']]},
      {t:'tip', k:'memo', title:'P.S.P.', h:'De la plus proche à la plus grande : <b>P</b>roximité (commune), <b>S</b>olidarité (département), <b>P</b>lanification (région).'},
      {t:'h3', h:'Ce que fait chaque niveau'},
      {t:'chips', groups:[{label:'Les blocs de compétences', items:[
        {l:'La commune', h:'<b>Gestion de proximité</b> : urbanisme (plan local d’urbanisme, permis de construire), écoles primaires, voirie communale, état civil, police du maire, développement économique local.'},
        {l:'Le département', h:'<b>Solidarité</b> : action sociale (aide sociale à l’enfance, <b>RSA</b>, allocation personnalisée d’autonomie), <b>routes départementales</b>, <b>collèges</b>, aménagement rural (remembrement), <b>secours et incendie</b> (SDIS).'},
        {l:'La région', h:'<b>Planification</b> : aménagement du territoire, environnement, <b>formation professionnelle</b>, développement économique (et coordination en matière d’emploi), lycées, transports régionaux.'},
        {l:'Compétences partagées', h:'Culture, sport, tourisme, langues régionales : le département et la région en partagent la responsabilité.'}]}]},
      {t:'tip', k:'prof', title:'Les élus, précisions', h:'Ton cours écrit que chaque collectivité est dirigée par des « organes élus au suffrage universel ». Les <b>conseillers</b> sont élus au suffrage universel <b>direct</b> (pour <b>6 ans</b>). Mais le <b>maire</b> et les présidents des conseils départemental et régional sont <b>élus par leur conseil</b> : c’est un scrutin indirect.'},
      {t:'tip', k:'prof', title:'Les régions, les lois et les chiffres', h:'<b>Régions</b> : elles naissent comme « régions de programme » en 1956, deviennent un établissement public en 1972, puis une collectivité en <b>1982</b>. <b>Loi du 16 janvier 2015</b> : elle a ramené les régions métropolitaines de 22 à <b>13</b> (au 1er janvier 2016). <b>Loi NOTRe du 7 août 2015</b> : elle a précisé leurs compétences et retiré aux régions et aux départements la « clause générale de compétence » (les communes la gardent). <b>Départements</b> : « 96 » ne compte que la métropole ; avec l’outre-mer (Guadeloupe, Martinique, Guyane, La Réunion, Mayotte), on arrive à <b>101</b>. Certains territoires ont un statut particulier (Paris, Lyon, la Corse).'},
      {t:'tip', k:'info', title:'Et l’intercommunalité ?', h:'Beaucoup de communes se regroupent en <b>communautés</b> (communautés de communes, d’agglomération, métropoles) : <b>1 252</b> « EPCI à fiscalité propre » au 1er janvier 2026. Ils gèrent ensemble des services (eau, déchets, transports, parfois l’urbanisme).'},
      {t:'h3', h:'Les finances locales'},
      {t:'p', h:'Les collectivités ont leur propre budget. Leurs ressources viennent de <b>transferts d’impôts d’État</b>, des <b>impôts locaux</b> et de <b>dotations</b> de l’État (la <b>DGF</b>, dotation globale de fonctionnement, et la <b>DGD</b>, dotation générale de décentralisation).'},
      {t:'tip', k:'notaire', title:'Le notaire collecte pour les collectivités', h:'Quand tu prépares un acte de vente, une partie des <b>droits de mutation</b> (qu’on appelle souvent à tort « frais de notaire ») revient au <b>département</b> et à la <b>commune</b>. Le taux départemental peut aller <b>jusqu’à 5 %</b> pour les actes signés entre le <b>1er avril 2025 et le 31 mars 2028</b> (4,5 % au maximum avant). Le notaire les perçoit et les reverse : c’est l’une des tâches que l’État lui délègue.'},
      {t:'tip', k:'notaire', title:'Et l’urbanisme ?', h:'Avant une vente, la <b>mairie</b> (ou l’intercommunalité) répond à la <b>déclaration d’intention d’aliéner</b> (droit de préemption urbain) et délivre <b>certificats d’urbanisme</b> et <b>permis de construire</b>. Ce sont des actes de pouvoirs publics locaux que tu rencontreras dans tous les dossiers immobiliers.'}
    ]}
  ],
  essentials:[
    'Séparation des pouvoirs : le <b>Parlement vote</b> la loi, le <b>gouvernement l’exécute</b>, les <b>juridictions jugent</b> (<b>V E J</b>).',
    'L’<b>Assemblée nationale</b> : 577 députés, suffrage direct, <b>5 ans</b>. Le <b>Sénat</b> : 348 sénateurs, suffrage indirect, <b>6 ans</b>, renouvelé par <b>moitié</b> tous les 3 ans.',
    'La loi est votée par la <b>navette</b> : les deux chambres l’adoptent dans les mêmes termes (commission mixte paritaire, puis dernier mot à l’Assemblée).',
    'Le <b>président</b> est élu au suffrage direct pour 5 ans : il nomme le Premier ministre, préside le Conseil des ministres, peut dissoudre l’Assemblée et promulgue les lois.',
    'Le <b>Premier ministre</b> dirige l’action du gouvernement, a le pouvoir réglementaire et est responsable devant l’Assemblée (<b>art. 49</b> : confiance, censure).',
    'Les <b>ministres</b> gèrent leur ministère et prennent des arrêtés.',
    'Le <b>Conseil constitutionnel</b> (1958) : 9 membres, contrôle la conformité des lois et la régularité des élections. Depuis <b>2008</b>, la <b>QPC</b> permet à tout citoyen de contester une loi promulguée (réponse sous 3 mois).',
    '<b>Déconcentration</b> : l’État envoie le préfet. <b>Décentralisation</b> (1982) : l’État transfère des compétences à des collectivités élues.',
    'Trois collectivités : <b>commune</b> (proximité), <b>département</b> (solidarité), <b>région</b> (planification). Chacune a un conseil élu, son exécutif, sa personnalité juridique et son budget.',
    'Le notaire perçoit pour les collectivités les <b>droits de mutation</b> à chaque vente, et travaille avec la mairie sur l’<b>urbanisme</b>.'
  ],
