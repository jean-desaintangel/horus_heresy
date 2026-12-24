/* ============================================================
   organigramme-data.js — Données de la Sélection d'Armée
   Auteur : Jean · Créé : 2026-07-17
   Rôle   : encode l'Organigramme de Force de Croisade du Livre de
   Règles « l'Âge des Ténèbres » (p. 282-285) et les Détachements
   Auxiliaires propres aux Legiones Astartes (livre d'armée).
   Aucune logique : les données sont consommées par
   js/organigramme.js (page construction-liste.html).
   Dépend : aucun. Doit être chargé avant js/organigramme.js.
   Transcription manuelle : en cas de doute, c'est toujours le
   livre qui fait référence.
   ============================================================

   MODÈLE DE DONNÉES (pour les étudiants) :

   Un Rôle Tactique = clé de ROLES_TACTIQUES. La clé reprend
   exactement la `categorie` de js/unites-data.js (c'est elle qui
   fait le lien unité ↔ case) ; `livre` donne le nom officiel du
   Livre de Règles (p. 285) et `texte` sa description (info-bulle).

   Un type de détachement = {
     id        : identifiant unique,
     nom       : nom affiché,
     famille   : "principal" | "additionnel" | "auxiliaire" | "apex" |
                 "narratif",
     texte     : description (info-bulle),
     max       : nombre maximal par armée (absent = illimité),
     cases     : [{ role, principale }, ...] — l'organigramme du
                 détachement, dans l'ordre du livre. `principale:
                 true` = Case Principale (symbole étoilé, p. 283),
     restrictions : { role: [ids d'unités autorisées] } — certains
                 détachements auxiliaires n'acceptent que des
                 unités précises dans certaines cases,
     deblocage : condition d'accès PARTICULIÈRE (en plus du crédit
                 Auxiliaire/Apex standard) :
                 { caseRole, uniteIds, allegeance? } = une unité
                 listée doit occuper une case de ce rôle,
     pointsMin : limite de points minimale de la partie (Seigneur
                 de Guerre : 3000 pts, p. 283),
     requiertUniteArmee : [ids d'UNITES] — condition de sélection
                 portant sur l'Armée entière (une unité listée doit
                 être présente n'importe où, indépendamment de la Case
                 qu'elle occupe) : contrairement à `deblocage`
                 ci-dessus, ne consomme aucun crédit et n'est pas liée
                 à une Case précise — juste un prérequis de composition
                 (ex : Avant-garde de Medusa, qui exige un Révérend de
                 Fer ou Ferrus Manus dans l'Armée ; Le Marteau
                 d'Olympia, qui exige un Forgeguerre ou Perturabo).
     indisponible : si présent, le détachement est proposé mais
                 grisé, avec ce message d'explication (choix
                 assumé : les données du site ne couvrent que les
                 Legiones Astartes).
     legion    : id LEGIONS (js/organigramme.js) réservant ce type à
                 une seule Légion (ex : Détachements Auxiliaires de
                 l'Arsenal d'une Légion) — entièrement MASQUÉ (pas
                 seulement grisé) tant que cette Légion n'est pas
                 choisie dans les paramètres de la partie, comme les
                 unités réservées de js/unites-data.js. Absent =
                 disponible pour toutes les Légions.
     faction   : id FACTIONS (js/organigramme.js) réservant ce type à
                 une seule Faction (ex : Ordinal Titanique, réservé à
                 Legio Titanicus) — entièrement MASQUÉ tant que cette
                 Faction n'est pas choisie dans les paramètres de la
                 partie. Absent = même défaut que les unités sans
                 champ `faction` (js/unites-data.js) : réservé à Legio
                 Astartes (comportement historique de ce fichier, qui
                 ne couvre que les Legiones Astartes en dehors de
                 l'Ordinal Titanique). Vérifié par caseAccepte(),
                 construireAjoutDetachements() et suggestionPourRole()
                 dans js/organigramme.js.
     factionLibre : true — dispense ce type de la vérification de
                 Faction faite par caseAccepte() (accepte des unités de
                 n'importe quelle Faction sur ses Cases) : Détachement
                 de Seigneur des Batailles (« un Titan Legio Titanicus
                 peut prendre place dans un Détachement de Seigneur des
                 Batailles d'une Armée d'une autre Faction », livre
                 d'armée Legio Titanicus) et Détachement Allié — ce
                 dernier porte en réalité sa propre Faction
                 (`factionAlliee` sur l'instance, menu « Faction
                 Alliée » de sa carte, voir js/organigramme.js) :
                 caseAccepte() la vérifie précisément malgré
                 `factionLibre` ici. SANS `faction` posé à côté, ce
                 Détachement reste aussi proposé quelle que soit la
                 Faction choisie (typeDisponiblePourFaction() dans js/
                 organigramme.js) — Seigneur des Batailles, Détachement
                 Allié, Détachement Narratif, Appui Lourd. AVEC `faction`
                 posé à côté (ex : Tercio de Fer, Serre d'Automates,
                 Maisnie Roturière), `faction` reprend la main sur la
                 visibilité : le Détachement reste MASQUÉ hors de sa
                 propre Faction, `factionLibre` ne dispensant plus que
                 caseAccepte() — utile quand seules les CASES doivent
                 accepter une autre Liste d'Armée (Unités Mechanicum/
                 Solar Auxilia), pas le Détachement lui-même.
     requiertAllegeance : "loyaliste" | "renegat" — condition de
                 composition sur l'Armée entière (etat.allegeance,
                 menu Allégeance des paramètres de la partie), grisée
                 tant qu'elle n'est pas remplie et signalée en erreur
                 si elle cesse de l'être après coup (ex : Conclave
                 Exalté des Word Bearers, réservé aux Armées
                 Renégates).
     requiertAvantage : id d'AVANTAGES_PRINCIPAUX qui doit être choisi
                 sur au moins une Case de l'Armée (n'importe quel
                 détachement) — même mécanique que requiertAllegeance
                 ci-dessus (ex : Conclave Exalté, qui exige Vrais
                 Croyants).
     requiertMaisonnee : "mechanicum" | "mendicus" | "imperialis" —
                 voie de déblocage ALTERNATIVE à `requiertAvantage`
                 (livre d'armée Chevaliers Questoris, Paradigmes de
                 Maisonnée) : ce Détachement devient accessible même
                 sans l'Avantage Principal de Rang de Maisonnée requis
                 dès qu'un Détachement Principal de Maisonnées de
                 Chevaliers ou un Détachement de Seigneur des Batailles
                 dont la Maisonnée pertinente
                 (maisonneePertinentePourDetachement(), js/
                 organigramme.js) est celle-ci contient au moins une
                 Figurine de Sous-type Chevalier — vérifié par
                 detachementDebloque() (js/organigramme.js), qui
                 remplace l'ancien test `requiertAvantage` nu aux 3
                 emplacements où il était dupliqué (disponibilite,
                 validerArmee, retirerDetachementsAvantageInvalide).
                 Toujours posé À CÔTÉ de `requiertAvantage` (jamais
                 seul), les deux voies restant valides en parallèle
                 (ex : Serre d'Automates, débloquée par Précepteur OU
                 par la Maisonnée Mechanicum).
     avantagesAutorises : [ids d'AVANTAGES_PRINCIPAUX] — restreint
                 l'Avantage Principal sélectionnable sur TOUTES les
                 Cases Principales de ce Détachement à cette liste
                 (« Aucun avantage choisi » reste toujours permis) ;
                 vérifié par avantagesPossibles() dans
                 js/organigramme.js, qui grise les autres options du
                 menu déroulant de la Case (ex : Chasse Atramentar des
                 Night Lords, qui n'autorise que l'Avantage Atramentar).
     requiertRiteDeGuerre : id d'un Rite de Guerre de RITES_DE_GUERRE
                 (ci-dessous) qui doit être choisi dans les paramètres
                 de la partie (menu « Rite de Guerre », affiché
                 uniquement pour une Légion qui figure dans
                 RITES_DE_GUERRE) — même mécanique de déblocage/
                 grisage que `requiertAllegeance`.
     requiertDoctrineCohorte : id de DOCTRINES_DE_COHORTE qui doit être
                 choisi dans les paramètres de la partie (menu
                 « Doctrine de Cohorte », Faction Solar Auxilia
                 uniquement) — même mécanique de déblocage/grisage que
                 `requiertAllegeance` (ex : Tercio de Fer, débloqué par
                 la Doctrine de Cohorte de Fer sans Case d'État-major à
                 occuper, contrairement aux 5 autres Tercios).
     parTypeDetachement : id de TYPES_DETACHEMENTS — Détachement
                 Auxiliaire accordé « pour chaque » Détachement de ce
                 type présent dans l'Armée, SANS consommer de crédit
                 Auxiliaire (aucune Case d'État-major à remplir) et lié
                 au même Parent que lui (ex : Tercio Hilote, un par
                 Tercio Veletaris avec la Doctrine de Cohorte Oblitum) —
                 vérifié par liesRestants()/disponibilite()/
                 validerArmee() dans js/organigramme.js.
     excluAvec : [ids de TYPES_DETACHEMENTS] — indisponible tant qu'un
                 Détachement de l'un de ces types est déjà présent
                 dans l'Armée (même mécanique que le champ `excluAvec`
                 des unités, js/unites-data.js/js/unites.js). À
                 déclarer sur LES DEUX types pour une exclusion
                 symétrique (ex : Confrérie du Phénix et Détachement de
                 Seigneur de Guerre, mutuellement exclusifs).
     pasDeCredit : si true, les Cases de Quartier Général et
                 d'État-major de ce Détachement ne débloquent AUCUN
                 Détachement Auxiliaire ou d'Apex supplémentaire
                 (vérifié par calculerCredits() dans
                 js/organigramme.js, qui ignore alors entièrement ce
                 Détachement dans le calcul des crédits — ex :
                 Confrérie du Phénix, dont les Cases QG/État-major ne
                 doivent débloquer aucun Auxiliaire/Apex).
     legionLibre : true — dispense ce type de la vérification de
                 Légion faite pour les unités réservées (champ
                 `legion`, js/unites-data.js) : accepte n'importe quelle
                 Légion sur n'importe quelle Case, quelle que soit la
                 Légion choisie dans les paramètres de la partie
                 (vérifié par caseAccepte() dans js/organigramme.js —
                 seul le Détachement Narratif l'utilise à ce jour).
     exempteLimite : true — les Unités placées dans ce Détachement ne
                 comptent ni dans la Limite de Points de la partie
                 (coutTotalArmee()), ni dans le quota combiné Seigneur
                 de Guerre + Seigneur des Batailles (coutSeigneurs()),
                 ni dans la restriction « aucun Seigneur de Guerre sous
                 3000 pts » (validerArmee(), js/organigramme.js) : un
                 pur bac à sable sans impact sur le budget de la
                 partie (Détachement Narratif).
     casesLibres : true — ce Détachement démarre sans Case (`cases: []`
                 ci-dessous) et le joueur en ajoute/retire librement
                 depuis sa carte (bouton « + Ajouter une case »,
                 construireDetachementDOM() dans js/organigramme.js),
                 chacune avec un Rôle Tactique choisi une à une parmi
                 TOUS les Rôles (aucune exclusion, contrairement aux
                 Cases ajoutées par l'Avantage Bénéfice Logistique) —
                 seul le Détachement Narratif l'utilise à ce jour.
   }
   ============================================================ */

/* ----------------------------------------------------------
   RÔLES TACTIQUES (Livre de Règles p. 285)
   Clé = categorie de unites-data.js ; abrev = badge affiché dans
   l'organigramme (les icônes du livre sont la propriété de Games
   Workshop : on utilise des badges textuels équivalents).
   ---------------------------------------------------------- */
const ROLES_TACTIQUES = {
  "Seigneur de Guerre": {
    livre: "Seigneur de Guerre",
    abrev: "SG",
    texte:
      "Les 18 Primarques et une poignée de puissants guerriers. Aucune armée ne peut dépenser plus de 25 % de sa Limite de Points pour les Rôles Tactiques Seigneur de Guerre et Seigneur des Batailles (quota combiné).",
  },
  "Quartier Général": {
    livre: "Quartier Général",
    abrev: "QG",
    texte: "Les officiers les plus haut gradés d'une armée.",
  },
  "État-major": {
    livre: "État-major",
    abrev: "ÉM",
    texte: "Les officiers de ligne de l'armée.",
  },
  Suites: {
    livre: "Suite",
    abrev: "SU",
    texte: "Les guerriers chargés de protéger les officiers de l'armée.",
  },
  Elite: {
    livre: "Élite",
    abrev: "ÉL",
    texte: "Les plus redoutables guerriers d'une armée.",
  },
  "Engins de Guerre": {
    livre: "Engin de Guerre",
    abrev: "EG",
    texte:
      "Les Dreadnoughts des Legiones Astartes et autres machines de guerre similaires.",
  },
  Troupes: {
    livre: "Troupes",
    abrev: "TR",
    texte:
      "Les troupes de ligne qui tiennent le terrain et permettent aux généraux de vaincre.",
  },
  Appui: {
    livre: "Appui",
    abrev: "AP",
    texte:
      "Des troupes d'appui qui aident les autres guerriers à mener à bien leur mission.",
  },
  "Seigneurs des Batailles": {
    livre: "Seigneur des Batailles",
    abrev: "SB",
    texte:
      "Les unités les plus imposantes et puissantes d'une armée. Même quota combiné de 25 % que le Seigneur de Guerre.",
  },
  Transports: {
    livre: "Transport",
    abrev: "T",
    texte: "Les unités chargées de convoyer les troupes vulnérables.",
  },
  "Assaut Lourd": {
    livre: "Assaut Lourd",
    abrev: "AL",
    texte:
      "Des unités d'assaut lourdes chargées de briser les lignes ennemies.",
  },
  "Transports Lourds": {
    livre: "Transport Lourd",
    abrev: "TL",
    texte: "Les transports les plus lourds et les mieux protégés d'une armée.",
  },
  Blindés: {
    livre: "Blindés",
    abrev: "BL",
    texte:
      "Des véhicules blindés équipés des armes les plus puissantes que l'on puisse déployer sur le terrain.",
  },
  Reco: {
    livre: "Reco.",
    abrev: "RC",
    texte:
      "Des soldats et cavaliers légers chargés de harceler, poursuivre et pister l'ennemi.",
  },
  "Attaque Rapide": {
    livre: "Attaque Rapide",
    abrev: "AR",
    texte:
      "Des unités rapides capables de frapper l'ennemi et de se replier à grande vitesse.",
  },
};

/* Petit raccourci d'écriture des cases : c("Troupes", true) =
   Case Principale de Troupes. */
function _caseOrga(role, principale = false) {
  return { role, principale };
}

/* ----------------------------------------------------------
   TYPES DE DÉTACHEMENTS
   Organigramme de Force de Croisade (p. 284) + Détachements
   Auxiliaires des Legiones Astartes (livre d'armée).
   ---------------------------------------------------------- */
