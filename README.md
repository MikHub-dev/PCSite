# PCSite

Site de Physique Chimie, construit sur le même modèle que QuantumSite (même en-tête, même menu, même recherche, mêmes fonds).

**Voir le site :** https://mikhub-dev.github.io/PCSite/

## Contenu

- **Chimie du vivant** (`chimie-du-vivant.html`) : « Chimie du vivant en animations », une planche SVG animée par point du cours (42 planches, rangées par chapitre), avec le texte du cours cité au-dessus de chacune, un choix de vitesse (x2, normal, ÷2), la pause, le rejeu et une barre de progression cliquable. Livraison du projet « Chimie du vivant ».
- **Dictionnaire de chimie** (`dictionnaire-chimie.html`) : le dictionnaire de la chimie du vivant, par ordre alphabétique, avec l'alphabet toujours visible en haut de page et des liens entre les définitions. Livraison du projet « Chimie du vivant ».
- **Entropie** (`entropie.html`) : l'entropie expliquée sans formules (seuls leurs noms sont donnés), de la chaleur à l'information et à l'IA, avec onze figures SVG animées.
- **Satellites quantiques** (`satellites-quantiques.html`) : cours interactif « Internet quantique par satellite » (venu de QuantumSite).
- **La chiralité** (`chiralite.html`) : de l'interaction faible aux molécules du vivant, avec figures SVG (venu de QuantumSite).
- **Milli et mini robots** (`milli-mini-robots.html`) : les robots d'origami magnétiques (venu de QuantumSite).
- **Chimie : propulsion spatiale** (rubrique « Chimie », distincte de la chimie du vivant) : trois cours interactifs avec formules, simulations et quatre à cinq animations SVG chacun, qui s'arrêtent sur une image finale avec le temps d'arrivée (Terre → Mars : 259 jours en chimique, 180 jours en nucléaire thermique, ≈ 25 mois en électrique).
  - **Fusée chimique** (`fusee-chimique.html`) : poussée, énergie par kilo, équation de Tsiolkovski, mise en orbite.
  - **Propulsion nucléaire** (`propulsion-nucleaire.html`) : énergie du noyau, Orion, NERVA, DRACO, départ vers Mars.
  - **Propulsion électrique** (`propulsion-electrique.html`) : propulseur ionique, vitesse optimale, chaîne d'énergie, trajet Terre → Mars.
- **Quiz** (`quiz.html`) : quiz commun aux onze thèmes (dont trois sur l'entropie ; un lien `quiz.html?theme=entropie-ia` ouvre le quiz sur un thème ; dont 10 questions par partie de la rubrique Chimie), avec un filtre par thème, la correction après chaque réponse, un score conservé dans le navigateur (`localStorage`, clé `pcsite.quiz.v1`) et une liste « à revoir ».

## Structure

- `index.html` : page d'accueil (titre et cartes de chaque page, sur le fond de QuantumSite).
- `chimie-du-vivant.html`, `dictionnaire-chimie.html` : pages du menu. Chacune garde l'en-tête du site et affiche, dans un cadre qui occupe tout l'espace sous l'en-tête, la page autonome correspondante ; un lien « Ouvrir seule » mène à cette page.
- `chimie-du-vivant-animations.html`, `svg-chimie-vivant/` : la page autonome des animations. Chaque planche est lue dans `svg-chimie-vivant/x2/<id>.svg` (animation pilotée par la page) ; `svg-chimie-vivant/<id>.svg` est l'image de secours.
- `chimie-du-vivant-dictionnaire.html` : la page autonome du dictionnaire.
- `satellites-quantiques.html`, `css/satellites-quantiques.css` : la page Satellites quantiques (ses règles CSS sont préfixées par `.qsat`, son JavaScript est inclus dans la page).
- `entropie.html`, `css/entropie.css`, `js/entropie.js` : la page Entropie. Le texte s'écrit dans la page ; les figures, entre les repères `<!-- fig:nom -->`, sont dessinées par `scripts/build_entropie_svg.py` (à modifier puis relancer, sans toucher au SVG à la main). `js/entropie.js` ajoute le bouton Pause.
- `chiralite.html`, `css/chiralite.css`, `css/solide.css` : la page La chiralité.
- `milli-mini-robots.html`, `css/robots.css` : la page Milli et mini robots.
- `fusee-chimique.html`, `propulsion-nucleaire.html`, `propulsion-electrique.html` : pages du menu (en-tête du site et cadre plein écran). Chacune affiche la page autonome `…-cours.html` correspondante (page HTML unique, KaTeX et polices chargés depuis un CDN) ; un lien « Ouvrir seule » y mène.
- `quiz.html`, `css/quiz.css`, `js/quiz.js`, `js/quiz-donnees.js` : la page Quiz. `quiz-donnees.js` est généré (questions écrites à la main pour la chimie du vivant, la chiralité et les robots, questions des satellites reprises de leur page, questions « quel mot ? » tirées des définitions du dictionnaire). Pour ajouter des questions, modifier `scripts/build_quiz_data.py` puis le relancer ; ne pas éditer ce fichier à la main.
- `js/recherche.js`, `css/recherche.css` : la recherche du site, reprise de QuantumSite.
- `css/style.css` : styles communs (en-tête, accueil). `css/pcsite.css` : réglages propres à PCSite (pas de menu vertical, accueil, pages Chimie du vivant).
- `images/` : fonds repris de QuantumSite.

## Recherche

La recherche fonctionne comme celle de QuantumSite et de MathSite : des mots séparés par des espaces sont cherchés en OU, des termes séparés par « + » en ET, sans tenir compte des accents ni des majuscules. L'index est construit dans le navigateur à partir des pages du menu et des pages liées depuis elles, uniquement dans le dossier de PCSite (un lien vers une page de QuantumSite n'est pas indexé). Il faut que le site soit servi par un serveur web (GitHub Pages) ; ouvert en fichier local, seules les entrées du menu sont trouvées.

## Pages liées à d'autres sites

La page La chiralité renvoie vers la page Le solide, qui reste dans QuantumSite : https://mikhub-dev.github.io/QuantumSite/solide.html

## Synchronisation depuis `_inbox/`

Déposez dans `_inbox/` les fichiers à intégrer, ou une archive ZIP, puis lancez :

```sh
bash scripts/synch_agent.sh plan
bash scripts/synch_agent.sh run
```

`plan` affiche les ajouts et modifications sans les appliquer. `run` applique les changements, sauvegarde les versions remplacées dans `_inbox/.sauvegardes/`, crée un commit et le pousse sur la branche courante. Les sources traitées sont conservées dans `_inbox/.traites/`. Pour annuler le dernier commit de synchronisation, lancez `bash scripts/synch_agent.sh annuler`.

## Accès

Toutes les pages portent `noindex, nofollow` (et `robots.txt` interdit les robots) et chargent le verrou d'accès commun aux sites FamZakSites.
