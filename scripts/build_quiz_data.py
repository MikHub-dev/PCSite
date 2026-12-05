#!/usr/bin/env python3
"""Génère js/quiz-donnees.js pour PCSite (questions du quiz commun).
Usage : python3 -I scripts/build_quiz_data.py .  (depuis la racine du dépôt)
"""
import html, json, re, subprocess, sys, unicodedata
from pathlib import Path

site = Path(sys.argv[1])


def Q(q, bonne, fausses, why):
    return {"q": q, "o": [bonne] + fausses, "ok": 0, "why": why}


def VF(q, vrai, why):
    return {"q": q, "o": ["Vrai", "Faux"], "ok": 0 if vrai else 1, "why": why}


# ------------------------------------------------------------------ Chimie du vivant
chimie = [
    Q("Que représente la constante de Michaelis Km ?",
      "La concentration de substrat qui donne la moitié de Vmax",
      ["La vitesse maximale de l'enzyme", "Le nombre de substrats transformés par seconde", "La concentration d'enzyme dans la cellule"],
      "Un Km faible veut dire une forte affinité : l'enzyme atteint vite la moitié de sa vitesse maximale."),
    Q("Que signifie la saturation d'une enzyme ?",
      "Toutes les enzymes sont occupées : ajouter du substrat n'augmente plus la vitesse",
      ["L'enzyme est détruite par un excès de substrat", "La réaction s'arrête complètement", "L'enzyme fabrique plus de produit qu'elle ne reçoit de substrat"],
      "La vitesse v₀ est alors proche de Vmax : c'est le plateau de l'hyperbole de Michaelis-Menten."),
    Q("Quelle est la forme de la courbe de Michaelis-Menten (vitesse en fonction de [S]) ?",
      "Une hyperbole qui plafonne à Vmax",
      ["Une droite qui monte sans limite", "Une courbe en S (sigmoïde)", "Une parabole qui redescend"],
      "La courbe en S est celle de la fixation coopérative de l'O₂ sur l'hémoglobine, pas celle d'une enzyme michaélienne."),
    Q("Un inhibiteur compétitif occupe le site actif à la place du substrat. Que deviennent Km et Vmax ?",
      "Km augmente, Vmax ne change pas",
      ["Km diminue, Vmax ne change pas", "Km et Vmax diminuent ensemble", "Km ne change pas, Vmax diminue"],
      "Avec assez de substrat, on finit par déloger l'inhibiteur : Vmax reste atteignable, mais il faut plus de substrat pour la demi-vitesse."),
    Q("Un inhibiteur incompétitif se fixe seulement sur le complexe ES. Que deviennent Km et Vmax ?",
      "Km et Vmax diminuent ensemble",
      ["Km augmente, Vmax ne change pas", "Km ne change pas, Vmax diminue", "Km et Vmax augmentent ensemble"],
      "Les deux baissent dans le même rapport : les droites de Lineweaver-Burk deviennent parallèles."),
    Q("Dans la représentation de Lineweaver-Burk, où la droite coupe-t-elle l'axe des ordonnées ?",
      "En 1/Vmax",
      ["En −1/Km", "En Km", "En Vmax"],
      "On trace 1/v₀ en fonction de 1/[S]. L'ordonnée à l'origine vaut 1/Vmax, et la droite coupe l'abscisse en −1/Km."),
    Q("À quoi sert la représentation de Lineweaver-Burk ?",
      "À transformer l'hyperbole en une droite",
      ["À mesurer la température de l'enzyme", "À tracer la structure 3D de l'enzyme", "À compter les molécules de substrat"],
      "C'est une représentation en doubles inverses (1/v₀ en fonction de 1/[S]). Les régressions non linéaires ajustent aujourd'hui directement l'hyperbole."),
    Q("Que fait un catalyseur ?",
      "Il abaisse l'énergie d'activation sans être consommé",
      ["Il rend la réaction plus favorable thermodynamiquement", "Il fournit de l'énergie à la réaction", "Il est consommé en produisant le produit"],
      "Il accélère la réaction en abaissant la barrière à franchir (ΔG‡), pas en changeant ΔG°."),
    Q("Que mesure le rapport kcat / Km ?",
      "L'efficacité catalytique, quand le substrat est rare",
      ["La concentration d'enzyme", "La vitesse maximale", "L'affinité de l'inhibiteur"],
      "La limite est de l'ordre de 10⁸ à 10⁹ M⁻¹·s⁻¹, celle de la diffusion. La triose phosphate isomérase l'atteint."),
    Q("Pourquoi la glucokinase du foie travaille-t-elle surtout après un repas, alors que l'hexokinase travaille déjà à jeun ?",
      "Son Km est élevé (≈ 8–10 mM) : elle ne s'active que quand la glycémie monte",
      ["Elle est inhibée par le glucose", "Elle n'existe que dans l'estomac", "Elle utilise l'ATP alors que l'hexokinase n'en utilise pas"],
      "L'hexokinase a un Km très faible (≈ 0,05–0,1 mM) : elle est saturée même à jeun, où la glycémie est d'environ 5 mM."),
    Q("Comment agissent les statines ?",
      "Elles inhibent de façon compétitive l'HMG-CoA réductase",
      ["Elles détruisent le cholestérol dans le sang", "Elles activent la synthèse du mévalonate", "Elles bloquent la neuraminidase"],
      "L'HMG-CoA réductase est l'étape clé de la synthèse du cholestérol : la bloquer en réduit la fabrication."),
    Q("Quelle enzyme le lithium inhibe-t-il, dans le traitement des troubles bipolaires ?",
      "L'inositol monophosphatase (IMPase)",
      ["La xanthine oxydase", "La transpeptidase", "L'acétylcholinestérase"],
      "La xanthine oxydase est la cible de l'allopurinol (goutte), la transpeptidase celle de la pénicilline."),
    Q("Qu'est-ce que la rétro-inhibition ?",
      "Le produit final d'une voie inhibe une enzyme du début de la voie",
      ["Un inhibiteur qui agit à l'envers sur le substrat", "L'enzyme qui s'inhibe elle-même par chauffage", "Un médicament qui bloque la voie en entier"],
      "C'est un exemple de rétroaction (feedback) : la voie s'arrête quand il y a assez de produit."),
    Q("Quelle structure forment les phospholipides dans l'eau pour constituer les membranes ?",
      "Une bicouche : queues face à face, têtes vers l'eau",
      ["Une micelle à queue unique", "Une chaîne de glucose", "Une double hélice"],
      "Une micelle est faite de lipides à une seule queue, têtes vers l'eau et queues au centre. Les phospholipides, à deux queues, forment la bicouche."),
    Q("Pourquoi des acides gras insaturés rendent-ils la membrane plus fluide ?",
      "Leurs doubles liaisons créent des coudes qui empêchent un tassement serré",
      ["Ils sont plus polaires que les acides gras saturés", "Ils se lient aux protéines de la membrane", "Ils augmentent la charge électrique de la membrane"],
      "Une double liaison cis crée un coude dans la chaîne."),
    Q("Comment l'hémoglobine est-elle construite ?",
      "4 chaînes de globine, chacune avec un hème portant un ion Fe²⁺",
      ["Une seule chaîne avec un hème", "2 chaînes sans hème", "4 chaînes d'ARN"],
      "La myoglobine du muscle n'a qu'un seul hème et sa courbe de fixation de l'O₂ est hyperbolique."),
    Q("Quelle courbe décrit la fixation de l'O₂ sur l'hémoglobine, et pourquoi ?",
      "Une courbe en S, à cause de la coopérativité",
      ["Une hyperbole, comme la myoglobine", "Une droite, car l'O₂ se fixe au hasard", "Un plateau sans montée"],
      "La fixation d'une molécule d'O₂ facilite celle des suivantes : c'est la coopérativité."),
    Q("Où se forgent et se dispersent les éléments lourds ?",
      "Dans les supernovae",
      ["Dans les planètes rocheuses", "Pendant le Big Bang", "Dans les cellules vivantes"],
      "La nucléosynthèse a lieu au Big Bang (hydrogène, hélium, deutérium), puis dans les étoiles et les supernovae pour les éléments plus lourds."),
    Q("Quels sont les deux éléments les plus abondants formés juste après le Big Bang ?",
      "L'hydrogène et l'hélium",
      ["Le carbone et l'oxygène", "Le fer et le nickel", "L'azote et le phosphore"],
      "Le carbone, l'oxygène et l'azote viennent plus tard, des étoiles."),
    Q("Quelle est la « monnaie d'énergie » de la cellule ?",
      "L'ATP",
      ["L'ADN", "Le cholestérol", "La myosine"],
      "La coupure d'un phosphate de l'ATP libère de l'énergie. L'ATP synthase de la mitochondrie le fabrique en tournant sous le flux de H⁺."),
    Q("Quels sont les six macro-éléments du vivant ?",
      "C, H, O, N, P, S",
      ["Fe, Zn, Cu, Mn, Mo, Se", "Na, K, Cl, Ca, Mg, Fe", "C, H, O, Si, Fe, Zn"],
      "Fe, Zn, Cu, Mn, Mo et Se sont des oligo-éléments : indispensables, mais en très petite quantité."),
    Q("Un cofacteur d'enzyme est :",
      "Une aide non protéique : un ion métallique ou une coenzyme",
      ["Un inhibiteur qui se fixe sur le site actif", "Le produit de la réaction", "Une autre enzyme de la même voie"],
      "Une coenzyme est une petite molécule organique, souvent dérivée d'une vitamine, comme le NAD⁺."),
    Q("Quel acide aminé attaque le substrat dans la catalyse covalente de la chymotrypsine ?",
      "La sérine, par son groupe –OH",
      ["La glycine", "La lysine", "La méthionine"],
      "La papaïne utilise une cystéine pour le même type de catalyse. L'histidine intervient plutôt dans la catalyse acido-basique."),
    Q("Quelle enzyme la pénicilline bloque-t-elle ?",
      "La transpeptidase, qui construit la paroi des bactéries",
      ["La neuraminidase du virus de la grippe", "La xanthine oxydase", "L'HMG-CoA réductase"],
      "La neuraminidase est la cible de l'oséltamivir (Tamiflu)."),
]

