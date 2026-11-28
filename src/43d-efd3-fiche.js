JLG.fiche('efd3', [
  {id:'principes', t:'Les huit principes de la justice', items:[
    {d:'Service public', v:'La justice est assurée par l’État, selon des principes communs à tous les justiciables.'},
    {l:'C E G P C C I D', num:true, items:['Collégialité : décision à plusieurs magistrats', 'Égalité : même procédure pour tous', 'Gratuité : on ne paie pas le juge', 'Publicité : audiences publiques', 'Continuité : service ininterrompu', 'Contradictoire : tout se discute', 'Indépendance : magistrats du siège inamovibles', 'Double degré : on peut faire appel']},
    {m:'« Chaque Élève Gagne Plus Car Chacun s’Investit Dur »'},
    {x:'L’audience est publique, mais le délibéré est secret'}]},
  {id:'recours', t:'Appel et cassation', items:[
    {tab:{head:['', 'Appel', 'Cassation'], rows:[['Juge', 'Cour d’appel', 'Cour de cassation'], ['Contrôle', 'Faits et droit', 'Droit seulement'], ['Délai', '1 mois', '2 mois (civil)'], ['Condition', 'Enjeu > 5 000 €', 'Aucune de montant'], ['Décision', 'Arrêt qui remplace', 'Rejet, ou cassation et renvoi']]}},
    {l:'Cas d’ouverture de la cassation', items:['Violation de la loi', 'Violation des règles de forme', 'Incompétence', 'Absence de base légale', 'Excès de pouvoir']},
    {x:'Sous 5 000 € : pas d’appel (premier et dernier ressort), mais cassation possible'}]},
  {id:'ordres', t:'Les deux ordres de juridictions', items:[
    {d:'Ordre de juridiction', v:'Ensemble de juridictions sous l’autorité d’une même juridiction suprême.'},
    {tab:{head:['', 'Ordre judiciaire', 'Ordre administratif'], rows:[['Sommet', 'Cour de cassation', 'Conseil d’État'], ['Juge', 'Litiges entre particuliers, infractions', 'Litiges avec l’administration'], ['Premier niveau', 'Tribunal judiciaire, commerce, prud’hommes, juridictions pénales', 'Tribunal administratif'], ['Appel', 'Cour d’appel', 'Cour administrative d’appel']]}},
    {p:'Le Tribunal des conflits est au-dessus des deux ordres : il tranche leurs conflits de compétence.'},
    {a:'Loi des 16 et 24 août 1790', v:'Séparation des autorités administratives et judiciaires : le juge ordinaire ne juge pas l’administration'}]},
  {id:'attribution', t:'Compétence d’attribution', items:[
    {d:'Compétence d’attribution', v:'Aptitude d’une juridiction à juger selon la nature de l’affaire (ratione materiae).'},
    {tab:{head:['Affaire', 'Juridiction'], rows:[['Droit privé en général', 'Tribunal judiciaire'], ['Employeur contre salarié', 'Conseil de prud’hommes'], ['Commerçants, acte de commerce', 'Tribunal de commerce'], ['Contravention', 'Tribunal de police'], ['Délit', 'Tribunal correctionnel'], ['Crime', 'Cour d’assises'], ['Litige avec l’administration', 'Tribunal administratif']]}},
    {p:'Tribunal judiciaire = fusion du tribunal d’instance et du TGI (1er janvier 2020) : juridiction de droit commun.'},
    {m:'Contravention, Délit, Crime : Police, Correctionnel, Assises'}]},
  {id:'territoire', t:'Compétence territoriale', items:[
    {d:'Compétence territoriale', v:'Aptitude d’une juridiction à connaître d’une affaire selon le lieu (ratione loci).'},
    {tab:{head:['Matière', 'Tribunal du lieu…'], rows:[['Règle générale', 'Où demeure le défendeur'], ['Immobilier', 'De situation de l’immeuble'], ['Succession', 'D’ouverture de la succession'], ['Contrat', 'Livraison de la chose, ou domicile du défendeur (choix du demandeur)']]}},
    {m:'« Le demandeur suit le défendeur »'},
    {x:'On vérifie d’abord la matière (attribution), ensuite le lieu'}]},
  {id:'action', t:'Agir en justice', items:[
    {d:'Fin de non-recevoir', v:'Moyen qui rend la demande irrecevable sans examen du fond (art. 122 CPC).'},
    {l:'Les conditions', num:true, items:['Intérêt : un avantage, juridique, légitime, né et actuel', 'Qualité : titulaire, représentant ou groupement (intérêt collectif)', 'Capacité : majeur non protégé, sinon par son représentant']},
    {p:'Autres fins de non-recevoir : la prescription, le délai préfix, la chose jugée.'}]},
  {id:'civil', t:'Le procès civil', items:[
    {l:'Les quatre phases', num:true, items:['Demande introductive d’instance : assignation (commissaire de justice) ou requête conjointe', 'Mise en état : dossier complet, mesures d’instruction, ordonnance de clôture', 'Audience : publique, plaidoiries, conclusions du ministère public', 'Jugement : délibéré puis prononcé']},
    {kv:[['Où', 'Ordre judiciaire : civil, commercial, social'], ['Qui', 'Le demandeur contre le défendeur'], ['Fin', 'Jugement, puis appel ou cassation']]}]},
  {id:'penal', t:'Pénal et administratif', items:[
    {tab:{head:['', 'Action publique', 'Action civile'], rows:[['But', 'Punir l’infraction', 'Réparer le dommage'], ['Qui agit', 'Ministère public (ou partie civile qui la met en mouvement)', 'La victime'], ['Où', 'Juridictions pénales', 'Juge pénal ou juge civil']]}},
    {kv:[['Inquisitoire', 'Écrite, secrète, enquête'], ['Accusatoire', 'Publique, orale, contradictoire']]},
    {p:'Administratif : annuler une décision (excès de pouvoir) ou indemniser un préjudice (plein contentieux).'},
    {x:'Le recours gracieux est facultatif, sauf RAPO imposé par un texte'}]}
]);