const TYPES_DETACHEMENTS = [
  /* ---------- Détachement Principal (p. 282) ----------
     Obligatoire et unique : 1 QG, 3 État-major, 4 Troupes,
     4 Transports. Une seule Case d'État-major et une seule Case de
     Troupes sont des Cases Principales (symbole étoilé sur
     l'organigramme p. 282) ; la Case de Quartier Général n'en est
     jamais une. */
  {
    id: "principal",
    nom: "Détachement Principal de Croisade",
    famille: "principal",
    max: 1,
    texte:
      "Obligatoire et unique. Chaque Case de Quartier Général remplie débloque 1 Détachement Auxiliaire OU d'Apex ; chaque Case d'État-major remplie débloque 1 Détachement Auxiliaire.",
    cases: [
      _caseOrga("Quartier Général"),
      _caseOrga("État-major", true),
      _caseOrga("État-major"),
      _caseOrga("État-major"),
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Transports"),
      _caseOrga("Transports"),
      _caseOrga("Transports"),
      _caseOrga("Transports"),
    ],
  },

  /* ---------- Détachements Principaux alternatifs (Journal Tactica :
     Zone Mortalis, p. 285, « Zone Mortalis Primary Detachments ») :
     facultatifs, sélectionnables via le menu « Choix de Détachement
     Principal » des paramètres de la partie (toute Faction sauf Legio
     Titanicus, y compris Chevaliers Questoris — voir
     idDetachementPrincipal(), js/organigramme.js) à la place du
     Détachement Principal de Croisade ci-dessus. Le livre les réserve
     aux parties jouées sur une Mission Zone Mortalis — condition non
     modélisée sur ce site (aucune notion de type de mission), donc
     laissée au joueur de vérifier lui-même. Compositions confirmées
     par le proprio (2026-08-02), corrigeant une première lecture
     approximative des icônes de la photo. Une seule Case Principale
     par Chart (jamais la Case État-major, à la différence du
     Détachement Principal de Croisade) : la 1ʳᵉ Case du dernier
     groupe listé dans chaque composition. */
  {
    id: "zone-mortalis-strike-force",
    nom: "Zone Mortalis Strike Force",
    famille: "principal",
    texte:
      "Alternative facultative au Détachement Principal de Croisade, réservée en principe aux Missions Zone Mortalis (non vérifié par ce site). 1 Case Quartier Général, 1 Case État-major, 2 Cases Assaut Lourd, 4 Cases Troupes (Case Principale).",
    cases: [
      _caseOrga("Quartier Général"),
      _caseOrga("État-major"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
    ],
  },
  {
    id: "zone-mortalis-bulwark",
    nom: "Zone Mortalis Bulwark",
    famille: "principal",
    texte:
      "Alternative facultative au Détachement Principal de Croisade, réservée en principe aux Missions Zone Mortalis (non vérifié par ce site). 1 Case Quartier Général, 1 Case État-major, 2 Cases Engins de Guerre, 2 Cases Appui, 2 Cases Troupes (Case Principale).",
    cases: [
      _caseOrga("Quartier Général"),
      _caseOrga("État-major"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
    ],
  },
  {
    id: "zone-mortalis-linebreaker",
    nom: "Zone Mortalis Linebreaker",
    famille: "principal",
    texte:
      "Alternative facultative au Détachement Principal de Croisade, réservée en principe aux Missions Zone Mortalis (non vérifié par ce site). 1 Case Quartier Général, 1 Case État-major, 2 Cases Assaut Lourd, 2 Cases Troupes, 2 Cases Elite (Case Principale).",
    cases: [
      _caseOrga("Quartier Général"),
      _caseOrga("État-major"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Elite", true),
      _caseOrga("Elite"),
    ],
  },

  /* ---------- Détachements Principaux des Legiones Astartes (mise à
     jour « Legiones Astartes Primary Detachments », Games Workshop,
     novembre 2026) : alternatives au Détachement Principal de Croisade
     pour une Armée dont le Détachement Principal est tiré de la Liste
     d'Armée Legiones Astartes. Proposés dans le même menu « Choix de
     Détachement Principal » que les Charts Zone Mortalis ci-dessus,
     mais uniquement pour la Faction Legio Astartes (`faction` +
     `choixPrincipal`, voir construireParametres, js/organigramme.js).
     Compositions confirmées par le proprio (2026-11-11).
     Champs propres à ces Détachements (consommés par
     js/organigramme.js) :
     - benefices / contraintes : textes affichés en clair sur la carte du
       Détachement (encart « Bénéfices / Restrictions ») ;
     - reglesDetachement : [{ nom, texte }] — Avantages Principaux et
       Règles Spéciales propres au Détachement, affichés sous l'encart ;
     - detachementsAutorises : seuls Détachements non Principaux
       sélectionnables dans l'Armée (le Détachement Narratif, bac à sable
       du site, reste toujours permis) ;
     - maxDetachements : { id: n } — plafond propre à ce Chart ;
     - interditAvantagesAjoutCase : les Avantages Principaux `ajouteCase`
       sont grisés, sauf pour les Rôles de `rolesAjoutCaseAutorises` ;
     - seigneurBataillesTransportUniquement : le Détachement de Seigneur
       des Batailles n'accepte que des Unités de Sous-type Transport ;
     - casesBonus : Cases gagnées en cours de construction —
       { roles, par: "casesRemplies", rolesComptes } (une Case par Case
       remplie de ces Rôles dans ce Détachement) ou
       { roles, par: "unitesNonVehicule" } (une par Unité sans Type
       Véhicule dans l'Armée) ;
     - unitesVehiculeUniquement, interditMouvementNul,
       sousTypesExigeantArtisan, decurionCommandement, requiertTrait :
       restrictions de composition vérifiées par caseAccepte() /
       validerArmee(). */
  {
    id: "pride-of-the-legion",
    nom: "Pride of the Legion",
    famille: "principal",
    faction: "legio-astartes",
    choixPrincipal: true,
    max: 1,
    texte:
      "Détachement Principal Legiones Astartes centré sur les vétérans de la Légion. 1 Case Quartier Général, 2 Cases État-major (dont 1 Principale), 3 Cases Suite, 5 Cases Assaut Lourd (dont 1 Principale), 5 Cases Élite (dont 1 Principale).",
    benefices: [
      "Pour chaque Case de Suite, d'Assaut Lourd ou d'Élite remplie, une Case de Transport Lourd est ajoutée à ce Détachement.",
      "En ajoutant une Unité de ce Détachement à la liste, toutes ses Figurines ayant la Règle Spéciale Avant-garde (X) peuvent l'échanger contre la Règle Spéciale Ligne (1) (à noter par le joueur).",
    ],
    contraintes: [
      "L'Armée doit inclure au moins une Figurine ayant le Trait Maître de la Légion.",
      "Les Avantages Principaux qui ajoutent des Cases de Rôle Tactique à un Détachement ne peuvent pas être choisis.",
      "Seuls Détachements additionnels possibles : Cadre d'Officiers, Assaut de Choc, Appui Lourd, Seigneur de Guerre et Seigneur des Batailles (uniquement des Figurines de Sous-type Transport).",
      "Chaque fois qu'une Unité de Rôle Tactique Élite ou Assaut Lourd de cette Armée est détruite, l'adversaire marque 1 point de victoire.",
    ],
    detachementsAutorises: [
      "cadre-officiers",
      "assaut-de-choc",
      "appui-lourd",
      "seigneur-guerre",
      "seigneur-batailles",
    ],
    interditAvantagesAjoutCase: true,
    seigneurBataillesTransportUniquement: true,
    requiertTrait: "Maître de la Légion",
    casesBonus: {
      roles: ["Transports Lourds"],
      par: "casesRemplies",
      rolesComptes: ["Suites", "Assaut Lourd", "Elite"],
    },
    cases: [
      _caseOrga("Quartier Général"),
      _caseOrga("État-major", true),
      _caseOrga("État-major"),
      _caseOrga("Suites"),
      _caseOrga("Suites"),
      _caseOrga("Suites"),
      _caseOrga("Assaut Lourd", true),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Elite", true),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
    ],
  },
  {
    id: "fury-of-the-ancients",
    nom: "Fury of the Ancients",
    famille: "principal",
    faction: "legio-astartes",
    choixPrincipal: true,
    max: 1,
    texte:
      "Détachement Principal Legiones Astartes centré sur les Dreadnoughts. 1 Case Quartier Général, 2 Cases État-major (dont 1 Principale), 1 Case Suite, 10 Cases Engin de Guerre (dont 2 Principales).",
    benefices: [
      "Les Cases Principales de ce Détachement peuvent recevoir l'Avantage Principal Ancient of War.",
    ],
    contraintes: [
      "Les Figurines de Sous-type État-major ou Spécialiste ne peuvent être choisies que si elles ont aussi la Règle Spéciale Guerrier-artisan (X).",
      "Les Avantages Principaux qui ajoutent des Cases de Rôle Tactique à un Détachement ne peuvent pas être choisis, sauf si ce Rôle Tactique est Engin de Guerre.",
      "Seuls Détachements additionnels possibles : Cénacle de Techmarines, Appui Lourd et Seigneur des Batailles (uniquement des Figurines de Sous-type Transport).",
      "Chaque fois qu'une Unité de Rôle Tactique Engin de Guerre de cette Armée est détruite, l'adversaire marque 1 point de victoire.",
    ],
    reglesDetachement: [
      {
        nom: "Ancient of War (Avantage Principal)",
        texte:
          "Réservé à une Case contenant une Figurine de Type Marcheur sans Sous-type Maléfique. Les Figurines de l'Unité gagnent la Règle Spéciale Guerrier Éternel (1).",
      },
    ],
    detachementsAutorises: [
      "cenacle-techmarines",
      "appui-lourd",
      "seigneur-batailles",
    ],
    interditAvantagesAjoutCase: true,
    rolesAjoutCaseAutorises: ["Engins de Guerre"],
    seigneurBataillesTransportUniquement: true,
    sousTypesExigeantArtisan: ["État-major", "Spécialiste"],
    cases: [
      _caseOrga("Quartier Général"),
      _caseOrga("État-major", true),
      _caseOrga("État-major"),
      _caseOrga("Suites"),
      _caseOrga("Engins de Guerre", true),
      _caseOrga("Engins de Guerre", true),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
    ],
  },
  {
    id: "sky-hunter-phalanx",
    nom: "Sky-Hunter Phalanx",
    famille: "principal",
    faction: "legio-astartes",
    choixPrincipal: true,
    max: 1,
    texte:
      "Détachement Principal Legiones Astartes centré sur les antigrav. 1 Case Quartier Général, 2 Cases État-major (dont 1 Principale), 2 Cases Suite, 10 Cases Attaque Rapide (dont 2 Principales).",
    benefices: [
      "Les Cases Principales de ce Détachement peuvent recevoir l'Avantage Principal Skilled Riders.",
      "White Scars uniquement : chaque Case de Suite peut être échangée contre une Case d'Élite réservée aux Unités de Keshig d'Or, et chaque Case d'Attaque Rapide contre une Case d'Appui réservée aux Unités de Speeder d'Assaut Kyzagan (à noter par le joueur).",
    ],
    contraintes: [
      "Les Avantages Principaux qui ajoutent des Cases de Rôle Tactique à un Détachement ne peuvent pas être choisis.",
      "Seuls Détachements additionnels possibles : Première Frappe, Pionniers de Combat et Seigneur des Batailles.",
      "Chaque Unité de l'Armée ne doit comprendre que des Figurines de Sous-type Antigrav ou Aéronef, ou commencer la bataille embarquée dans un Transport de Sous-type Aéronef. Toute autre Unité ne peut pas être déployée et est retirée comme perte.",
    ],
    reglesDetachement: [
      {
        nom: "Skilled Riders (Avantage Principal)",
        texte:
          "Les Figurines de Type Cavalerie de l'Unité gagnent les Règles Spéciales Dissimulation (6+) et Mouvement à couvert.",
      },
    ],
    detachementsAutorises: [
      "premiere-frappe",
      "pionniers-combat",
      "seigneur-batailles",
    ],
    interditAvantagesAjoutCase: true,
    cases: [
      _caseOrga("Quartier Général"),
      _caseOrga("État-major", true),
      _caseOrga("État-major"),
      _caseOrga("Suites"),
      _caseOrga("Suites"),
      _caseOrga("Attaque Rapide", true),
      _caseOrga("Attaque Rapide", true),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Attaque Rapide"),
    ],
  },
  {
    id: "armoured-spearhead-principal",
    nom: "Armoured Spearhead",
    famille: "principal",
    faction: "legio-astartes",
    choixPrincipal: true,
    max: 1,
    texte:
      "Détachement Principal Legiones Astartes centré sur les blindés. 1 Case Quartier Général, 3 Cases État-major, 1 Case Appui, 10 Cases Blindés.",
    benefices: [
      "Les Figurines de Type Véhicule de l'Armée gagnent la Règle Spéciale Tactiques d'Escadron.",
      "Une Figurine dotée de l'amélioration Décurion Magna peut occuper la Case de Quartier Général de ce Détachement ; une Figurine dotée d'une autre amélioration de Décurion, une Case d'État-major.",
    ],
    contraintes: [
      "Les Avantages Principaux qui ajoutent des Cases de Rôle Tactique à un Détachement ne peuvent pas être choisis.",
      "Seuls Détachements additionnels possibles : Appui Blindé, Pionniers de Combat, Première Frappe, Cénacle de Techmarines, Poing Blindé et Seigneur des Batailles.",
      "Les Figurines sans Type Véhicule ne peuvent faire partie de l'Armée que si elles ont la Règle Spéciale Guerrier-artisan (X).",
      "Les Unités comprenant une Figurine dont la Caractéristique de Mouvement est 0 ou « — » ne peuvent pas être choisies.",
    ],
    reglesDetachement: [
      {
        nom: "Tactiques d'Escadron",
        texte:
          "Tant qu'une Figurine ayant cette Règle Spéciale est à 6\" ou moins d'une autre Figurine ayant cette Règle Spéciale, le Joueur en Contrôle peut ajouter 2 aux Jets de Réparation faits pour elle.",
      },
    ],
    detachementsAutorises: [
      "appui-blinde",
      "pionniers-combat",
      "premiere-frappe",
      "cenacle-techmarines",
      "poing-blinde",
      "seigneur-batailles",
    ],
    interditAvantagesAjoutCase: true,
    unitesVehiculeUniquement: true,
    interditMouvementNul: true,
    decurionCommandement: true,
    cases: [
      _caseOrga("Quartier Général"),
      _caseOrga("État-major"),
      _caseOrga("État-major"),
      _caseOrga("État-major"),
      _caseOrga("Appui"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
    ],
  },
  {
    id: "orbital-drop-assault",
    nom: "Orbital Drop Assault",
    famille: "principal",
    faction: "legio-astartes",
    choixPrincipal: true,
    max: 1,
    texte:
      "Détachement Principal Legiones Astartes d'assaut orbital, conseillé pour les parties organisées à l'avance plutôt qu'improvisées. 1 Case Quartier Général, 2 Cases État-major (dont 1 Principale), 1 Case Suite, 2 Cases Assaut Lourd, 2 Cases Troupes, 2 Cases Élite, 2 Cases Appui.",
    benefices: [
      "Pour chaque Unité sans Type Véhicule de l'Armée, une Case de Transport ou de Transport Lourd est ajoutée à ce Détachement.",
    ],
    contraintes: [
      "Les Avantages Principaux qui ajoutent des Cases de Rôle Tactique à un Détachement ne peuvent pas être choisis.",
      "Seuls autres Détachements possibles : Appui Tactique, Première Frappe (1 au maximum), Assaut de Choc, Appui Lourd, Seigneur de Guerre et Seigneur des Batailles.",
      "Toutes les Unités de l'Armée doivent utiliser la méthode de déploiement Protocoles de Largage Orbital (ci-dessous).",
    ],
    reglesDetachement: [
      {
        nom: "Protocoles de Largage Orbital — Réserves",
        texte:
          "À l'étape de déclaration des Réserves : 1) les Unités ayant la Règle Spéciale Frappe en Profondeur ou Véhicule d'Assaut Orbital sont placées en Réserves ; 2) les Unités de Sous-type Aéronef sont placées en Réserves Aériennes ; 3) toutes les autres Unités (et les Figurines qui les ont rejointes) doivent être embarquées dans un Transport éligible en Réserves ou en Réserves Aériennes — sinon elles sont détruites ; 4) les Figurines ayant la Règle Spéciale Véhicule d'Assaut Orbital et le Sous-type Transport sans Unité embarquée sont détruites.",
      },
      {
        nom: "Protocoles de Largage Orbital — Déploiement",
        texte:
          "À l'étape de déploiement des Armées, si un seul joueur utilise ces Protocoles, il déploie toujours son Armée en second, sans jet. 1) Les Modules de Largage Deathstorm sortent des Réserves un par un et sont placés comme par Frappe en Profondeur, avec un jet sur la Table de Largage Orbital modifié de +1 ; 2) chacun fait ses Attaques de Tir Deathstorm, puis les Tests de Pilonnage et de Panique requis pour les Unités ennemies sont faits comme en Phase de Tir ; 3) les autres Figurines ayant la Règle Spéciale Véhicule d'Assaut Orbital sortent des Réserves une par une et sont placées de la même manière, avec un jet sur la Table de Largage Orbital modifié de +1 ; 4) une fois toutes ces Figurines placées, les Unités embarquées dans une Figurine présente sur le champ de bataille et ayant la Règle Spéciale Ouverture à l'Impact doivent débarquer immédiatement, au lieu d'attendre la Sous-phase habituelle. Une Charge peut être déclarée pour ces Unités dès le premier Tour du Joueur en Contrôle.",
      },
      {
        nom: "Protocoles de Largage Orbital — Largages simultanés",
        texte:
          "Si les deux joueurs utilisent ces Protocoles, ils placent leurs Unités en alternance, une par une, à chacune des étapes du déploiement. Si l'un des joueurs a terminé, l'autre continue jusqu'à ce que toutes ses Unités soient placées. Les joueurs effectuent ensuite un jet pour déterminer qui joue le premier Tour de Bataille, puis la bataille se déroule normalement.",
      },
      {
        nom: "Protocoles de Largage Orbital — En cours de partie",
        texte:
          "À chacun de ses Tours de Joueur, le joueur choisit normalement les Affectations de Combat de ses Unités en Réserves Aériennes. Les Unités en Réserves n'entrent en jeu que par Frappe en Profondeur (restrictions habituelles), mais n'importe quel nombre d'entre elles peut tenter une Frappe en Profondeur au même tour. Chaque fois qu'une de ces Unités doit être placée, on effectue pour elle un jet sur la Table de Largage Orbital après avoir placé sa première Figurine.",
      },
      {
        nom: "Table de Largage Orbital (D6)",
        texte:
          "Modificateurs : +1 si la première Figurine placée est à 9\" ou moins d'une Figurine amie dotée d'un vox d'état-major ou d'un nuncio-vox ; +2 si c'est un strato-vox. 1 — Signal de transpondeur perdu : l'Unité retourne en Réserves et plus aucune Unité ne peut arriver des Réserves ou Réserves Aériennes ce tour-ci. 2 — Largage retardé : l'Unité retourne en Réserves. 3 — Forte déviation : la première Figurine dévie de 3D6\" dans la direction de la petite flèche (sur un Touché, les autres sont placées normalement). 4 — Turbulences atmosphériques : idem avec 2D6\". 5 — Rétropropulsion insuffisante : une fois placée, l'Unité gagne le Statut Sonnée, ainsi que toute Unité qui en débarque ensuite. 6 — Largage net : l'Unité arrive sur sa cible sans autre effet. 7+ — Coordination précise : l'Unité arrive sur sa cible et le prochain jet sur cette table ce tour-ci est modifié de +2. Une Figurine déviée s'arrête à plus de 1\" de toute Figurine ennemie et hors du Terrain Infranchissable ; si elle franchit le bord du champ de bataille, son Unité retourne en Réserves.",
      },
    ],
    detachementsAutorises: [
      "appui-tactique",
      "premiere-frappe",
      "assaut-de-choc",
      "appui-lourd",
      "seigneur-guerre",
      "seigneur-batailles",
    ],
    maxDetachements: { "premiere-frappe": 1 },
    interditAvantagesAjoutCase: true,
    casesBonus: {
      roles: ["Transports", "Transports Lourds"],
      par: "unitesNonVehicule",
    },
    cases: [
      _caseOrga("Quartier Général"),
      _caseOrga("État-major", true),
      _caseOrga("État-major"),
      _caseOrga("Suites"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
    ],
  },

  /* ---------- Détachement Principal de Legio Titanicus ----------
     Livre d'armée Legio Titanicus. Deuxième façon (avec le Titan
     isolé en Détachement de Seigneur des Batailles, voir plus bas)
     d'aligner des Unités de la Liste d'Armée de Legio Titanicus :
     1 Seigneur des Batailles, 1 État-major, 4 Troupes, 4 Transports
     Lourds — masqué tant que la Faction Legio Titanicus n'est pas
     choisie (`faction`, voir MODÈLE DE DONNÉES en tête de fichier).
     Seules des Unités au Trait de Faction Legio Titanicus peuvent
     occuper ses Cases (appliqué par caseAccepte() dans
     js/organigramme.js, via le champ `faction` des unités de
     js/unites-data.js) ; toute autre Faction n'y entre que par un
     Détachement Allié.
     Ignore le quota combiné Seigneur de Guerre + Seigneur des
     Batailles (25 % de la Limite de Points) : un Titan peut à lui
     seul consommer tous les Points disponibles (appliqué par
     validerArmee() dans js/organigramme.js). */
  {
    id: "ordinal-titanique",
    nom: "Ordinal Titanique",
    famille: "principal",
    faction: "legio-titanicus",
    max: 1,
    texte:
      "Obligatoire et unique pour une Armée Legio Titanicus. 1 Case Seigneur des Batailles, 1 Case État-major, 4 Cases Troupes, 4 Cases Transports Lourds — toutes réservées au Trait de Faction Legio Titanicus. Ignore le quota des 25 % Seigneur de Guerre + Seigneur des Batailles : un seul choix de Seigneur des Batailles peut consommer tous les Points de l'Armée. Un Détachement de Seigneur des Batailles peut être ajouté en plus, mais ne peut alors inclure aucune Unité Legio Titanicus.",
    // Pas de Case Principale (choix de Jean) : contrairement au
    // Détachement Principal de Croisade, l'Ordinal Titanique n'a pas
    // de symbole étoilé sur son organigramme.
    cases: [
      _caseOrga("Seigneurs des Batailles"),
      _caseOrga("État-major"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Transports Lourds"),
    ],
  },

  /* ---------- Détachement Principal de Maisonnées de Chevaliers ----------
     Livre d'armée Chevaliers Questoris. 4 Cases Seigneurs des Batailles,
     TOUTES Cases Principales (aucune distinction QG/État-major/Troupes,
     contrairement au Détachement Principal de Croisade) — masqué tant
     que la Faction Chevaliers Questoris n'est pas choisie (`faction`).
     Les Unités qui y occupent une Case Principale ne peuvent recevoir
     que des Avantages Principaux de Rang de Maisonnée (avantagesAutorises,
     voir AVANTAGES_PRINCIPAUX plus bas), et l'Armée ne peut inclure ni
     Détachement Allié, ni Détachement de Seigneur de Guerre, ni
     Détachement de Seigneur des Batailles (excluAvec, déclaré aussi sur
     ces trois types ci-dessous pour une exclusion symétrique — voir
     MODÈLE DE DONNÉES). N'ayant aucune Case Quartier Général/État-major,
     il ne débloque naturellement aucun Détachement Auxiliaire/d'Apex :
     seuls les Détachements Additionnels de Maisonnées de Chevaliers
     ci-dessous (débloqués par un Avantage Principal de Rang de Maisonnée
     précis, pas par un crédit) permettent d'agrandir l'Armée. */
  {
    id: "maisonnees-chevaliers",
    nom: "Détachement Principal de Maisonnées de Chevaliers",
    famille: "principal",
    faction: "chevaliers-questoris",
    max: 1,
    excluAvec: ["seigneur-guerre", "seigneur-batailles", "allie"],
    avantagesAutorises: [
      "preux-martial",
      "precepteur",
      "uhlan",
      "auctellier",
      "endeuilleur",
      "preux-implacable",
      "senechal",
      "seigneur-preux",
      "arbaletrier",
      "preux-aspirant",
    ],
    texte:
      "Obligatoire et unique pour une Armée Chevaliers Questoris. 4 Cases Seigneurs des Batailles, toutes Principales : n'importe quel nombre de Points en Unités de ce Rôle Tactique, dans la limite des Cases disponibles. Les Unités y occupant une Case Principale ne peuvent recevoir qu'un Avantage Principal de Rang de Maisonnée. Incompatible avec un Détachement Allié, de Seigneur de Guerre ou de Seigneur des Batailles.",
    cases: [
      _caseOrga("Seigneurs des Batailles", true),
      _caseOrga("Seigneurs des Batailles", true),
      _caseOrga("Seigneurs des Batailles", true),
      _caseOrga("Seigneurs des Batailles", true),
    ],
  },

  /* ---------- Détachements Additionnels (p. 283-284) ---------- */
  {
    id: "seigneur-guerre",
    nom: "Détachement de Seigneur de Guerre",
    famille: "additionnel",
    max: 1,
    pointsMin: 3000, // p. 283 : sélectionnable uniquement à 3000 pts et +
    // Confrérie du Phénix (Emperor's Children, Rite de Guerre Legio
    // Hereticus) se sélectionne À LA PLACE de ce Détachement. Le
    // Détachement Principal de Maisonnées de Chevaliers (Chevaliers
    // Questoris) exclut lui aussi ce Détachement (voir plus bas).
    excluAvec: ["confrerie-du-phenix", "maisonnees-chevaliers"],
    texte:
      "Un seul par armée, même Faction que le Détachement Principal, uniquement si la Limite de Points est d'au moins 3000 pts. Doit inclure au moins 1 figurine de Type Parangon. Quota combiné Seigneur de Guerre + Seigneur des Batailles : 25 % de la Limite de Points.",
    cases: [
      _caseOrga("Seigneur de Guerre"),
      _caseOrga("Suites"),
      _caseOrga("Transports Lourds"),
    ],
  },
  {
    id: "seigneur-batailles",
    nom: "Détachement de Seigneur des Batailles",
    famille: "additionnel",
    max: 1, // p. 283 : « un seul détachement de Seigneur des Batailles »
    factionLibre: true, // livre d'armée Legio Titanicus, voir MODÈLE DE DONNÉES
    // Exclu par le Détachement Principal de Maisonnées de Chevaliers
    // (Chevaliers Questoris, voir plus bas) : ses propres Cases
    // Seigneurs des Batailles en tiennent déjà lieu.
    excluAvec: ["maisonnees-chevaliers"],
    // Paradigme de Maisonnée Mendicus (livre d'armée Chevaliers
    // Questoris) : une Unité de Sous-type Chevalier occupant une Case
    // de ce Détachement peut recevoir un Avantage Principal de Rang de
    // Maisonnée comme si sa Case était Principale (voir
    // estCasePrincipale, js/organigramme.js, et le menu « Maisonnée »
    // propre à ce Détachement, construireSelectMaisonneeSeigneurBatailles).
    // `avantagesAutorises` (mêmes ids que maisonnees-chevaliers/
    // banniere-appui ci-dessous) n'a d'effet que dans ce cas précis :
    // tant qu'aucune Case n'est Principale (Armée sans Chevalier, ou
    // Maisonnée différente de Mendicus), cette liste ne change rien.
    avantagesAutorises: [
      "preux-martial",
      "precepteur",
      "uhlan",
      "auctellier",
      "endeuilleur",
      "preux-implacable",
      "senechal",
      "seigneur-preux",
      "arbaletrier",
      "preux-aspirant",
    ],
    texte:
      "Un seul par armée, de n'importe quelle Faction. Le coût total des unités de Rôle Seigneur de Guerre + Seigneur des Batailles ne doit pas dépasser 25 % de la Limite de Points (quota combiné, arrondi à l'entier supérieur). Avec l'Ordinal Titanique (Détachement Principal) comme Détachement Principal, ne peut inclure aucune Unité Legio Titanicus. Paradigme de Maisonnée Mendicus : les Unités de Sous-type Chevalier y occupant une Case peuvent chacune recevoir un Avantage Principal de Rang de Maisonnée comme si leur Case était Principale (menu « Maisonnée » de ce Détachement).",
    cases: [
      _caseOrga("Seigneurs des Batailles"),
      _caseOrga("Seigneurs des Batailles"),
    ],
  },
  {
    id: "allie",
    nom: "Détachement Allié",
    famille: "additionnel",
    factionLibre: true, // Faction propre (`factionAlliee`), voir commentaire ci-dessous
    // Exclu par le Détachement Principal de Maisonnées de Chevaliers
    // (Chevaliers Questoris, voir plus bas).
    excluAvec: ["maisonnees-chevaliers"],
    texte:
      "Nombre libre. Doit porter une Faction différente de celle du Détachement Principal (menu « Faction Alliée » sur sa carte). Chaque Légion Astartes, Maisonnée de Chevaliers Questoris et Doctrine de Cohorte Solar Auxilia comptant comme une Faction distincte, la même Faction que le Détachement Principal reste choisissable à condition de différer sur cette subdivision (menu « Légion Alliée »/« Maisonnée Alliée »/« Doctrine de Cohorte Alliée », selon la Faction Alliée choisie). De même, une Armée Mechanicum peut s'allier un Détachement Mechanicum tant qu'aucune de ses Unités ne partage de Techno-arcane avec une Unité du Détachement Principal (menu « Techno-arcane Allié »). Il partage forcément la même Allégeance que le reste de l'Armée (un seul réglage Allégeance par partie). Le coût total des unités alliées ne peut pas dépasser 50 % de la Limite de Points (arrondi supérieur). Chaque Case d'État-major alliée remplie débloque 1 Détachement Auxiliaire, comme une Case d'État-major du Détachement Principal.",
    cases: [
      _caseOrga("État-major", true),
      _caseOrga("État-major"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
    ],
    // Chaque Détachement Allié porte sa propre Faction (`factionAlliee`
    // sur l'instance, menu « Faction Alliée » de sa carte, affiché pour
    // toute Armée — voir js/organigramme.js) : "legio-astartes" par
    // défaut pour une Armée non Legio Titanicus (comme avant l'ajout de
    // ce menu), vide tant qu'elle n'est pas choisie pour une Armée Legio
    // Titanicus. Elle doit différer de la Faction de l'Armée
    // (etat.faction), SAUF pour les trois Factions ayant une subdivision
    // interne dans ce fichier (FACTIONS_AVEC_SOUS_IDENTITE,
    // js/organigramme.js) : à Faction égale, sa propre subdivision doit
    // alors différer de celle de l'Armée — Légion (`legionAlliee` vs
    // etat.legion, Legio Astartes), Maisonnée (`maisonneeAlliee` vs
    // etat.maisonnee, Chevaliers Questoris) ou Doctrine de Cohorte
    // (`doctrineCohorteAlliee` vs etat.doctrineCohorte, Solar Auxilia),
    // chacune comptant comme une Faction distincte. Les unités réservées
    // à une Faction ou une Légion (champs `faction`/`legion`,
    // js/unites-data.js) sont filtrées en conséquence par caseAccepte() :
    // celles de l'Armée pour tout détachement non Allié, celles propres
    // à chaque Détachement Allié pour les siens (Maisonnée/Doctrine ne
    // filtrent aujourd'hui aucune Unité, faute de champ dédié sur les
    // Unités — purement déclaratives, comme au niveau Armée).
    // L'Allégeance (Loyaliste/Renégat), elle, reste un réglage UNIQUE
    // pour toute l'Armée (menu « Allégeance » des paramètres de la
    // partie) : Principal et Alliés la partagent donc automatiquement,
    // ce qui satisfait la règle « même Allégeance » sans champ dédié.
    // Simplification assumée : les Détachements Auxiliaires débloqués
    // par une Case d'État-major alliée piochent dans le même crédit
    // partagé que ceux du Détachement Principal (voir calculerCredits())
    // sans être eux-mêmes rattachés à la Faction/Légion de cet Allié.
  },

  /* ---------- Détachement Narratif ----------
     Détachement optionnel (un seul par Armée, à côté du Détachement
     Principal habituel qui reste inchangé) pour les Armées purement
     narratives : le joueur y ajoute autant de Cases qu'il veut, chacune
     d'un Rôle Tactique choisi librement (`casesLibres`, voir MODÈLE DE
     DONNÉES), sans restriction de Faction (`factionLibre`) ni de Légion
     (`legionLibre`). Ses Unités sont entièrement exemptées de la Limite
     de Points et des quotas (`exempteLimite`) et ses Cases ne
     débloquent aucun Détachement Auxiliaire/d'Apex (`pasDeCredit`) :
     un pur bac à sable, sans le moindre impact sur le reste de
     l'Armée. */
  {
    id: "narratif",
    nom: "Détachement Narratif",
    famille: "narratif",
    factionLibre: true,
    legionLibre: true,
    exempteLimite: true,
    pasDeCredit: true,
    casesLibres: true,
    max: 1,
    texte:
      "Détachement libre pour les Armées purement narratives : ajoutez-y autant de Cases que vous voulez, chacune d'un Rôle Tactique choisi librement (État-major, Troupes, Élite, Suite…), sans restriction de Faction ni de Légion. Les Unités qui l'occupent sont entièrement exemptées de la Limite de Points de la partie et de tous les quotas (Seigneur de Guerre + Seigneur des Batailles 25 %, Alliés 50 %) ; elles ne débloquent aucun Détachement Auxiliaire ou d'Apex. Un seul par Armée.",
    cases: [],
  },

  /* ---------- Détachements Additionnels de Maisonnées de Chevaliers
     (livre d'armée Chevaliers Questoris) ----------
     À la différence des autres Détachements Additionnels ci-dessus, on
     les ajoute quand un Avantage Principal de Rang de Maisonnée précis
     est sélectionné pour une Unité (`requiertAvantage`, même mécanique
     de déblocage/grisage que requiertAllegeance — voir MODÈLE DE
     DONNÉES), plutôt que via un crédit Auxiliaire/Apex ou un seuil de
     Points. Réservés à la Faction Chevaliers Questoris. */
  {
    id: "serre-armigeres",
    nom: "Serre d'Armigères",
    famille: "additionnel",
    faction: "chevaliers-questoris",
    requiertAvantage: "preux-aspirant",
    requiertMaisonnee: "mendicus",
    texte:
      "Débloqué quand une Unité a l'Avantage Principal de Rang de Maisonnée Preux Aspirant, OU sans condition pour une Armée avec le Paradigme de Maisonnée Mendicus dont le Détachement Principal de Maisonnées de Chevaliers ou un Détachement de Seigneur des Batailles contient au moins une Figurine de Sous-type Chevalier. 4 Cases Engins de Guerre (Armigères).",
    cases: [
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
    ],
  },
  {
    id: "banniere-appui",
    nom: "Bannière d'Appui",
    famille: "additionnel",
    faction: "chevaliers-questoris",
    requiertAvantage: "preux-martial",
    avantagesAutorises: [
      "preux-martial",
      "precepteur",
      "uhlan",
      "auctellier",
      "endeuilleur",
      "preux-implacable",
      "senechal",
      "seigneur-preux",
      "arbaletrier",
      "preux-aspirant",
    ],
    texte:
      "Débloqué quand une Unité a l'Avantage Principal de Rang de Maisonnée Preux Martial. 2 Cases Seigneurs des Batailles, toutes Principales : les Unités qui les occupent ne peuvent recevoir qu'un Avantage Principal de Rang de Maisonnée.",
    cases: [
      _caseOrga("Seigneurs des Batailles", true),
      _caseOrga("Seigneurs des Batailles", true),
    ],
  },
  /* Serre d'Automates et Maisnie Roturière puisent respectivement dans
     la Liste d'Armée du Liber Mechanicum (Manipules de Combat Domitar/
     Castellax, Manipule d'Attaque Vorax, Escadron de Stratos Vultarax)
     et dans celle des Solar Auxilia (Liber Auxilia) — désormais toutes
     deux transcrites sur ce site (la Faction "chevaliers-questoris"
     elle-même reste la seule jouable dans les paramètres de la
     partie). Même mécanique que Tercio de Fer plus haut (voir sa note,
     js/organigramme-data.js) : `factionLibre` dispense caseAccepte()
     (js/organigramme.js) de la vérification de Faction, les
     `restrictions` ci-dessous restant seules juges des Unités
     acceptées par Case, et uniteAccessible() (js/unites.js,
     DETACHEMENTS_CROISES) rend ces mêmes Unités sélectionnables dans le
     menu « Unité à ajouter » tant que le Détachement correspondant est
     présent. Imperialis Militia (mentionnée par le livre en plus des
     Solar Auxilia pour Maisnie Roturière) reste elle non transcrite sur
     ce site — gap documenté, sans bloquer le Détachement puisque les
     Solar Auxilia seules couvrent déjà ses 3 Rôles Tactiques. */
  {
    id: "serre-automates",
    nom: "Serre d'Automates",
    famille: "additionnel",
    faction: "chevaliers-questoris",
    factionLibre: true,
    requiertAvantage: "precepteur",
    requiertMaisonnee: "mechanicum",
    texte:
      "Débloqué quand une Unité a l'Avantage Principal de Rang de Maisonnée Précepteur, OU sans condition pour une Armée avec le Paradigme de Maisonnée Mechanicum dont le Détachement Principal de Maisonnées de Chevaliers ou un Détachement de Seigneur des Batailles contient au moins une Figurine de Sous-type Chevalier. 1 Case Élite (Manipule Domitar), 1 Case Appui (Manipule Castellax), 1 Case Reco (Manipule Vorax), 1 Case Attaque Rapide (Escadron Stratos Vultarax) — toutes issues du Liber Mechanicum.",
    restrictions: {
      Elite: ["mech-combat-domitar"],
      Appui: ["mech-combat-castellax"],
      Reco: ["mech-attaque-vorax"],
      "Attaque Rapide": ["mech-stratos-vultarax"],
    },
    cases: [
      _caseOrga("Elite"),
      _caseOrga("Appui"),
      _caseOrga("Reco"),
      _caseOrga("Attaque Rapide"),
    ],
  },
  {
    id: "maisnie-roturiere",
    nom: "Maisnie Roturière",
    famille: "additionnel",
    faction: "chevaliers-questoris",
    factionLibre: true,
    requiertAvantage: "seigneur-preux",
    requiertMaisonnee: "imperialis",
    texte:
      "Débloqué quand une Unité a l'Avantage Principal de Rang de Maisonnée Seigneur Preux, OU sans condition pour une Armée avec le Paradigme de Maisonnée Imperialis dont le Détachement Principal de Maisonnées de Chevaliers ou un Détachement de Seigneur des Batailles contient au moins une Figurine de Sous-type Chevalier. 2 Cases Troupes, 2 Cases Appui, 2 Cases Blindés — issues des Solar Auxilia (et, non transcrite sur ce site, de l'Imperialis Militia).",
    restrictions: {
      Troupes: ["sa-ryeliers"],
      Appui: ["sa-rapier", "sa-basilisk", "sa-medusa"],
      Blindés: ["sa-leman-russ-frappe", "sa-leman-russ-assaut", "sa-malcador"],
    },
    cases: [
      _caseOrga("Troupes"),
      _caseOrga("Appui"),
      _caseOrga("Blindés"),
      _caseOrga("Troupes"),
      _caseOrga("Appui"),
      _caseOrga("Blindés"),
    ],
  },

  /* ---------- Cohortes Vagus (Journal Tactica : Battle of Tallarn) ----------
     Détachement Additionnel ouvert à toute Faction et toute Allégeance
     (`factionLibre` sans `faction`), un seul par Armée, dont les Cases
     piochent dans la Liste d'Armée du Mechanicum (`restrictions`,
     accessibles grâce à DETACHEMENTS_CROISES, js/unites.js).
     Composition confirmée par Jean : 12 Cases, toutes Principales.
     Seuls les Avantages Principaux Vagus y sont permis
     (`avantagesAutorises`) ; deux contraintes du livre ne sont PAS
     vérifiées par ce site : chaque Unité doit en recevoir un, et ce
     doit être le même pour toutes les Unités du Détachement. L'option
     « Carnage et Pandémonium » (utilisation comme Détachement Principal
     à 1500 points ou moins) n'est pas modélisée non plus. */
  {
    id: "cohortes-vagus",
    nom: "Cohortes Vagus",
    famille: "additionnel",
    factionLibre: true,
    max: 1,
    avantagesAutorises: [
      "orphelins-du-champ-de-bataille",
      "renforts-egares",
      "programmation-corrompue",
      "influence-maligne",
    ],
    texte:
      "Un seul par Armée, pour toute Faction et toute Allégeance. 12 Cases, toutes Principales : 3 Assaut Lourd (Manipules Castellax Destructor), 3 Appui (Manipules de Combat Castellax), 3 Reco (Manipules d'Attaque Vorax), 1 Engins de Guerre (Manipule de Siège Thanatar), 1 Attaque Rapide (Escadron de Stratos Vultarax), 1 Élite (Manipule de Combat Domitar) — issues du Liber Mechanicum. Chaque Unité doit recevoir un Avantage Principal Vagus, le même pour toutes les Unités du Détachement (non vérifié par ce site). Les Figurines ayant le Trait Cybernetica le remplacent par le Trait Vagus. Carnage et Pandémonium : à 1500 points ou moins, ce Détachement peut remplacer le Détachement Principal (sans Détachement Auxiliaire ni d'Apex lié, Alliés permis) ; le joueur qui l'utilise ainsi marque alors, à la Sous-phase de Victoire de chacun de ses Tours, 1 PV si au moins une Unité ennemie a perdu sa dernière Figurine (+2 si l'une d'elles avait une variante de Ligne (X)), soit 3 PV au plus par Tour (non modélisé par ce site).",
    restrictions: {
      "Assaut Lourd": ["mech-castellax-destructor"],
      Appui: ["mech-combat-castellax"],
      Reco: ["mech-attaque-vorax"],
      "Engins de Guerre": ["mech-siege-thanatar"],
      "Attaque Rapide": ["mech-stratos-vultarax"],
      Elite: ["mech-combat-domitar"],
    },
    cases: [
      _caseOrga("Assaut Lourd", true),
      _caseOrga("Assaut Lourd", true),
      _caseOrga("Assaut Lourd", true),
      _caseOrga("Appui", true),
      _caseOrga("Appui", true),
      _caseOrga("Appui", true),
      _caseOrga("Reco", true),
      _caseOrga("Reco", true),
      _caseOrga("Reco", true),
      _caseOrga("Engins de Guerre", true),
      _caseOrga("Attaque Rapide", true),
      _caseOrga("Elite", true),
    ],
  },

  /* ---------- Détachements Auxiliaires standard (p. 284) ---------- */
  {
    id: "poing-blinde",
    nom: "Poing Blindé",
    famille: "auxiliaire",
    texte:
      "Une colonne de Transports et de Transports Lourds pour motoriser l'armée.",
    deblocage: {
      caseRole: ["Quartier Général", "État-major"],
    },
    cases: [
      _caseOrga("Transports"),
      _caseOrga("Transports"),
      _caseOrga("Transports"),
      _caseOrga("Transports"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Transports Lourds"),
    ],
  },
  {
    id: "appui-tactique",
    nom: "Appui Tactique",
    famille: "auxiliaire",
    texte:
      "Des Troupes et des unités d'Appui supplémentaires pour tenir le terrain.",
    deblocage: {
      caseRole: ["Quartier Général", "État-major"],
    },
    cases: [
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
    ],
  },
  {
    id: "appui-blinde",
    nom: "Appui Blindé",
    famille: "auxiliaire",
    texte: "Des véhicules Blindés lourdement armés pour l'appui-feu.",
    deblocage: {
      caseRole: ["Quartier Général", "État-major"],
    },
    cases: [
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
    ],
  },
  {
    id: "appui-lourd",
    nom: "Appui Lourd",
    famille: "auxiliaire",
    // factionLibre (comme "seigneur-batailles" plus bas) : un Engin de
    // Guerre (Dreadnought Legiones Astartes, Armigère Chevaliers
    // Questoris…) n'est pas propre à une seule Faction — seule l'Unité
    // elle-même reste réservée à la sienne (champ `faction`, voir
    // uniteAccessible dans js/unites.js).
    factionLibre: true,
    deblocage: {
      caseRole: ["Quartier Général", "État-major"],
    },
    texte: "Un Engin de Guerre (Dreadnought, Armigère ou machine similaire).",
    cases: [_caseOrga("Engins de Guerre")],
  },
  {
    id: "pionniers-combat",
    nom: "Pionniers de Combat",
    famille: "auxiliaire",
    texte: "Des unités de Reconnaissance pour harceler et pister l'ennemi.",
    deblocage: {
      caseRole: ["Quartier Général", "État-major"],
    },
    cases: [_caseOrga("Reco"), _caseOrga("Reco")],
  },
  {
    id: "assaut-de-choc",
    nom: "Assaut de Choc",
    famille: "auxiliaire",
    texte: "Des unités d'Assaut Lourd chargées de briser les lignes ennemies.",
    deblocage: {
      caseRole: ["Quartier Général", "État-major"],
    },
    cases: [_caseOrga("Assaut Lourd"), _caseOrga("Assaut Lourd")],
  },
  {
    id: "premiere-frappe",
    nom: "Première Frappe",
    famille: "auxiliaire",
    texte:
      "Des unités d'Attaque Rapide qui frappent vite et se replient aussitôt.",
    deblocage: {
      caseRole: ["Quartier Général", "État-major"],
    },
    cases: [_caseOrga("Attaque Rapide"), _caseOrga("Attaque Rapide")],
  },
  {
    // Journal Tactica : Dropsite, « Tip of the Spear ». Débloqué par la
    // Règle Spéciale Fer de Lance (Maître de la Descente) quand cette
    // Figurine occupe une Case d'État-major du Détachement Principal —
    // le livre dit « dont le Détachement Principal comprend une
    // Figurine ayant cette Règle Spéciale », sans exiger de Case
    // précise ; `deblocage.caseRole` aligné sur la catégorie du Maître
    // de la Descente (État-major) faute d'un mécanisme de détection
    // « Figurine présente n'importe où dans le Détachement Principal »
    // pour ce type de règle dans ce fichier.
    id: "fer-de-lance-de-chute",
    nom: "Fer de Lance de Chute",
    famille: "auxiliaire",
    texte:
      "Débloqué quand un Maître de la Descente occupe une Case d'État-major du Détachement Principal. Cases de Suites : Escouade d'État-Major Prétorienne à Réacteurs uniquement. Cases d'Élite : Escouade de Vétérans d'Assaut uniquement.",
    deblocage: {
      caseRole: "État-major",
      uniteIds: ["maitre-descente"],
    },
    restrictions: {
      Suites: ["escouade-etat-major-pretorienne-reacteurs"],
      Elite: ["escouade-veterans-assaut"],
    },
    cases: [_caseOrga("Suites", true), _caseOrga("Elite"), _caseOrga("Elite")],
  },
  {
    // Journal Tactica : The Forges of Saturn, « Legiones Astartes
    // Detachments ». Débloqué quand une Unité Maître des Signaux
    // occupe une Case d'État-major (« Command Force Organisation Slot »
    // du PDF — le Maître des Signaux est catégorie "État-major" dans ce
    // fichier, pas "Quartier Général", donc caseRole aligné là-dessus
    // plutôt que sur la traduction littérale du PDF). Cases de Reco :
    // Batterie de Tarantula Legiones Astartes (`batterie-tarantula`,
    // Journal Tactica : Istvaan III, Dropsite Massacre, p. 94-95).
    id: "maelstrom-sentry-battery",
    nom: "Maelstrom Sentry Battery",
    famille: "auxiliaire",
    texte:
      "Débloqué quand un Maître des Signaux occupe une Case d'État-major. Cases d'Appui : Plates-formes d'Accélérateur Quadritube Araknae uniquement. Cases de Reco : Batteries de Tarantula uniquement.",
    deblocage: {
      caseRole: "État-major",
      uniteIds: ["maitre-signaux", "maitre-signaux-monte"],
    },
    restrictions: {
      Appui: ["araknae"],
      Reco: ["batterie-tarantula"],
    },
    cases: [
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Reco"),
      _caseOrga("Reco"),
      _caseOrga("Reco"),
    ],
  },
  {
    // Legacies of the Age of Darkness (fiche Mortificator, p. 62,
    // encart « Dreadnought Talon [Auxiliary Detachment] ») — traduction
    // « Griffe de Dreadnoughts » déjà établie dans js/regles-data.js
    // (Règle Spéciale du même nom, transcrite lors d'une session
    // antérieure mais jamais câblée ici jusqu'à présent). Débloqué par
    // un Mortificator OU un Mortificator en Armure Terminator occupant
    // une Case d'État-major (les deux Unités sont catégorie État-major
    // dans ce fichier).
    id: "griffe-de-dreadnoughts",
    nom: "Griffe de Dreadnoughts",
    famille: "auxiliaire",
    texte:
      "Débloqué quand un Mortificator ou un Mortificator en Armure Terminator occupe une Case d'État-major. Les Cases d'Engins de Guerre de ce Détachement ne peuvent servir qu'à sélectionner des Unités de Dreadnought Contemptor.",
    deblocage: {
      caseRole: "État-major",
      uniteIds: ["mortificator", "mortificator-terminator"],
    },
    restrictions: {
      "Engins de Guerre": ["dreadnought-contemptor"],
    },
    cases: [
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
      _caseOrga("Engins de Guerre"),
    ],
  },

  /* ---------- Détachements Auxiliaires des Solar Auxilia (Liber
     Auxilia, p. 18-19) : chacun débloqué par une Section d'État-major
     précise occupant une Case d'État-major, à la place des options
     standard ci-dessus — même mécanique que Cadre de Vétérans/Demi-
     compagnie Reco plus haut. `faction` explicite par clarté, bien que
     les Unités de `deblocage.uniteIds` soient déjà propres aux Solar
     Auxilia. ---------- */
  {
    id: "tercio-veletaris",
    nom: "Tercio Veletaris",
    famille: "auxiliaire",
    faction: "solar-auxilia",
    texte:
      "Débloqué quand une Section d'État-major Veletaris occupe une Case d'État-major. Cases d'Élite : Sections d'Assaut ou d'Avant-garde Veletaris uniquement. Cases d'Appui : Escadrons d'Hermes Veletaris uniquement. Toutes les Figurines des Unités placées dans ce Détachement gagnent le Trait Tercio Véletaris.",
    traitAccorde: "Tercio Véletaris",
    deblocage: {
      caseRole: "État-major",
      uniteIds: ["sa-etat-major-veletaris"],
    },
    restrictions: {
      Elite: ["sa-assaut-veletaris", "sa-avant-garde-veletaris"],
      Appui: ["sa-hermes-veletaris"],
    },
    cases: [
      _caseOrga("Elite", true),
      _caseOrga("Elite"),
      _caseOrga("Appui"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Transports Lourds"),
    ],
  },
  {
    id: "tercio-infanterie",
    nom: "Tercio d'Infanterie",
    famille: "auxiliaire",
    faction: "solar-auxilia",
    texte:
      "Débloqué quand une Section d'État-major de Ligne occupe une Case d'État-major. Cases de Troupes : Sections de Ryeliers uniquement. Cases de Reco : Escadrons de Sentinelles Légères Hermes uniquement. Toutes les Figurines des Unités placées dans ce Détachement gagnent le Trait Tercio d'Infanterie.",
    traitAccorde: "Tercio d'Infanterie",
    deblocage: { caseRole: "État-major", uniteIds: ["sa-etat-major-ligne"] },
    restrictions: {
      Troupes: ["sa-ryeliers"],
      Reco: ["sa-sentinelles-legeres-hermes"],
    },
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Reco"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Transports Lourds"),
    ],
  },
  {
    id: "tercio-artillerie",
    nom: "Tercio d'Artillerie",
    famille: "auxiliaire",
    faction: "solar-auxilia",
    texte:
      "Débloqué quand une Section d'État-major Artillerie occupe une Case d'État-major. Cases d'Appui : Sections de Rapier, Chars d'Artillerie Basilisk ou Chars d'Artillerie Medusa uniquement. Toutes les Figurines des Unités placées dans ce Détachement gagnent le Trait Tercio d'Artillerie.",
    traitAccorde: "Tercio d'Artillerie",
    deblocage: {
      caseRole: "État-major",
      uniteIds: ["sa-etat-major-artillerie"],
    },
    restrictions: {
      Appui: ["sa-rapier", "sa-basilisk", "sa-medusa"],
    },
    cases: [_caseOrga("Appui"), _caseOrga("Appui"), _caseOrga("Appui")],
  },
  {
    id: "tercio-eclaireurs",
    nom: "Tercio d'Éclaireurs",
    famille: "auxiliaire",
    faction: "solar-auxilia",
    texte:
      "Débloqué quand une Section d'État-major Hermes occupe une Case d'État-major. Cases de Reco : Escadrons de Sentinelles Légères Hermes uniquement. Cases d'Engin de Guerre : Escadrons de Sentinelles Lourdes Aethon uniquement. Toutes les Figurines des Unités placées dans ce Détachement gagnent le Trait Tercio d'Éclaireurs.",
    traitAccorde: "Tercio d'Éclaireurs",
    deblocage: { caseRole: "État-major", uniteIds: ["sa-etat-major-hermes"] },
    restrictions: {
      Reco: ["sa-sentinelles-legeres-hermes"],
      "Engins de Guerre": ["sa-sentinelles-aethon"],
    },
    cases: [
      _caseOrga("Reco"),
      _caseOrga("Reco"),
      _caseOrga("Engins de Guerre"),
    ],
  },
  {
    id: "tercio-blinde",
    nom: "Tercio Blindé",
    famille: "auxiliaire",
    faction: "solar-auxilia",
    texte:
      "Débloqué quand une Section d'État-major Blindé occupe une Case d'État-major. Cases de Blindés : Chars de Frappe Leman Russ, Chars d'Assaut Leman Russ ou Chars Lourds Malcador uniquement. Toutes les Figurines des Unités placées dans ce Détachement gagnent le Trait Tercio Blindé.",
    traitAccorde: "Tercio Blindé",
    deblocage: { caseRole: "État-major", uniteIds: ["sa-etat-major-blinde"] },
    restrictions: {
      Blindés: ["sa-leman-russ-frappe", "sa-leman-russ-assaut", "sa-malcador"],
    },
    cases: [_caseOrga("Blindés"), _caseOrga("Blindés"), _caseOrga("Blindés")],
  },
  /* Tercio de Fer (Doctrine de Cohorte de Fer, Liber Auxilia p. 16) :
     à la différence des 5 Tercios ci-dessus, débloqué directement par
     le choix de la Doctrine (`requiertDoctrineCohorte`), pas par une
     Section d'État-major occupant une Case d'État-major — aucun champ
     `deblocage` ici. Ses Cases accueillent des Unités du Liber
     Mechanicum (Faction "mechanicum") au lieu des Unités Solar Auxilia
     habituelles : `factionLibre: true` dispense donc ce Détachement de
     la vérification de Faction faite par caseAccepte() (js/
     organigramme.js), les 4 ids listés dans `restrictions` ci-dessous
     restant seuls juges des Unités acceptées sur chacune de ses Cases —
     comportement voulu par le livre (« Cela prend le pas sur les
     restrictions habituelles de Liste d'Armée d'origine »). `faction:
     "solar-auxilia"` reste posé À CÔTÉ de `factionLibre` : ce dernier
     ne dispense que caseAccepte() (placement des 4 Unités Mechanicum),
     pas typeDisponiblePourFaction() (visibilité du Détachement lui-même
     dans le panneau « Ajouter un détachement ») — sans `faction`, ce
     Détachement apparaîtrait grisé pour TOUTE Faction plutôt que
     masqué hors Solar Auxilia (voir typeDisponiblePourFaction, js/
     organigramme.js). Un complément dans uniteAccessible() (js/
     unites.js) rend ces mêmes 4 Unités sélectionnables dans le menu
     « Unité à ajouter » d'une Armée Solar Auxilia dès que ce
     Détachement est présent (sinon bloquées comme toute Unité
     Mechanicum hors Détachement Allié).
     Non modélisé sur ce site (gaps documentés plutôt qu'approximés) :
     - la Figurine placée devrait remplacer son propre Trait de Faction
       ([Mechanicum]/Cybernetica/Reductor) par le Trait de Faction
       « Tercio de Fer » — `traitAccorde` ci-dessous ne fait qu'AJOUTER
       ce Trait sur la fiche récap (même mécanique que les 5 autres
       Tercios), sans retirer le Trait d'origine ;
     - la Règle Spéciale qui autorise une Unité mêlant au moins une
       Figurine Technoprêtre et au moins une Figurine de Type Automate
       à Contrôler/Contester des Objectifs suppose une Unité composée à
       partir de DEUX fiches différentes : ce fichier ne modélise que
       des Unités autonomes à fiche unique (voir MODÈLE DE DONNÉES,
       js/unites-data.js) — aucune Unité de ce type n'est proposée. */
  {
    id: "tercio-de-fer",
    nom: "Tercio de Fer",
    famille: "auxiliaire",
    faction: "solar-auxilia",
    factionLibre: true,
    requiertDoctrineCohorte: "fer",
    texte:
      "Débloqué par la Doctrine de Cohorte de Fer (aucune Case d'État-major requise). Cases d'Assaut Lourd : Manipules Castellax Destructor uniquement. Cases de Troupes : Technoprêtres uniquement. Cases d'Appui : Manipules de Combat Castellax ou Cohortes Thallax uniquement (Liber Mechanicum). Toutes les Figurines des Unités placées dans ce Détachement gagnent le Trait Tercio de Fer.",
    traitAccorde: "Tercio de Fer",
    restrictions: {
      "Assaut Lourd": ["mech-castellax-destructor"],
      Troupes: ["mech-technopretre"],
      Appui: ["mech-combat-castellax", "mech-cohorte-thallax"],
    },
    cases: [
      _caseOrga("Assaut Lourd"),
      _caseOrga("Troupes"),
      _caseOrga("Appui"),
    ],
  },
  /* Tercio Hilote (Journal Tactica : Prospero Burns, Doctrine de
     Cohorte Oblitum) : un par Tercio Veletaris de l'Armée, sans Case
     d'État-major à remplir (`parTypeDetachement`), lié au même Parent
     que ce Tercio Veletaris. Ses Cases puisent dans la Liste d'Armée de
     l'Imperialis Militia (`factionLibre`, même mécanique que Tercio de
     Fer) — Liste NON transcrite sur ce site : les ids de `restrictions`
     ci-dessous sont réservés pour ces futures Unités (Cadre de Maîtres
     de Discipline, Troupes d'Infanterie/de Levée, Militia Medicae,
     Troupes d'Appui Feu), aucune Case n'acceptant donc d'Unité tant
     qu'elles n'existent pas. `pasDeCredit` : ses Unités de
     Commandement ne débloquent aucun Détachement Auxiliaire
     supplémentaire. Non modélisé (gap documenté) : les Figurines y
     remplacent le Trait Imperialis Militia par le Trait de Faction
     Solar Auxilia. */
  {
    id: "tercio-hilote",
    nom: "Tercio Hilote",
    famille: "auxiliaire",
    faction: "solar-auxilia",
    factionLibre: true,
    requiertDoctrineCohorte: "oblitum",
    parTypeDetachement: "tercio-veletaris",
    pasDeCredit: true,
    texte:
      "Doctrine de Cohorte Oblitum : un par Tercio Veletaris de l'Armée, sans Case d'État-major requise, lié au même Détachement que ce Tercio Veletaris. Case d'État-major : Cadre de Maîtres de Discipline uniquement. Cases de Troupes : Troupes d'Infanterie ou de Levée uniquement. Case d'Appui : Militia Medicae ou Troupes d'Appui Feu uniquement — toutes issues de la Liste d'Armée de l'Imperialis Militia (non transcrite sur ce site). Les Figurines y remplacent le Trait Imperialis Militia par le Trait de Faction Solar Auxilia ; ses Unités de Commandement ne débloquent aucun Détachement Auxiliaire supplémentaire.",
    restrictions: {
      "État-major": ["mil-cadre-maitres-discipline"],
      Troupes: ["mil-troupe-infanterie", "mil-troupe-levee"],
      Appui: ["mil-militia-medicae", "mil-troupe-appui-feu"],
    },
    cases: [
      _caseOrga("État-major", true),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Appui"),
    ],
  },
  /* Détachement Antemasque (Journal Tactica : The Battle for the Signus
     Cluster, Doctrine de Cohorte Sublime) : même mécanique que Tercio
     Hilote ci-dessus — un par Tercio d'Infanterie, sans Case
     d'État-major à remplir, lié au même Parent. Ses Cases n'acceptent
     que des Unités de la Liste d'Armée des Démons de Slaanesh (sous-
     faction "daemons-ruinstorm", voir js/unites-data.js) du Rôle
     Tactique correspondant — accessibles grâce à DETACHEMENTS_CROISES,
     js/unites.js. `pasDeCredit` : son Unité de Commandement ne débloque
     aucun Détachement supplémentaire. */
  {
    id: "antemasque",
    nom: "Détachement Antemasque",
    famille: "auxiliaire",
    faction: "solar-auxilia",
    factionLibre: true,
    requiertDoctrineCohorte: "sublime",
    parTypeDetachement: "tercio-infanterie",
    pasDeCredit: true,
    texte:
      "Doctrine de Cohorte Sublime : un par Tercio d'Infanterie de l'Armée, sans Case d'État-major requise, lié au même Détachement que ce Tercio d'Infanterie. Toutes ses Cases ne peuvent accueillir que des Unités de la Liste d'Armée des Démons de Slaanesh ; son Unité de Commandement ne débloque aucun Détachement supplémentaire.",
    restrictions: {
      "État-major": ["slaanesh-heraut"],
      Troupes: ["slaanesh-demonettes"],
      "Attaque Rapide": ["slaanesh-chasseresses"],
      "Assaut Lourd": ["slaanesh-betes"],
    },
    cases: [
      _caseOrga("État-major", true),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Assaut Lourd"),
    ],
  },

  /* ---------- Détachements Auxiliaires des Taghmata du Mechanicum
     (Liber Mechanicum, p. 16) : accessibles à tout Détachement
     Principal, Allié ou de Seigneur des Batailles de la Liste
     d'Armée des Taghmata du Mechanicum, débloqués quand un des trois
     choix d'État-major (Magos, Magos sur Abéant, Arcuitor Magisterium)
     occupe une Case d'État-major. « Cohorte du Taghmata » : composition
     exacte incertaine sur le scan fourni (icônes peu lisibles) — 4
     Cases d'Appui retenues par défaut, à vérifier contre le livre.
     ---------- */
  {
    id: "cohorte-du-taghmata",
    nom: "Cohorte du Taghmata",
    famille: "auxiliaire",
    faction: "mechanicum",
    texte:
      "Débloqué quand un Magos, un Magos sur Abéant ou un Arcuitor Magisterium occupe une Case d'État-major.",
    deblocage: {
      caseRole: "État-major",
      uniteIds: [
        "mech-magos",
        "mech-magos-abeant",
        "mech-arcuitor-magisterium",
      ],
    },
    cases: [
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
    ],
  },
  {
    id: "cadre-apprentis",
    nom: "Cadre d'Apprentis",
    famille: "auxiliaire",
    faction: "mechanicum",
    texte:
      "Débloqué quand un Magos, un Magos sur Abéant ou un Arcuitor Magisterium occupe une Case d'État-major. Cases de Troupes : Unités de Technoprêtre uniquement.",
    deblocage: {
      caseRole: "État-major",
      uniteIds: [
        "mech-magos",
        "mech-magos-abeant",
        "mech-arcuitor-magisterium",
      ],
    },
    restrictions: { Troupes: ["mech-technopretre"] },
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
    ],
  },

  /* ---------- Détachements de la Legio Custodes (livre d'armée) :
     `faction` posé par cohérence avec Tercio de Fer/Cohorte du
     Taghmata ci-dessus (sinon repli implicite sur "legio-astartes" via
     factionCroisadeParDefaut(), js/organigramme.js). Faction encore
     désactivée dans FACTIONS (js/organigramme.js) faute d'unités
     transcrites : ces types restent invisibles tant qu'elle n'est pas
     activée, ajoutés par anticipation. Pas de `deblocage`/
     `restrictions` faute de texte de règle fourni pour ces
     Détachements — à compléter si besoin. ---------- */
  {
    id: "convocation-moritoi",
    nom: "Convocation de Moritoi",
    famille: "apex",
    faction: "legio-custodes",
    texte: "Des Engins de Guerre de la Legio Custodes.",
    cases: [_caseOrga("Engins de Guerre", true), _caseOrga("Engins de Guerre")],
  },
  {
    id: "convocation-hykanatoi",
    nom: "Convocation d'Hykanatoi",
    famille: "auxiliaire",
    faction: "legio-custodes",
    texte: "Des Troupes et un Transport Lourd supplémentaires.",
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Transports Lourds"),
    ],
  },
  {
    id: "convocation-tharanatoi",
    nom: "Convocation de Tharanatoi",
    famille: "auxiliaire",
    faction: "legio-custodes",
    texte: "Des unités d'Assaut Lourd supplémentaires.",
    cases: [_caseOrga("Assaut Lourd", true), _caseOrga("Assaut Lourd")],
  },
  {
    id: "convocation-euphoroi",
    nom: "Convocation d'Euphoroi",
    famille: "auxiliaire",
    faction: "legio-custodes",
    texte: "Des unités de Reco supplémentaires.",
    cases: [_caseOrga("Reco", true), _caseOrga("Reco")],
  },
  {
    id: "convocation-cataphractoi",
    nom: "Convocation de Cataphractoi",
    famille: "auxiliaire",
    faction: "legio-custodes",
    texte:
      "Des unités d'Attaque Rapide, un Transport Lourd et un Blindé supplémentaires.",
    cases: [
      _caseOrga("Attaque Rapide", true),
      _caseOrga("Transports Lourds"),
      _caseOrga("Blindés"),
    ],
  },

  /* ---------- Détachements d'Apex (p. 284) ----------
     1 par Case de Quartier Général remplie (à la place d'un
     Détachement Auxiliaire, jamais les deux — p. 283). */
  {
    id: "escorte-combat",
    nom: "Escorte de Combat",
    famille: "apex",
    texte:
      "Des unités de Suite : les gardes du corps des officiers de l'armée.",
    cases: [
      _caseOrga("Suites", true),
      _caseOrga("Suites"),
      _caseOrga("Suites"),
    ],
  },
  {
    id: "cadre-officiers",
    nom: "Cadre d'Officiers",
    famille: "apex",
    texte:
      "Des officiers supplémentaires (Quartier Général). Chaque Case de Quartier Général remplie dans ce détachement débloque à son tour 1 Détachement Auxiliaire ou d'Apex.",
    cases: [_caseOrga("Quartier Général", true), _caseOrga("Quartier Général")],
  },
  {
    id: "avant-garde",
    nom: "Avant-garde d'Armée",
    famille: "apex",
    texte: "Des unités d'Élite, les guerriers les plus redoutables de l'armée.",
    cases: [_caseOrga("Elite", true), _caseOrga("Elite"), _caseOrga("Elite")],
  },
  {
    // Journal Tactica : The Forges of Saturn, « Legiones Astartes
    // Detachments ». Le livre exige qu'à la sélection de ce Détachement,
    // le joueur choisisse un des trois mots « Saturnine »/
    // « Cataphractii »/« Tartaros », et que les Cases de Suites/Assaut
    // Lourd n'acceptent ensuite que les Unités dont le NOM contient ce
    // mot — mécanisme dynamique de filtrage par sous-chaîne de nom,
    // sans équivalent dans ce fichier (le champ `restrictions` existant
    // ne modélise qu'une liste fixe d'ids, jamais un choix du joueur
    // fait au moment de la sélection du Détachement) : non câblé
    // mécaniquement, gap documenté ici plutôt qu'une approximation
    // trompeuse (ex : autoriser toutes les Unités des trois familles à
    // la fois irait à l'encontre du texte du livre). Composition
    // (2 Assaut Lourd, 1 Suite, 1 Engin de Guerre) confirmée par le
    // proprio (2026-08-02), corrigeant une première lecture des icônes
    // qui avait retenu 2 Suites/2 Assaut Lourd sans Engin de Guerre.
    id: "linebreaker-echelon",
    nom: "Linebreaker Echelon",
    famille: "apex",
    texte:
      "À la sélection de ce Détachement, choisir un des mots suivants : « Saturnine », « Cataphractii » ou « Tartaros ». Les Cases de Suites et d'Assaut Lourd de ce Détachement ne peuvent accueillir que des Unités dont le nom contient le mot choisi (restriction non appliquée mécaniquement par ce site — à vérifier soi-même).",
    cases: [
      _caseOrga("Assaut Lourd", true),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Suites"),
      _caseOrga("Engins de Guerre"),
    ],
  },
  /* Journal Tactica : Battle of Tallarn, pack de missions Armoured
     Spearhead (voir pages/missions.html#armoured-spearhead). Le livre
     le réserve aux Missions Armoured Spearhead, ouvert à toute Faction
     et toute Allégeance — condition de mission non modélisée sur ce
     site (comme les Détachements Principaux Zone Mortalis plus haut).
     Composition confirmée par Jean : 3 Cases Blindés, toutes
     Principales. Seuls les Avantages Principaux Armoured Spearhead y
     sont permis (`avantagesAutorises`). */
  {
    id: "escadron-commandement-blinde",
    nom: "Escadron de Commandement Blindé",
    famille: "apex",
    texte:
      "Réservé en principe aux Missions Armoured Spearhead (non vérifié par ce site), pour toute Faction et toute Allégeance. Toutes les Cases de ce Détachement ne peuvent recevoir que les Avantages Principaux Armoured Spearhead (Systèmes Durcis, Stabilisateurs à Toile Suspensive).",
    avantagesAutorises: ["systemes-durcis", "stabilisateurs-toile-suspensive"],
    cases: [
      _caseOrga("Blindés", true),
      _caseOrga("Blindés", true),
      _caseOrga("Blindés", true),
    ],
  },
  /* Premier Détachement d'Apex réservé à une Légion sur le site.
     Composition confirmée par Jean : 4 Cases (Troupes principale ×2,
     Elite ×2), sans restriction d'unité. Condition de sélection du
     livre : Allégeance Renégate (menu Allégeance des paramètres de la
     partie, voir etat.allegeance) ET au moins 1
     Avantage Principal Vrais Croyants choisi sur une Case de l'Armée
     — vérifiée par `requiertAllegeance`/`requiertAvantage`
     (disponibilite()/validerArmee(), js/organigramme.js). */
  {
    id: "conclave-exalte",
    nom: "Conclave Exalté",
    famille: "apex",
    texte:
      "Les Word Bearers vénèrent ceux qui sont bénis des puissances du Warp, et dont les officiers supérieurs s'entourent sur le terrain. Réservé aux Armées d'Allégeance Renégate dont le Détachement Principal est Word Bearers ; le seul Avantage Principal sélectionnable pour les Cases de ce Détachement est Vrais Croyants.",
    requiertAllegeance: "renegat",
    avantagesAutorises: ["vrais-croyants"],
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes", true),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
    ],
    legion: "XVII",
  },

  /* ---------- Détachements d'Apex de Mechanicum (Liber Mechanicum,
     p. 42-49) : un par Techno-arcane, accessibles au Détachement
     Principal/Allié/Seigneur des Batailles de Mechanicum. Toutes les
     Cases sont Principales sauf indication contraire. ---------- */
  {
    id: "le-coeur-du-pouvoir",
    nom: "Le Cœur du Pouvoir",
    famille: "apex",
    faction: "mechanicum",
    requiertTechnoArcane: "archimandrite",
    texte:
      "Détachement d'Apex réservé au Techno-arcane Archimandrite. L'Engrangue d'Autorité accorde un bonus de Commandement et Sang-froid à toute Figurine nantie de ce Bénéfice d'Arcane.",
    cases: [
      _caseOrga("Quartier Général", true),
      _caseOrga("Quartier Général"),
      _caseOrga("Quartier Général"),
    ],
  },
  {
    id: "manipule-de-commandement",
    nom: "Manipule de Commandement",
    famille: "apex",
    faction: "mechanicum",
    requiertTechnoArcane: "cybernetica",
    texte:
      "Détachement d'Apex réservé au Techno-arcane Cybernetica. Le Deus Machina accorde des bonus à toute Figurine d'Automate contrôlée.",
    cases: [
      _caseOrga("Appui", true),
      _caseOrga("Elite", true),
      _caseOrga("Engins de Guerre", true),
    ],
  },
  {
    id: "la-panoplie-de-cruaute",
    nom: "La Panoplie de Cruauté",
    famille: "apex",
    faction: "mechanicum",
    requiertTechnoArcane: "lacrymaerta",
    texte:
      "Détachement d'Apex réservé au Techno-arcane Lacrymaerta. Une Servitude Sans Fin accorde un accès à la Règle Spéciale Guerrier-artisan (X).",
    cases: [
      _caseOrga("Assaut Lourd", true),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
    ],
  },
  {
    id: "l-ost-de-destruction",
    nom: "L'Ost de Destruction",
    famille: "apex",
    faction: "mechanicum",
    requiertTechnoArcane: "myrmidax",
    texte:
      "Détachement d'Apex réservé au Techno-arcane Myrmidax. La Force des Âges accorde +1 PV et des Règles Spéciales à toute Figurine nantie de ce Bénéfice d'Arcane. Seule la Case d'Élite marquée est Case Principale.",
    cases: [
      _caseOrga("Elite", true),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
    ],
  },
  {
    id: "cohorte-de-commandement-thallax",
    nom: "Cohorte de Commandement Thallax",
    famille: "apex",
    faction: "mechanicum",
    requiertTechnoArcane: "reductor",
    texte:
      "Détachement d'Apex réservé au Techno-arcane Reductor. Brise-muralles accorde un modifieur aux attaques de Tir et Combat des Unités comportant une Figurine nantie de ce Bénéfice d'Arcane.",
    cases: [_caseOrga("Appui", true), _caseOrga("Appui"), _caseOrga("Appui")],
  },
  {
    id: "supplice-du-jugement",
    nom: "Supplice du Jugement",
    famille: "apex",
    faction: "mechanicum",
    requiertTechnoArcane: "malagra",
    texte:
      "Détachement d'Apex réservé au Techno-arcane Malagra. Armée Implacablement Soustraite accorde une Fortification supplémentaire aux Unités. Aucune Case n'est marquée Principale : ce Détachement ne débloque pas d'Avantage Principal.",
    cases: [_caseOrga("Appui"), _caseOrga("Appui"), _caseOrga("Appui")],
  },
  {
    id: "phalange-de-fer",
    nom: "Phalange de Fer",
    famille: "apex",
    faction: "mechanicum",
    requiertTechnoArcane: "macrotek",
    texte:
      "Détachement d'Apex réservé au Techno-arcane Macrotek. Protecteur de Fer accorde un modifieur de Sauvegarde à toute Figurine de Type Véhicule accompagnée d'une Figurine nantie de ce Bénéfice d'Arcane.",
    cases: [_caseOrga("Appui", true), _caseOrga("Appui"), _caseOrga("Appui")],
  },

  /* ---------- Détachements Auxiliaires des Legiones Astartes
     (livre d'armée) : débloqués par une unité PRÉCISE occupant une
     case donnée, « à la place des options disponibles dans
     l'Organigramme de Force de Croisade ». ---------- */
  {
    id: "cadre-veterans",
    nom: "Cadre de Vétérans",
    famille: "auxiliaire",
    texte:
      "Débloqué quand un Champion de Légion — à pied, à Réacteurs, Monté (Motard / Motojet Scimitar) ou en Armure Terminator — occupe une Case d'État-major (à la place d'un Détachement Auxiliaire standard).",
    // « Champion sur Scimitar » et « Champion de Légion en Armure
    // Terminator » (js/unites-data.js) comptent tous deux comme une
    // Unité de Champion de Légion pour ce déblocage (voir leur note).
    deblocage: {
      caseRole: "État-major",
      uniteIds: [
        "champion",
        "champion-monte",
        "champion-armure-terminator",
        "champion-reacteurs",
      ],
    },
    cases: [
      _caseOrga("Suites"),
      _caseOrga("Elite"),
      _caseOrga("Transports Lourds"),
    ],
  },
  {
    id: "demi-compagnie-reco",
    nom: "Demi-compagnie Reco",
    famille: "auxiliaire",
    texte:
      "Débloqué quand un Vigilator occupe une Case d'État-major. Les Cases de Reco ne peuvent accueillir que des Escouades de Reconnaissance.",
    deblocage: { caseRole: "État-major", uniteIds: ["vigilator"] },
    restrictions: { Reco: ["escouade-reconnaissance"] },
    cases: [
      _caseOrga("Reco", true),
      _caseOrga("Reco"),
      _caseOrga("Reco"),
      _caseOrga("Attaque Rapide"),
    ],
  },
  {
    id: "batterie-orage",
    nom: "Batterie Orage",
    famille: "auxiliaire",
    texte:
      "Débloqué quand un Briseur de Siège occupe une Case d'État-major. Cases d'Appui : Batteries de Rapier uniquement ; Cases de Blindés : Bombardes Arquitor ou Chars de Siège Vindicator uniquement.",
    deblocage: {
      caseRole: "État-major",
      uniteIds: ["briseur-siege", "briseur-siege-terminator"],
    },
    restrictions: {
      Appui: ["batterie-rapier"],
      Blindés: ["arquitor", "vindicator"],
    },
    cases: [
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
    ],
  },
  {
    id: "manifestation-demoniaque",
    nom: "Manifestation Démoniaque",
    famille: "auxiliaire",
    // factionLibre (comme "tercio-de-fer" plus haut) : ses Cases
    // d'Assaut Lourd accueillent des Unités de la Faction "daemons-
    // ruinstorm" (Liste d'Armée des Démons de la Tempête de la Ruine)
    // au lieu des Unités Legio Astartes habituelles. `faction` posé à
    // côté (comme Tercio de Fer) : Détachement masqué hors Legio
    // Astartes (et des deux Factions qui en réutilisent la Liste
    // d'Armée, voir typeDisponiblePourFaction, js/organigramme.js).
    // Ces Brutes n'entrent dans l'Armée QUE par ce Détachement (voir
    // DETACHEMENTS_CROISES, js/unites.js) : aucun autre Détachement
    // Legio Astartes ne les accepte (vérification de Faction de
    // caseAccepte()).
    faction: "legio-astartes",
    factionLibre: true,
    texte:
      "Débloqué quand un Ésotériste d'Allégeance Renégate occupe une Case d'État-major, ou sans limite si Erebus (Émissaire du Chaos) fait partie du Détachement Principal. Les Cases d'Assaut Lourd n'acceptent que des Brutes Démoniaques de la Tempête de la Ruine.",
    deblocage: {
      caseRole: "État-major",
      uniteIds: ["esoteriste"],
      allegeance: "renegat",
      // Erebus (Word Bearers) : voir debloqueursDisponibles,
      // js/organigramme.js.
      sansLimiteSiRegle: "Émissaire du Chaos",
    },
    restrictions: { "Assaut Lourd": ["ruinstorm-brutes"] },
    cases: [
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
    ],
  },
  /* Incursion Éthérique (Journal Tactica : Prospero Burns, traduction
     maison, « Traitor Legion Auxiliary Detachment ») : même mécanique
     que Manifestation Démoniaque ci-dessus, ouvert à TOUTE Légion
     d'Allégeance Renégate (pas de `legion`). Ses Cases n'acceptent que des Unités dont les
     Figurines ont le Trait Tzeentch (Démons de Tzeentch, Faction
     "daemons-ruinstorm", voir js/unites-data.js) — ici les seules
     Unités Tzeentch de chaque Rôle Tactique concerné. Accessibles
     grâce à DETACHEMENTS_CROISES, js/unites.js. */
  {
    id: "incursion-etherique",
    nom: "Incursion Éthérique",
    famille: "auxiliaire",
    faction: "legio-astartes",
    factionLibre: true,
    texte:
      "Légions d'Allégeance Renégate uniquement. Débloqué quand un Ésotériste ou un Sorcier de Prospero d'Allégeance Renégate occupe une Case d'État-major, à la place des options du Diagramme de Croisade. Ses Cases n'acceptent que des Unités composées de Figurines ayant le Trait Tzeentch (Démons de Tzeentch).",
    deblocage: {
      caseRole: "État-major",
      uniteIds: ["esoteriste", "sorcier-de-prospero"],
      allegeance: "renegat",
    },
    restrictions: {
      "État-major": ["tzeentch-heraut"],
      Troupes: ["tzeentch-horreurs"],
      Appui: ["tzeentch-incendiaires"],
      "Attaque Rapide": ["tzeentch-hurleurs"],
    },
    cases: [
      _caseOrga("État-major"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Appui"),
      _caseOrga("Attaque Rapide"),
    ],
  },
  /* Ost Extatique (Journal Tactica : The Battle for the Signus Cluster,
     traduction maison, « Traitor Legion Auxiliary Detachment ») : même
     mécanique que Manifestation Démoniaque/Incursion Éthérique, ouvert
     à TOUTE Légion d'Allégeance Renégate (pas de `legion`). Ses Cases
     n'acceptent que des Unités dont les Figurines ont le Trait Slaanesh
     (Démons de Slaanesh, Faction "daemons-ruinstorm", voir
     js/unites-data.js). Accessibles grâce à DETACHEMENTS_CROISES,
     js/unites.js. */
  {
    id: "ost-extatique",
    nom: "Ost Extatique",
    famille: "auxiliaire",
    faction: "legio-astartes",
    factionLibre: true,
    texte:
      "Légions d'Allégeance Renégate uniquement. Débloqué quand un Ésotériste d'Allégeance Renégate occupe une Case d'État-major, à la place des options du Diagramme de Croisade. Ses Cases n'acceptent que des Unités composées de Figurines ayant le Trait Slaanesh (Démons de Slaanesh).",
    deblocage: {
      caseRole: "État-major",
      uniteIds: ["esoteriste"],
      allegeance: "renegat",
    },
    restrictions: {
      "État-major": ["slaanesh-heraut"],
      Troupes: ["slaanesh-demonettes"],
      "Assaut Lourd": ["slaanesh-betes"],
      "Attaque Rapide": ["slaanesh-chasseresses"],
    },
    cases: [
      _caseOrga("État-major"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Attaque Rapide"),
    ],
  },
  /* NOTE (hypothèse de transcription) : sur les photos du livre, le
     texte de déblocage du Cénacle et de la Délégation est hors
     cadrage ; seules leurs restrictions sont lisibles. Comme le
     Techmarine et l'Apothicaire sont des unités d'APPUI dans le
     livre d'armée, on les débloque ici par une unité occupant une
     Case d'Appui (même mécanique « à la place des options »). À
     corriger si le livre dit autre chose. */
  {
    id: "cenacle-techmarines",
    nom: "Cénacle de Techmarines",
    famille: "auxiliaire",
    texte:
      "Débloqué quand un Quartier Général ou un État-major est occupé. Les Cases d'Appui de ce détachement ne peuvent accueillir que des Techmarines.",
    deblocage: { caseRole: ["Quartier Général", "État-major"] },
    restrictions: { Appui: ["techmarine"] },
    cases: [
      _caseOrga("Appui", true),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
    ],
  },
  {
    id: "delegation-apothecarion",
    nom: "Délégation de l'Apothecarion",
    famille: "auxiliaire",
    texte:
      "Débloqué quand un Quartier Général ou un État-major est occupé. Les Cases d'Appui de ce détachement ne peuvent accueillir que des Apothicaires.",
    deblocage: { caseRole: ["Quartier Général", "État-major"] },
    restrictions: { Appui: ["apothicaire"] },
    cases: [
      _caseOrga("Appui", true),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
    ],
  },

  /* ---------- Détachements Auxiliaires réservés à une Légion
     (Arsenal de chaque Légion, voir js/unites-data.js) : masqués tant
     que la Légion correspondante n'est pas choisie (champ `legion`,
     voir la note du modèle de données plus haut). ---------- */
  {
    id: "ost-revelation",
    nom: "Ost de la Révélation",
    famille: "auxiliaire",
    texte:
      "Les Cases de Troupes de ce Détachement ne peuvent accueillir que des Escouades d'Assaut. Les Cases d'Élite ne peuvent accueillir que des Cohortes Éoclastes ou des Escouades de Vétérans d'Assaut.",
    restrictions: {
      Troupes: ["escouade-assaut"],
      Elite: ["cohorte-eoclaste", "escouade-veterans-assaut"],
    },
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
    ],
    legion: "IX",
  },
  {
    id: "cadre-decapitation",
    nom: "Cadre de Décapitation",
    famille: "auxiliaire",
    texte:
      "Les Cases de Reco de ce Détachement ne peuvent accueillir que des Escouades de Reconnaissance. Les Cases d'Élite ne peuvent accueillir que des Escouades de Vétérans d'Assaut ou de Furies Noires.",
    restrictions: {
      Reco: ["escouade-reconnaissance"],
      Elite: ["escouade-veterans-assaut", "escouade-furies-noires"],
    },
    cases: [
      _caseOrga("Reco"),
      _caseOrga("Reco"),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
    ],
    legion: "XIX",
  },
  {
    // NOTE (hypothèse de transcription) : le livre ne restreint
    // explicitement que les 2 Cases de Blindé (Predator/Vindicator).
    // Les 2 Cases de Troupes, sans restriction indiquée sur la photo,
    // sont une supposition raisonnable à partir des icônes — à
    // corriger si le livre dit autre chose.
    id: "cenacle-immolation",
    nom: "Cénacle de l'Immolation",
    famille: "auxiliaire",
    texte:
      "Les Cases de Blindé de ce Détachement ne peuvent accueillir que des Predator ou des Vindicator.",
    restrictions: { Blindés: ["predator", "vindicator"] },
    cases: [
      _caseOrga("Appui", true),
      _caseOrga("Appui"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
    ],
    legion: "XVIII",
  },
  {
    id: "bande-guerriere-chogorienne",
    nom: "Bande Guerrière Chogorienne",
    famille: "auxiliaire",
    texte:
      "Les Cases d'Attaque Rapide de ce Détachement ne peuvent accueillir que des Escadrons de Motojets Scimitar. Les Cases de Reco ne peuvent accueillir que des Escadrons de Motards.",
    restrictions: {
      "Attaque Rapide": ["escadron-scimitar"],
      Reco: ["escadron-motards"],
    },
    cases: [
      _caseOrga("Attaque Rapide", true),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Reco"),
      _caseOrga("Reco"),
    ],
    legion: "V",
  },
  {
    id: "cadre-berserkers",
    nom: "Cadre de Berserkers",
    famille: "auxiliaire",
    texte:
      "Réservé au Rite de Guerre Legio Astartes World Eaters. Les Cases d'Assaut Lourd de ce Détachement ne peuvent accueillir que des Escouades Saccageuses.",
    requiertRiteDeGuerre: "legio-astartes-world-eaters",
    restrictions: { "Assaut Lourd": ["escouade-saccageuse"] },
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Elite"),
    ],
    legion: "XII",
  },
  {
    // Même mécanique que Délégation de l'Apothecarion (icônes
    // Techmarine + Apothicaire pour le déblocage), en version
    // World Eaters ; ses propres Cases d'Appui restent réservées aux
    // Apothicaires.
    id: "fils-de-bodt",
    nom: "Fils de Bodt",
    famille: "auxiliaire",
    texte:
      "Réservé au Rite de Guerre Legio Hereticus World Eaters. Débloqué quand un Techmarine ou un Apothicaire occupe une Case d'Appui. Les Cases d'Appui de ce détachement ne peuvent accueillir que des Apothicaires.",
    requiertRiteDeGuerre: "legio-hereticus-world-eaters",
    deblocage: { caseRole: "Appui", uniteIds: ["techmarine", "apothicaire"] },
    restrictions: { Appui: ["apothicaire"] },
    cases: [
      _caseOrga("Appui", true),
      _caseOrga("Appui", true),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
    ],
    legion: "XII",
  },
  /* NOTE (hypothèse de transcription) : sur la photo du livre, seule
     la restriction de Troupes (Escouade Brécheuse) est du texte lisible ;
     les 4 icônes de rôle ont été identifiées par comparaison avec la
     légende des Rôles Tactiques (p. 285) — 2 Troupes (icône simple,
     répétée) + 2 Assaut Lourd (icône à l'armure plus large). Aucune
     condition de déblocage particulière (confirmé par Jean : « même
     règle que pour les détachements auxiliaires classiques »), donc
     pas de champ `deblocage`, comme Cadre de Berserkers ou Cénacle de
     l'Immolation. À corriger si le livre dit autre chose. */
  {
    id: "gantelet-de-siege",
    nom: "Gantelet de Siège",
    famille: "auxiliaire",
    texte:
      "Les Cases de Troupes de ce Détachement ne peuvent servir qu'à sélectionner des Unités d'Escouade Brécheuse.",
    restrictions: { Troupes: ["escouade-brecheuse"] },
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
    ],
    legion: "VII",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285) : char (Blindés), transport (Transport Lourd),
     figurine simple (Troupes) — confirmé par le texte (« détachements
     de chars et troupes mécanisées en transports lourds »). */
  {
    id: "phalange-fer-de-lance",
    nom: "Phalange Fer de Lance",
    famille: "auxiliaire",
    texte:
      "Les Iron Hands étaient des parangons du combat de blindés, mêlant détachements de chars et troupes mécanisées en transports lourds. Les Cases de Transport Lourd de ce Détachement ne peuvent servir qu'à sélectionner des Unités de Porteur Land Raider ou de Spartan.",
    restrictions: { "Transports Lourds": ["porteur-land-raider", "spartan"] },
    cases: [
      _caseOrga("Transports Lourds"),
      _caseOrga("Blindés"),
      _caseOrga("Assaut Lourd"),
    ],
    legion: "X",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285) : État-major, Elite (×2), Appui, Engin de
     Guerre — confirmé par le texte (« phalanges d'implacables
     Terminators [Elite] accompagnés de Dreadnoughts [Engin de Guerre]
     et appuyés par des guerriers augmentés cybernétiquement
     [Appui] »). La Case d'État-major est réservée à une Unité de
     Praevius (voir js/unites-data.js, unité réservée à l'Iron Hands).
     `requiertUniteArmee` : condition de sélection portant sur l'Armée
     entière (unité présente n'importe où, indépendamment de la Case
     qu'elle occupe), vérifiée par disponibilite()/validerArmee() dans
     js/organigramme.js — contrairement à `deblocage`, qui ne compte
     que les occupants d'une Case précise et consomme un crédit. */
  {
    id: "avant-garde-medusa",
    nom: "Avant-garde de Medusa",
    famille: "apex",
    texte:
      "Les assauts des Iron Hands étaient typiquement menés par des phalanges d'implacables Terminators accompagnés de Dreadnoughts et appuyés par des guerriers augmentés cybernétiquement. La Case d'État-major de ce Détachement ne peut servir qu'à sélectionner une Unité de Praevius. Sélectionnable uniquement si l'Armée comprend aussi une Unité de Révérend de Fer ou de Ferrus Manus.",
    restrictions: { "État-major": ["praevius"] },
    requiertUniteArmee: ["reverend-de-fer", "ferrus-manus"],
    cases: [
      _caseOrga("État-major", true),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Appui"),
      _caseOrga("Engins de Guerre"),
    ],
    legion: "X",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285) : État-major, Troupes (×2), Transport, Attaque
     Rapide — le bullet du livre (« La Case d'État-major ... Optae »)
     confirme la première icône. */
  {
    id: "demi-compagnie-primus",
    nom: "Demi-Compagnie Primus",
    famille: "auxiliaire",
    texte:
      "Les Ultramarines déployaient leurs forces selon diverses formations standardisées. La Case d'État-major de ce Détachement ne peut servir qu'à sélectionner une Unité d'Optae.",
    restrictions: { "État-major": ["optae"] },
    cases: [
      _caseOrga("État-major", true),
      _caseOrga("Troupes"),
      _caseOrga("Troupes"),
      _caseOrga("Transports"),
      _caseOrga("Attaque Rapide"),
    ],
    legion: "XIII",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285) : 2 Troupes (icône simple, répétée) + 2 Assaut
     Lourd (icône à l'armure plus large) — même ambiguïté visuelle que
     Gantelet de Siège (Imperial Fists), résolue par le bullet du livre
     (« Les Cases de Troupes ... Meute de Tueurs Gris »). */
  {
    id: "griffe-ensanglantee",
    nom: "Griffe Ensanglantée",
    famille: "auxiliaire",
    texte:
      "Les Space Wolves n'ont jamais rechigné face à des assauts frontaux et pourtant sanglants. Les Cases de Troupes de ce Détachement ne peuvent servir qu'à sélectionner des Unités de Meute de Tueurs Gris.",
    restrictions: { Troupes: ["meute-tueurs-gris"] },
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Assaut Lourd"),
    ],
    legion: "VI",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285) : figurine simple (Troupes, ×2) + transport
     (Transports, ×2). Aucun bullet de restriction visible sous
     l'encadré (contrairement aux autres Détachements Auxiliaires
     Dark Angels ci-dessous) : aucune restriction transcrite. */
  {
    id: "levee-stormwing",
    nom: "Levée de la Stormwing",
    famille: "auxiliaire",
    texte:
      "Les combattants de la Stormwing sont des artistes de la destruction, dont les pinceaux sont les tirs qu'ils déchaînent sur la toile du champ de bataille, et ils forment le cœur de la Légion des Dark Angels. Les Levées de la Stormwing appliquent des tactiques d'infanterie lourde combinant la puissance de chaque guerrier en une marée inexorable.",
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes", true),
      _caseOrga("Transports"),
      _caseOrga("Transports"),
    ],
    legion: "I",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285) : véhicule rapide (Attaque Rapide, ×2) + figurine
     à la lance (Reco, ×2) — confirmé par le bullet (« Escadron de
     Motards », catégorie Reco). */
  {
    id: "lance-ravenwing",
    nom: "Lance de la Ravenwing",
    famille: "auxiliaire",
    texte:
      "« La flèche connaît la voie. » Un dicton lourd de sens pour les maîtres de la Ravenwing, formation connue pour ses étranges credo mais aussi pour ses succès sur le terrain. Les Cases de Reco de ce Détachement ne peuvent servir qu'à sélectionner des Unités d'Escadron de Motards.",
    restrictions: { Reco: ["escadron-motards"] },
    cases: [
      _caseOrga("Attaque Rapide", true),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Reco"),
      _caseOrga("Reco"),
    ],
    legion: "I",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285) : Suite (icône du sabre vertical, ×1) + Elite
     (figurine à l'arme d'hast, ×2). Aucun bullet de restriction visible
     sous l'encadré : aucune restriction transcrite. */
  {
    id: "conclave-deathwing",
    nom: "Conclave de la Deathwing",
    famille: "auxiliaire",
    texte:
      "Le fardeau du devoir pèse lourdement sur les guerriers de la Deathwing, qui firent autrefois le serment de ne reculer devant aucun obstacle pour accomplir leur mission. Les Conclaves de la Deathwing comptent parmi les divisions les plus puissantes de la Ire Légion.",
    cases: [
      _caseOrga("Suites", true),
      _caseOrga("Elite"),
      _caseOrga("Assaut Lourd"),
    ],
    legion: "I",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285) : Elite (figurine à l'arme d'hast, ×4) —
     confirmé par le bullet (« Escouade Traqueuse », catégorie Elite). */
  {
    id: "echelon-firewing",
    nom: "Échelon de la Firewing",
    famille: "auxiliaire",
    texte:
      "Les Échelons de la Firewing regroupent les meilleurs chasseurs-tueurs de la Légion, aussi mortels que précis. Les Cases d'Élite de ce Détachement ne peuvent servir qu'à sélectionner des Unités d'Escouade Traqueuse.",
    restrictions: { Elite: ["escouade-traqueuse"] },
    cases: [
      _caseOrga("Reco", true),
      _caseOrga("Reco"),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
    ],
    legion: "I",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285), corrigé par Jean : Transports Lourds ×2 +
     Blindés ×2. Aucun bullet de restriction visible sous l'encadré :
     aucune restriction transcrite. */
  {
    id: "gantelet-ironwing",
    nom: "Gantelet de l'Ironwing",
    famille: "auxiliaire",
    texte:
      "L'Ironwing régit les immenses arsenaux des Dark Angels, et donc une force d'engins de guerre qui surpasse celle de toute autre Légion. Les Gantelets de l'Ironwing constituent une force tactiquement flexible de chars et de transports blindés.",
    cases: [
      _caseOrga("Transports Lourds"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Blindés"),
      _caseOrga("Blindés"),
    ],
    legion: "I",
  },
  /* Icônes identifiées par comparaison avec la légende des Rôles
     Tactiques (p. 285) : transport + figurine (Appui, ×3) — confirmé
     par le bullet (« Interemptors de la Dreadwing » ou « Batterie de
     Rapier », toutes deux catégorie Appui). */
  {
    id: "cadre-dreadwing",
    nom: "Cadre de la Dreadwing",
    famille: "auxiliaire",
    texte:
      "Quand le Lion décrète qu'un monde doit périr, il confie le commandement de cette funeste opération aux vétérans de la Dreadwing. Les Cases d'Appui de ce Détachement ne peuvent servir qu'à sélectionner des Unités d'Interemptors de la Dreadwing ou des Unités de Batterie de Rapier.",
    restrictions: { Appui: ["interemptors-dreadwing", "batterie-rapier"] },
    cases: [_caseOrga("Appui", true), _caseOrga("Appui"), _caseOrga("Appui")],
    legion: "I",
  },
  /* Composition confirmée par Jean : 4 Cases (Troupes principale ×2,
     Assaut Lourd, Elite), sans restriction d'unité. */
  {
    id: "cadre-suprematie",
    nom: "Cadre de Suprématie",
    famille: "auxiliaire",
    texte: "Des Troupes, une unité d'Assaut Lourd et une unité d'Élite.",
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes", true),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Elite"),
    ],
    legion: "XVI",
  },
  /* --- Arsenal de l'Alpha Legion (XXe Légion) : Léviathan de
     Chasseurs de Têtes (voir js/unites-data.js, id "chasseur-de-
     tetes", unité réservée à cette Légion). --- */
  {
    id: "leviathan-chasseurs-tetes",
    nom: "Léviathan de Chasseurs de Têtes",
    famille: "auxiliaire",
    texte:
      "Les Cases d'Élite de ce Détachement ne peuvent servir qu'à sélectionner des Unités d'Escouade Traqueuse ou de Chasseur de Têtes.",
    restrictions: { Elite: ["escouade-traqueuse", "chasseur-de-tetes"] },
    cases: [
      _caseOrga("Reco", true),
      _caseOrga("Reco", true),
      _caseOrga("Elite"),
      _caseOrga("Elite"),
    ],
    legion: "XX",
  },
  /* --- Arsenal de la Death Guard (XIVe Légion) : Ost Moissonneur. --- */
  {
    id: "ost-moissonneur",
    nom: "Ost Moissonneur",
    famille: "auxiliaire",
    texte:
      "Les Cases de Troupes de ce Détachement ne peuvent servir qu'à sélectionner des Unités d'Escouade d'Assaut.",
    restrictions: { Troupes: ["escouade-assaut"] },
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Appui"),
      _caseOrga("Assaut Lourd"),
    ],
    legion: "XIV",
  },
  /* --- Arsenal des Iron Warriors (IVe Légion) : La Cohorte de Feu de
     Fer. --- */
  {
    id: "cohorte-feu-de-fer",
    nom: "La Cohorte de Feu de Fer",
    famille: "auxiliaire",
    texte:
      "Les Cases de Blindés de ce Détachement ne peuvent servir qu'à sélectionner des Unités de Bombarde Arquitor.",
    restrictions: { Blindés: ["arquitor"] },
    cases: [
      _caseOrga("Blindés", true),
      _caseOrga("Blindés"),
      _caseOrga("Appui"),
      _caseOrga("Appui"),
    ],
    legion: "IV",
  },
  /* --- Arsenal des Iron Warriors (IVe Légion) : Le Marteau
     d'Olympia. --- */
  {
    id: "marteau-olympia",
    nom: "Le Marteau d'Olympia",
    famille: "apex",
    texte:
      "Sélectionnable uniquement si l'Armée comprend aussi une Unité de Forgeguerre ou de Perturabo.",
    requiertUniteArmee: ["forgeguerre", "perturabo"],
    cases: [
      _caseOrga("Assaut Lourd", true),
      _caseOrga("Assaut Lourd"),
      _caseOrga("Transports Lourds"),
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
    ],
    legion: "IV",
  },
  /* --- Arsenal des Night Lords (VIIIe Légion) : Assaut de Terreur. --- */
  {
    id: "assaut-de-terreur",
    nom: "Assaut de Terreur",
    famille: "auxiliaire",
    texte:
      "Les Cases de Troupes de ce Détachement ne peuvent servir qu'à sélectionner des Unités d'Escouade Terreur.",
    restrictions: { Troupes: ["escouade-terreur"] },
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Troupes"),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Attaque Rapide"),
    ],
    legion: "VIII",
  },
  /* --- Arsenal des Night Lords (VIIIe Légion) : Chasse Atramentar.
     Les 2 Cases d'Assaut Lourd sont TOUTES DEUX des Cases Principales
     (confirmé par Jean), contrairement à la plupart des autres
     Détachements à 2 Cases de même Rôle Tactique (une seule
     Principale). `avantagesAutorises` (voir js/organigramme.js,
     avantagesPossibles) restreint l'Avantage Principal sélectionnable
     sur les Cases Principales de ce Détachement au seul Atramentar
     (voir plus haut dans AVANTAGES_PRINCIPAUX) — toute autre valeur
     que « aucun » est grisée dans le menu déroulant de la Case. */
  {
    id: "chasse-atramentar",
    nom: "Chasse Atramentar",
    famille: "apex",
    texte:
      "La Case de Suite de ce Détachement ne peut servir qu'à sélectionner une Unité d'Escouade d'État-major Terminator Cataphractii ou Tartaros. Les Cases d'Assaut Lourd ne peuvent servir qu'à sélectionner des Unités d'Escouade Terminator Cataphractii ou Tartaros. Seul l'Avantage Principal Atramentar peut être choisi sur les Cases Principales de ce Détachement.",
    restrictions: {
      Suites: [
        "escouade-etat-major-cataphractii",
        "escouade-etat-major-tartaros",
      ],
      "Assaut Lourd": ["terminators-cataphractii", "terminators-tartaros"],
    },
    avantagesAutorises: ["atramentar"],
    cases: [
      _caseOrga("Suites", true),
      _caseOrga("Assaut Lourd", true),
      _caseOrga("Assaut Lourd", true),
    ],
    legion: "VIII",
  },
  /* --- Arsenal des Thousand Sons (XVe Légion) : Convocation de
     Prospero. --- */
  {
    id: "convocation-de-prospero",
    nom: "Convocation de Prospero",
    famille: "auxiliaire",
    texte:
      "Détachement Auxiliaire accessible à une Armée comportant un Détachement Principal de la Faction Thousand Sons. Les Thousand Sons approchaient la guerre de la même façon que la méditation : la préparation, l'équilibre et le calme assuraient la victoire de leurs forces mixtes là où la force brute d'autres Légions, moins subtiles, aurait échoué. Une Case Principale Troupes, une Case Attaque Rapide, une Case Élite et une Case Transports Lourds.",
    cases: [
      _caseOrga("Troupes", true),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Elite"),
      _caseOrga("Transports Lourds"),
    ],
    legion: "XV",
  },
  /* --- Arsenal des Emperor's Children (IIIe Légion) : Escadre de
     Primauté, réservée au Rite de Guerre Legio Astartes (voir
     RITES_DE_GUERRE ci-dessous). --- */
  {
    id: "escadre-de-primaute",
    nom: "Escadre de Primauté",
    famille: "auxiliaire",
    texte:
      "Réservé au Rite de Guerre Legio Astartes Emperor's Children. Une Suite, une Élite et deux unités d'Attaque Rapide.",
    requiertRiteDeGuerre: "legio-astartes-emperors-children",
    cases: [
      _caseOrga("Suites"),
      _caseOrga("Elite"),
      _caseOrga("Attaque Rapide"),
      _caseOrga("Attaque Rapide"),
    ],
    legion: "III",
  },
  /* --- Arsenal des Emperor's Children (IIIe Légion) : Confrérie du
     Phénix, réservée au Rite de Guerre Legio Hereticus (voir
     RITES_DE_GUERRE ci-dessous). Se sélectionne À LA PLACE du
     Détachement de Seigneur de Guerre (`excluAvec`, déclaré aussi sur
     ce dernier plus haut) : mêmes contraintes de points (3000 pts
     minimum, `pointsMin`) et de quota Seigneur de Guerre/Seigneur des
     Batailles (25 % combiné, appliqué automatiquement à toute unité
     de Rôle Tactique Seigneur de Guerre logée dans sa Case). Ses
     Cases QG/État-major sont exclues du calcul des crédits
     Auxiliaire/Apex (`pasDeCredit`, voir js/organigramme.js,
     calculerCredits). Fulgrim Transfiguré n'est PAS un prérequis à la
     sélection du Détachement (contrairement à `requiertUniteArmee`,
     qui bloquerait l'ajout tant qu'il n'est pas déjà dans l'Armée) :
     c'est l'inverse, sa Case de Seigneur de Guerre lui est réservée
     (`restrictions`), comme n'importe quelle autre Case restreinte —
     rien n'empêche de créer le Détachement avec cette Case vide. */
  {
    id: "confrerie-du-phenix",
    nom: "Confrérie du Phénix",
    famille: "additionnel",
    max: 1,
    pointsMin: 3000,
    requiertRiteDeGuerre: "legio-hereticus-emperors-children",
    excluAvec: ["seigneur-guerre"],
    pasDeCredit: true,
    restrictions: { "Seigneur de Guerre": ["fulgrim-transfigure"] },
    texte:
      "Réservé au Rite de Guerre Legio Hereticus Emperor's Children. Se sélectionne à la place du Détachement de Seigneur de Guerre (l'Armée ne peut pas inclure les deux). Uniquement si la Limite de Points est d'au moins 3000 pts. Sa Case de Seigneur de Guerre ne peut accueillir qu'une Unité de Fulgrim Transfiguré. Les Cases de Quartier Général et d'État-major de ce Détachement ne débloquent aucun Détachement Auxiliaire ou d'Apex supplémentaire.",
    cases: [
      _caseOrga("Seigneur de Guerre"),
      _caseOrga("Quartier Général", true),
      _caseOrga("Quartier Général"),
      _caseOrga("Quartier Général"),
      _caseOrga("État-major"),
    ],
    legion: "III",
  },
];

/* ----------------------------------------------------------
   RITES DE GUERRE (livre d'armée Legiones Astartes)
   Certaines Légions imposent au joueur un choix de Rite de Guerre
   (menu « Rite de Guerre » des paramètres de la partie,
   js/organigramme.js, affiché uniquement pour une Légion présente
   ici). Ce choix conditionne l'accès à certains Détachements (champ
   `requiertRiteDeGuerre` de TYPES_DETACHEMENTS ci-dessus) et peut
   verrouiller l'Allégeance de l'Armée sur une valeur précise
   (`allegeanceForcee` : le menu Allégeance est alors grisé et forcé
   sur cette valeur — ex : Legio Hereticus, qui impose l'Allégeance
   Renégate). Légion absente d'ici = pas de choix de Rite de Guerre.
   Clé = id LEGIONS (js/organigramme.js).
   ---------------------------------------------------------- */
const RITES_DE_GUERRE = {
  III: [
    {
      id: "legio-astartes-emperors-children",
      nom: "Legio Astartes Emperor's Children",
    },
    {
      id: "legio-hereticus-emperors-children",
      nom: "Legio Hereticus Emperor's Children",
      allegeanceForcee: "renegat",
    },
  ],
  XII: [
    {
      id: "legio-astartes-world-eaters",
      nom: "Legio Astartes World Eaters",
    },
    {
      id: "legio-hereticus-world-eaters",
      nom: "Legio Hereticus World Eaters",
      allegeanceForcee: "renegat",
    },
  ],
};

/* ----------------------------------------------------------
   CONTENU DU RITE DE GUERRE « LEGIO ASTARTES » (livre d'armée
   Legiones Astartes) : Tactica de Légion, Posture et Réaction
   Avancée propres à chaque Légion (texte reproduit du livre,
   indépendant du choix fait dans RITES_DE_GUERRE ci-dessus —
   consommé par la page de garde du PDF/Word, js/unites.js). Les
   phrases de lore (fluff historique sans effet de jeu) sont omises
   pour gagner de la place sur la page de garde ; seul le texte de
   règle est transcrit. Chaque section est une liste de paragraphes ;
   `style: "bold"` marque les intitulés de règle/sous-règle (ex : le
   nom de la Règle Spéciale, de la Posture ou de la Réaction), le
   reste étant le texte mécanique en romain. Clé = id LEGIONS
   (js/organigramme.js) pour le contenu générique d'une Légion, MAIS
   certaines Légions ont un contenu différent selon le Rite de Guerre
   précis choisi (voir RITES_DE_GUERRE ci-dessus) : dans ce cas, la
   clé est l'id du Rite (ex : "legio-hereticus-world-eaters"), qui
   prime sur l'entrée générique de la Légion (voir la recherche dans
   js/unites.js). Légion/Rite absent d'ici = contenu non encore
   transcrit, rien n'est affiché sur la page de garde. */
const RITE_DE_GUERRE_LEGION = {
  /* --- Légion I — Dark Angels --- */
  I: {
    nomRite: "Legio Astartes Dark Angels",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Dark Angels (hormis les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Les Anges de la Mort", style: "bold" },
          {
            texte:
              "Les modificateurs négatifs au Commandement, à la Volonté, au Sang-froid et à l'Intelligence sont limités chez les Dark Angels.",
            style: "bold",
          },
          {
            texte:
              "On ne peut jamais réduire à moins de 6 la Caractéristique de Commandement des Figurines ayant cette Règle Spéciale. De plus, la Règle Spéciale Peur (X) ne peut réduire que de 1 au maximum les Caractéristiques de Commandement, de Volonté, de Sang-froid et d'Intelligence de toute Figurine ayant cette Règle Spéciale, quelle que soit la valeur de X.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Dark Angels peut choisir Épée de l'Ordre à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Épée de l'Ordre", style: "bold" },
          {
            texte:
              "On peut choisir cette Posture quand on utilise des épées en guise d'Armes en Défi.",
            style: "bold",
          },
          {
            texte:
              "Si cette Posture est choisie, tant que la Figurine sous le contrôle de ce Joueur utilise explicitement une épée tronçonneuse, une épée énergétique, une épée de force, une lame de parangon ou une Arme qui a le Trait Épée de l'Ordre, à l'Étape 3 de la Sous-phase de Défi, la Caractéristique de Modificateur d'Attaques de l'Arme est modifiée de -1 et elle gagne la Règle Spéciale Touche Critique (6+), ou bien on améliore de +1 la valeur de X d'une version de Touche Critique (X) qu'elle a déjà.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités uniquement composées de Figurines qui ont le Trait Dark Angels peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Vengeance de la Première Légion", style: "bold" },
          {
            texte:
              "Cette Réaction donne au Joueur en Contrôle le droit de réitérer la Sous-phase de Combat.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Vengeance de la Première Légion après avoir résolu le dernier Rang d'Initiative d'un Combat qui implique une Unité sous son contrôle uniquement composée de Figurines qui ont le Trait Dark Angels, mais avant l'Étape Faire les Mises au Contact Finales.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Vengeance de la Première Légion, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours une Unité impliquée dans ce Combat uniquement composée de Figurines qui ont le Trait Dark Angels. L'Unité en question est l'Unité Réactive.",
          },
          {
            texte:
              "Processus : 1) Au lieu de passer à l'Étape Faire les Mises au Contact Finales de ce Combat, les Joueurs doivent revenir à l'Étape 1 de ce Combat et la résoudre une seconde fois, en défaussant les Points de Résolution de Combat gagnés la première fois (mais pas les Points de Résolution de Combat marqués en Défi au cours de ce Combat). 2) Les Figurines de l'Unité Réactive gagnent la Règle Spéciale Lacération (6+) pour leurs Armes qui ont le Trait Épée de l'Ordre.",
          },
        ],
      },
    ],
  },
  /* --- Légion IV — Iron Warriors --- */
  IV: {
    nomRite: "Legio Astartes Iron Warriors",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Iron Warriors (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Jusqu'au Bout", style: "bold" },
          {
            texte:
              "Si le Joueur en Contrôle fait un Test de Commandement ou un Test de Sang-froid pour une Unité composée en majorité de Figurines ayant cette Règle Spéciale, il peut ignorer les modificateurs négatifs imposés par les Règles Spéciales Panique (X), Fixation (X), Sonner (X) ou Neutralisation (X).",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Iron Warriors peut choisir Trépas Fielleux à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Trépas Fielleux", style: "bold" },
          {
            texte:
              "Une Figurine qui adopte cette Posture peut infliger des Touches à son adversaire si elle meurt.",
            style: "bold",
          },
          {
            texte:
              "Quand cette Posture est choisie, si cette Figurine perd son dernier Point de Vie à l'Étape de Frappe suivante, le Joueur en Contrôle a le droit d'infliger immédiatement une seule Touche automatique à la Figurine adverse, résolue avec le Profil d'Arme ci-dessous.",
          },
          {
            texte:
              "Profil d'Arme : MI 1 · MA 1 · MF 6 · PA 4 · D 2 · Règles Spéciales : Brèche (5+).",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Iron Warriors peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Amère Fureur", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive de faire une Attaque de Tir améliorée, à la manière de Répliquer.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Amère Fureur à la Phase de Tir, à l'Étape 3 de la séquence d'Attaque de Tir d'une Attaque de Tir faite par le Joueur Actif ciblant une Unité composée uniquement de Figurines qui ont le Trait Iron Warriors.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer une Réaction Avancée Amère Fureur, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont l'Attaque de Tir déclenche la Réaction. L'Unité Réactive est toujours l'Unité déclarée comme cible de l'Attaque de Tir qui déclenche la Réaction.",
          },
          {
            texte:
              "Processus : 1) Une fois que la Réaction Avancée Amère Fureur a été déclarée, le Joueur Actif doit résoudre normalement toutes les Étapes restantes du processus d'Attaque de Tir, jusqu'au début de l'Étape 11. 2) Avant de résoudre l'Étape 11, le Joueur Réactif fait une Attaque de Tir avec l'Unité Réactive (y compris avec les Figurines qui viennent d'être réduites à 0 PV) uniquement contre l'Unité Cible. Au cours de cette Attaque de Tir, les Armes utilisées ont leur Caractéristique de Puissance de Feu modifiée de +1, et elles gagnent la Règle Spéciale Surcharge (1). Si une Arme a déjà la Règle Spéciale Surcharge (X), on modifie de +1 la Valeur de X de ladite Règle Spéciale. 3) Une fois que l'Attaque de Tir faite dans le cadre de cette Réaction a été complètement résolue, retrait des Pertes inclus, le Joueur Actif doit finir de résoudre l'Étape 11 de l'Attaque de Tir originelle qui a déclenché la Réaction.",
          },
        ],
      },
    ],
  },
  /* --- Légion VIII — Night Lords --- */
  VIII: {
    nomRite: "Legio Astartes Night Lords",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Night Lords (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Un Talent pour le Meurtre", style: "bold" },
          {
            texte:
              "Les Night Lords ont une Caractéristique de Capacité de Combat améliorée quand ils combattent des Unités sujettes à des Statuts Tactiques.",
            style: "bold",
          },
          {
            texte:
              "Quand elles sont Verrouillées en Combat avec des Unités qui comprennent au moins une Figurine sujette à un quelconque Statut Tactique, les Figurines ayant cette Règle Spéciale impliquées dans ce Combat gagnent un modificateur supplémentaire de +1 à leur Caractéristique de Capacité de Combat jusqu'à la fin de la Phase.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Night Lords peut choisir Courage Nostramien à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Courage Nostramien", style: "bold" },
          {
            texte:
              "Cette Posture permet au Joueur en Contrôle d'intervertir la Figurine qui se bat en Défi.",
            style: "bold",
          },
          {
            texte:
              "On ne peut choisir cette Posture qu'une fois par Défi. Si on l'adopte, au début de l'Étape de Concentration, le Joueur en Contrôle de cette Figurine peut immédiatement rendre la Figurine à son Unité comme si elle était à la Sous-phase de Résolution. Si le Joueur en Contrôle choisit de le faire, il doit choisir une autre Figurine de cette Unité (ce peut être une Figurine qui n'est normalement pas éligible à participer à un Défi). La Figurine choisie est retirée de l'Unité et devient la Figurine du Protagoniste ou d'Antagoniste à la place de la Figurine de Protagoniste ou d'Antagoniste d'origine qui vient d'être rendue à l'Unité.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Night Lords peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "La Première des Vertus", style: "bold" },
          {
            texte:
              "Cette Réaction permet à une Unité de Battre en Retraite quand elle est la Cible d'une Charge.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Le Joueur Réactif peut déclarer la Réaction Avancée La Première des Vertus à l'Étape 4 du processus de Charge d'une Charge déclarée par le Joueur Actif ciblant une Unité composée uniquement de Figurines qui ont le Trait Night Lords.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer une Réaction Avancée La Première des Vertus, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont la Charge déclenche la Réaction. L'Unité Réactive est toujours l'Unité déclarée cible de la Charge qui déclenche cette Réaction.",
          },
          {
            texte:
              "Processus : 1) Une fois cette Réaction déclarée, l'Unité Réactive doit immédiatement faire un Mouvement de Retraite comme si elle était sujette au Statut Tactique En Déroute. 2) Une fois ce Mouvement de Retraite effectué, l'Unité Réactive ne gagne pas le Statut Tactique En Déroute.",
          },
        ],
      },
    ],
  },
  /* --- Légion VII — Imperial Fists --- */
  VII: {
    nomRite: "Legio Astartes Imperial Fists",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Imperial Fists (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Discipline de Tir", style: "bold" },
          {
            texte:
              "Les Imperial Fists gagnent un bonus de +1 quand ils font des Jets de Touche avec plusieurs Armes à Bolts et Auto.",
            style: "bold",
          },
          {
            texte:
              "Quand on fait une Attaque de Tir pour une Unité uniquement composée de Figurines ayant cette Règle Spéciale, on ajoute +1 au résultat des Jets de Touche faits pour les attaques de tout Groupe de Tirs qui totalise plus de cinq Dés ou attaques et qui a le Trait Bolts ou Auto.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Imperial Fists peut choisir Un Mur Inexpugnable à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Un Mur Inexpugnable", style: "bold" },
          {
            texte:
              "Le Joueur en Contrôle peut limiter les Dégâts subis en Défi.",
            style: "bold",
          },
          {
            texte:
              "Tant que cette Posture est choisie, le Joueur en Contrôle n'ajoute pas son Initiative en Combat au résultat du Jet de Concentration, mais il gagne la Règle Spéciale Guerrier Éternel (1) pour la durée de l'Étape de Frappe.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Imperial Fists peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Bastion de Feu", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive de faire une Attaque de Tir contre une Unité ennemie qui se Déplace à portée.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Bastion de Feu à l'Étape 2 du processus de la Sous-phase de Déplacement, si une Unité ennemie finit un Déplacement à 10\" et en Ligne de Vue d'une Unité sous le contrôle du Joueur Réactif, Unité qui est en mesure de faire une Attaque de Tir avec au moins une Arme contre l'Unité ennemie. L'Unité Réactive doit être une Unité sous le contrôle du Joueur Réactif uniquement composée de Figurines qui ont le Trait Imperial Fists, et de Type autre que Véhicule.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Bastion de Feu, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont le Déplacement déclenche la Réaction.",
          },
          {
            texte:
              "Processus : 1) Une fois déclarée la Réaction Avancée Bastion de Feu, le Joueur Réactif fait une Attaque de Tir avec l'Unité Réactive, en ne ciblant que l'Unité ennemie qui déclenche la Réaction. 2) Une fois que l'Attaque de Tir faite dans le cadre de cette Réaction a été résolue, y compris le retrait des pertes, le Joueur Actif doit reprendre et achever sa Phase de Mouvement.",
          },
        ],
      },
    ],
  },
  /* --- Légion XV — Thousand Sons --- */
  XV: {
    nomRite: "Legio Astartes Thousand Sons",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Thousand Sons (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Arcanes du Culte", style: "bold" },
          {
            texte:
              "Toutes les Figurines qui ont le Trait Thousand Sons sont des Psykers et ont une Caractéristique de Volonté supérieure à ce qu'indique leur profil.",
            style: "bold",
          },
          {
            texte:
              "Les Figurines ayant cette Règle Spéciale gagnent un bonus de +1 à la Valeur de Base de leur Caractéristique de Volonté, et elles gagnent le Trait Psyker.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Thousand Sons peut choisir Duelliste Prophétique à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Duelliste Prophétique", style: "bold" },
          {
            texte:
              "Quand cette Posture est choisie, le Joueur en Contrôle peut utiliser la Caractéristique de Volonté de sa Figurine à la place du résultat d'un Jet de Concentration.",
            style: "bold",
          },
          {
            texte:
              "Si cette Posture est choisie, immédiatement après avoir fait son Jet de Concentration à l'Étape de Concentration, le Joueur en Contrôle a le droit de remplacer le résultat de son Jet de Concentration (après modificateurs) par la Valeur de la Caractéristique de Volonté de cette Figurine.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Thousand Sons peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Forteresse Mentale", style: "bold" },
          {
            texte:
              "Cette Réaction donne à l'Unité Réactive une Sauvegarde supplémentaire contre les attaques qui la ciblent.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Forteresse Mentale à l'Étape 4 du processus d'Attaque de Tir d'une Attaque de Tir déclarée par le Joueur Actif qui cible une Unité composée uniquement de Figurines qui ont le Trait Thousand Sons et ne comprend aucune Figurine de Type Véhicule.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Forteresse Mentale, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont l'Attaque de Tir déclenche la Réaction. L'Unité Réactive est toujours l'Unité déclarée comme cible de l'Attaque de Tir qui déclenche cette Réaction.",
          },
          {
            texte:
              "Processus : 1) Une fois que la Réaction Avancée Forteresse Mentale a été déclarée, le Joueur Réactif doit faire un Test de Volonté pour l'Unité Réactive. 2) Si le Test de Volonté est réussi, l'Unité Réactive gagne une Sauvegarde Invulnérable de 3+ contre toutes les Blessures infligées par l'Attaque de Tir qui a déclenché la Réaction. 3) Si le Test de Volonté est raté, l'Unité Réactive gagne une Sauvegarde Invulnérable de 5+ contre toutes les Blessures infligées par l'Attaque de Tir qui a déclenché la Réaction. De plus, l'Unité Réactive ainsi que l'Unité Cible subissent le résultat Rupture Warp du tableau des Périls du Warp, qui doit se résoudre immédiatement après l'Étape 11 de la Phase de Tir.",
          },
        ],
      },
    ],
  },
  /* --- Légion XVIII — Salamanders --- */
  XVIII: {
    nomRite: "Legio Astartes Salamanders",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Salamanders (sauf les Figurines de Type Véhicule) sont sujettes aux Règles Spéciales suivantes :",
          },
          { texte: "Endurance Prométhéenne", style: "bold" },
          {
            texte:
              "Les Jets de Blessure faits contre des Salamanders échouent sur un résultat non modifié de 1 ou 2.",
            style: "bold",
          },
          {
            texte:
              "Les Jets de Blessure qui donnent un résultat de 1 ou 2 alors qu'ils ciblent une Unité composée uniquement de Figurines ayant cette Règle Spéciale sont toujours des échecs, quelle que soit la Caractéristique de Force d'une Touche et malgré les Règles Spéciales qui fixent un Nombre Cible pour les Jets de Blessure. Cette Règle Spéciale n'affecte pas les Jets de Pénétration de Blindage.",
          },
          { texte: "Sang de Feu", style: "bold" },
          {
            texte:
              "Les Unités de Salamanders peuvent ignorer les Tests de Statut Tactique provoqués par des Armes à Flammes.",
            style: "bold",
          },
          {
            texte:
              "Une Unité composée uniquement de Figurines ayant cette Règle Spéciale est immunisée à toutes les variantes de la Règle Spéciale Panique (X) des Armes qui ont le Trait Flammes.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Salamanders peut choisir Sacrifice par Devoir à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Sacrifice par Devoir", style: "bold" },
          {
            texte:
              "Cette Posture permet au Joueur de subir des Blessures en échange d'un bonus à son propre Jet de Concentration.",
            style: "bold",
          },
          {
            texte:
              "Si cette Posture est choisie, le Joueur en Contrôle peut ajouter un bonus de 1, 2 ou 3 à son Jet de Concentration. À l'Étape Appliquer les Dégâts des Blessures Non Sauvegardées de l'Étape de Frappe adverse, la Figurine qui adopte cette Posture subit un nombre de Blessures égal au bonus que cette Posture octroya au Jet de Concentration. Chacune de ces Blessures a une Caractéristique de PA de 5 et une Caractéristique de Dégâts de 1, et on peut tenter contre elle des Sauvegardes d'Armures, des Sauvegardes Invulnérables et des Jets de Mitigation de Dégâts normalement.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Salamanders peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Fardeau de l'Abnégation", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive d'augmenter certaines Caractéristiques durant la Phase d'Assaut.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Fardeau de l'Abnégation, au début de l'Étape 3 d'une Charge que le Joueur Actif déclare contre une Unité sous le contrôle du Joueur Réactif composée uniquement de Figurines qui ont le Trait Salamanders sans être de Type Véhicule.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Fardeau de l'Abnégation, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : Pour une Réaction Avancée Fardeau de l'Abnégation, l'Unité Réactive est toujours l'Unité que cible la Charge qui déclenche cette Réaction.",
          },
          {
            texte:
              "Processus : 1) On modifie de +1 les Caractéristiques de Capacité de Combat, de Force et d'Attaques de toutes les Figurines de l'Unité Réactive, jusqu'à la fin de la Phase d'Assaut en cours. 2) À la Sous-phase des Statuts suivante, le Joueur Réactif doit jeter un D6 pour chaque Figurine de l'Unité Réactive. À chaque résultat de 1 obtenu, l'Unité Réactive subit 1 Blessure automatique avec une Caractéristique de Dégâts de 1 et une de PA de 5 contre laquelle on peut tenter des Jets de Sauvegarde et de Mitigation de Dégâts normalement.",
          },
        ],
      },
    ],
  },
  /* --- Légion XIII — Ultramarines --- */
  XIII: {
    nomRite: "Legio Astartes Ultramarines",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Ultramarines (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Flexibilité Tactique", style: "bold" },
          {
            texte:
              "Une Armée d'Ultramarines peut abaisser le coût d'une Réaction à chaque Tour.",
            style: "bold",
          },
          {
            texte:
              "Une fois par Tour, quand il déclare une Réaction pour une Unité uniquement composée de Figurines ayant cette Règle Spéciale, le Joueur en Contrôle a le droit d'activer la Règle Spéciale Flexibilité Tactique. Quand il le fait, on modifie de -1 le coût en Points de Réaction de la Réaction déclarée, jusqu'à un minimum de 0.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Ultramarines peut choisir Égide de la Sagesse à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Égide de la Sagesse", style: "bold" },
          {
            texte:
              "Cette Posture permet aux Figurines de gagner des bonus au Jet de Concentration.",
            style: "bold",
          },
          {
            texte:
              "Quand cette Posture est choisie, le Joueur en Contrôle ne gagne aucun bonus de Soutien Extérieur à son Jet de Concentration, mais à la place il ajoute un modificateur de +1 à son Jet de Concentration pour chaque Figurine amie de Sous-type État-major qui a le Trait Ultramarines présente sur le Champ de Bataille, sans compter la Figurine pour laquelle on a choisi cette Posture.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Ultramarines peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Frappe en Riposte", style: "bold" },
          {
            texte:
              "Cette Réaction permet à une Unité de répliquer à une Attaque de Tir dirigée contre une Unité amie.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Frappe en Riposte à la Phase de Tir, à l'Étape 3 de la séquence d'Attaque de Tir de n'importe quelle Attaque de Tir faite par le Joueur Actif qui cible une Unité uniquement composée de Figurines qui ont le Trait Ultramarines.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Frappe en Riposte, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : Pour la Réaction Avancée Frappe en Riposte, l'Unité Cible est toujours l'Unité dont l'Attaque de Tir déclenche la Réaction. Le Joueur Réactif peut choisir l'Unité Réactive, tant qu'elle est conforme aux critères suivants : elle n'est pas la cible de l'Attaque de Tir ennemie qui déclenche cette Réaction ; au moins une Figurine de l'Unité a Ligne de Vue vers l'Unité ennemie qui déclenche cette Réaction ; elle est éligible à effectuer une Réaction ; elle est éligible à faire une Attaque de Tir ; elle est entièrement composée de Figurines qui ont le Trait Ultramarines.",
          },
          {
            texte:
              "Processus : 1) Une fois l'Unité Réactive choisie, le Joueur Actif doit résoudre normalement les Étapes restantes du processus d'Attaque de Tir, jusqu'au début de l'Étape 11. 2) Avant de résoudre l'Étape 11, le Joueur Réactif fait une Attaque de Tir avec l'Unité Réactive, uniquement contre l'Unité Cible. 3) Une fois cette Attaque de Tir résolue, y compris le retrait des Pertes, les Joueurs doivent finir de résoudre l'Étape 11 de l'Attaque de Tir qui a déclenché la Réaction à l'origine.",
          },
        ],
      },
    ],
  },
  /* --- Légion VI — Space Wolves --- */
  VI: {
    nomRite: "Legio Astartes Space Wolves",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Space Wolves (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "La Frappe du Chasseur", style: "bold" },
          {
            texte:
              "Les Space Wolves font un Mouvement de Positionnement plus long.",
            style: "bold",
          },
          {
            texte:
              'Les Figurines ayant cette Règle Spéciale doivent ajouter +2" à la distance de tout Mouvement de Positionnement, jusqu\'à un maximum de 6".',
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Space Wolves peut choisir une des Postures suivantes à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Nulle Proie ne s'Échappe", style: "bold" },
          {
            texte:
              "Cette Posture implique que le Défi ne prend fin qu'avec le Retrait comme Pertes de l'une ou des deux Figurines.",
            style: "bold",
          },
          {
            texte:
              "Quand cette Posture est choisie, l'Adversaire n'a jamais le choix de passer à l'Étape de Gloire, quel que soit le Joueur qui a l'Avantage en Défi, le Joueur Actif ou les effets de toute autre Posture ou Règle Spéciale, jusqu'à ce qu'au moins une des Figurines soit Retirée comme Perte.",
          },
          { texte: "Une Saga Tissée de Gloire", style: "bold" },
          {
            texte:
              "Cette Posture augmente la Caractéristique d'Attaques d'une Unité qui accompagne une Figurine en Défi.",
            style: "bold",
          },
          {
            texte:
              "Si une Figurine adoptant cette Posture remporte le Défi et que la Figurine adverse est Retirée comme Perte, toutes les Figurines de la même Unité que la Figurine adoptant cette Posture gagnent un modificateur de +1 à leur Caractéristique d'Attaques à la Sous-phase de Combat suivante.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Space Wolves peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Sauvagerie Bestiale", style: "bold" },
          {
            texte:
              "Cette Réaction accorde à l'Unité Réactive un Jet de Mitigation de Dégâts contre les Blessures à la Phase de Tir, et d'avancer vers une Unité ennemie.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Sauvagerie Bestiale à la Phase de Tir, à l'Étape 3 de n'importe quelle Attaque de Tir faite par le Joueur Actif ciblant une Unité uniquement composée de Figurines qui ont le Trait Space Wolves.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Sauvagerie Bestiale, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont l'Attaque de Tir déclenche la Réaction. L'Unité Réactive est toujours l'Unité Cible de l'Attaque de Tir qui déclenche la Réaction.",
          },
          {
            texte:
              "Processus : 1) Une fois que la Réaction Avancée Sauvagerie Bestiale a été déclarée, le Joueur Actif doit résoudre normalement les Étapes restantes du processus d'Attaque de Tir. Les Figurines de l'Unité Réactive gagnent la Règle Spéciale Insensible à la Douleur (5+) pour la durée de cette Phase de Tir. 2) Aussitôt résolue l'Étape 11 de l'Attaque de Tir qui a déclenché cette Réaction, l'Unité Réactive doit se Déplacer selon la procédure de Mouvement de Positionnement, comme si l'Unité Cible était la Cible d'une Charge. 3) Si ce Déplacement suffit à amener au moins une Figurine en Contact Socle à Socle avec l'ennemi, l'Unité Réactive compte comme ayant réussi une Charge à la Phase d'Assaut suivante, puis à la Sous-phase de Moral suivante elle réussit automatiquement tous les Tests qu'elle est amenée à faire, en considérant que le Joueur en Contrôle tire un double 1 à chaque Test requis.",
          },
        ],
      },
    ],
  },
  /* --- Légion XVI — Sons of Horus --- */
  XVI: {
    nomRite: "Legio Astartes Sons of Horus",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Sons of Horus (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Semeurs de Mort", style: "bold" },
          {
            texte:
              "Les Sons of Horus font les Attaques de Volée avec leur Caractéristique de Capacité de Tir entière.",
            style: "bold",
          },
          {
            texte:
              "Quand une Figurine ayant cette Règle Spéciale fait des Attaques de Volée, elle n'est pas réduite à Tirer au Jugé.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Sons of Horus peut choisir Frappe Sans Merci à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Frappe Sans Merci", style: "bold" },
          {
            texte:
              "Quand cette Posture est choisie, la Figurine du Joueur en Contrôle gagne la Règle Spéciale Phage (E).",
            style: "bold",
          },
          {
            texte:
              "On ne peut choisir cette Posture qu'à la première Étape de Confrontation d'un Défi impliquant cette Figurine. Tant que cette Posture est adoptée, toute Arme que cette Figurine utilise au cours de ce Défi gagne la Règle Spéciale Phage (E) pour la durée de cette Étape de Frappe.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Sons of Horus peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Orgueil du Guerrier", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive d'ignorer les Défis d'un adversaire dont la Caractéristique de Capacité de Combat est inférieure.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Le Joueur Réactif peut déclarer cette Réaction Avancée Orgueil du Guerrier quand une Unité composée de Figurines qui ont le Trait Sons of Horus est en Combat avec une Unité ennemie et que le Joueur Actif choisit une Figurine pour en faire le Protagoniste.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer une Réaction Avancée Orgueil du Guerrier, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : Pour une Réaction Avancée Orgueil du Guerrier, l'Unité Cible est toujours l'Unité qui inclut la Figurine ennemie choisie comme Protagoniste. L'Unité Réactive est l'Unité comprenant au moins une Figurine qui a le Trait Sons of Horus susceptible d'être choisie comme Antagoniste.",
          },
          {
            texte:
              "Processus : Si la Caractéristique de Capacité de Combat du Protagoniste a une Valeur de Base inférieure à celle de toutes les Figurines de l'Unité Réactive potentiellement éligibles à relever le Défi, le Joueur Réactif a le droit de ne pas relever le Défi. Dans ce cas, la Sous-phase de Défi prend immédiatement fin et aucune Figurine n'est sujette au Statut Tactique En Disgrâce.",
          },
        ],
      },
    ],
  },
  /* --- Légion XVII — Word Bearers --- */
  XVII: {
    nomRite: "Legio Astartes Word Bearers",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Word Bearers (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Conviction Inébranlable", style: "bold" },
          {
            texte:
              "Les Word Bearers gagnent des Points de Résolution de Combat bonus.",
            style: "bold",
          },
          {
            texte:
              "Quand on résout un Combat à la Sous-phase de Résolution de la Phase d'Assaut, on marque 1 Point de Résolution de Combat si au moins une Figurine amie impliquée dans ce Combat a le Trait Word Bearers.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Word Bearers peut choisir Supplier les Dieux à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Supplier les Dieux", style: "bold" },
          {
            texte:
              "Cette Posture permet au Joueur en Contrôle de faire un Test de Volonté pour modifier ses Caractéristiques.",
            style: "bold",
          },
          {
            texte:
              "On ne peut choisir cette Posture qu'à la première Étape de Confrontation d'un Défi impliquant cette Figurine. Si cette Posture est choisie, le Joueur en Contrôle fait immédiatement un Test de Volonté pour cette Figurine. Si le Test est réussi, jusqu'à la fin de cette Sous-phase de Défi, cette Figurine ajoute +1 à ses Caractéristiques de Force et d'Attaques. Si le Test est raté, cette Figurine subit 1 Blessure avec une Caractéristique de PA de 2 et une Caractéristique de Dégâts de 1. On ne peut tenter aucun Jet de Sauvegarde ni de Mitigation de Dégâts pour défausser cette Blessure.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Word Bearers peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Glorieux Martyre", style: "bold" },
          {
            texte:
              "Cette Réaction permet au Joueur en Contrôle d'allouer toutes les Blessures infligées par un Groupe de Tirs à une seule et même Figurine de son choix.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Glorieux Martyre à la Phase de Tir, à l'Étape 5 de la séquence d'Attaque de Tir de n'importe quelle Attaque de Tir faite par le Joueur Actif ciblant une Unité composée uniquement de Figurines qui ont le Trait Word Bearers.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Glorieux Martyre, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : Pour la Réaction Avancée Glorieux Martyre, l'Unité Réactive est toujours l'Unité Cible de l'Attaque de Tir qui déclenche la Réaction.",
          },
          {
            texte:
              "Processus : À l'Étape 5 de la séquence d'Attaque de Tir, le Joueur Réactif doit choisir une Figurine de l'Unité Réactive. Jusqu'à ce que le Groupe de Tirs en cours et les éventuels Groupes de Tirs qui en découlent soient résolus, seule la Figurine choisie peut être la Figurine Cible. Si cette Figurine est Retirée comme Perte, on défausse le reste du Groupe de Tirs et des éventuels Groupes de Tirs qui en découlent, puis le Joueur Actif passe à l'Étape 10 de l'Attaque de Tir.",
          },
        ],
      },
    ],
  },
  /* --- Légion XIV — Death Guard --- */
  XIV: {
    nomRite: "Legio Astartes Death Guard",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Death Guard (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Avance Résolue", style: "bold" },
          {
            texte:
              "Les Figurines ayant cette Règle Spéciale peuvent se Déplacer et bénéficier de la Règle Spéciale Lourde (X).",
            style: "bold",
          },
          {
            texte:
              "Une Figurine ayant cette Règle Spéciale qui ne s'est pas Déplacée de plus de 4\" à la Phase de Mouvement et n'a pas Foncé peut malgré cela bénéficier d'une quelconque variante de la Règle Spéciale Lourde (X) des Armes dont elle dispose. De plus, le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale peut ignorer les Modificateurs négatifs à la Caractéristique de Mouvement de cette Figurine dus au déplacement en Terrain Difficile.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Death Guard peut choisir Résistance Inébranlable à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Résistance Inébranlable", style: "bold" },
          {
            texte:
              "Cette Posture permet à une Figurine d'augmenter sa Caractéristique d'Endurance.",
            style: "bold",
          },
          {
            texte:
              "Si cette Posture est choisie, on remplace la Caractéristique d'Endurance de la Figurine qui l'adopte par la Valeur de Base de la Caractéristique de Capacité de Combat de la Figurine adverse pour la durée de l'Étape de Frappe suivante.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Death Guard peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Endurance de Barbarus", style: "bold" },
          {
            texte:
              "Cette Réaction confère à l'Unité Réactive un Jet de Mitigation de Dégâts et lui permet de se remettre des Statuts Tactiques.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Endurance de Barbarus à l'Étape 4 de toute Attaque de Tir déclarée par le Joueur Actif à la Phase de Tir, qui cible une Unité composée uniquement de Figurines qui ont le Trait Death Guard sans être de Type Véhicule.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Endurance de Barbarus, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont l'Attaque de Tir déclenche la Réaction. L'Unité Réactive est toujours l'Unité déclarée comme cible de l'Attaque de Tir qui déclenche cette Réaction.",
          },
          {
            texte:
              "Processus : 1) Toutes les Figurines de l'Unité Réactive sont immédiatement soulagées de tous les Statuts Tactiques. 2) Pour la durée de la Phase de Tir en cours, toutes les Figurines de l'Unité Réactive gagnent la Règle Spéciale Insensible à la Douleur (5+). 3) Pour la durée de la Phase de Tir en cours, le Joueur Réactif réussit automatiquement tout Test de Sang-froid ou Test de Commandement fait pour l'Unité Réactive.",
          },
        ],
      },
    ],
  },
  /* --- Légion XIX — Raven Guard --- */
  XIX: {
    nomRite: "Legio Astartes Raven Guard",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Raven Guard (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Marcheurs de l'Ombre", style: "bold" },
          {
            texte:
              "Les Attaques de Tir à grande distance ont plus de mal à toucher les Figurines de la Raven Guard.",
            style: "bold",
          },
          {
            texte:
              "Quand une Unité composée uniquement de Figurines ayant cette Règle Spéciale est la cible d'une Attaque de Tir, toutes les attaques doivent se faire au Jugé dès lors que la distance entre l'Unité Cible et la plus proche Figurine de l'Unité Attaquante est d'au moins 18\".",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Raven Guard peut choisir Frappe de Décapitation à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Frappe de Décapitation", style: "bold" },
          {
            texte:
              "Cette Posture permet à la Figurine de porter une attaque en premier, puis de la faire suivre par les attaques restantes si la première est réussie.",
            style: "bold",
          },
          {
            texte:
              "On peut choisir cette Posture une fois par Défi. Quand on la choisit, on ne fait pas de Jet de Concentration, au lieu de quoi le Joueur en Contrôle de la Figurine qui adopte cette Posture fait une seule attaque à la fin de l'Étape de Concentration. Si le Jet de Touche et le Jet de Blessure faits pour cette attaque réussissent tous les deux (à savoir qu'ils atteignent leur Nombre Cible), le Joueur en Contrôle de la Figurine qui adopte cette Posture peut alors faire le reste des attaques que ladite Figurine a le droit de faire à l'Étape de Frappe en cours, moins l'unique attaque déjà faite. Si le Jet de Touche ou le Jet de Blessure pour l'attaque initiale échoue, la Figurine qui adopte cette Posture ne peut plus faire d'Attaques à cette Étape de Frappe.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Raven Guard peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Voile d'Ombre", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive de se Déplacer quand une Attaque de Tir la cible, et de gagner un Jet de Mitigation de Dégâts pour la durée de la Phase de Tir.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Voile d'Ombre quand le Joueur Actif cible avec une Attaque de Tir une Unité sous son contrôle composée uniquement de Figurines qui ont le Trait Raven Guard sans être de Type Véhicule.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Voile d'Ombre, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : Pour une Réaction Avancée Voile d'Ombre, l'Unité Réactive est toujours l'Unité cible de l'Attaque de Tir qui déclenche cette Réaction.",
          },
          {
            texte:
              "Processus : 1) On peut Déplacer selon les règles normales toutes les Figurines de l'Unité Réactive d'une distance égale à la Valeur de leur Caractéristique d'Initiative, mais sans avoir le droit de les faire Foncer. Si, après ce Déplacement, il s'avère qu'aucune Figurine de l'Unité Cible n'est en Ligne de Vue et/ou à Portée de la moindre Figurine de l'Unité Attaquante, le Joueur Actif n'a pas le droit de choisir une autre cible pour cette Unité Attaquante à la Phase de Tir en cours. 2) Une fois que le Joueur Réactif a résolu ce Déplacement, les Figurines de l'Unité Réactive gagnent toutes la Règle Spéciale Dissimulation (5+) pour le reste de la Phase de Tir en cours, et le Joueur Actif peut passer à l'Étape 2 de la séquence d'Attaque de Tir.",
          },
        ],
      },
    ],
  },
  /* --- Légion V — White Scars --- */
  V: {
    nomRite: "Legio Astartes White Scars",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait White Scars (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Prompts à Agir", style: "bold" },
          {
            texte:
              "Le Joueur White Scars peut augmenter la Caractéristique de Mouvement de ses Figurines.",
            style: "bold",
          },
          {
            texte:
              "Au début de n'importe lequel de ses Tours de Joueur, le Joueur en Contrôle a le droit d'augmenter la Caractéristique de Mouvement de toute Figurine ayant cette Règle Spéciale et une Caractéristique de Mouvement d'une Valeur de Base d'au moins 1, en appliquant un modificateur de +2 à cette Caractéristique jusqu'à la fin de ce Tour de Joueur.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait White Scars peut choisir La Voie du Guerrier à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "La Voie du Guerrier", style: "bold" },
          {
            texte:
              "Le Joueur en Contrôle peut tenter de gagner un bonus au Jet de Concentration.",
            style: "bold",
          },
          {
            texte:
              "Quand cette Posture est choisie, avant de faire le Jet de Concentration, le Joueur en Contrôle doit déclarer s'il choisit de « Frapper Bas » (prédire que le résultat du prochain Jet de Concentration sera de 1 à 3 avant tout modificateur) ou de « Frapper Haut » (prédire que le résultat du prochain Jet de Concentration sera de 4 à 6 avant tout modificateur). Si le résultat du Jet de Concentration correspond à son pronostic, il peut ignorer tous les modificateurs négatifs et n'appliquer que les modificateurs positifs à son Jet de Concentration.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait White Scars peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "À la Poursuite du Vent", style: "bold" },
          {
            texte:
              "Cette Réaction Avancée permet au Joueur en Contrôle de faire un Déplacement de plus avec l'Unité Réactive.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Le Joueur Réactif peut déclarer une Réaction Avancée À la Poursuite du Vent à l'Étape 2 du processus de la Sous-phase de Déplacement, si une Unité ennemie finit un Déplacement à 12\" et en Ligne de Vue d'une Unité uniquement composée de Figurines qui ont le Trait White Scars sous le contrôle du Joueur Réactif.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer une Réaction Avancée À la Poursuite du Vent, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont le Déplacement déclenche la Réaction Avancée. Une fois le coût payé, le Joueur Réactif doit choisir une Unité sous son contrôle uniquement composée de Figurines qui ont le Trait White Scars, à 12\" et en Ligne de Vue de l'Unité Cible. L'Unité choisie est l'Unité Réactive.",
          },
          {
            texte:
              "Processus : 1) Une fois que l'Unité Cible a fini son Déplacement, le Joueur Réactif peut en faire un avec l'Unité Réactive, selon les Règles normales de Mouvement, en appliquant les éventuels modificateurs dus au Terrain Difficile et en faisant le cas échéant des Jets de Terrain Dangereux, mais l'Unité Réactive ne peut pas Foncer. 2) Une fois que l'Unité Réactive s'est déplacée, le Joueur Actif doit reprendre et achever sa Phase de Mouvement.",
          },
        ],
      },
    ],
  },
  /* --- Légion IX — Blood Angels --- */
  IX: {
    nomRite: "Legio Astartes Blood Angels",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Blood Angels (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Fureur Carmin", style: "bold" },
          {
            texte:
              "Quand les Blood Angels Chargent avec succès, la Force de leurs Attaques augmente.",
            style: "bold",
          },
          {
            texte:
              "À n'importe quel Tour auquel les Figurines ayant cette Règle Spéciale ont fait un Mouvement de Charge, on modifie de +1 la Valeur de leur Caractéristique de Force jusqu'à la fin du Tour.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Blood Angels peut choisir Asservi à la Soif Rouge à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Asservi à la Soif Rouge", style: "bold" },
          {
            texte:
              "Cette Figurine peut ignorer les modificateurs dus aux PV perdus, mais elle ne gagne pas de Soutien Extérieur.",
            style: "bold",
          },
          {
            texte:
              "Si cette Posture est choisie, la Figurine qui l'adopte peut ignorer tous les modificateurs négatifs au Jet de Concentration dus aux Points de Vie perdus, et on modifie de +1 la Caractéristique de Dégâts de chaque Blessure infligée à l'adversaire. Tant que la Figurine adopte cette Posture, elle ne gagne aucun bonus au Jet de Concentration dû au Soutien Extérieur.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités uniquement composées de Figurines qui ont le Trait Blood Angels peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Le Courroux des Anges", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive d'avancer vers une Unité ennemie qui la cible avec une Attaque de Tir.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Le Courroux des Anges à la Phase de Tir, à l'Étape 4 de la séquence d'Attaque de Tir de toute Attaque de Tir faite par le Joueur Actif qui cible une Unité sous le contrôle du Joueur Réactif composée uniquement de Figurines qui ont le Trait Blood Angels.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Le Courroux des Anges, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont l'Attaque de Tir déclenche la Réaction. L'Unité Réactive est toujours l'Unité ciblée par l'Attaque de Tir qui déclenche la Réaction.",
          },
          {
            texte:
              "Processus : 1) Une fois que la Réaction Avancée Le Courroux des Anges a été déclarée, le Joueur Actif doit résoudre normalement les Étapes restantes du processus d'Attaque de Tir, jusqu'au début de l'Étape 11. 2) Sitôt résolue l'Étape 11 de l'Attaque de Tir qui a déclenché cette Réaction, chaque Figurine de l'Unité Réactive doit se Déplacer selon la procédure d'un Déplacement normal, droit vers la plus proche Figurine de l'Unité Cible, en parcourant la distance maximum possible tout en restant à au moins 1\" de toute Figurine ennemie. 3) Après avoir résolu ce Déplacement, si au moins une Figurine de l'Unité Réactive est à 6\" d'une Figurine de l'Unité Cible, le Joueur en Contrôle de l'Unité Cible doit faire pour elle un Test de Sang-froid à la Sous-phase de Moral du même Tour de Joueur. Si ce Test est un échec, toutes les Figurines de l'Unité Cible gagnent le Statut Fixée.",
          },
        ],
      },
    ],
  },
  /* --- Légion X — Iron Hands --- */
  X: {
    nomRite: "Legio Astartes Iron Hands",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Iron Hands (hormis Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Les Écailles de la Gorgone", style: "bold" },
          {
            texte:
              "Les Attaques de Tir qui ciblent les Iron Hands subissent un malus à la Force.",
            style: "bold",
          },
          {
            texte:
              "On modifie de -1 la Force de Tir des attaques faites au cours d'une Attaque de Tir quand on résout les Jets de Blessure contre une Unité composée uniquement de Figurines ayant cette Règle Spéciale.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Iron Hands peut choisir Une Légion à Lui Seul à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Une Légion à Lui Seul", style: "bold" },
          {
            texte:
              "La Figurine bénéficie davantage du Soutien Extérieur quand elle adopte cette Posture.",
            style: "bold",
          },
          {
            texte:
              "Quand on choisit cette Posture, la Figurine qui l'adopte gagne le double du bonus normal à son Jet de Concentration que lui vaut le Soutien Extérieur dont elle bénéficie. De plus, quand elle adopte cette Posture, son adversaire ne peut gagner au maximum qu'un bonus de +2 du fait de son propre Soutien Extérieur.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités uniquement composées de Figurines qui ont le Trait Iron Hands peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Animosité de la Gorgone", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive de faire une Attaque de Tir ciblant une Unité en Charge.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Animosité de la Gorgone au début de l'Étape 3 du processus de Charge de n'importe quelle Charge déclarée par le Joueur Actif qui cible une Unité sous le contrôle du Joueur Réactif, Unité composée uniquement de Figurines qui ont le Trait Iron Hands.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Animosité de la Gorgone, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont la Charge déclenche la Réaction Avancée. L'Unité Réactive est toujours l'Unité déclarée comme cible de la Charge qui déclenche cette Réaction.",
          },
          {
            texte:
              "Processus : 1) Une fois que la Réaction Avancée Animosité de la Gorgone a été déclarée, le Joueur Réactif fait une Attaque de Tir avec l'Unité Réactive. 2) Cette Attaque de Tir doit cibler l'Unité Cible. Elle se fait à la Capacité de Tir entière et non au Jugé, et peut se faire avec n'importe quelle Arme de Tir. Jusqu'à ce que cette Attaque de Tir soit résolue, on modifie de +1 la Caractéristique de Puissance de Feu des Armes choisies pour l'exécuter, et elles gagnent la Règle Spéciale Surcharge (1). Si elles ont déjà la Règle Spéciale Surcharge (X), on augmente de +1 la valeur de X de ladite Règle Spéciale. 3) Après avoir résolu cette Attaque de Tir, le Joueur Actif passe à l'Étape 3 de la Charge normalement. Le Joueur Réactif ne peut pas faire d'Attaques de Volée à l'Étape 4 de la Charge, même si le Joueur Actif choisit de le faire.",
          },
        ],
      },
    ],
  },
  /* --- Légion III — Emperor’s Children · Rite « Legio Astartes » --- */
  "legio-astartes-emperors-children": {
    nomRite: "Legio Astartes Emperor's Children",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Emperor's Children (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Exécution Impeccable", style: "bold" },
          {
            texte:
              "Les Emperor's Children gagnent un bonus à l'Initiative quand ils Chargent avec succès.",
            style: "bold",
          },
          {
            texte:
              "À chaque Tour auquel elles ont fait un Mouvement de Charge, les Figurines ayant cette Règle Spéciale gagnent un modificateur additionnel de +1 à leur Initiative en Combat jusqu'à la fin de la Phase.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Emperor's Children peut choisir Parangon d'Excellence à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Parangon d'Excellence", style: "bold" },
          {
            texte:
              "Cette Posture accorde au Joueur en Contrôle un bonus au Jet de Concentration au premier round d'un Défi.",
            style: "bold",
          },
          {
            texte:
              "On ne peut choisir cette Posture qu'à la première Étape de Confrontation d'un Défi impliquant cette Figurine. Tant que cette Posture est adoptée, à l'Étape de Concentration, le Joueur en Contrôle gagne un modificateur de +2 au Jet de Concentration.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Emperor's Children peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Parade Parfaite", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive de Charger une Unité ennemie qui vient elle-même de Charger.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Parade Parfaite à la fin de l'Étape 3 du processus de Charge d'une quelconque Charge déclarée par le Joueur Actif qui cible une Unité sous le contrôle du Joueur Réactif composée uniquement de Figurines qui ont le Trait Emperor's Children.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Parade Parfaite, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont la Charge déclenche la Réaction. L'Unité Réactive est toujours l'Unité déclarée comme cible de la Charge qui déclenche cette Réaction.",
          },
          {
            texte:
              "Processus : 1) Une fois cette Réaction déclarée, le Joueur Réactif doit faire un Jet de Charge pour l'Unité Réactive. 2) Si le résultat du Jet de Charge s'avère suffisant pour amener une Figurine de l'Unité Réactive en Contact Socle à Socle avec une Figurine de l'Unité Cible, on fait un Mouvement de Charge et les Unités sont Verrouillées en Combat. Aucune Figurine de l'Unité Cible ne peut revendiquer de bonus dû à une Règle Spéciale qui exige d'avoir réussi une Charge, tandis que les Figurines de l'Unité Réactive gagnent les bonus des éventuelles Règles Spéciales qui s'appliquent à ladite Unité en cas de Charge réussie. 3) Si le résultat du Jet de Charge n'est pas suffisant pour amener la moindre Figurine de l'Unité Réactive en Contact Socle à Socle avec une Figurine de l'Unité Cible, on ne fait aucun Mouvement de Charge et les Joueurs passent à l'Étape 4 du processus de Charge.",
          },
        ],
      },
    ],
  },
  /* --- Légion III — Emperor’s Children · Rite « Legio Hereticus » --- */
  "legio-hereticus-emperors-children": {
    nomRite: "Legio Hereticus Emperor's Children",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Emperor's Children (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Seigneurs de la Prodigalité", style: "bold" },
          {
            texte:
              "Le Joueur en Contrôle a le droit de rendre une Unité Stupéfiée quand elle est la cible d'une Attaque de Tir.",
            style: "bold",
          },
          {
            texte:
              "Après qu'on ait résolu une Attaque de Tir qui cible une Unité composée uniquement de Figurines ayant cette Règle Spéciale, le Joueur en Contrôle de ladite Unité a le droit de la rendre Stupéfiée.",
          },
          { texte: "Stupéfiée", style: "bold" },
          {
            texte:
              "Quand une Unité devient Stupéfiée, on retire tous les Statuts Tactiques qui l'affectent. De plus, tant qu'une Unité est Stupéfiée : les Figurines de l'Unité ont la Règle Spéciale Insensible à la Douleur (6+) ; on modifie de +1 la Caractéristique de Force des Figurines de l'Unité ; les Figurines de l'Unité ne peuvent gagner aucun Statut Tactique ; le Joueur en Contrôle d'une Unité Stupéfiée ne peut déclarer aucune Réaction pour ladite Unité, et il doit faire au jugé toutes les Attaques de Tir qu'il ferait pour elle ; à la Sous-phase des Effets de fin de Phase de Fin, le Joueur en Contrôle doit faire un Test de Sang-froid pour chaque Unité de son Armée qui est Stupéfiée — si le Test réussit, l'Unité concernée n'est plus Stupéfiée.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Emperor's Children peut choisir Le Miroir Brisé à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Le Miroir Brisé", style: "bold" },
          {
            texte:
              "Quand cette Posture est choisie, le Joueur en Contrôle double le bonus que lui confère le Soutien Extérieur, en sus d'un autre bonus quand l'Unité est Stupéfiée.",
            style: "bold",
          },
          {
            texte:
              "Si cette Posture est choisie, on double le modificateur normal de Soutien Extérieur dont la Figurine bénéficie à l'Étape de Concentration. Si l'Unité dont cette Figurine fait partie est Stupéfiée, on ajoute un modificateur supplémentaire de +1.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Emperor's Children peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Désir Retors", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive de devenir Stupéfiée quand elle est Chargée.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Le Joueur Réactif peut déclarer la Réaction Avancée Désir Retors à la fin de l'Étape 2 d'une Charge déclarée par le Joueur Actif qui cible une Unité sous le contrôle du Joueur Réactif composée uniquement de Figurines qui ont le Trait Emperor's Children.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer la Réaction Avancée Désir Retors, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont la Charge déclenche cette Réaction. L'Unité Réactive est toujours l'Unité déclarée cible de la Charge qui déclenche cette Réaction.",
          },
          {
            texte:
              "Processus : Une fois cette Réaction déclarée, l'Unité Réactive devient Stupéfiée, et pour la durée de cette Phase d'Assaut, les Figurines de ladite Unité gagnent la Règle Spéciale Insensible à la Douleur (5+).",
          },
        ],
      },
    ],
  },
  /* --- Légion XII — World Eaters · Rite « Legio Astartes » --- */
  "legio-astartes-world-eaters": {
    nomRite: "Legio Astartes World Eaters",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait World Eaters (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Violence Incarnée", style: "bold" },
          {
            texte:
              "Quand ils Chargent, les World Eaters ont un bonus de +1 à leur Caractéristique d'Attaques.",
            style: "bold",
          },
          {
            texte:
              "À chaque Tour auquel elles ont fait un Mouvement de Charge, les Figurines ayant cette Règle Spéciale modifient de +1 la Valeur de leur Caractéristique d'Attaques jusqu'à la fin de la Phase.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait World Eaters peut choisir Tuerie Débordante à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Tuerie Débordante", style: "bold" },
          {
            texte:
              "Cette Posture permet d'allouer des blessures aux Figurines ennemies hors du Défi quand l'adversaire est Retiré comme Perte.",
            style: "bold",
          },
          {
            texte:
              "Si cette Posture est choisie, quand cette Figurine fait des attaques à l'Étape de Frappe, si la Figurine qu'elle affronte en Défi est Retirée comme Perte, les blessures en excès doivent être allouées à d'autres Figurines ennemies éligibles impliquées dans le même Combat selon les Règles normales.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait World Eaters peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Déferlante Brutale", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive de Charger une Unité qui la cible avec une Attaque de Tir.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Une fois par Bataille, le Joueur Réactif peut déclarer la Réaction Avancée Déferlante Brutale à l'Étape 4 d'une Attaque de Tir ciblant une Unité composée uniquement de Figurines qui ont le Trait World Eaters et ne sont pas de Type Véhicule.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions.",
          },
          {
            texte:
              "Processus : 1) Pour la durée de la Phase de Tir en cours, toutes les Figurines de l'Unité Réactive gagnent la Règle Spéciale Guerrier Éternel (1). 2) Sitôt résolue l'Étape 11 de l'Attaque de Tir qui a déclenché cette Réaction, le Joueur Réactif doit faire un Jet de Charge pour l'Unité Réactive. 3) Si le résultat du Jet de Charge n'est pas suffisant pour amener la moindre Figurine de l'Unité Réactive en Contact Socle à Socle avec une Figurine de l'Unité Cible, on ne fait aucun Mouvement de Charge.",
          },
        ],
      },
    ],
  },
  /* --- Légion XII — World Eaters · Rite « Legio Hereticus » --- */
  "legio-hereticus-world-eaters": {
    nomRite: "Legio Hereticus World Eaters",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait World Eaters (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "La Morsure des Clous", style: "bold" },
          {
            texte:
              "Le Joueur en Contrôle peut Livrer aux Clous une Unité de World Eaters qui rate un Test de Commandement.",
            style: "bold",
          },
          {
            texte:
              "Quand une Unité composée uniquement de Figurines ayant cette Règle Spéciale rate un Test de Commandement, son joueur en Contrôle a le droit de la Livrer aux Clous.",
          },
          { texte: "Livrée aux Clous", style: "bold" },
          {
            texte:
              "Quand une Unité devient Livrée aux Clous, on retire tous les Statuts Tactiques qui l'affectent. De plus, tant qu'une Unité est Livrée aux Clous : les Figurines de l'Unité peuvent ajouter +1\" à la distance parcourue lors d'un Mouvement de Positionnement ; on modifie de +1 la Valeur de la Caractéristique d'Attaques des Figurines de l'Unité ; on considère que les Figurines de l'Unité ont une Caractéristique de Commandement, de Sang-froid et de Volonté de 10 (sauf si elle est plus élevée normalement) ; au début de la Sous-phase de Charge du joueur en Contrôle, si elle se trouve à 12\" de la moindre Figurine ennemie, l'Unité doit faire un Mouvement de Charge (s'il y a plusieurs Unités ennemies à 12\", le joueur en Contrôle de l'Unité doit désigner l'Unité ennemie la plus proche).",
          },
          {
            texte:
              "Au début de la Sous-phase de Charge du joueur en Contrôle, s'il n'y a aucune Unité ennemie à 12\" d'une Unité Livrée aux Clous, cette dernière n'est plus Livrée aux Clous.",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait World Eaters peut choisir Démembrement Brutal à la place d'une autre accessible à cette Figurine.",
          },
          { texte: "Démembrement Brutal", style: "bold" },
          {
            texte:
              "Tant que cette Posture est adoptée, si la Figurine ennemie est Retirée comme Perte à l'Étape de Frappe, à l'Étape de Gloire suivante, le Joueur en Contrôle gagne 2 Points de Résolution de Combat en plus.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait World Eaters peut dépenser des Points de Réaction pour effectuer la Réaction Avancée suivante :",
          },
          { texte: "Charge Furieuse", style: "bold" },
          {
            texte:
              "Cette Réaction permet à l'Unité Réactive de se Livrer aux Clous après l'Étape de Volée d'une Charge.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Le Joueur Réactif peut déclarer une Réaction Avancée Charge Furieuse à la fin de l'Étape 4 d'une Charge déclarée par le Joueur Actif ciblant une Unité composée uniquement de Figurines qui ont le Trait World Eaters, si au moins une Figurine de l'Unité Cible a été Retirée comme Perte suite aux Attaques de Volée.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions.",
          },
          {
            texte:
              "Processus : 1) Une fois cette Réaction déclarée, l'Unité Cible devient Livrée aux Clous. 2) Le Joueur Réactif doit alors faire un Jet de Charge pour l'Unité Réactive. 3) Si le résultat du Jet de Charge n'est pas suffisant pour amener la moindre Figurine de l'Unité Réactive en Contact Socle à Socle avec une Figurine de l'Unité Cible, on ne fait aucun Mouvement de Charge et les Joueurs passent à l'Étape 5 de la procédure de Charge.",
          },
        ],
      },
    ],
  },
  /* --- Légion XX — Alpha Legion --- */
  XX: {
    nomRite: "Legio Astartes Alpha Legion",
    sections: [
      {
        titre: "Tactica de Légion",
        paragraphes: [
          {
            texte:
              "Toutes les Figurines qui ont le Trait Alpha Legion (sauf les Figurines de Type Véhicule) sont sujettes à la Règle Spéciale suivante :",
          },
          { texte: "Mensonges et Obscurcissement", style: "bold" },
          {
            texte:
              "Les Figurines de l'Alpha Legion comptent comme se trouvant plus loin qu'elles ne le sont en réalité.",
            style: "bold",
          },
          {
            texte:
              "On considère toujours qu'une Figurine ayant cette Règle Spéciale se trouve à 2\" plus loin qu'en réalité, quand on mesure la portée qui sépare cette Figurine ennemie pour ce qui est de résoudre une Attaque de Tir, une Charge ou lorsqu'on déclare une Réaction déclarée par la Figurine ou Unité ennemie (cela se cumule à tous les autres modificateurs à la portée imposés par des Règles Spéciales).",
          },
        ],
      },
      {
        titre: "Posture",
        paragraphes: [
          {
            texte:
              "Quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Alpha Legion peut choisir Je Suis Alpharius à la place de toute autre accessible à cette Figurine.",
          },
          { texte: "Je Suis Alpharius", style: "bold" },
          {
            texte:
              "Quand on choisit cette Posture, on réduit l'Initiative en Combat de la Figurine du Joueur Adverse.",
            style: "bold",
          },
          {
            texte:
              "On ne peut choisir cette Posture qu'à la première Étape de Confrontation d'un Défi impliquant cette Figurine. Si cette Posture est choisie, l'Initiative en Combat de la Figurine adverse en Défi est fixée à « 1 » jusqu'à la fin de cette Étape de Frappe.",
          },
        ],
      },
      {
        titre: "Réaction Avancée",
        paragraphes: [
          {
            texte:
              "Le Joueur en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Alpha Legion peuvent effectuer la Réaction Avancée suivante, dépensant des Points de Réactions pour cela :",
          },
          { texte: "De la Poudre aux Yeux", style: "bold" },
          {
            texte:
              "Cette Réaction change le Nombre Cible des Jets de Touche de Précision faits contre l'Unité Réactive.",
            style: "bold",
          },
          {
            texte:
              "Déclencheur : Le Joueur Réactif peut déclarer cette Réaction De la Poudre aux Yeux à la Phase de Tir, à l'Étape 3 de la séquence d'Attaque de Tir de n'importe quelle Attaque de Tir faite par le Joueur Actif qui cible une Unité composée uniquement de Figurines qui ont le Trait Alpha Legion.",
          },
          {
            texte:
              "Coût : Le Joueur Réactif doit dépenser 1 point de son Attribution de Réactions pour déclarer cette Réaction Avancée De la Poudre aux Yeux, coût à payer dès la déclaration.",
          },
          {
            texte:
              "Cible : L'Unité Cible est toujours l'Unité dont l'Attaque de Tir déclenche la Réaction. Le Joueur Réactif est toujours l'Unité déclarée comme cible de l'Attaque de Tir qui déclenche la Réaction.",
          },
          {
            texte:
              "Processus : Une fois cette Réaction déclarée, jusqu'à ce que l'Attaque de Tir de l'Unité Cible soit résolue, les Attaques de Tir ayant la Règle Spéciale Précision (X) n'infligent les effets de celle-ci que sur un Jet de Touche de 6+.",
          },
        ],
      },
    ],
  },
};

