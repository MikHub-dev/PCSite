/* Version : 1.1 */
/* Quiz commun de PCSite : filtre par thème, score conservé sur l'appareil.
   Données : js/quiz-donnees.js (window.PCQUIZ). Stockage : localStorage, clé « pcsite.quiz.v1 ». */
(function () {
  "use strict";

  var D = window.PCQUIZ;
  var racine = document.getElementById("quiz");
  if (!D || !racine) return;

  var CLE = "pcsite.quiz.v1";
  var LONGUEURS = [5, 10, 20];

  /* ---------- Petits outils ---------- */

  function h(tag, attrs, enfants) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "texte") e.textContent = attrs[k];
      else if (k.indexOf("on") === 0) e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) e.setAttribute(k, attrs[k] === true ? "" : attrs[k]);
    });
    (enfants || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }

  function melange(t) {
    var a = t.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }

  function sans(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }

  function empreinte(s) {
    var n = 5381;
    for (var i = 0; i < s.length; i++) n = ((n << 5) + n + s.charCodeAt(i)) | 0;
    return (n >>> 0).toString(36);
  }

  function pct(a, b) { return b ? Math.round(100 * a / b) : null; }
  function pctTexte(a, b) { var p = pct(a, b); return p === null ? "–" : p + " %"; }

  /* ---------- Données ---------- */

  var THEMES = D.themes;
  var parId = {};
  THEMES.forEach(function (t) { parId[t.id] = t; });

  /* Questions fixes : identifiant stable = thème + empreinte du texte. */
  var fixes = {};          // id -> question
  var idsParTheme = {};    // thème -> liste d'identifiants
  THEMES.forEach(function (t) {
    idsParTheme[t.id] = [];
    t.questions.forEach(function (q) {
      var id = t.id + ":" + empreinte(q.q);
      fixes[id] = { id: id, theme: t.id, q: q.q, o: q.o, ok: q.ok, why: q.why };
      idsParTheme[t.id].push(id);
    });
  });

  /* Dictionnaire : une question « quel mot ? » fabriquée à la demande. */
  var dicoParId = {};
  D.dico.forEach(function (e) {
    var id = "dico:" + e.t;
    dicoParId[id] = e;
    idsParTheme.dico = idsParTheme.dico || [];
    idsParTheme.dico.push(id);
  });

  function memeGroupe(a, b) {
    return (D.syn || []).some(function (g) { return g.indexOf(a) >= 0 && g.indexOf(b) >= 0; });
  }

  function questionDico(id) {
    var e = dicoParId[id];
    var base = sans(e.t).slice(0, 5);
    var candidats = D.dico.filter(function (x) {
      return x.t !== e.t && sans(x.t).slice(0, 5) !== base && !memeGroupe(x.t, e.t);
    });
    var faux = melange(candidats).slice(0, 3).map(function (x) { return x.t; });
    return {
      id: id, theme: "dico",
      q: "Quel mot du dictionnaire correspond à cette définition ? « " + e.d + " »",
      o: [e.t].concat(faux), ok: 0,
      why: "La bonne réponse est « " + e.t + " »."
    };
  }

  function question(id) {
    var q = fixes[id] ? fixes[id] : (dicoParId[id] ? questionDico(id) : null);
    if (!q) return null;
    var vf = q.o.length === 2 && q.o[0] === "Vrai" && q.o[1] === "Faux";
    var opts = q.o.map(function (t, i) { return { t: t, bon: i === q.ok }; });
    return { id: q.id, theme: q.theme, q: q.q, why: q.why, opts: vf ? opts : melange(opts) };
  }

  function tailleTheme(id) { return (idsParTheme[id] || []).length; }

  /* ---------- État conservé ---------- */

  var etat = charge();

  function vide() { return { themes: {}, revoir: [], themesChoisis: [], n: 10 }; }

  function charge() {
    var e = vide();
    try {
      var s = JSON.parse(localStorage.getItem(CLE) || "null");
      if (s && typeof s === "object") {
        if (s.themes && typeof s.themes === "object") e.themes = s.themes;
        if (Array.isArray(s.revoir)) e.revoir = s.revoir.filter(function (x) { return typeof x === "string"; });
        if (Array.isArray(s.themesChoisis)) e.themesChoisis = s.themesChoisis.filter(function (x) { return parId[x]; });
        if (LONGUEURS.indexOf(s.n) >= 0) e.n = s.n;
      }
    } catch (x) { /* stockage absent ou illisible : l'état reste en mémoire */ }
    return e;
  }

  function sauve() { try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch (x) { /* ignoré */ } }

  function stat(id) {
    var s = etat.themes[id];
    if (!s) s = etat.themes[id] = { ok: 0, tot: 0, parties: 0, dernier: null, meilleur: null };
    return s;
  }

  /* Lien direct vers un thème : quiz.html?theme=entropie-ia (plusieurs thèmes séparés par des virgules). */
  var demandes = (new URLSearchParams(location.search).get("theme") || "").split(",").filter(function (x) { return parId[x]; });
  if (demandes.length) etat.themesChoisis = demandes;

  /* Ne garder dans « à revoir » que des questions qui existent encore. */
  etat.revoir = etat.revoir.filter(function (id) { return fixes[id] || dicoParId[id]; });

  /* ---------- Tirage ---------- */

  function tirage(themes, n) {
    var files = themes.map(function (t) { return melange(idsParTheme[t] || []); });
    var ids = [];
    var i = 0;
    while (ids.length < n && files.some(function (f) { return f.length; })) {
      var f = files[i % files.length];
      if (f.length) ids.push(f.shift());
      i++;
    }
    return melange(ids);
  }

  /* ---------- Écrans ---------- */

  var partie = null;

  function montre(noeuds) {
    while (racine.firstChild) racine.removeChild(racine.firstChild);
    noeuds.forEach(function (n) { racine.appendChild(n); });
    var sc = racine.closest(".scene");
    if (sc) sc.scrollTop = 0;
  }

  function entete() {
    return [
      h("h1", { texte: "Quiz" }),
      h("p", { "class": "pc-sous-titre", texte: "Teste-toi sur les contenus de PCSite. Ton score est gardé sur cet appareil." })
    ];
  }

  function themesActifs() {
    return etat.themesChoisis.length ? etat.themesChoisis : THEMES.map(function (t) { return t.id; });
  }

  function accueil() {
    partie = null;
    var tot = 0, ok = 0, parties = 0;
    Object.keys(etat.themes).forEach(function (k) { tot += etat.themes[k].tot; ok += etat.themes[k].ok; parties += etat.themes[k].parties; });

    /* Bilan */
    var bilan = h("div", { "class": "pq-bloc" }, [
      h("div", { "class": "pq-bilan" }, tot ? [
        h("div", null, [h("b", { texte: pctTexte(ok, tot) }), h("span", { texte: " de réussite" })]),
        h("div", null, [h("b", { texte: ok + " / " + tot }), h("span", { texte: " bonnes réponses" })]),
        h("div", null, [h("b", { texte: String(etat.revoir.length) }), h("span", { texte: etat.revoir.length > 1 ? " questions à revoir" : " question à revoir" })])
      ] : [h("span", { texte: "Pas encore de score. Choisis des thèmes et lance une partie." })])
    ]);

    /* Choix des thèmes */
    var tousActif = etat.themesChoisis.length === 0;
    var chips = [h("button", {
      type: "button", "class": "pq-chip", "aria-pressed": String(tousActif),
      onclick: function () { etat.themesChoisis = []; sauve(); accueil(); }
    }, ["Tous les thèmes"])];
    THEMES.forEach(function (t) {
      var actif = etat.themesChoisis.indexOf(t.id) >= 0;
      var s = etat.themes[t.id];
      var petit = tailleTheme(t.id) + (t.id === "dico" ? " mots" : " questions");
      var kids = [t.nom, h("small", { texte: petit })];
      if (s && s.meilleur !== null) kids.push(h("small", { "class": "pq-meilleur", texte: "meilleur " + s.meilleur + " %" }));
      chips.push(h("button", {
        type: "button", "class": "pq-chip", "aria-pressed": String(actif),
        onclick: function () {
          var i = etat.themesChoisis.indexOf(t.id);
          if (i >= 0) etat.themesChoisis.splice(i, 1); else etat.themesChoisis.push(t.id);
          if (etat.themesChoisis.length === THEMES.length) etat.themesChoisis = [];
          sauve(); accueil();
        }
      }, kids));
    });

    var longueurs = LONGUEURS.map(function (n) {
      return h("button", {
        type: "button", "class": "pq-chip", "aria-pressed": String(etat.n === n),
        onclick: function () { etat.n = n; sauve(); accueil(); }
      }, [n + " questions"]);
    });

    var actifs = themesActifs();
    var dispo = actifs.reduce(function (s, t) { return s + tailleTheme(t); }, 0);

    var actions = [
      h("button", { type: "button", "class": "pq-btn principal", onclick: function () { demarre(false); } }, ["Commencer"]),
    ];
    if (etat.revoir.length) {
      actions.push(h("button", { type: "button", "class": "pq-btn", onclick: function () { demarre(true); } },
        ["Revoir mes erreurs (" + etat.revoir.length + ")"]));
    }

    var choix = h("div", { "class": "pq-bloc" }, [
      h("h2", { texte: "Thèmes" }),
      h("div", { "class": "pq-rangee", role: "group", "aria-label": "Thèmes" }, chips),
      h("h2", { texte: "Nombre de questions" }),
      h("div", { "class": "pq-rangee", role: "group", "aria-label": "Nombre de questions" }, longueurs),
      h("p", { "class": "pc-sous-titre", style: "margin-left:0;font-size:.95rem", texte:
        "Une partie tire " + Math.min(etat.n, dispo) + " questions parmi " + dispo + ", réparties entre les thèmes choisis." }),
      h("div", { "class": "pq-actions" }, actions)
    ]);

    /* Tableau des scores */
    var lignes = THEMES.map(function (t) {
      var s = etat.themes[t.id] || { ok: 0, tot: 0, parties: 0, dernier: null, meilleur: null };
      return h("tr", null, [
        h("td", null, [h("a", { href: t.page, texte: t.nom })]),
        h("td", { "class": "n", texte: String(s.parties) }),
        h("td", { "class": "n", texte: s.dernier === null ? "–" : s.dernier + " %" }),
        h("td", { "class": "n", texte: s.meilleur === null ? "–" : s.meilleur + " %" }),
        h("td", { "class": "n", texte: s.tot ? s.ok + " / " + s.tot + " (" + pctTexte(s.ok, s.tot) + ")" : "–" })
      ]);
    });
    var tableau = h("div", { "class": "pq-bloc" }, [
      h("h2", { texte: "Mes scores" }),
      h("table", { "class": "pq-tab" }, [
        h("thead", null, [h("tr", null, [
          h("th", { scope: "col", texte: "Thème" }),
          h("th", { scope: "col", "class": "n", texte: "Parties" }),
          h("th", { scope: "col", "class": "n", texte: "Dernier" }),
          h("th", { scope: "col", "class": "n", texte: "Meilleur" }),
          h("th", { scope: "col", "class": "n", texte: "Total des réponses" })
        ])]),
        h("tbody", null, lignes)
      ]),
      h("div", { "class": "pq-actions" }, [razBouton()])
    ]);

    montre(entete().concat([bilan, choix, tableau]));
  }

  function razBouton() {
    var b = h("button", { type: "button", "class": "pq-btn discret", onclick: function () {
      if (b.dataset.sur !== "1") {
        b.dataset.sur = "1"; b.textContent = "Confirmer : tout effacer ?";
        return;
      }
      etat = vide(); sauve(); accueil();
    } }, ["Remettre les scores à zéro"]);
    return b;
  }

  /* ---------- Partie ---------- */

  function demarre(revoir) {
    var ids;
    if (revoir) ids = melange(etat.revoir).slice(0, 20);
    else ids = tirage(themesActifs(), etat.n);
    var qs = ids.map(question).filter(Boolean);
    if (!qs.length) { accueil(); return; }
    partie = { qs: qs, i: 0, reponses: [], revoir: revoir, repondue: false };
    affiche();
  }

  function affiche() {
    var p = partie, q = p.qs[p.i];
    p.repondue = false;
    var th = parId[q.theme];
    var options = q.opts.map(function (o, i) {
      return h("button", { type: "button", "class": "pq-opt", "data-i": String(i), onclick: function () { reponds(i); } }, [
        h("span", { "class": "l", texte: "ABCD"[i] }),
        h("span", { texte: o.t })
      ]);
    });
    var retour = h("div", { id: "pq-retour", "aria-live": "polite" });
    montre([
      h("div", { "class": "pq-haut" }, [
        h("span", { texte: (p.revoir ? "Revoir mes erreurs · " : "") + "Question " + (p.i + 1) + " sur " + p.qs.length }),
        h("button", { type: "button", "class": "pq-btn discret", onclick: function () { if (p.reponses.length) fin(true); else accueil(); } }, ["Quitter"])
      ]),
      h("div", { "class": "pq-barre", "aria-hidden": "true" }, [h("i", { style: "width:" + Math.round(100 * p.i / p.qs.length) + "%" })]),
      h("div", { "class": "pq-theme", texte: th ? th.nom : "" }),
      h("p", { "class": "pq-question", texte: q.q }),
      h("div", { "class": "pq-options", role: "group", "aria-label": "Réponses" }, options),
      retour
    ]);
  }

  function reponds(i) {
    var p = partie;
    if (!p || p.repondue) return;
    p.repondue = true;
    var q = p.qs[p.i], juste = !!q.opts[i].bon;
    p.reponses.push({ q: q, choix: i, juste: juste });

    var s = stat(q.theme);
    s.tot++; if (juste) s.ok++;
    var k = etat.revoir.indexOf(q.id);
    if (juste && k >= 0) etat.revoir.splice(k, 1);
    if (!juste && k < 0) etat.revoir.push(q.id);
    sauve();

    var boutons = racine.querySelectorAll(".pq-opt");
    Array.prototype.forEach.call(boutons, function (b, j) {
      b.disabled = true;
      if (q.opts[j].bon) b.setAttribute("data-s", "bon");
      else if (j === i) b.setAttribute("data-s", "mauvais");
    });
    var dernier = p.i === p.qs.length - 1;
    var suite = h("button", { type: "button", "class": "pq-btn principal", onclick: function () {
      if (dernier) fin(false); else { p.i++; affiche(); }
    } }, [dernier ? "Voir mon score" : "Question suivante"]);
    var zone = document.getElementById("pq-retour");
    zone.className = "pq-retour";
    zone.appendChild(h("b", { "class": juste ? "bon" : "mauvais", texte: juste ? "Bonne réponse. " : "Pas tout à fait. " }));
    zone.appendChild(document.createTextNode(q.why));
    zone.appendChild(h("div", { "class": "pq-actions" }, [suite]));
    suite.focus();
  }

  document.addEventListener("keydown", function (e) {
    if (!partie || e.ctrlKey || e.metaKey || e.altKey) return;
    var t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
    var n = "1234".indexOf(e.key);
    if (n < 0) n = "abcd".indexOf(e.key.toLowerCase());
    if (n >= 0 && e.key.length === 1) {
      if (!partie.repondue && n < partie.qs[partie.i].opts.length) { e.preventDefault(); reponds(n); }
    }
  });

  /* ---------- Fin de partie ---------- */

  function fin(abandon) {
    var p = partie, bon = p.reponses.filter(function (r) { return r.juste; }).length, tot = p.reponses.length;

    /* Dernier et meilleur score, thème par thème (au moins 3 réponses dans le thème) */
    if (!p.revoir) {
      var parTheme = {};
      p.reponses.forEach(function (r) {
        var t = parTheme[r.q.theme] = parTheme[r.q.theme] || { ok: 0, tot: 0 };
        t.tot++; if (r.juste) t.ok++;
      });
      Object.keys(parTheme).forEach(function (id) {
        var t = parTheme[id];
        if (t.tot < 3) return;
        var s = stat(id), v = pct(t.ok, t.tot);
        s.parties++; s.dernier = v;
        if (s.meilleur === null || v > s.meilleur) s.meilleur = v;
      });
      sauve();
    }

    var rates = p.reponses.filter(function (r) { return !r.juste; });
    var phrase = abandon ? "Partie arrêtée." : bon === tot ? "Sans faute." : pct(bon, tot) >= 70 ? "Bon résultat." : "À reprendre : relis les pages puis réessaie.";

    var liste = rates.map(function (r) {
      var bonne = r.q.opts.filter(function (o) { return o.bon; })[0].t;
      return h("li", null, [
        h("div", { "class": "q", texte: r.q.q }),
        h("div", { "class": "x", texte: "Ta réponse : " + r.q.opts[r.choix].t }),
        h("div", { "class": "v", texte: "Bonne réponse : " + bonne }),
        h("div", { "class": "w", texte: r.q.why })
      ]);
    });

    var actions = [
      h("button", { type: "button", "class": "pq-btn principal", onclick: function () { demarre(p.revoir); } }, [p.revoir ? "Recommencer les erreurs" : "Rejouer"]),
      h("button", { type: "button", "class": "pq-btn", onclick: accueil }, ["Retour au quiz"])
    ];
    if (!p.revoir && etat.revoir.length) {
      actions.splice(1, 0, h("button", { type: "button", "class": "pq-btn", onclick: function () { demarre(true); } }, ["Revoir mes erreurs (" + etat.revoir.length + ")"]));
    }

    partie = null;
    montre([
      h("div", { "class": "pq-score", texte: bon + " / " + tot }, [h("small", { texte: "  " + pctTexte(bon, tot) })]),
      h("p", { texte: phrase }),
      h("div", { "class": "pq-actions" }, actions),
      rates.length ? h("h2", { texte: "À revoir dans cette partie" }) : null,
      rates.length ? h("ul", { "class": "pq-liste" }, liste) : null
    ]);
  }

  accueil();
})();