# ------------------------------------------------------------------ La chiralité
chiralite = [
    Q("Un objet chiral est un objet :",
      "Non superposable à son image dans un miroir",
      ["Identique à son image dans un miroir", "Qui tourne sur lui-même", "Qui n'a pas de masse"],
      "Une main, une vis, une hélice ou une molécule peuvent l'être."),
    Q("Comment appelle-t-on les deux versions, gauche et droite, d'une molécule chirale ?",
      "Des énantiomères",
      ["Des isotopes", "Des polymères", "Des isomères de position"],
      "On les nomme D et L, ou plus rigoureusement R et S."),
    VF("On attribue à l'électron une forme de main gauche ou de main droite, comme à une molécule.", False,
       "Faux. Pour une particule élémentaire, la chiralité est une propriété mathématique de son champ quantique, pas une forme."),
    Q("Quelle interaction ne respecte pas la symétrie miroir (la parité) ?",
      "L'interaction faible",
      ["L'interaction forte", "L'interaction électromagnétique", "La gravitation"],
      "Les trois autres ne distinguent pas la gauche de la droite."),
    Q("Qui, en 1956, remarque que la symétrie miroir n'avait jamais été testée pour l'interaction faible ?",
      "Tsung-Dao Lee et Chen-Ning Yang",
      ["Albert Einstein et Niels Bohr", "Carl Wieman et Eric Cornell", "Peter Higgs et François Englert"],
      "Ils reçoivent le prix Nobel de physique en 1957."),
    Q("Quels noyaux Chien-Shiung Wu étudie-t-elle dans son expérience ?",
      "Du cobalt 60, aligné par un champ magnétique à très basse température",
      ["De l'uranium 235 à haute pression", "Du carbone 14 dans un cristal", "De l'hydrogène dans un accélérateur"],
      "Les électrons sortent préférentiellement dans le sens opposé au spin : la parité n'est pas conservée."),
    Q("Environ quand la distinction gauche-droite se manifeste-t-elle dans l'interaction faible telle que nous la mesurons ?",
      "Vers 10⁻¹² s après le début de l'expansion",
      ["Vers 10⁻⁴³ s, à l'ère de Planck", "Vers 1 s", "Vers 380 000 ans"],
      "C'est le moment où la force faible se sépare de l'électromagnétique. Avant, l'asymétrie est déjà dans la théorie unifiée. Avant 10⁻⁴³ s, aucune théorie n'est établie."),
    Q("Quelles composantes des particules participent à l'interaction faible chargée (bosons W) ?",
      "Les composantes gauches (et les droites des antiparticules)",
      ["Les composantes droites seulement", "Toutes, de façon identique", "Aucune, elle ne concerne que les noyaux"],
      "L'électron droit n'y participe pas. Dans le Modèle standard minimal, les neutrinos n'existent qu'en version gauche."),
    Q("Pourquoi un électron massif n'est-il ni purement gauche ni purement droit ?",
      "Le champ de Higgs relie sans cesse ses composantes gauche et droite",
      ["Il tourne trop vite pour être mesuré", "Il se désintègre en neutrinos", "Il est ponctuel"],
      "L'asymétrie gauche-droite des lois subsiste malgré la masse."),
    Q("Un atome de carbone est-il D ou L ?",
      "Ni l'un ni l'autre : il est identique à son image miroir",
      ["D, comme les sucres", "L, comme les acides aminés", "Il change de main selon la température"],
      "L'effet de l'interaction faible y est extraordinairement petit. Il n'est pourtant pas nul : on l'a mesuré dans le césium."),
    Q("Quelle condition rend un atome de carbone chiral dans une molécule ?",
      "Il est lié à quatre groupes différents (C*)",
      ["Il est lié à deux atomes d'hydrogène", "Il porte une double liaison", "Il est dans un cycle"],
      "Il existe alors deux arrangements images miroir l'un de l'autre, les énantiomères."),
    Q("Laquelle de ces molécules est achirale ?",
      "La glycine",
      ["L'alanine", "Le limonène", "Le glucose"],
      "La glycine, le plus simple des acides aminés, est superposable à son image miroir, comme H₂O, CO₂, CH₄ et NH₃."),
    Q("Que montre l'exemple du limonène ?",
      "Deux énantiomères peuvent avoir des odeurs différentes, et la chiralité n'est pas propre au vivant",
      ["Le vivant fabrique seulement des molécules achirales", "Le citron et l'orange contiennent la même molécule achirale", "L'odeur ne dépend jamais de la forme de la molécule"],
      "Une forme sent l'orange, son image miroir sent le citron. On trouve aussi des molécules chirales dans les météorites."),
    Q("Comment s'appelle un mélange à 50 % de forme D et 50 % de forme L ?",
      "Un mélange racémique",
      ["Un mélange homochiral", "Un mélange isotopique", "Un mélange eutectique"],
      "La chimie prébiotique en produit normalement."),
    Q("Que sélectionne le vivant, presque exclusivement ?",
      "Des acides aminés L et des sucres D",
      ["Des acides aminés D et des sucres L", "Des acides aminés et des sucres achiraux", "Un mélange 50/50"],
      "Cette sélection d'une seule main s'appelle l'homochiralité."),
    VF("Seul le vivant peut atteindre un état homochiral.", False,
       "Faux. Un cristal de quartz est gauche ou droit sur tout son volume. Ce qui est propre au vivant, c'est une homochiralité quasi universelle, héréditaire et indispensable à son fonctionnement."),
    Q("Quelle analogie illustre la brisure spontanée de symétrie ?",
      "Un crayon posé sur sa pointe, qui tombe d'un côté sans raison fondamentale",
      ["Une balle qui roule en ligne droite", "Un aimant qui perd son magnétisme", "Un miroir qui reflète un objet"],
      "Les lois ne favorisent ni la gauche ni la droite, mais l'état qui en résulte en choisit une."),
    Q("Que dit le cours de l'écart d'énergie entre deux énantiomères dû à l'interaction faible ?",
      "Il est minuscule (10⁻¹⁹ à 10⁻¹⁵ eV) : il pourrait servir de « graine » mais ne suffit sans doute pas seul",
      ["Il est assez grand pour imposer seul une main", "Il est exactement nul", "Il dépasse l'agitation thermique à température ambiante"],
      "À titre de comparaison, l'agitation thermique à température ambiante est d'environ 0,025 eV."),
    Q("Quel excès de forme L a été mesuré pour l'isovaline dans la météorite de Murchison ?",
      "Environ 18 %",
      ["Environ 1 %", "Environ 50 %", "Environ 99 %"],
      "Environ 15 % dans Orgueil. Mais l'absence d'excès dans les météorites les moins altérées fait penser à une amplification par l'eau sur l'astéroïde d'origine."),
]