/* ----------------------------------------------------------
   DOCTRINES DE COHORTE (livre d'armée Solar Auxilia, Liber Auxilia
   p. 11-16) : menu « Doctrine de Cohorte » des paramètres de la partie
   (js/organigramme.js, Faction Solar Auxilia uniquement) — un unique
   choix obligatoire par Armée avant de pouvoir ajouter des Unités (voir
   actualiserVerrouLegion, js/unites.js). Sans effet sur l'accessibilité
   d'une Unité en particulier (aucun champ Unité ne filtre sur une
   Doctrine précise) — texte de Règle Spéciale (Tactica de Cohorte +
   Détachements Additionnels) indexé par son nom (2e élément de chaque
   paire) dans REGLES_DIVERSES, js/regles-data.js. Constante globale
   (plutôt que locale à Organigramme comme avant) : consommée aussi par
   js/unites.js pour la page de garde PDF/Word, même principe que
   RITE_DE_GUERRE_LEGION et DESIGNATIONS_LEGIONES_AUXILIA ci-dessous.
   ---------------------------------------------------------- */
const DOCTRINES_DE_COHORTE = [
  ["ultima", "Cohorte Ultima"],
  ["solaire", "Cohorte Solaire"],
  ["reconnaissance", "Cohorte de Reconnaissance"],
  ["mecanisee", "Cohorte Mécanisée"],
  ["siege", "Cohorte de Siège"],
  ["fer", "Cohorte de Fer"],
  // Journal Tactica : Prospero Burns — Allégeance Loyaliste uniquement,
  // incompatible avec une Désignation de Legiones Auxilia (vérifié par
  // validerArmee(), js/organigramme.js).
  ["oblitum", "Cohorte Oblitum"],
  // Journal Tactica : The Battle for the Signus Cluster — Allégeance
  // Renégate uniquement (vérifié par validerArmee(), js/organigramme.js).
  ["sublime", "Cohorte Sublime"],
];

