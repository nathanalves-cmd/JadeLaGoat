  sorts:[
    {id:'efd3_s1', title:'Appel ou cassation ?', intro:'Cette phrase décrit-elle l’appel, ou le pourvoi en cassation ?', cats:[{id:'app', l:'L’appel'}, {id:'cass', l:'La cassation'}], items:[
      {e:'🔁', t:'Rejuge les faits et le droit', c:'app'},
      {e:'🔎', t:'Vérifie seulement le respect du droit', c:'cass'},
      {e:'🏛️', t:'Se porte devant la cour d’appel', c:'app'},
      {e:'⚖️', t:'Se porte devant la Cour de cassation', c:'cass'},
      {e:'📜', t:'La décision rendue s’appelle un arrêt qui remplace le jugement', c:'app', w:'La cour d’appel rend aussi des arrêts, mais seul l’appel remplace le premier jugement.'},
      {e:'⛔', t:'Fermé quand l’enjeu est inférieur à 5 000 €', c:'app'},
      {e:'♾️', t:'Reste possible même sous 5 000 €', c:'cass'},
      {e:'🗓️', t:'Délai d’un mois (matière contentieuse)', c:'app'},
      {e:'🗓️', t:'Délai de deux mois en matière civile', c:'cass'},
      {e:'✂️', t:'Peut casser la décision et renvoyer l’affaire', c:'cass'},
      {e:'❌', t:'Un cas d’ouverture : l’absence de base légale', c:'cass'},
      {e:'1️⃣', t:'Illustre le principe du double degré de juridiction', c:'app'}
    ]},
    {id:'efd3_s2', title:'Quel ordre, quel tribunal ?', intro:'Pour chaque affaire, trouve la bonne juridiction.', cats:[{id:'civil', l:'Tribunal judiciaire'}, {id:'spec', l:'Tribunal spécialisé (prud’hommes, commerce)'}, {id:'pen', l:'Juridiction pénale'}, {id:'adm', l:'Juge administratif'}], items:[
      {e:'🏠', t:'Deux voisins se disputent la limite de leur terrain', c:'civil'},
      {e:'👨‍👩‍👧', t:'Un couple demande la liquidation de son régime matrimonial', c:'civil', w:'C’est le juge aux affaires familiales, qui fait partie du tribunal judiciaire.'},
      {e:'🧑‍💼', t:'Un salarié conteste son licenciement', c:'spec'},
      {e:'🛒', t:'Deux commerçants se disputent une facture impayée', c:'spec'},
      {e:'🚗', t:'Un automobiliste roule 10 km/h au-dessus de la limite', c:'pen', w:'Contravention : tribunal de police.'},
      {e:'🕵️', t:'Un voleur de scooter est poursuivi', c:'pen', w:'Délit : tribunal correctionnel.'},
      {e:'🚨', t:'Un meurtre est poursuivi', c:'pen', w:'Crime : cour d’assises.'},
      {e:'🏗️', t:'La mairie refuse un permis de construire', c:'adm'},
      {e:'🏫', t:'Un fonctionnaire conteste sa mutation d’office', c:'adm'},
      {e:'📃', t:'Un héritier demande le partage judiciaire d’une succession', c:'civil'},
      {e:'🏪', t:'Une entreprise en difficulté demande l’ouverture d’une procédure collective', c:'spec', w:'Le tribunal de commerce (ou le tribunal judiciaire pour les non-commerçants).'},
      {e:'🚧', t:'Une commune est condamnée à indemniser un riverain pour des travaux', c:'adm'}
    ]},
    {id:'efd3_s3', title:'Intérêt, qualité ou capacité ?', intro:'Quelle condition de l’action est en cause ?', cats:[{id:'int', l:'Intérêt'}, {id:'qual', l:'Qualité'}, {id:'cap', l:'Capacité'}], items:[
      {e:'💰', t:'Le demandeur doit retirer un avantage de sa demande', c:'int'},
      {e:'🎯', t:'Le droit invoqué doit être né et actuel, pas hypothétique', c:'int'},
      {e:'👔', t:'L’association agit pour défendre l’intérêt collectif de ses membres', c:'qual'},
      {e:'👤', t:'Le titulaire du droit agit lui-même', c:'qual'},
      {e:'🤝', t:'Un mandataire agit au nom du titulaire', c:'qual', w:'Le représentant a qualité pour agir à la place du titulaire du droit.'},
      {e:'🔞', t:'Il faut avoir au moins 18 ans', c:'cap'},
      {e:'🧒', t:'Un mineur agit par son représentant légal', c:'cap'},
      {e:'🛡️', t:'Un majeur sous tutelle ne peut pas agir seul', c:'cap'},
      {e:'🤷', t:'Un passant veut annuler le testament d’un inconnu', c:'int', w:'Il n’a aucun avantage à tirer de la demande.'},
      {e:'📣', t:'Un syndicat défend la profession qu’il représente', c:'qual'}
    ]},
    {id:'efd3_s4', title:'Action publique ou action civile ?', intro:'Qui agit, et pour quoi faire ?', cats:[{id:'pub', l:'Action publique'}, {id:'civ', l:'Action civile'}], items:[
      {e:'🏛️', t:'Elle punit l’infraction au nom de la société', c:'pub'},
      {e:'💶', t:'Elle réclame des dommages et intérêts', c:'civ'},
      {e:'🧑‍⚖️', t:'Exercée par le procureur de la République (ministère public)', c:'pub'},
      {e:'🙍', t:'Exercée par la victime du dommage', c:'civ'},
      {e:'🔨', t:'Elle vise une peine : amende, prison', c:'pub'},
      {e:'🩹', t:'Elle vise la réparation du préjudice', c:'civ'},
      {e:'📬', t:'Peut être déclenchée par une plainte avec constitution de partie civile', c:'pub', w:'La partie civile peut mettre en mouvement l’action publique.'},
      {e:'🔀', t:'Peut être portée devant le juge pénal ou devant le juge civil', c:'civ'}
    ]}
  ],
  cases:[
    {id:'efd3_c1', title:'Le terrain de Nancy', tag:'Compétence', facts:['M. Durand habite à Marseille. Il possède un terrain à Nancy.', 'Son voisin, Mme Petit, a installé une clôture qui empiète d’un mètre sur sa parcelle.', 'Aucun accord amiable n’est possible.'], q:'Quelle juridiction M. Durand doit-il saisir, et dans quelle ville ?', steps:[
      {l:'La nature de l’affaire', h:'Un litige de propriété entre deux <b>particuliers</b> : on est dans l’<b>ordre judiciaire</b>, pas de l’administration.'},
      {l:'La compétence d’attribution', h:'Aucun tribunal spécialisé (pas de commerçants, pas de contrat de travail) : c’est le <b>tribunal judiciaire</b>, juridiction de droit commun.'},
      {l:'La compétence territoriale', h:'Règle générale : le lieu où demeure le défendeur (Mme Petit). Mais en matière <b>immobilière</b>, la loi prévoit une exception : le lieu de <b>situation de l’immeuble</b>.'},
      {l:'La conclusion', h:'<b>Tribunal judiciaire de Nancy</b>, même si M. Durand habite à Marseille.'},
      {l:'Dans l’étude', h:'Le notaire peut aider en amont : un <b>bornage</b> par géomètre, ou un acte qui règle l’empiétement à l’amiable, évite le procès.'}]},
    {id:'efd3_c2', title:'Le garage et les 4 200 €', tag:'Voies de recours', facts:['Léa a payé 4 200 € à un garage pour une réparation mal faite.', 'Le tribunal judiciaire a rejeté sa demande. Elle estime que le juge a mal appliqué la loi.', 'Elle veut contester.'], q:'Peut-elle faire appel ? Que peut-elle faire ?', steps:[
      {l:'Le montant de l’enjeu', h:'<b>4 200 €</b>, c’est moins que 5 000 €.'},
      {l:'L’appel ?', h:'Impossible : le jugement est rendu <b>en premier et dernier ressort</b>.'},
      {l:'Quelle voie reste ouverte ?', h:'Le <b>pourvoi en cassation</b>. Il ne dépend pas du montant.'},
      {l:'Sur quel fondement ?', h:'Léa prétend que la loi a été mal appliquée : c’est un cas d’ouverture, la <b>violation de la loi</b>. La Cour de cassation ne réexaminera pas les faits.'},
      {l:'Dans quel délai ?', h:'<b>Deux mois</b> en matière civile.'}]},
    {id:'efd3_c3', title:'Qui peut agir ?', tag:'Conditions de l’action', facts:['Trois personnes veulent saisir le juge :', 'A. Une association de riverains qui veut faire annuler le permis de construire d’une tour devant leurs maisons.', 'B. Théo, 16 ans, qui veut assigner son ancien employeur.', 'C. Un passant qui veut contester une donation faite entre deux inconnus.'], q:'Pour chacun : l’action est-elle recevable ?', steps:[
      {l:'A. L’association', h:'Elle défend un <b>intérêt collectif</b> : elle a <b>qualité</b> pour agir, et un <b>intérêt</b> (la nuisance). L’action est recevable (devant le juge administratif, car le permis est une décision de l’administration).'},
      {l:'B. Théo', h:'Il a un intérêt et la qualité (il est titulaire du droit), mais il est <b>mineur</b> : il n’a pas la <b>capacité</b> d’agir seul. Ses parents agiront comme <b>représentants</b>.'},
      {l:'C. Le passant', h:'Il n’a <b>aucun intérêt</b> (aucun avantage) ni <b>qualité</b> : le juge oppose une <b>fin de non-recevoir</b>.'},
      {l:'À retenir', h:'Trois conditions : <b>intérêt</b>, <b>qualité</b>, <b>capacité</b>. La prescription est une autre cause d’irrecevabilité.'}]},
    {id:'efd3_c4', title:'Le scooter volé', tag:'Procédure pénale', facts:['Sacha se fait voler son scooter (valeur : 2 500 €). Le voleur est arrêté.', 'Le scooter est retrouvé détruit.'], q:'Quelle juridiction juge le voleur ? Que peut faire Sacha ?', steps:[
      {l:'Quelle infraction ?', h:'Le vol est un <b>délit</b>. Il relève du <b>tribunal correctionnel</b>.'},
      {l:'L’action publique', h:'Le <b>ministère public</b> poursuit le voleur au nom de la société : il demande une peine.'},
      {l:'L’action civile', h:'Sacha, la victime, peut se constituer <b>partie civile</b> pour réclamer la <b>réparation</b> de son préjudice : les 2 500 €.'},
      {l:'Deux chemins possibles', h:'Sacha peut agir devant le <b>juge pénal</b>, en même temps que l’action publique, ou <b>séparément</b> devant le <b>juge civil</b>.'},
      {l:'Les phases', h:'L’enquête est <b>inquisitoire</b> (écrite, secrète). Le jugement est <b>accusatoire</b> (public, oral, contradictoire).'}]}
  ]
});