# ------------------------------------------------------------------ Milli et mini robots
robots = [
    Q("Quelle est la taille d'un millirobot, et celle d'un microrobot ?",
      "Quelques millimètres, et quelques micromètres",
      ["Quelques centimètres, et quelques millimètres", "Quelques micromètres, et quelques nanomètres", "Quelques mètres, et quelques centimètres"],
      "Ceux de la page sont construits comme un origami : une feuille mince et aimantée."),
    Q("D'où vient l'énergie d'un robot d'origami magnétique ?",
      "D'un champ magnétique extérieur : le robot n'embarque ni batterie ni moteur",
      ["D'une pile miniature", "D'un moteur électrique minuscule", "De la chaleur du corps seulement"],
      "Un champ tournant, produit hors du corps, exerce un couple sur le film aimanté."),
    Q("Quel motif d'origami sert à compacter une surface, puis à la déployer ?",
      "Le Miura-ori",
      ["Le Kresling", "La grue japonaise", "Le motif de Maekawa"],
      "Le Kresling est un cylindre triangulé qui se raccourcit en se tordant. Il sert de pompe ou d'hélice."),
    Q("Combien de plis se rencontrent à chaque sommet interne d'un Miura-ori ?",
      "Quatre",
      ["Deux", "Trois", "Six"],
      "Pour que le sommet se plie à plat, α₁ − α₂ + α₃ − α₄ = 0 (théorème de Kawasaki)."),
    Q("Que dit le théorème de Maekawa ?",
      "Le nombre de plis montagne et celui de plis vallée en un sommet diffèrent de deux",
      ["Les angles autour d'un sommet valent tous 90°", "Un sommet a toujours autant de plis montagne que de plis vallée", "Un pli vallée est toujours plus long qu'un pli montagne"],
      "Le théorème de Kawasaki, lui, porte sur la somme alternée des angles autour du sommet."),
    Q("Combien de degrés de liberté a un Miura-ori en origami rigide ?",
      "Un seul : l'angle de pli θ",
      ["Trois, un par axe", "Autant que de plis", "Aucun : il est rigide"],
      "Les facettes restent planes, toute la déformation est dans les plis."),
    Q("Que signifie qu'un motif est auxétique ?",
      "Quand on l'étire dans une direction, il s'élargit aussi dans l'autre",
      ["Il s'amincit quand on l'étire", "Il ne se déforme jamais", "Il est plus lourd que l'eau"],
      "Son coefficient de Poisson dans le plan est négatif, contrairement à un matériau ordinaire."),
    Q("Pourquoi le Miura-ori intéresse-t-il la médecine ?",
      "Compacté, il passe par un cathéter ou une aiguille, puis se déploie en un patch de grande surface",
      ["Il se dissout dans le sang en quelques secondes", "Il produit de la chaleur qui détruit les tumeurs", "Il se déplace seul grâce à une pile"],
      "Le colmatage d'une lésion par un patch Miura-ori déployé est une perspective décrite par la source, pas une démonstration chez le vivant."),
    Q("Quelle propriété centrale du Kresling le fait ressembler à une vis ?",
      "Un couplage axial-rotatif : comprimer la tour la force à tourner sur elle-même",
      ["Un couplage thermique", "Une aimantation uniforme", "Un coefficient de Poisson négatif"],
      "Il est défini par le nombre n de côtés, le rayon R et l'angle β d'inclinaison des triangles."),
    Q("Qu'est-ce que la bistabilité d'un Kresling ?",
      "Il garde chacun de ses deux états (étendu, replié) sans consommer d'énergie",
      ["Il bat deux fois par seconde", "Il a deux moteurs", "Il fonctionne dans deux liquides"],
      "L'énergie en fonction de la torsion présente plusieurs creux séparés par une barrière."),
    Q("Comment s'appelle la bifurcation du saut brutal d'un état à l'autre ?",
      "Col-nœud (saddle-node)",
      ["Fourche (pitchfork)", "Hopf", "Pli-flambage de Maekawa"],
      "La structure franchit la barrière en quelques millisecondes. On stocke l'énergie lentement et on la libère d'un coup."),
    Q("Que forme la courbe des deux sauts, aller et retour ?",
      "Une boucle d'hystérésis",
      ["Une droite", "Une parabole", "Un cercle parfait"],
      "Le saut vers l'état replié se produit à un couple plus élevé que le saut de retour."),
    Q("Que subit un élément aimanté dans un champ magnétique uniforme ?",
      "Un couple τ = M × B seulement",
      ["Une force et un couple", "Une force seulement", "Rien du tout"],
      "Un gradient de champ ajoute une force f = (M·∇)B qui attire le robot vers les zones de champ fort."),
    Q("Comment programme-t-on l'aimantation du film ?",
      "Une impulsion de champ intense, après impression, aligne les dipôles zone par zone",
      ["On la fixe en chauffant le film à 1 000 °C", "On colle de petits aimants à la main", "Elle apparaît d'elle-même à l'usage"],
      "Avant l'impulsion, les dipôles sont orientés au hasard. Seules les régions aimantées travaillent."),
    Q("Comment un robot de Kresling peut-il pomper un liquide ?",
      "En se repliant puis en se dépliant, il change le volume de sa cavité",
      ["En faisant tourner une hélice interne", "En chauffant le liquide", "En laissant le liquide traverser sa paroi"],
      "Il aspire puis expulse le liquide : c'est une pompe pour libérer un médicament."),
    Q("Comment le millirobot de Kresling de Ruike Renee Zhao progresse-t-il dans l'eau ?",
      "En tournant sur son axe, comme une hélice",
      ["En nageant comme un poisson", "En rampant avec des pattes", "En sautant d'un point à l'autre"],
      "Au sol, il roule et bascule. Il change de mode selon l'environnement, sans qu'on modifie le champ appliqué."),
    Q("Quel rapport de rigidité faut-il entre les facettes et les plis ?",
      "Environ mille : facettes de l'ordre du GPa, plis de l'ordre du MPa",
      ["Aucun : même rigidité partout", "Environ deux", "Plis plus rigides que les facettes"],
      "C'est le paradoxe de fabrication : l'origami rigide suppose des facettes indéformables et des plis presque sans résistance."),
    Q("Quelle méthode numérique remplace Newton-Raphson au point de saut, où la matrice de rigidité devient singulière ?",
      "La méthode de Riks",
      ["La méthode d'Euler", "La transformée de Fourier", "Le krigeage"],
      "Elle avance le long d'un arc dans l'espace charge-déplacement."),
    Q("Pourquoi n'y a-t-il pas une seule meilleure forme de robot dans la conception assistée par apprentissage ?",
      "Les objectifs s'opposent : il y a un front de Pareto de compromis",
      ["Les simulations donnent toujours des résultats aléatoires", "Le robot change de forme tout seul", "Seul le coût compte"],
      "Maximiser le débit, minimiser le couple magnétique et la contrainte maximale, maximiser le rendement : des algorithmes comme NSGA-II explorent le front."),
    Q("Qui suit le robot dans le corps pendant le pilotage en boucle fermée ?",
      "L'imagerie médicale (rayons X, angiographie, ultrasons)",
      ["Des capteurs embarqués dans le robot", "Un GPS", "Le patient lui-même"],
      "Le robot n'a pas de capteur. Un filtre de Kalman étendu combine les images bruitées avec un modèle de mouvement."),
    Q("Qu'est-ce qui est démontré, selon la source, pour le millirobot de Kresling ?",
      "Son déplacement dans l'estomac d'organes animaux ex vivo, la pompe et le transport d'une charge en laboratoire",
      ["La livraison d'un médicament sur une tumeur chez l'humain", "Le colmatage d'une lésion chez le vivant", "Sa dissolution complète dans le corps"],
      "La tumeur, la lésion et la dissolution sont des perspectives ou des objectifs de conception, pas des résultats démontrés chez le vivant."),
]