/* ----------------------------------------------------------
   DÉSIGNATIONS DE LEGIONES AUXILIA (livre Legiones Auxilia intégré
   au Liber Auxilia, p. 50-84) : menu « Désignation de Legiones
   Auxilia » des paramètres de la partie (js/organigramme.js, Faction
   Solar Auxilia uniquement), un choix optionnel par Armée — à la
   différence de la Doctrine de Cohorte, aucune Unité n'en dépend pour
   être ajoutable (voir actualiserVerrouLegion, js/unites.js). Chaque
   Désignation donne accès à une Réaction Avancée thématique en partie
   (texte condensé dans REGLES_DIVERSES, js/regles-data.js, indexé par
   son nom `reaction` ci-dessous), en l'échange d'une autre Réaction
   standard qu'elle rend indisponible (texte non reproduit ici — voir
   le livre en cas de doute). `legion` = id LEGIONS. Une par Légion
   couverte par ce livre (16 des 18 Légions de Space Marines ; II et
   XI restent des Légions Perdues, non représentées).
   Non modélisé (gap documenté plutôt qu'une fausse restriction) : la
   règle p. 50 qui interdit cette Désignation dès qu'une Figurine du
   Détachement Principal porte un Trait [Legiones Astartes] d'une
   AUTRE Légion que celle indiquée — ce site ne vérifie pas les Traits
   figurine par figurine (voir la même limitation documentée pour
   `traitRequis` ci-dessous, AVANTAGES_PRINCIPAUX) ; le choix reste
   donc libre ici, à valider soi-même contre le livre.
   ---------------------------------------------------------- */
