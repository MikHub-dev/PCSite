/* Version : 1.0 */
/* Généré par build_quiz_data.py : ne pas modifier à la main. */
window.PCQUIZ = {
 "themes": [
  {
   "id": "chimie",
   "nom": "Chimie du vivant",
   "page": "chimie-du-vivant.html",
   "questions": [
    {
     "q": "Que représente la constante de Michaelis Km ?",
     "o": [
      "La concentration de substrat qui donne la moitié de Vmax",
      "La vitesse maximale de l'enzyme",
      "Le nombre de substrats transformés par seconde",
      "La concentration d'enzyme dans la cellule"
     ],
     "ok": 0,
     "why": "Un Km faible veut dire une forte affinité : l'enzyme atteint vite la moitié de sa vitesse maximale."
    },
    {
     "q": "Que signifie la saturation d'une enzyme ?",
     "o": [
      "Toutes les enzymes sont occupées : ajouter du substrat n'augmente plus la vitesse",
      "L'enzyme est détruite par un excès de substrat",
      "La réaction s'arrête complètement",
      "L'enzyme fabrique plus de produit qu'elle ne reçoit de substrat"
     ],
     "ok": 0,
     "why": "La vitesse v₀ est alors proche de Vmax : c'est le plateau de l'hyperbole de Michaelis-Menten."
    },
    {
     "q": "Quelle est la forme de la courbe de Michaelis-Menten (vitesse en fonction de [S]) ?",
     "o": [
      "Une hyperbole qui plafonne à Vmax",
      "Une droite qui monte sans limite",
      "Une courbe en S (sigmoïde)",
      "Une parabole qui redescend"
     ],
     "ok": 0,
     "why": "La courbe en S est celle de la fixation coopérative de l'O₂ sur l'hémoglobine, pas celle d'une enzyme michaélienne."
    },
    {
     "q": "Un inhibiteur compétitif occupe le site actif à la place du substrat. Que deviennent Km et Vmax ?",
     "o": [
      "Km augmente, Vmax ne change pas",
      "Km diminue, Vmax ne change pas",
      "Km et Vmax diminuent ensemble",
      "Km ne change pas, Vmax diminue"
     ],
     "ok": 0,
     "why": "Avec assez de substrat, on finit par déloger l'inhibiteur : Vmax reste atteignable, mais il faut plus de substrat pour la demi-vitesse."
    },
    {
     "q": "Un inhibiteur incompétitif se fixe seulement sur le complexe ES. Que deviennent Km et Vmax ?",
     "o": [
      "Km et Vmax diminuent ensemble",
      "Km augmente, Vmax ne change pas",
      "Km ne change pas, Vmax diminue",
      "Km et Vmax augmentent ensemble"
     ],
     "ok": 0,
     "why": "Les deux baissent dans le même rapport : les droites de Lineweaver-Burk deviennent parallèles."
    },
    {
     "q": "Dans la représentation de Lineweaver-Burk, où la droite coupe-t-elle l'axe des ordonnées ?",
     "o": [
      "En 1/Vmax",
      "En −1/Km",
      "En Km",
      "En Vmax"
     ],
     "ok": 0,
     "why": "On trace 1/v₀ en fonction de 1/[S]. L'ordonnée à l'origine vaut 1/Vmax, et la droite coupe l'abscisse en −1/Km."
    },
    {
     "q": "À quoi sert la représentation de Lineweaver-Burk ?",
     "o": [
      "À transformer l'hyperbole en une droite",
      "À mesurer la température de l'enzyme",
      "À tracer la structure 3D de l'enzyme",
      "À compter les molécules de substrat"
     ],
     "ok": 0,
     "why": "C'est une représentation en doubles inverses (1/v₀ en fonction de 1/[S]). Les régressions non linéaires ajustent aujourd'hui directement l'hyperbole."
    },
    {
     "q": "Que fait un catalyseur ?",
     "o": [
      "Il abaisse l'énergie d'activation sans être consommé",
      "Il rend la réaction plus favorable thermodynamiquement",
      "Il fournit de l'énergie à la réaction",
      "Il est consommé en produisant le produit"
     ],
     "ok": 0,
     "why": "Il accélère la réaction en abaissant la barrière à franchir (ΔG‡), pas en changeant ΔG°."
    },
    {
     "q": "Que mesure le rapport kcat / Km ?",
     "o": [
      "L'efficacité catalytique, quand le substrat est rare",
      "La concentration d'enzyme",
      "La vitesse maximale",
      "L'affinité de l'inhibiteur"
     ],
     "ok": 0,
     "why": "La limite est de l'ordre de 10⁸ à 10⁹ M⁻¹·s⁻¹, celle de la diffusion. La triose phosphate isomérase l'atteint."
    },
    {
     "q": "Pourquoi la glucokinase du foie travaille-t-elle surtout après un repas, alors que l'hexokinase travaille déjà à jeun ?",
     "o": [
      "Son Km est élevé (≈ 8–10 mM) : elle ne s'active que quand la glycémie monte",
      "Elle est inhibée par le glucose",
      "Elle n'existe que dans l'estomac",
      "Elle utilise l'ATP alors que l'hexokinase n'en utilise pas"
     ],
     "ok": 0,
     "why": "L'hexokinase a un Km très faible (≈ 0,05–0,1 mM) : elle est saturée même à jeun, où la glycémie est d'environ 5 mM."
    },
    {
     "q": "Comment agissent les statines ?",
     "o": [
      "Elles inhibent de façon compétitive l'HMG-CoA réductase",
      "Elles détruisent le cholestérol dans le sang",
      "Elles activent la synthèse du mévalonate",
      "Elles bloquent la neuraminidase"
     ],
     "ok": 0,
     "why": "L'HMG-CoA réductase est l'étape clé de la synthèse du cholestérol : la bloquer en réduit la fabrication."
    },
    {
     "q": "Quelle enzyme le lithium inhibe-t-il, dans le traitement des troubles bipolaires ?",
     "o": [
      "L'inositol monophosphatase (IMPase)",
      "La xanthine oxydase",
      "La transpeptidase",
      "L'acétylcholinestérase"
     ],
     "ok": 0,
     "why": "La xanthine oxydase est la cible de l'allopurinol (goutte), la transpeptidase celle de la pénicilline."
    },
    {
     "q": "Qu'est-ce que la rétro-inhibition ?",
     "o": [
      "Le produit final d'une voie inhibe une enzyme du début de la voie",
      "Un inhibiteur qui agit à l'envers sur le substrat",
      "L'enzyme qui s'inhibe elle-même par chauffage",
      "Un médicament qui bloque la voie en entier"
     ],
     "ok": 0,
     "why": "C'est un exemple de rétroaction (feedback) : la voie s'arrête quand il y a assez de produit."
    },
    {
     "q": "Quelle structure forment les phospholipides dans l'eau pour constituer les membranes ?",
     "o": [
      "Une bicouche : queues face à face, têtes vers l'eau",
      "Une micelle à queue unique",
      "Une chaîne de glucose",
      "Une double hélice"
     ],
     "ok": 0,
     "why": "Une micelle est faite de lipides à une seule queue, têtes vers l'eau et queues au centre. Les phospholipides, à deux queues, forment la bicouche."
    },
    {
     "q": "Pourquoi des acides gras insaturés rendent-ils la membrane plus fluide ?",
     "o": [
      "Leurs doubles liaisons créent des coudes qui empêchent un tassement serré",
      "Ils sont plus polaires que les acides gras saturés",
      "Ils se lient aux protéines de la membrane",
      "Ils augmentent la charge électrique de la membrane"
     ],
     "ok": 0,
     "why": "Une double liaison cis crée un coude dans la chaîne."
    },
    {
     "q": "Comment l'hémoglobine est-elle construite ?",
     "o": [
      "4 chaînes de globine, chacune avec un hème portant un ion Fe²⁺",
      "Une seule chaîne avec un hème",
      "2 chaînes sans hème",
      "4 chaînes d'ARN"
     ],
     "ok": 0,
     "why": "La myoglobine du muscle n'a qu'un seul hème et sa courbe de fixation de l'O₂ est hyperbolique."
    },
    {
     "q": "Quelle courbe décrit la fixation de l'O₂ sur l'hémoglobine, et pourquoi ?",
     "o": [
      "Une courbe en S, à cause de la coopérativité",
      "Une hyperbole, comme la myoglobine",
      "Une droite, car l'O₂ se fixe au hasard",
      "Un plateau sans montée"
     ],
     "ok": 0,
     "why": "La fixation d'une molécule d'O₂ facilite celle des suivantes : c'est la coopérativité."
    },
    {
     "q": "Où se forgent et se dispersent les éléments lourds ?",
     "o": [
      "Dans les supernovae",
      "Dans les planètes rocheuses",
      "Pendant le Big Bang",
      "Dans les cellules vivantes"
     ],
     "ok": 0,
     "why": "La nucléosynthèse a lieu au Big Bang (hydrogène, hélium, deutérium), puis dans les étoiles et les supernovae pour les éléments plus lourds."
    },
    {
     "q": "Quels sont les deux éléments les plus abondants formés juste après le Big Bang ?",
     "o": [
      "L'hydrogène et l'hélium",
      "Le carbone et l'oxygène",
      "Le fer et le nickel",
      "L'azote et le phosphore"
     ],
     "ok": 0,
     "why": "Le carbone, l'oxygène et l'azote viennent plus tard, des étoiles."
    },
    {
     "q": "Quelle est la « monnaie d'énergie » de la cellule ?",
     "o": [
      "L'ATP",
      "L'ADN",
      "Le cholestérol",
      "La myosine"
     ],
     "ok": 0,
     "why": "La coupure d'un phosphate de l'ATP libère de l'énergie. L'ATP synthase de la mitochondrie le fabrique en tournant sous le flux de H⁺."
    },
    {
     "q": "Quels sont les six macro-éléments du vivant ?",
     "o": [
      "C, H, O, N, P, S",
      "Fe, Zn, Cu, Mn, Mo, Se",
      "Na, K, Cl, Ca, Mg, Fe",
      "C, H, O, Si, Fe, Zn"
     ],
     "ok": 0,
     "why": "Fe, Zn, Cu, Mn, Mo et Se sont des oligo-éléments : indispensables, mais en très petite quantité."
    },
    {
     "q": "Un cofacteur d'enzyme est :",
     "o": [
      "Une aide non protéique : un ion métallique ou une coenzyme",
      "Un inhibiteur qui se fixe sur le site actif",
      "Le produit de la réaction",
      "Une autre enzyme de la même voie"
     ],
     "ok": 0,
     "why": "Une coenzyme est une petite molécule organique, souvent dérivée d'une vitamine, comme le NAD⁺."
    },
    {
     "q": "Quel acide aminé attaque le substrat dans la catalyse covalente de la chymotrypsine ?",
     "o": [
      "La sérine, par son groupe –OH",
      "La glycine",
      "La lysine",
      "La méthionine"
     ],
     "ok": 0,
     "why": "La papaïne utilise une cystéine pour le même type de catalyse. L'histidine intervient plutôt dans la catalyse acido-basique."
    },
    {
     "q": "Quelle enzyme la pénicilline bloque-t-elle ?",
     "o": [
      "La transpeptidase, qui construit la paroi des bactéries",
      "La neuraminidase du virus de la grippe",
      "La xanthine oxydase",
      "L'HMG-CoA réductase"
     ],
     "ok": 0,
     "why": "La neuraminidase est la cible de l'oséltamivir (Tamiflu)."
    }
   ]
  },
  {
   "id": "dico",
   "nom": "Dictionnaire de chimie",
   "page": "dictionnaire-chimie.html",
   "questions": []
  },
  {
   "id": "chiralite",
   "nom": "La chiralité",
   "page": "chiralite.html",
   "questions": [
    {
     "q": "Un objet chiral est un objet :",
     "o": [
      "Non superposable à son image dans un miroir",
      "Identique à son image dans un miroir",
      "Qui tourne sur lui-même",
      "Qui n'a pas de masse"
     ],
     "ok": 0,
     "why": "Une main, une vis, une hélice ou une molécule peuvent l'être."
    },
    {
     "q": "Comment appelle-t-on les deux versions, gauche et droite, d'une molécule chirale ?",
     "o": [
      "Des énantiomères",
      "Des isotopes",
      "Des polymères",
      "Des isomères de position"
     ],
     "ok": 0,
     "why": "On les nomme D et L, ou plus rigoureusement R et S."
    },
    {
     "q": "On attribue à l'électron une forme de main gauche ou de main droite, comme à une molécule.",
     "o": [
      "Vrai",
      "Faux"
     ],
     "ok": 1,
     "why": "Faux. Pour une particule élémentaire, la chiralité est une propriété mathématique de son champ quantique, pas une forme."
    },
    {
     "q": "Quelle interaction ne respecte pas la symétrie miroir (la parité) ?",
     "o": [
      "L'interaction faible",
      "L'interaction forte",
      "L'interaction électromagnétique",
      "La gravitation"
     ],
     "ok": 0,
     "why": "Les trois autres ne distinguent pas la gauche de la droite."
    },
    {
     "q": "Qui, en 1956, remarque que la symétrie miroir n'avait jamais été testée pour l'interaction faible ?",
     "o": [
      "Tsung-Dao Lee et Chen-Ning Yang",
      "Albert Einstein et Niels Bohr",
      "Carl Wieman et Eric Cornell",
      "Peter Higgs et François Englert"
     ],
     "ok": 0,
     "why": "Ils reçoivent le prix Nobel de physique en 1957."
    },
    {
     "q": "Quels noyaux Chien-Shiung Wu étudie-t-elle dans son expérience ?",
     "o": [
      "Du cobalt 60, aligné par un champ magnétique à très basse température",
      "De l'uranium 235 à haute pression",
      "Du carbone 14 dans un cristal",
      "De l'hydrogène dans un accélérateur"
     ],
     "ok": 0,
     "why": "Les électrons sortent préférentiellement dans le sens opposé au spin : la parité n'est pas conservée."
    },
    {
     "q": "Environ quand la distinction gauche-droite se manifeste-t-elle dans l'interaction faible telle que nous la mesurons ?",
     "o": [
      "Vers 10⁻¹² s après le début de l'expansion",
      "Vers 10⁻⁴³ s, à l'ère de Planck",
      "Vers 1 s",
      "Vers 380 000 ans"
     ],
     "ok": 0,
     "why": "C'est le moment où la force faible se sépare de l'électromagnétique. Avant, l'asymétrie est déjà dans la théorie unifiée. Avant 10⁻⁴³ s, aucune théorie n'est établie."
    },
    {
     "q": "Quelles composantes des particules participent à l'interaction faible chargée (bosons W) ?",
     "o": [
      "Les composantes gauches (et les droites des antiparticules)",
      "Les composantes droites seulement",
      "Toutes, de façon identique",
      "Aucune, elle ne concerne que les noyaux"
     ],
     "ok": 0,
     "why": "L'électron droit n'y participe pas. Dans le Modèle standard minimal, les neutrinos n'existent qu'en version gauche."
    },
    {
     "q": "Pourquoi un électron massif n'est-il ni purement gauche ni purement droit ?",
     "o": [
      "Le champ de Higgs relie sans cesse ses composantes gauche et droite",
      "Il tourne trop vite pour être mesuré",
      "Il se désintègre en neutrinos",
      "Il est ponctuel"
     ],
     "ok": 0,
     "why": "L'asymétrie gauche-droite des lois subsiste malgré la masse."
    },
    {
     "q": "Un atome de carbone est-il D ou L ?",
     "o": [
      "Ni l'un ni l'autre : il est identique à son image miroir",
      "D, comme les sucres",
      "L, comme les acides aminés",
      "Il change de main selon la température"
     ],
     "ok": 0,
     "why": "L'effet de l'interaction faible y est extraordinairement petit. Il n'est pourtant pas nul : on l'a mesuré dans le césium."
    },
    {
     "q": "Quelle condition rend un atome de carbone chiral dans une molécule ?",
     "o": [
      "Il est lié à quatre groupes différents (C*)",
      "Il est lié à deux atomes d'hydrogène",
      "Il porte une double liaison",
      "Il est dans un cycle"
     ],
     "ok": 0,
     "why": "Il existe alors deux arrangements images miroir l'un de l'autre, les énantiomères."
    },
    {
     "q": "Laquelle de ces molécules est achirale ?",
     "o": [
      "La glycine",
      "L'alanine",
      "Le limonène",
      "Le glucose"
     ],
     "ok": 0,
     "why": "La glycine, le plus simple des acides aminés, est superposable à son image miroir, comme H₂O, CO₂, CH₄ et NH₃."
    },
    {
     "q": "Que montre l'exemple du limonène ?",
     "o": [
      "Deux énantiomères peuvent avoir des odeurs différentes, et la chiralité n'est pas propre au vivant",
      "Le vivant fabrique seulement des molécules achirales",
      "Le citron et l'orange contiennent la même molécule achirale",
      "L'odeur ne dépend jamais de la forme de la molécule"
     ],
     "ok": 0,
     "why": "Une forme sent l'orange, son image miroir sent le citron. On trouve aussi des molécules chirales dans les météorites."
    },
    {
     "q": "Comment s'appelle un mélange à 50 % de forme D et 50 % de forme L ?",
     "o": [
      "Un mélange racémique",
      "Un mélange homochiral",
      "Un mélange isotopique",
      "Un mélange eutectique"
     ],
     "ok": 0,
     "why": "La chimie prébiotique en produit normalement."
    },
    {
     "q": "Que sélectionne le vivant, presque exclusivement ?",
     "o": [
      "Des acides aminés L et des sucres D",
      "Des acides aminés D et des sucres L",
      "Des acides aminés et des sucres achiraux",
      "Un mélange 50/50"
     ],
     "ok": 0,
     "why": "Cette sélection d'une seule main s'appelle l'homochiralité."
    },
    {
     "q": "Seul le vivant peut atteindre un état homochiral.",
     "o": [
      "Vrai",
      "Faux"
     ],
     "ok": 1,
     "why": "Faux. Un cristal de quartz est gauche ou droit sur tout son volume. Ce qui est propre au vivant, c'est une homochiralité quasi universelle, héréditaire et indispensable à son fonctionnement."
    },
    {
     "q": "Quelle analogie illustre la brisure spontanée de symétrie ?",
     "o": [
      "Un crayon posé sur sa pointe, qui tombe d'un côté sans raison fondamentale",
      "Une balle qui roule en ligne droite",
      "Un aimant qui perd son magnétisme",
      "Un miroir qui reflète un objet"
     ],
     "ok": 0,
     "why": "Les lois ne favorisent ni la gauche ni la droite, mais l'état qui en résulte en choisit une."
    },
    {
     "q": "Que dit le cours de l'écart d'énergie entre deux énantiomères dû à l'interaction faible ?",
     "o": [
      "Il est minuscule (10⁻¹⁹ à 10⁻¹⁵ eV) : il pourrait servir de « graine » mais ne suffit sans doute pas seul",
      "Il est assez grand pour imposer seul une main",
      "Il est exactement nul",
      "Il dépasse l'agitation thermique à température ambiante"
     ],
     "ok": 0,
     "why": "À titre de comparaison, l'agitation thermique à température ambiante est d'environ 0,025 eV."
    },
    {
     "q": "Quel excès de forme L a été mesuré pour l'isovaline dans la météorite de Murchison ?",
     "o": [
      "Environ 18 %",
      "Environ 1 %",
      "Environ 50 %",
      "Environ 99 %"
     ],
     "ok": 0,
     "why": "Environ 15 % dans Orgueil. Mais l'absence d'excès dans les météorites les moins altérées fait penser à une amplification par l'eau sur l'astéroïde d'origine."
    }
   ]
  },
  {
   "id": "entropie-physique",
   "nom": "Entropie : physique et chimie",
   "page": "entropie.html",
   "questions": [
    {
     "q": "Que mesure l'entropie ?",
     "o": [
      "Le nombre de micro-états possibles",
      "La quantité de chaleur contenue dans un corps",
      "La vitesse moyenne des molécules",
      "La masse perdue par un système"
     ],
     "ok": 0,
     "why": "L'entropie compte les arrangements microscopiques compatibles avec ce que l'on observe : c'est une multiplicité."
    },
    {
     "q": "Qu'est-ce qu'un micro-état ?",
     "o": [
      "Un arrangement précis de toutes les molécules",
      "Un état de la matière très froid",
      "Une très petite quantité de gaz",
      "La température d'une seule molécule"
     ],
     "ok": 0,
     "why": "Un même gaz, vu de loin, peut cacher un nombre énorme de micro-états."
    },
    {
     "q": "L'entropie d'un système isolé peut diminuer toute seule.",
     "o": [
      "Vrai",
      "Faux"
     ],
     "ok": 1,
     "why": "Faux. Elle augmente ou reste constante : c'est le deuxième principe de la thermodynamique."
    },
    {
     "q": "On range 4 billes au hasard dans 2 compartiments. Quel partage a le plus de rangements possibles ?",
     "o": [
      "2 et 2",
      "4 et 0",
      "3 et 1",
      "Tous les partages en ont autant"
     ],
     "ok": 0,
     "why": "Il y a 6 façons d'obtenir « 2 et 2 », 4 façons d'obtenir « 3 et 1 » et une seule pour « 4 et 0 »."
    },
    {
     "q": "Pourquoi un gaz se répand-il dans toute la boîte quand on ouvre la cloison ?",
     "o": [
      "Il a beaucoup plus d'arrangements possibles",
      "Les molécules se repoussent toutes très fort",
      "Le vide aspire les molécules",
      "Le gaz se refroidit et devient plus lourd"
     ],
     "ok": 0,
     "why": "Chaque molécule bouge au hasard. Les arrangements étalés sont si nombreux qu'ils l'emportent toujours."
    },
    {
     "q": "Que dit le principe de Carnot ?",
     "o": [
      "Un moteur thermique ne change jamais toute la chaleur en travail",
      "Un moteur bien graissé atteint un rendement de 100 %",
      "La chaleur va toujours du froid vers le chaud",
      "Un moteur crée de l'énergie quand il est assez chaud"
     ],
     "ok": 0,
     "why": "Une part de la chaleur part toujours vers la source froide."
    },
    {
     "q": "On met en contact 1 kg d'eau à 350 K et 1 kg d'eau à 300 K, isolés du reste. Quelle est la température finale ?",
     "o": [
      "325 K",
      "350 K",
      "300 K",
      "650 K"
     ],
     "ok": 0,
     "why": "Les deux masses sont égales : la conservation de l'énergie donne la température juste au milieu, soit 52 °C."
    },
    {
     "q": "Dans ce mélange, l'eau chaude perd 310 J/K d'entropie et l'eau froide en gagne 335. Que peut-on conclure ?",
     "o": [
      "25 J/K ont été créés : c'est irréversible",
      "25 J/K ont disparu : c'est impossible",
      "L'entropie totale n'a pas changé",
      "L'eau chaude a reçu de la chaleur"
     ],
     "ok": 0,
     "why": "335 − 310 = 25. L'entropie totale augmente, donc la transformation ne se fera pas toute seule en sens inverse."
    },
    {
     "q": "Pourquoi l'entropie du mélange baisse-t-elle quand on fabrique de l'ammoniac ?",
     "o": [
      "Il reste deux fois moins de molécules de gaz",
      "L'ammoniac est plus froid que l'azote",
      "Des atomes disparaissent",
      "Le mélange change de masse"
     ],
     "ok": 0,
     "why": "Quatre molécules de gaz en donnent deux : il y a moins d'arrangements possibles."
    },
    {
     "q": "L'entropie du mélange baisse, et pourtant la synthèse de l'ammoniac est spontanée à 25 °C. Pourquoi ?",
     "o": [
      "La chaleur libérée augmente encore plus l'entropie de l'extérieur",
      "Le deuxième principe ne s'applique pas à la chimie",
      "L'ammoniac absorbe la chaleur de l'extérieur",
      "L'entropie ne compte pas pour les gaz"
     ],
     "ok": 0,
     "why": "L'extérieur gagne environ 308 J/K et le mélange en perd 198 : le total augmente de 110 J/K."
    },
    {
     "q": "Quelle grandeur dit si une réaction chimique peut se faire toute seule ?",
     "o": [
      "L'énergie libre de Gibbs",
      "La masse molaire",
      "La capacité thermique massique",
      "L'entropie de Bekenstein-Hawking"
     ],
     "ok": 0,
     "why": "Elle combine l'enthalpie et l'entropie. Si elle est négative, la réaction est spontanée."
    },
    {
     "q": "Comment un être vivant peut-il s'organiser sans contredire le deuxième principe ?",
     "o": [
      "Il rejette de l'entropie dans son environnement",
      "Le vivant échappe aux lois de la physique",
      "Il ne contient aucune entropie",
      "Il détruit l'entropie en respirant"
     ],
     "ok": 0,
     "why": "Il n'est pas isolé : l'ordre local se paie par une hausse d'entropie plus grande autour de lui."
    }
   ]
  },
  {
   "id": "entropie-ia",
   "nom": "Entropie : information et IA",
   "page": "entropie.html#ia",
   "questions": [
    {
     "q": "Que mesure l'entropie de Shannon ?",
     "o": [
      "L'incertitude moyenne sur un message",
      "La vitesse d'une connexion",
      "La chaleur dégagée par un ordinateur",
      "Le nombre de fautes dans un texte"
     ],
     "ok": 0,
     "why": "Plus on est surpris en moyenne, plus l'entropie est grande."
    },
    {
     "q": "Quelle pièce a la plus grande entropie de Shannon ?",
     "o": [
      "Une pièce équilibrée",
      "Une pièce qui tombe 9 fois sur 10 sur pile",
      "Une pièce qui tombe toujours sur pile",
      "Une pièce qui tombe toujours sur face"
     ],
     "ok": 0,
     "why": "Avec une pièce équilibrée, on ne peut rien deviner : l'incertitude est maximale, 1 bit par lancer."
    },
    {
     "q": "Quelle est l'entropie d'une pièce qui tombe toujours sur pile ?",
     "o": [
      "0 bit",
      "1 bit",
      "0,5 bit",
      "2 bits"
     ],
     "ok": 0,
     "why": "Le résultat est connu d'avance : il n'y a aucune surprise."
    },
    {
     "q": "Que fixe l'entropie de Shannon pour un fichier compressé sans perte ?",
     "o": [
      "Sa taille minimale",
      "Sa date de création",
      "Sa vitesse d'envoi",
      "Le nombre de copies possibles"
     ],
     "ok": 0,
     "why": "Les codages de Huffman et arithmétique essaient de s'approcher de cette limite."
    },
    {
     "q": "Que fait un modèle de langage pour écrire une phrase ?",
     "o": [
      "Il prédit le mot suivant, encore et encore",
      "Il copie une phrase entière trouvée sur Internet",
      "Il choisit chaque mot dans l'ordre alphabétique",
      "Il traduit une phrase déjà écrite en anglais"
     ],
     "ok": 0,
     "why": "Il donne une probabilité à chaque suite possible. L'entropie mesure alors son hésitation."
    },
    {
     "q": "Pendant l'entraînement d'une IA, que mesure l'entropie croisée ?",
     "o": [
      "Sa surprise devant la bonne réponse",
      "La température de l'ordinateur",
      "Le nombre de mots qu'elle connaît",
      "Le temps qu'il reste avant la fin"
     ],
     "ok": 0,
     "why": "Si l'IA donnait une forte probabilité à la bonne réponse, sa surprise est faible, donc son erreur aussi."
    },
    {
     "q": "Pendant l'entraînement, on règle l'IA pour que son entropie croisée augmente.",
     "o": [
      "Vrai",
      "Faux"
     ],
     "ok": 1,
     "why": "Faux. On cherche à la faire baisser : l'IA doit être de moins en moins surprise par les bonnes réponses."
    },
    {
     "q": "Une IA hésite également entre 4 mots (25 % chacun). Quelle est son entropie ?",
     "o": [
      "2 bits",
      "1 bit",
      "4 bits",
      "25 bits"
     ],
     "ok": 0,
     "why": "Il faut deux questions « oui ou non » pour trouver un mot parmi quatre : cela fait 2 bits."
    },
    {
     "q": "Comment un arbre de décision choisit-il sa première question ?",
     "o": [
      "Il prend celle qui fait le plus baisser l'entropie",
      "Il prend la question la plus courte",
      "Il tire une question au hasard",
      "Il demande à un autre arbre"
     ],
     "ok": 0,
     "why": "Cette baisse s'appelle le gain d'information."
    },
    {
     "q": "Que se passe-t-il quand on augmente la « température » d'une IA qui écrit ?",
     "o": [
      "Elle choisit des mots plus variés",
      "Son ordinateur chauffe davantage",
      "Elle écrit plus lentement",
      "Elle prend toujours le mot le plus probable"
     ],
     "ok": 0,
     "why": "La température augmente l'entropie de ses choix. Le mot est emprunté à la physique de Boltzmann."
    },
    {
     "q": "À quoi sert la divergence de Kullback-Leibler ?",
     "o": [
      "À mesurer l'écart entre deux distributions de probabilités",
      "À mesurer la distance entre deux ordinateurs",
      "À compter les erreurs d'orthographe",
      "À calculer la chaleur d'un moteur"
     ],
     "ok": 0,
     "why": "En IA, elle aide par exemple à former un petit modèle qui imite un grand."
    },
    {
     "q": "Une IA joue à un jeu et reçoit un bonus d'entropie. Dans quel but ?",
     "o": [
      "L'inciter à essayer des actions variées",
      "La faire jouer plus vite",
      "Lui donner plus de mémoire",
      "L'empêcher de perdre"
     ],
     "ok": 0,
     "why": "Sans cette curiosité, elle risque de répéter toujours la même action et de rater de meilleures idées."
    },
    {
     "q": "Quel principe dit qu'effacer un bit d'information dégage un minimum de chaleur ?",
     "o": [
      "Le principe de Landauer",
      "Le principe de Carnot",
      "Le principe d'Archimède",
      "Le troisième principe de la thermodynamique"
     ],
     "ok": 0,
     "why": "Il relie la matière et l'information."
    }
   ]
  },
  {
   "id": "entropie-idees",
   "nom": "Entropie : idées et histoire",
   "page": "entropie.html#ordre",
   "questions": [
    {
     "q": "Quand Rudolf Clausius a-t-il créé le mot « entropie » ?",
     "o": [
      "En 1865",
      "En 1765",
      "En 1824",
      "En 1948"
     ],
     "ok": 0,
     "why": "Il l'a construit sur le grec tropê, « transformation », en imitant le mot « énergie »."
    },
    {
     "q": "Dans quel domaine l'entropie est-elle née ?",
     "o": [
      "La physique, avec les machines à chaleur",
      "La chimie, avec les piles",
      "Les mathématiques, avec les probabilités",
      "L'informatique, avec la compression"
     ],
     "ok": 0,
     "why": "La chimie puis la théorie de l'information l'ont reprise ensuite."
    },
    {
     "q": "Qui a donné à l'entropie son sens microscopique, en comptant les micro-états ?",
     "o": [
      "Ludwig Boltzmann",
      "Isaac Newton",
      "Marie Curie",
      "Claude Shannon"
     ],
     "ok": 0,
     "why": "Josiah Willard Gibbs a aussi développé cette idée."
    },
    {
     "q": "Que fixe le troisième principe de la thermodynamique, énoncé par Walther Nernst ?",
     "o": [
      "Un zéro pour mesurer les entropies",
      "La vitesse maximale des molécules",
      "Le rendement des moteurs",
      "La taille des fichiers"
     ],
     "ok": 0,
     "why": "Il est indispensable en chimie pour comparer les entropies des substances."
    },
    {
     "q": "« Ordre » est un synonyme d'entropie.",
     "o": [
      "Vrai",
      "Faux"
     ],
     "ok": 1,
     "why": "Faux. Dans le langage courant, ce serait plutôt le contraire, mais l'entropie compte des possibilités : elle ne juge pas l'organisation."
    },
    {
     "q": "Un cristal bien rangé peut avoir de l'entropie.",
     "o": [
      "Vrai",
      "Faux"
     ],
     "ok": 0,
     "why": "Vrai. Ses atomes vibrent dès que la température dépasse le zéro absolu, et il peut avoir des défauts."
    },
    {
     "q": "Qu'est-ce qui est ordonné dans un cristal liquide ?",
     "o": [
      "La direction des molécules, pas leur place",
      "La place des molécules, pas leur direction",
      "La place et la direction des molécules",
      "Ni l'une ni l'autre"
     ],
     "ok": 0,
     "why": "On peut donc être ordonné selon un critère et pas selon un autre."
    },
    {
     "q": "Pourquoi parle-t-on de « flèche du temps » ?",
     "o": [
      "L'entropie donne un sens aux transformations",
      "Le temps ralentit quand il fait froid",
      "Les horloges perdent de l'énergie",
      "Les lois de la mécanique interdisent de reculer"
     ],
     "ok": 0,
     "why": "Les lois de la mécanique marcheraient presque aussi bien à l'envers. C'est l'entropie qui distingue l'avant de l'après."
    },
    {
     "q": "Quel mot explique le moins mal l'entropie en physique ?",
     "o": [
      "Multiplicité",
      "Énergie",
      "Température",
      "Pression"
     ],
     "ok": 0,
     "why": "« Dispersion » convient aussi. Pour l'information, on dit plutôt « incertitude »."
    },
    {
     "q": "Qu'appelle-t-on « néguentropie » ?",
     "o": [
      "Une baisse locale d'entropie",
      "L'entropie d'un trou noir",
      "L'énergie perdue par un moteur",
      "L'entropie d'un message"
     ],
     "ok": 0,
     "why": "Le mot sert surtout en cybernétique et en biologie."
    },
    {
     "q": "Quelle est la différence entre l'entropie et l'anergie ?",
     "o": [
      "L'anergie est une énergie, en joules",
      "Il n'y en a aucune",
      "L'anergie est une température, en kelvins",
      "L'anergie ne concerne que les messages"
     ],
     "ok": 0,
     "why": "L'anergie est la part d'énergie qui ne peut plus fournir de travail. L'entropie se mesure en joules par kelvin."
    },
    {
     "q": "Quel article de 1948 fonde la théorie de l'information ?",
     "o": [
      "« A Mathematical Theory of Communication », de Claude Shannon",
      "« Réflexions sur la puissance motrice du feu », de Sadi Carnot",
      "« L'Origine des espèces », de Charles Darwin",
      "« Principia Mathematica », d'Isaac Newton"
     ],
     "ok": 0,
     "why": "Shannon y introduit l'entropie d'un message et le bit."
    },
    {
     "q": "Que fait la « machine inutile » de Shannon quand on l'allume ?",
     "o": [
      "Un bras sort et l'éteint",
      "Elle joue de la musique",
      "Elle lance une pièce",
      "Elle dessine un labyrinthe"
     ],
     "ok": 0,
     "why": "Shannon aimait jouer : il a aussi construit Thésée, une souris mécanique qui retenait le chemin d'un labyrinthe."
    }
   ]
  },
  {
   "id": "satellites",
   "nom": "Satellites quantiques",
   "page": "satellites-quantiques.html",
   "questions": [
    {
     "q": "Que fait surtout un satellite quantique ?",
     "o": [
      "Il effectue des calculs quantiques en orbite",
      "Il transporte des photons pour distribuer des clés ou de l'intrication",
      "Il remplace les câbles sous-marins d'Internet",
      "Il chiffre les messages avec RSA"
     ],
     "ok": 1,
     "why": "Il ne calcule pas : il distribue des photons. Son débit, de l'ordre du kilobit par seconde, est très loin de celui d'Internet."
    },
    {
     "q": "QKD signifie :",
     "o": [
      "Quick Key Detector",
      "Quantum Knowledge Database",
      "Quantum Key Distribution",
      "Quasi-Keyless Data"
     ],
     "ok": 2,
     "why": "Distribution quantique de clés : on fabrique une clé secrète commune."
    },
    {
     "q": "Que fabrique la QKD ?",
     "o": [
      "Un message chiffré",
      "Une clé secrète partagée",
      "Un nouvel algorithme de chiffrement",
      "Un mot de passe Wi-Fi"
     ],
     "ok": 1,
     "why": "Le message voyage ensuite par l'Internet ordinaire, chiffré avec cette clé."
    },
    {
     "q": "Pourquoi la fibre optique est-elle limitée pour l'information quantique ?",
     "o": [
      "Elle coûte trop cher",
      "Les pertes croissent exponentiellement et un photon unique ne s'amplifie pas sans être détruit",
      "La lumière y va trop lentement",
      "Elle bloque les photons polarisés"
     ],
     "ok": 1,
     "why": "Environ 0,2 dB/km, et le théorème de non-clonage interdit d'amplifier un état quantique inconnu."
    },
    {
     "q": "Grâce à l'intrication, Alice peut envoyer un message à Bob plus vite que la lumière.",
     "o": [
      "Vrai",
      "Faux"
     ],
     "ok": 1,
     "why": "Faux. Chaque résultat est aléatoire. La corrélation n'apparaît qu'après comparaison par un canal classique."
    },
    {
     "q": "Quelle portée pratique les liaisons quantiques directes en fibre ont-elles, d'après l'ESA et Thales Alenia Space ?",
     "o": [
      "15 km",
      "150 km",
      "1 500 km",
      "15 000 km"
     ],
     "ok": 1,
     "why": "Environ 150 km. Le record de laboratoire de 1 002 km s'obtient avec un débit de 0,0034 bit/s."
    },
    {
     "q": "Pourquoi l'espace est-il favorable aux liaisons quantiques longue distance ?",
     "o": [
      "Les photons y sont plus gros",
      "Le vide n'absorbe rien : seule la fin du trajet traverse de l'air",
      "La lumière y va plus vite",
      "Le vide amplifie les photons"
     ],
     "ok": 1,
     "why": "La perte vient surtout de l'étalement du faisceau, qui croît doucement avec la distance, pas exponentiellement."
    },
    {
     "q": "Pourquoi un espion peut-il être détecté ?",
     "o": [
      "Il laisse son adresse IP",
      "Mesurer un photon perturbe son état, ce qui fait apparaître des erreurs",
      "Il chauffe les photons",
      "Il ne peut pas être détecté"
     ],
     "ok": 1,
     "why": "L'espion ne peut pas copier le photon (non-clonage). Il doit le mesurer, et sa mesure laisse des erreurs statistiques."
    },
    {
     "q": "Alice envoie un photon en base ×. Bob mesure en base +. Que lit-il ?",
     "o": [
      "Toujours le bon bit",
      "Toujours le mauvais bit",
      "0 ou 1 au hasard, une chance sur deux",
      "Rien du tout"
     ],
     "ok": 2,
     "why": "Avec la mauvaise base, le résultat est aléatoire. C'est pourquoi on jette les positions où les bases diffèrent."
    },
    {
     "q": "Alice envoie 1 000 photons et Bob choisit ses bases au hasard. Combien de positions gardent-ils environ ?",
     "o": [
      "100",
      "250",
      "500",
      "1 000"
     ],
     "ok": 2,
     "why": "Deux bases possibles : elles coïncident dans la moitié des cas."
    },
    {
     "q": "Eve intercepte chaque photon, le mesure dans une base choisie au hasard, puis le renvoie. Quel taux d'erreur apparaît environ sur les positions gardées ?",
     "o": [
      "0 %",
      "12,5 %",
      "25 %",
      "50 %"
     ],
     "ok": 2,
     "why": "Eve se trompe de base une fois sur deux, et dans ce cas Bob se trompe une fois sur deux : 1/2 × 1/2 = 25 %."
    },
    {
     "q": "Une fibre perd 0,2 dB/km. Quelle fraction des photons arrive après 100 km ?",
     "o": [
      "1/10",
      "1/100",
      "1/1 000",
      "1/10 000"
     ],
     "ok": 1,
     "why": "0,2 × 100 = 20 dB. Tous les 10 dB, on divise par 10 : 20 dB donnent 10⁻², soit 1/100."
    },
    {
     "q": "Même fibre sur 1 000 km : quelle fraction des photons arrive ?",
     "o": [
      "10⁻²",
      "10⁻²⁰",
      "10⁻²⁰⁰",
      "1/1 000"
     ],
     "ok": 1,
     "why": "0,2 × 1 000 = 200 dB. 200 dB divisés par 10 donnent l'exposant −20 : un photon sur 10²⁰."
    },
    {
     "q": "À 500 km d'altitude, une erreur de pointage d'1 microradian décale le faisceau d'environ :",
     "o": [
      "5 mm",
      "50 cm",
      "5 m",
      "50 m"
     ],
     "ok": 1,
     "why": "10⁻⁶ rad × 500 000 m = 0,5 m. C'est comparable au diamètre d'un télescope au sol."
    },
    {
     "q": "Quel est l'avantage principal d'un satellite géostationnaire pour la QKD, et son inconvénient ?",
     "o": [
      "Il couvre une zone fixe en permanence, mais il est bien plus loin donc les pertes sont bien plus fortes",
      "Il coûte moins cher à lancer, mais il passe trop vite",
      "Il survole tout le globe, mais manque d'énergie",
      "Il évite la météo, mais il est trop proche"
     ],
     "ok": 0,
     "why": "À 35 786 km, il reste fixe dans le ciel. Mais le faisceau s'étale sur une bien plus grande distance."
    },
    {
     "q": "Quelle phrase distingue le mieux SAGA et QINSAT ?",
     "o": [
      "SAGA vise de la QKD pour les gouvernements européens, QINSAT vise à distribuer des photons intriqués",
      "SAGA est un projet chinois, QINSAT un projet européen",
      "QINSAT est déjà en orbite, SAGA non",
      "SAGA et QINSAT sont le même projet"
     ],
     "ok": 0,
     "why": "SAGA est une mission de l'ESA pour des clés quantiques gouvernementales. QINSAT est le démonstrateur d'intrication de Thales Alenia Space, visé vers 2030."
    },
    {
     "q": "Pourquoi les liaisons quantiques satellite-sol se font-elles surtout de nuit ?",
     "o": [
      "Le Soleil ajoute une lumière parasite qui noie les rares photons",
      "Les satellites sont éteints le jour",
      "Il n'y a pas d'atmosphère la nuit",
      "La Lune amplifie les photons"
     ],
     "ok": 0,
     "why": "Les photons utiles sont très peu nombreux : le fond lumineux du jour les masque."
    },
    {
     "q": "Pourquoi dit-on que la QKD résiste aux ordinateurs quantiques ?",
     "o": [
      "Sa sécurité ne repose pas sur la difficulté d'un calcul, mais sur les lois de la physique",
      "Elle utilise des clés de 4 096 bits",
      "Elle utilise l'algorithme de Shor",
      "Elle est trop lente pour être attaquée"
     ],
     "ok": 0,
     "why": "Un ordinateur quantique ne change rien : l'espion doit mesurer les photons, et sa mesure laisse des traces."
    },
    {
     "q": "L'attaque par aveuglement exploite :",
     "o": [
      "Une faille de la mécanique quantique",
      "Un défaut du détecteur réel, poussé hors de son mode de fonctionnement",
      "L'absence de pointage",
      "La vitesse du satellite"
     ],
     "ok": 1,
     "why": "La physique quantique reste valable. L'attaque vise le matériel, qui obéit à une lumière intense au lieu de répondre à des photons uniques."
    },
    {
     "q": "Que garantit la MDI-QKD ?",
     "o": [
      "Les sources d'Alice peuvent être piratées sans conséquence",
      "Les détecteurs de mesure peuvent être contrôlés par Eve sans compromettre la clé",
      "Elle est plus rapide que BB84",
      "Elle supprime le besoin de canal public"
     ],
     "ok": 1,
     "why": "Elle élimine les failles de la mesure. Les sources restent à protéger, le montage est plus complexe et le débit plus faible."
    },
    {
     "q": "Qu'est-ce qu'un nœud de confiance ?",
     "o": [
      "Un relais qui connaît la clé et doit donc rester sécurisé",
      "Un détecteur sans erreur",
      "Un satellite sans batterie",
      "Un protocole d'authentification"
     ],
     "ok": 0,
     "why": "Si le satellite fabrique la clé, il la connaît. Le distributeur d'intrication évite en principe cette hypothèse."
    },
    {
     "q": "En 2024, quelle est la position de l'ANSSI et de ses partenaires sur la QKD ?",
     "o": [
      "Il faut la généraliser immédiatement",
      "Usages de niche et maturité de sécurité insuffisante, priorité à la cryptographie post-quantique",
      "Il faut l'interdire",
      "Elle est identique à la cryptographie post-quantique"
     ],
     "ok": 1,
     "why": "C'est la conclusion de leur document de synthèse publié le 25 janvier 2024."
    },
    {
     "q": "Quel énoncé est faux ?",
     "o": [
      "Un satellite en orbite basse reste peu de temps au-dessus d'une station",
      "L'intrication transmet l'information instantanément",
      "Le débit de clé reste faible",
      "Un nuage épais peut interrompre une liaison"
     ],
     "ok": 1,
     "why": "Faux : l'intrication ne transmet aucune information toute seule. Les trois autres énoncés sont vrais."
    },
    {
     "q": "Un débit de clé de l'ordre du kilobit par seconde peut suffire à protéger beaucoup de données, parce que :",
     "o": [
      "On ne transmet que des clés courtes (par exemple 256 bits), utilisées ensuite par un chiffrement classique rapide",
      "Chaque photon transporte 1 Go",
      "On compresse les données avant l'envoi",
      "Il ne suffit pas"
     ],
     "ok": 0,
     "why": "Les données passent par l'Internet ordinaire. Les photons ne servent qu'à renouveler les clés."
    },
    {
     "q": "Pourquoi la phrase « avec la QKD, il est impossible d'espionner sans être détecté » est-elle trop forte ?",
     "o": [
      "L'espionnage laisse des traces statistiques, à condition que l'appareil réel respecte les hypothèses de la théorie",
      "Parce que l'espion peut copier les photons",
      "Parce que la QKD n'utilise pas de photons",
      "Parce qu'Alice et Bob n'ont pas besoin de se comparer"
     ],
     "ok": 0,
     "why": "Le protocole idéal détecte l'espion. Les détecteurs et les sources réels peuvent avoir des failles (chapitre 6)."
    }
   ]
  },
  {
   "id": "robots",
   "nom": "Milli et mini robots",
   "page": "milli-mini-robots.html",
   "questions": [
    {
     "q": "Quelle est la taille d'un millirobot, et celle d'un microrobot ?",
     "o": [
      "Quelques millimètres, et quelques micromètres",
      "Quelques centimètres, et quelques millimètres",
      "Quelques micromètres, et quelques nanomètres",
      "Quelques mètres, et quelques centimètres"
     ],
     "ok": 0,
     "why": "Ceux de la page sont construits comme un origami : une feuille mince et aimantée."
    },
    {
     "q": "D'où vient l'énergie d'un robot d'origami magnétique ?",
     "o": [
      "D'un champ magnétique extérieur : le robot n'embarque ni batterie ni moteur",
      "D'une pile miniature",
      "D'un moteur électrique minuscule",
      "De la chaleur du corps seulement"
     ],
     "ok": 0,
     "why": "Un champ tournant, produit hors du corps, exerce un couple sur le film aimanté."
    },
    {
     "q": "Quel motif d'origami sert à compacter une surface, puis à la déployer ?",
     "o": [
      "Le Miura-ori",
      "Le Kresling",
      "La grue japonaise",
      "Le motif de Maekawa"
     ],
     "ok": 0,
     "why": "Le Kresling est un cylindre triangulé qui se raccourcit en se tordant. Il sert de pompe ou d'hélice."
    },
    {
     "q": "Combien de plis se rencontrent à chaque sommet interne d'un Miura-ori ?",
     "o": [
      "Quatre",
      "Deux",
      "Trois",
      "Six"
     ],
     "ok": 0,
     "why": "Pour que le sommet se plie à plat, α₁ − α₂ + α₃ − α₄ = 0 (théorème de Kawasaki)."
    },
    {
     "q": "Que dit le théorème de Maekawa ?",
     "o": [
      "Le nombre de plis montagne et celui de plis vallée en un sommet diffèrent de deux",
      "Les angles autour d'un sommet valent tous 90°",
      "Un sommet a toujours autant de plis montagne que de plis vallée",
      "Un pli vallée est toujours plus long qu'un pli montagne"
     ],
     "ok": 0,
     "why": "Le théorème de Kawasaki, lui, porte sur la somme alternée des angles autour du sommet."
    },
    {
     "q": "Combien de degrés de liberté a un Miura-ori en origami rigide ?",
     "o": [
      "Un seul : l'angle de pli θ",
      "Trois, un par axe",
      "Autant que de plis",
      "Aucun : il est rigide"
     ],
     "ok": 0,
     "why": "Les facettes restent planes, toute la déformation est dans les plis."
    },
    {
     "q": "Que signifie qu'un motif est auxétique ?",
     "o": [
      "Quand on l'étire dans une direction, il s'élargit aussi dans l'autre",
      "Il s'amincit quand on l'étire",
      "Il ne se déforme jamais",
      "Il est plus lourd que l'eau"
     ],
     "ok": 0,
     "why": "Son coefficient de Poisson dans le plan est négatif, contrairement à un matériau ordinaire."
    },
    {
     "q": "Pourquoi le Miura-ori intéresse-t-il la médecine ?",
     "o": [
      "Compacté, il passe par un cathéter ou une aiguille, puis se déploie en un patch de grande surface",
      "Il se dissout dans le sang en quelques secondes",
      "Il produit de la chaleur qui détruit les tumeurs",
      "Il se déplace seul grâce à une pile"
     ],
     "ok": 0,
     "why": "Le colmatage d'une lésion par un patch Miura-ori déployé est une perspective décrite par la source, pas une démonstration chez le vivant."
    },
    {
     "q": "Quelle propriété centrale du Kresling le fait ressembler à une vis ?",
     "o": [
      "Un couplage axial-rotatif : comprimer la tour la force à tourner sur elle-même",
      "Un couplage thermique",
      "Une aimantation uniforme",
      "Un coefficient de Poisson négatif"
     ],
     "ok": 0,
     "why": "Il est défini par le nombre n de côtés, le rayon R et l'angle β d'inclinaison des triangles."
    },
    {
     "q": "Qu'est-ce que la bistabilité d'un Kresling ?",
     "o": [
      "Il garde chacun de ses deux états (étendu, replié) sans consommer d'énergie",
      "Il bat deux fois par seconde",
      "Il a deux moteurs",
      "Il fonctionne dans deux liquides"
     ],
     "ok": 0,
     "why": "L'énergie en fonction de la torsion présente plusieurs creux séparés par une barrière."
    },
    {
     "q": "Comment s'appelle la bifurcation du saut brutal d'un état à l'autre ?",
     "o": [
      "Col-nœud (saddle-node)",
      "Fourche (pitchfork)",
      "Hopf",
      "Pli-flambage de Maekawa"
     ],
     "ok": 0,
     "why": "La structure franchit la barrière en quelques millisecondes. On stocke l'énergie lentement et on la libère d'un coup."
    },
    {
     "q": "Que forme la courbe des deux sauts, aller et retour ?",
     "o": [
      "Une boucle d'hystérésis",
      "Une droite",
      "Une parabole",
      "Un cercle parfait"
     ],
     "ok": 0,
     "why": "Le saut vers l'état replié se produit à un couple plus élevé que le saut de retour."
    },
    {
     "q": "Que subit un élément aimanté dans un champ magnétique uniforme ?",
     "o": [
      "Un couple τ = M × B seulement",
      "Une force et un couple",
      "Une force seulement",
      "Rien du tout"
     ],
     "ok": 0,
     "why": "Un gradient de champ ajoute une force f = (M·∇)B qui attire le robot vers les zones de champ fort."
    },
    {
     "q": "Comment programme-t-on l'aimantation du film ?",
     "o": [
      "Une impulsion de champ intense, après impression, aligne les dipôles zone par zone",
      "On la fixe en chauffant le film à 1 000 °C",
      "On colle de petits aimants à la main",
      "Elle apparaît d'elle-même à l'usage"
     ],
     "ok": 0,
     "why": "Avant l'impulsion, les dipôles sont orientés au hasard. Seules les régions aimantées travaillent."
    },
    {
     "q": "Comment un robot de Kresling peut-il pomper un liquide ?",
     "o": [
      "En se repliant puis en se dépliant, il change le volume de sa cavité",
      "En faisant tourner une hélice interne",
      "En chauffant le liquide",
      "En laissant le liquide traverser sa paroi"
     ],
     "ok": 0,
     "why": "Il aspire puis expulse le liquide : c'est une pompe pour libérer un médicament."
    },
    {
     "q": "Comment le millirobot de Kresling de Ruike Renee Zhao progresse-t-il dans l'eau ?",
     "o": [
      "En tournant sur son axe, comme une hélice",
      "En nageant comme un poisson",
      "En rampant avec des pattes",
      "En sautant d'un point à l'autre"
     ],
     "ok": 0,
     "why": "Au sol, il roule et bascule. Il change de mode selon l'environnement, sans qu'on modifie le champ appliqué."
    },
    {
     "q": "Quel rapport de rigidité faut-il entre les facettes et les plis ?",
     "o": [
      "Environ mille : facettes de l'ordre du GPa, plis de l'ordre du MPa",
      "Aucun : même rigidité partout",
      "Environ deux",
      "Plis plus rigides que les facettes"
     ],
     "ok": 0,
     "why": "C'est le paradoxe de fabrication : l'origami rigide suppose des facettes indéformables et des plis presque sans résistance."
    },
    {
     "q": "Quelle méthode numérique remplace Newton-Raphson au point de saut, où la matrice de rigidité devient singulière ?",
     "o": [
      "La méthode de Riks",
      "La méthode d'Euler",
      "La transformée de Fourier",
      "Le krigeage"
     ],
     "ok": 0,
     "why": "Elle avance le long d'un arc dans l'espace charge-déplacement."
    },
    {
     "q": "Pourquoi n'y a-t-il pas une seule meilleure forme de robot dans la conception assistée par apprentissage ?",
     "o": [
      "Les objectifs s'opposent : il y a un front de Pareto de compromis",
      "Les simulations donnent toujours des résultats aléatoires",
      "Le robot change de forme tout seul",
      "Seul le coût compte"
     ],
     "ok": 0,
     "why": "Maximiser le débit, minimiser le couple magnétique et la contrainte maximale, maximiser le rendement : des algorithmes comme NSGA-II explorent le front."
    },
    {
     "q": "Qui suit le robot dans le corps pendant le pilotage en boucle fermée ?",
     "o": [
      "L'imagerie médicale (rayons X, angiographie, ultrasons)",
      "Des capteurs embarqués dans le robot",
      "Un GPS",
      "Le patient lui-même"
     ],
     "ok": 0,
     "why": "Le robot n'a pas de capteur. Un filtre de Kalman étendu combine les images bruitées avec un modèle de mouvement."
    },
    {
     "q": "Qu'est-ce qui est démontré, selon la source, pour le millirobot de Kresling ?",
     "o": [
      "Son déplacement dans l'estomac d'organes animaux ex vivo, la pompe et le transport d'une charge en laboratoire",
      "La livraison d'un médicament sur une tumeur chez l'humain",
      "Le colmatage d'une lésion chez le vivant",
      "Sa dissolution complète dans le corps"
     ],
     "ok": 0,
     "why": "La tumeur, la lésion et la dissolution sont des perspectives ou des objectifs de conception, pas des résultats démontrés chez le vivant."
    }
   ]
  },
  {
   "id": "fusee",
   "nom": "Fusée chimique",
   "page": "fusee-chimique.html",
   "questions": [
    {
     "q": "Quelle loi explique qu'une fusée avance en éjectant des gaz vers l'arrière ?",
     "o": [
      "La troisième loi de Newton (action et réaction) avec la conservation de la quantité de mouvement",
      "La loi de Kepler sur les orbites elliptiques",
      "Le principe d'Archimède",
      "La loi de Boyle-Mariotte"
     ],
     "ok": 0,
     "why": "Ce que la fusée gagne en quantité de mouvement vers l'avant, les gaz l'emportent vers l'arrière (Newton, Principia, 1687)."
    },
    {
     "q": "Quelle est la vitesse d'éjection des gaz du moteur RS-25 dans le vide ?",
     "o": [
      "Environ 4,4 km/s (impulsion spécifique de 452 s)",
      "Environ 440 m/s",
      "Environ 44 km/s",
      "Environ 300 000 km/s"
     ],
     "ok": 0,
     "why": "Isp = vₑ / g₀ : 452 s × 9,807 m/s² ≈ 4,43 km/s. C'est déjà près du plafond de l'hydrogène et de l'oxygène (≈ 5,2 km/s)."
    },
    {
     "q": "Quel rapport de mélange O₂/H₂ (en masse) brûle complètement l'hydrogène ?",
     "o": [
      "r = 8 (16 g d'oxygène pour 2 g d'hydrogène)",
      "r = 2",
      "r = 16",
      "r = 1"
     ],
     "ok": 0,
     "why": "2 H₂ + O₂ → 2 H₂O : 2 × 2 g d'hydrogène réagissent avec 32 g d'oxygène, soit 8 g d'oxygène par gramme d'hydrogène. Au-delà, l'oxygène en excès alourdit sans rien apporter."
    },
    {
     "q": "Quelle formule donne le gain de vitesse d'une fusée (équation de Tsiolkovski) ?",
     "o": [
      "Δv = vₑ · ln(m₀ / m_f)",
      "Δv = vₑ · (m₀ − m_f)",
      "Δv = vₑ · m₀ / m_f",
      "Δv = vₑ² · ln(m₀ / m_f)"
     ],
     "ok": 0,
     "why": "Établie par Tsiolkovski en 1897. Le logarithme est le piège : chaque nouvelle tranche de vitesse multiplie la masse de propergol à emporter."
    },
    {
     "q": "Avec des gaz à 4,4 km/s, quelle masse de propergol faut-il par tonne utile pour gagner 10 km/s ?",
     "o": [
      "Environ 8,7 tonnes",
      "Environ 2,3 tonnes",
      "Environ 0,9 tonne",
      "Environ 87 tonnes"
     ],
     "ok": 0,
     "why": "e^(10/4,4) − 1 = 8,71. Presque toute la fusée est du propergol."
    },
    {
     "q": "Avec les mêmes gaz à 4,4 km/s, que devient la masse de propergol quand on veut gagner 20 km/s au lieu de 10 ?",
     "o": [
      "Elle explose : environ 93 tonnes par tonne utile",
      "Elle double : environ 17 tonnes",
      "Elle reste la même",
      "Elle diminue de moitié"
     ],
     "ok": 0,
     "why": "e^(20/4,4) − 1 = 93. En revanche, des gaz deux fois plus rapides (8,8 km/s) ramènent 93 t à 8,7 t : la vitesse d'éjection est le seul levier."
    },
    {
     "q": "Pourquoi un kilo de propergol hydrogène et oxygène contient-il moins d'énergie qu'un kilo de chocolat noir ?",
     "o": [
      "On compte aussi l'oxygène emporté : 120 MJ par kilo d'hydrogène sont partagés entre 9 kg de mélange, soit ≈ 13 MJ/kg",
      "L'hydrogène contient moins d'énergie par kilo que le sucre",
      "La combustion de l'hydrogène est toujours incomplète",
      "Le chocolat contient de l'oxygène liquide"
     ],
     "ok": 0,
     "why": "Le chocolat utilise l'oxygène de l'air, que personne ne compte dans le kilo. Dans l'espace, il faut emporter le comburant et le payer au poids."
    },
    {
     "q": "Quelle vitesse faut-il pour une orbite circulaire basse à 200 km d'altitude ?",
     "o": [
      "Environ 7,8 km/s",
      "Environ 3,1 km/s",
      "Environ 11,2 km/s",
      "Environ 0,46 km/s"
     ],
     "ok": 0,
     "why": "v_c = √(μ/(R+h)) = 7,79 km/s. Les 11,2 km/s sont la vitesse de libération, et 0,46 km/s la vitesse de rotation de la Terre à l'équateur."
    },
    {
     "q": "Pourquoi les lanceurs ont-ils plusieurs étages ?",
     "o": [
      "Chaque étage jette sa structure vide en route, ce qui améliore le rapport de masse de ce qui reste",
      "Pour avoir plusieurs moteurs qui se relaient parce qu'un moteur s'use",
      "Pour que la fusée soit plus lourde au décollage",
      "Pour diminuer la vitesse d'éjection"
     ],
     "ok": 0,
     "why": "L'idée vient de Tsiolkovski (ses « trains de fusées ») et fut brevetée par Goddard en 1914. Un étage unique à 4,4 km/s n'atteint pas l'orbite."
    },
    {
     "q": "Qui a conçu la tuyère convergente-divergente qui accélère les gaz d'une fusée (1888) ?",
     "o": [
      "Gustaf de Laval",
      "Robert Goddard",
      "Walter Hohmann",
      "Hermann Oberth"
     ],
     "ok": 0,
     "why": "Goddard l'a appliquée aux fusées. Sa vitesse d'éjection vient d'un calcul de Saint-Venant et Wantzel (1839) : à température égale, des gaz plus légers vont plus vite."
    }
   ]
  },
  {
   "id": "nucleaire",
   "nom": "Propulsion nucléaire",
   "page": "propulsion-nucleaire.html",
   "questions": [
    {
     "q": "Quelle fraction de la masse de l'uranium 235 est convertie en énergie lors de la fission ?",
     "o": [
      "Environ 0,09 % (200 MeV par noyau)",
      "Environ 9 %",
      "Environ 0,000 000 015 %",
      "100 %"
     ],
     "ok": 0,
     "why": "200 MeV ÷ (235 u × 931,5 MeV/u) ≈ 0,091 %. Les réactions chimiques n'en convertissent que 1,5×10⁻¹⁰ (0,000 000 015 %)."
    },
    {
     "q": "Combien de fois la fission contient-elle plus d'énergie par kilo que la chimie ?",
     "o": [
      "Environ 6 millions de fois",
      "Environ 6 000 fois",
      "Environ 60 fois",
      "Environ 6 milliards de fois"
     ],
     "ok": 0,
     "why": "9,1×10⁻⁴ ÷ 1,5×10⁻¹⁰ ≈ 6×10⁶. Le défi n'est pas l'énergie disponible, c'est de la mettre dans les gaz d'une fusée."
    },
    {
     "q": "Comment fonctionne le projet Orion ?",
     "o": [
      "De petites bombes nucléaires explosent derrière le vaisseau et la matière projetée frappe une plaque d'acier sur amortisseurs",
      "Un réacteur chauffe de l'hydrogène qui sort par une tuyère",
      "Un réacteur alimente des propulseurs ioniques",
      "Des bombes explosent à l'intérieur de la tuyère"
     ],
     "ok": 0,
     "why": "Chaque impulsion transmet au vaisseau la quantité de mouvement de la matière projetée : c'est l'équation de la fusée, en version discrète."
    },
    {
     "q": "Pourquoi Orion n'a-t-il jamais décollé ?",
     "o": [
      "Pas de commanditaire, et le traité de 1963 interdit les explosions nucléaires dans l'atmosphère et dans l'espace",
      "Les essais ont tous fini en explosion du vaisseau",
      "Aucun acier ne pouvait supporter la poussée",
      "La poussée était trop faible pour décoller"
     ],
     "ok": 0,
     "why": "Dyson y voyait un obstacle politique, pas technique. Il a lui-même préféré le traité à son vaisseau."
    },
    {
     "q": "Comment fonctionne un moteur nucléaire thermique comme NERVA ?",
     "o": [
      "Un réacteur chauffe de l'hydrogène liquide qui s'échappe ensuite par la tuyère, sans combustion ni oxygène",
      "Il brûle de l'uranium avec de l'oxygène",
      "Il accélère des ions par un champ électrique",
      "Il fait exploser de petites bombes derrière la fusée"
     ],
     "ok": 0,
     "why": "Le programme Rover démarre en 1955 à Los Alamos. Il repose sur la première pile atomique d'Enrico Fermi (1942)."
    },
    {
     "q": "Quelle vitesse d'éjection atteint un moteur nucléaire thermique comme NERVA ?",
     "o": [
      "De 8 à 9 km/s",
      "Environ 4,4 km/s",
      "Environ 27 km/s",
      "Environ 300 km/s"
     ],
     "ok": 0,
     "why": "Environ deux fois celle du RS-25 : pour gagner 10 km/s, les 8,7 tonnes de propergol par tonne utile tombent à environ 2 tonnes."
    },
    {
     "q": "NERVA chauffe moins que le RS-25 (≈ 2 000 K contre 3 300 K). Pourquoi va-t-il pourtant environ deux fois plus vite ?",
     "o": [
      "Il éjecte de l'hydrogène, beaucoup plus léger que la vapeur d'eau",
      "Il brûle plus d'oxygène",
      "Sa chambre est à plus haute pression",
      "Ses gaz contiennent des fragments de fission"
     ],
     "ok": 0,
     "why": "La vitesse varie comme √(T/M) : à température égale, des gaz neuf fois plus légers vont trois fois plus vite."
    },
    {
     "q": "Pourquoi le programme NERVA s'est-il arrêté en 1973 ?",
     "o": [
      "Pour des raisons budgétaires, sans accident ni échec technique",
      "Après l'explosion d'un réacteur au Nevada",
      "Parce que les moteurs n'atteignaient pas 8 km/s",
      "Parce que le traité de 1963 l'interdisait"
     ],
     "ok": 0,
     "why": "L'arrêt vient des économies de l'administration Nixon, au moment où les grandes missions martiennes étaient abandonnées."
    },
    {
     "q": "Pourquoi le projet DRACO a-t-il disparu du budget de la NASA fin 2025 ?",
     "o": [
      "Avec les lanceurs réutilisables, le gain de propergol ne paie plus le coût de développement",
      "Le réacteur n'a pas pu être éteint pendant le lancement",
      "Les gaz n'atteignaient pas 8 km/s",
      "Le traité de 1963 l'interdit"
     ],
     "ok": 0,
     "why": "Quand le kilo mis en orbite coûte quelques milliers de dollars, il faut beaucoup de missions pour amortir le moteur : la chimie gagne par défaut."
    },
    {
     "q": "Quel est l'intérêt du transfert de Hohmann (1925) entre la Terre et Mars ?",
     "o": [
      "C'est le transfert qui demande le moins d'énergie (Δv minimal), au prix d'un trajet plus long",
      "C'est le transfert le plus rapide possible",
      "Il n'exige aucun freinage à l'arrivée",
      "Il ne dépend pas de la position de Mars"
     ],
     "ok": 0,
     "why": "Il dure 259 jours. Un trajet de 180 jours coûte 6,2 km/s de Δv au lieu de 4,7, donc 54 % de la masse en propergol au lieu de 44 % à 8 km/s."
    }
   ]
  },
  {
   "id": "electrique",
   "nom": "Propulsion électrique",
   "page": "propulsion-electrique.html",
   "questions": [
    {
     "q": "Quelle est la vitesse d'éjection des ions de xénon d'un propulseur ionique comme celui de la page ?",
     "o": [
      "Environ 27 km/s, six fois celle du RS-25",
      "Environ 4,4 km/s",
      "Environ 270 m/s",
      "Environ 300 000 km/s"
     ],
     "ok": 0,
     "why": "Pour 27 km/s avec du xénon, il suffit d'environ 500 V de tension d'accélération."
    },
    {
     "q": "Quelle poussée donne un propulseur de 20 kW éjectant ses ions à 27 km/s ?",
     "o": [
      "Environ 1 newton, le poids d'une pomme",
      "Environ 1 000 newtons",
      "Environ 0,001 newton",
      "Environ 1 mégawatt"
     ],
     "ok": 0,
     "why": "F = 2ηP/vₑ ≈ 1,04 N pour η = 0,7. C'est faible, mais la poussée dure des mois."
    },
    {
     "q": "Dans vₑ = √(2qV/m), que devient la vitesse d'éjection si l'on multiplie la tension par 4 ?",
     "o": [
      "Elle double",
      "Elle est multipliée par 4",
      "Elle est multipliée par 16",
      "Elle ne change pas"
     ],
     "ok": 0,
     "why": "La vitesse croît comme la racine de la tension, et décroît comme la racine de la masse de l'ion."
    },
    {
     "q": "Quelle tension accélère un ion de xénon à 27 km/s ?",
     "o": [
      "Environ 500 V",
      "Environ 5 V",
      "Environ 50 000 V",
      "Environ 5 millions de V"
     ],
     "ok": 0,
     "why": "V = m v² / 2q = 496 V : une tension modeste, très loin des millions de volts d'un accélérateur de particules."
    },
    {
     "q": "Pourquoi choisit-on le xénon pour un propulseur ionique ?",
     "o": [
      "Il est lourd, donc donne une poussée appréciable à tension donnée, et il est chimiquement inerte",
      "Il est très léger, donc il va vite",
      "Il brûle mieux que l'hydrogène",
      "Il est radioactif"
     ],
     "ok": 0,
     "why": "Aucune paroi ne risque de fondre : le gaz n'a jamais besoin d'être chauffé, seulement ionisé."
    },
    {
     "q": "Quelle masse de xénon faut-il par tonne utile pour gagner 10 km/s à 27 km/s ?",
     "o": [
      "Environ 450 kg",
      "Environ 8,7 tonnes",
      "Environ 2,2 tonnes",
      "Environ 4,5 kg"
     ],
     "ok": 0,
     "why": "e^(10/27) − 1 = 0,448 t. En chimie il faudrait 8,7 t, en nucléaire thermique 2,2 t : une victoire écrasante, payée en temps."
    },
    {
     "q": "À puissance électrique égale, que se passe-t-il si l'on augmente la vitesse d'éjection ?",
     "o": [
      "La poussée diminue (F = 2ηP/vₑ)",
      "La poussée augmente",
      "La poussée ne change pas",
      "Le rendement devient supérieur à 1"
     ],
     "ok": 0,
     "why": "Éjecter un gaz très vite coûte beaucoup d'énergie par kilo : on économise du propergol, mais on pousse moins fort."
    },
    {
     "q": "Comment un vaisseau évacue-t-il la chaleur de son réacteur dans l'espace ?",
     "o": [
      "Uniquement par rayonnement, avec de grands radiateurs (loi de Stefan-Boltzmann, en T⁴)",
      "Par convection avec l'air",
      "Par conduction avec le vide",
      "En la rejetant dans le xénon éjecté"
     ],
     "ok": 0,
     "why": "Pour 20 kW électriques, le réacteur produit environ 73 kW de chaleur, dont 53 kW doivent partir en rayonnement. Carnot (1824) fixe cette limite."
    },
    {
     "q": "De combien le flux de lumière solaire diminue-t-il à la distance de Jupiter (5,2 UA) ?",
     "o": [
      "Il est divisé par environ 27",
      "Il est divisé par environ 5",
      "Il est divisé par environ 520",
      "Il ne diminue pas"
     ],
     "ok": 0,
     "why": "Le flux varie en 1/r² (Kepler, 1604) : 1/5,2² ≈ 1/27. D'où l'intérêt d'un réacteur loin du Soleil."
    },
    {
     "q": "Un vaisseau de 12 tonnes et 20 kW rejoint Mars en environ 25 mois. Que gagne-t-on en acceptant ce trajet long ?",
     "o": [
      "Très peu de propergol (≈ 19 % de la masse), donc beaucoup plus de charge utile",
      "Un trajet plus rapide qu'en chimie",
      "Une poussée beaucoup plus forte",
      "Un trajet sans réacteur"
     ],
     "ok": 0,
     "why": "En chimie le transfert lent coûte ≈ 66 % de la masse en propergol, en nucléaire thermique ≈ 44 %. La lenteur est le prix de la poussée faible."
    }
   ]
  }
 ],
 "dico": [
  {
   "t": "acide lactique",
   "d": "Produit de la glycolyse quand l'oxygène manque (effort intense) ; il libère des H⁺ qui acidifient le muscle."
  },
  {
   "t": "acide urique",
   "d": "Déchet de la dégradation des bases puriques ; en excès, il cristallise dans les articulations (goutte)."
  },
  {
   "t": "acides nucléiques",
   "d": "Chaînes de nucléotides : ADN et ARN, qui portent l'information génétique."
  },
  {
   "t": "actine",
   "d": "Protéine en filaments du muscle ; la myosine tire sur elle pour produire la contraction."
  },
  {
   "t": "acyl-enzyme",
   "d": "Intermédiaire où une partie du substrat reste liée par covalence à l'enzyme (ex. à la sérine de la chymotrypsine)."
  },
  {
   "t": "adénine",
   "d": "Base azotée (A) de l'ADN et de l'ARN ; elle fait aussi partie de l'ATP et du NAD."
  },
  {
   "t": "adénosine",
   "d": "Adénine liée au ribose ; avec 1, 2 ou 3 phosphates, elle forme l'AMP, l'ADP ou l'ATP."
  },
  {
   "t": "ADN",
   "d": "Acide désoxyribonucléique : double hélice qui stocke l'information génétique."
  },
  {
   "t": "ADP",
   "d": "Adénosine diphosphate : ce qui reste de l'ATP après la perte d'un phosphate."
  },
  {
   "t": "ajustement induit",
   "d": "Modèle (induced fit) où l'enzyme change de forme en fixant le substrat ; les deux s'adaptent l'un à l'autre."
  },
  {
   "t": "allopurinol",
   "d": "Médicament de la goutte qui inhibe la xanthine oxydase et réduit la production d'acide urique."
  },
  {
   "t": "allostérie",
   "d": "Régulation d'une protéine par une molécule fixée sur un site distinct du site actif, qui change sa forme."
  },
  {
   "t": "amidon",
   "d": "Polysaccharide de réserve des plantes, fait de glucose (pomme de terre, blé)."
  },
  {
   "t": "amine",
   "d": "Groupe chimique –NH₂ dérivé de l'ammoniac ; il peut capter un H⁺."
  },
  {
   "t": "anémie",
   "d": "Manque de globules rouges ou d'hémoglobine : le sang transporte moins d'O₂."
  },
  {
   "t": "anhydrase carbonique",
   "d": "Enzyme à zinc qui transforme CO₂ + H₂O en HCO₃⁻ + H⁺, environ un million de fois par seconde."
  },
  {
   "t": "antiparasitaires",
   "d": "Médicaments contre les parasites (vers, protozoaires…)."
  },
  {
   "t": "antiviraux",
   "d": "Médicaments qui bloquent la multiplication d'un virus, souvent en inhibant une de ses enzymes."
  },
  {
   "t": "apoptose",
   "d": "Mort cellulaire programmée : la cellule se détruit proprement elle-même."
  },
  {
   "t": "archées",
   "d": "Micro-organismes sans noyau, distincts des bactéries ; beaucoup vivent en milieux extrêmes."
  },
  {
   "t": "ARN",
   "d": "Acide ribonucléique : simple brin qui copie, transporte ou régule l'information ; il peut aussi catalyser."
  },
  {
   "t": "ARN messager",
   "d": "ARN copié d'un gène, lu par le ribosome pour fabriquer une protéine."
  },
  {
   "t": "aspartate",
   "d": "Acide aminé acide (Asp), souvent donneur ou accepteur de H⁺ dans les sites actifs."
  },
  {
   "t": "ATP",
   "d": "Adénosine triphosphate : la « monnaie » d'énergie de la cellule ; la coupure d'un phosphate libère de l'énergie."
  },
  {
   "t": "ATP synthase",
   "d": "Enzyme-moteur des mitochondries qui tourne sous le flux de H⁺ et fabrique l'ATP."
  },
  {
   "t": "auto-assemblage",
   "d": "Organisation spontanée de molécules en structures (membranes, ribosomes) sans apport extérieur d'information."
  },
  {
   "t": "bases azotées",
   "d": "Molécules contenant de l'azote (A, T, G, C, U) qui forment les « lettres » de l'ADN et de l'ARN."
  },
  {
   "t": "bicouche",
   "d": "Double couche de lipides, queues face à face, têtes vers l'eau : la structure de base des membranes."
  },
  {
   "t": "biomolécules",
   "d": "Molécules fabriquées par le vivant : protéines, glucides, lipides, acides nucléiques."
  },
  {
   "t": "canaux",
   "d": "Protéines formant un pore dans la membrane, qui laissent passer certains ions."
  },
  {
   "t": "carbonyle",
   "d": "Groupe C=O, présent dans les sucres, les acides et les liaisons peptidiques."
  },
  {
   "t": "catalase",
   "d": "Enzyme à fer qui décompose l'eau oxygénée (2 H₂O₂ → 2 H₂O + O₂)."
  },
  {
   "t": "catalyse",
   "d": "Accélération d'une réaction par une substance qui n'est pas consommée."
  },
  {
   "t": "catalyseur",
   "d": "Substance qui accélère une réaction en abaissant l'énergie d'activation, sans être consommée."
  },
  {
   "t": "CDK",
   "d": "Kinases dépendantes des cyclines : enzymes qui font avancer le cycle cellulaire."
  },
  {
   "t": "cellulose",
   "d": "Polysaccharide de glucose en chaînes droites et rigides ; il forme la paroi des plantes."
  },
  {
   "t": "chitine",
   "d": "Polysaccharide azoté rigide de la carapace des insectes et de la paroi des champignons."
  },
  {
   "t": "chlorophylle",
   "d": "Pigment vert à magnésium qui capte la lumière pour la photosynthèse."
  },
  {
   "t": "cholestérol",
   "d": "Stérol des membranes animales qui règle leur fluidité ; précurseur d'hormones."
  },
  {
   "t": "chondrite",
   "d": "Météorite pierreuse primitive, restée presque inchangée depuis la formation du système solaire."
  },
  {
   "t": "chymotrypsine",
   "d": "Enzyme digestive qui coupe les protéines grâce à une sérine (catalyse covalente)."
  },
  {
   "t": "cis",
   "d": "Disposition où deux groupes sont du même côté d'une double liaison ; dans les acides gras, elle crée un coude."
  },
  {
   "t": "coenzyme",
   "d": "Petite molécule organique (souvent dérivée d'une vitamine) qui aide une enzyme, comme le NAD⁺."
  },
  {
   "t": "cofacteur",
   "d": "Aide non protéique indispensable à une enzyme : ion métallique ou coenzyme."
  },
  {
   "t": "collagène",
   "d": "Protéine fibreuse la plus abondante du corps (peau, tendons, os)."
  },
  {
   "t": "compartimentation",
   "d": "Division de la cellule en espaces séparés par des membranes."
  },
  {
   "t": "compétitif",
   "d": "Type d'inhibiteur qui occupe le site actif à la place du substrat ; Km augmente, Vmax ne change pas."
  },
  {
   "t": "condensation",
   "d": "Réaction qui relie deux molécules en libérant une petite molécule, souvent de l'eau."
  },
  {
   "t": "conformation",
   "d": "Forme 3D d'une molécule, qui peut changer sans casser de liaison covalente."
  },
  {
   "t": "coopérativité",
   "d": "Effet où la fixation d'une molécule facilite la suivante (O₂ sur l'hémoglobine) ; donne une courbe en S."
  },
  {
   "t": "coordination",
   "d": "Liaison où un ion métallique est entouré d'atomes donneurs d'électrons (ligands)."
  },
  {
   "t": "covalente",
   "d": "Liaison forte où deux atomes partagent des électrons."
  },
  {
   "t": "cycles futiles",
   "d": "Deux voies opposées actives en même temps : elles tournent en rond et gaspillent de l'ATP."
  },
  {
   "t": "cystéine",
   "d": "Acide aminé soufré (Cys) ; son –SH forme des ponts disulfures ou agit en catalyse."
  },
  {
   "t": "cytochromes",
   "d": "Protéines à hème qui transportent des électrons (respiration, photosynthèse)."
  },
  {
   "t": "désaminase",
   "d": "Enzyme qui retire un groupe amine (–NH₂) d'une molécule."
  },
  {
   "t": "deutérium",
   "d": "Isotope lourd de l'hydrogène (1 proton + 1 neutron), formé juste après le Big Bang."
  },
  {
   "t": "différenciation",
   "d": "Spécialisation d'une cellule (neurone, cellule musculaire…) en allumant seulement certains gènes."
  },
  {
   "t": "disulfures",
   "d": "Ponts S–S entre deux cystéines, qui rigidifient la forme d'une protéine."
  },
  {
   "t": "effecteur",
   "d": "Molécule qui se fixe sur une enzyme (souvent sur un site allostérique) et modifie son activité."
  },
  {
   "t": "efficacité catalytique",
   "d": "Rapport kcat/Km : performance d'une enzyme quand le substrat est rare ; limite ≈ 10⁸ à 10⁹ M⁻¹·s⁻¹."
  },
  {
   "t": "entropie",
   "d": "Mesure du désordre d'un système ; elle tend à augmenter spontanément."
  },
  {
   "t": "Escherichia coli",
   "d": "Bactérie de l'intestin, très utilisée en laboratoire."
  },
  {
   "t": "état de transition",
   "d": "Arrangement le plus instable et le plus énergétique d'une réaction, au sommet de la barrière (‡)."
  },
  {
   "t": "état stationnaire",
   "d": "Hypothèse de Michaelis-Menten : la concentration du complexe ES reste constante pendant la mesure."
  },
  {
   "t": "FBPase",
   "d": "Fructose-1,6-bisphosphatase : enzyme de la fabrication du glucose, opposée à la PFK."
  },
  {
   "t": "feedback",
   "d": "Rétroaction : le résultat d'un processus agit sur ce processus (souvent pour le freiner)."
  },
  {
   "t": "flip-flop",
   "d": "Bascule rare d'un lipide d'un feuillet à l'autre de la membrane."
  },
  {
   "t": "folate",
   "d": "Vitamine B9, indispensable à la fabrication de l'ADN ; cible de certains antiparasitaires."
  },
  {
   "t": "fructose",
   "d": "Sucre à 6 carbones des fruits ; isomère du glucose."
  },
  {
   "t": "gènes",
   "d": "Segments d'ADN qui portent l'information pour fabriquer une protéine ou un ARN."
  },
  {
   "t": "glucides",
   "d": "Sucres et leurs polymères (glucose, amidon, cellulose)."
  },
  {
   "t": "glucokinase",
   "d": "Hexokinase du foie à Km élevé (≈ 8–10 mM) : elle travaille surtout quand la glycémie monte après un repas."
  },
  {
   "t": "glucose",
   "d": "Sucre à 6 carbones, principal carburant des cellules."
  },
  {
   "t": "glutamate",
   "d": "Acide aminé acide (Glu), donneur ou accepteur de H⁺ dans les sites actifs."
  },
  {
   "t": "glycémie",
   "d": "Concentration de glucose dans le sang (≈ 5 mM à jeun)."
  },
  {
   "t": "glycérol",
   "d": "Petit alcool à 3 carbones sur lequel s'attachent les acides gras des lipides."
  },
  {
   "t": "glycogène",
   "d": "Polysaccharide de réserve des animaux, très ramifié (foie, muscles)."
  },
  {
   "t": "glycolyse",
   "d": "Voie qui coupe le glucose en deux pyruvates en produisant un peu d'ATP."
  },
  {
   "t": "glycosidique",
   "d": "Liaison entre deux sucres, formée en libérant une molécule d'eau."
  },
  {
   "t": "gradients",
   "d": "Différences de concentration (ou de charge) entre deux endroits, qui stockent de l'énergie."
  },
  {
   "t": "HbA",
   "d": "Hémoglobine adulte : 2 chaînes α (141 acides aminés) et 2 chaînes β (146)."
  },
  {
   "t": "hème",
   "d": "Anneau organique (porphyrine) portant un ion Fe²⁺ qui fixe l'O₂ ; il donne sa couleur rouge au sang."
  },
  {
   "t": "hémoglobine",
   "d": "Protéine des globules rouges qui transporte l'O₂ : 4 chaînes de globine, chacune avec un hème."
  },
  {
   "t": "hexokinase",
   "d": "Enzyme qui ajoute un phosphate au glucose ; Km très faible (≈ 0,05–0,1 mM), donc saturée même à jeun."
  },
  {
   "t": "histidine",
   "d": "Acide aminé (His) dont le cycle imidazole donne ou prend un H⁺ ; très fréquent dans les sites actifs."
  },
  {
   "t": "homéostasie",
   "d": "Maintien de conditions internes stables (pH, température, glycémie) malgré les changements extérieurs."
  },
  {
   "t": "hydratation",
   "d": "Fixation ou entourage de molécules d'eau ; aussi, ajout d'eau dans une réaction (CO₂ + H₂O)."
  },
  {
   "t": "hydroxyle",
   "d": "Groupe –OH, présent dans l'eau, les alcools, les sucres et la sérine."
  },
  {
   "t": "hyperbole",
   "d": "Courbe de Michaelis-Menten : la vitesse monte puis plafonne à Vmax."
  },
  {
   "t": "hyperthermophiles",
   "d": "Microbes qui vivent au-dessus de 80 °C, par exemple près des sources hydrothermales."
  },
  {
   "t": "imidazole",
   "d": "Cycle à 2 azotes de l'histidine ; il échange facilement un H⁺ et se lie aux métaux."
  },
  {
   "t": "IMPase",
   "d": "Inositol monophosphatase : enzyme inhibée par le lithium (traitement des troubles bipolaires)."
  },
  {
   "t": "incompétitif",
   "d": "Type d'inhibiteur qui se fixe seulement sur le complexe ES ; Km et Vmax diminuent ensemble."
  },
  {
   "t": "influx nerveux",
   "d": "Signal électrique qui parcourt un neurone, porté par des entrées et sorties d'ions."
  },
  {
   "t": "inhibiteur",
   "d": "Molécule qui diminue l'activité d'une enzyme."
  },
  {
   "t": "inositol",
   "d": "Sucre-alcool cyclique qui sert de messager dans la signalisation cellulaire."
  },
  {
   "t": "insaturation",
   "d": "Présence de doubles liaisons dans une chaîne d'acide gras ; elle crée des coudes et rend la membrane plus fluide."
  },
  {
   "t": "intermembranaire",
   "d": "Situé entre les deux membranes de la mitochondrie, où s'accumulent les H⁺."
  },
  {
   "t": "kcat",
   "d": "Constante catalytique : nombre de substrats transformés par seconde par une enzyme saturée."
  },
  {
   "t": "kératine",
   "d": "Protéine fibreuse des cheveux, des ongles et de la peau."
  },
  {
   "t": "Ki",
   "d": "Constante de dissociation d'un inhibiteur : plus elle est faible, plus l'inhibiteur est puissant."
  },
  {
   "t": "kinase",
   "d": "Enzyme qui ajoute un groupe phosphate à une molécule (phosphorylation), souvent pris à l'ATP."
  },
  {
   "t": "Kmapp",
   "d": "Km apparent, mesuré en présence d'un inhibiteur."
  },
  {
   "t": "ligands",
   "d": "Molécules ou atomes qui se lient à un ion métallique ou à une protéine."
  },
  {
   "t": "Lineweaver-Burk",
   "d": "Représentation en doubles inverses (1/v₀ en fonction de 1/[S]) qui transforme l'hyperbole en droite."
  },
  {
   "t": "liposome",
   "d": "Vésicule artificielle à bicouche lipidique, utilisée pour transporter des médicaments."
  },
  {
   "t": "lysine",
   "d": "Acide aminé basique (Lys) dont le –NH₃⁺ peut donner un H⁺."
  },
  {
   "t": "macro-éléments",
   "d": "Éléments présents en grande quantité dans le vivant (C, H, O, N, P, S)."
  },
  {
   "t": "macromolécules",
   "d": "Très grosses molécules faites de nombreuses unités : protéines, acides nucléiques, polysaccharides."
  },
  {
   "t": "métabolisme",
   "d": "Ensemble des réactions chimiques d'un organisme : fabriquer (anabolisme) et dégrader (catabolisme)."
  },
  {
   "t": "méthionine",
   "d": "Acide aminé soufré (Met) ; c'est le premier acide aminé de presque toutes les protéines."
  },
  {
   "t": "mévalonate",
   "d": "Produit de l'HMG-CoA réductase, première étape engagée vers le cholestérol."
  },
  {
   "t": "micelle",
   "d": "Petite boule de lipides à une seule queue, têtes vers l'eau et queues au centre."
  },
  {
   "t": "Michaelis-Menten",
   "d": "Modèle et équation v₀ = Vmax·[S] / (Km + [S]) qui décrivent la vitesse d'une enzyme."
  },
  {
   "t": "mitochondrie",
   "d": "Organite qui produit l'essentiel de l'ATP grâce à la respiration cellulaire."
  },
  {
   "t": "mixte",
   "d": "Type d'inhibition où l'inhibiteur se fixe à E et à ES avec des affinités différentes (Ki ≠ Ki′)."
  },
  {
   "t": "monomères",
   "d": "Unités de base qui s'enchaînent pour former un polymère."
  },
  {
   "t": "monosaccharides",
   "d": "Sucres simples (oses) : glucose, fructose, ribose."
  },
  {
   "t": "myoglobine",
   "d": "Protéine du muscle à un seul hème qui stocke l'O₂ ; courbe de fixation hyperbolique."
  },
  {
   "t": "myosine",
   "d": "Protéine moteur du muscle qui tire sur l'actine en consommant de l'ATP."
  },
  {
   "t": "NADH",
   "d": "Forme réduite du NAD : elle transporte des électrons vers la chaîne respiratoire."
  },
  {
   "t": "NADPH",
   "d": "Cousin du NADH qui fournit les électrons pour les synthèses (lipides, ADN) et la défense antioxydante."
  },
  {
   "t": "NAD⁺",
   "d": "Forme oxydée du NAD, qui accepte 2 électrons et un H⁺ pour devenir NADH."
  },
  {
   "t": "nébuleuses",
   "d": "Nuages de gaz et de poussières dans l'espace où naissent les étoiles."
  },
  {
   "t": "neuraminidase",
   "d": "Enzyme du virus de la grippe qui libère les nouveaux virus ; cible de l'oséltamivir."
  },
  {
   "t": "nitrogénase",
   "d": "Enzyme à molybdène et fer qui transforme l'azote de l'air (N₂) en ammoniac (NH₃)."
  },
  {
   "t": "non-métaux",
   "d": "Éléments sans caractère métallique (C, H, O, N, P, S…), qui forment des liaisons covalentes."
  },
  {
   "t": "nucléophile",
   "d": "Groupe riche en électrons qui attaque un atome pauvre en électrons (ex. –OH de la sérine)."
  },
  {
   "t": "nucléosynthèse",
   "d": "Fabrication des noyaux atomiques, au Big Bang puis dans les étoiles et les supernovae."
  },
  {
   "t": "oligo-éléments",
   "d": "Éléments indispensables en très petite quantité (Fe, Zn, Cu, Mn, Mo, Se…)."
  },
  {
   "t": "oséltamivir",
   "d": "Antiviral contre la grippe (Tamiflu) qui inhibe la neuraminidase."
  },
  {
   "t": "oxydation",
   "d": "Perte d'électrons par une molécule ou un atome (Fe²⁺ → Fe³⁺)."
  },
  {
   "t": "paludisme",
   "d": "Maladie due à un parasite (Plasmodium) transmis par un moustique ; il infecte les globules rouges."
  },
  {
   "t": "papaïne",
   "d": "Enzyme de la papaye qui coupe les protéines grâce à une cystéine (catalyse covalente)."
  },
  {
   "t": "pénicilline",
   "d": "Antibiotique qui bloque la transpeptidase construisant la paroi des bactéries."
  },
  {
   "t": "peroxyde",
   "d": "Composé avec une liaison O–O, comme l'eau oxygénée (H₂O₂), toxique pour les cellules."
  },
  {
   "t": "PFK",
   "d": "Phosphofructokinase : enzyme clé de la glycolyse, freinée par l'ATP abondant et par l'acidité."
  },
  {
   "t": "pharmacologie",
   "d": "Science des médicaments et de leurs effets sur l'organisme."
  },
  {
   "t": "phosphate",
   "d": "Groupe PO₄³⁻ ; présent dans l'ATP, l'ADN, les membranes et les os."
  },
  {
   "t": "photosynthèse",
   "d": "Fabrication de sucres à partir de CO₂, d'eau et de lumière, en libérant de l'O₂."
  },
  {
   "t": "pluricellulaires",
   "d": "Organismes faits de nombreuses cellules spécialisées."
  },
  {
   "t": "polarisation",
   "d": "Déplacement des électrons d'une liaison vers un atome, qui la rend plus réactive."
  },
  {
   "t": "polymères",
   "d": "Grosses molécules faites de la répétition d'unités (monomères)."
  },
  {
   "t": "polysaccharides",
   "d": "Polymères de sucres : amidon, glycogène, cellulose, chitine."
  },
  {
   "t": "protéine",
   "d": "Chaîne d'acides aminés repliée en 3D qui assure une fonction (enzyme, transport, structure)."
  },
  {
   "t": "protocellules",
   "d": "Vésicules primitives qui auraient précédé les premières cellules."
  },
  {
   "t": "Pyrococcus",
   "d": "Archée hyperthermophile qui vit près des sources hydrothermales, vers 100 °C."
  },
  {
   "t": "récepteur",
   "d": "Protéine qui reconnaît un signal (hormone, molécule) et déclenche une réponse dans la cellule."
  },
  {
   "t": "redox",
   "d": "Oxydoréduction : transfert d'électrons d'une molécule (qui s'oxyde) à une autre (qui se réduit)."
  },
  {
   "t": "régressions non linéaires",
   "d": "Calcul qui ajuste directement une courbe (l'hyperbole de Michaelis-Menten) aux mesures."
  },
  {
   "t": "repolarisation",
   "d": "Retour de la membrane d'un neurone à son état de repos après le passage de l'influx."
  },
  {
   "t": "rétro-inhibition",
   "d": "Le produit final d'une voie inhibe une enzyme du début de la voie."
  },
  {
   "t": "rétroaction",
   "d": "Effet en retour d'un résultat sur sa propre production (feedback)."
  },
  {
   "t": "ribonucléase",
   "d": "Enzyme qui coupe l'ARN, par exemple grâce à deux histidines (catalyse acido-basique)."
  },
  {
   "t": "ribonucléoprotéiques",
   "d": "Formés d'ARN et de protéines associés, comme les ribosomes."
  },
  {
   "t": "ribose",
   "d": "Sucre à 5 carbones de l'ARN, de l'ATP et du NAD."
  },
  {
   "t": "ribosomes",
   "d": "Machines faites d'ARN et de protéines qui fabriquent les protéines en lisant l'ARN messager."
  },
  {
   "t": "ribozyme",
   "d": "ARN capable de catalyser une réaction, comme une enzyme."
  },
  {
   "t": "saturation",
   "d": "État où toutes les enzymes sont occupées : ajouter du substrat n'augmente plus la vitesse (v₀ ≈ Vmax)."
  },
  {
   "t": "sérine",
   "d": "Acide aminé (Ser) dont le –OH attaque le substrat dans la catalyse covalente."
  },
  {
   "t": "sigmoïde",
   "d": "Courbe en S, typique de la fixation coopérative de l'O₂ sur l'hémoglobine."
  },
  {
   "t": "signalisation",
   "d": "Transmission d'un message dans ou entre les cellules (hormones, récepteurs, cascades de kinases)."
  },
  {
   "t": "site actif",
   "d": "Poche de l'enzyme où le substrat se fixe et où la réaction a lieu."
  },
  {
   "t": "spectrophotomètre",
   "d": "Appareil qui mesure l'absorption de la lumière par une solution, pour suivre une réaction."
  },
  {
   "t": "statines",
   "d": "Médicaments anticholestérol, inhibiteurs compétitifs de l'HMG-CoA réductase."
  },
  {
   "t": "sulfures",
   "d": "Composés du soufre avec des métaux (pyrite FeS₂), abondants autour des sources hydrothermales."
  },
  {
   "t": "supernovae",
   "d": "Explosions d'étoiles massives qui forgent et dispersent les éléments lourds."
  },
  {
   "t": "supramoléculaire",
   "d": "Au-dessus de la molécule : assemblage de molécules tenues par des liaisons faibles (membrane, complexe)."
  },
  {
   "t": "taxons",
   "d": "Groupes d'êtres vivants dans la classification (espèce, genre, famille…)."
  },
  {
   "t": "tétravalence",
   "d": "Capacité du carbone à former 4 liaisons, base de la diversité des molécules organiques."
  },
  {
   "t": "thréonine",
   "d": "Acide aminé (Thr) portant un –OH, souvent phosphorylé."
  },
  {
   "t": "traduction",
   "d": "Lecture de l'ARN messager par le ribosome pour assembler une protéine."
  },
  {
   "t": "transpeptidase",
   "d": "Enzyme bactérienne qui relie les mailles de la paroi ; cible de la pénicilline."
  },
  {
   "t": "transporteurs",
   "d": "Protéines membranaires qui font passer une molécule précise d'un côté à l'autre."
  },
  {
   "t": "triose phosphate isomérase",
   "d": "Enzyme de la glycolyse si rapide qu'elle atteint la limite de diffusion."
  },
  {
   "t": "trypsine",
   "d": "Enzyme digestive qui coupe les protéines ; les inhibiteurs de protéases des plantes la bloquent."
  },
  {
   "t": "uréases",
   "d": "Enzymes à nickel qui décomposent l'urée en ammoniac et CO₂."
  },
  {
   "t": "vitamine",
   "d": "Molécule indispensable en petite quantité, que le corps ne fabrique pas assez ; beaucoup servent de coenzymes."
  },
  {
   "t": "Vmax",
   "d": "Vitesse maximale d'une enzyme quand elle est saturée en substrat."
  },
  {
   "t": "Vmaxapp",
   "d": "Vmax apparente, mesurée en présence d'un inhibiteur."
  }
 ],
 "syn": [
  [
   "oses",
   "monosaccharides"
  ],
  [
   "condensation",
   "déshydratation"
  ],
  [
   "rétroaction",
   "feedback",
   "rétro-inhibition"
  ],
  [
   "catalyse",
   "catalyseur"
  ],
  [
   "ribosomes",
   "ribozyme"
  ],
  [
   "polymères",
   "polymérisation",
   "monomères"
  ],
  [
   "acides nucléiques",
   "nucléotides",
   "ADN",
   "ARN"
  ],
  [
   "nucléobases",
   "bases azotées"
  ],
  [
   "Km",
   "Kmapp",
   "Ki"
  ],
  [
   "Vmax",
   "Vmaxapp"
  ],
  [
   "glucides",
   "polysaccharides",
   "monosaccharides"
  ],
  [
   "ATP",
   "ADP",
   "adénosine"
  ],
  [
   "hydrophile",
   "polaire"
  ],
  [
   "hydrophobe",
   "apolaire"
  ],
  [
   "allostérie",
   "allostérique",
   "effecteur"
  ],
  [
   "kinase",
   "phosphorylation",
   "phosphatases"
  ],
  [
   "incompétitif",
   "compétitif",
   "mixte"
  ],
  [
   "bicouche",
   "micelle",
   "vésicule",
   "liposome"
  ],
  [
   "hémoglobine",
   "myoglobine",
   "globine"
  ],
  [
   "inhibiteur",
   "inhibition"
  ],
  [
   "histidine",
   "imidazole"
  ],
  [
   "cystéine",
   "thiol",
   "disulfures"
  ],
  [
   "ARN messager",
   "traduction",
   "transcription"
  ]
 ]
};
