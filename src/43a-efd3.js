JLG.chapter({
  id:'efd3', subject:'efd', order:3, num:'3', added:'2026-11-28', minutes:50,
  kicker:'Chapitre 3', short:'La justice', title:'L’organisation judiciaire', titleHtml:'L’organisation <em>judiciaire</em>',
  intro:'Quand un désaccord ne se règle pas à l’amiable, il faut un juge. Mais lequel ? Où le saisir ? Qui peut agir ? Et comment contester la décision ? Ce chapitre te donne la carte de la justice française : ses grands principes, ses deux ordres de juridictions, les règles de compétence et le déroulement d’un procès. Ce sont des réflexes de base pour un collaborateur de notaire : tu croiseras tous les jours des actes qui finissent devant un tribunal, ou qui servent à l’éviter.',
  objectives:['Citer les huit grands principes de la justice et les illustrer', 'Distinguer l’appel du pourvoi en cassation', 'Placer chaque juridiction dans son ordre (judiciaire ou administratif)', 'Trouver le tribunal compétent : par la matière, puis par le lieu', 'Vérifier les conditions pour agir en justice : intérêt, qualité, capacité', 'Décrire les quatre phases du procès civil, la procédure pénale et la procédure administrative'],
  prereq:'<a href="#ch-efd1" data-go="ch-efd1">les droits objectifs</a> (la règle de droit et sa sanction) et <a href="#ch-efd2" data-go="ch-efd2">les droits subjectifs</a> (ce que l’on défend en justice).',
  traps:[
    {t:'Appel ≠ cassation', h:'L’appel <b>rejuge</b> l’affaire en fait et en droit. La Cour de cassation, elle, ne rejuge pas : elle vérifie seulement que les juges du fond ont bien appliqué le droit.'},
    {t:'Audience publique, délibéré secret', h:'Les débats sont publics, mais les juges délibèrent à huis clos. Ton cours écrit que « les audiences et délibérés sont publics » : c’est inexact pour le délibéré (art. 448 CPC).'},
    {t:'Deux ordres, deux sommets', h:'Ordre judiciaire : la Cour de cassation. Ordre administratif : le Conseil d’État. Le Tribunal des conflits n’est dans aucun des deux : il tranche quand ils se disputent un dossier.'},
    {t:'Compétence d’attribution ≠ territoriale', h:'L’attribution répond à « quel type de tribunal ? » (selon la matière). La compétence territoriale répond à « dans quelle ville ? » (selon le lieu). On choisit toujours dans cet ordre.'},
    {t:'Tribunal judiciaire = tribunal d’instance + TGI', h:'Fusionnés au 1er janvier 2020. Le tribunal judiciaire est la juridiction « de droit commun » : il juge tout ce qui n’est pas confié à un autre tribunal.'},
    {t:'Premier et dernier ressort', h:'Sous 5 000 € d’enjeu, on ne peut pas faire appel. Mais le pourvoi en cassation reste ouvert, car il ne dépend pas du montant.'},
    {t:'Action publique ≠ action civile', h:'L’action publique punit l’infraction (au nom de la société). L’action civile répare le dommage de la victime. Une même infraction peut déclencher les deux.'},
    {t:'La prescription n’est pas une capacité', h:'Pour agir, il faut l’intérêt, la qualité et la capacité. La prescription est une autre cause d’irrecevabilité (une fin de non-recevoir), qui ne se range pas sous la capacité comme le fait ton cours.'},
    {t:'Le recours gracieux n’est pas obligatoire', h:'Ton cours dit que la demande au juge administratif doit « toujours » être précédée d’un recours gracieux. En principe, ce recours est facultatif : seuls certains textes l’imposent (RAPO).'}
  ],
  sections:[
    {id:'principes', n:'I', eyebrow:'Les règles du jeu', title:'Les grands principes de la justice', blocks:[
      {t:'p', h:'La justice est un <b>service public</b> assuré par l’État. Pour qu’elle soit juste et crédible, elle respecte huit grands principes.'},
      {t:'widget', w:'principes'},
      {t:'table', head:['Principe', 'Ce que ça veut dire'], rows:[
        ['<b>Collégialité</b>', 'Les juges délibèrent à plusieurs : plusieurs regards valent mieux qu’un.'],
        ['<b>Égalité</b>', 'La même procédure s’applique à tous les justiciables.'],
        ['<b>Gratuité</b>', 'Le justiciable ne paie pas le juge (le juge est payé par l’État).'],
        ['<b>Publicité</b>', 'Les audiences sont ouvertes au public.'],
        ['<b>Continuité</b>', 'La justice fonctionne sans interruption (permanences, services d’urgence).'],
        ['<b>Contradictoire</b>', 'Chaque partie connaît les arguments et les preuves de l’autre et peut les discuter à l’audience.'],
        ['<b>Indépendance</b>', 'Les magistrats du siège sont inamovibles : on ne peut pas les déplacer pour les faire plier.'],
        ['<b>Double degré</b>', 'On peut faire juger son affaire une seconde fois.']]},
      {t:'tip', k:'memo', title:'Le moyen de tout retenir', h:'Les initiales : <b>C E G P C C I D</b>. Une phrase pour s’en souvenir : « <b>C</b>haque <b>É</b>lève <b>G</b>agne <b>P</b>lus <b>C</b>ar <b>C</b>hacun s’<b>I</b>nvestit <b>D</b>ur » (Collégialité, Égalité, Gratuité, Publicité, Continuité, Contradictoire, Indépendance, Double degré).'},
      {t:'tip', k:'prof', title:'Le délibéré est secret', h:'Ton cours écrit « les audiences et délibérés sont publics ». Seule l’<b>audience</b> est publique. Le <b>délibéré</b> (la réflexion des juges avant de décider) est <b>secret</b> : c’est ce qui protège leur liberté de jugement. Ce qui est public ensuite, c’est le <b>prononcé</b> du jugement.'},
      {t:'tip', k:'prof', title:'Trois nuances à connaître', h:'<b>Collégialité</b> : elle n’est pas universelle, beaucoup d’affaires sont jugées par un <b>juge unique</b> (le juge aux affaires familiales, par exemple). <b>Gratuité</b> : tu ne paies pas le juge, mais tu paies parfois ton avocat, un commissaire de justice ou une expertise. <b>Inamovibilité</b> : elle protège les magistrats <b>du siège</b> (ceux qui jugent), pas ceux du <b>parquet</b> (le ministère public), qui sont placés sous l’autorité hiérarchique du garde des Sceaux.'}
    ]},
    {id:'recours', n:'II', eyebrow:'Contester une décision', title:'Les voies de recours', blocks:[
      {t:'p', h:'Une décision de justice n’est pas forcément la dernière : le justiciable mécontent peut, dans certains cas, la contester.'},
      {t:'h3', h:'L’appel : un deuxième procès'},
      {t:'def', term:'Appel', h:'La possibilité de faire examiner son affaire <b>une seconde fois</b>. La cour d’appel <b>réexamine</b> les faits et le droit, puis rend un <b>arrêt</b> qui <b>se substitue</b> au premier jugement.'},
      {t:'list', items:['<b>Délai</b> : un mois, en matière contentieuse (le cas général). Quinze jours en matière gracieuse, et pour les ordonnances de référé.', '<b>Seuil</b> : en dessous de <b>5 000 €</b> d’enjeu, l’appel est fermé. On dit que le jugement est rendu <b>en premier et dernier ressort</b>.', '<b>La juridiction</b> : la cour d’appel, qui siège en chambres spécialisées, à plusieurs magistrats.']},
      {t:'h3', h:'Le pourvoi en cassation : le contrôle du droit'},
      {t:'def', term:'Pourvoi en cassation', h:'Le recours devant la <b>Cour de cassation</b> contre une décision rendue en dernier ressort, pour vérifier que les <b>juges du fond</b> (tribunal, cour d’appel) ont respecté le droit. La Cour ne rejuge <b>pas les faits</b>.'},
      {t:'list', items:['<b>Les cas d’ouverture</b> : violation de la loi, violation des règles de forme, incompétence, absence de base légale, excès de pouvoir.', '<b>Le délai</b> : deux mois en matière civile.', '<b>Le résultat</b> : la Cour <b>rejette</b> le pourvoi, ou <b>casse</b> (annule) la décision et renvoie l’affaire devant une autre juridiction de même niveau, qui rejugera.']},
      {t:'widget', w:'recours'},
      {t:'vs', a:{title:'L’appel', items:['Rejuge les <b>faits et le droit</b>', 'Devant une cour d’appel', 'Ouvert si l’enjeu dépasse 5 000 €', 'Remplace le premier jugement']}, b:{title:'La cassation', items:['Contrôle le <b>droit</b> seulement', 'Devant la Cour de cassation', 'Possible même sous 5 000 €', 'Casse la décision et renvoie']}},
      {t:'tip', k:'info', h:'On range l’appel parmi les voies de recours <b>ordinaires</b> (avec l’opposition) et le pourvoi en cassation parmi les voies <b>extraordinaires</b> (avec la tierce opposition et le recours en révision). À retenir pour la suite de tes études.'}
    ]},
    {id:'ordres', n:'III', eyebrow:'Deux familles de juges', title:'Les deux grands ordres de juridictions', blocks:[
      {t:'def', term:'Ordre de juridiction', h:'Un ensemble de juridictions placées sous l’autorité d’<b>une même juridiction suprême</b>.'},
      {t:'p', h:'La France a <b>deux ordres</b>. Ce système vient du principe de <b>séparation des pouvoirs</b> : depuis la Révolution (loi des 16 et 24 août 1790), le juge ordinaire ne peut pas juger l’administration, qui relève de ses propres juges.'},
      {t:'tree', root:{l:'La justice française', kids:[
        {l:'Ordre judiciaire', h:'Sous le contrôle de la <b>Cour de cassation</b>. Il juge les litiges entre personnes privées et les infractions.', kids:[
          {l:'Juridictions civiles', h:'Tribunal judiciaire, tribunal de commerce, conseil de prud’hommes (puis la cour d’appel)'},
          {l:'Juridictions pénales', h:'Tribunal de police (contraventions), tribunal correctionnel (délits), cour d’assises (crimes), puis la cour d’appel'}]},
        {l:'Ordre administratif', h:'Sous le contrôle du <b>Conseil d’État</b>. Il juge les litiges avec l’administration.', kids:[
          {l:'Tribunal administratif', h:'Premier niveau : le juge de droit commun du contentieux administratif'},
          {l:'Cour administrative d’appel', h:'Le deuxième degré'},
          {l:'Conseil d’État', h:'Juge de cassation, et aussi conseiller du gouvernement'}]},
        {l:'Tribunal des conflits', h:'Au-dessus des deux ordres : il règle les conflits de compétence entre eux.'}]}},
      {t:'h3', h:'Le Tribunal des conflits : l’arbitre'},
      {t:'p', h:'Parfois, les deux ordres se renvoient un dossier (« ce n’est pas à moi de juger ») ou se le disputent. Le <b>Tribunal des conflits</b> tranche. Il est composé <b>à parts égales</b> de magistrats de la Cour de cassation et de conseillers d’État. Le garde des Sceaux, ministre de la Justice, en est le président de droit.'},
      {t:'tip', k:'prof', title:'Le garde des Sceaux, président… rarement présent', h:'Ton cours dit que le Tribunal est « présidé par le garde des Sceaux ». C’est juridiquement vrai, mais en pratique le garde des Sceaux ne siège qu’en cas de <b>partage égal des voix</b>, pour départager. Le Tribunal fonctionne le reste du temps sous la direction d’un vice-président, choisi parmi ses membres.'},
      {t:'tip', k:'ex', h:'Ta commune refuse un permis de construire : litige avec l’administration, donc <b>tribunal administratif</b>. Ton voisin construit sur ton terrain : litige entre particuliers, donc <b>tribunal judiciaire</b>.'}
    ]},
    {id:'competence', n:'IV', eyebrow:'Trouver le bon juge', title:'Les règles de compétence', blocks:[
      {t:'p', h:'Les règles de compétence permettent au justiciable de savoir <b>quelle juridiction saisir</b>. On les applique toujours dans le même ordre : d’abord <b>la matière</b>, ensuite <b>le lieu</b>.'},
      {t:'h3', h:'1. La compétence d’attribution (ratione materiae)'},
      {t:'def', term:'Compétence d’attribution', h:'L’aptitude d’une juridiction à trancher un litige selon <b>la nature de l’affaire</b>.'},
      {t:'widget', w:'tribunal'},
      {t:'table', head:['La nature de l’affaire', 'La juridiction'], rows:[
        ['Litige avec l’administration (État, collectivités)', '<b>Ordre administratif</b> : tribunal administratif'],
        ['Droit privé en général', '<b>Tribunal judiciaire</b> (juridiction de droit commun)'],
        ['Contrat de travail : employeur contre salarié', '<b>Conseil de prud’hommes</b>'],
        ['Litige entre commerçants, ou acte de commerce', '<b>Tribunal de commerce</b>'],
        ['Contravention (infraction légère)', '<b>Tribunal de police</b>'],
        ['Délit (infraction intermédiaire)', '<b>Tribunal correctionnel</b>'],
        ['Crime (infraction la plus grave)', '<b>Cour d’assises</b>']]},
      {t:'tip', k:'memo', title:'Gravité croissante', h:'Pour les infractions, retiens l’escalier : <b>Contravention → Police</b>, <b>Délit → Correctionnel</b>, <b>Crime → Cour d’assises</b>. L’ordre alphabétique C, D, C va dans le sens de la gravité.'},
      {t:'p', h:'Le <b>tribunal judiciaire</b> est né de la <b>fusion du tribunal d’instance et du tribunal de grande instance</b>. Il est compétent pour tous les litiges qui n’ont pas été confiés à un autre tribunal, <b>quelle que soit la valeur du litige</b>. À l’intérieur, des <b>juges spécialisés</b> traitent certains dossiers. Le tribunal est saisi par <b>assignation</b> ou par <b>requête</b>, et le juge peut imposer aux parties une tentative de <b>médiation</b> avant de plaider.'},
      {t:'tip', k:'notaire', title:'Les juges que ton étude croise', h:'Le <b>juge aux affaires familiales</b> (divorce, liquidation du régime matrimonial), le <b>juge des contentieux de la protection</b> (tutelles, habilitation familiale, baux d’habitation) et le <b>tribunal judiciaire</b> (partage judiciaire d’une succession, difficultés de propriété immobilière). C’est pourquoi un acte bien rédigé évite souvent d’y aller.'},
      {t:'tip', k:'prof', title:'Quelques mises à jour', h:'<b>Prud’hommes</b> : on écrit « conseil de <b>prud’hommes</b> », avec un « s ». <b>Cours d’assises</b> : depuis 2023, les <b>cours criminelles départementales</b> jugent en première instance certains crimes (punis de 15 ou 20 ans de réclusion, sans récidive), avec cinq magistrats et sans jury. <b>Tribunal de commerce</b> : certains tribunaux de commerce expérimentent des « tribunaux des activités économiques », aux compétences élargies.'},
      {t:'h3', h:'2. La compétence territoriale (ratione loci)'},
      {t:'def', term:'Compétence territoriale', h:'L’aptitude d’une juridiction à connaître d’une affaire <b>en fonction d’un lieu</b>.'},
      {t:'p', h:'<b>La règle :</b> sauf texte contraire, on saisit le tribunal du lieu où <b>demeure le défendeur</b> (celui contre qui l’action est dirigée). On dit : « <i>le demandeur suit le défendeur</i> ».'},
      {t:'widget', w:'territ'},
      {t:'table', head:['Matière', 'Tribunal du lieu…'], rows:[
        ['Règle générale', 'où <b>demeure le défendeur</b>'],
        ['Immobilier', 'de <b>situation de l’immeuble</b>'],
        ['Succession', 'd’<b>ouverture de la succession</b> (le dernier domicile du défunt)'],
        ['Contrat', 'au choix du demandeur : <b>livraison de la chose</b> ou <b>domicile du défendeur</b>']]},
      {t:'tip', k:'notaire', title:'Un réflexe de notaire', h:'Un litige sur un terrain à Nancy relève du tribunal de Nancy, même si le propriétaire habite à Marseille. Pour une succession, c’est le tribunal du lieu du <b>dernier domicile du défunt</b> : c’est aussi là que le notaire ouvre le dossier.'}
    ]},
    {id:'action', n:'V', eyebrow:'Avant de saisir le juge', title:'Les conditions pour agir en justice', blocks:[
      {t:'p', h:'La justice refuse d’examiner une affaire si l’action ne réunit pas certaines conditions. Le juge ne regarde même pas le fond : il déclare l’action <b>irrecevable</b> (on parle de <b>fin de non-recevoir</b>).'},
      {t:'chips', groups:[{label:'Les trois conditions', items:[
        {l:'L’intérêt pour agir', h:'Le demandeur doit y gagner quelque chose : un <b>avantage</b> si le juge lui donne raison. Sans intérêt, le juge oppose une fin de non-recevoir. L’intérêt doit être <b>juridique</b> (fondé sur un droit), <b>légitime</b>, <b>né et actuel</b> (pas hypothétique), et il peut être <b>pécuniaire</b> (de l’argent) ou <b>moral</b>.'},
        {l:'La qualité pour agir', h:'Le titre qui donne le droit d’agir. Peuvent agir : le <b>titulaire du droit</b> lui-même, son <b>représentant</b> (tuteur, avocat, mandataire), ou un <b>groupement</b> qui défend un intérêt collectif (une association, un syndicat).'},
        {l:'La capacité pour agir', h:'Il faut pouvoir exercer ses droits : être <b>majeur</b> (18 ans) et non protégé. Un mineur ou un majeur protégé agit par son représentant.'}]}]},
      {t:'tip', k:'prof', title:'Et la prescription ?', h:'Ton cours ajoute, à la capacité : « et il faut que la prescription ne soit pas expirée ». La prescription n’est pas une question de capacité : c’est une <b>autre fin de non-recevoir</b>. L’article 122 du code de procédure civile les liste toutes : <b>défaut de qualité, défaut d’intérêt, prescription, délai préfix, chose jugée</b>. En droit commun, on prescrit par <b>cinq ans</b> (art. 2224 du code civil).'},
      {t:'tip', k:'ex', h:'Un locataire veut contester le prix d’une vente entre deux voisins : il n’a ni <b>intérêt</b> ni <b>qualité</b>, le juge refuse d’aller plus loin. Une association de défense des consommateurs agit pour un <b>intérêt collectif</b> : elle a qualité.'}
    ]},
    {id:'procedures', n:'VI', eyebrow:'Le procès, étape par étape', title:'Les trois grandes procédures', blocks:[
      {t:'h3', h:'1. La procédure civile'},
      {t:'def', term:'Procédure', h:'L’ensemble des <b>formalités</b> à accomplir et à suivre devant les juridictions de l’ordre judiciaire, en matière <b>civile, commerciale et sociale</b>.'},
      {t:'widget', w:'proced'},
      {t:'steps', items:[
        {l:'<b>Phase 1 · La demande introductive d’instance.</b> Elle se fait par <b>assignation</b> délivrée par un commissaire de justice, ou par <b>requête conjointe</b> des deux parties. Elle précise la juridiction, l’objet de la demande, l’argumentation et les modalités de comparution.'},
        {l:'<b>Phase 2 · La mise en état.</b> Le juge vérifie que le dossier est complet et que les parties se sont communiqué leurs arguments et leurs preuves. Il peut ordonner des <b>mesures d’instruction</b> (expertise, témoignages). Il rend une <b>ordonnance de clôture</b> qui renvoie l’affaire à l’audience.'},
        {l:'<b>Phase 3 · L’audience.</b> Elle est <b>publique</b>. On entend les parties, les avocats plaident puis répliquent, et le <b>ministère public</b> donne ses conclusions quand il intervient.'},
        {l:'<b>Phase 4 · Le jugement.</b> La décision est mise en délibéré, puis prononcée. On la rédige et on l’expédie aux parties.'}]},
      {t:'tip', k:'prof', title:'Un vocabulaire à jour', h:'Les <b>huissiers de justice</b> sont devenus <b>commissaires de justice</b> le 1er juillet 2022 (ils ont fusionné avec les commissaires-priseurs judiciaires) : c’est lui qui délivre l’assignation. Et une réforme de la procédure civile (décret du 29 décembre 2023) a modifié depuis le 1er septembre 2024 plusieurs règles de la mise en état : retiens le principe, ton enseignant précisera les détails.'},
      {t:'h3', h:'2. La procédure pénale'},
      {t:'p', h:'C’est l’ensemble des règles qui permettent de <b>constater</b> les infractions, d’<b>instruire</b> l’affaire et de la <b>juger</b>.'},
      {t:'vs', a:{title:'L’action publique', items:['Elle <b>punit</b> l’infraction, au nom de la société', 'Exercée par le <b>ministère public</b> (le parquet)', 'Elle peut être mise en mouvement par la <b>partie civile</b>']}, b:{title:'L’action civile', items:['Elle <b>répare</b> le dommage de la victime', 'Exercée par la <b>victime</b>', 'Devant le juge pénal en même temps que l’action publique, ou séparément devant le juge civil']}},
      {t:'vs', a:{title:'Phase inquisitoire (l’enquête)', items:['Écrite et <b>secrète</b>', 'Recherche des preuves', 'Rôle prépondérant du juge (ou du parquet)']}, b:{title:'Phase accusatoire (le jugement)', items:['<b>Publique</b> et orale', 'Débat <b>contradictoire</b>', 'Chaque partie défend sa thèse devant le tribunal']}},
      {t:'tip', k:'memo', title:'Inquisitoire = Intrigue secrète', h:'<b>I</b>nquisitoire : on <b>I</b>nvestigue en <b>I</b>ncognito. <b>A</b>ccusatoire : on <b>A</b>rgumente <b>A</b>u grand jour.'},
      {t:'h3', h:'3. La procédure administrative'},
      {t:'p', h:'<b>L’État (ou une administration) est partie au litige.</b> La personne demande au juge administratif soit d’<b>annuler</b> une décision administrative, soit d’<b>indemniser</b> un préjudice causé par l’administration.'},
      {t:'tip', k:'prof', title:'Le recours gracieux est facultatif', h:'Ton cours écrit que la demande « doit toujours être précédée d’un recours gracieux ». En principe, c’est faux : le recours gracieux (demander à l’auteur de la décision de la retirer) est <b>facultatif</b>. Il a un effet utile, car il <b>prolonge le délai</b> pour saisir le juge (en principe deux mois après la décision). Il n’est obligatoire que lorsqu’un texte l’impose : on parle de <b>recours administratif préalable obligatoire</b> (RAPO).'}
    ]}
  ],
  essentials:[
    'La justice est un service public qui respecte <b>huit principes</b> : collégialité, égalité, gratuité, publicité, continuité, contradictoire, indépendance, double degré (<b>CEGP CCID</b>).',
    'L’<b>audience</b> est publique ; le <b>délibéré</b> est secret.',
    'L’<b>appel</b> rejuge l’affaire (délai : un mois) ; il est fermé sous <b>5 000 €</b> (premier et dernier ressort). Le <b>pourvoi en cassation</b> contrôle seulement le droit (délai : deux mois en civil).',
    'Deux ordres : <b>judiciaire</b> (Cour de cassation) et <b>administratif</b> (Conseil d’État). Le <b>Tribunal des conflits</b> règle leurs conflits de compétence.',
    '<b>Compétence d’attribution</b> (selon la matière) puis <b>compétence territoriale</b> (selon le lieu : par défaut, celui du défendeur).',
    'Exceptions territoriales : <b>immeuble</b> (lieu de situation), <b>succession</b> (lieu d’ouverture), <b>contrat</b> (livraison ou domicile du défendeur).',
    'Pour agir : <b>intérêt</b>, <b>qualité</b>, <b>capacité</b>. Sans eux (ou si la prescription est acquise), l’action est irrecevable.',
    'Procès civil : <b>assignation</b>, <b>mise en état</b>, <b>audience</b>, <b>jugement</b>.',
    'Pénal : <b>contravention → police</b>, <b>délit → correctionnel</b>, <b>crime → assises</b>. Action publique (société) et action civile (victime).',
    'Administratif : annuler une décision ou indemniser un préjudice ; le recours gracieux est <b>facultatif</b> en principe.'
  ],