const DESIGNATIONS_LEGIONES_AUXILIA = [
  {
    id: "chasseurs-calibanites",
    nom: "Chasseurs Calibanites",
    legion: "I",
    legionNom: "Dark Angels",
    reaction: "Abattez-le!",
  },
  {
    id: "palatins-archites",
    nom: "Palatins Archites",
    legion: "III",
    legionNom: "Emperor's Children",
    reaction: "Redoubler",
  },
  {
    id: "thorakites-selucides",
    nom: "Thorakites Sélucides",
    legion: "IV",
    legionNom: "Iron Warriors",
    reaction: "Endurer la Tourmente",
  },
  {
    id: "limitanei-chogoriens",
    nom: "Limitanei Chogoriens",
    legion: "V",
    legionNom: "White Scars",
    reaction: "Terrain d'Élection",
  },
  {
    id: "kaerls-fenrissiens",
    nom: "Kaerls Fenrissiens",
    legion: "VI",
    legionNom: "Space Wolves",
    reaction: "Frappe de Chasseur",
  },
  {
    id: "phalangites-dinwit",
    nom: "Phalangites d'Inwit",
    legion: "VII",
    legionNom: "Imperial Fists",
    reaction: "Rempart Inexpugnable",
  },
  {
    id: "damnatii-nostramiens",
    nom: "Damnatii Nostramiens",
    legion: "VIII",
    legionNom: "Night Lords",
    reaction: "Brouillard de Combat",
  },
  {
    id: "elevatii-saiphains",
    nom: "Elevatii Saiphains",
    legion: "IX",
    legionNom: "Blood Angels",
    reaction: "Contre-assaut",
  },
  {
    id: "suaire-de-chaines-medusien",
    nom: "Suaire de Chaînes Médusien",
    legion: "X",
    legionNom: "Iron Hands",
    reaction: "Augmentations Cérébrales",
  },
  {
    id: "thraexii-nagrakals",
    nom: "Thraexii Nagrakals",
    legion: "XII",
    legionNom: "World Eaters",
    reaction: "Le Dû du Boucher",
  },
  {
    id: "haute-garde-dultramar",
    nom: "Haute Garde d'Ultramar",
    legion: "XIII",
    legionNom: "Ultramarines",
    reaction: "Combinaison Interarmes",
  },
  {
    id: "ambaxtoi-de-barbarus",
    nom: "Ambaxtoi de Barbarus",
    legion: "XIV",
    legionNom: "Death Guard",
    reaction: "Perdurer",
  },
  {
    id: "gardespire-prosperienne",
    nom: "Gardespire Prosperienne",
    legion: "XV",
    legionNom: "Thousand Sons",
    reaction: "Choc Psy",
  },
  {
    id: "chasseurs-de-tetes-cthoniens",
    nom: "Chasseurs de Têtes Cthoniens",
    legion: "XVI",
    legionNom: "Sons of Horus",
    reaction: "Harangue du Maître de Guerre",
  },
  {
    id: "velites-de-therion",
    nom: "Vélites de Therion",
    legion: "XIX",
    legionNom: "Raven Guard",
    reaction: "Déplacement",
  },
  {
    id: "vindictaires-sparatoi",
    nom: "Vindictaires Sparatoi",
    legion: "XX",
    legionNom: "Alpha Legion",
    reaction: "Diversion",
  },
];