# ------------------------------------------------------------------ Satellites quantiques (existant)
js = (site / "satellites-quantiques.html").read_text(encoding="utf-8")
a = js.index("const QUIZ = [")
b = js.index("\n];", a)
code = "console.log(JSON.stringify(" + js[a + 13:b + 3].rstrip().rstrip(";") + "))"
sat = json.loads(subprocess.run(["node", "-e", code], capture_output=True, text=True, check=True).stdout)
satellites = [{"q": x["q"], "o": x["o"], "ok": x["ok"], "why": x["why"]} for x in sat]

# ------------------------------------------------------------------ Dictionnaire (généré)
src = (site / "chimie-du-vivant-dictionnaire.html").read_text(encoding="utf-8")


def norm(s):
    return "".join(c for c in unicodedata.normalize("NFD", s.lower()) if unicodedata.category(c) != "Mn")


dico = []
for m in re.finditer(r'<tr id="t-[^"]*"><th scope="row">(.*?)</th><td>(.*?)</td></tr>', src, flags=re.S):
    t = html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip()
    d = html.unescape(re.sub(r"<[^>]+>", "", m.group(2))).strip()
    stem = norm(t)[:5]
    if len(d) < 45 or len(t) > 30 or "synonyme" in d.lower() or "/" in t:
        continue
    if stem in norm(d) or d.lower().startswith(("relatif", "qui ", "se dit")):
        continue
    dico.append({"t": t, "d": d})

