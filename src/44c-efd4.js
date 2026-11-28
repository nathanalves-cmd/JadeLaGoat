  sorts:[
    {id:'efd4_s1', title:'Quel pouvoir ?', intro:'Cette mission relève-t-elle du pouvoir législatif, exécutif ou judiciaire ?', cats:[{id:'leg', l:'Législatif'}, {id:'exe', l:'Exécutif'}, {id:'jud', l:'Judiciaire'}], items:[
      {e:'🗳️', t:'Discuter et voter la loi', c:'leg'},
      {e:'🏛️', t:'Le Parlement', c:'leg'},
      {e:'📜', t:'Exécuter la loi', c:'exe'},
      {e:'👔', t:'Le gouvernement', c:'exe'},
      {e:'⚖️', t:'Juger les litiges', c:'jud'},
      {e:'🧑‍⚖️', t:'Les juridictions', c:'jud'},
      {e:'🖋️', t:'Le Premier ministre prend un décret', c:'exe'},
      {e:'✏️', t:'Un député dépose un amendement', c:'leg'},
      {e:'🔨', t:'Un tribunal prononce un jugement', c:'jud'},
      {e:'🏢', t:'Un ministre prend un arrêté', c:'exe'},
      {e:'🔄', t:'La navette entre deux chambres', c:'leg'},
      {e:'🎖️', t:'Le président nomme le Premier ministre', c:'exe'}
    ]},
    {id:'efd4_s2', title:'Assemblée, Sénat ou les deux ?', intro:'À quelle chambre cette phrase s’applique-t-elle ?', cats:[{id:'an', l:'Assemblée nationale'}, {id:'sen', l:'Sénat'}, {id:'both', l:'Les deux'}], items:[
      {e:'5️⃣', t:'Mandat de 5 ans', c:'an'},
      {e:'6️⃣', t:'Mandat de 6 ans, renouvelé par moitié tous les 3 ans', c:'sen'},
      {e:'🧑‍🤝‍🧑', t:'577 membres', c:'an'},
      {e:'🏘️', t:'348 membres', c:'sen'},
      {e:'👥', t:'Élue au suffrage universel direct', c:'an'},
      {e:'🎩', t:'Élu au suffrage universel indirect (grands électeurs)', c:'sen'},
      {e:'💥', t:'Peut être dissoute par le président', c:'an'},
      {e:'🚫', t:'Ne peut pas être dissous', c:'sen'},
      {e:'🔥', t:'Peut renverser le gouvernement par une motion de censure', c:'an'},
      {e:'🗣️', t:'Vote la loi', c:'both'},
      {e:'📖', t:'Les séances sont publiques', c:'both'},
      {e:'⚔️', t:'A le dernier mot en cas de désaccord persistant (à la demande du gouvernement)', c:'an'}
    ]},
    {id:'efd4_s3', title:'Déconcentration ou décentralisation ?', intro:'De quel mécanisme parle-t-on ?', cats:[{id:'dec', l:'Déconcentration'}, {id:'cen', l:'Décentralisation'}], items:[
      {e:'🛂', t:'L’État envoie ses représentants à l’échelon local', c:'dec'},
      {e:'🏘️', t:'Des compétences sont transférées à des collectivités élues', c:'cen'},
      {e:'🧑‍💼', t:'Son organe est le préfet', c:'dec'},
      {e:'🗳️', t:'Les dirigeants locaux sont élus', c:'cen'},
      {e:'📅', t:'Loi Defferre de 1982', c:'cen'},
      {e:'📬', t:'La préfecture instruit un dossier au nom de l’État', c:'dec'},
      {e:'🏫', t:'Le département gère les collèges', c:'cen'},
      {e:'💰', t:'Les collectivités ont leur propre budget', c:'cen'},
      {e:'🏢', t:'Les services de l’État sont répartis dans les départements', c:'dec'},
      {e:'🔗', t:'Limite les effets d’une centralisation excessive (le jacobinisme)', c:'cen'}
    ]},
    {id:'efd4_s4', title:'Commune, département ou région ?', intro:'Quel niveau de collectivité est compétent ?', cats:[{id:'com', l:'Commune'}, {id:'dep', l:'Département'}, {id:'reg', l:'Région'}], items:[
      {e:'🏗️', t:'Délivrer un permis de construire', c:'com'},
      {e:'🏫', t:'Gérer les collèges', c:'dep'},
      {e:'🎓', t:'Gérer les lycées', c:'reg'},
      {e:'🧒', t:'Gérer les écoles primaires', c:'com'},
      {e:'💶', t:'Verser le RSA', c:'dep'},
      {e:'🛣️', t:'Gérer les routes départementales', c:'dep'},
      {e:'🧑‍🏭', t:'Organiser la formation professionnelle', c:'reg'},
      {e:'🚆', t:'Organiser les transports régionaux (TER)', c:'reg'},
      {e:'📇', t:'Tenir l’état civil (naissances, mariages, décès)', c:'com'},
      {e:'🚒', t:'Financer le service départemental d’incendie et de secours', c:'dep'},
      {e:'🗺️', t:'Planifier l’aménagement du territoire', c:'reg'},
      {e:'🧓', t:'Verser l’allocation personnalisée d’autonomie', c:'dep'}
    ]}
  ],
  cases:[
    {id:'efd4_c1', title:'La loi contestée', tag:'QPC', facts:['Mme Martin est poursuivie devant le tribunal correctionnel au titre d’une loi promulguée il y a cinq ans.', 'Son avocat estime que cette loi porte atteinte à un droit garanti par la Constitution.', 'Mme Martin veut faire contrôler la loi.'], q:'Peut-elle le faire, et comment ?', steps:[
      {l:'La procédure à utiliser', h:'La loi est <b>déjà promulguée</b> : on ne peut plus la contester avant son entrée en vigueur. Il reste la <b>question prioritaire de constitutionnalité</b> (QPC, art. 61-1).'},
      {l:'À quel moment ?', h:'<b>À l’occasion d’un procès</b>, devant le juge saisi : ici, le tribunal correctionnel.'},
      {l:'Le filtre', h:'Le juge vérifie la recevabilité : la loi est-elle applicable au litige ? A-t-elle déjà été déclarée conforme ? La question est-elle nouvelle ou sérieuse ?'},
      {l:'La transmission', h:'Le juge (de l’ordre judiciaire) transmet à la <b>Cour de cassation</b>. S’il s’agissait d’un litige administratif, ce serait le <b>Conseil d’État</b>.'},
      {l:'Le Conseil constitutionnel', h:'La Cour de cassation peut saisir le <b>Conseil constitutionnel</b>, qui statue dans les <b>trois mois</b>. Si la loi est inconstitutionnelle, elle est abrogée.'}]},
    {id:'efd4_c2', title:'Le gouvernement renversé', tag:'Pouvoir exécutif', facts:['L’Assemblée nationale vote une motion de censure contre le gouvernement.', 'Elle est adoptée à la majorité requise.'], q:'Que se passe-t-il ? Quel est le rôle du président ?', steps:[
      {l:'Le mécanisme', h:'Le Premier ministre est <b>responsable devant l’Assemblée nationale</b> (art. 49). Une motion de censure adoptée <b>renverse le gouvernement</b>.'},
      {l:'La conséquence immédiate', h:'Le Premier ministre remet la démission de son gouvernement au président de la République.'},
      {l:'Le rôle du président', h:'Il <b>nomme</b> un nouveau Premier ministre. Puis il nomme les ministres <b>sur proposition</b> de celui-ci.'},
      {l:'Une autre arme du président', h:'Il peut aussi <b>dissoudre</b> l’Assemblée nationale (art. 12) pour que les électeurs tranchent. Il ne peut pas dissoudre le Sénat.'},
      {l:'La leçon', h:'Les pouvoirs <b>se contrôlent</b> : l’Assemblée peut renverser le gouvernement, le président peut dissoudre l’Assemblée.'}]},
    {id:'efd4_c3', title:'Qui décide ? Trois situations', tag:'Collectivités locales', facts:['A. Un habitant veut construire une véranda sur sa maison.', 'B. Une famille demande le RSA.', 'C. Un lycée a besoin d’être rénové.'], q:'Pour chaque situation, quelle collectivité est compétente ?', steps:[
      {l:'A. La véranda', h:'<b>La commune</b> (le maire, parfois l’intercommunalité) : urbanisme, plan local d’urbanisme, <b>permis de construire</b> ou déclaration préalable. C’est la mission de <b>proximité</b>.'},
      {l:'B. Le RSA', h:'<b>Le département</b> : action sociale, vocation prioritaire. Mission de <b>solidarité</b>.'},
      {l:'C. Le lycée', h:'<b>La région</b> : lycées, formation, aménagement du territoire. Mission de <b>planification</b>.'},
      {l:'Le réflexe', h:'Pense <b>P.S.P.</b> : Proximité (commune), Solidarité (département), Planification (région).'}]},
    {id:'efd4_c4', title:'Une vente à Nancy', tag:'Lien avec le notariat', facts:['Un couple achète une maison à Nancy. Le notaire prépare l’acte de vente.', 'La mairie dispose d’un droit de préemption urbain sur le secteur.'], q:'Quelles collectivités interviennent dans cette vente ?', steps:[
      {l:'La commune', h:'Elle reçoit la <b>déclaration d’intention d’aliéner</b> (DIA) : elle a deux mois pour décider de préempter ou non. Elle délivre aussi les <b>certificats d’urbanisme</b> et les renseignements d’urbanisme.'},
      {l:'Le département', h:'Il perçoit une part des <b>droits de mutation</b> : jusqu’à 4,5 %, et jusqu’à 5 % pour les actes signés du 1er avril 2025 au 31 mars 2028.'},
      {l:'Le notaire', h:'Il <b>perçoit</b> les droits de mutation pour le compte des collectivités et de l’État, et les reverse : c’est une mission de service public déléguée.'},
      {l:'Le préfet', h:'Il représente l’État (déconcentration) : certains arrêtés (risques naturels et technologiques) alimentent l’information donnée à l’acquéreur.'},
      {l:'Le Parlement et le gouvernement', h:'Ils fixent les règles générales : la <b>loi</b> (votée par le Parlement) sur la vente, les <b>décrets</b> du gouvernement pour son application.'}]}
  ]
});