/* ----------------------------------------------------------
   AVANTAGES PRINCIPAUX (p. 283 + Légions Corrompues)
   Un Avantage est choisi pour chaque Case Principale OCCUPÉE.
   `condition` est vérifiée par js/organigramme.js :
   - sergent      : l'unité doit inclure le Sous-type Sergent,
   - etatMajor    : l'unité doit inclure le Sous-type État-major,
   - chevalier    : l'unité doit inclure le Sous-type Chevalier (livre
                 d'armée Chevaliers Questoris, Avantages Principaux de
                 Rang de Maisonnée) — même mécanique que sergent/
                 etatMajor ci-dessus, via aSousType (js/organigramme.js)
                 sur la ligne `type` de la variante (ex : "Véhicule
                 (Chevalier)"), voir pages/vehicule.html#sous-types.
   - caseEM       : réservé aux Cases d'État-major,
   - unParDetachement : sélectionnable une seule fois par détachement,
   - renegat      : Allégeance Renégate uniquement (Vrais Croyants).
   - factionRequise : id FACTIONS (js/organigramme.js) — réservé à cette
                 Faction précise (ex : Vrais Croyants, réservé à Legio
                 Astartes — l'Allégeance Renégate existe aussi pour
                 d'autres Factions, comme Solar Auxilia, sans que cet
                 Avantage propre aux Légions Corrompues leur soit
                 ouvert).
   - roleRequis   : réservé aux Cases de ce Rôle Tactique exact (ex :
                 Suprématie Martiale, réservé aux Cases d'Élite),
   - traitRequis  : l'unité doit avoir ce Trait (ex : Suprématie
                 Martiale et Assaut Zélé, réservés aux Traits de
                 Légion Sons of Horus / Word Bearers) — combiné à
                 `roleRequis` ci-dessus, approxime « composée
                 uniquement de Figurines qui ont le Trait X » : le
                 site ne modélise que le Trait au niveau de l'Unité,
                 pas figurine par figurine. Une unité générique (Trait
                 « [Legiones Astartes] », ex : Centurion) compte comme
                 ayant le Trait de la Légion choisie pour la partie
                 (voir avantagesPossibles, js/organigramme.js).
   - uniteRequise : réservé à certaines Figurines précises, par id
                 d'UNITES (js/unites-data.js) et éventuellement indice
                 de variante si une seule variante est concernée (ex :
                 Résistance Anormale, réservé au Centurion et au
                 Centurion Cataphractii — PAS au Centurion Tartaros,
                 autre variante de la même unité).
   - unParArmee   : sélectionnable une seule fois par ARMÉE (tous
                 détachements confondus), à la différence de
                 `unParDetachement` ci-dessus.
   - exempteUnParArmeeSiMaisonnee : "mechanicum" | "imperialis" —
                 supprime la restriction `unParArmee` ci-dessus quand
                 la Maisonnée pertinente du Détachement (voir
                 maisonneePertinentePourDetachement(), js/
                 organigramme.js) où cet Avantage est choisi correspond
                 (livre d'armée Chevaliers Questoris, Paradigmes de
                 Maisonnée — ex : Précepteur, dont la restriction 0-1
                 par Armée saute pour le Paradigme Mechanicum).
                 Vérifié par avantagesPossibles() (grisage) et
                 validerArmee() (erreur), simplification assumée dans
                 ce second cas : pas de décompte fin par Détachement,
                 juste « au moins un Détachement de l'Armée a la
                 Maisonnée assortie ».
   - typesRequis  : [Types] — l'unité doit inclure AU MOINS UN des
                 Types listés (logique OU), vérifié comme
                 `sergent`/`etatMajor` ci-dessus via aSousType (ex :
                 Les Défavorisés, Iron Warriors, réservé au seul Type
                 Infanterie ; Les Sagyar Mazan, White Scars, qui
                 acceptent Infanterie OU Cavalerie).
   - detachementsRequis : [ids de TYPES_DETACHEMENTS] — Avantage
                 entièrement MASQUÉ (pas seulement grisé) hors des
                 Détachements de ces types (ex : Avantages Armoured
                 Spearhead, réservés à l'Escadron de Commandement
                 Blindé — voir avantagesPossibles, js/organigramme.js).
   - typesExclus  : [Types] — inverse de `typesRequis` : avantage grisé
                 si l'unité inclut l'un des Types listés (ex : Vrais
                 Croyants, interdit aux Véhicules — FAQ octobre 2026).
   - ajouteCase  : ajoute une case au détachement (tout Rôle Tactique
                 sauf QG, État-major, Seigneur de Guerre et Seigneurs
                 des Batailles — voir ROLES_INTERDITS_LOGISTIQUE), comme
                 Bénéfice Logistique et Le Salaire de la Traîtrise (une
                 seule case ajoutée à la fois par détachement, quel que
                 soit l'Avantage qui l'a créée — voir changerAvantage,
                 js/organigramme.js).
   - rolesCaseAjoutee : [clés de ROLES_TACTIQUES] — restreint le Rôle
                 Tactique proposé pour la case ajoutée par `ajouteCase`
                 ci-dessus à cette liste au lieu de « tout Rôle sauf
                 QG/État-major/Seigneurs » (ex : Bardé de Fer, Iron
                 Hands, limité à Engins de Guerre ; Logisticae,
                 Ultramarines, limité à Transport/Transport Lourd). Un
                 seul Rôle dans la liste : préaffecté directement et
                 FIXE — aucun menu déroulant de Rôle Tactique n'est
                 affiché pour la case ajoutée, contrairement au cas à
                 plusieurs Rôles au choix (voir changerAvantage,
                 construireCarteDetachement dans js/organigramme.js).
   - nombreCasesAjoutees : nombre de cases ajoutées d'un coup par
                 `ajouteCase` (défaut 1 si absent — Bénéfice Logistique,
                 Le Salaire de la Traîtrise, Bardé de Fer, Logisticae).
                 Agent de Clade (Divisio Assassinorum, voir plus bas)
                 pose 3 : le livre l'autorise à ajouter trois Cases
                 d'Appui d'un coup, désormais modélisées toutes les
                 trois (changerAvantage/reconcilier/restauration
                 localStorage, js/organigramme.js, traitent ces cases
                 comme un groupe : ajoutées/retirées ensemble).
   Rappel du livre : si l'unité inclut une figurine de Sous-type
   Unique, seul « Bénéfice Logistique » reste disponible.
   - reglesAppliquees : [noms de Règles Spéciales] — pour un Avantage
                 « pur » (accorde uniquement une/des Règles Spéciales à
                 TOUTE l'Unité, sans échange d'arme, bonus de
                 Caractéristique ni gain de Sous-type), ces noms sont
                 ajoutés automatiquement à la ligne « Règles spéciales »
                 de la fiche récap de toute Unité occupant une Case
                 Principale avec cet Avantage sélectionné (voir
                 reglesAvantagePrincipalDe, js/unites.js) — pas besoin de
                 les cocher/ajouter manuellement. Les autres Avantages
                 (Castellan, Garde Phénix, Paladin de l'Hekatonystika,
                 Thegn de Meute, Résistance Anormale, Enchaînés, Bardé de
                 Fer, Logisticae…) restent, comme documenté au fil de ce
                 tableau, appliqués manuellement par le joueur : leur
                 effet mêle échange d'équipement, bonus de profil, gain
                 de Sous-type ou choix d'une seconde Unité, qu'aucun
                 mécanisme unique ne peut représenter fidèlement ici.
                 L'éligibilité (Rôle/Trait/Type/Sous-type) est déjà
                 vérifiée par avantagesPossibles avant de permettre le
                 choix : reglesAvantagePrincipalDe ne la revérifie pas.
   - loyaliste    : Allégeance Loyaliste uniquement (miroir de `renegat`
                 ci-dessus — ex : Agent de Clade, Divisio Assassinorum).
   - principalUniquement : ne peut être choisi que pour une Case du
                 Détachement Principal de l'Armée (`type.famille ===
                 "principal"`), pas dans un Détachement Auxiliaire/
                 d'Apex/Allié/de Seigneur des Batailles (ex : Agent de
                 Clade).
   - factionCaseAjoutee : id FACTIONS — combiné à `ajouteCase`
                 ci-dessus, impose que la Case AJOUTÉE (pas celle qui
                 porte l'Avantage) n'accepte que cette Faction précise
                 au lieu de la Faction du Détachement qui la porte (voir
                 caseAccepte, js/organigramme.js) — ex : Agent de Clade
                 ajoute une Case d'Appui réservée à la Divisio
                 Assassinorum, quelle que soit la Faction du
                 Détachement qui la porte. Cette Faction n'est jamais
                 sélectionnable comme Faction d'Armée ni de Détachement
                 Allié (absente de FACTIONS, js/organigramme.js) :
                 seule cette Case ajoutée y donne accès, via
                 Organigramme.factionsDebloqueesParAvantage() (consommée
                 par uniteAccessible, js/unites.js).
                 Le livre autorise Agent de Clade à ajouter TROIS Cases
                 d'Appui d'un coup : modélisé via `nombreCasesAjoutees: 3`
                 ci-dessus (voir cette entrée pour le détail).
   ---------------------------------------------------------- */