SYN = [["oses", "monosaccharides"], ["condensation", "déshydratation"], ["rétroaction", "feedback", "rétro-inhibition"],
       ["catalyse", "catalyseur"], ["ribosomes", "ribozyme"], ["polymères", "polymérisation", "monomères"],
       ["acides nucléiques", "nucléotides", "ADN", "ARN"], ["nucléobases", "bases azotées"],
       ["Km", "Kmapp", "Ki"], ["Vmax", "Vmaxapp"], ["glucides", "polysaccharides", "monosaccharides"],
       ["ATP", "ADP", "adénosine"], ["hydrophile", "polaire"], ["hydrophobe", "apolaire"],
       ["allostérie", "allostérique", "effecteur"], ["kinase", "phosphorylation", "phosphatases"],
       ["incompétitif", "compétitif", "mixte"], ["bicouche", "micelle", "vésicule", "liposome"],
       ["hémoglobine", "myoglobine", "globine"], ["inhibiteur", "inhibition"],
       ["histidine", "imidazole"], ["cystéine", "thiol", "disulfures"], ["ARN messager", "traduction", "transcription"]]

donnees = {
    "themes": [
        {"id": "chimie", "nom": "Chimie du vivant", "page": "chimie-du-vivant.html", "questions": chimie},
        {"id": "dico", "nom": "Dictionnaire de chimie", "page": "dictionnaire-chimie.html", "questions": []},
        {"id": "chiralite", "nom": "La chiralité", "page": "chiralite.html", "questions": chiralite},
        {"id": "satellites", "nom": "Satellites quantiques", "page": "satellites-quantiques.html", "questions": satellites},
        {"id": "robots", "nom": "Milli et mini robots", "page": "milli-mini-robots.html", "questions": robots},
    ],
    "dico": dico,
    "syn": SYN,
}

# Contrôles de cohérence
for th in donnees["themes"]:
    for i, q in enumerate(th["questions"]):
        assert 0 <= q["ok"] < len(q["o"]), (th["id"], i)
        assert len(set(q["o"])) == len(q["o"]), (th["id"], i, "options en double")
        assert q["q"] and q["why"], (th["id"], i)

out = ("/* Version : 1.0 */\n/* Généré par build_quiz_data.py : ne pas modifier à la main. */\n"
       "window.PCQUIZ = " + json.dumps(donnees, ensure_ascii=False, indent=1) + ";\n")
(site / "js" / "quiz-donnees.js").write_text(out, encoding="utf-8")
print({th["id"]: len(th["questions"]) for th in donnees["themes"]}, "mots du dictionnaire utilisables :", len(dico))