const AVANTAGES_PRINCIPAUX = [
  {
    id: "aucun",
    nom: "— Aucun avantage choisi —",
    texte:
      "Occuper une Case Principale sans en prendre le bénéfice reste permis.",
  },
  {
    id: "maitre-sergent",
    nom: "Maître-sergent",
    sergent: true,
    unParDetachement: true,
    texte:
      "Une figurine de Sous-type Sergent gagne +1 en Attaques, Capacité de Combat et Commandement, ainsi que le Sous-type Champion (déjà Champion : +1 Cd à la place). Une seule fois par détachement.",
  },
  {
    id: "veterans-combat",
    nom: "Vétérans de Combat",
    texte:
      "Toutes les figurines de l'unité gagnent +1 en Commandement, Sang-froid, Intelligence et Volonté (maximum 10). Ne concerne pas les figurines qui rejoignent l'unité.",
  },
  {
    id: "parangon-bataille",
    nom: "Parangon de Bataille",
    etatMajor: true,
    texte:
      "Une figurine de Sous-type État-major gagne +1 en Attaques, Capacité de Combat et Capacité de Tir.",
  },
  {
    id: "affectation-speciale",
    nom: "Affectation Spéciale",
    caseEM: true,
    texte:
      "Réservé aux Cases d'État-major : la case peut être occupée par une unité de Quartier Général tout en restant une Case d'État-major. En contrepartie, cette case ne débloque AUCUN détachement supplémentaire.",
  },
  {
    id: "benefice-logistique",
    nom: "Bénéfice Logistique",
    unParDetachement: true,
    ajouteCase: true,
    texte:
      "Ajoute une case au détachement, de n'importe quel Rôle Tactique sauf Quartier Général, État-major, Seigneur de Guerre et Seigneur des Batailles. Une seule fois par détachement. Seul avantage disponible si l'unité inclut le Sous-type Unique.",
  },
  {
    id: "vrais-croyants",
    nom: "Vrais Croyants (Légions Corrompues)",
    renegat: true,
    factionRequise: "legio-astartes",
    // FAQ octobre 2026 : ne s'applique pas aux Véhicules.
    typesExclus: ["Véhicule"],
    texte:
      "Armées d'Allégeance Renégate (liste Legiones Astartes) : toutes les figurines de l'unité gagnent le Sous-type Maléfique — elles ignorent les Statuts Tactiques (remplacés par D3 blessures automatiques PA2/Dégâts 1 sans sauvegarde) et les règles réduisant Cd/Sf/Vo/Int, et ne peuvent pas rejoindre ou être rejointes par des unités non-Maléfiques. FAQ octobre 2026 : ne s'applique pas aux Véhicules.",
  },
  /* --- Journal Tactica : Battle of Tallarn, Avantages Principaux
     Armoured Spearhead. Le livre les ouvre à toute Unité composée
     uniquement de Véhicules occupant une Case Principale lors d'une
     Mission Armoured Spearhead ; faute de notion de mission sur ce
     site, ils ne sont proposés que dans l'Escadron de Commandement
     Blindé (`detachementsRequis`), le seul endroit où leur usage est
     certain. `typesRequis` approxime « uniquement des Véhicules ». --- */
  {
    id: "systemes-durcis",
    nom: "Systèmes Durcis (Armoured Spearhead)",
    typesRequis: ["Véhicule"],
    detachementsRequis: ["escadron-commandement-blinde"],
    texte:
      "Missions Armoured Spearhead, Unité composée uniquement de Figurines de Type Véhicule : la Figurine peut faire des Tests de Réparation lors de la Sous-phase des Effets de la Phase de Début de son Joueur en Contrôle ET lors de la Phase de Fin.",
  },
  {
    id: "stabilisateurs-toile-suspensive",
    nom: "Stabilisateurs à Toile Suspensive (Armoured Spearhead)",
    typesRequis: ["Véhicule"],
    detachementsRequis: ["escadron-commandement-blinde"],
    texte:
      "Missions Armoured Spearhead, Unité composée uniquement de Figurines de Type Véhicule : la Figurine compte toujours comme Stationnaire pour bénéficier de la Règle Spéciale Lourde (X), qu'elle se soit déplacée ou non lors du Tour de Bataille.",
  },
  /* --- Legiones Astartes Primary Detachments (novembre 2026) :
     Avantages Principaux propres à un Détachement Principal précis
     (`detachementsRequis`). `reglesAppliquees` approxime « les
     Figurines de Type X gagnent… » au niveau de l'Unité entière. --- */
  {
    id: "ancient-of-war",
    nom: "Ancient of War (Fury of the Ancients)",
    typesRequis: ["Marcheur"],
    typesExclus: ["Maléfique"],
    detachementsRequis: ["fury-of-the-ancients"],
    reglesAppliquees: ["Guerrier Éternel (1)"],
    texte:
      "Réservé à une Case contenant une Figurine de Type Marcheur sans Sous-type Maléfique : les Figurines de l'Unité gagnent la Règle Spéciale Guerrier Éternel (1).",
  },
  {
    id: "skilled-riders",
    nom: "Skilled Riders (Sky-Hunter Phalanx)",
    typesRequis: ["Cavalerie"],
    detachementsRequis: ["sky-hunter-phalanx"],
    reglesAppliquees: ["Dissimulation (6+)", "Mouvement à couvert"],
    texte:
      "Les Figurines de Type Cavalerie de l'Unité gagnent les Règles Spéciales Dissimulation (6+) et Mouvement à couvert.",
  },
  /* --- Journal Tactica : Battle of Tallarn, Avantages Principaux
     Vagus : réservés à une Case Principale occupée par une Unité
     composée uniquement de Figurines ayant le Trait Vagus, c'est-à-dire
     aux Unités des Cohortes Vagus (`detachementsRequis`). Effets
     appliqués manuellement par le joueur (bonus de profil, Réserves,
     déploiement…) : pas de `reglesAppliquees`. --- */
  {
    id: "orphelins-du-champ-de-bataille",
    nom: "Orphelins du Champ de Bataille (Vagus)",
    detachementsRequis: ["cohortes-vagus"],
    texte:
      "Toutes les Figurines de l'Unité commencent la bataille en Réserves et gagnent les Règles Spéciales Corruption du Cortex et Sacrifiable (1). Quand l'Unité est déployée sur le Champ de Bataille, la CC et la CT de Base de ses Figurines sont modifiées de +1 (maximum 4) et leur Endurance de Base de -1. À la Sous-phase des Effets de la dernière Phase de Fin de la bataille, toutes les Figurines de l'Unité sont retirées comme pertes.",
  },
  {
    id: "renforts-egares",
    nom: "Renforts Égarés (Vagus)",
    detachementsRequis: ["cohortes-vagus"],
    texte:
      "Toutes les Figurines de l'Unité gagnent les Règles Spéciales Corruption du Cortex, Sacrifiable (1) et Infiltration (9), et doivent être déployées avec Infiltration (X) — ou, si c'est impossible, placées en Réserves. Si l'Unité est déployée avec toutes ses Figurines à plus de 12\" de toute Figurine ennemie, elles commencent la bataille avec un PV de moins que leur valeur de Base. Dès son entrée en jeu, la CC et la CT de Base de ses Figurines passent à 2 ; puis, à la Sous-phase des Effets de chaque Phase de Début du Joueur en Contrôle, elles sont modifiées de +1 (maximum 4).",
  },
  {
    id: "programmation-corrompue",
    nom: "Programmation Corrompue (Vagus)",
    detachementsRequis: ["cohortes-vagus"],
    texte:
      "Toutes les Figurines de l'Unité gagnent les Règles Spéciales Corruption du Cortex, Sacrifiable (1) et Peur (1), et remplacent toute variante d'Explose (X) par Explose (4+). De plus, à la Sous-phase de Charge des Phases d'Assaut des deux joueurs, si l'Unité n'est pas Verrouillée au Combat et n'a pas déclaré de Charge, elle subit immédiatement une Rétroaction Cybertheurgique.",
  },
  {
    id: "influence-maligne",
    nom: "Influence Maligne (Vagus)",
    detachementsRequis: ["cohortes-vagus"],
    texte:
      "Toutes les Figurines de l'Unité gagnent les Règles Spéciales Corruption du Cortex, Sacrifiable (1) et Haine (toutes les Figurines qui n'ont pas le Type Automate). L'Unité peut faire des Attaques de Tir contre des Unités amies : résolues normalement avec toutes les Armes disponibles, sans Réaction possible pour la cible, et sans qu'aucun joueur ne marque de PV grâce à elles. Si, à la fin d'un Tour du Joueur en Contrôle, l'Unité n'a fait aucune attaque pendant la Phase de Tir ni la Phase d'Assaut, elle subit une Rétroaction Cybertheurgique à la Sous-phase des Effets de la Phase de Fin de ce Tour.",
  },
  /* --- Arsenal des Sons of Horus (XVIe Légion), page « Suprématie
     Martiale » (voir js/unites-data.js, unités réservées à cette
     Légion). --- */
  {
    id: "supremacie-martiale",
    nom: "Suprématie Martiale (Sons of Horus)",
    roleRequis: "Elite",
    traitRequis: "Sons of Horus",
    texte:
      "Réservé à une Unité de Rôle Tactique Élite composée uniquement de Figurines ayant le Trait Sons of Horus : une Figurine de l'Unité gagne le Sous-type Champion et la Règle Spéciale Atout du Duelliste (1).",
  },
  /* --- Arsenal des Word Bearers (XVIIe Légion), page « Assaut Zélé »
     (voir js/unites-data.js, unités réservées à cette Légion). --- */
  {
    id: "assaut-zele",
    nom: "Assaut Zélé (Word Bearers)",
    roleRequis: "Troupes",
    traitRequis: "Word Bearers",
    reglesAppliquees: ["Impact (F)"],
    texte:
      "Réservé à une Unité de Rôle Tactique Troupes composée uniquement de Figurines ayant le Trait Word Bearers : les Figurines de l'Unité gagnent la Règle Spéciale Impact (F).",
  },
  /* --- Arsenal des Thousand Sons (XVe Légion), page « Déplacement
     Télékinétique » (voir js/unites-data.js, unités réservées à cette
     Légion). --- */
  {
    id: "deplacement-telekinetique",
    nom: "Déplacement Télékinétique (Thousand Sons)",
    roleRequis: "Troupes",
    traitRequis: "Thousand Sons",
    reglesAppliquees: ["Déplacement Télékinétique"],
    texte:
      "Réservé à une Unité de Rôle Tactique Troupes composée uniquement de Figurines ayant le Trait Thousand Sons : les Figurines de l'Unité gagnent la Règle Spéciale Déplacement Télékinétique (quand l'Unité Fonce, un Test de Volonté réussi lui donne le Sous-type Antigrav et la Règle Spéciale Mouvement à Couvert jusqu'à la fin de la Phase de Mouvement ; s'il est raté, l'Unité ne peut pas se Déplacer ce tour-ci).",
  },
  /* --- Arsenal de la Death Guard (XIVe Légion), page « Résistance
     Anormale » : réservé au Centurion et au Centurion Cataphractii
     (unités génériques, voir js/unites-data.js, id "centurion" et
     "centurion-terminator" — SEULE la variante Cataphractii de cette
     dernière est concernée, pas le Centurion Tartaros). --- */
  {
    id: "resistance-anormale",
    nom: "Résistance Anormale (Death Guard)",
    uniteRequise: [
      { id: "centurion" },
      { id: "centurion-terminator", variante: 0 },
    ],
    traitRequis: "Death Guard",
    unParArmee: true,
    texte:
      "Réservé à une Figurine de Centurion ou de Centurion Cataphractii ayant le Trait Death Guard : elle bénéficie d'un Modificateur de +1 à la Valeur de Base de sa Caractéristique de Points de Vie et gagne la Règle Spéciale Guerrier Éternel (2). Une seule fois par Armée.",
  },
  /* --- Arsenal de l'Alpha Legion (XXe Légion), page « Le Salaire de
     la Traîtrise » (voir js/unites-data.js, unités réservées à cette
     Légion). Simplification : le livre autorise cet Avantage plusieurs
     fois par détachement (une case ajoutée par sélection) ; le site ne
     modélise qu'une case ajoutée par détachement à la fois, comme pour
     le Bénéfice Logistique (voir `ajouteCase`, changerAvantage dans
     js/organigramme.js). Les conditions d'éligibilité de la Figurine
     qui vient occuper la case ajoutée (issue de la Liste d'Armée des
     Legiones Astartes, sans Trait de Faction Alpha Legion, sans
     Sous-type Unique) et le remplacement de son Trait de Faction par
     « Alpha Legion » ne sont pas non plus vérifiés par le site : à
     appliquer manuellement. --- */
  {
    id: "salaire-traitrise",
    nom: "Le Salaire de la Traîtrise (Alpha Legion)",
    roleRequis: "État-major",
    traitRequis: "Alpha Legion",
    unParDetachement: true,
    ajouteCase: true,
    texte:
      "Réservé à une Unité de Rôle Tactique État-major composée uniquement de Figurines ayant le Trait Alpha Legion : ajoute une case au détachement, de n'importe quel Rôle Tactique sauf Quartier Général, État-major, Seigneur de Guerre et Seigneurs des Batailles. La Figurine qui occupe cette case doit être issue de la Liste d'Armée des Legiones Astartes, ne pas avoir le Trait de Faction Alpha Legion et ne pas inclure de Sous-type Unique ; toutes les Figurines de son Unité remplacent alors leur Trait de Faction par « Alpha Legion ».",
  },
  /* --- Arsenal des Iron Warriors (IVe Légion), page « Les
     Défavorisés » (voir js/unites-data.js, unités réservées à cette
     Légion). --- */
  {
    id: "les-defavorises",
    nom: "Les Défavorisés (Iron Warriors)",
    typesRequis: ["Infanterie"],
    traitRequis: "Iron Warriors",
    reglesAppliquees: ["Sacrifiable (1)"],
    texte:
      "Réservé à une Unité de Type Infanterie composée uniquement de Figurines ayant le Trait Iron Warriors : toutes les Figurines de l'Unité gagnent la Règle Spéciale Sacrifiable (1).",
  },
  /* --- Arsenal des Night Lords (VIIIe Légion), page « Atramentar »
     (voir js/unites-data.js, unités réservées à cette Légion). Liste
     des Figurines admises RECONSTITUÉE : le passage transcrit de la
     photo répète deux fois « Escouade Terminator Tartaros » et
     n'évoque qu'une seule fois la variante Cataphractii du Centurion
     Terminator (probablement une erreur d'OCR/de mise en page sur la
     photo). Reconstitution retenue, par symétrie avec les Escouades
     d'État-major Terminator Cataphractii/Tartaros déjà existantes
     (js/unites-data.js, id "centurion-terminator" et "escouade-etat-
     major-cataphractii"/"escouade-etat-major-tartaros") : les deux
     variantes du Centurion Terminator ET les deux Escouades d'État-
     major Terminator sont admises. À corriger contre le livre en cas
     de doute. --- */
  {
    id: "atramentar",
    nom: "Atramentar (Night Lords)",
    uniteRequise: [
      { id: "centurion-terminator", variante: 0 },
      { id: "centurion-terminator", variante: 1 },
      { id: "escouade-etat-major-cataphractii" },
      { id: "escouade-etat-major-tartaros" },
    ],
    traitRequis: "Night Lords",
    reglesAppliquees: ["Frappe en Profondeur", "Impact (I)"],
    texte:
      "Réservé à une Figurine de Centurion en Armure Terminator (Cataphractii ou Tartaros) ou d'Escouade d'État-major Terminator (Cataphractii ou Tartaros) ayant le Trait Night Lords : les Figurines de l'Unité gagnent les Règles Spéciales Frappe en Profondeur et Impact (I).",
  },
  /* --- Arsenal des Emperor's Children (IIIe Légion), page « Garde
     Phénix » (voir js/unites-data.js, unités réservées à cette
     Légion). L'échange gratuit de combi-bolter et d'arme énergétique
     contre une lance énergétique Phénix n'est pas appliqué
     automatiquement par le site (comme pour les autres Avantages qui
     modifient l'équipement d'une Unité) : à faire manuellement sur la
     fiche de la Figurine concernée. --- */
  {
    id: "garde-phenix",
    nom: "Garde Phénix (Emperor's Children)",
    uniteRequise: [{ id: "centurion-terminator", variante: 1 }],
    traitRequis: "Emperor's Children",
    texte:
      "Réservé à une Figurine de Centurion Tartaros ayant le Trait Emperor's Children : elle doit échanger gratuitement son combi-bolter et son arme énergétique contre une lance énergétique Phénix, et gagne la Règle Spéciale Adresse Inégalée.",
  },
  /* --- Arsenal des World Eaters (XIIe Légion), page « Enchaînés »
     (voir js/unites-data.js, unités réservées à cette Légion). Le
     livre demande de choisir une SECONDE Unité d'État-major de
     l'Armée (hors Case Principale) pour recevoir l'autre moitié de
     l'effet : comme les autres Avantages de ce type (ex : Garde
     Phénix, ci-dessus), ce choix et l'application de la Règle
     Spéciale Frères de Chaîne aux Figurines concernées ne sont pas
     automatisés par le site — à gérer manuellement sur les fiches. --- */
  {
    id: "enchaines",
    nom: "Enchaînés (World Eaters)",
    roleRequis: "État-major",
    traitRequis: "World Eaters",
    unParArmee: true,
    texte:
      "Réservé à une Unité de Rôle Tactique État-major composée uniquement de Figurines ayant le Trait World Eaters, sélectionnable une seule fois par Armée : le joueur en Contrôle doit choisir une autre Unité de Rôle Tactique État-major de son Armée ; une Figurine de chacune des deux Unités gagne la Règle Spéciale Frères de Chaîne (tant qu'elle est en Cohésion d'Unité — ou en Défi impliqué dans le même Combat — avec l'autre Figurine ayant cette Règle Spéciale, elle gagne un bonus de +1 aux Jets de Touche faits à la Phase d'Assaut).",
  },
  /* --- Arsenal des Dark Angels (Ire Légion), page « Paladin de
     l'Hekatonystika » (voir js/unites-data.js, id "centurion" —
     variantes 0 « Centurion » et 1 « Centurion à Réacteurs », toutes
     deux admises par le texte du livre). L'échange d'arme et le gain
     de Règle Spéciale ne sont pas appliqués automatiquement par le
     site (comme Garde Phénix, ci-dessus) : à faire manuellement sur
     la fiche de la Figurine concernée.
     « Parangon de l'Ordre » (nom de la Règle Spéciale gagnée) était
     transcrit sous toutes réserves depuis une annotation manuscrite au
     crayon sur une première photo — CONFIRMÉ EXACT depuis une seconde
     photo plus lisible du livre (2026-07-31, chantier Dark Angels/
     Space Wolves/White Scars/Raven Guard). --- */
  {
    id: "paladin-hekatonystika",
    nom: "Paladin de l'Hekatonystika (Dark Angels)",
    uniteRequise: [
      { id: "centurion", variante: 0 },
      { id: "centurion", variante: 1 },
    ],
    traitRequis: "Dark Angels",
    unParArmee: true,
    texte:
      "Réservé à une Figurine de Centurion (à pied ou à Réacteurs) ayant le Trait Dark Angels, sélectionnable une seule fois par Armée : la Valeur de Base de sa Capacité de Combat est modifiée de +1, elle doit échanger gratuitement son bolter contre un espadon terranique, et gagne la Règle Spéciale Parangon de l'Ordre (p. 137).",
  },
  /* --- Arsenal des Imperial Fists (VIIe Légion), page « Castellan »
     (voir js/unites-data.js, id "centurion", variante 0 seulement — le
     livre dit « une Figurine de Centurion » sans mentionner la
     variante à Réacteurs, contrairement à Paladin de l'Hekatonystika
     ci-dessus). Le gain de scanner augure et l'échange d'arme ne sont
     pas appliqués automatiquement par le site : à faire manuellement
     sur la fiche de la Figurine concernée.
     Bug corrigé (2026-08-02, audit suite au signalement Préfet/Legio
     Custodes) : cette entrée existait EN DOUBLE dans ce tableau (même
     id "castellan", ajoutée deux fois lors de deux sessions
     différentes — la première version, sans restriction de variante,
     était strictement antérieure et moins précise). Comme
     avantageParId()/AVANTAGES_PRINCIPAUX.find() (js/organigramme.js)
     ne retiennent que la PREMIÈRE entrée trouvée pour un id donné, la
     seconde (celle-ci, avec `variante: 0` et la référence de page)
     n'était en réalité jamais consultée pour la logique d'éligibilité
     — seul son doublon, plus permissif (aucune restriction de
     variante), faisait foi. Le doublon obsolète a été supprimé plutôt
     que celui-ci. À vérifier systématiquement pour tout futur Avantage
     Principal réutilisant un `id` déjà présent dans ce tableau. */
  {
    id: "castellan",
    nom: "Castellan (Imperial Fists)",
    uniteRequise: [{ id: "centurion", variante: 0 }],
    traitRequis: "Imperial Fists",
    texte:
      "Réservé à une Figurine de Centurion ayant le Trait Imperial Fists : elle gagne un scanner augure, ne peut choisir aucune des options de Centurion listées et doit à la place échanger gratuitement son bolter contre un Bolter lourd, un Autocanon ou un Canon d'Assaut Iliastus (p. 188).",
  },
  /* --- Arsenal des Iron Hands (Xe Légion), page « Bardé de Fer »
     (voir js/unites-data.js, unités réservées à cette Légion).
     `rolesCaseAjoutee` (voir js/organigramme.js, changerAvantage)
     restreint la case ajoutée par `ajouteCase` au seul Rôle Tactique
     Engin de Guerre, préaffecté directement (liste à un seul élément)
     sans passer par le menu déroulant habituel de Bénéfice
     Logistique/Le Salaire de la Traîtrise. Le gain du Sous-type
     Champion n'est pas appliqué automatiquement par le site : à cocher
     manuellement sur la fiche de l'Unité concernée. --- */
  {
    id: "barde-de-fer",
    nom: "Bardé de Fer (Iron Hands)",
    roleRequis: "État-major",
    traitRequis: "Iron Hands",
    unParArmee: true,
    ajouteCase: true,
    rolesCaseAjoutee: ["Engins de Guerre"],
    texte:
      "Réservé à une Unité de Rôle Tactique État-major composée uniquement de Figurines ayant le Trait Iron Hands, sélectionnable une seule fois par Armée : ajoute une Case de Rôle Tactique Engin de Guerre au Détachement. Une Unité sélectionnée pour occuper cette Case gagne le Sous-type Champion si elle ne l'avait pas déjà.",
  },
  /* --- Arsenal de la Raven Guard (XIXe Légion), page « Spectres »
     (voir js/unites-data.js, unités réservées à cette Légion). --- */
  {
    id: "spectres",
    nom: "Spectres (Raven Guard)",
    roleRequis: "Troupes",
    traitRequis: "Raven Guard",
    reglesAppliquees: ["Spectres"],
    texte:
      "Réservé à une Unité de Rôle Tactique Troupes composée uniquement de Figurines ayant le Trait Raven Guard : les Figurines de l'Unité gagnent la Règle Spéciale Spectres (après avoir Foncé, un Test de Volonté réussi rend Désordonnées les Charges qui ciblent l'Unité à la Phase d'Assaut du Tour de Joueur suivant ; en cas d'échec, l'Unité gagne le Statut Tactique Sonnée à la place).",
  },
  /* --- Arsenal des Space Wolves (VIe Légion), page « Thegn de Meute »
     (voir js/unites-data.js, id "optae", unité générique — un seul
     Rôle Tactique et une seule variante, `variante` omis). L'échange
     d'arme n'est pas appliqué automatiquement par le site : à faire
     manuellement sur la fiche de la Figurine concernée. --- */
  {
    id: "thegn-de-meute",
    nom: "Thegn de Meute (Space Wolves)",
    uniteRequise: [{ id: "optae" }],
    traitRequis: "Space Wolves",
    texte:
      "Réservé à une Figurine d'Optae ayant le Trait Space Wolves : les Valeurs de Base de ses Caractéristiques d'Attaques et de Capacité de Combat sont modifiées de +1, et elle peut échanger gratuitement son épée énergétique contre une épée de givre ou une hache de givre, ou l'échanger contre une griffe de givre pour +5 Points.",
  },
  /* --- Arsenal des Ultramarines (XIIIe Légion), page « Logisticae »
     (voir js/unites-data.js, unités réservées à cette Légion).
     `rolesCaseAjoutee` (voir js/organigramme.js, changerAvantage)
     restreint la case ajoutée par `ajouteCase` à Transport ou
     Transport Lourd (au choix du joueur, menu déroulant). Le
     modificateur de Capacité de Transport n'est pas appliqué
     automatiquement par le site : à ajuster manuellement sur la fiche
     de l'Unité concernée. --- */
  {
    id: "logisticae",
    nom: "Logisticae (Ultramarines)",
    roleRequis: "État-major",
    traitRequis: "Ultramarines",
    ajouteCase: true,
    rolesCaseAjoutee: ["Transports", "Transports Lourds"],
    texte:
      "Réservé à une Unité de Rôle Tactique État-major composée uniquement de Figurines ayant le Trait Ultramarines : ajoute une Case de Rôle Tactique Transport ou Transport Lourd (au choix) au Détachement. La Capacité de Transport d'une Unité sélectionnée pour occuper cette Case est modifiée de +2.",
  },
  /* --- Arsenal des Blood Angels (IXe Légion), page « Revenants »
     (voir js/unites-data.js, unités réservées à cette Légion). Aucun
     Rôle Tactique précis n'est exigé par le livre (contrairement aux
     autres Avantages de ce type) : n'importe quelle Case Principale
     convient, d'où l'absence de `roleRequis` ici. --- */
  {
    id: "revenants",
    nom: "Revenants (Blood Angels)",
    traitRequis: "Blood Angels",
    reglesAppliquees: ["Peur (1)"],
    texte:
      "Réservé à une Unité composée uniquement de Figurines ayant le Trait Blood Angels, sélectionnée pour occuper n'importe quelle Case Principale d'Organigramme de Force : les Figurines de l'Unité gagnent la Règle Spéciale Peur (1).",
  },
  /* --- Arsenal des Salamanders (XVIIIe Légion), page « Le Devoir
     Avant la Mort » (voir js/unites-data.js, unités réservées à cette
     Légion). --- */
  {
    id: "devoir-avant-la-mort",
    nom: "Le Devoir Avant la Mort (Salamanders)",
    roleRequis: "Troupes",
    traitRequis: "Salamanders",
    reglesAppliquees: ["Insensible à la Douleur (6+)"],
    texte:
      "Réservé à une Unité de Rôle Tactique Troupes composée uniquement de Figurines ayant le Trait Salamanders : les Figurines de l'Unité gagnent la Règle Spéciale Insensible à la Douleur (6+).",
  },
  /* --- Arsenal des White Scars (Ve Légion), page « Les Sagyar Mazan »
     (voir js/unites-data.js, unités réservées à cette Légion). Premier
     Avantage de ce type conditionné par le Type de Figurine plutôt que
     par le Rôle Tactique (`typesRequis`, logique OU Infanterie/
     Cavalerie), d'où l'absence de `roleRequis` ici. --- */
  {
    id: "les-sagyar-mazan",
    nom: "Les Sagyar Mazan (White Scars)",
    typesRequis: ["Infanterie", "Cavalerie"],
    traitRequis: "White Scars",
    reglesAppliquees: ["Sacrifiable (2)"],
    texte:
      "Réservé à une Unité composée uniquement de Figurines ayant le Trait White Scars et de Type Infanterie ou Cavalerie : toutes les Figurines de l'Unité gagnent la Règle Spéciale Sacrifiable (2).",
  },
  /* --- Avantages Principaux de Rang de Maisonnée (livre d'armée
     Chevaliers Questoris, p. 22) : réservés aux Unités composées
     uniquement de Figurines de Sous-type Chevalier (condition
     `chevalier`, voir aSousType/avantagesPossibles dans
     js/organigramme.js — vérifie que le Type de la variante choisie
     contient « Chevalier », comme pour un Véhicule de Sous-type
     Chevalier sur pages/vehicule.html#sous-types). Sélectionnables sur
     toute Case Principale occupée par un Chevalier : Détachement
     Principal de Maisonnées de Chevaliers et Bannière d'Appui (Cases
     statiquement Principales, `avantagesAutorises` posé sur ces deux
     types restreint leurs Cases aux seuls Avantages de cette liste) ;
     Détachement de Seigneur des Batailles générique UNIQUEMENT pour le
     Paradigme de Maisonnée Mendicus, où ses Cases Seigneurs des
     Batailles occupées par un Chevalier deviennent dynamiquement
     Principales (estCasePrincipale, js/organigramme.js — même
     mécanique que le « Sire des X » des Cases Troupes), avec le même
     `avantagesAutorises` posé sur ce type. Les restrictions de Vœu
     Questoris mentionnées dans le livre (« on ne peut pas déclarer de
     Vœu Questoris autre que… ») sont purement descriptives ici : les
     Vœux Questoris ne sont pas un choix modélisé par ce site (voir le
     tutoriel Chevaliers Questoris sur pages/construction-liste.html).
     Deux de ces Avantages (Précepteur, Seigneur Preux) perdent leur
     restriction 0-1 par Armée pour le Paradigme de Maisonnée assorti
     (`exempteUnParArmeeSiMaisonnee`, voir MODÈLE DE DONNÉES). --- */
  {
    id: "preux-martial",
    nom: "Preux Martial (Rang de Maisonnée)",
    chevalier: true,
    texte:
      "Les Preux Martiaux représentent la norme sur laquelle sont basés les Profils d'Unité de la Liste d'Armée de Questoris Familia : cet Avantage ne modifie le profil d'aucune Figurine d'une Unité pour laquelle on le sélectionne. Débloque le Détachement Additionnel Bannière d'Appui.",
  },
  {
    id: "precepteur",
    nom: "Précepteur (Rang de Maisonnée)",
    chevalier: true,
    unParArmee: true,
    exempteUnParArmeeSiMaisonnee: "mechanicum",
    // Le bonus d'Intelligence 8 « pour les besoins de la Règle Spéciale
    // Guerrier-artisan (X) » n'est pas une Règle Spéciale nommée : reste
    // texte seul, non appliqué par reglesAvantagePrincipalDe.
    reglesAppliquees: ["Guerrier-artisan (2)"],
    texte:
      "0-1 par Armée (restriction levée pour une Armée avec le Paradigme de Maisonnée Mechanicum). Toutes les Figurines de l'Unité gagnent la Règle Spéciale Guerrier-artisan (2) et comptent comme ayant une Caractéristique d'Intelligence de 8 pour les besoins de la Règle Spéciale Guerrier-artisan (X). Débloque le Détachement Additionnel Serre d'Automates.",
  },
  {
    id: "uhlan",
    nom: "Uhlan (Rang de Maisonnée)",
    chevalier: true,
    unParArmee: true,
    reglesAppliquees: ["Vif (2)", "Impact (A)"],
    texte:
      "0-1 par Armée. Toutes les Figurines de l'Unité gagnent les Règles Spéciales Vif (2) et Impact (A). On ne peut pas déclarer de Vœu Questoris autre que le Vœu d'Empressement pour une Figurine de l'Unité.",
  },
  {
    id: "auctellier",
    nom: "Auctellier (Rang de Maisonnée)",
    chevalier: true,
    unParArmee: true,
    reglesAppliquees: ["Précision (5+) (Armes de Mêlée)"],
    texte:
      "0-1 par Armée. Toutes les Figurines de l'Unité gagnent la Règle Spéciale Précision (5+) sur les Armes de Mêlée dont elles sont dotées. On ne peut pas déclarer de Vœu Questoris autre que le Vœu d'Exécution pour une Figurine de l'Unité.",
  },
  {
    id: "endeuilleur",
    nom: "Endeuilleur (Rang de Maisonnée)",
    chevalier: true,
    unParArmee: true,
    reglesAppliquees: ["Peur (2)"],
    texte:
      "0-1 par Armée. Toutes les Figurines de l'Unité gagnent la Règle Spéciale Peur (2). On ne peut pas déclarer de Vœu Questoris autre que le Vœu d'Abattage pour une Figurine de l'Unité.",
  },
  {
    id: "preux-implacable",
    nom: "Preux Implacable (Rang de Maisonnée)",
    chevalier: true,
    unParArmee: true,
    reglesAppliquees: ["Orage de Feu"],
    texte:
      "0-1 par Armée. Toutes les Figurines de l'Unité gagnent la Règle Spéciale Orage de Feu. On ne peut pas déclarer de Vœu Questoris autre que le Vœu de Résolution pour une Figurine de l'Unité.",
  },
  {
    id: "senechal",
    nom: "Sénéchal (Rang de Maisonnée)",
    chevalier: true,
    unParArmee: true,
    texte:
      "0-1 par Armée. Quand on alloue une Touche Pénétrante à une Figurine de l'Unité, on modifie de -1 les Dégâts de la Touche Pénétrante (minimum 1). L'Unité compte comme un Choix de Quartier Général au regard de toute version de l'Objectif Secondaire Tuez le Seigneur de Guerre (X). Si le Détachement Principal de Maisonnées de Chevaliers contient une Unité avec cet Avantage, le Joueur en Contrôle gagne un Point de Réaction bonus.",
  },
  {
    id: "seigneur-preux",
    nom: "Seigneur Preux (Rang de Maisonnée)",
    chevalier: true,
    unParArmee: true,
    exempteUnParArmeeSiMaisonnee: "imperialis",
    texte:
      "0-1 par Armée (restriction levée pour une Armée avec le Paradigme de Maisonnée Imperialis). Toutes les Figurines de l'Unité peuvent bénéficier de deux Jets de Réparation du Joueur Actif à chacune de ses Sous-phases des Statuts, au lieu d'un. Débloque le Détachement Additionnel Maisnie Roturière.",
  },
  {
    id: "arbaletrier",
    nom: "Arbalétrier (Rang de Maisonnée)",
    chevalier: true,
    unParArmee: true,
    texte:
      "0-1 par Armée. Quand une Figurine de l'Unité se déplace d'une distance inférieure ou égale à la moitié de sa Caractéristique de Mouvement à la Phase de Mouvement, elle bénéficie malgré tout de la variante de la Règle Spéciale Lourde (X) ou Artillerie (X) des Armes dont elle est dotée.",
  },
  {
    id: "preux-aspirant",
    nom: "Preux Aspirant (Rang de Maisonnée)",
    chevalier: true,
    // Le modificateur -1 à la Règle Spéciale Autoréparation (X) déjà
    // présente sur la Figurine n'est pas un gain de Règle Spéciale :
    // reste texte seul, non appliqué par reglesAvantagePrincipalDe.
    reglesAppliquees: ["Sacrifiable (1)"],
    texte:
      "Toutes les Figurines de l'Unité gagnent la Règle Spéciale Sacrifiable (1) et modifient de -1 la valeur de X de la Règle Spéciale Autoréparation (X) qu'elles possèdent. Débloque le Détachement Additionnel Serre d'Armigères.",
  },
  /* --- Legio Custodes (livre d'armée officiel, GW 2026), page
     « Avantages Principaux Additionnels » : réservés à une Unité
     composée uniquement de Figurines qui ont le Trait Legio Custodes
     (traitRequis: "[Legio Custodes]", le Trait générique littéral que
     portent toutes les Unités de cette Faction — voir js/unites-data.js,
     pas de sous-choix de Légion ici contrairement à [Legiones
     Astartes]). --- */
  {
    id: "custodes-prefet",
    nom: "Préfet",
    traitRequis: "[Legio Custodes]",
    uniteRequise: [{ id: "custodes-capitaine-rempart" }],
    // Avantage désormais appliqué en vrai (2026-08-02, bug signalé) :
    // le bonus de +1 PV de Base est appliqué par bonusAvantagePrincipal
    // (js/unites.js, cas "custodes-prefet"), et la Règle Spéciale
    // Officier de Ligne (2) par reglesAppliquees ci-dessous — sur le
    // même principe que Résistance Anormale (Death Guard), qui reste
    // elle en revanche texte seul (voir plus bas) faute d'avoir été
    // signalée comme un bug par le proprio.
    reglesAppliquees: ["Officier de Ligne (2)"],
    texte:
      "Réservé à une Case Principale occupée par une Unité de Capitaine-rempart. Toutes les Figurines de l'Unité sélectionnée pour occuper la Case Principale octroyant cet Avantage Principal ont leur Caractéristique de PV de Base modifiée de +1, et gagnent la Règle Spéciale Officier de Ligne (2).",
  },
  {
    id: "custodes-garde-hetaeron",
    nom: "Garde Hetaeron",
    traitRequis: "[Legio Custodes]",
    unParArmee: 2,
    texte:
      "Chez l'Unité sélectionnée pour occuper une Case Principale octroyant cet Avantage Principal, on porte à 2 la valeur de X de la Règle Spéciale Guerrier Éternel (X) possédée par les Figurines de Type Infanterie ou Cavalerie qui ont le Trait Legio Custodes.",
  },
  /* --- Divisio Assassinorum (livre d'armée officiel). --- */
  {
    id: "agent-de-clade",
    nom: "Agent de Clade",
    loyaliste: true,
    unParArmee: true,
    principalUniquement: true,
    ajouteCase: true,
    rolesCaseAjoutee: ["Appui"],
    nombreCasesAjoutees: 3,
    factionCaseAjoutee: "divisio-assassinorum",
    texte:
      "Réservé à une Unité d'Allégeance Loyaliste sélectionnée pour occuper une Case Principale d'Organigramme de Force dans le Détachement Principal d'une Armée, une seule fois par Armée : ajoute trois Cases de Rôle Tactique Appui au Détachement, qui ne peuvent être occupées que par une Unité de la Liste d'Armée de la Divisio Assassinorum.",
  },
  /* --- Cults Abominatio (« Legacies of the Age of Darkness : Cults
     Abominatio ») : pendant Renégat d'Agent de Clade, une seule Case. --- */
  {
    id: "agent-de-culte",
    nom: "Agent de Culte",
    renegat: true,
    unParArmee: true,
    principalUniquement: true,
    ajouteCase: true,
    rolesCaseAjoutee: ["Appui"],
    factionCaseAjoutee: "cults-abominatio",
    texte:
      "Réservé à une Unité d'Allégeance Renégate sélectionnée pour occuper une Case Principale d'Organigramme de Force dans le Détachement Principal d'une Armée, une seule fois par Armée : ajoute une Case de Rôle Tactique Appui au Détachement, qui ne peut être occupée que par une Unité de la Liste d'Armée des Cults Abominatio.",
  },
  /* --- Blackshields (« Legacies of the Age of Darkness : Legiones
     Astartes Blackshields »). --- */
  {
    // N'existe QUE sous le Serment du Moment Dans la Disgrâce, Tous sont
    // Égaux (SERMENTS_DU_MOMENT, id "disgrace-egaux") : jamais listé
    // pour une Case Principale ordinaire (voir avantagesPossibles(),
    // js/organigramme.js, filtre `avantage.id === "petit-seigneur-de-
    // guerre"`). Bonus de Caractéristiques identique à Maître-sergent :
    // réutilise le même code (bonusAvantagePrincipal, js/unites.js).
    id: "petit-seigneur-de-guerre",
    nom: "Petit Seigneur de Guerre",
    sergent: true,
    texte:
      "Avantage Principal réservé aux Cases d'Organigramme de Force Suprême du Serment du Moment Dans la Disgrâce, Tous sont Égaux. Un Modèle de Sous-type Sergent de l'Unité qui occupe la Case gagne +1 à ses Caractéristiques d'Attaques, de Capacité de Combat et de Commandement, ainsi que le Sous-type Champion (s'il l'a déjà, il gagne +1 de Commandement supplémentaire à la place). Si cet Avantage est choisi pour une Unité d'un Détachement Principal ou Allié, un Détachement Auxiliaire peut lui être rattaché comme si cette Unité occupait un Choix de Quartier Général ; toutes les Cases de ce Détachement Auxiliaire deviennent alors elles-mêmes des Cases d'Organigramme de Force Suprême, réservées au même Avantage Principal Petit Seigneur de Guerre.",
  },
  /* --- Légions Brisées (« Legacies of the Age of Darkness : The Shattered
     Legions »). Prime Advantage non implémenté mécaniquement sur ce site
     (voir CLAUDE.md, note Parangons de la Légion). --- */
  {
    id: "exemplars-of-the-legion",
    nom: "Exemplars of the Legion",
    factionRequise: "legions-brisees",
    texte:
      "Prime Advantage réservé aux Unités de Rôle Tactique de Commandement (Command Battlefield Role) avec le Trait Légions Brisées, occupant une Prime Force Organisation Slot. Ajoute une Case supplémentaire au Détachement, de n'importe quel Rôle Tactique sauf Quartier Général, État-major, Seigneur de Guerre et Seigneur des Batailles. La Case ajoutée doit être remplie par une Unité Legio Astartes générique (sans Sous-type Unique) avec un Trait de Légion correspondant à celui de l'Unité qui occupe la Prime Slot. Les Modèles de cette Unité ajoutée perdent leur Trait de Légion d'origine et gagnent Légions Brisées, ainsi que la Règle Spéciale Legion Specialists (restriction de bénéfices sur Mutable Tactics). Plusieurs Unités de la même Unité can sélectionner cet Avantage pour un même Détachement, ajoutant plusieurs Cases supplémentaires. Non simulé sur ce site : le placement de ces Cases ajoutées reste manuel.",
  },
];

/* Rôles interdits à la case supplémentaire du Bénéfice Logistique
   (p. 283). */
const ROLES_INTERDITS_LOGISTIQUE = [
  "Quartier Général",
  "État-major",
  "Seigneur de Guerre",
  "Seigneurs des Batailles",
];

/* ----------------------------------------------------------
   SERMENTS DU MOMENT (Oaths of Moment) — « Legacies of the Age of
   Darkness : Legiones Astartes Blackshields », Third Edition v1.1.
   Choisis sur une carte de Détachement Principal (jusqu'à 2) ou Allié
   (jusqu'à 1) d'une Armée de Faction "blackshields" (voir
   js/organigramme.js, construireCarteDetachement) ; tout Détachement
   Auxiliaire/d'Apex hérite des Serments du Détachement Principal/Allié
   auquel le joueur le rattache explicitement (`det.serimentsRattaches`
   — ce site ne conserve pas de lien formel "quelle Case a débloqué
   quel Détachement", voir CLAUDE.md/debloqueursDisponibles, d'où ce
   choix explicite plutôt qu'une déduction automatique).

   Consommés par js/unites.js :
   - `reglesSermentsDe(unite, instance)` : Règles Spéciales/Traits
     accordés (reglesAppliquees/traitsAppliques, avec filtre optionnel
     `sousTypesRequis`/`excluVehicule`) + transformation Ligne (X)/
     Avant-garde (X) → Règle Spéciale de remplacement
     (`transformeLigneVanguard`).
   - `typeEffectifDe(unite, instance)` : remplacement de Type Infanterie
     → Automate (`remplaceTypeInfanterieParAutomate`).
   - `legionRequiseSatisfaite`/options d'équipement : Légion choisie
     pour le Serment Panoplie d'Antan (`requiertChoixLegion`) et armes
     débloquées par Souillure Xenos/Armes du Désespoir
     (`debloqueArmes`/`imposeEchangeBolters`).
   - `bonusSermentDuMoment` (miroir de `bonusAvantagePrincipal`) :
     modificateurs de Caractéristiques de L'Hélice Brisée
     (`choixCloneAberrant`).

   Consommés par js/organigramme.js (caseAccepte/construireCarteDetachement) :
   - `convertitRoleCase` : { de, vers, restreintUniteIds? } — rôle
     effectif d'une Case ordinaire (non `extra`) réaffecté tant que ce
     Serment est actif sur le Détachement (La Fierté est Notre
     Armure/Seuls et Oubliés).
   - `interditTroupes` : aucune Case de Rôle Troupes ne peut plus être
     occupée dans ce Détachement NI dans un Détachement Auxiliaire/
     d'Apex qui lui est rattaché.
   - `interditQGEtatMajor` + `toutesCasesDeviennentPrime` +
     `avantagePrincipalRestreint` : Dans la Disgrâce, Tous sont Égaux —
     bloque les Cases Quartier Général/État-major, et restreint
     l'Avantage Principal sélectionnable sur toute Case ordinaire du
     Détachement au seul Petit Seigneur de Guerre (mécanisme de Case
     d'Organigramme de Force Suprême propre à ce Serment, qui CRÉE
     lui-même ses Cases Suprêmes plutôt que de dépendre de la règle de
     base du livre — voir la note plus haut sur Parangons de la Légion,
     dont l'équivalent Légions Brisées reste hors de portée de ce
     fichier faute du texte de la règle de base des Cases
     d'Organigramme de Force Suprême).

   `excluAvec` : [id de Serment] — ne peut pas être combiné, dans le
   MÊME Détachement, avec l'un des Serments listés (réciproque, les
   deux entrées se référencent mutuellement) — vérifié par
   `sermentsCompatibles`, js/organigramme.js.
   ---------------------------------------------------------- */
const SERMENTS_DU_MOMENT = [
  {
    id: "vendetta-eternelle",
    nom: "La Vendetta Éternelle",
    reglesAppliquees: ["Haine (Legiones Astartes)"],
  },
  {
    id: "panoplie-antan",
    nom: "Panoplie d’Antan",
    requiertChoixLegion: true,
  },
  {
    id: "seule-la-mort",
    nom: "Seule la Mort Achève le Devoir",
  },
  {
    id: "depouilles-victoire",
    nom: "Les Dépouilles de la Victoire",
    excluAvec: ["faucheurs-vies"],
    transformeLigneVanguard: {
      nomRemplacement: "Piller les Morts",
      diviseurAvantGarde: 2,
    },
  },
  {
    id: "eternite-guerre",
    nom: "Une Éternité de Guerre",
  },
  {
    id: "chair-est-faible",
    nom: "La Chair est Faible",
    excluVehicule: true,
    remplaceTypeInfanterieParAutomate: true,
    remplaceReglePar: {
      ancienne: "Fils Bâtards du Destin",
      nouvelle: "Unités à Cogitateurs Liés",
    },
    transportGagneRegle: "Baie de Transport Augmétique",
  },
  {
    id: "heritage-nikaea",
    nom: "L’Héritage de Nikaea",
    sousTypesRequis: ["Sergent", "Champion", "Spécialiste", "État-major"],
    traitsAppliques: ["Psyker"],
    reglesAppliquees: ["Malfaisance"],
  },
  {
    id: "helice-brisee",
    nom: "L’Hélice Brisée",
    excluVehicule: true,
    choixCloneAberrant: true,
  },
  {
    id: "disgrace-egaux",
    nom: "Dans la Disgrâce, Tous sont Égaux",
    interditQGEtatMajor: true,
    toutesCasesDeviennentPrime: true,
    avantagePrincipalRestreint: "petit-seigneur-de-guerre",
  },
  {
    id: "fierte-armure",
    nom: "La Fierté est Notre Armure",
    convertitRoleCase: { de: "Troupes", vers: "Elite" },
    interditTroupes: true,
  },
  {
    id: "souillure-xenos",
    nom: "La Souillure Xenos",
    debloqueArmes: ["Deathlock", "Doomlock", "Lame de Halo"],
  },
  {
    id: "armes-desespoir",
    nom: "Les Armes du Désespoir",
    excluVehicule: true,
    imposeEchangeBolters: true,
  },
  {
    id: "lame-du-juste",
    nom: "La Lame du Juste",
    excluAvec: ["faucheurs-vies", "depouilles-victoire"],
    transformeLigneVanguard: {
      nomRemplacement: "Héroïsme Funeste",
      multiplicateur: 2,
      valeurParDefaut: 3,
    },
  },
  {
    id: "faucheurs-vies",
    nom: "Faucheurs de Vies",
    excluAvec: ["depouilles-victoire", "lame-du-juste"],
    transformeLigneVanguard: { nomRemplacement: null },
  },
  {
    id: "seuls-oublies",
    nom: "Seuls et Oubliés",
    // "Command Slots" (anglais) = Cases d'État-major sur ce site (voir
    // ROLES_TACTIQUES : Quartier Général = "High Command", État-major =
    // "Command") — pas Quartier Général, malgré la tentation du nom
    // français « Choix de Commandement ».
    convertitRoleCase: {
      de: "Troupes",
      vers: "État-major",
      restreintUniteIds: ["centurion", "centurion-terminator"],
    },
    // « A Detachment that has this Oath of Moment may only include
    // Command Choices » : au-delà des Cases Troupes reconverties
    // ci-dessus, TOUTE AUTRE Case (Quartier Général, Suite,
    // Transports…) du Détachement reste bloquée — seules les Cases
    // d'État-major (d'origine ou reconverties) restent occupables.
    restreintRoleUnique: "État-major",
    reglesAppliqueesUniteIds: {
      uniteIds: ["centurion", "centurion-terminator"],
      regles: ["Insouciant", "Combattre et Mourir Seul"],
    },
  },
];
