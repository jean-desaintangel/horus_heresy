/* ============================================================
   regles-data.js — Données des règles spéciales
   Auteur : Jean · Créé : 2026-07-15
   Rôle   : encode les règles spéciales en JS ({ nom, texte }), sans
   aucune logique de rendu ni de recherche. Partagé par :
   - js/regles.js  (page regles.html : cartes de référence)
   - js/armes.js   (page armes.html : info-bulles sur les tables d'armes)
   Dépend : aucun (vanilla JS). Doit être chargé avant les scripts
   ci-dessus.
   ============================================================

   MODÈLE DE DONNÉES (pour les étudiants) :

   Une règle = { nom: "Brèche (X)", texte: "…" }
   · `nom`   sert à la fois d'étiquette affichée ET de CLÉ de
     rapprochement : js/armes.js cherche dans ce tableau le nom lu
     dans la colonne « Règles spéciales » d'une arme pour en tirer
     l'info-bulle (voir trouverDefinitionRegle, js/main.js).
   · `texte` est reproduit du livre, sans mise en forme : aucune
     balise HTML ici. Le rendu injecte le texte via `textContent`
     (jamais `innerHTML`) — réflexe anti-XSS du projet. Si une balise
     se glissait dans ces données, elle s'afficherait littéralement
     au lieu d'être interprétée : c'est exactement l'effet recherché.

   POURQUOI DEUX TABLEAUX plutôt qu'un seul, ou qu'un objet
   { nom: texte } ?
   · Deux tableaux, parce que les deux familles n'ont pas le même
     usage : REGLES_ARMES alimente les info-bulles de la page Arsenal,
     REGLES_DIVERSES les cartes de la page Glossaire. La page regles.html
     les affiche à la suite, mais la séparation garde la source lisible.
   · Un tableau (et non un objet), parce que l'ORDRE compte : il est
     celui du livre, et la recherche parcourt la liste pour trouver la
     correspondance la plus longue (« Brèche (5+) » avant « Brèche »).
     Un objet ne garantit pas cet ordre de manière évidente et
     interdirait deux entrées de même nom.

   Le suffixe « (X) » d'un nom est un paramètre variable du jeu
   (« Brèche (5+) », « Brèche (4+) »…) : les données ne stockent que
   la forme générique, la valeur réelle vient de la ligne d'arme.
   ============================================================ */

/* ----------------------------------------------------------
   RÈGLES SPÉCIFIQUES AUX ARMES
   Portées par une arme (colonne « Règles spéciales » de l'Arsenal) :
   elles modifient une attaque, jamais la figurine elle-même.
   Ordre du livre de règles conservé.
   ---------------------------------------------------------- */
const REGLES_ARMES = [
  {
    nom: "Sonner (X)",
    texte:
      "Si l'arme inflige une touche, la cible fait un test de Sang-froid avec un malus de X.",
  },
  {
    nom: "Neutralisation (X)",
    texte:
      "Si l'arme inflige une touche, la cible fait un test de Sang-froid avec un malus de X. En cas d'échec, elle est Neutralisée.",
  },
  {
    nom: "Fixation (X)",
    texte:
      "Si l'arme inflige une blessure (que des dégâts soient infligés ou non), la cible fait un test de Sang-froid avec un malus de X.",
  },
  {
    nom: "Panique (X)",
    texte:
      "Si l'arme inflige une blessure (dégâts infligés ou non), la cible fait un test de Commandement avec un malus de X.",
  },
  {
    nom: "Brèche (X)",
    texte:
      "Si le jet de blessure est supérieur ou égal à X, la Pénétration d'Armure (PA) de l'attaque devient 2.",
  },
  {
    nom: "Empoisonné (X)",
    texte:
      "Le jet de blessure se fait toujours sur X, quelle que soit l'Endurance de la cible.",
  },
  {
    nom: "Fléau des blindages",
    texte:
      "Contre un véhicule, une touche superficielle devient une touche pénétrante.",
  },
  {
    nom: "Fusion (X)",
    texte:
      "Si la cible est à portée de X, les Dégâts sont doublés et l'arme gagne Fléau des blindages.",
  },
  {
    nom: "Impact (X)",
    texte: "Lors d'une charge, la figurine gagne +1 à la caractéristique X.",
  },
  {
    nom: "Lacération (X)",
    texte:
      "Si le jet de blessure est supérieur ou égal à X : +1 dégât (sauf sur un jet de pénétration de blindage).",
  },
  {
    nom: "Lourde (X)",
    texte: "Si le tireur est à l'arrêt : +1 à la caractéristique X.",
  },
  {
    nom: "Précision (X)",
    texte:
      "Si le jet de touche est supérieur ou égal à X, c'est l'attaquant qui choisit quelle figurine subit la blessure.",
  },
  {
    nom: "Touche critique (X)",
    texte:
      "Un jet de touche élevé (X ou plus, avant modificateur) devient une Touche Critique : elle blesse automatiquement, sans jet de blessure, et inflige 1 dégât de plus.",
  },
  {
    nom: "Vulnérante (X)",
    texte:
      "Un jet de touche élevé (X ou plus, avant modificateur) devient une Touche Vulnérante : elle blesse automatiquement, sans jet de blessure, en gardant la PA et les Dégâts de l'arme.",
  },
  {
    nom: "Antiaérien",
    texte:
      "Contre un Aéronef, l'arme touche normalement avec la CT du tireur au lieu de tirer au jugé — y compris en Réaction. Sans effet si l'unité tireuse a un statut tactique.",
  },
  {
    nom: "Artillerie (X)",
    texte:
      "Double la valeur de la caractéristique X si le tireur est resté à l'arrêt au tour précédent (une PA devient PA2 au lieu d'être doublée).",
  },
  {
    nom: "Atout du Duelliste (X)",
    texte: "Donne un bonus de X au jet de Concentration pendant un Défi.",
  },
  {
    nom: "Barrage (X)",
    texte:
      "Permet de tirer sur une cible sans ligne de vue (tir indirect). Combinée à Explosion, un jet de déviation détermine où retombe le tir en cas d'échec.",
  },
  {
    nom: "Choc (X)",
    texte:
      "Les Armes ayant cette Règle Spéciale ont une chance d'infliger des Statuts aux Véhicules même sans pénétrer leur blindage. Quand on fait un Jet de Touche pour une Arme ayant cette Règle Spéciale contre une Unité Cible qui inclut la moindre Figurine de Type Véhicule ou Marcheur, il faut relever le résultat du Jet de Touche avant tout modificateur. Si le résultat est « 5 » ou « 6 » avant tout modificateur, toutes les Figurines de Type Véhicule ou Marcheur de l'Unité Cible gagnent un Statut (fonction de la valeur de X) à la fin de l'Étape 11 du processus d'Attaque de Tir ou de l'Étape 10 du processus du Rang d'Initiative ; si la Figurine a déjà ce Statut, ou que l'attaque l'appliquerait à plusieurs reprises, il n'y a pas d'autre effet. Cette Règle Spéciale ne fait jamais perdre de Points de Vie ou de Points de Coque, et les Touches infligées n'entraînent pas de Jet de Blessure ni de Jet de Pénétration de Blindage.",
  },
  {
    nom: "Combi",
    texte:
      "Une Arme ayant cette Règle Spéciale peut tirer simultanément selon plusieurs profils. Chaque fois qu'une Figurine fait une Attaque de Tir avec un Profil d'Arme ayant cette Règle Spéciale, le Joueur en Contrôle peut choisir un autre Profil de la même Arme ayant cette Règle Spéciale et faire des attaques avec lui au cours de la même Attaque de Tir. Si ce Profil a aussi la Règle Spéciale Limitée (X), cela ne permet pas de le choisir pour faire davantage d'attaques que la valeur de X attachée à cette dernière.",
  },
  {
    nom: "Déflagration (X)",
    texte:
      "Chaque blessure non sauvegardée peut déclencher des touches supplémentaires sur la même cible.",
  },
  {
    nom: "Détonation",
    texte:
      "Ne peut attaquer que des Véhicules, des figurines dont la caractéristique de Mouvement est 0, ou des décors/bâtiments.",
  },
  {
    nom: "En Feu (X)",
    texte:
      "Si l'attaque blesse la cible, son unité est « en feu » : elle subit un malus supplémentaire de X à son Commandement pour les tests liés à ce Combat.",
  },
  {
    nom: "Explosion (X)",
    texte:
      "Avant les Jets de Touche, le Joueur attaquant place un Gabarit d'Explosion (taille X) de sorte que son trou central soit entièrement au-dessus du Socle d'une Figurine de l'Unité Cible, puis fait un seul Jet de Touche pour tout le Gabarit. S'il est réussi, chaque Figurine recouverte au moins partiellement subit une Touche, y compris dans une autre Unité (amie ou ennemie) — celle-ci forme alors un Groupe de Tirs à part, résolu après l'attaque en cours. S'il est raté, aucune Touche n'est infligée mais le Gabarit est dévié (Dé de Déviation) : chaque Unité alors recouverte subit quand même une Touche par Figurine concernée. À ne pas confondre avec Explose (X), qui décrit une figurine qui explose.",
  },
  {
    nom: "Force (X)",
    texte:
      "Un Psyker peut tenter un test de Volonté pour doubler la caractéristique X de l'arme, au risque de subir les Périls du Warp sur un double.",
  },
  {
    nom: "Limitée (X)",
    texte:
      "L'arme ne peut servir à attaquer que X fois au total sur toute la bataille.",
  },
  {
    nom: "Phage (X)",
    texte:
      "Chaque blessure non sauvegardée réduit d'1, de façon permanente pour la bataille, une caractéristique de la cible.",
  },
  {
    nom: "Pistolet",
    texte: "Une figurine peut attaquer avec deux armes Pistolet en même temps.",
  },
  {
    nom: "Poursuite Rapide",
    texte:
      "Améliore la réaction Interception : l'arme peut être utilisée même si elle n'est pas une arme défensive.",
  },
  {
    nom: "Sélecteur de Tir",
    texte:
      "Au début d'une Attaque de Tir, l'arme peut gagner Panique (1), Brèche (5+) ou Neutralisation (2) jusqu'à la fin de l'attaque.",
  },
  {
    nom: "Souffle",
    texte:
      "Utilise un Gabarit de Souffle (le Gabarit de Flammes standard, sauf autre gabarit précisé entre parenthèses — voir Autres Gabarits) à la place d'un Jet de Touche : on le place extrémité étroite au contact du Socle de la Figurine attaquante et extrémité large vers la cible, sans jamais le faire Dévier. Le Joueur attaquant choisit librement son orientation du moment qu'il touche au moins une Figurine de l'Unité Cible — cela peut aussi toucher des Figurines amies. Toute Figurine recouverte au moins partiellement subit une Touche automatique.",
  },
  {
    nom: "Surcharge (X)",
    texte:
      "Un jet de touche trop bas (X ou moins, avant modificateur) inflige une touche à la figurine qui tire.",
  },
  /* --- Arsenal des Maisonnées de Chevaliers et des Legios
     Titaniques. --- */
  {
    nom: "Brise-blindage (X)",
    texte:
      "Si le Jet de Pénétration de Blindage est supérieur ou égal à X, la Touche Pénétrante inflige 1 point de Dégâts supplémentaire.",
  },
  {
    // Journal Tactica : Battle of Tallarn (mortier taupe, Section de
    // Rapier des Solar Auxilia).
    nom: "Souterrain",
    texte:
      "Les ogives qui creusent la terre se moquent du couvert. Aucune Sauvegarde de Couvert ni aucun Jet de Mitigation de Dégâts de Dissimulation ne peut être fait contre une blessure ou une Touche Pénétrante infligée par une Arme ayant cette Règle Spéciale (les Sauvegardes d'Armure et Invulnérables restent possibles). Contre un Véhicule, ses Touches visent toujours la Face de Blindage de Flanc. Elle ne peut jamais prendre pour cible une Figurine de Sous-type Aéronef. Contre une Unité dont des Figurines sont dans une zone de terrain à plusieurs niveaux, ses Touches ne peuvent être allouées qu'aux Figurines du niveau le plus bas.",
  },
  {
    nom: "Brise-bouclier (X)",
    texte:
      "Une attaque qui abat un bouclier Void en abat X à la fois au lieu d'un seul.",
  },
  {
    nom: "Macro-Auspex",
    texte:
      "Contre une cible qui n'est pas un Titan, un Chevalier, un Super-lourd ou une figurine d'au moins 10 Points de Vie de Base, l'arme doit Tirer au Jugé.",
  },
  /* --- Arsenal des Conclaves Skitarii. --- */
  {
    nom: "Icône d'Autorité",
    texte:
      "Quand, à l'étape Déclarer les Armes et Définir les Rangs d'Initiative de la Sous-phase de Combat, on choisit une Arme ayant cette Règle Spéciale pour faire des Attaques, toutes les Figurines qui ont le Trait [Skitarii] et qui appartiennent à la même Unité que la Figurine dotée d'une Arme ayant cette Règle Spéciale sont immédiatement soulagées des Statuts Tactiques Fixée, Neutralisée et Sonnée.",
  },
  /* --- Arsenal des Forces de l'Empereur (Legio Custodes). --- */
  {
    nom: "Annihilation en Cascade (X)",
    texte:
      "Les Touches Pénétrantes qu'infligent des attaques ayant cette Règle Spéciale peuvent provoquer des Touches supplémentaires. À la fin de l'Étape 9 du processus d'Attaque de Tir, ou à l'Étape 8 du processus Résoudre un Rang d'Initiative, d'un Groupe de Tirs ou d'un Groupe de Coups qui inclut des Armes ayant cette Règle Spéciale et qui a infligé au moins une Touche Pénétrante, on crée un nouveau Groupe de Tirs ou Groupe de Coups (respectivement), résolu à l'Étape suivante. Ce nouveau Groupe se compose d'un nombre de Touches égal au nombre de Points de Coque perdus par la Figurine Cible à cause du Groupe déclencheur ; ces Touches ont toutes une Force égale à la valeur de X, une PA de « - », des Dégâts de 1 et aucune Règle Spéciale.",
  },
  /* --- Arsenal de la Divisio Assassinorum (Assassin Vindicare). --- */
  {
    nom: "Meurtrière (X)",
    texte:
      "Quand on fait un Jet de Blessure pour une Attaque ayant cette Règle Spéciale, si le résultat est supérieur ou égal à la Valeur de X attachée à cette variante de la Règle Spéciale (sans tenir compte des modificateurs), les Blessures ainsi infligées ignorent la Règle Spéciale Guerrier Éternel (X) de la Figurine Cible.",
  },
  /* --- Arsenal des Cults Abominatio (Abomination Infernus). --- */
  {
    nom: "Transmutation",
    texte:
      "À l'Étape 2 de la Sous-phase de Combat ou à l'Étape de Concentration d'un Défi, quand le Joueur en Contrôle déclare qu'une Arme ayant cette Règle Spéciale sera utilisée, il peut choisir de fixer l'Initiative en Combat de la Figurine qui Attaquera avec cette Arme à la plus haute Caractéristique d'Initiative de Base parmi les Figurines ennemies qui participent au même Combat, jusqu'à la fin de la Phase en cours.",
  },
  /* --- Arsenal des Thousand Sons (Bâton sorcier de Prospero, livre
     d'armée p. 230). --- */
  {
    nom: "Conduit",
    texte:
      "Quand une Figurine dotée d'une Arme ayant cette Règle Spéciale manifeste une Arme Psychique : si l'Arme Psychique est une Arme de Tir, on modifie de +1 sa Caractéristique de Force de Tir ; si l'Arme Psychique est une Arme de Mêlée, on modifie de +1 sa Caractéristique de Modificateur de Force.",
  },
];

/* ----------------------------------------------------------
   RÈGLES DIVERSES (règles spéciales de figurine et d'unité)
   Portées par une figurine, une unité ou un détachement — pas par une
   arme. C'est le contenu principal de la page regles.html, où une
   barre de recherche insensible aux accents les filtre en direct
   (voir normaliserTexte dans js/main.js).
   Ordre du livre de règles conservé.
   ---------------------------------------------------------- */
const REGLES_DIVERSES = [
  {
    nom: "Avance Implacable",
    texte:
      "Toutes les armes de la figurine sont considérées comme Assaut (sauf Lourde et Artillerie).",
  },
  {
    nom: "Avant-garde (X)",
    texte:
      "Une Unité comprenant des Figurines possédant cette Règle Spéciale peut marquer des Points de Victoire en détruisant des Unités ennemies. Le Joueur contrôlant une Unité dont la majorité des Figurines possède la Règle Spéciale Avant-Garde (X) marque un nombre de Points de Victoire égal à la valeur de X lorsque : (1) une Unité ennemie qui se trouve à 3\" ou moins d'un Marqueur d'Objectif, ou qui s'y trouvait au début du Tour du Joueur, voit sa dernière figurine Retirée comme Perte par une attaque effectuée par cette Unité ; (2) une Unité ennemie qui se trouve à 3\" ou moins d'un Marqueur d'Objectif, ou qui s'y trouvait au début du Tour du Joueur, obtient le Statut Tactique En Déroute alors qu'elle est en Combat avec cette Unité. Si une Unité comprend des Figurines ayant des valeurs de X différentes pour cette Règle Spéciale, le Joueur contrôlant peut choisir laquelle est utilisée. Une Unité dont la majorité des Figurines possède la Règle Spéciale Avant-Garde (X) ne peut jamais marquer plus de 1 Point de Victoire pour le Contrôle d'un Objectif, quels que soient la valeur de cet Objectif ou tout autre bonus.",
  },
  {
    nom: "Réacteurs",
    texte:
      "Gagne le Sous-type Antigrav, une Valeur de Mouvement de 12 pouces, et les Règles Spéciales « Massif (2) » et « Frappe en Profondeur », contre un coût en Points supplémentaire (généralement +20).",
  },
  {
    nom: "Bouclier",
    texte:
      "Trait qui augmente de 1 la Caractéristique de Sang-Froid d'une Figurine qui l'a, et qui donne accès à la Réaction avancée des Legiones Astartes « Mur de Bouclier » (coût 1 Point d'Attribution de Réactions), déclarable au début de l'Étape 3 d'une Attaque de Tir ou de l'Étape 4 (Attaques de Volée) d'une Charge faite par l'adversaire : si la majorité des Figurines de l'Unité visée ont ce Trait, l'Unité gagne +1 en Endurance pour la durée de la Phase.",
  },
  {
    nom: "Charge désordonnée",
    texte:
      "L'unité ne bénéficie ni du mouvement de positionnement ni de l'attaque de mêlée bonus lors de la charge.",
  },
  {
    nom: "Écran de fumée (réaction)",
    texte:
      "Donne un Jet de Mitigation de Dégâts de Dissimulation contre les tirs. Le Joueur Réactif peut déclarer cette Réaction Avancée à la Phase de Tir, au début de l'Étape 3 d'une Attaque de Tir faite par le Joueur Actif, pour une Figurine qui a le Trait Écran de Fumée (coût : 1 Point d'Attribution de Réactions). Pour la durée de cette Attaque de Tir, toutes les Figurines de l'Unité ciblée qui ont majoritairement ce Trait gagnent un Jet de Mitigation de Dégâts de Dissimulation de 5+ contre les Blessures, Touches Pénétrantes ou Touches Superficielles infligées.",
  },
  {
    nom: "Explose (X)",
    texte:
      "Quand la figurine explose, toute unité à 6 pouces subit un nombre de jets de touche égal aux PV de base de la figurine qui explose (Force 8, Dégâts 1).",
  },
  {
    nom: "Frappe en profondeur",
    texte:
      "Arrivée aux tours 2, 3 ou 4, maximum 1 unité par tour. Placement à plus de 1 pouce de tout, l'unité groupée à 6 pouces autour de la première figurine. Elle ne peut ensuite ni se déplacer ni charger ce tour-là.",
  },
  {
    nom: "Fureur de la Légion",
    texte:
      "Quand une Figurine de cette Unité fait une Attaque de Tir avec un bolter, le bolter gagne la Règle Spéciale Lourde (PF) jusqu'à ce que l'Attaque de Tir soit complètement résolue.",
  },
  {
    nom: "Haine (X)",
    texte: "+1 au jet de blessure au combat contre les cibles de type X.",
  },
  {
    nom: "Infiltration (X)",
    texte:
      "Se déploie n'importe où sauf dans la zone de déploiement adverse et à plus de X pouces de l'ennemi. Ne peut pas charger au premier tour.",
  },
  {
    nom: "Léger",
    texte:
      "Une Unité entièrement composée de Figurines de Sous-type Léger gagne +2 à son Initiative pour déterminer la distance dont elle peut Foncer (cumulable avec d'autres bonus), et peut faire des Attaques de Tir après avoir Foncé, mais uniquement en tant que Tirs au Jugé.",
  },
  {
    nom: "Lent et méthodique",
    texte: "Ne peut pas poursuivre un ennemi en fuite.",
  },
  {
    nom: "Lourd",
    texte:
      "Une Unité entièrement composée de Figurines de Sous-type Lourd gagne +1 en Sang-froid aux Tests pour éviter un Statut Tactique. Une Unité qui inclut la moindre Figurine de Sous-type Lourd ne peut pas Foncer, et n'utilise que sa Caractéristique de Mouvement — sans ajouter son Initiative — pour un Mouvement de Positionnement.",
  },
  {
    nom: "Marcheur",
    texte:
      "Ignore la Règle Spéciale Empoisonnée (X) sauf sur un Jet de Blessure de 6 non modifié, quelle que soit la valeur de X. Peut attaquer avec toutes ses Armes à chaque Attaque de Tir, y compris en Réaction (sans permettre aux Armes dépourvues du Trait Assaut d'attaquer en Attaque de Volée). Compte comme sa Valeur de Points de Vie de Base pour la résolution d'un Combat.",
  },
  {
    nom: "Massif (X)",
    texte: "Compte comme X figurines dans un véhicule (capacité de transport).",
  },
  {
    nom: "Mouvement à couvert",
    texte: "Ignore les malus de mouvement dus aux couverts.",
  },
  {
    nom: "Ne Jamais Céder",
    texte:
      "Les Champions incarnent l'honneur de leur Légion, et croisent le fer avec les plus grands guerriers que l'ennemi leur oppose. Une Figurine ayant cette Règle Spéciale doit participer à un Défi si elle en est capable. À la Sous-phase de Défi, si une Figurine ayant cette Règle Spéciale est éligible, elle doit relever un Défi. Si plusieurs Figurines ayant cette Règle Spéciale sont éligibles pour être le Protagoniste ou relever un Défi, c'est le Joueur en Contrôle qui choisit laquelle est déclarée Protagoniste ou relève un Défi.",
  },
  {
    nom: "Peur (X)",
    texte:
      "Les unités ennemies à 12 pouces subissent un malus de X à leurs caractéristiques de Commandement, Sang-froid, Volonté et Intelligence.",
  },
  {
    nom: "Unité d'appui (X)",
    texte: "Ne marque que X points de victoire en tenant un objectif.",
  },
  {
    nom: "Âpre Devoir",
    texte:
      "Une figurine avec cette règle ne peut rejoindre que des unités qui l'ont aussi, et réciproquement.",
  },
  {
    nom: "Attaque de Flanc",
    texte:
      "Une unité entièrement composée de figurines avec cette règle peut entrer en jeu depuis les Réserves n'importe où sur le bord de table (hors zone de déploiement adverse et à plus de 7 pouces de l'ennemi).",
  },
  {
    nom: "Autoréparation (X)",
    texte:
      "Bonus aux Jets de Réparation d'un Véhicule : on réussit sur X ou plus, au lieu du 6 habituel.",
  },
  {
    // Legiones Astartes Primary Detachments (novembre 2026) : accordée
    // aux Véhicules d'une Armée au Détachement Principal Armoured
    // Spearhead (voir js/organigramme-data.js).
    nom: "Tactiques d'Escadron",
    texte:
      "Tant qu'une Figurine ayant cette Règle Spéciale est à 6 pouces ou moins d'une autre Figurine ayant cette Règle Spéciale, le Joueur en Contrôle peut ajouter 2 aux Jets de Réparation faits pour elle.",
  },
  {
    // Journal Tactica : Battle of Tallarn (Char de Commandement Spartan
    // Prometheus, voir js/unites-data.js).
    nom: "Commandant de Chars (X)",
    texte:
      "Dans toutes les diverses forces militaires de l'Imperium existaient des cadres d'officiers spécialisés formés spécifiquement pour commander et organiser des forces blindées. Une Figurine ayant cette Règle Spéciale permet d'inclure dans une Armée un nombre de détachements de chars égal à la valeur de X. Si une Figurine ayant cette Règle Spéciale est sélectionnée pour occuper une Case de Haut Commandement ou de Commandement d'un Détachement quelconque, le Joueur en Contrôle peut sélectionner un nombre de Détachements Auxiliaires égal à la valeur de X de la version spécifique de cette Règle Spéciale au lieu d'un seul — toutefois, les Détachements ainsi sélectionnés ne peuvent inclure que des Cases de Blindés. Si la Figurine ayant cette Règle Spéciale a le Trait Solar Auxilia, ces Détachements Auxiliaires peuvent alors inclure des Détachements Auxiliaires de Tercio Blindé.",
  },
  {
    // Journal Tactica : Battle of Tallarn (Chars de Commandement
    // Spartan Prometheus et Dracosan).
    nom: "Transport de Commandement",
    texte:
      "Seules les Figurines d'Unités comprenant au moins une Figurine de Sous-type État-major peuvent embarquer dans une Figurine ayant cette Règle Spéciale. Cela ne permet pas à des Figurines qui ne pourraient normalement pas embarquer dans une Figurine de Type Transport de le faire.",
  },
  {
    nom: "Véhicule de Commandement (X)",
    texte:
      "Une fois par Tour, tant qu'une Figurine ayant cette Règle Spéciale est sur le Champ de Bataille et que le Joueur en Contrôle doit faire un Test de Sang-froid ou de Commandement pour une autre de ses Unités comprenant au moins une Figurine dotée d'un nuncio-vox, d'un vox d'état-major ou d'une interconnexion vox, la valeur de X peut être utilisée pour résoudre ce Test.",
  },
  {
    nom: "Bouclier Void (X)",
    texte:
      "Une figurine avec X boucliers void ignore les touches pénétrantes (Dégâts ramenés à 0) tant qu'il lui en reste ; chaque touche pénétrante en consomme un.",
  },
  {
    nom: "Dissimulation (X)",
    texte:
      "Jet de mitigation de dégâts supplémentaire, en plus d'une sauvegarde, réussi sur X ou plus.",
  },
  {
    // Cohorte Éoclaste (Blood Angels).
    nom: "Embrasez le Ciel",
    texte:
      "On ne peut pas intercepter de loin une Unité ayant cette Règle Spéciale quand elle arrive sur le Champ de Bataille. Quand une Unité incluant au moins une Figurine ayant cette Règle Spéciale, déployée par Frappe en Profondeur, est prise pour cible par une Attaque de Tir faite dans le cadre de la Réaction Avancée Interception, aucune Figurine ennemie à plus de 12 pouces de toute Figurine de l'Unité ne peut faire d'Attaques de Tir dans le cadre de cette Réaction Avancée Interception.",
  },
  {
    nom: "Fauchage (X)",
    texte:
      "Si la figurine est en infériorité numérique en Combat, elle gagne un bonus de X Attaques.",
  },
  {
    nom: "Guerrier Éternel (X)",
    texte:
      "Réduit de X les Dégâts de chaque blessure non sauvegardée (minimum 1).",
  },
  {
    nom: "Guerrier-artisan (X)",
    texte:
      "En Phase de Mouvement, peut tenter de réparer ou rétablir une figurine de Type Véhicule/Automate amie à 6 pouces.",
  },
  {
    nom: "Insensible à la Douleur (X)",
    texte:
      "Un Test d'Atténuation des Dégâts Insensible à la Douleur peut être effectué pour une Figurine possédant la Règle Spéciale Insensible à la Douleur (X) afin d'annuler les blessures allouées à la Figurine, après un Jet de Sauvegarde et en plus de celui-ci. Le Nombre Cible d'un Test d'Atténuation des Dégâts Insensible à la Douleur est la valeur de X associée à la variante spécifique de la Règle Spéciale.",
  },
  {
    nom: "Ligne (X)",
    texte:
      "L'unité contrôle mieux les objectifs : bonus de X Points de Victoire quand elle en contrôle un, et compte plus dans l'Effectif Tactique.",
  },
  {
    nom: "Maître de la Légion",
    texte: "Donne une réaction supplémentaire.",
  },
  {
    // Calas Typhon, Death Guard (XIVe Légion) : voir js/unites-data.js.
    nom: "Sang de Sorcier",
    texte:
      "Malgré la haine de la « sorcellerie » que professait son Primarque, Calas Typhon possédait bel et bien des pouvoirs psychiques, bien qu'ils fussent réprimés. Cependant, ce ne fut que dans les dernières phases de l'Hérésie, et sous la tutelle intéressée d'Erebus, qu'il acquit suffisamment d'assurance pour utiliser ouvertement ses pouvoirs. Jusqu'à cette époque, il fit en sorte qu'aucun témoin de l'utilisation de ses pouvoirs ne survive à l'expérience. Calas Typhon connaît la Discipline Biomancie s'il est inclus dans une Armée dont Mortarion est absent. Quand elle fait partie d'une Armée qui inclut Mortarion, une Figurine ayant cette Règle Spéciale n'a aucune Discipline Psychique, bien qu'elle possède le Trait Psyker. Quand elle fait partie d'une Armée qui n'inclut pas Mortarion, une Figurine ayant cette Règle Spéciale a la Discipline Biomancie. De plus, une fois par Bataille, tant qu'une Figurine ayant cette Règle Spéciale est engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Sang de Sorcier — tant que cette Posture est adoptée, au début de l'Étape de Concentration, le Joueur en Contrôle de cette Figurine peut faire un Test de Volonté pour elle. Si le Test est réussi, on modifie de +2 ses Caractéristiques d'Attaques et de Force à l'Étape de Frappe suivante. Si le Test est raté, cette Figurine subit 1 Blessure, avec une PA de 2 et des Dégâts de 1, contre laquelle on ne peut tenter que des Sauvegardes Invulnérables. Si cela réduit cette Figurine à 0 Point de Vie, ladite Figurine est Retirée comme Perte et le Défi prend fin.",
  },
  {
    // Arsenal de la Death Guard (XIVe Légion) : diffuseurs alchimiques
    // empoisonnés de certaines armures (voir js/unites-data.js).
    nom: "Néfos",
    texte:
      "Cette Règle Spéciale inflige des Touches à une Unité ennemie Verrouillée en Combat avec des Figurines qui l'ont. Au début de la Sous-phase de Combat, le Néfos affecte chaque Unité ennemie Verrouillée en Combat avec au moins une Unité incluant des Figurines ayant cette Règle Spéciale. Chaque Unité affectée par le Néfos subit un nombre de Touches égal au nombre de Figurines ayant cette Règle Spéciale que comptent les Unités avec lesquelles elle est Verrouillée en Combat. Ces Touches ont une Force de 1, la Règle Spéciale Empoisonnée (3+), une PA de 5 et une Caractéristique de Dégâts de 1. On ne peut tenter aucun Jet de Sauvegarde de Couvert ni aucun Jet de Mitigation de Dégâts de Dissimulation pour défausser les Blessures résultant de ces Touches, mais on peut tenter normalement d'autres Sauvegardes et Jets de Mitigation de Dégâts.",
  },
  {
    // Mortarion, Primarque de la Death Guard (XIVe Légion) : voir
    // js/unites-data.js. Partie règles remplacée par un erratum.
    nom: "Ombre du Faucheur",
    texte:
      "Terrifiant et quasi spectral, Mortarion peut malgré sa stature se mouvoir sans être vu et attaquer là où on ne l'attend pas. Chaque fois qu'une Figurine possédant cette Règle Spéciale Court, considérez que sa Caractéristique de Mouvement est de 10. De plus, ajoutez 2\" à la distance de tout Mouvement de Mise en Place effectué par une Figurine possédant cette Règle Spéciale.",
  },
  {
    // Mortarion, Primarque de la Death Guard (XIVe Légion) : voir
    // js/unites-data.js.
    nom: "Résistance Surnaturelle",
    texte:
      "L'endurance de Mortarion est légendaire, et l'on raconte que parmi ses frères Primarques, aucun ne pouvait rivaliser avec lui en termes de résistance à la douleur, et aucun n'avait autant enduré de souffrances que lui avant que l'Empereur le retrouve. Mortarion limite le Nombre Cible de la Règle Spéciale Touche Critique (X) : quand une Figurine ayant cette Règle Spéciale est Engagée en Défi, on remplace par « 6+ » la valeur de X des attaques faites contre elle qui ont la Règle Spéciale Touche Critique (X).",
  },
  {
    // Mortarion, Primarque de la Death Guard (XIVe Légion) : voir
    // js/unites-data.js. Condition de la Case Principale câblée dans
    // REGLES_SIRE_TROUPES, js/organigramme.js ; le bonus Fixation (0)
    // sur les Groupes de Tirs à forte Puissance de Feu, jusqu'à la fin
    // du premier Tour de Bataille, effet de pur combat sans incidence
    // sur la construction de liste, n'est pas modélisé.
    nom: "Sire de la Death Guard",
    texte:
      "Mortarion était renommé pour l'avance inexorable de sa Légion, une progression lente et régulière impossible à arrêter ou à détourner, que ce soit par un terrain impraticable ou par les armes. L'adversaire n'avait d'autre choix que de se terrer dans des bunkers jusqu'à ce que la Death Guard arrive, ou bien de charger pour mourir sous les tirs des troupes de Mortarion. Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex qui ont le même Trait de Faction que la Figurine ayant cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités d'Escouade Tactique, on considère que les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont toutes des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, on confère les Règles Spéciales suivantes à toutes les Figurines qui ont le Trait Death Guard de la même Armée : jusqu'à la fin du premier Tour de Bataille, chaque fois que le Joueur en Contrôle fait une Attaque de Tir pour une Unité composée uniquement de Figurines qui ont le Trait Death Guard, si un Groupe de Tirs a une Caractéristique de Puissance de Feu totale de 11 ou plus, les attaques faites par ce Groupe de Tirs ont la Règle Spéciale Fixation (0).",
  },
  {
    // Escouade Iron Havocs (IVe Légion, Iron Warriors) : viseurs
    // spécialisés recoupant flux de données, conditions atmosphériques
    // et mouvements prédictifs des cibles (voir js/unites-data.js).
    nom: "Ferrum Occularis",
    texte:
      "Les Blessures infligées par une Figurine ayant cette Règle Spéciale peuvent ignorer les Sauvegardes de Couvert. Les Sauvegardes de Couvert ne peuvent pas être utilisées contre des blessures non sauvegardées infligées par une Attaque de Tir faite par une Figurine ayant cette Règle Spéciale, si cette Figurine faisait partie d'une Unité restée Stationnaire lors de la Phase de Mouvement précédente de son Joueur en Contrôle.",
  },
  {
    // 0-1 Cohorte de Dominators (IVe Légion, Iron Warriors) : anciens
    // gardes du corps de Perturabo, supplantés par les automates du
    // Cercle de Fer (voir js/unites-data.js).
    nom: "Ceux Jadis Honorés",
    texte:
      "Les Cohortes de Dominators existent au purgatoire, dépouillées des honneurs jadis accordés par leur Primarque et condamnées à servir en première ligne des assauts les plus éprouvants. Autrefois gardes du corps de Perturabo lui-même et tenus en haute estime par leur Primarque et leur Légion, leur échec à la Bataille de Phall les réduisit à l'état misérable dans lequel ils se trouvaient durant l'Hérésie d'Horus. Les automates du Cercle de Fer, qui les avaient remplacés comme garde du corps de Perturabo, leur rappelaient sans cesse leurs échecs lors des premiers combats de l'Hérésie d'Horus et devinrent la cible d'un dédain malveillant. Une Unité qui inclut des Figurines ayant cette Règle Spéciale ne peut jamais être rejointe par une Figurine de Perturabo.",
  },
  {
    // Le Tourmenteur (IVe Légion, Iron Warriors) : Shadowsword converti
    // en centre de commandement mobile de Perturabo (voir
    // js/unites-data.js).
    nom: "Antre du Tyran de Fer",
    texte:
      "Perturabo était connu pour utiliser Le Tourmenteur comme centre de commandement mobile, ses automates gardes du corps se logeant dans des compartiments de transport spécialement modifiés à l'intérieur de sa coque pendant qu'il dirigeait ses forces. Seules les Figurines de Perturabo ou de Domitar-Ferrum peuvent Embarquer sur une Figurine ayant cette Règle Spéciale.",
  },
  {
    // Perturabo, Primarque des Iron Warriors (voir js/unites-data.js) :
    // Réaction propre au Défi.
    nom: "Le Briseur",
    texte:
      "Perturabo s'intéressait rarement aux notions d'honneur sur le champ de bataille pour se consacrer aux sinistres mathématiques du carnage. Même quand un champion ennemi tentait de le provoquer en duel, Perturabo préférait souvent ordonner à ses troupes de crépiter l'impudent de bolts au lieu de s'abaisser à l'abattre lui-même. Cette Réaction permet à une Unité amie de faire une Attaque de Tir ciblant une Figurine en Défi avec Perturabo. Tant qu'une Figurine ayant cette Règle Spéciale est en Défi, son Joueur en Contrôle peut choisir cette Posture : Le Briseur — on ne peut choisir cette Posture qu'à la première Étape de Confrontation d'un Défi. Si elle adopte cette Posture, cette Figurine ne fait pas d'attaques à l'Étape de Frappe qui suit ; à la place, le Joueur en Contrôle de cette Figurine peut choisir une seule Unité amie composée de Figurines ayant le Trait Iron Warriors, située à 12\" de cette Figurine ennemie impliquée dans ce Défi et non Verrouillée en Combat, et faire une Attaque de Tir avec cette Unité. Les attaques se résolvent en tant que Tirs au Jugé, ne peuvent pas utiliser d'Armes ayant la Règle Spéciale Explosion (X) ou la Caractéristique de Portée Souffle, et on ne peut allouer les Blessures de cette Attaque de Tir qu'à la Figurine adverse du Défi.",
  },
  {
    // Perturabo, Primarque des Iron Warriors (voir js/unites-data.js) :
    // Règle Spéciale d'Armée.
    nom: "Sire des Iron Warriors",
    texte:
      "Sur son monde d'adoption, Perturabo était un seigneur de guerre et un stratège hors pair, et il était considéré comme étant un des meilleurs artificiers parmi les Primarques. Cependant, au combat, c'était son implacable sens de la discipline qui influait le plus sur sa Légion, car ceux qui combattaient à ses côtés ne connaissaient que trop bien le prix de l'échec ou la couardise aux yeux du Seigneur de Fer. Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex qui ont le même Trait de Faction que la Figurine ayant cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités d'Escouade Tactique et/ou d'Escouade Brécheuse, on considère que les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal de cette Armée sont toutes des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, on confère la Règle Spéciale suivante à toutes les Figurines de la même Armée qui ont le Trait Infanterie et le Trait Iron Warriors : jusqu'à la fin du premier Tour de Bataille, toutes les Figurines de Type Infanterie de cette Armée qui ont le Trait Iron Warriors ont la Règle Spéciale Sacrifiable (1) ; si elles ont déjà la Règle Spéciale Sacrifiable (X), la Valeur de X augmente de 1.",
  },
  {
    // Cassian Dracos Ressuscité (XVIIIe Légion, Salamanders) : voir
    // js/unites-data.js.
    nom: "Armure Écaille de Drac",
    texte:
      "Vulkan forgea personnellement les plaques de l'armure de Cassian Dracos, lui conférant une robustesse bien supérieure à celle des Dreadnoughts plus ordinaires. Sa surface complexe pouvait résister à la chaleur et aux radiations bien mieux que toute autre armure. Les Blessures portant un Trait Flammes, Plasma, Fuseur ou Volkite allouées à une Figurine ayant cette Règle Spéciale ont leur caractéristique de Dégâts ramenée à 1.",
  },
  {
    // Cassian Dracos Ressuscité (XVIIIe Légion, Salamanders) : voir
    // js/unites-data.js.
    nom: "Murmures d'Isstvan",
    texte:
      "Enseveli sous la surface d'Isstvan V pendant près d'un an, Cassian Dracos fut tourmenté par la solitude et la connaissance de ses propres échecs. À son émergence, il était transformé, doté d'un nouveau pouvoir sur l'animus des machines et des volontés faibles. Cassian Dracos Ressuscité a le Trait Cybertheurge et ne peut utiliser que le Rite Cybertheurgique Infection de Code-Rebut (voir Liber Mechanicum, page 65). Quand ce Rite Cybertheurgique est invoqué pour Cassian Dracos, celui-ci est considéré comme ayant le Trait Hétérodoxe même s'il n'a pas le Trait Renégat.",
  },
  {
    // Escouade des Adhérents (XVIIIe Légion, Salamanders) : voir
    // js/unites-data.js.
    nom: "Credo de la Flamme",
    texte:
      "La signification rituelle de la flamme purificatrice était centrale pour les nombreuses sous-sectes du Culte Promethéen qui émergèrent dans le sillage du Massacre de la Zone de Largage, employées avec des résultats effroyables sur les champs de bataille de l'Hérésie d'Horus. Les Figurines ayant cette Règle Spéciale peuvent faire des Attaques de Volée avec les Armes ayant le Trait Flammes. Toute arme ayant le Trait Flammes que possède une Figurine ayant cette Règle Spéciale gagne aussi le Trait Assaut, et ignore les effets de la Règle Spéciale Limitée (X) lors des Attaques de Volée.",
  },
  {
    // Ætos Dios (VIIe Légion, Imperial Fists) : voir js/unites-data.js.
    nom: "Ætos Praetoria",
    texte:
      "Le Ætos Dios ne peut être inclus que dans une Armée qui inclut également Rogal Dorn. Si le Ætos Dios est inclus dans une Armée de cette façon, Rogal Dorn doit commencer la bataille Embarqué à son bord.",
  },
  {
    // Atramentar Écorchés (VIIIe Légion, Night Lords) : voir
    // js/unites-data.js.
    nom: "Enveloppé de Meurtre",
    texte:
      "Pour les guerriers des Atramentar, aucun acte n'est en dessous d'eux, et tout semblant de combat honorable a depuis longtemps été abandonné. Ne cherchant qu'à achever leur ennemi de la manière la plus douloureuse et la plus indigne possible, ils usent de duperie et de ruse pour porter des attaques perfides et déloyales, ne faisant jamais face à leur adversaire dans un engagement loyal, allant même jusqu'à pousser leurs propres frères devant un coup fatal pour se ménager une contre-attaque. Quand le Joueur en Contrôle désigne comme Cible d'une Charge faite par une Unité entièrement composée de Figurines ayant cette Règle Spéciale une Unité ennemie déjà Verrouillée en Combat, les Figurines ayant cette Règle Spéciale modifient leur Distance de Mouvement de Mise en Place de +1\", jusqu'à un maximum de 6\", jusqu'à la résolution de ce Mouvement de Charge.",
  },
  {
    // Atramentar Écorchés (VIIIe Légion, Night Lords) : voir
    // js/unites-data.js.
    nom: "Fidélité Jurée",
    texte:
      "Les Atramentar n'avaient pas juré fidélité à leur Légion ni à leur Primarque, mais à Sevatar seul. Au combat, ils suivaient ses ordres sans discussion, sans remords ni hésitation. C'était un rare exemple de loyauté au sein d'une Légion réputée pour sa traîtrise et son absence d'honneur. Quand elle est incluse dans une Armée où une Figurine de Sevatar a été sélectionnée dans le Détachement Principal et se trouve sur le champ de bataille, le Joueur en Contrôle d'une Unité Atramentar Écorchés peut toujours utiliser la Caractéristique de Commandement de Base de Sevatar à la place de celle de l'Unité pour tout Test de Commandement de cette Unité.",
  },
  {
    // Sevatar, Night Lords (VIIIe Légion) : voir js/unites-data.js.
    nom: "Combattant Déloyal",
    texte:
      "Sevatar est un des plus dangereux combattants des Legiones Astartes. Face à un adversaire de valeur, il ne recule devant aucun coup bas pour remporter la victoire. Cette Posture permet à Sevatar de porter une attaque en dehors de la séquence normale. Tant qu'une Figurine ayant cette Règle Spéciale est engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Combattant Déloyal — on ne peut choisir cette Posture qu'à la première Étape de Confrontation d'un Défi impliquant cette Figurine. Si cette Posture est adoptée, au début de l'Étape de Concentration, le Joueur en Contrôle de cette Figurine peut résoudre à une reprise les étapes 1 à 4 de l'Étape de Frappe comme si cette Figurine avait une Caractéristique d'Attaques de 1. On résout alors normalement l'Étape de Concentration.",
  },
  {
    // Sevatar, Night Lords (VIIIe Légion) : voir js/unites-data.js.
    nom: "Songes Ténébreux",
    texte:
      "À l'instar de son Primarque, Sevatar possédait un pouvoir psychique limité – la capacité de percevoir en songe des fragments épars de son avenir. C'était un don à double tranchant, qui tourmentait Sevatar en lui dévoilant des visions fugaces de tragédies à venir. Le Joueur en Contrôle peut tenter de gagner un Jet de Mitigation de Dégâts pour Sevatar. À sa Sous-phase des Effets, le Joueur en Contrôle de cette Figurine peut jeter un Dé et consulter le tableau suivant : 1 — jusqu'au début de la prochaine Sous-phase des Effets du Joueur en Contrôle, cette Figurine perd le Sous-type État-major et gagne le Sous-type Spécialiste ; 2-4 — pas d'effet ; 5+ — jusqu'au début de la prochaine Sous-phase des Effets du Joueur en Contrôle, cette Figurine gagne la Règle Spéciale Insensible à la Douleur (5+).",
  },
  {
    // Konrad Curze, Primarque des Night Lords (VIIIe Légion) : voir
    // js/unites-data.js.
    nom: "Une Mort Annoncée de Longue Date",
    texte:
      "Konrad Curze avait hérité, par son malheur, d'une partie des facultés psychiques de son père, et recevait ainsi des visions fugaces de l'avenir, mais le contrôle qu'il exerçait sur ces prémonitions était des plus ténus. Quand le Joueur en Contrôle choisit une Posture pour une Figurine ayant cette Règle Spéciale, il peut jeter un dé : sur 5+, la Posture Une Mort Annoncée de Longue Date devient accessible pour cette Figurine et peut être choisie à la place de toute autre Posture qui lui est par ailleurs accessible. Un empire en flammes, un trône dans un palais de cauchemar et une silhouette ténébreuse nimbée d'un juste courroux : tout cela se termine dans l'horreur et l'ignominie, de la main d'un vulgaire pion — les terreurs des champs de bataille du présent ne sont rien face à la futilité de l'avenir. Quand cette Posture est choisie, le Joueur en Contrôle peut faire un Test de Volonté pour chacun des bénéfices suivants ; si le Test de Volonté est réussi, l'effet correspondant s'applique jusqu'au début de la prochaine Étape de Confrontation : cette Figurine gagne la Règle Spéciale Insensible à la Douleur (5+) ; la Valeur de la Caractéristique d'Attaques de cette Figurine est modifiée de +1 ; la Caractéristique de Modificateur d'Initiative de Miséricorde et Pardon devient « +2 ».",
  },
  {
    // Konrad Curze, Primarque des Night Lords (VIIIe Légion) : voir
    // js/unites-data.js. Condition de la Case Principale câblée dans
    // REGLES_SIRE_TROUPES, js/organigramme.js ; le bonus Infiltration
    // (I2) aux Escouades Terreur, effet de pur combat sans incidence
    // sur la construction de liste, n'est pas modélisé.
    nom: "Sire des Night Lords",
    texte:
      "Amers et tourmentés, obsédés par la mort et le jugement, et convaincus de la nécessité d'inspirer la peur pour contrôler une Humanité irrémédiablement faillible, Konrad Curze et sa Légion furent modelés par la terreur et les ténèbres de Nostramo, au même titre que par le génie génétique de l'Empereur. Tapis dans les ombres, ils guettent le moment propice pour frapper. Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex qui ont le même Trait de Faction que la Figurine ayant cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités d'Escouade Terreur et/ou d'Escouade d'Assaut, on considère que les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont toutes des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, on confère la Règle Spéciale suivante à toutes les Figurines des Unités d'Escouade Terreur de la même Armée : toutes les Figurines des Unités d'Escouade Terreur de cette Armée gagnent la Règle Spéciale Infiltration (I2).",
  },
  {
    // Autilon Skorr (XXe Légion, Alpha Legion) : voir js/unites-data.js.
    nom: "Consul-Delegatus",
    texte:
      "Les exigences de la Grande Croisade nécessitaient parfois que de jeunes officiers au sein des Légions se voient accorder des niveaux d'autorité extraordinaires pour mener à bien leurs objectifs. Se voyant habituellement confier la juridiction sur des forces plus importantes, voire des forces qui relèveraient normalement du contrôle des plus hauts échelons du commandement ou même des Primarques eux-mêmes, de tels guerriers firent leurs preuves maintes et maintes fois. Une Armée ne peut jamais inclure plus d'une Figurine ayant cette Règle Spéciale. Si une Figurine ayant cette Règle Spéciale occupe une Case de Quartier Général ou d'État-major d'un Détachement de l'Organigramme de Force de Croisade, le Joueur en Contrôle peut choisir un Détachement Apex au lieu du Détachement Auxiliaire habituellement débloqué par cette Case. De plus, une Figurine ayant cette Règle Spéciale compte comme un Choix de Haut Commandement pour toute version de l'Objectif Secondaire Éliminer le Seigneur de Guerre (X).",
  },
  {
    // Alpharius, Primarque de l'Alpha Legion (XXe Légion) : voir
    // js/unites-data.js.
    nom: "Partout et Nulle Part",
    texte:
      "Aucun Primarque n'était plus imprévisible qu'Alpharius, car il apparaissait par surprise n'importe où, par n'importe quel moyen. Ceux qui ont étudié ses méthodes ne sont pas parvenus à trouver les tendances qui permettraient de prédire ses actions, et encore moins de définir ses préférences de quelque façon que ce soit. On peut redéployer Alpharius au début de la Bataille. Si la Mission jouée comporte une étape Déployer les Armées, à la fin de celle-ci, le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale peut redéployer cette Figurine. Quand il le fait, cette Figurine peut quitter l'Unité qu'elle a éventuellement rejointe avant d'être Déployée, et elle peut rejoindre une Unité différente en étant Déployée en Cohésion d'Unité avec ladite Unité si elle se trouve sur le Champ de Bataille, ou Embarquée à bord de ladite Unité si elle est à bord d'une Figurine de Sous-type Transport disposant d'une Capacité de Transport suffisante pour ce faire, capable de Transporter des Figurines ayant la Règle Spéciale Massif (X). Cette Règle Spéciale ne peut pas servir à déployer une Figurine hors de la Zone de Déploiement du Joueur en Contrôle, ni à la faire Embarquer à bord d'une Figurine de Sous-type Transport située sur le Champ de Bataille mais hors de la Zone de Déploiement du Joueur en Contrôle.",
  },
  {
    // Alpharius, Primarque de l'Alpha Legion (XXe Légion) : voir
    // js/unites-data.js. Condition de la Case Principale câblée dans
    // REGLES_SIRE_TROUPES, js/organigramme.js ; le bonus de Jet de
    // Réserves (Attaque de Flanc sur 5+), effet de pur combat sans
    // incidence sur la construction de liste, n'est pas modélisé.
    nom: "Sire de l'Alpha Legion",
    texte:
      "Alpharius est le maître du hersage, la stratégie de prédilection de l'Alpha Legion, et il mène ses troupes au combat avec une aisance née d'une longue pratique. En sa présence, tous les éléments de ses forces agissent de concert, cernant l'adversaire et isolant chaque élément à éliminer. Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex qui ont le même Trait de Faction que la Figurine ayant cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités d'Escouade Tactique et/ou d'Escouade d'Assaut, on considère que les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont toutes des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, on confère la Règle Spéciale suivante à toutes les Figurines de la même Armée qui ont le Trait Alpha Legion : quand le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale fait un Jet de Réserves pour une Unité composée uniquement de Figurines qui ont le Trait Alpha Legion, sur un Jet de Réserves de 5+, l'Unité concernée peut entrer en jeu comme si elle avait la Règle Spéciale Attaque de Flanc.",
  },
  {
    // Cadre de Perturbation Effrit (XXe Légion, Alpha Legion) : voir
    // js/unites-data.js.
    nom: "Hurlement de l'Hydre",
    texte:
      "Projetées depuis des réseaux de perturbation confiés aux équipes d'infiltration avancée d'élite, les Hurlements de l'Hydre sont un ensemble d'ondes ciblées et de signaux perturbateurs sur une multitude de fréquences. Utilisant des systèmes que l'on croit dérivés d'Intelligences Abominables proscrites datant de l'Âge des Ténèbres, ces émissions peuvent submerger les communications, les réseaux de balayage et de coordination ennemis, ce qui, à moins d'être spécifiquement contré, rend inutilisables des pans entiers de l'équipement standard de la Légion. Pour tout Test de Sang-froid ou d'Intelligence fait par une Unité ayant au moins une Figurine à moins de 12\" d'au moins une Figurine ennemie ayant cette Règle Spéciale, le Joueur en Contrôle doit lancer un Dé supplémentaire et défausser le résultat le plus faible.",
  },
  {
    // Escouade d'Assaut Locutarus (XIIIe Légion, Ultramarines) : voir
    // js/unites-data.js.
    nom: "La Lame de la Sagesse",
    texte:
      "La Lame de la Sagesse est une stratégie d'assaut avancée conçue pour la première fois durant la Grande Croisade. Les Locutarus lancent une Charge parfaitement synchronisée contre des ennemis immobilisés par le tir d'une redoutable précision d'unités Ultramarines en soutien mutuel, et anéantissent rapidement leurs adversaires dans un déluge de coups d'épée experts. Les Figurines ayant cette Règle Spéciale gagnent un bonus quand elles sont Verrouillées en Combat avec des Unités ayant des Statuts Tactiques : quand elles sont Verrouillées en Combat avec une Unité qui inclut au moins une Figurine ayant un Statut Tactique quelconque, les Figurines ayant cette Règle Spéciale dans ce Combat gagnent un modificateur supplémentaire de +1 à leur caractéristique d'Attaques jusqu'à la fin de la Phase.",
  },
  {
    // Cenobium de Chevaliers du Cercle Intérieur — Ordre des Griffes
    // Brisées (Ire Légion, Dark Angels) : voir js/unites-data.js.
    nom: "Ordre des Griffes Brisées",
    texte:
      "De tous les guerriers de la Ire Légion, l'Ordre des Griffes Brisées était le plus expérimenté dans la lutte contre les formes biologiques monstrueuses des Rangda, endurci à leur horreur indescriptible. Bien que ces chevaliers eussent vu leur nombre décliner au déclenchement de l'Hérésie d'Horus, leur expérience chèrement acquise du combat contre l'inhumain allait se révéler inestimable. Tant qu'une Figurine ayant cette Règle Spéciale fait partie d'une Unité Verrouillée en Combat avec une Unité ennemie qui inclut une ou plusieurs Figurines de Type Marcheur, de Type Automate ou de Sous-type Maléfique : cette Figurine a sa caractéristique d'Endurance modifiée de +1 ; et pour tout Test de Caractéristique utilisant les caractéristiques de Commandement, Sang-froid, Volonté ou Intelligence de cette Figurine, le Joueur en Contrôle peut ignorer les modificateurs négatifs à cette caractéristique.",
  },
  {
    // Excindio (Ire Légion, Dark Angels) : voir js/unites-data.js.
    nom: "Rage Vengeresse",
    texte:
      "Bien que chaque Excindio soit habituellement maintenu sous contrainte technologique, il est nécessaire au combat de relâcher ces restrictions pour libérer toute sa puissance. S'il est suffisamment endommagé cependant, même les garde-fous stricts imposés par ses contrôleurs peuvent être outrepassés par ses systèmes adaptatifs complexes. La fureur qui en résulte est aussi dangereuse pour ses alliés que pour son ennemi, jusqu'à ce qu'elle puisse être ramenée sous contrôle. Tant qu'une Figurine ayant cette Règle Spéciale a une caractéristique de Points de Vie Actuels de 4 ou moins, à chacune des Phases de Tir de son Joueur en Contrôle, elle doit faire une Attaque de Tir ciblant l'Unité amie ou ennemie la plus proche ayant une Ligne de Vue sur la Figurine. Une telle Attaque de Tir doit utiliser toutes les Armes qui sont à portée d'au moins une Figurine de l'Unité Cible.",
  },
  {
    // Excindio (Ire Légion, Dark Angels) : Type de Figurine, voir
    // js/unites-data.js.
    nom: "Artificia",
    texte:
      "Ces créatures ressemblent extérieurement aux automates du Mechanicum, mais sous leur peau de métal, elles n'ont rien de commun avec eux. Les Artificia ne sont pas de grossiers serviteurs de métal, mais un esprit vivant forgé dans l'acier et conditionné à haïr toute autre forme de vie. Les Figurines de Type Artificia ne peuvent gagner aucun Statut Cybertheurgique, mais peuvent gagner des Statuts Tactiques ou d'autres types d'effets de Statut. Quand elle cible une Unité qui inclut des Figurines de Type Artificia, la Règle Spéciale Empoisonnée (X) ne se déclenche que sur un Test de Blessure dont le résultat est un « 6 » avant application des modificateurs, quelle que soit la Valeur de X de cette variante de la Règle Spéciale.",
  },
  {
    // Cabale Enigmatus de la Firewing (Ire Légion, Dark Angels) : voir
    // js/unites-data.js.
    nom: "Marqué pour la Mort (X)",
    texte:
      "Certaines cohortes de guerriers prennent le champ de bataille avec une cible précise désignée pour destruction. Ces actions peuvent être motivées par un désir de vengeance, pour régler un différend, ou simplement résulter des ordres exprès de leurs supérieurs dans l'intérêt d'une stratégie plus large. À la fin de l'Étape de Déclaration des Réserves de la Mission, le Joueur en Contrôle de toute Unité ayant cette Règle Spéciale peut choisir une Unité de l'Armée du Joueur Adverse : cette Unité devient l'Unité « Marquée ». Une fois par Bataille, le Joueur en Contrôle marque des Points de Victoire supplémentaires égaux à la Valeur de X si une Unité amie ayant cette Règle Spéciale marque des Points de Victoire grâce à la Règle Spéciale Avant-garde (X) quand l'Unité ennemie qui remplit les conditions de la Règle Spéciale Avant-garde (X) est l'Unité Marquée.",
  },
  {
    // Horus Lupercal, Primarque des Sons of Horus (XVIe Légion) : voir
    // js/unites-data.js.
    nom: "Maître de la Guerre",
    texte:
      "Horus mêle avec bonheur une intelligence stratégique qui confine au génie avec la sauvagerie d'un combattant des rues, talents qu'il a su perfectionner tout au long de plusieurs siècles de guerres incessantes, et beaucoup le considèrent à juste titre comme le meilleur de tous les Primarques. Horus confère un point d'Attribution de Réactions bonus à l'Armée dont il fait partie : le Joueur en Contrôle d'une Armée qui inclut une Figurine ayant cette Règle Spéciale a +1 à son Attribution de Réactions à chaque Tour, à moins que cette Figurine ait été Retirée comme Perte.",
  },
  {
    // Horus Lupercal, Primarque des Sons of Horus (XVIe Légion) : voir
    // js/unites-data.js. Condition de la Case Principale câblée dans
    // REGLES_SIRE_TROUPES, js/organigramme.js ; le bonus de Caractéris-
    // tique de Mouvement, jusqu'à la fin du premier Tour de Bataille,
    // effet de pur combat sans incidence sur la construction de liste,
    // n'est pas modélisé.
    nom: "Sire des Sons of Horus",
    texte:
      "Horus attendait de ses subordonnés qu'ils se surpassent. Quand il foulait le champ de bataille en personne, ses guerriers rivalisaient d'actions d'éclat dans l'espoir de gagner une place dans le cercle intérieur des conseillers du Maître de Guerre. Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex qui ont le même Trait de Faction que la Figurine ayant cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités d'Escouade Tactique et/ou d'Escouade Nettoyeuse, on considère que les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont toutes des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie de l'Armée, on confère les Règles Spéciales suivantes à toutes les Figurines de la même Armée qui ont le Trait Sons of Horus : jusqu'à la fin du premier Tour de Bataille, le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale peut ajouter +1 à la Caractéristique de Mouvement des Figurines de son Armée qui ont le Trait Sons of Horus (à l'exclusion des Figurines de Type Véhicule).",
  },
  {
    // Horus Exalté (XVIe Légion, Sons of Horus) : voir js/unites-data.js.
    // Exclusion mutuelle avec Horus Lupercal déjà modélisée via
    // excluAvec sur les deux Unités.
    nom: "La Corruption se Propage",
    texte:
      "L'ombre des puissances du Warp qui s'étaient emparées de l'âme d'Horus s'étendait également sur les guerriers qui avaient pris les armes pour le Maître de Guerre. La corruption s'est répandue dans les rangs de ses armées, corrompant les hordes de haine recrutées et attisant la noire ferveur de l'Empire qu'ils avaient contribué à bâtir. Horus peut rejoindre des Unités de Sous-type Maléfique : une Figurine ayant cette Règle Spéciale peut rejoindre des Unités de Sous-type Maléfique comme si elle était de ce Sous-type, et tant qu'elle fait partie d'une telle Unité, on la traite comme si elle était de ce Sous-type.",
  },
  {
    // Horus Exalté (XVIe Légion, Sons of Horus) : voir js/unites-data.js.
    nom: "Le Maître de Guerre Exalté",
    texte:
      "À mesure que le Chaos resserrait son emprise sur Horus, le fer du guerrier qui avait présidé aux triomphes des armées de l'Imperium disparut, consumé par l'ambition et la haine. On ne peut pas inclure Horus Exalté dans la même Armée qu'Horus Lupercal.",
  },
  {
    // Escouade des Chefs de Guerre (XVIe Légion, Sons of Horus) : voir
    // js/unites-data.js.
    nom: "Honneur Avant Tout",
    texte:
      "Les Chefs de Guerre des Sons of Horus avaient gagné leur rang par la loyauté, l'honneur et une violence sans merci, leur dévouement et leur qualité éprouvés contre d'innombrables ennemis sans jamais être pris en défaut. Leur devoir était de veiller à ce que nul n'interfère quand leur seigneur cherchait à prouver sa suprématie en combat singulier, abattant quiconque chercherait à porter un coup déshonorant contre celui qu'ils protégeaient. Quand une Figurine ayant rejoint une Unité qui inclut des Figurines ayant cette Règle Spéciale prend part à un Défi, toutes les Figurines de cette Unité ayant cette Règle Spéciale gagnent un bonus de +1 à tous les Tests de Blessure faits durant la Sous-phase de Frappe suivante de cette Phase d'Assaut.",
  },
  {
    // Escouade Terminator Morlock (Xe Légion, Iron Hands) : voir
    // js/unites-data.js.
    nom: "Destinée de la Gorgone",
    texte:
      "Si la mort de Ferrus Manus éveilla une froide fureur dans le cœur de tous les Iron Hands, ceux de sa suite Avernienne la ressentirent plus intensément encore, cherchant les membres de la IIIe Légion pour exercer leur vengeance sur eux. Quand elle fait partie d'une Armée qui n'inclut pas Ferrus Manus, une Figurine ayant cette Règle Spéciale a la Règle Spéciale Haine (Emperor's Children).",
  },
  {
    // Cabale de Numérologistes (XVe Légion, Thousand Sons) : voir
    // js/unites-data.js.
    nom: "Ordre des Numérologistes",
    texte:
      "Les Numérologistes des Thousand Sons étaient membres de l'Ordre de la Ruine, qui remplissait un rôle similaire à celui des Techmarines dans les autres Légions. Ils étaient en outre réputés pour leur acuité tactique, élaborant des stratégies et influençant le cours de la bataille. Une grande part de leur succès pouvait être attribuée aux capacités psychiques des Numérologistes, qui employaient à la fois des capacités de divination et de télépathie pour prédire les mouvements ennemis et relayer ces changements à leurs alliés. Une Figurine ayant cette Règle Spéciale possède les Pouvoirs Psychiques suivants, mais une Unité qui inclut une Figurine ayant cette Règle Spéciale ne peut pas se voir attribuer d'Arcane Prosperine comme normalement. De plus, elle a les Traits Télépathe et Devin : Bénédiction de Clairvoyance (Discipline Divination), Cassure Mentale (Discipline Télépathie).",
  },
  {
    // Cabale de Numérologistes (XVe Légion, Thousand Sons) : voir
    // js/unites-data.js.
    nom: "Gardes de Vie",
    texte:
      "Habituellement déployés avec les éléments arrière de la XVe Légion durant la Grande Croisade, les Numérologistes virent un service bien plus fréquent en première ligne durant l'Hérésie d'Horus. Pour minimiser les risques, ils allaient au combat accompagnés d'un cadre de Gardes de Vie spécialisés chargés de les protéger pendant qu'ils vaquaient à leurs tâches. Tant qu'une Figurine Numérologiste fait partie d'une Unité qui inclut des Figurines ayant cette Règle Spéciale, les Blessures causées dans le cadre d'une Attaque de Tir faite par une Arme ou une Figurine ayant la Règle Spéciale Précision (X) ne peuvent pas être allouées à cette Figurine Numérologiste.",
  },
  {
    // Rylanor l'Inébranlable (IIIe Légion, Emperor's Children) : voir
    // js/unites-data.js.
    nom: "Haine Vengeresse",
    texte:
      "Pour sa loyauté envers l'Empereur, la IIIe Légion désigna Rylanor pour être détruit, mais il refusa de mourir sur Isstvan. Au lieu de cela, sa haine se distilla, et son géniteur en vint à incarner la trahison qu'il avait subie. Rylanor peut prendre part à un Défi quand Fulgrim est le Provocateur. Si une Figurine ayant cette Règle Spéciale est Verrouillée en Combat avec une Unité ennemie qui inclut Fulgrim ou Fulgrim Transfiguré, la Figurine ayant cette Règle Spéciale est considérée comme éligible pour prendre part à un Défi. Dans un tel Défi, si Fulgrim ou Fulgrim Transfiguré est le Provocateur, Rylanor doit être le Provoqué.",
  },
  {
    // Escouade Tueurs de Soleils (IIIe Légion, Emperor's Children) :
    // voir js/unites-data.js.
    nom: "Proie Désignée",
    texte:
      "Les escouades Tueurs de Soleils ne prenaient jamais le champ de bataille sans cibles définies et, quelle que soit l'issue de la bataille, elles considéraient comme un échec de ne pas abattre ces ennemis précis. À de rares occasions, plusieurs escouades de Tueurs de Soleils opéraient dans le même secteur, rivalisant entre elles pour traquer et éliminer le plus grand ennemi. Une fois par Bataille, avant de faire une Attaque de Tir lors de la Phase de Tir de son Joueur en Contrôle, le Joueur en Contrôle d'une Unité ayant cette Règle Spéciale qui n'a pas Bougé lors de la Phase de Mouvement précédente peut choisir une Unité ennemie de Type Véhicule comme Proie Désignée de cette Unité. Quand l'Unité ayant cette Règle Spéciale fait une Attaque de Tir qui cible une Unité ennemie sélectionnée comme sa Proie Désignée, la caractéristique de Capacité de Tir de toutes les Figurines ayant cette Règle Spéciale dans l'Unité faisant l'Attaque de Tir est modifiée de +1 pendant la durée de la Phase en cours.",
  },
  {
    // Meute de Chasseurs Jorlund (VIe Légion, Space Wolves) : voir
    // js/unites-data.js.
    nom: "Tempête Ravageuse",
    texte:
      "Guidées par une foi inébranlable dans les augures des voyants de guerre, les Meutes de Chasseurs Jorlund accompagnent les forces d'avant-garde de la VIe Légion et devancent la ligne de bataille pour incinérer leurs ennemis d'une flamme purificatrice. Quand une Unité qui inclut des Figurines ayant cette Règle Spéciale est sélectionnée pour faire une Attaque de Tir, si cinq Figurines ou plus font des attaques avec des lance-flammes légers, ces lance-flammes légers gagnent la Règle Spéciale Panique (1) jusqu'à la résolution de cette Attaque de Tir.",
  },
  {
    nom: "Médic (X)",
    texte:
      "Détermine la difficulté des Jets de Rétablissement (le nombre à atteindre) pour cette unité, sans en accorder par elle-même.",
  },
  {
    nom: "Négligence",
    texte: "L'unité ne peut jamais contrôler ni contester un Objectif.",
  },
  {
    nom: "Officier de ligne (X)",
    texte:
      "Permet de sélectionner un nombre de Détachements Auxiliaires égal à X pour la Case d'État-major concernée, au lieu d'un seul.",
  },
  {
    nom: "Orage de Feu",
    texte:
      "Une Figurine ayant cette Règle Spéciale n'est pas tenue de faire ses Attaques de Volée en tant que Tirs au Jugé : elle tire normalement. De plus, après avoir fait des Attaques de Volée à l'Étape 4 de la Procédure de Charge, une Unité comprenant la moindre Figurine ayant cette Règle Spéciale n'est pas tenue de faire un Jet de Charge à l'Étape 5. Si le Joueur en Contrôle choisit de ne pas faire de Jet de Charge à cette Étape, la Charge prend aussitôt fin.",
  },
  {
    nom: "Ouverture à l'Impact",
    texte:
      "Les portes du véhicule sont ouvertes dès son déploiement ; toute unité embarquée doit débarquer aussitôt, et personne ne peut plus embarquer ensuite.",
  },
  {
    nom: "Protocoles de Tir (X)",
    texte:
      "La figurine peut attaquer avec X armes de tir différentes au lieu d'une seule.",
  },
  {
    nom: "Sacrifiable (X)",
    texte:
      "Réduit de X (minimum 1) les Points de Victoire marqués par l'adversaire quand cette unité est détruite.",
  },
  {
    nom: "Transport Léger",
    texte: "Ne peut pas transporter de figurines ayant la règle Massif (X).",
  },
  {
    nom: "Véhicule d'Assaut",
    texte:
      "Une unité qui débarque de ce véhicule peut charger ce tour-ci sans que la charge soit désordonnée.",
  },
  {
    nom: "Véhicule d'Assaut Orbital",
    texte: "Doit obligatoirement se déployer en Frappe en profondeur.",
  },
  {
    nom: "Vif (X)",
    texte:
      "Une unité entièrement composée de figurines avec cette règle gagne un bonus de X pouces en Foncer, et de X au Jet de Charge.",
  },
  {
    nom: "Bouclier d'Abordage",
    texte:
      "Confère une Sauvegarde Invulnérable de 5+, le Trait Bouclier et le Sous-type Lourd.",
  },
  {
    nom: "Bouclier de Combat",
    texte:
      "Confère une Sauvegarde Invulnérable de 5+ contre les attaques de mêlée, et un bonus de +1 au Jet de Concentration en Défi.",
  },
  {
    nom: "Champ de Diffraction Thermique",
    texte:
      "Réduit de 1 la Force de toute touche infligée par une arme ayant le trait Laser, Plasma, Fusion ou Flammes.",
  },
  {
    nom: "Cognis-signum",
    texte:
      "Au lieu de tirer, la figurine peut tenter un test d'Intelligence pour désigner une unité ennemie visible : la prochaine attaque de tir de la phase utilisant une arme Barrage (X) contre cette cible touche normalement, même sans ligne de vue.",
  },
  {
    nom: "Contrôleur de Cortex",
    texte:
      "Permet aux figurines de Type Automate de l'unité de déclarer des Réactions, ce qui leur est normalement interdit.",
  },
  {
    nom: "Cyber-familier",
    texte: "Bonus de −2 au résultat des Tests d'Intelligence de la figurine.",
  },

  /* --- Arsenal de la Raven Guard (XIXe Légion) : Corvus Corax, Kaedes
     Nex, Escouade de Mor Deythan, Escouade de Furies Noires (voir
     js/unites-data.js, unités réservées à cette Légion). --- */
  {
    nom: "Frappe Fatale",
    texte:
      "Une fois par Bataille, si une Unité ayant cette Règle Spéciale est restée à l'Arrêt à la Phase de Mouvement précédente, le Joueur en Contrôle peut lui faire exécuter une Frappe Fatale à la Phase de Tir : on ajoute +2 à la Capacité de Tir de toutes les Figurines de l'Unité ayant cette Règle Spéciale, pour la durée de la Phase en cours.",
  },
  {
    nom: "La Corneille Sanglante",
    texte:
      "Kaedes Nex utilise toujours sa Capacité de Tir entière : ses Attaques de Tir ne sont jamais réduites au tir au jugé, et sa Capacité de Tir ne peut jamais être diminuée en dessous de 6 (sauf contre une cible de Sous-type Aéronef). Les Jets de Mitigation de Dégâts de Dissimulation tentés contre les Blessures qu'il inflige par Tir ne réussissent que sur 6+, quelle que soit la version de Dissimulation (X) de la Figurine Cible.",
  },
  {
    nom: "Le Seigneur Ombreux",
    texte:
      "Posture disponible à Corvus Corax tant qu'il est Engagé en Défi : il se bat comme s'il n'avait perdu aucun Point de Vie (les modificateurs négatifs au Jet de Concentration dus à une Caractéristique de Points de Vie inférieure à sa Valeur de Base sont ignorés), à condition de choisir Talionis au début de l'Étape de Concentration. S'il inflige au moins une Touche réussie avec Talionis à l'Étape de Frappe en tant que Joueur Actif, il peut passer à l'Étape de Gloire dès la résolution de l'Étape 4, même sans l'Avantage en Défi.",
  },
  {
    nom: "Sire de la Raven Guard",
    texte:
      "Tant qu'une Figurine ayant cette Règle Spéciale fait partie de l'Armée : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal sont occupées par des Escouades Tactiques et/ou d'Assaut, toutes les Cases Troupes de ce Détachement sont considérées comme des Cases Principales ; et jusqu'à la fin du premier Tour de Bataille, toute Figurine de Type Infanterie de l'Armée ayant le Trait Raven Guard gagne la Règle Spéciale Mouvement à Couvert.",
  },
  {
    nom: "Spectres",
    texte:
      "Après avoir Foncé, un Test de Volonté réussi rend Désordonnée toute Charge ciblant l'Unité au tour de Joueur suivant ; en cas d'échec, l'Unité gagne le Statut Tactique Sonnée à la place.",
  },
  {
    nom: "Caméléolin",
    texte:
      "Si une Unité incluant au moins une Figurine dotée de Caméléolin est visée par une Attaque de Tir dont la distance à l'Unité Attaquante est d'au moins 12 pouces, ses Figurines gagnent la Règle Spéciale Dissimulation (5+), ou améliorent de +1 (jusqu'à un maximum de Dissimulation (4+)) toute version de Dissimulation (X) qu'elles ont déjà par ailleurs.",
  },
  {
    nom: "Réacteurs modèle Corvidé",
    texte:
      "Fixe à 14 la Caractéristique de Mouvement de la Figurine équipée, et remplace toute Règle Spéciale Massif (X) par Massif (3). Les Jets de Terrain Dangereux qu'elle doit faire sont automatiquement réussis.",
  },

  /* --- Arsenal des White Scars (Ve Légion) : Jaghatai Khan, Qin Xa,
     Hibou Khan, Devin de l'Orage, Keshig d'Or, Speeder d'Assaut
     Kyzagan, Keshig d'Ébène (voir js/unites-data.js, unités réservées
     à cette Légion). --- */
  {
    nom: "Chercheur d'Expiation",
    texte:
      "Posture disponible à Hibou Khan tant qu'il est Engagé en Défi : si cette Posture est choisie et qu'il est réduit à 0 Point de Vie à l'Étape 4 de l'Étape de Frappe, son Joueur en Contrôle jette un dé — sur 4+, il n'est pas Retiré comme Perte et demeure Engagé en Défi avec une Caractéristique de Points de Vie de 1, et son Joueur en Contrôle gagne l'Avantage en Défi.",
  },
  {
    nom: "Élu du Khagan",
    texte:
      "Garantit l'arrivée d'une Unité gardée en Réserves : une fois par Bataille, au début de la Sous-phase de Réserves de la Phase de Mouvement, le Joueur en Contrôle de cette Figurine peut choisir une seule Unité en Réserves composée uniquement de Figurines ayant le Trait White Scars — les Jets de Réserves faits pour cette Unité à cette Sous-phase sont automatiquement réussis.",
  },
  {
    nom: "Mort par Mille Coupures",
    texte:
      "Posture disponible tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi : à l'Étape de Frappe, la Force des attaques faites par la Figurine ennemie est modifiée de -1 si la Valeur Actuelle de sa Caractéristique de Points de Vie est inférieure à sa Valeur de Base (sans jamais réduire la Force d'une attaque à une Valeur inférieure à 1).",
  },
  {
    nom: "Sire des White Scars",
    texte:
      "Tant qu'une Figurine ayant cette Règle Spéciale fait partie de l'Armée : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal sont occupées, ses Cases de Rôle Tactique Transport peuvent être échangées contre des Cases de Rôle Tactique Reco occupées par des Unités de Land Raider Explorator ; et jusqu'à la fin du premier Tour de Bataille, toute Figurine de Type Infanterie ou Parangon de l'Armée ayant le Trait White Scars gagne la Règle Spéciale Vif (2).",
  },
  {
    nom: "Appel de l'Orage",
    texte:
      "Discipline Psychique des White Scars : une Figurine qui la possède gagne la Règle Spéciale Mouvement à Couvert, l'Arme Psychique Foudre Invisible, le Pouvoir Psychique Appel du Vent, et le Trait « Devin de l'Orage ».",
  },
  {
    nom: "Appel du Vent",
    texte:
      "Pouvoir Psychique (Bénédiction) qui permet à l'Unité Cible de faire un Déplacement normal à la même distance que si elle Fonçait. Déclencheur : le Joueur Actif peut le Manifester à la Phase de Mouvement, quand il choisit pour se Déplacer une Unité qui inclut au moins une Figurine avec le Trait Devin de l'Orage, avant tout Déplacement de cette Unité. Focus : une Figurine avec le Trait Devin de l'Orage de cette Unité. Cible : une Unité du Joueur Actif (y compris celle du Focus) dont au moins une Figurine est à 12 pouces du Focus et a une Ligne de Vue vers lui, n'incluant que des Figurines ayant le Trait White Scars ; elle ne peut pas être Verrouillée en Combat ou autrement inéligible à se Déplacer normalement (par exemple En Déroute), ni inclure de Figurine de Type Véhicule. Durée : effets résolus immédiatement. En cas de réussite du Test de Manifestation, jusqu'à la fin de la Phase, l'Unité Cible ne peut pas Foncer, mais la Caractéristique de Mouvement de chacune de ses Figurines est modifiée d'une valeur égale à sa Caractéristique d'Initiative. En cas d'échec, aucun effet sur l'Unité Cible.",
  },
  {
    nom: "Les Sagyar Mazan",
    texte:
      "Avantage Principal réservé à une Unité entièrement composée de Figurines ayant le Trait White Scars et de Type Infanterie ou Cavalerie occupant une Case Principale : ses Figurines gagnent la Règle Spéciale Sacrifiable (2).",
  },
  {
    nom: "Cyber-faucon",
    texte:
      "Équipement (+10 Points par Figurine) réservé à une Figurine de Sous-type État-major ayant le Trait White Scars : toutes les Figurines d'une Unité incluant au moins un cyber-faucon gagnent la Règle Spéciale Mouvement à Couvert.",
  },

  /* --- Arsenal des Blood Angels (IXe Légion) : Sanguinius, Raldoron,
     Dominion Zephon, Aster Crohne, Paladins Écarlates, Dreadnought
     Contemptor-Incaendius, Les Larmes de l'Ange (voir js/unites-data.js,
     unités réservées à cette Légion). --- */
  {
    nom: "Propulseur Incaendius",
    texte:
      "Quand elle Fonce, une Figurine ayant cette Règle Spéciale gagne le Sous-type Antigrav pour la durée de cette Phase de Mouvement.",
  },
  {
    nom: "Le Sang Perdure",
    texte:
      "Tant que l'Unité dont fait partie une Figurine ayant cette Règle Spéciale est Verrouillée en Combat avec une ou des Unités ennemies totalisant plus de Figurines qu'elle, une Figurine ayant cette Règle Spéciale gagne la Règle Spéciale Insensible à la Douleur (5+). Si l'ennemi est plus de deux fois plus nombreux, les Figurines gagnent à la place Insensible à la Douleur (4+). Une Figurine qui a rejoint l'Unité ne gagne pas cette Règle et ne compte pas pour le calcul du sous-nombre.",
  },
  {
    nom: "Bouclier Énergétique Modèle Coriolis",
    texte:
      "Quand on alloue une Blessure à une Figurine dotée d'un bouclier énergétique modèle Coriolis, la Caractéristique de Dégâts de la Blessure Non Sauvegardée est modifiée de -1 (jusqu'à un minimum de 1). De plus, une Figurine dotée d'un bouclier énergétique modèle Coriolis gagne le Trait Bouclier.",
  },
  {
    nom: "Le Fantôme de Saiph",
    texte:
      "La première fois au cours d'une Bataille qu'une Figurine ayant cette Règle Spéciale est réduite à 0 Point de Vie avant de Retirer cette Figurine comme Perte, le Joueur en Contrôle jette un dé. Sur un résultat de 4+, cette Figurine n'est pas Retirée comme Perte et sa Caractéristique de Points de Vie Actuelle est fixée à 1.",
  },
  {
    nom: "Archein de Sagesse",
    texte:
      "Posture disponible tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi : si elle est choisie, le Joueur en Contrôle de cette Figurine gagne un modificateur positif à son Jet de Concentration égal au nombre de Jets de Touche que son adversaire a réussi à la précédente Étape de Frappe du Défi en cours (sans effet si aucune Étape de Frappe n'a encore été résolue).",
  },
  {
    nom: "Descente Angélique",
    texte:
      "Posture disponible tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, uniquement avant le premier Jet de Concentration d'un Défi et seulement si la Figurine a fait une Charge réussie à la même Phase d'Assaut : à l'Étape de Concentration suivante, le Joueur en Contrôle gagne un modificateur positif au Jet de Concentration égal à la variante de Massif (X) que possède la Figurine ennemie Engagée en Défi avec elle.",
  },
  {
    nom: "Sire des Blood Angels",
    texte:
      "Tant qu'une Figurine ayant cette Règle Spéciale fait partie de l'Armée : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal sont occupées par des Escouades d'Assaut, toutes les Cases d'Organigramme de Force de Rôle Tactique Troupes de ce Détachement sont considérées comme des Cases Principales. En outre, toutes les Figurines de la même Armée ayant le Trait Blood Angels et la Règle Spéciale Frappe en Profondeur gagnent : une fois par Tour, quand le Joueur en Contrôle d'une Figurine ayant le Trait Blood Angels et la Règle Spéciale Frappe en Profondeur fait un Jet de Réserves pour une Unité composée uniquement de Figurines qui ont le Trait Blood Angels, ce Joueur a le droit de modifier ce Jet de +1. S'il applique ce modificateur, il doit déployer l'Unité concernée selon la Règle Spéciale Frappe en Profondeur avant de faire le Jet de Réserves.",
  },
  {
    nom: "Revenants",
    texte:
      "Avantage Principal réservé à une Unité entièrement composée de Figurines ayant le Trait Blood Angels occupant une Case Principale : ses Figurines gagnent la Règle Spéciale Peur (1).",
  },

  /* --- Arsenal des World Eaters (XIIe Légion) : Angron, Angron
     Transfiguré, Khârn le Sanglant, Lotara Sarrin, Escouade Saccageuse,
     Bouchers Rouges
     (voir js/unites-data.js, unités réservées à cette Légion). --- */
  {
    nom: "Seigneur des Sables Écarlates",
    texte:
      "Angron peut livrer plusieurs Défis successifs en un Tour. Au début de l'Étape de Gloire d'un Défi dont le Protagoniste est une Figurine ayant cette Règle Spéciale, avant de résoudre ladite Étape de Gloire, le Joueur en Contrôle de la Figurine ayant cette Règle Spéciale a le droit de revenir immédiatement à l'Étape de Déclaration de Défi afin de déclarer un autre Défi. Les Figurines ennemies qui ont déjà combattu en Défi à cette Sous-phase ne sont pas éligibles à participer à ce Défi supplémentaire. Quand on résout l'Étape de Gloire à cette Sous-phase de Défi, les joueurs gagnent des Points de Résolution de Combat pour l'ensemble des Défis résolus au cours de cette Sous-phase.",
  },
  {
    nom: "Sire des World Eaters",
    texte:
      "Le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex World Eaters de son Armée, tant qu'une Figurine ayant cette Règle Spéciale en fait partie : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités d'Escouade d'Assaut et/ou Nettoyeuse, on les considère comme des Cases Principales. Jusqu'à la fin du premier Tour de Bataille, toutes les Figurines de Type Infanterie ou Parangon qui ont le Trait World Eaters ont la Règle Spéciale Vif (2).",
  },
  {
    nom: "Fous Furieux",
    texte:
      "Les Bouchers Rouges n'ont plus aucun instinct de conservation, et ne songent même pas à parer ou esquiver les coups. Les Bouchers Rouges comptent comme ayant une Caractéristique de Capacité de Combat de 3 quand leur adversaire fait des Jets de Touche. Tout Jet de Touche fait à la Phase d'Assaut contre une Unité qui inclut au moins une Figurine ayant cette Règle Spéciale se fait toujours contre une Caractéristique de Capacité de Combat majoritaire de l'Unité Cible de 3, quelle que soit la véritable Caractéristique de Capacité de Combat des Figurines de l'Unité. De plus, une Unité qui inclut la moindre Figurine ayant cette Règle Spéciale ne peut être rejointe que par des Figurines ayant cette Règle Spéciale.",
  },
  {
    nom: "Calme et Posée",
    texte:
      "Une Unité rejointe par Lotara Sarrin peut utiliser ses Caractéristiques pour ôter des Statuts Tactiques. Si une Unité inclut une Figurine ayant cette Règle Spéciale, à la Phase de Début de son Tour en tant que Joueur Actif, le Joueur en Contrôle peut faire un Test pour retirer un seul Statut à toutes les Figurines de l'Unité qui inclut la Figurine ayant cette Règle Spéciale. On fait ce Test sous la Caractéristique appropriée de la Figurine ayant cette Règle Spéciale (à savoir le Sang-froid, sauf pour retirer En Déroute auquel cas c'est le Commandement).",
  },
  {
    nom: "L'Ombre du Conqueror",
    texte:
      "Si une Figurine ayant cette Règle Spéciale fait partie du Détachement Principal de cette Armée et se trouve sur le Champ de Bataille, à la Sous-phase des Effets de la Phase de Début, le Joueur en Contrôle de la Figurine ayant cette Règle Spéciale peut faire un Test d'Intelligence pour ladite Figurine. Si le Test est réussi, le Joueur en Contrôle peut choisir une des options suivantes : Coordonner — une fois à ce Tour, avant de faire un Jet de Réserves pour une Unité en Réserves Aériennes, le Joueur en Contrôle peut modifier de +1 le résultat de ce Jet de Réserves. Annihiler — une fois à la prochaine Phase de Mouvement adverse, le Joueur en Contrôle peut effectuer la Réaction Avancée Canons du Conqueror : le Joueur Réactif peut la déclarer à l'Étape 2 de la Sous-phase de Déplacement si une Unité ennemie finit un Déplacement à 24 pouces et en Ligne de Vue d'une Figurine d'une Unité sous son contrôle qui comprend une Figurine ayant cette Règle Spéciale (Coût : 3 Points de Réactions ; Cible : l'Unité dont le Déplacement déclenche la Réaction). Le Joueur Réactif fait alors une Attaque de Tir contre l'Unité Cible avec le profil Canons du Conqueror (24, 1, 10, 3, 3 — Barrage (2), Explosion (7\"), Brèche (5+), Assaut), dont le Jet de Touche est automatiquement raté ; une fois cette Attaque entièrement résolue, retrait des Pertes inclus, le Joueur Actif finit de résoudre le Déplacement de l'Unité Cible s'il y a lieu.",
  },

  /* --- Arsenal des Salamanders (XVIIIe Légion) : Vulkan, Escouade
     Pyroclaste, Escouade Terminator Pyrodracs (voir js/unites-data.js,
     unités réservées à cette Légion). --- */
  {
    nom: "Écaille de Drac",
    texte:
      "Équipement (+10 Points par Figurine) réservé à une Figurine de Sous-type État-major ou Champion ayant le Trait Salamanders : on fixe à 1 la Caractéristique de Dégâts des Blessures ayant le Trait Flammes, Plasma, Fusion ou Volkite allouées à une Figurine dotée d'Écaille de Drac.",
  },
  {
    nom: "Le Devoir Avant la Mort",
    texte:
      "Avantage Principal réservé à une Unité entièrement composée de Figurines ayant le Trait Salamanders et le Rôle Tactique Troupes occupant une Case Principale : ses Figurines gagnent la Règle Spéciale Insensible à la Douleur (6+).",
  },
  {
    nom: "Le Feu Inextinguible",
    texte:
      "Posture disponible tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi : le Joueur en Contrôle de cette Figurine ne peut appliquer aucun modificateur positif au Jet de Concentration à l'Étape 4 de l'Étape de Frappe. Cependant, si cette Figurine n'est pas réduite à 0 Point de Vie avant que les joueurs reprennent l'Étape 2 de la procédure de Défi ou qu'ils passent à l'Étape de Gloire, elle augmente de +D3 la Valeur de sa Caractéristique de Points de Vie Actuelle, jusqu'à concurrence de sa Caractéristique de Points de Vie de Base. Aucun Point de Vie regagné en vertu de cette Règle Spéciale n'affecte le nombre de PV que l'Adversaire a fait perdre pour la Résolution de Combat.",
  },
  {
    nom: "Sire des Salamanders",
    texte:
      "Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex ayant le même Trait de Faction que cette Figurine : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées et qu'au moins une Figurine de chacune des Unités qui occupent ces Cases a reçu comme amélioration une Arme Forgée, toutes les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont considérées comme des Cases Principales. En outre, jusqu'à la fin du premier Tour de Bataille, le Joueur en Contrôle peut ignorer tous les modificateurs négatifs aux Caractéristiques de Commandement, de Volonté, de Sang-froid et d'Intelligence de toutes les Figurines de la même Armée ayant le Trait Salamanders.",
  },

  {
    // Fulgrim, Primarque des Emperor's Children (IIIe Légion) : voir
    // js/unites-data.js.
    nom: "Sublime Spadassin",
    texte:
      "L'adresse à l'épée de Fulgrim était sublimée par sa vitesse et son agilité phénoménales, si bien que ses adversaires semblaient être de véritables lourdauds autour de qui il dansait, et dont il faisait couler le sang à chaque coup. En Défi, la Caractéristique d'Attaques de Fulgrim est modifiée si sa Caractéristique d'Initiative est supérieure à celle de son adversaire : tant qu'une Figurine ayant cette Règle Spéciale est en Défi, si son Joueur en Contrôle a l'Avantage en Défi, la Caractéristique d'Attaques de la Figurine ayant cette Règle Spéciale est modifiée de +1 pour chaque point dont sa Caractéristique d'Initiative de Base surpasse la Caractéristique d'Initiative de Base de son adversaire.",
  },
  {
    // Fulgrim, Primarque des Emperor's Children (IIIe Légion) : voir
    // js/unites-data.js. Condition de la Case Principale câblée dans
    // REGLES_SIRE_TROUPES, js/organigramme.js ; le bonus de Point de
    // Résolution de Combat, effet de pur combat sans incidence sur la
    // construction de liste, n'est pas modélisé.
    nom: "Sire des Emperor's Children",
    texte:
      "Fulgrim estimait qu'il était toujours important de maintenir son élan, et il luttait toujours en position de force. Ses fils s'efforçaient invariablement d'engager le combat avec l'adversaire avant qu'il ait la possibilité de préparer ses défenses. Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex qui ont le même Trait de Faction que la Figurine ayant cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités d'Escouade Tactique et/ou d'Escouade d'Assaut, on considère que les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont toutes des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, on confère la Règle Spéciale suivante à toutes les Figurines de la même Armée qui ont le Trait Emperor's Children : une Unité composée uniquement de Figurines qui ont le Trait Emperor's Children gagne +1 Point de Résolution de Combat bonus si toutes les Figurines de ladite Unité sont hors de la Zone de Déploiement du Joueur en Contrôle à la Sous-phase de Résolution. Si la Mission jouée ne définit pas de Zones de Déploiement, le Joueur en Contrôle gagne ce bonus quand ses Figurines sont à plus de 12\" de son Bord du Champ de Bataille, ou si aucun Bord du Champ de Bataille n'est précisé, d'un Bord du Champ de Bataille à choisir avant le Premier Tour.",
  },
  {
    // Fulgrim Transfiguré (IIIe Légion, Emperor's Children) : voir
    // js/unites-data.js. Exclusion mutuelle avec Fulgrim déjà modélisée
    // via excluAvec sur les deux Unités.
    nom: "Rejeton de la Corruption",
    texte:
      "Quand survint l'apothéose de Fulgrim, la perversion de sa Légion était déjà notoire chez ses alliés comme ennemis. On ne peut pas inclure Fulgrim Transfiguré dans la même Armée que Fulgrim.",
  },
  {
    // Fulgrim Transfiguré (IIIe Légion, Emperor's Children) : voir
    // js/unites-data.js.
    nom: "Avatar de la Perfection",
    texte:
      "De plus en plus favorisé par son dieu, Fulgrim en vint à dédaigner sa Légion pour se consacrer à sa quête de gloire personnelle, en cherchant à humilier quiconque était susceptible d'approcher son niveau de valeur martiale. On est obligé de déclarer un Défi pour Fulgrim Transfiguré, et il peut effectuer une Réaction Intervention Héroïque sans dépenser de Point de Réaction. À la Sous-phase de Défi du Joueur en Contrôle, si une Figurine ayant cette Règle Spéciale est éligible à ce qu'il déclare un Défi pour elle, ledit Joueur en Contrôle est tenu de le faire. De plus, si le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale déclare une Réaction Avancée Intervention Héroïque, et qu'à cette fin il choisit une telle Figurine, il n'a pas besoin de dépenser le moindre point de son Attribution de Réactions pour le faire.",
  },
  /* --- Arsenal des Emperor's Children (IIIe Légion) : Seigneur
     Commandant Eidolon, Capitaine Lucius, Escouade Terminator Phénix
     (voir js/unites-data.js, unités réservées à cette Légion). --- */
  {
    nom: "Hurleurs soniques",
    texte:
      "Équipement réservé aux Figurines ayant les Traits Emperor's Children et Renégat : quand une Unité qui comprend la moindre Figurine dotée de hurleurs soniques fait un Mouvement de Charge, l'Unité Cible de la Charge en question ne peut pas effectuer de Réactions avant que la Procédure de Charge soit terminée.",
  },
  {
    nom: "La Lame Exemplaire",
    texte:
      "Lucius profite davantage de la Posture Parangon d'Excellence : si une Figurine ayant cette Règle Spéciale adopte cette Posture, on ajoute un Modificateur de +4 au Jet de Concentration au lieu de +2.",
  },
  {
    nom: "Adresse Inégalée",
    texte:
      "Quand elle est Verrouillée en Combat, une Unité qui inclut au moins une Figurine ayant cette Règle Spéciale peut appliquer une Règle Spéciale de plus jusqu'à la fin de la Phase : à la fin de la Sous-phase de Charge, si elle est Verrouillée en Combat avec une ou plusieurs Unités ennemies, son Joueur en Contrôle peut choisir un des effets suivants — La Frappe Parfaite : jusqu'à la fin de cette Phase, la Caractéristique de Capacité de Combat de chaque Figurine de l'Unité ayant cette Règle Spéciale est considérée supérieure d'un point à la normale pour déterminer le résultat dont elle a besoin pour Toucher à l'Étape de Frappe de la Sous-phase de Défi ou à l'Étape Faire les Jets de Touche de l'Étape Résoudre un Rang d'Initiative (sans effet sur les Jets de Touche faits contre elle). La Garde Parfaite : jusqu'à la fin de cette Phase, la Caractéristique de Capacité de Combat de chaque Figurine de l'Unité ayant cette Règle Spéciale est considérée supérieure d'un point à la normale pour déterminer le résultat dont une Figurine adverse a besoin pour la Toucher à l'Étape de Frappe de la Sous-phase de Défi ou à l'Étape Faire les Jets de Touche de l'Étape Résoudre un Rang d'Initiative (sans effet sur les Jets de Touche faits pour ses propres attaques).",
  },

  /* --- Arsenal des Imperial Fists (VIIe Légion) : Rogal Dorn,
     Sigismund, Fafnir Rann, Evander Garrius, Camba Diaz, Alexis Polux,
     Frères Templiers, Escouade de Gardiens du Phalanx (voir
     js/unites-data.js, unités réservées à cette Légion). --- */
  {
    nom: "Sire des Imperial Fists",
    texte:
      "Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex ayant le même Trait de Faction que la Figurine qui a cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Escouades Tactiques et/ou des Escouades Brécheuses, toutes les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont considérées comme des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, toutes les Figurines de Type Infanterie qui ont le Trait Imperial Fists gagnent la Règle Spéciale Défenses Préparées : jusqu'à la fin du premier Tour de Bataille, toutes les Figurines de Type Infanterie de cette Armée qui ont le Trait Imperial Fists ont une Sauvegarde de Couvert de 5+ tant qu'elles se trouvent dans la Zone de Déploiement de leur Joueur en Contrôle.",
  },
  {
    nom: "Rempart de l'Imperium",
    texte:
      "Posture qui permet à Rogal Dorn de se battre sur la défensive. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Rempart de l'Imperium — tant que cette Posture est choisie, les Jets de Blessure faits contre la Figurine adoptant cette Posture qui donnent un résultat non modifié de 1, 2, 3 ou 4 sont toujours des échecs, quelle que soit la Caractéristique de Force d'une Touche et quelles que soient les Règles Spéciales qui fixent le Nombre Cible pour les Jets de Blessure.",
  },
  {
    nom: "Tueur de Rois",
    texte:
      "Le Joueur en Contrôle de Sigismund doit lancer un Défi si c'est possible, et il choisit quel adversaire le relève. À la Sous-phase de Défi du Joueur en Contrôle, si Sigismund est éligible, il doit être déclaré Protagoniste. S'il y a dans un Combat plus d'une Figurine qui doit être le Protagoniste sous le contrôle du Joueur Actif, celui-ci doit choisir Sigismund comme Protagoniste. De plus, quand le Joueur en Contrôle lance un Défi pour Sigismund (y compris au cours de la Réaction Avancée Intervention Héroïque), il peut choisir l'Antagoniste parmi les Figurines éligibles de l'Adversaire quelconque. Si, pour une raison quelconque, la Figurine ennemie choisie ne peut pas être l'Antagoniste, le Joueur en Contrôle de Sigismund gagne un nombre de Points de Résolution de Combat égal à la Caractéristique de Points de Vie de Base de la Figurine ennemie choisie qui n'est pas devenue l'Antagoniste, puis le Joueur en Contrôle de Sigismund peut choisir une autre Figurine éligible pour relever le Défi.",
  },
  {
    nom: "Champion de la Mort",
    texte:
      "Sigismund porte des attaques plus meurtrières quand cette Posture est choisie. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Champion de la Mort — si cette Posture est choisie, les attaques faites par cette Figurine à l'Étape de Frappe suivante ont la Règle Spéciale Touche Critique (5+).",
  },
  {
    nom: "Maître du Bouclier",
    texte:
      "Rann est réputé pour son talent singulier à combiner l'emploi de ses haches et d'un bouclier. Fafnir Rann ne subit pas de malus en Défi du fait qu'il porte un bouclier. Le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale ne subit pas le malus de -1 aux Jets de Concentration dû au fait que cette Figurine est de Sous-type Lourd.",
  },
  {
    nom: "L'Impôt du Bourreau",
    texte:
      "Aussi irrésistible en attaque qu'inflexible en défense, Rann est exceptionnellement agressif pour un membre de la VIIe Légion : même sur la défensive, l'ennemi n'est pas à l'abri du courroux vengeur de son assaut. Fafnir Rann peut subir un modificateur négatif au Jet de Concentration en échange d'attaques améliorées. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : L'Impôt du Bourreau — quand cette Posture est choisie, le Joueur en Contrôle doit jeter un Dé de plus à l'Étape de Concentration et défausser le résultat le plus élevé. Ses Attaques faites à l'Étape de Frappe suivante gagnent la Règle Spéciale Touche Critique (6+).",
  },
  {
    nom: "Les Atours du Tyran",
    texte:
      "Équipement réservé à Evander Garrius : l'armure Terminator Cataphractii dite des Atours du Tyran offre une des meilleures protections accessibles à un seigneur des Legiones Astartes, ses systèmes internes injectant directement des antalgiques dans le flux sanguin du porteur pour atténuer la souffrance que lui causent ses anciennes blessures. Evander Garrius gagne un Jet de Mitigation de Dégâts quand il est Engagé en Défi. Une Figurine ayant cette Règle Spéciale bénéficie de la Règle Spéciale Insensible à la Douleur (5+) contre les Blessures subies quand elle est Engagée en Défi.",
  },
  {
    nom: "La Ligne Intacte",
    texte:
      "Camba Diaz était un tel maître en guerre défensive qu'on disait que dès lors qu'il avait tracé une ligne par terre, aucun ennemi ne pouvait la franchir. Camba Diaz gagne des attaques supplémentaires quand il combat le dernier en Défi. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : La Ligne Intacte — quand cette Posture est choisie et que cette Figurine n'a pas l'Avantage en Défi, on modifie de +2 la Valeur de la Caractéristique d'Attaques de Camba Diaz.",
  },
  {
    nom: "Coup de Marteau",
    texte:
      "La carrure et la force de volonté de Polux étaient telles qu'il était capable de porter un unique coup écrasant de son gantelet énergétique aussi facilement et lestement que ses frères légionnaires portaient un coup d'épée. Alexis Polux peut faire une attaque alternative en Défi. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Coup de Marteau — tant que cette Posture est choisie, cette Figurine gagne le Profil d'Arme Coup de Marteau et ne peut pas choisir de faire des attaques avec une autre Arme à l'Étape de Frappe.",
  },
  {
    nom: "Commandant Spatial",
    texte:
      "Polux faisait montre d'une aptitude naturelle au combat spatial, et conduisit des formations d'abordage spécialisées dans l'Hérésie d'Horus. Si une Figurine ayant cette Règle Spéciale rejoint une Unité d'Escouade Brécheuse en Réserves, les Figurines de l'Unité en question gagnent la Règle Spéciale Frappe en Profondeur tant que cette Figurine fait partie de l'Unité. De plus, quand une Figurine ayant cette Règle Spéciale est déployée dans le cadre d'une Frappe en Profondeur, ladite Figurine et toutes les autres Figurines de la même Unité gagnent la Règle Spéciale Insensible à la Douleur (5+) jusqu'à la prochaine Sous-phase des Effets du Joueur en Contrôle.",
  },
  {
    nom: "Formation en Phalange",
    texte:
      "Si habiles et agressifs que soient ceux qui en formaient les rangs, c'était avec une discipline rigide et une détermination inflexible que les Gardiens du Phalanx accomplissaient leur devoir. Une Unité qui comprend au moins une Figurine ayant cette Règle Spéciale peut effectuer la Réaction Avancée Mur de Boucliers ! sans dépenser de Point d'Attribution de Réaction de son Joueur en Contrôle, en contrepartie de quoi elle subit des limitations : si aucun Point d'Attribution de Réaction n'est dépensé, l'Unité Réactive gagne le Statut Fixée une fois que la Réaction est résolue.",
  },
  {
    nom: "Assaut Templier",
    texte:
      "Quand les Templiers des Serments de la Légion vont en guerre, rien ne saurait les arrêter : les Templiers frappent avec la force cinglante d'une lame de fond d'armure énergétique, une tactique guère subtile mais dont la méthode irrépressible a maintes fois prouvé son efficacité. Les Frères Templiers lancent l'assaut plus efficacement quand ils chargent après avoir Débarqué. À la Phase d'Assaut de n'importe quel Tour de Joueur auquel elles ont Débarqué d'un Véhicule d'Assaut, les Figurines ayant cette Règle Spéciale peuvent ajouter +2\" à leur Mouvement de Positionnement. Ce modificateur ne s'applique pas si l'Unité a été forcée d'effectuer un Débarquement d'Urgence au même Tour.",
  },

  /* --- Arsenal des Ultramarines (XIIIe Légion) : Roboute Guilliman,
     Remus Ventanus, Escouade de Suzerains Invictarus, Escouade de
     Brécheurs Prétoriens (voir js/unites-data.js, unités réservées à
     cette Légion). --- */
  {
    nom: "Bouclier d'Abordage Modèle Argyrum",
    texte:
      "Confère une Sauvegarde Invulnérable de 5+, qui devient une Sauvegarde Invulnérable de 4+ contre les Blessures infligées par des Armes de Mêlée. Confère également le Trait Bouclier et le Sous-type Lourd.",
  },
  {
    nom: "Icône de Calth",
    texte:
      "Équipement de Remus Ventanus : on modifie de +1 l'Effectif Tactique des Figurines qui ont le Trait Ultramarines d'une Unité incluant au moins une Figurine dotée d'une icône de Calth.",
  },
  {
    nom: "Interconnexion Vox",
    texte:
      "Équipement de Remus Ventanus qui améliore les Jets de Réserves du Joueur en Contrôle. Tant qu'une Figurine dotée d'une interconnexion vox se trouve sur le Champ de Bataille, le Joueur en Contrôle peut ajouter +1 au résultat de ses Jets de Réserves, y compris pour les Réserves Aériennes.",
  },
  {
    nom: "Bretteur Réfléchi",
    texte:
      "Même s'il n'est pas le plus renommé des bretteurs de l'Imperium, Roboute Guilliman ne compte ni sur la force brute ni sur la rapidité d'exécution, mais sur les renseignements collectés pour étudier son adversaire et exploiter ses faiblesses. Guilliman gagne un bonus au Jet de Concentration selon le numéro du Tour de Bataille en cours. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Bretteur Réfléchi — si cette Posture est choisie, le Joueur en Contrôle de cette Figurine gagne un modificateur positif au Jet de Concentration égal au numéro du Tour de Bataille en cours, jusqu'à un maximum de +4.",
  },
  {
    nom: "Sire des Ultramarines",
    texte:
      "Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex ayant le même Trait de Faction que la Figurine qui a cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par au moins deux Unités d'Escouade d'Assaut et au moins deux Unités d'Escouade Tactique, toutes les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont considérées comme des Cases Principales. En outre, jusqu'à la fin du premier Tour de Bataille, toutes les Figurines de Type Infanterie de cette Armée qui ont le Trait Ultramarines peuvent Contrôler et Contester des Objectifs même si elles sont sujettes à un Statut Tactique.",
  },
  {
    nom: "Seigneurs d'Ultramar",
    texte:
      "Les Suzerains jouissent déjà d'une indiscutable autorité parmi les rangs subalternes de la Légion, non par la force ou la crainte qu'ils inspirent, mais par respect et admiration. Les Figurines amies à portée peuvent utiliser les Caractéristiques de cette Figurine pour s'ôter un Statut Tactique. À la Sous-phase des Statuts, pour toute Unité amie n'incluant aucune Figurine de Type Véhicule et dont au moins une Figurine se trouve à 12 pouces d'une Figurine ayant cette Règle Spéciale et n'étant elle-même pas sujette à un Statut Tactique, on peut utiliser la Caractéristique non modifiée de la Figurine ayant cette Règle Spéciale pour les Tests visant à retirer des Statuts Tactiques à l'Unité en question.",
  },

  /* --- Arsenal des Dark Angels (Ire Légion) : Lion El'Jonson, Corswain,
     Marduk Sedras, Détachement de Compagnons de la Deathwing,
     Interemptors de la Dreadwing, Cenobium de Chevaliers du Cercle
     Intérieur (voir js/unites-data.js, unités réservées à cette
     Légion). --- */
  {
    nom: "Le Courroux du Lion",
    texte:
      "Quand le Lion partait au combat, rares étaient les adversaires dignes de périr de sa main, et seuls ceux qui se montrent d'une virulence à la hauteur de son hostilité sont témoins du véritable courroux du Premier Primarque. Le Lion gagne un bonus au Jet de Concentration quand il est blessé. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, s'il lui reste 2 Points de Vie ou moins, son Joueur en Contrôle peut choisir cette Posture : Le Courroux du Lion — si cette Posture est choisie, le Joueur en Contrôle de cette Figurine ajoute un modificateur de +2 au Jet de Concentration, et ne subit pas le modificateur de -1 par point de différence entre la Caractéristique de Points de Vie de base de cette Figurine et sa Caractéristique de Points de Vie actuelle.",
  },
  {
    nom: "Sire des Dark Angels",
    texte:
      "Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex ayant le même Trait de Faction que la Figurine qui a cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par au moins une Unité d'Escouade d'Assaut, une Unité d'Escouade Tactique et une Unité d'Escouade Brécheuse, toutes les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont considérées comme des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, toutes les Unités d'Escadron de Motards et toutes les Unités d'Escadron de Motojets Scimitar de la même Armée gagnent la Règle Spéciale suivante : quand le Joueur en Contrôle fait un Jet de Réserves pour une Unité qui a le Trait Dark Angels, une Unité d'Escadron de Motards ou une Unité d'Escadron de Motojets Scimitar composée uniquement de Figurines qui ont le Trait Dark Angels, ce Jet est modifié de +1.",
  },
  {
    nom: "Grenades à Stase",
    texte:
      "Reliques de l'Antique Nuit, les grenades à stase étaient impossibles à reproduire pour les Techmarines de la Première Légion et n'étaient disponibles qu'en petites quantités, pour les cas les plus désespérés ; le Lion pouvait néanmoins les déployer sans restriction. Les grenades à stase réduisent l'Initiative en Combat des ennemis. Une fois par Bataille, la première fois qu'une Charge réussit contre une Figurine dotée de grenades à stase et l'Unité qu'elle a rejointe, l'Initiative en Combat de toutes les Figurines de l'Unité Assaillante est modifiée de -2 pour la durée de la Phase d'Assaut en cours. Ce modificateur n'affecte pas les Figurines de l'Unité Assaillante engagées en Défi.",
  },
  {
    nom: "Armure de la Forêt",
    texte:
      "Armure d'artificier ouvragée dans l'acier de Terra au cœur des forêts de Caliban de la main du Lion en personne, l'Armure de la Forêt réduit les Dégâts des blessures subies en Défi. Quand une Figurine ayant cette Règle Spéciale est Engagée en Défi, on réduit de 1 la Caractéristique de Dégâts de toute Blessure infligée à cette Figurine, jusqu'à un minimum de 1.",
  },
  {
    nom: "Ancien de la Guerre",
    texte:
      "Marduk Sedras combat pour sa Légion depuis plus de deux siècles, un des plus longs services chez les Space Marines ; il s'est battu en présence de tous les Primarques et a observé les autres Légions dans mille et une zones de guerre. Tant que Marduk Sedras fait partie d'une Unité composée uniquement de Figurines qui ont le Trait Dark Angels, toutes les Figurines de ladite Unité gagnent la Règle Spéciale Haine (Renégats).",
  },
  {
    nom: "Compagnons",
    texte:
      "Les Détachements de Compagnons vouent leur vie à ceux qu'ils protègent, et sont prêts au sacrifice suprême pour garantir leur survie sur le champ de bataille. Tant qu'une Figurine qui a le Trait Dark Angels et de Type Parangon ou de Sous-type État-major fait partie d'une Unité incluant au moins une Figurine ayant cette Règle Spéciale, on ne peut pas allouer à cette Figurine de Blessures de Précision infligées par une Attaque de Tir.",
  },
  {
    nom: "Égide Modèle Cytheron",
    texte:
      "Création de la ville disparue de Cytheron sur Mercure, cet appareil dérive des champs de force qui défiaient autrefois l'ardeur de Sol lui-même. Une Figurine dotée d'une égide modèle Cytheron a une Sauvegarde Invulnérable de 5+ et gagne le Trait Bouclier. De plus, le Joueur en Contrôle d'une Unité qui inclut des Figurines dotées d'une égide modèle Cytheron peut déclarer la Réaction Avancée Mur de Boucliers ! pour cette Unité — il s'agit d'une exception aux Règles normales de cette Réaction Avancée.",
  },
  {
    nom: "Parangons de l'Ordre",
    texte:
      "Au sein de la Première Légion coexistent d'innombrables Ordres, chacun voué à un credo guerrier distinct. Quand une Unité incluant au moins une Figurine ayant cette Règle Spéciale est sélectionnée dans un Détachement au cours de la Sélection d'Armée, on doit sélectionner une seule option des Ordres de l'Hekatonystika pour toutes les Figurines de cette Unité.",
  },
  {
    nom: "Augures de Faiblesse",
    texte:
      "Ordre de l'Hekatonystika : quand elles font des attaques ciblant une Unité qui inclut une Figurine de Type Véhicule, les Figurines ayant la Règle Spéciale Parangons de l'Ordre gagnent la Règle Spéciale Fléau des Blindages.",
  },
  {
    nom: "Icônes de Résolution",
    texte:
      "Ordre de l'Hekatonystika : quand elles font partie d'une Unité Chargée avec succès par une Unité ennemie, les Figurines ayant la Règle Spéciale Parangons de l'Ordre fixent leur Caractéristique de Commandement à 10 pour la durée de la Phase d'Assaut en cours.",
  },
  {
    nom: "Tueurs de Rois",
    texte:
      "Ordre de l'Hekatonystika : tant qu'elles font partie d'une Unité Verrouillée en Combat avec une Unité ennemie incluant au moins une Figurine qui a une Caractéristique de Capacité de Combat de 6 ou plus, on peut fixer à 1 la Caractéristique d'Attaques des Figurines ayant la Règle Spéciale Parangons de l'Ordre. Si on utilise cette option, les espadons terraniques de ces Figurines gagnent la Règle Spéciale Touche Critique (6+) jusqu'à la fin du Combat.",
  },
  {
    nom: "Chasseurs de Bêtes",
    texte:
      "Ordre de l'Hekatonystika : tant qu'elles font partie d'une Unité Verrouillée en Combat avec une Unité ennemie incluant au moins une Figurine qui a une Caractéristique d'Endurance de 6 ou plus, on modifie de +1 la Caractéristique de Dégâts des Blessures infligées par les Figurines ayant la Règle Spéciale Parangons de l'Ordre.",
  },
  {
    nom: "Faucheurs d'Osts",
    texte:
      "Ordre de l'Hekatonystika : tant qu'elles font partie d'une Unité Verrouillée en Combat avec une ou plusieurs Unités ennemies qui lui sont supérieures en nombre, toutes les Figurines de cette Unité ayant la Règle Spéciale Parangons de l'Ordre modifient de +1 leur Caractéristique d'Attaques.",
  },
  {
    nom: "Briseurs de Sorciers",
    texte:
      "Ordre de l'Hekatonystika : tant qu'elles font partie d'une Unité Verrouillée en Combat avec une Unité ennemie incluant au moins une Figurine de Sous-type Maléfique ou qui a le Trait Psyker, on modifie de +1 les Jets de Touche et de Blessure faits pour les Figurines ayant la Règle Spéciale Parangons de l'Ordre qui sont impliquées dans ce Combat.",
  },

  /* --- Arsenal des Space Wolves (VIe Légion) : Leman Russ, Hvarl
     Lamerouge, Geigor Main Terrible, Frères Loups de Russ, Meute de
     Tueurs Gris, Meute de Mort-jurés, Escouade Terminator de Gardes
     Loups Varagyr (voir js/unites-data.js, unités réservées à cette
     Légion). --- */
  {
    nom: "Bombes à Stase de Classe Ymira",
    texte:
      "Reliques d'une campagne génocidaire si terrible que seuls le Roi Loup et son cercle intérieur de prêtres ont le droit de s'en souvenir autrement qu'en cauchemar, ces armes dégradent le cours du temps quand elles explosent. Les bombes à stase de classe Ymira obligent le Joueur Adverse à conserver le résultat le plus bas quand il fait un Jet de Charge. Quand l'Unité Cible d'un Mouvement de Charge ennemi n'est pas déjà Verrouillée en Combat et inclut au moins une Figurine dotée de bombes à stase de classe Ymira, tout Jet de Charge se fait en jetant 2D6 et en défaussant le résultat le plus élevé, au lieu de défausser le résultat le plus faible.",
  },
  {
    nom: "Les Songes du Loup Funeste",
    texte:
      "Les seules émotions que les Mort-jurés peuvent encore ressentir sont celles de la tuerie et de la mort qui les guette. Les Mort-jurés font une ultime attaque avant d'être Retirés comme Pertes. Au Rang d'Initiative 1 de tout Combat qui implique au moins une Figurine ayant cette Règle Spéciale, le Joueur en Contrôle peut faire une attaque bonus pour chaque Figurine ayant cette Règle Spéciale qui a été Retirée comme Perte à un quelconque Rang d'Initiative précédent du Combat en cours. Ces attaques peuvent cibler n'importe quelle Unité impliquée dans ce Combat, et se font selon le profil de Frappe d'agonie.",
  },
  {
    nom: "Fléau des Seigneurs",
    texte:
      "Les Varagyr aiment prouver leur supériorité sur les champions ennemis, et cherchent à glorifier leur seigneur en lui ramenant des trophées macabres, dans l'espoir que les scaldes chanteront leur saga. Les Varagyr gagnent un bonus à leur Résultat de Combat si le Thegn survit à un Défi. À l'Étape de Gloire d'un Défi qui implique une Figurine de Thegn ayant cette Règle Spéciale, si cette Figurine n'a pas été Retirée comme Perte lors de ce Défi, pour ce Combat le Joueur en Contrôle gagne à la Sous-phase de Résolution suivante un nombre de Points de Résolution de Combat égal au nombre de Figurines de Varagyr de la même Unité, jusqu'à un maximum de +4.",
  },
  {
    nom: "Frères Loups de Russ",
    texte:
      "Au combat, Leman Russ est parfois accompagné par deux énormes loups du Primarque, que la légende dit être ses frères de portée : ils se tenaient déjà à ses côtés quand, encore à l'état sauvage, il arpentait les désolations de Fenris. Aucune autre Figurine que Leman Russ ne peut rejoindre une Unité qui inclut des Figurines ayant cette Règle Spéciale.",
  },
  {
    nom: "Preneur de Têtes",
    texte:
      "Hvarl n'aimait qu'une chose au combat, la mort de l'ennemi ; il se moquait de la stratégie, de la subtilité du déploiement ou de la manœuvre, et préférait se rapprocher aussi vite que possible de ses ennemis. Cette Posture empêche l'Adversaire de gagner un bonus de Soutien Extérieur au Jet de Concentration. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Preneur de Têtes — si cette Posture est choisie, l'Adversaire n'a pas droit à un bonus de Soutien Extérieur à l'Étape de Concentration.",
  },
  {
    nom: "Hurlement du Loup Funeste",
    texte:
      "Au combat, Russ n'était pas seulement un guerrier, mais un véritable catalyseur de fureur, de rage et de violence, investi du pouvoir du Loup Funeste, prompt à déchaîner un assaut en règle contre quiconque osait se dresser contre lui. Une fois par Bataille, tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Hurlement du Loup Funeste — une fois que cette Posture est choisie et jusqu'à ce qu'elle cesse de faire effet, on ne peut choisir aucune autre Posture pour cette Figurine. Quand cette Posture est choisie, le Joueur en Contrôle de cette Figurine gagne un bonus de +5 au Jet de Concentration suivant et aux Jets de Concentration consécutifs au cours du Défi, jusqu'à ce que cette Figurine ne parvienne pas à infliger une Blessure Non Sauvegardée à l'Étape de Frappe. Dès lors, les effets de cette Posture prennent fin, et le Joueur en Contrôle ne peut plus la choisir de tout le Défi en cours.",
  },
  {
    nom: "Sire des Space Wolves",
    texte:
      "Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex ayant le même Trait de Faction que la Figurine qui a cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités de Meute de Tueurs Gris, toutes les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont considérées comme des Cases Principales. En outre, jusqu'à la fin du premier Tour de Bataille, toutes les Figurines de Type Infanterie de cette Armée qui ont le Trait Space Wolves gagnent la Règle Spéciale Mouvement à Couvert.",
  },

  /* --- Arsenal des Iron Hands (Xe Légion) : Ferrus Manus, Shadrak
     Meduson, Révérend de Fer, Escouade Terminator Gorgone, Escouade
     d'Immortels de Medusa (voir js/unites-data.js, unités réservées à
     cette Légion). --- */
  {
    nom: "Armure Terminator Modèle Gorgone",
    texte:
      "Les Sauvegardes d'Armure et Invulnérables réussies peuvent imposer des Statuts Tactiques aux Figurines ennemies. À la fin de l'Étape 4 de la Phase d'Assaut, si la moindre Figurine en armure Terminator modèle Gorgone a réussi au moins un jet de Sauvegarde d'Armure ou de Sauvegarde Invulnérable contre des Blessures causées par des Attaques de Tir ou de Mêlée à la même Phase d'Assaut, l'Unité qui a infligé ces Blessures doit faire un Test de Sang-froid. Si ce Test est raté, l'Unité gagne le Statut Neutralisée.",
  },
  {
    nom: "Seigneur des Automates",
    texte:
      "Nombre de Révérends de Fer étaient initiés aux secrets de la Legio Cybernetica, et accompagnaient même les automates de combat honorés par la Légion sur le champ de bataille, qui agissaient alors comme une extension de sa volonté. Cette Règle Spéciale permet à un Révérend de Fer d'être accompagné d'une Unité d'Automates de Combat : quand une Figurine ayant cette Règle Spéciale est incluse dans un Détachement, on ajoute à ce dernier une Case d'Organigramme de Force additionnelle, qui ne peut être occupée que par une Unité de Manipule d'Automates de Combat Castellax ; celle-ci remplace alors son Trait Cybernetica par Automates Liés et peut rejoindre le Détachement bien qu'elle n'ait pas le même Trait de Faction que ses autres Unités. De plus, une Figurine ayant cette Règle Spéciale peut rejoindre une Unité amie de Type Automate sans réduire la Valeur de ses Caractéristiques de Commandement et de Sang-froid.",
  },
  {
    // Liber Hereticus, p. 37 (Praevius). Case additionnelle modélisée
    // dans js/organigramme.js (REGLES_CASE_ADDITIONNELLE).
    nom: "Maître des Automates",
    texte:
      "Le Praevius part au combat escorté d'automates imposants qui constituent de redoutables gardes du corps. Sur le champ de bataille le Praevius peut exercer un contrôle plus direct sur leurs actions, et diriger leur effroyable puissance de feu d'un seul geste. Cette Règle Spéciale permet à un Praevius d'être accompagné d'une Unité d'Automates de Combat. Quand une Figurine ayant cette Règle Spéciale est incluse dans un Détachement, on ajoute à ce dernier une Case d'Organigramme de Force additionnelle. On ne peut occuper cette Case qu'avec une Unité de Manipule de Combat Castellax ou de Manipule Castellax Destructor sélectionnée dans le Liber Mechanicum. Quand on inclut une telle Unité ainsi, on remplace son Trait Cybernetica par « Automates Liés », et on peut inclure cette Unité bien qu'elle n'ait pas le même Trait de Faction que les autres Unités du Détachement. De plus, une Figurine ayant cette Règle Spéciale peut rejoindre une Unité amie qui comprend des Figurines de Type Automate. Si une Figurine ayant cette Règle Spéciale rejoint une Unité de Type Automate, on ne réduit pas les Caractéristiques de Commandement et de Sang-froid des Figurines de cette Unité à cause de cela, mais d'autres Règles peuvent les modifier normalement.",
  },
  {
    nom: "Trempé par la Guerre",
    texte:
      "La guerre est le creuset dans lequel la Gorgone fut forgée, car rien d'autre ne pouvait engendrer la force et la résistance que Ferrus Manus exigeait de ses guerriers. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Trempé par la Guerre — quand cette Posture est choisie, la Caractéristique d'Endurance de cette Figurine est fixée à 8 pour la durée de l'Étape de Frappe suivante.",
  },
  {
    nom: "Sire des Iron Hands",
    texte:
      "Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex ayant le même Trait de Faction que la Figurine qui a cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Escouades Tactiques et/ou des Escouades Brécheuses, toutes les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont considérées comme des Cases Principales. En outre, jusqu'à la fin du premier Tour de Bataille, toutes les Figurines de Type Infanterie de cette Armée qui ont le Trait Iron Hands ont la Règle Spéciale Insensible à la Douleur (6+).",
  },

  /* --- Arsenal des Raven Guard (XIXe Légion) : Escouade de Mor
     Deythan, Escouade de Furies Noires, Escouade de Terminator
     Deliverers (voir js/unites-data.js, unités réservées à cette
     Légion). --- */
  {
    nom: "La Honte de Corax",
    texte:
      "En symbole de l'héritage cruel et brutal que Corax hérita en prenant le contrôle de la Raven Guard, les Deliverers ont longtemps été exilés de toute position d'honneur au sein de leur propre Légion. Les Figurines dotées de cette Règle Spéciale subissent des restrictions au sein d'une Armée comprenant Corvus Corax : une Unité qui compte au moins une Figurine dotée de cette Règle Spéciale ne peut pas être rejointe par une Figurine de Corvus Corax. De plus, les Jets de Réserves faits pour une Unité qui compte au moins une Figurine dotée de cette Règle Spéciale sont modifiés de -1 pendant toute Sous-phase de Réserves au cours de laquelle une Figurine de Corvus Corax amie était elle aussi en Réserves au début de cette Sous-phase.",
  },

  /* --- ÉQUIPEMENT GÉNÉRIQUE (p. 313-315) : objets de wargear qui
     confèrent une Règle Spéciale plutôt qu'un profil d'Arme (voir
     js/armes-data.js pour les armes proprement dites). Transcrit
     depuis le glossaire d'Équipement du livre de règles ; utilisé par
     de nombreuses unités à travers tout js/unites-data.js. La ligne
     "Équipement" de la fiche récap (construireFiche, js/unites.js)
     habille chaque entrée reconnue d'une info-bulle reprenant sa
     définition, exactement comme "Règles spéciales" et "Traits". --- */
  {
    nom: "Étendard de Compagnie",
    texte:
      "Donne un bonus à la Résolution de Combat. Quand on résout un Combat à la Sous-phase de Résolution de la Phase d'Assaut, on marque 1 Point de Résolution de Combat pour chaque Unité impliquée dans ce Combat dont au moins une Figurine porte un étendard de Compagnie. De plus, une Figurine qui a un étendard de Compagnie compte comme 5 Figurines supplémentaires pour ce qui est du Soutien Extérieur en Défi.",
  },
  {
    nom: "Étendard de Légion",
    texte:
      "Donne un bonus à la Résolution de Combat. Quand on résout un Combat à la Sous-phase de Résolution de la Phase d'Assaut, on marque 2 Points de Résolution de Combat pour chaque Unité impliquée dans ce Combat dont au moins une Figurine porte un étendard de Légion. De plus, une Figurine qui a un étendard de Légion compte comme 6 Figurines supplémentaires pour ce qui est du Soutien Extérieur en Défi.",
  },
  {
    nom: "Vexillum",
    texte:
      "Donne un bonus à la Résolution de Combat. Quand on résout un Combat à la Sous-phase de Résolution de la Phase d'Assaut, on marque 1 Point de Résolution de Combat pour chaque Unité impliquée dans ce Combat dont au moins une Figurine porte un vexillum.",
  },
  {
    nom: "Lame de Bulldozer",
    texte:
      "Permet aux Figurines d'ignorer le malus au Mouvement du Terrain Difficile. Si le Joueur en Contrôle fait entrer dans une quelconque zone de Terrain Difficile une Figurine dotée d'une lame de bulldozer, l'Unité concernée est dispensée d'appliquer un modificateur à son déplacement à cette Phase.",
  },
  {
    nom: "Narthecium",
    texte:
      "Permet de faire des Jets de Rétablissement à la Sous-phase de Moral. Si une Unité incluant la moindre Figurine dotée d'un narthecium n'est pas Verrouillée en Combat, avant que le Joueur en Contrôle fasse un Test de Caractéristique pour ladite Unité à la Sous-phase de Moral, il peut faire un Jet de Rétablissement pour l'Unité. Si ce Jet de Rétablissement est réussi, le Joueur peut soustraire -2 au résultat du Test de Caractéristique. On ne peut faire ainsi qu'un seul Jet de Rétablissement par Unité à chaque Sous-phase de Moral.",
  },
  {
    nom: "Nuncio-vox",
    texte:
      "Permet aux Unités de retirer des Statuts Tactiques à la Phase de Début. Si une Unité inclut au moins une Figurine dotée d'un nuncio-vox, et s'il y a sur le Champ de Bataille au moins une Figurine de Sous-type État-major, le Joueur en Contrôle peut activer le nuncio-vox à la Phase de Début de son Tour en tant que Joueur Actif. Quand le nuncio-vox est activé, le Joueur en Contrôle peut faire un Test pour retirer un seul Statut Tactique à toutes les Figurines de l'Unité dotée du nuncio-vox. On fait ce Test sous la Caractéristique de Sang-froid (sauf pour tenter de retirer le Statut En Déroute, auquel cas c'est le Commandement) de n'importe quelle Figurine amie de Sous-type État-major sur le Champ de Bataille au choix du Joueur en Contrôle. Un nuncio-vox ne peut être activé qu'une fois par Tour, et chaque Figurine amie de Sous-type État-major ne peut servir à utiliser cette Règle Spéciale qu'une fois par Phase de Début.",
  },
  {
    nom: "Projecteurs",
    texte:
      "Permettent aux attaques d'ignorer les Jets de Mitigation de Dégâts de Dissimulation. On augmente de +1 (jusqu'à un maximum de 6+) le Nombre Cible de tous les Jets de Mitigation de Dégâts de Dissimulation consécutifs aux Blessures, Touches Pénétrantes ou Touches Superficielles infligées par les Attaques de Tir faites par une Figurine dotée de projecteurs qui a Ligne de Vue vers l'Unité Cible. Réciproquement, une Figurine dotée de projecteurs ne peut pas tenter de Jets de Mitigation de Dégâts de Dissimulation pour annuler les Blessures, Touches Pénétrantes ou Touches Superficielles en question.",
  },
  {
    nom: "Scanner augure",
    texte:
      "Permettent aux attaques d'ignorer les Jets de Mitigation de Dégâts de Dissimulation. Quand une Attaque de Tir faite par une Unité incluant la moindre Figurine dotée d'un scanner augure inflige des Touches (à l'exclusion des Touches d'attaques au Jugé), on ne peut pas tenter de Jets de Mitigation de Dégâts de Dissimulation contre les Touches en question.",
  },
  {
    nom: "Servobras",
    texte:
      "Restaure davantage de Points de Vie ou de Coque quand la Figurine utilise la Règle Spéciale Guerrier-artisan (X). Chaque fois que le Joueur en Contrôle d'une Figurine dotée d'un servobras choisit l'option Réparer quand il active la Règle Spéciale Guerrier-artisan (X) pour cette Figurine, le nombre de Points de Coque ou de Points de Vie que gagne la Figurine Cible augmente de +1.",
  },
  {
    // Arsenal des Taghmata du Mechanicum (Liber Mechanicum), non
    // transcrit ailleurs sur ce site.
    nom: "Panoplie machinator",
    texte:
      "Permet d'utiliser deux fois la Règle Spéciale Guerrier-artisan (X) au même Tour. Chaque fois que le Joueur en Contrôle d'une Figurine dotée d'une panoplie machinator choisit d'utiliser la Règle Spéciale Guerrier-artisan (X), il peut l'utiliser deux fois, sur la même Unité Cible ou sur deux Unités Cibles différentes, avec des effets éventuellement différents (toutes les cibles doivent être valides).",
  },
  {
    nom: "Relais Vox d'État-major",
    texte:
      "Confère un bonus aux Jets de Réserves et peut servir à accorder d'autres bénéfices. Tant qu'une Figurine dotée d'un relais vox d'état-major se trouve sur le Champ de Bataille, avant de faire un Jet de Réserves pour une Unité en Réserves, le Joueur en Contrôle peut faire activer ce relais vox d'état-major par la Figurine : s'il le fait, il peut modifier de +1 le résultat du Jet de Réserves (un seul relais vox d'état-major activable par Jet de Réserves). De plus, à la Sous-phase des Effets de la Phase de Début, le Joueur en Contrôle d'une Figurine dotée d'un relais vox d'état-major peut faire un Test d'Intelligence pour ladite Figurine (Caractéristique d'Intelligence de 8 si elle est de Type Véhicule). Si ce Test est réussi, il peut choisir une Unité amie composée uniquement de Figurines avec le même Trait de Faction que la Figurine dotée du relais vox d'état-major, et lui donner jusqu'à la fin de ce Tour soit la Règle Spéciale Ligne (1) (perdant Avant-garde (X) si elle la possédait), soit Avant-garde (1) (perdant Ligne (X) si elle la possédait).",
  },
  {
    nom: "Bouclier d'Abordage",
    texte:
      "Confère une Sauvegarde Invulnérable de 5+, le Trait Bouclier et le Sous-type Lourd. Une Figurine avec bouclier d'abordage gagne une Sauvegarde Invulnérable de 5+. De plus, elle gagne le Trait Bouclier et le Sous-type Lourd.",
  },
  {
    nom: "Bouclier de Combat",
    texte:
      "Confère une Sauvegarde Invulnérable de 5+ et un bonus aux Jets de Concentration. Une Figurine avec bouclier de combat a une Sauvegarde Invulnérable de 5+ contre les attaques faites avec des Armes de Mêlée. De plus, une Figurine avec bouclier de combat gagne un modificateur de +1 aux Jets de Concentration qu'on fait pour elle.",
  },
  {
    nom: "Champ de Diffraction Thermique",
    texte:
      "Atténue les Dégâts qu'infligent les Armes ayant certains Traits. Une Figurine dotée d'un champ de diffraction thermique réduit de -1 la Force de toutes les Touches qui lui sont infligées par les Armes ayant le Trait Laser, Plasma, Fusion ou Flammes. De plus, quand une Figurine dotée d'un champ de diffraction thermique génère un Groupe d'Incidents en vertu de la Règle Spéciale Surcharge (X), la Règle Spéciale Brèche (X) de ces Touches ne prend effet que sur un résultat de Jet de Blessure de 6+, quelle que soit la valeur de X.",
  },
  {
    nom: "Cognis-signum",
    texte:
      "Permet de porter des attaques plus précises avec les Armes de Barrage. Au lieu de faire une Attaque de Tir avec une Figurine dotée d'un cognis-signum, le Joueur en Contrôle peut faire un Test d'Intelligence. Si le Test est réussi, il peut choisir une seule Unité ennemie en Ligne de Vue de la Figurine dotée d'un cognis-signum : la prochaine fois à la Phase de Tir en cours que l'Unité ennemie choisie est ciblée par une Attaque de Tir incluant au moins une Arme ayant la Règle Spéciale Barrage (X), le Joueur en Contrôle peut faire normalement les Jets de Touche pour ces attaques, en ignorant les limitations de la Règle Spéciale Barrage (X) si l'Unité qui fait l'Attaque de Tir n'a pas de Ligne de Vue vers l'Unité Cible. Si le Test est raté, le cognis-signum n'a aucun effet à ce tour.",
  },
  {
    nom: "Contrôleur de Cortex",
    texte:
      "Permet aux Automates d'effectuer des Réactions. Une Unité incluant la moindre Figurine de Type Automate peut ignorer la restriction sur les Réactions à laquelle le Type Automate est soumis, tant qu'elle inclut au moins une Figurine dotée d'un contrôleur de cortex.",
  },
  {
    nom: "Cyber-familier",
    texte:
      "Donne un bonus aux Tests d'Intelligence. Le Joueur en Contrôle d'une Figurine dotée d'un cyber-familier peut modifier de -2 le résultat des Tests d'Intelligence faits pour ladite Figurine.",
  },

  /* --- Arsenal des Emperor's Children (IIIe Légion) : équipement et
     Règle Spéciale d'Unité (voir js/unites-data.js, unités réservées à
     cette Légion — Seigneur Commandant Eidolon, Capitaine Lucius,
     Escouade Terminator Phénix, Escouade de Lames Palatines, Escouade
     Kakophoni). --- */
  {
    nom: "Hurleurs Soniques",
    texte:
      "Amplifiant les cris et grognements du porteur en déflagrations dissonantes, ces armes étourdissent les combattants ennemis au moyen d'ondes à haute fréquence, ce qui en fait des proies faciles. Quand une Unité qui comprend la moindre Figurine dotée de hurleurs soniques fait un Mouvement de Charge, l'Unité Cible de la Charge en question ne peut pas effectuer de Réactions avant que la Procédure de Charge soit terminée.",
  },
  {
    nom: "Adresse Inégalée",
    texte:
      "Quand elle est Verrouillée en Combat, l'Unité peut appliquer une Règle Spéciale de plus jusqu'à la fin de la Phase. À la fin de la Sous-phase de Charge, si l'Unité est Verrouillée en Combat avec une ou plusieurs Unités ennemies, son Joueur en Contrôle peut choisir un des effets suivants, jusqu'à la fin de la Phase : La Frappe Parfaite — la Capacité de Combat de chaque Figurine de l'Unité ayant cette Règle Spéciale est considérée supérieure d'un point à la normale pour déterminer le résultat dont elle a besoin pour Toucher un adversaire (à l'Étape de Frappe de la Sous-phase de Défi ou à l'Étape Faire les Jets de Touche de l'Étape Résoudre un Rang d'Initiative), sans modifier les Jets de Touche faits par les Figurines adverses contre elle. La Garde Parfaite — inversement, la Capacité de Combat de chaque Figurine de l'Unité ayant cette Règle Spéciale est considérée supérieure d'un point à la normale pour déterminer le résultat dont une Figurine adverse a besoin pour la Toucher, sans modifier les Jets de Touche faits par l'Unité pour ses propres attaques.",
  },

  /* --- Types et Sous-types de Figurine (indiqués entre parenthèses
     après le Type sur chaque profil, ex. « Infanterie (Sergent,
     Lourd) ») : consultées comme des Règles Spéciales ordinaires par
     trouverDefinitionRegle (voir js/main.js), ce qui leur donne une
     info-bulle partout où un Type ou Sous-type de Figurine est cité —
     notamment la ligne « Type » de la fiche récap (js/unites.js) —
     sans nécessiter de page dédiée. Lourd, Léger et Marcheur déjà
     présents ci-dessus (Sous-types les plus fréquemment cités comme
     Règle Spéciale à part entière) ; les Types de Base (Infanterie,
     Cavalerie) et les autres Sous-types les complètent ici. --- */
  {
    nom: "Infanterie",
    texte:
      "Type le plus courant : utilise les Règles de Base sans aucun bonus ni malus. Une Figurine de Type Infanterie peut Embarquer à bord d'une Figurine de Sous-type Transport et en Débarquer.",
  },
  {
    nom: "Cavalerie",
    texte:
      "Lors d'un Mouvement de Retraite, une Figurine de Type Cavalerie se déplace d'une distance égale à son Initiative plus la somme de deux dés. Elle ne bénéficie d'aucune Sauvegarde de Couvert conférée par un Élément ou une Zone de Terrain.",
  },
  {
    nom: "Parangon",
    texte:
      "Alloue lui-même les Touches qu'il inflige, au Tir comme en Mêlée. Peut rejoindre ou quitter une Unité de Type Infanterie (et réciproquement), Embarquer à bord d'une Figurine de Sous-type Transport, Lancer et Relever des Défis, et prêter ses Caractéristiques à son Unité pour tout Test de Caractéristique. Compte comme sa Valeur de Points de Vie de Base pour la résolution d'un Combat.",
  },
  {
    nom: "Automate",
    texte:
      "Ne peut jamais gagner de Statut Tactique et réussit automatiquement tout Test censé le lui éviter — sauf si l'Unité inclut au moins une Figurine qui n'est pas de Type Automate. Ignore la Règle Spéciale Empoisonnée (X) sauf sur un Jet de Blessure de 6 non modifié. Une Unité qui inclut la moindre Figurine de Type Automate ne peut pas effectuer de Réactions.",
  },
  {
    nom: "Tirailleurs",
    texte:
      "Une Unité entièrement composée de Figurines de Sous-type Tirailleurs a une limite de Cohésion d'Unité de 3 pouces au lieu de 2.",
  },
  {
    nom: "Antigrav",
    texte:
      "Une Unité entièrement composée de Figurines de Sous-type Antigrav ignore les effets du Terrain qu'elle franchit et peut survoler le Terrain Infranchissable (sans y commencer ni y terminer son mouvement, et en testant normalement le Terrain Dangereux si elle y commence ou termine son mouvement). Elle ignore les Figurines et Unités quand elle se Déplace, mais doit achever son mouvement à au moins 1 pouce de toute Figurine qui ne fait pas partie de la même Unité si elle franchit une Unité amie, ou de toute Figurine ennemie si elle franchit une Unité ennemie.",
  },
  {
    nom: "Transport",
    texte:
      "Sa Caractéristique de Capacité de Transport fixe le nombre de Figurines pouvant Embarquer à son bord (une Figurine par point, sauf mention contraire de Massif (X)). Seules les Figurines de Type Infanterie ou Parangon du même Trait de Faction peuvent Embarquer ou Débarquer, une seule Unité à la fois et en totalité — jamais d'embarquement partiel. L'Unité Embarquée demeure une Unité séparée du Transport à tous égards.",
  },
  {
    nom: "Spécialiste",
    texte:
      "Une Figurine de Sous-type Spécialiste peut rejoindre et quitter des Unités.",
  },
  {
    nom: "Sergent",
    texte:
      "Le Joueur en Contrôle d'une Unité qui inclut une ou plusieurs Figurines de Sous-type Sergent peut utiliser les Caractéristiques d'une de ces Figurines pour résoudre tout Test de Caractéristique fait pour l'Unité.",
  },
  {
    nom: "État-major",
    texte:
      "Une Figurine de Sous-type État-major peut rejoindre et quitter des Unités, ainsi que Lancer et Relever des Défis. Le Joueur en Contrôle d'une Unité qui en inclut une ou plusieurs peut utiliser ses Caractéristiques pour résoudre tout Test de Caractéristique fait pour l'Unité.",
  },
  {
    nom: "Champion",
    texte:
      "Une Figurine de Sous-type Champion peut Lancer et Relever des Défis.",
  },
  {
    nom: "Unique",
    texte:
      "Une armée ne peut inclure qu'un seul exemplaire d'une Figurine de ce Sous-type. Une Figurine de Sous-type Unique, ou une Unité entièrement composée de telles Figurines, ne peut avoir d'autres options que celles sélectionnées pour elle dans son Profil de Liste d'Armée.",
  },
  /* ============================================================
     Arsenal des Maisonnées de Chevaliers et des Legios Titaniques :
     Règles Spéciales et Équipement propres aux Chevaliers Questoris
     et aux Titans.
     ============================================================ */
  {
    nom: "Énergivore",
    texte:
      "Quand une Arme ayant cette Règle Spéciale est utilisée, toutes les autres Armes de la Figurine sont réduites à Tirer au Jugé pour le reste de l'Attaque de Tir.",
  },
  {
    nom: "Bélier-choc",
    texte:
      "Un Véhicule ayant cette Règle Spéciale inflige D6+3 Touches (au lieu de D6) en traversant une Unité ennemie, et gagne une Sauvegarde Invulnérable de 6+ contre les Réactions La Mort ou la Gloire dont il est la cible.",
  },
  {
    nom: "Tir Indépendant",
    texte:
      "Une Figurine de Type Véhicule ayant cette Règle Spéciale peut tirer sur plusieurs cibles à sa Capacité de Tir entière sans être réduite à Tirer au Jugé.",
  },
  {
    nom: "Boucliers Void Titaniques (X)",
    texte:
      "Une Figurine ayant cette Règle Spéciale possède X boucliers Void (Valeur de Blindage 13) qui absorbent chacun une Touche avant que les suivantes n'atteignent son Profil de Titan.",
  },
  {
    nom: "Bouclier Ionique",
    texte:
      "Sauvegarde Invulnérable de 5+ (Face Avant) ou 6+ (Face Arrière) contre les Attaques de Tir, valable aussi contre les Touches Superficielles.",
  },
  {
    nom: "Bouclier Répulsif Ionique",
    texte:
      "Combine le bouclier ionique (Sauvegarde Invulnérable de 5+/6+ contre les Attaques de Tir, y compris les Touches Superficielles) et le bouclier répulsif (annule Fléau des Blindages contre la Figurine).",
  },
  {
    nom: "Bouclier Magnéto-inverseur",
    texte:
      'Réduit d\'1" (minimum 1") la distance de Charge des Unités ennemies qui chargent une Unité majoritairement équipée, laquelle gagne aussi le Trait Bouclier.',
  },
  {
    nom: "Bouclier Répulsif",
    texte:
      "Les Attaques de Tir qui touchent la Figurine équipée ne bénéficient pas de la Règle Spéciale Fléau des Blindages.",
  },
  {
    nom: "Hommes d'Armes de la Legio",
    texte:
      "Une Unité entièrement composée de Figurines ayant cette Règle Spéciale ignore les malus de Cor Titanique (X) et gagne +1 à son Commandement tant qu'un Titan ami est sur le champ de bataille ; elle fait un Test de Panique si un Titan ami est détruit.",
  },
  {
    nom: "Colosse",
    texte:
      "Une Figurine de Sous-type Chevalier ayant cette Règle Spéciale n'a pas de socle : les distances, Lignes de Vue et Faces Avant/Arrière se déterminent depuis sa Coque, comme pour un Véhicule.",
  },
  {
    nom: "Cor Titanique (X)",
    texte:
      "Une fois par Bataille, réduit de X les Caractéristiques de Commandement, Volonté, Sang-froid et Intelligence des Figurines ennemies à 24\" de la Figurine qui l'active.",
  },
  {
    nom: "Structure Renforcée (X)",
    texte:
      "Réduit de X (minimum 1) les Dégâts des Touches infligées par les Armes dépourvues du Trait Stratégique ou de la Règle Spéciale Artillerie (X).",
  },
  {
    nom: "Réparateurs (X)",
    texte:
      "Un Titan peut se réparer lui-même : à la Sous-phase des Effets de la Phase de Début, il regagne X Points de Coque sur un Profil, sans dépasser sa Valeur de Base.",
  },
  {
    nom: "Fourneau Rad",
    texte:
      "Toute Figurine Verrouillée dans le même Combat qu'une Figurine dotée d'un fourneau Rad réduit de 1 son Endurance pour la durée du Combat.",
  },
  {
    nom: "Grenades Frag",
    texte:
      "À l'Étape de Volée de la Procédure de Charge, une Figurine dotée de grenades Frag peut faire une attaque unique (P6, PF1, FT3, PA6, D1, Explosion (3\"), Assaut) à la place d'une Attaque de Tir normale.",
  },
  {
    nom: "Gabarits de Souffle et d'Explosion",
    texte:
      "Deux familles de gabarits mesurent certains effets d'Armes à la place du mètre ruban. Les Gabarits d'Explosion (circulaires, plusieurs tailles) se placent à distance de la Figurine attaquante puis dévient pour leur position finale (voir Explosion (X)). Les Gabarits de Souffle (en forme de larme) se placent extrémité étroite au contact du Socle de la Figurine attaquante et ne dévient jamais (voir Souffle). Dans les deux cas, une Figurine est dite « sous » le Gabarit dès que son Socle (ou sa Coque) est recouvert ne serait-ce que partiellement, en tenant le Gabarit parallèle au Champ de Bataille pour en juger.",
  },
  {
    nom: "Autres Gabarits",
    texte:
      "Certaines Armes de grande taille utilisent, à la place du Gabarit de Flammes standard, un autre Gabarit de Souffle (par exemple le Gabarit de Fournaise, indiqué entre parenthèses après « Souffle »).",
  },
  {
    // Magnus le Rouge, Primarque des Thousand Sons (XVe Légion) : voir
    // js/unites-data.js.
    nom: "Sorcier Suprême",
    texte:
      "Parmi les Primarques, Magnus le Rouge était le maître incontesté des arts mystiques. En matière de pouvoirs psychiques, il ne le cédait qu'à l'Empereur, et d'aucuns estiment même que certains de ses secrets étaient hors de portée de son père. Magnus est nanti de plusieurs Arcanes de Prospero. On considère qu'une Figurine ayant cette Règle Spéciale connaît les Arcanes de Prospero Raptora, Pyrae, Pavoni, Corvidae et Athanéen.",
  },
  {
    // Magnus le Rouge, Primarque des Thousand Sons (XVe Légion) : voir
    // js/unites-data.js.
    nom: "Bataille des Volontés",
    texte:
      "Affronter le Seigneur des Thousand Sons revenait à affronter un Primarque non seulement sur le plan physique, mais aussi sur le plan mental, un terrain où très peu de combattants étaient aussi bien lotis que Magnus. Cette Posture permet au Joueur en Contrôle d'utiliser la Caractéristique de Volonté de Magnus pour gagner un modificateur positif à son Jet de Concentration. Tant que cette Figurine est engagée en Défi, le Joueur en Contrôle gagne un modificateur positif à son Jet de Concentration égal à la Valeur de Base de la Caractéristique de Volonté de Magnus le Rouge, moins la Valeur de Base de la Caractéristique de Volonté de la Figurine adverse en Défi.",
  },
  {
    // Magnus le Rouge, Primarque des Thousand Sons (XVe Légion) : voir
    // js/unites-data.js. Condition de la Case Principale câblée dans
    // REGLES_SIRE_TROUPES, js/organigramme.js (Unités « nanties d'un
    // Arcane de Prospero », fixe ou choisi via l'option ARCANE_DE_
    // PROSPERO) ; le bonus de Test de Manifestation (3 Dés, en garder
    // 2) jusqu'à la fin du premier Tour de Bataille, effet de pur
    // combat sans incidence sur la construction de liste, n'est pas
    // modélisé.
    nom: "Sire des Thousand Sons",
    texte:
      "Magnus le Rouge était l'archétype du guerrier philosophe et l'incarnation de l'action réfléchie. Sa présence était pour ses fils le rappel constant qu'il convenait de ne pas céder à l'impulsivité, et de conduire leurs campagnes avec le même soin et la même absence de doute que leurs méditations psychiques. Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex qui ont le même Trait de Faction que la Figurine ayant cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités nanties d'un Arcane de Prospero, on considère que les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont toutes des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, on confère la Règle Spéciale suivante à toutes les Figurines de la même Armée qui ont le Trait Thousand Sons : jusqu'à la fin du premier Tour de Bataille, chaque fois que le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale fait un Test de Manifestation pour une Unité composée uniquement de Figurines qui ont le Trait Thousand Sons, il peut jeter trois Dés et choisir les deux qui donneront le résultat.",
  },
  /* --- Arsenal des Thousand Sons (XVe Légion) : les cinq Arcanes de
     Prospero (Pavoni, Corvidae, Athanéen, Pyrae, Raptora), voir l'option
     "arcane-prospero" (ARCANE_DE_PROSPERO) dans js/unites-data.js et
     leurs Armes Psychiques dans js/armes-data.js. Chaque Arcane est une
     Discipline Psychique donnant à ses Figurines un Pouvoir/Réaction/
     Arme Psychique et un Trait propres — même principe que la
     Discipline « Appel de l'Orage » des White Scars ci-dessus. */
  {
    nom: "Arcanes de Prospero",
    texte:
      "Chaque Unité qui a le Trait Thousand Sons (sauf les Unités comprenant des Figurines de Type Véhicule ou Automate, ou de Sous-type Unique) peut être nantie d'un des cinq Arcanes suivants pour +10 Points par Unité (et non par Figurine) : Raptora, Pyrae, Pavoni, Corvidae ou Athanéen. Toutes les Figurines de l'Unité en profitent, mais pas celles qui la rejoignent au Déploiement ou en cours de Bataille (qui peuvent recevoir leur propre Arcane, identique ou différent, lors de la composition de la Feuille d'Armée) ; une Unité ne peut être nantie que d'un seul Arcane de Prospero. Une Unité qui a déjà un Arcane de Prospero en vertu de ses propres Règles Spéciales (par exemple la Cabale du Khenetai Occulte) ne peut pas en recevoir un autre de cette liste. Si une Figurine qui Manifeste un Pouvoir Psychique, une Arme Psychique ou une Réaction Psychique conféré par un Arcane de Prospero subit les effets des Périls du Warp, on ne fait pas de jet sur le tableau des Périls du Warp : à la place, l'Unité subit D3 Blessures, chacune avec une PA de 2 et des Dégâts de 1 qui ignorent les Sauvegardes de Couvert et les Jets de Mitigation de Dégâts (Sauvegardes Invulnérables autorisées, Blessures allouées comme si une Attaque de Tir les avait infligées). Si l'Unité dispose d'une Arme Psychique conférée par son Arcane, une seule de ses Figurines peut l'utiliser à chaque fois que l'Unité est choisie pour faire des attaques au cours d'une Attaque de Tir ou d'un Combat.",
  },
  {
    nom: "Pavoni",
    texte:
      "Discipline Psychique (Arcane de Prospero) des Thousand Sons : une Figurine qui la possède gagne la Réaction Psychique Corps de Pierre, l'Arme Psychique Ébullition Sanguine, et le Trait « Pavoni ». Une seule Figurine de l'Unité peut utiliser l'Arme Psychique à chaque fois que l'Unité est choisie pour attaquer. Ébullition Sanguine (Arme Psychique de Tir) : Portée 12 pouces, PF 1, FT 4, PA 2, D 2, Empoisonnée (2+), Trait Psychique — l'initié fait bouillir le sang de la victime.",
  },
  {
    nom: "Corps de Pierre",
    texte:
      "Réaction Psychique (Bénédiction) qui accroît la Caractéristique d'Endurance de l'Unité Réactive. Le Joueur Réactif peut la déclarer au début de l'Étape 3 d'une Attaque de Tir faite par le Joueur Actif qui cible une Unité incluant au moins une Figurine ayant le Trait Pavoni (Coût : 1 Point d'Attribution de Réactions, payé seulement si le Test de Volonté est réussi). Le Focus doit être une Figurine ayant le Trait Pavoni de l'Unité ciblée ; la Cible est cette même Unité, entièrement composée de Figurines ayant le Trait Thousand Sons. En cas de réussite, ses effets durent jusqu'à la fin de la Sous-phase : toutes les Figurines de l'Unité Cible gagnent un bonus de +2 à leur Caractéristique d'Endurance.",
  },
  {
    nom: "Corvidae",
    texte:
      "Discipline Psychique (Arcane de Prospero) des Thousand Sons : une Figurine qui la possède gagne les Pouvoirs Psychiques Tirs Fatidiques et Voies de Conséquence, et le Trait « Corvidae ».",
  },
  {
    nom: "Tirs Fatidiques",
    texte:
      "Pouvoir Psychique (Bénédiction) qui rend plus efficaces les Attaques de Tir de l'Unité. Le Joueur Actif peut le Manifester à la Phase de Tir, au début de l'Étape 4 d'une Attaque de Tir faite par une Unité incluant au moins une Figurine ayant le Trait Corvidae. Le Focus doit être une Figurine ayant le Trait Corvidae de l'Unité qui tire ; la Cible est cette même Unité, entièrement composée de Figurines ayant le Trait Thousand Sons. En cas de réussite, ses effets durent jusqu'à la fin de l'Attaque de Tir en cours : toutes les Armes de Tir dont sont dotées les Figurines de l'Unité Cible, sauf celles ayant la Règle Spéciale Explosion (X), gagnent la Règle Spéciale Vulnérante (5+).",
  },
  {
    nom: "Voies de Conséquence",
    texte:
      "Pouvoir Psychique (Malédiction) qui réduit le Mouvement de la Cible et lui impose des Jets de Terrain Dangereux. Le Joueur Actif peut le Manifester à la Sous-phase des Effets de la Phase de Début. Le Focus doit être une Figurine ayant le Trait Corvidae sous le contrôle du Joueur Actif ; la Cible est une Unité ennemie dont au moins une Figurine se trouve à 18 pouces et en Ligne de Vue du Focus. En cas de réussite, ses effets durent jusqu'au début du prochain Tour du Joueur Actif : toutes les Figurines de l'Unité Cible subissent un malus de -2 à leur Caractéristique de Mouvement (jusqu'à un minimum de 0), et la première fois qu'une Figurine de l'Unité Cible se Déplace à une Phase donnée, elle doit faire un Jet de Terrain Dangereux.",
  },
  {
    nom: "Athanéen",
    texte:
      "Discipline Psychique (Arcane de Prospero) des Thousand Sons : une Figurine qui la possède gagne l'Arme Psychique Manifestation de l'Effroi, le Pouvoir Psychique Clarté, et le Trait « Athanéen ». Une seule Figurine de l'Unité peut utiliser l'Arme Psychique à chaque fois que l'Unité est choisie pour attaquer. Manifestation de l'Effroi (Arme Psychique de Tir) : Portée 24 pouces, PF 3, FT 4, PA -, D 1, Panique (1), Trait Psychique.",
  },
  {
    nom: "Clarté",
    texte:
      "Pouvoir Psychique (Bénédiction) qui retire un Statut Tactique à une Unité amie. Le Joueur Actif peut le Manifester à la Sous-phase des Effets de la Phase de Début. Le Focus doit être une Figurine ayant le Trait Athanéen sous le contrôle du Joueur Actif ; la Cible est une Unité amie, entièrement composée de Figurines ayant le Trait Thousand Sons, dont au moins une Figurine se trouve à 18 pouces et en Ligne de Vue du Focus. En cas de réussite, ses effets sont résolus immédiatement : le Joueur en Contrôle choisit un seul Statut Tactique subi par une Figurine de l'Unité Cible, et on le retire immédiatement à toutes les Figurines de l'Unité Cible.",
  },
  {
    nom: "Pyrae",
    texte:
      "Discipline Psychique (Arcane de Prospero) des Thousand Sons : une Figurine qui la possède gagne le Pouvoir Psychique Bouclier Incandescent, l'Arme Psychique Étreinte Brûlante, et le Trait « Pyrae ». Une seule Figurine de l'Unité peut utiliser l'Arme Psychique à chaque fois que l'Unité est choisie pour attaquer. Étreinte Brûlante (Arme Psychique de Mêlée) : MI I, MA 1, MF 8, PA 3, D 2, Brèche (5+), Touche Critique (6+), Fléau des Blindages, Trait Psychique.",
  },
  {
    nom: "Bouclier Incandescent",
    texte:
      "Pouvoir Psychique (Bénédiction) qui permet à une Unité d'infliger des Touches automatiques à toute Unité qui l'attaque en Mêlée. Le Joueur Actif peut le Manifester à la fin de l'Étape Déclarer les Armes et Définir les Rangs d'Initiative d'un Combat. Le Focus doit être une Figurine ayant le Trait Pyrae impliquée dans ce Combat ; la Cible est son Unité, entièrement composée de Figurines ayant le Trait Thousand Sons. En cas de réussite, ses effets durent jusqu'à la résolution du Combat : toutes les Figurines de l'Unité Cible gagnent la Règle Spéciale Bouclier Incandescent — à la fin de chaque Rang d'Initiative, toute Unité ayant infligé des Touches à une Unité comprenant au moins une Figurine ayant cette Règle Spéciale subit D6 Touches avec une Force de 4, une PA de -, et des Dégâts de 1, allouées par le Joueur en Contrôle de l'Unité qui les subit.",
  },
  {
    nom: "Raptora",
    texte:
      "Discipline Psychique (Arcane de Prospero) des Thousand Sons : une Figurine qui la possède gagne l'Arme Psychique Force Écrasante, la Réaction Psychique Bouclier Télékinétique, et le Trait « Raptora ». Une seule Figurine de l'Unité peut utiliser l'Arme Psychique à chaque fois que l'Unité est choisie pour attaquer. Force Écrasante (Arme Psychique de Tir) : Portée 12 pouces, PF 1, FT 9, PA 4, D 2, Force (D), Fléau des Blindages, Trait Psychique.",
  },
  {
    nom: "Bouclier Télékinétique",
    texte:
      "Réaction Psychique (Bénédiction) qui donne à une Unité un Jet de Mitigation de Dégâts de Dissimulation. Le Joueur Réactif peut la déclarer au début de l'Étape 3 d'une Attaque de Tir faite par le Joueur Actif qui cible une Unité incluant au moins une Figurine ayant le Trait Raptora (Coût : 1 Point d'Attribution de Réactions, payé seulement si le Test de Volonté est réussi). Le Focus doit être une Figurine ayant le Trait Raptora de l'Unité ciblée ; la Cible est cette même Unité, entièrement composée de Figurines ayant le Trait Thousand Sons. En cas de réussite, ses effets durent jusqu'à la fin de la Sous-phase : toutes les Figurines de l'Unité Cible gagnent un Jet de Mitigation de Dégâts de Dissimulation de 4+ contre toute Blessure subie.",
  },
  /* --- Arcane de Prospero Khenetai (livre d'armée p. 232-233) : propre
     à la Cabale du Khenetai Occulte (Trait « Khenetai », Règle
     Spéciale Guerriers du Khenetai) ; suit toutes les règles des
     Arcanes de Prospero ci-dessus. --- */
  {
    nom: "Guerriers du Khenetai",
    texte:
      "Culte mineur des Arcanes de Prospero, le Khenetai comptait un effectif modeste mais ses membres étaient renommés pour leur maîtrise de l'art du combat à l'épée. Les Figurines de Lames du Khenetai Occulte ont leur propre Arcane de Prospero. On ne peut pas choisir un Arcane de Prospero pour une Unité qui comprend des Figurines ayant cette Règle Spéciale. À la place, elles ont l'Arcane de Prospero Khenetai, qui suit toutes les règles des Arcanes de Prospero : toutes les Figurines d'une Unité nantie de l'Arcane de Prospero Khenetai gagnent la Réaction Psychique Tisselame, le Pouvoir Psychique Chant Mental des Lames et le Trait « Khenetai ».",
  },
  {
    nom: "Khenetai",
    texte:
      "Arcane de Prospero propre à la Cabale du Khenetai Occulte (voir Guerriers du Khenetai) : une Figurine qui le possède gagne la Réaction Psychique Tisselame, le Pouvoir Psychique Chant Mental des Lames, et le Trait « Khenetai ».",
  },
  {
    nom: "Tisselame",
    texte:
      "Réaction Psychique (Bénédiction) qui permet à l'Unité de gagner une Sauvegarde Invulnérable contre les Attaques de Volée et de Mêlée. Déclencheur : le Joueur Réactif peut la déclarer à la Phase d'Assaut, au début de l'Étape 4 du Processus de Charge, si le Joueur Actif déclare une Charge qui cible une Unité incluant au moins une Figurine ayant le Trait Khenetai. Coût : 1 point d'Attribution de Réactions, payé seulement si le Test de Volonté est réussi. Focus : une Figurine ayant le Trait Khenetai sous le contrôle du Joueur Réactif, faisant partie de l'Unité visée par la Charge. Cible : l'Unité visée par la Charge qui déclenche la Réaction. Durée : jusqu'à la fin de la Sous-phase de Combat à laquelle elle a été déclarée. Processus : 1) le Joueur en Contrôle du Focus fait un Test de Manifestation ; 2) s'il est réussi, toutes les Figurines de l'Unité ciblée gagnent une Sauvegarde Invulnérable de 5+ contre toute Blessure subie ; 3) s'il est raté, il n'y a pas d'autre effet.",
  },
  {
    nom: "Chant Mental des Lames",
    texte:
      "Pouvoir Psychique (Bénédiction) qui confère la Règle Spéciale Précision (5+) aux paires d'épées de force Achea. Déclencheur : le Joueur Actif peut le Manifester à la Phase d'Assaut, au début de l'Étape Déclarer les Armes et Définir les Rangs d'Initiative d'un Combat impliquant une Unité dont au moins une Figurine a le Trait Khenetai. Focus : une Figurine ayant le Trait Khenetai faisant partie d'une Unité impliquée dans le Combat. Cible : l'Unité dont le Focus fait partie. Durée : jusqu'à la fin de la Sous-phase de Combat en cours. Processus : 1) le Joueur en Contrôle du Focus fait un Test de Manifestation ; 2) s'il est réussi, toutes les paires d'épées de force Achea dont sont dotées les Figurines de l'Unité Cible gagnent la Règle Spéciale Précision (5+) ; 3) s'il est raté, il n'y a pas d'autre effet.",
  },
  /* --- Personnages et unités des Thousand Sons (livre d'armée
     p. 228-235). --- */
  {
    nom: "Archi-magister des Corvidae",
    texte:
      "Ahriman était le principal magister du Culte des Corvidae, il était le plus puissant praticien des arts divinatoires des Thousand Sons après Magnus lui-même. Ahzek Ahriman connaît son propre éventail de Disciplines Psychiques : une Figurine ayant cette Règle Spéciale est nantie de l'Arcane de Prospero Corvidae (Pouvoirs Psychiques Tirs Fatidiques et Voies de Conséquence), et elle connaît les Disciplines Psychiques Thaumaturgie et Divination.",
  },
  {
    nom: "Magister de la Poussière",
    texte:
      "En tant que Seigneur des Cachés, Amon consacrait ses pouvoirs à l'acquisition des secrets. Magistus Amon connaît son propre éventail de Disciplines Psychiques : une Figurine ayant cette Règle Spéciale connaît les Disciplines Psychiques Télépathie et Divination.",
  },
  {
    nom: "Sorcellerie de Prospero",
    texte:
      "Le Culte Sortiarae ne s'occupait que de destruction, mû par une rage qu'on eût dite insatiable. Une Figurine ayant cette Règle Spéciale connaît les Pouvoirs Psychiques suivants, mais on ne peut pas lui choisir un Arcane de Prospero normalement : Frappe Biomantique (Discipline Biomancie), Incendie (Discipline Pyromancie) et Force Inébranlable (Discipline Télékinésie).",
  },
  {
    nom: "Conduit Psychique",
    texte:
      "Un Castellax-Achea peut subir des blessures consécutives aux Périls du Warp à la place d'une autre Figurine. Si une Figurine qui a le Trait Thousand Sons subit les Périls du Warp alors qu'elle se trouve à 6 pouces d'une Figurine amie ayant cette Règle Spéciale, le Joueur en Contrôle peut à la place appliquer à une Figurine de cette Unité le résultat du tableau des Périls du Warp, ou les éventuelles blessures subies s'il s'agissait d'un Pouvoir Psychique d'un Arcane de Prospero. Si une Figurine ayant cette Règle Spéciale subit le résultat Reflux Éthérique, elle subit à la place une Blessure qui ignore toutes les Sauvegardes et tous les Jets de Mitigation de Dégâts.",
  },
  /* --- Rite de Guerre : Legio Astartes Thousand Sons (livre d'armée
     p. 217-219), aussi détaillé dans js/organigramme-data.js. --- */
  {
    nom: "Arcanes du Culte",
    texte:
      "Tactica de Légion des Thousand Sons : toutes les Figurines qui ont le Trait Thousand Sons (sauf les Figurines de Type Véhicule) sont des Psykers et ont une Caractéristique de Volonté supérieure à ce qu'indique leur profil. Elles gagnent un bonus de +1 à la Valeur de Base de leur Caractéristique de Volonté, et elles gagnent le Trait Psyker.",
  },
  {
    nom: "Duelliste Prophétique",
    texte:
      "Posture des Thousand Sons : quand il choisit une Posture, le Joueur en Contrôle d'une Figurine qui a le Trait Thousand Sons peut choisir Duelliste Prophétique à la place d'une autre accessible à cette Figurine. Si cette Posture est choisie, immédiatement après avoir fait son Jet de Concentration à l'Étape de Concentration, le Joueur en Contrôle a le droit de remplacer le résultat de son Jet de Concentration (après modificateurs) par la Valeur de la Caractéristique de Volonté de cette Figurine.",
  },
  {
    nom: "Forteresse Mentale",
    texte:
      "Réaction Avancée des Thousand Sons, qui donne à l'Unité Réactive une Sauvegarde supplémentaire contre les attaques qui la ciblent. Déclencheur : une fois par Bataille, le Joueur Réactif peut la déclarer à l'Étape 4 du processus d'Attaque de Tir d'une Attaque de Tir déclarée par le Joueur Actif qui cible une Unité composée uniquement de Figurines qui ont le Trait Thousand Sons et ne comprend aucune Figurine de Type Véhicule. Coût : 1 point d'Attribution de Réactions, payé dès la déclaration. Cible : l'Unité dont l'Attaque de Tir déclenche la Réaction ; l'Unité Réactive est l'Unité ciblée par cette Attaque de Tir. Processus : 1) le Joueur Réactif fait un Test de Volonté pour l'Unité Réactive ; 2) s'il est réussi, l'Unité Réactive gagne une Sauvegarde Invulnérable de 3+ contre toutes les Blessures infligées par l'Attaque de Tir ; 3) s'il est raté, elle gagne une Sauvegarde Invulnérable de 5+ contre ces Blessures, et l'Unité Réactive ainsi que l'Unité Cible subissent le résultat Rupture Warp du tableau des Périls du Warp, résolu immédiatement après l'Étape 11 de la Phase de Tir.",
  },
  {
    nom: "Déplacement Télékinétique",
    texte:
      "Avantage Principal des Thousand Sons : si une Unité ayant le Rôle Tactique Troupes composée uniquement de Figurines qui ont le Trait Thousand Sons occupe une Case Principale d'Organigramme de Force, ses Figurines peuvent gagner cette Règle Spéciale. Quand le Joueur en Contrôle choisit de faire Foncer une Unité composée de Figurines ayant cette Règle Spéciale, il a le droit de faire un Test de Volonté pour ladite Unité. Si le Test de Volonté est réussi, l'Unité gagne le Sous-type Antigrav et la Règle Spéciale Mouvement à Couvert jusqu'à la fin de la Phase de Mouvement en cours. Si le Test de Volonté est raté, l'Unité choisie ne peut pas se Déplacer à la Phase de Mouvement en cours.",
  },
  /* --- Disciplines Psychiques du livre de règles (p. 341-346) :
     options de Discipline de l'Archiviste, de Magnus, de l'Osiron, des
     Devins de l'Orage, Tireurs de Runes, Démons de Tzeentch/Slaanesh,
     et Disciplines connues d'Ahriman/Amon. Règles et Pouvoirs ajoutés
     à la fiche par DISCIPLINES_PSYCHIQUES (js/unites.js), Armes
     Psychiques dans js/armes-data.js. --- */
  {
    nom: "Discipline Psychique",
    texte:
      "Les Disciplines Psychiques forment un éventail d'aptitudes qui comprend des Armes Psychiques et des Pouvoirs ou Réactions Psychiques. Seules les Figurines ayant le Trait Psyker peuvent les utiliser : on ne peut pas faire d'attaques avec des Armes ayant le Trait Psychique pour des Figurines n'ayant pas le Trait Psyker, et on ne peut pas se servir d'elles pour Manifester un Pouvoir Psychique. Cela dit, les Figurines ayant le Trait Psyker ne gagnent pas automatiquement des Armes Psychiques ou des Pouvoirs Psychiques : dans tous les cas, le Profil de Liste d'Armée d'une Figurine mentionne si elle possède ou peut accéder à des Armes Psychiques ou à des Pouvoirs Psychiques. Disciplines de Base (Biomancie, Divination, Pyromancie, Télékinésie, Télépathie, Thaumaturgie) : elles se trouvent sous forme d'options dans les Listes d'Armée de n'importe quelle Faction. Une Discipline peut inclure des Armes Psychiques, des Réactions Psychiques et/ou des Pouvoirs Psychiques ; une Figurine possédant une Discipline précise gagne l'ensemble des Pouvoirs Psychiques et Armes Psychiques listés pour ladite Discipline ainsi que le Trait associé. De futures publications pourraient introduire davantage de Disciplines, qui ne seront alors accessibles qu'à des Figurines précises selon les Règles des Disciplines supplémentaires.",
  },
  {
    nom: "Divination",
    texte:
      "Discipline Psychique. Par la grâce des puissances versatiles du Warp, un devin écarte le voile du temps pour entrevoir les possibles, et guide ses attaques et celles de ses alliés pour qu'elles portent au moment opportun. Une Figurine ayant la Discipline Divination gagne la Règle Spéciale Atout du Duelliste (2), la Posture Anticipation des Frappes, le Pouvoir Psychique Bénédiction de Clairvoyance et le Trait « Devin ».",
  },
  {
    nom: "Anticipation des Frappes",
    texte:
      "Posture de la Divination : si cette Posture est choisie, le Joueur en Contrôle doit faire un Test de Volonté pour la Figurine qui adopte cette Posture. Si le Test est réussi, à l'Étape de Frappe du Défi, les Jets de Touche faits pour cette Figurine réussissent sur un résultat de 2+, quelles que soient les Caractéristiques de Capacité de Combat des Figurines impliquées dans le Défi. Si le Test de Volonté est raté, on fait les Jets de Touche normalement. Ce Test de Volonté ne peut pas infliger les Périls du Warp.",
  },
  {
    nom: "Bénédiction de Clairvoyance",
    texte:
      "Pouvoir Psychique (Bénédiction) de la Divination, qui sert lors d'une Attaque de Tir à conférer la Règle Spéciale Précision (5+) à une Unité. Déclencheur : le Joueur Actif peut le Manifester à la Phase de Tir, à l'Étape 4 de toute Attaque de Tir faite par le Joueur Actif. Focus : une Figurine avec le Trait Devin sous le contrôle du Joueur Actif, faisant partie de l'Unité qui fait l'Attaque de Tir ou se trouvant à 18 pouces et en Ligne de Vue d'au moins une Figurine de cette Unité. Cible : l'Unité choisie actuellement et en train de faire une Attaque de Tir. Durée : jusqu'à la fin de l'Attaque de Tir que l'on résout. Processus : 1) une fois décidés le Focus et l'Unité Cible, on fait un Test de Manifestation ; 2) s'il est réussi, toutes les Figurines de l'Unité Cible gagnent la Règle Spéciale Précision (5+) ; 3) s'il échoue, il n'y a pas d'autre effet.",
  },
  /* --- Discipline Runomancie des Space Wolves (livre d'armée p. 173),
     option des Tireurs de Runes. --- */
  {
    nom: "Runomancie",
    texte:
      "Discipline Psychique des Space Wolves. Au sein de la VIe Légion se trouvaient des guerriers qui servaient de devins ou de prophètes, des individus qui suivaient les fils du destin et canalisaient ce qu'ils pensaient être le pouvoir de Fenris pour le diriger contre leurs ennemis. Une Figurine ayant la Discipline Runomancie gagne la Règle Spéciale Haine (Psykers), l'Arme Psychique Colère du Loup Funeste, le Pouvoir Psychique Nimbés d'Orage et le Trait « Tireur de Runes ». Colère du Loup Funeste (Arme Psychique de Tir) : Portée Souffle, PF 1, FT 6, PA 4, D 1, Souffle, Sonner (1), Force (D), Traits Psychique, Assaut — le Tireur de Runes invoque une tempête du royaume de Morkaï et la canalise sous la forme d'un blizzard qui brise en mille morceaux ses victimes gelées.",
  },
  {
    nom: "Nimbés d'Orage",
    texte:
      "Réaction Psychique (Bénédiction) de la Runomancie : suscitant tout à coup une bise chargée de neige, le Tireur de Runes masque ses alliés pour les soustraire au feu de l'ennemi. Déclencheur : le Joueur Réactif peut la déclarer à la Phase de Tir, au début de l'Étape 3 d'une Attaque de Tir faite par le Joueur Actif. Coût : 1 point d'Attribution de Réactions, payé dès la déclaration. Focus : une Figurine qui a le Trait Tireur de Runes sous le contrôle du Joueur Réactif, faisant partie de l'Unité ciblée par l'Attaque de Tir qui déclenche la Réaction. Cible : l'Unité ciblée par l'Attaque de Tir qui déclenche la Réaction ; elle ne doit inclure que des Figurines qui ont le Trait Space Wolves. Durée : jusqu'à la fin de la Sous-phase à laquelle elle a été déclarée. Processus : 1) une fois décidés le Focus et l'Unité Cible, on fait un Test de Manifestation ; 2) s'il est réussi, toutes les attaques faites au cours de l'Attaque de Tir contre la Cible doivent être résolues au Jugé ; 3) s'il est raté, il n'y a pas d'autre effet.",
  },
  {
    nom: "Tireur de Runes",
    texte:
      "Trait accordé par la Discipline Runomancie (Space Wolves) : une Figurine qui l'a peut être le Focus de la Réaction Psychique Nimbés d'Orage.",
  },
  {
    nom: "Devin",
    texte:
      "Trait accordé par la Discipline Divination : une Figurine qui l'a peut être le Focus du Pouvoir Psychique Bénédiction de Clairvoyance.",
  },
  {
    nom: "Biomancie",
    texte:
      "Discipline Psychique. Les biomanciens sont passés maîtres en manipulation de la chair pour démultiplier les capacités des êtres vivants : ils savent endurcir les corps au point de résister aux bolts et aux lames, ou faire enfler les muscles de la plus humble recrue au point qu'elle déchiquette l'ennemi sans peine. Une Figurine ayant la Discipline Biomancie gagne la Règle Spéciale Impact (Force), le Pouvoir Psychique Rage Biomantique, l'Arme Psychique Frappe Biomantique et le Trait « Biomancien ». Frappe Biomantique (Arme Psychique de Mêlée) : MI -3, MA 1, MF 12, PA 2, D 2, Fléau des Blindages, Force (Dégâts), Trait Psychique.",
  },
  {
    nom: "Rage Biomantique",
    texte:
      "Pouvoir Psychique (Bénédiction) de la Biomancie, qui s'utilise à la Sous-phase de Charge pour donner un bonus en Force et Endurance à une Unité. Déclencheur : le Joueur Actif peut le Manifester à la Sous-phase de Charge, à l'Étape 4 du processus de Charge, avant que la moindre Unité ne fasse une Attaque de Volée. Focus : une Figurine avec le Trait Biomancien sous le contrôle du Joueur Actif, faisant partie de l'Unité qui Charge ou se trouvant à 18 pouces et en Ligne de Vue d'au moins une Figurine de cette Unité. Cible : l'Unité choisie actuellement et en train d'exécuter une Charge. Durée : jusqu'à la fin de la Phase d'Assaut en cours. Processus : 1) une fois décidés le Focus et l'Unité Cible, on fait un Test de Manifestation ; 2) s'il est réussi, on ne peut faire aucune Attaque de Volée pour l'Unité Cible, mais toutes ses Figurines gagnent un bonus de +2 à leurs Caractéristiques de Force et d'Endurance ; 3) s'il échoue, il n'y a pas d'autre effet.",
  },
  {
    nom: "Biomancien",
    texte:
      "Trait accordé par la Discipline Biomancie : une Figurine qui l'a peut être le Focus du Pouvoir Psychique Rage Biomantique.",
  },
  {
    nom: "Pyromancie",
    texte:
      "Discipline Psychique. La pyromancie est l'essence de la mort et de la destruction : sur le champ de bataille, un pyromancien est un vecteur ambulant de chaos dont l'unique vocation est de tuer. Une Figurine ayant la Discipline Pyromancie gagne la Règle Spéciale Explose (4+), l'Arme Psychique Incendie, l'Arme Psychique Conflagration et le Trait « Pyromancien ». Incendie (Arme Psychique de Tir) : Portée 18 pouces, PF 1, FT 4, PA 4, D 1, Panique (1), Explosion (5 pouces), Force (Force), Traits Tir, Psychique. Conflagration (Arme Psychique de Mêlée) : MI -1, MA 6+D3, MF 5, PA 4, D 1, Déflagration (5), Traits Mêlée, Psychique.",
  },
  {
    nom: "Pyromancien",
    texte:
      "Trait accordé par la Discipline Pyromancie (Armes Psychiques Incendie et Conflagration).",
  },
  {
    nom: "Télékinésie",
    texte:
      "Discipline Psychique. La télékinésie est l'art de la défense par une force invisible qui consolide et protège : le télékinésiste commande à un bouclier de force invisible pour soustraire ses alliés aux bombardements, ou pour ralentir l'ennemi et le clouer sur place. Une Figurine ayant la Discipline Télékinésie gagne la Règle Spéciale Dissimulation (4+), la Réaction Psychique Barrière de Force, l'Arme Psychique Force Inébranlable et le Trait « Télékinésiste ». Force Inébranlable (Arme Psychique de Tir) : Portée 18 pouces, PF 3, FT 6, PA 4, D 1, Fixation (2), Force (PF), Traits Tir, Psychique.",
  },
  {
    nom: "Barrière de Force",
    texte:
      "Réaction Psychique (Bénédiction) de la Télékinésie, utilisable à la Phase de Tir ou d'Assaut, qui octroie un Jet de Mitigation de Dégâts de Dissimulation. Déclencheur : le Joueur Réactif peut la déclarer à la Phase d'Assaut, au début de l'Étape 4 du Processus de Charge, ou à la Phase de Tir, au début de l'Étape 3 d'une Attaque de Tir faite par le Joueur Actif. Coût : 1 point d'Attribution de Réactions, payé dès la déclaration. Focus : une Figurine avec le Trait Télékinésiste sous le contrôle du Joueur Réactif, faisant partie de l'Unité ciblée par la Charge ou l'Attaque de Tir. Cible : l'Unité ciblée par l'Attaque de Tir ou la Charge qui déclenche la Réaction. Durée : jusqu'à la fin de la Sous-phase à laquelle on l'a déclarée. Processus : 1) une fois décidés le Focus et l'Unité Cible, on fait un Test de Manifestation ; 2) s'il est réussi, toutes les Figurines de l'Unité Cible gagnent un Jet de Mitigation de Dégâts de Dissimulation de 3+ contre toute Blessure infligée lors d'une Attaque de Volée ou de Tir ; 3) s'il échoue, il n'y a pas d'autre effet.",
  },
  {
    nom: "Télékinésiste",
    texte:
      "Trait accordé par la Discipline Télékinésie : une Figurine qui l'a peut être le Focus de la Réaction Psychique Barrière de Force.",
  },
  {
    nom: "Télépathie",
    texte:
      "Discipline Psychique. Les télépathes sont les maîtres des domaines invisibles de la pensée et de l'émotion : au combat, ils ne sèment pas la mort mais la terreur et la confusion. Une Figurine ayant la Discipline Télépathie gagne la Règle Spéciale Peur (1), le Pouvoir Psychique Cassure Mentale, l'Arme Psychique Murmures Maudits et le Trait « Télépathe ». Murmures Maudits (Arme Psychique de Tir) : Portée 18 pouces, PF 2D6, FT 3, PA -, D 1, Sonner (-), Traits Tir, Psychique.",
  },
  {
    nom: "Cassure Mentale",
    texte:
      "Pouvoir Psychique (Malédiction) de la Télépathie, qui s'utilise à la Phase de Mouvement et peut obliger la cible à Battre en Retraite ou à être En Déroute. Déclencheur : le Joueur Actif peut le Manifester à la Phase de Mouvement, quand il choisit pour se Déplacer une Unité sous son contrôle qui inclut au moins une Figurine avec le Trait Télépathe, avant de lui faire faire le moindre Déplacement. Focus : une Figurine avec le Trait Télépathe faisant partie de l'Unité choisie pour se Déplacer. Cible : une Unité sous le contrôle du Joueur Réactif dont au moins une Figurine se trouve à 18 pouces et en Ligne de Vue du Focus ; elle ne peut pas être Verrouillée en Combat ni être autrement inéligible en tant que cible d'une Attaque de Tir, et ne doit inclure aucune Figurine de Type Véhicule. Durée : effets résolus immédiatement. Processus : 1) une fois décidés le Focus et l'Unité Cible, on fait un Test de Résistance ; 2) si le Test de Résistance est échoué, on retire tous les Statuts de toutes les Figurines de l'Unité Cible, puis l'Unité Cible doit aussitôt faire un Mouvement de Retraite ; une fois ce Mouvement résolu, son Joueur en Contrôle fait pour elle un Test de Commandement, qui ne peut être modifié par aucun effet ni Règle Spéciale : s'il est réussi, il n'y a pas d'autre effet, s'il est raté toutes les Figurines de l'Unité Cible gagnent le Statut En Déroute ; 3) si le Test de Résistance est réussi, il n'y a pas d'autre effet sur l'Unité Cible ; 4) que le Test de Résistance réussisse ou échoue, l'Unité qui inclut le Focus ne peut ni se Déplacer ni Foncer à cette Phase de Mouvement.",
  },
  {
    nom: "Télépathe",
    texte:
      "Trait accordé par la Discipline Télépathie : une Figurine qui l'a peut être le Focus du Pouvoir Psychique Cassure Mentale.",
  },
  {
    nom: "Thaumaturgie",
    texte:
      "Discipline Psychique. La thaumaturgie est la discipline des érudits voués à comprendre et à assagir la fureur du Warp : ces guerriers s'évertuent à restaurer ce que le Warp a défait, peuvent ramener les morts à la vie et bannir les êtres surnaturels dans les tréfonds du Warp. Une Figurine ayant la Discipline Thaumaturgie gagne la Règle Spéciale Haine (Psykers), la Réaction Psychique Résurrection, le Pouvoir Psychique Tranquillité et le Trait « Thaumaturge ».",
  },
  {
    nom: "Résurrection",
    texte:
      "Réaction Psychique (Bénédiction) de la Thaumaturgie, qui s'utilise à la Phase de Tir et peut restituer une perte à l'Unité avec tous ses Points de Vie. Déclencheur : le Joueur Réactif peut la déclarer à la Phase de Tir, au début de l'Étape 11 de toute Attaque de Tir faite par le Joueur Actif. Coût : 1 point d'Attribution de Réactions, payé dès la déclaration. Focus : une Figurine ayant le Trait Thaumaturge sous le contrôle du Joueur Réactif, faisant partie de l'Unité ciblée par l'Attaque de Tir. Cible : l'Unité ciblée par l'Attaque de Tir qui déclenche la Réaction. Durée : effets résolus immédiatement. Processus : 1) une fois décidés le Focus et l'Unité Cible, on fait un Test de Manifestation ; 2) s'il est réussi, avant de Retirer comme Perte la moindre Figurine de l'Unité Cible, son Joueur en Contrôle choisit une seule des Figurines à retirer comme Perte et jette un Dé : sur 4+, cette Figurine n'est pas Retirée comme Perte et revient en jeu, en Cohésion d'Unité avec son Unité et avec sa Caractéristique de Points de Vie à sa Valeur de Base. Sans effet sur les Figurines sans Caractéristique de Points de Vie ; si le Test de Manifestation entraîne les Périls du Warp, on les résout après l'éventuelle restitution ; 3) s'il échoue, il n'y a pas d'autre effet.",
  },
  {
    nom: "Tranquillité",
    texte:
      "Pouvoir Psychique (Malédiction) de la Thaumaturgie, qui s'utilise à la Phase de Début et rend les Pouvoirs Psychiques, Réactions Psychiques et attaques avec des Armes Psychiques plus difficiles d'emploi pour l'Unité Cible. Il faut un talent rare pour refermer les brèches donnant sur le Warp que d'autres psykers ouvrent, mais sur les champs de bataille de l'Hérésie d'Horus cela peut faire la différence entre la victoire et la défaite : si le Warp se calme, les pouvoirs des psykers ennemis s'en trouvent sapés et amoindris. Déclencheur : le Joueur Actif peut Manifester le Pouvoir Psychique Tranquillité à la Sous-phase des Effets de la Phase de Début. Focus : une Figurine avec le Trait Thaumaturge sous le contrôle du Joueur Actif. Cible : une Unité sous le contrôle du Joueur Réactif dont au moins une Figurine est à 18 pouces et en Ligne de Vue du Focus ; elle doit inclure au moins une Figurine avec le Trait Psyker. Durée : si ce Pouvoir Psychique est Manifesté avec succès, ses effets durent jusqu'au début du prochain Tour de Joueur du Joueur Actif. Processus : 1) une fois décidés le Focus et l'Unité Cible, on fait un Test de Résistance ; 2) si le Test de Résistance est échoué, toutes les Figurines de l'Unité Cible subissent un malus de -2 à leur Caractéristique de Volonté quand elles tentent de Manifester un Pouvoir Psychique ou une Réaction Psychique, et si une Figurine de l'Unité Cible fait des attaques avec une Arme ayant le Trait Psychique, on réduit de 1 la Caractéristique de Force de toutes les Touches infligées ; 3) si le Test de Résistance est réussi, il n'y a pas d'autre effet.",
  },
  {
    nom: "Thaumaturge",
    texte:
      "Trait accordé par la Discipline Thaumaturgie : une Figurine qui l'a peut être le Focus de la Réaction Psychique Résurrection et du Pouvoir Psychique Tranquillité.",
  },

  /* --- Décurion de Légion (livre d'armée, amélioration de Figurine de
     Type Véhicule sélectionnées : Predator, Sicaran, Char d'Assaut
     Kratos — voir optionsDecurionLegion dans js/unites-data.js et
     pages/construction-liste.html #decurion). Defensor et Locus sont ouverts à
     toute Légion ; Sagittar (Imperial Fists) et Lanius (Sons of
     Horus) sont réservés au Trait de Légion indiqué. --- */
  {
    nom: "Décurion Defensor",
    texte:
      "Amélioration de Décurion de Légion (Predator, Sicaran, Char d'Assaut Kratos), ouverte à toute Légion : requiert que la Figurine soit dotée d'une Arme sur Pivot autre qu'un Lanceur Havoc sur Pivot. Une Figurine qui la possède gagne la Règle Spéciale « Défense de Point ».",
  },
  {
    nom: "Décurion Locus",
    texte:
      "Amélioration de Décurion de Légion (Predator, Sicaran, Char d'Assaut Kratos), ouverte à toute Légion. Une Figurine qui la possède gagne un scanner augure et la Règle Spéciale « Frappe Localisée ».",
  },
  {
    nom: "Décurion Sagittar",
    texte:
      "Amélioration de Décurion de Légion (Predator, Sicaran, Char d'Assaut Kratos), réservée au Trait de Légion Imperial Fists : requiert l'absence de toute Arme sur Pivot. Une Figurine qui la possède gagne un canon d'assaut Iliastus sur Pivot (avec Antiaérien et Précision (6+)) et un scanner augure.",
  },
  {
    nom: "Décurion Lanius",
    texte:
      "Amélioration de Décurion de Légion (Predator, Sicaran, Char d'Assaut Kratos), réservée au Trait de Légion Sons of Horus : requiert l'absence de toute Arme sur Pivot. Une Figurine qui la possède gagne un canon à bolts Banestrike sur Pivot et la Règle Spéciale « Mise au Pas Brutal ».",
  },
  /* Décurion Magna — Journal Tactica : Mailed Fist. Amélioration de
     Décurion pour les chars super-lourds Fellblade et Falchion (+60
     pts, option "decurion-magna" de leurs fiches, js/unites-data.js). */
  {
    nom: "Décurion Magna",
    texte:
      "Amélioration de Décurion de Légion (Journal Tactica : Mailed Fist) pour le Char de Combat Super-lourd Fellblade et le Chasseur de Chars Super-lourd Falchion, ouverte à toute Légion. Une Figurine qui la possède a une matrice de commandement de motif Incursor.",
  },
  {
    nom: "Matrice de commandement de motif Incursor",
    texte:
      "Équipement (Journal Tactica : Mailed Fist). Une Figurine de Sous-type Super-lourd dotée d'une matrice de commandement de motif Incursor peut faire les Réactions Tir d'état d'alerte et Répliquer en réponse aux actions de n'importe quelle Unité, au lieu des seules Unités comprenant des Figurines de Type Parangon ou de Sous-type Super-lourd, Chevalier ou Titan. De plus, tant qu'une Figurine dotée d'une matrice de commandement de motif Incursor a le Statut Tactique Neutralisée ou Sonnée, elle a la Règle Spéciale Autoréparation (4+).",
  },
  {
    nom: "Défense de Point",
    texte:
      "Quand une Figurine ayant cette Règle Spéciale est la Cible d'une Charge, à l'Étape 4 de la Procédure de Charge, une Figurine ayant cette Règle Spéciale peut faire une Attaque de Volée supplémentaire. Cette Attaque de Volée supplémentaire se fait comme une Attaque de Tir séparée, après avoir résolu sa première Attaque de Volée, et le Joueur en Contrôle ne peut choisir qu'une Arme sur Pivot pour faire des attaques au cours de cette seconde Attaque de Volée. Si la moindre Figurine est Retirée comme Perte suite aux Attaques de Tir de cette Figurine au cours de cette Attaque de Volée, l'Unité Assaillante soustrait 1 au résultat de tout Jet de Charge fait à cette Phase.",
  },
  {
    nom: "Frappe Localisée",
    texte:
      "Quand on effectue une Réaction Répliquer pour une Figurine ayant cette Règle Spéciale, on traite toutes ses Armes de Tourelle comme des Armes Défensives quelles que soient leurs Caractéristiques. Si l'Arme de Tourelle d'une Figurine ayant cette Règle Spéciale est déjà une Arme Défensive, le Joueur en Contrôle de la Figurine peut à la place ajouter +1 aux Jets de Touche faits pour le Groupe de Tirs de l'Arme quand il effectue cette Réaction.",
  },
  {
    nom: "Mise au Pas Brutal",
    texte:
      "Une Figurine ayant cette Règle Spéciale peut cibler une Unité amie avec une Attaque de Tir, et l'Unité ciblée perd le Statut Tactique En Déroute. Au début de la Sous-phase de Déplacement, le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale peut choisir une Unité de son Armée ayant le Statut Tactique En Déroute qui se trouve à 12 pouces de la Figurine ayant cette Règle Spéciale. S'il le fait, la Figurine ayant cette Règle Spéciale fait immédiatement une Attaque de Tir, qui ne cible que l'Unité choisie, avec le canon à bolts Banestrike seulement. Cette Attaque de Tir n'entraîne aucun Test de Commandement. Une fois cette Attaque de Tir résolue, l'Unité Cible perd le Statut Tactique En Déroute.",
  },

  /* --- Arsenal des Solar Auxilia (Liber Auxilia) : étendards de
     tercio et réseau vox, non transcrits ailleurs sur ce site (voir
     js/organigramme-data.js, Unités Solar Auxilia non transcrites).
     --- */
  {
    nom: "Vexillum Auxilia",
    texte:
      "Un vexillum auxilia fait passer de 25 % à 50 % le seuil de Pertes qui déclenche un Test de Panique pour l'Unité à la Phase de Tir.",
  },
  {
    nom: "Vexillum des Cohortes",
    texte:
      "Un vexillum des cohortes fait passer de 25 % à 50 % le seuil de Pertes qui déclenche un Test de Panique pour l'Unité à la Phase de Tir, et il retire le Statut Tactique En Déroute aux Unités Solar Auxilia quand elles achèvent un Mouvement de Retraite dans les 12 pouces.",
  },
  {
    nom: "Vox d'État-major",
    texte:
      "Permet de retirer des Statuts à la Phase de Début. Un vox d'état-major sert de relais aux vox internodaux amis : chaque Figurine amie sur le Champ de Bataille dotée d'un vox d'état-major ne peut servir dans le cadre de cette Règle Spéciale qu'une fois par Phase de Début.",
  },
  {
    nom: "Vox Internodal",
    texte:
      "Permet de retirer des Statuts à la Phase de Début. Si une Figurine amie sur le Champ de Bataille est dotée d'un vox d'état-major, le Joueur en Contrôle peut activer un vox internodal une fois par Tour de Joueur pour retirer un seul Statut à toutes les Figurines de l'Unité dotée de ce vox internodal.",
  },
  {
    nom: "Section de Rapier",
    texte:
      "Chez les Figurines ayant cette Règle Spéciale, on résout les Attaques de Tir ou de Mêlée contre différentes Caractéristiques d'Endurance au sein de leur Unité. Pour un Groupe de Tirs ciblant une Unité incluant au moins une Figurine de Châssis Rapier, on utilise la Caractéristique d'Endurance de Châssis Rapier si elle est majoritaire, et les Figurines Cibles choisies doivent autant que possible être des Figurines de Châssis Rapier. Pour un Groupe de Coups ciblant une Unité incluant au moins une Figurine de Pointeur de Rapier, on utilise la Caractéristique d'Endurance de la Figurine majoritaire, et les Figurines Cibles choisies doivent autant que possible être des Figurines de Pointeur de Rapier.",
  },
  {
    nom: "Bombardement de Précision",
    texte:
      "Réduit la distance de Déviation des Attaques de Tir faites par les Figurines voisines ayant le Trait Tercio d'Artillerie, en soustrayant la Capacité de Tir de la Figurine attaquante au résultat total des Dés jetés pour connaître la distance de Déviation.",
  },
  {
    nom: "Combat Blindé",
    texte:
      "Les Figurines ayant cette Règle Spéciale confèrent la Règle Spéciale Autoréparation (4+) aux Figurines voisines qui ont le Trait Tercio Blindé.",
  },
  {
    nom: "Lance-leurres",
    texte:
      "Une Figurine dotée de lance-leurres gagne une Sauvegarde Invulnérable de 5+ contre toute Touche infligée au cours d'une Réaction Interception.",
  },

  /* --- Arsenal des Solar Auxilia (Liber Auxilia) : Règles Spéciales
     d'Unité, transcrites depuis des scans à l'impression dense — texte
     condensé au mécanisme central plutôt que reproduit mot pour mot ;
     à revérifier contre le livre en cas de doute. --- */
  {
    nom: "Ordre Serré",
    texte:
      "Les Figurines ayant cette Règle Spéciale augmentent la valeur de la Règle Spéciale Ligne (X) des Figurines amies voisines qui ont le Trait Tercio d'Infanterie. Si une Figurine de Type Infanterie qui a le Trait Tercio d'Infanterie peut tracer une Ligne de Vue vers au moins une Figurine amie ayant cette Règle Spéciale située à 18 pouces, on ajoute un modificateur de +1 à la valeur de X de la variante de la Règle Spéciale Ligne (X) que possèdent la première Figurine et toutes les autres Figurines de la même Unité.",
  },
  {
    nom: "Tenir la Ligne",
    texte:
      "Les Figurines ayant cette Règle Spéciale confèrent un Jet de Mitigation de Dégâts d'Insensible à la Douleur aux Figurines voisines qui ont le Trait Tercio Veletaris, contre les Attaques de Volée et de Réaction. Toute Figurine de Type Infanterie qui a le Trait Tercio Veletaris et la Règle Spéciale Avant-garde (X) gagne la Règle Spéciale Insensible à la Douleur (5+) contre les Blessures infligées par des Attaques de Tir au cours d'une Réaction ou d'une Attaque de Volée, tant qu'au moins une Figurine de la même Unité se trouve à 18 pouces d'une Figurine amie ayant cette Règle Spéciale.",
  },
  {
    nom: "Frappe Préventive",
    texte:
      "Les Figurines ayant cette Règle Spéciale confèrent la Règle Spéciale Orage de Feu aux Figurines voisines qui ont le Trait Tercio d'Éclaireurs. Toute Figurine qui a le Trait Tercio d'Éclaireurs gagne la Règle Spéciale Orage de Feu tant qu'au moins une Figurine de la même Unité se trouve à 18 pouces d'une Figurine amie ayant cette Règle Spéciale.",
  },
  {
    nom: "Lance-grenade Hermes",
    texte:
      "À l'Étape de Volée de la Procédure de Charge, une Figurine dotée d'un lance-grenade Hermes peut faire une attaque unique avec le profil Frag ou Krak de cette Arme, à la place d'une Attaque de Tir normale.",
  },
  {
    nom: "État-major Suprême de Cohorte",
    texte:
      "Si le Détachement Principal d'une Armée est issu de la Liste d'Armée des Solar Auxilia et inclut au moins une Figurine ayant ce Trait, l'Armée gagne un Point de Réaction bonus.",
  },

  /* --- Réactions Avancées et Posture des Solar Auxilia (Liber
     Auxilia, p. 106-108), accessibles à toute Unité/Figurine qui a le
     Trait Solar Auxilia. Condensées au mécanisme central (Déclencheur/
     Coût/Cible/Processus fondus en un seul texte) plutôt que
     reproduites in extenso, comme les autres Réactions Avancées déjà
     présentes ci-dessus (Frappe Fatale, Chercheur d'Expiation…). --- */
  {
    nom: "Formez les Rangs !",
    texte:
      "Réaction Avancée des Solar Auxilia qui resserre les rangs d'une Unité pour lui conférer une Sauvegarde Invulnérable temporaire. Le Joueur Réactif peut la déclarer à la Sous-phase de Déplacement de la Phase de Mouvement pour une Unité sous son contrôle dont la moindre Figurine a le Trait Solar Auxilia (coût : 1 Point d'Attribution de Réactions). Chaque Figurine de l'Unité Réactive se Déplace pour finir en Contact Socle à Socle avec au moins deux autres Figurines de la même Unité ; l'Unité gagne alors une Sauvegarde Invulnérable de 5+ contre toutes les Attaques de Tir pour le reste du Tour du Joueur Actif.",
  },
  {
    // Étape 2 du Processus remplacée par la version corrigée
    // (sélection à 12" de l'Unité Réagissante, Ligne de Vue non requise,
    // Arme de Bataille et Pivot pour un Véhicule).
    nom: "Appui Feu !",
    texte:
      "Réaction Avancée qui éloigne une Unité du danger en ripostant avec une Arme de Barrage amie. Le Joueur Réactif peut la déclarer à l'Étape 3 d'une Attaque de Tir faite par le Joueur Actif contre une Unité sous son contrôle uniquement composée de Figurines d'Infanterie qui ont le Trait Solar Auxilia, mais pas la Règle Spéciale Massif (X) (coût : 1 Point d'Attribution de Réactions). L'Unité Cible de la Réaction est toujours l'Unité dont l'Attaque de Tir l'a déclenchée. 1. Les Figurines de l'Unité Réactive se Déplacent d'un nombre de pouces au plus égal à leur Initiative, en finissant en Cohésion et à plus de 1\" de toute Figurine ennemie ; si plus aucune n'est alors en Ligne de Vue et/ou à Portée de la moindre Figurine de l'Unité Cible, le Joueur Actif ne peut pas choisir d'autre cible pour cette Unité lors de la Phase de Tir en cours. 2. Une fois que le Joueur Réagissant a résolu ce mouvement, il peut sélectionner une seule Figurine amie possédant le Trait Solar Auxilia et disposant d'une Arme dotée de la Règle Spéciale Barrage (X), située à 12\" ou moins d'au moins une Figurine de l'Unité Réagissante. Cette Figurine effectue immédiatement une Attaque de Tir contre l'Unité Cible avec une seule Arme dotée de la Règle Spéciale Barrage (X), qui peut être effectuée sans Ligne de Vue conformément à cette Règle Spéciale. Si cette Figurine possède le Type Véhicule, il peut s'agir d'une Arme de Bataille (Battle Weapon) et la Figurine peut Pivoter juste avant d'effectuer l'Attaque de Tir. Notez que l'Unité de cette Figurine compte toujours comme ayant effectué une Réaction durant ce Tour de Bataille. 3. Une fois cette Attaque de Tir résolue, Retrait des Pertes compris, on finit de résoudre l'Attaque de Tir initiale qui a déclenché la Réaction.",
  },
  {
    nom: "Baïonnettes aux Canons !",
    texte:
      "Réaction Avancée qui permet à une Unité de Solar Auxilia de riposter à la baïonnette contre une Charge ratée. Le Joueur Réactif peut la déclarer à la fin de l'Étape 5 d'une Charge dont le Jet de Charge a échoué, pour l'Unité qui en était la Cible, composée uniquement de Figurines qui ont le Trait Solar Auxilia (coût : 1 Point d'Attribution de Réactions) : chaque Figurine de l'Unité Réactive dotée d'une Arme ayant le Trait Baïonnette fait ses attaques de mêlée contre l'Unité Assaillante au Rang d'Initiative correspondant, les Figurines Retirées comme Pertes comptant pour la Résolution de Combat.",
  },
  {
    nom: "Salve Méprisante",
    texte:
      "Posture de Défi des Solar Auxilia qui permet de répondre au pistolet plutôt qu'au corps à corps. Une Figurine engagée en Défi qui a le Trait Solar Auxilia peut choisir cette Posture pour faire une unique Attaque de Tir au pistolet contre la Figurine adverse en Défi, dont les Blessures ne peuvent être allouées qu'à cette dernière. Si cette Attaque de Tir la retire comme Perte, on passe directement à l'Étape de Gloire sans Jet de Concentration ; sinon, l'Adversaire gagne automatiquement l'Avantage en Défi.",
  },

  /* --- Doctrines de Cohorte (Liber Auxilia, p. 11-16) : un unique
     choix optionnel par Armée Solar Auxilia (menu « Doctrine de
     Cohorte », js/organigramme.js). Tactica de Cohorte et Détachements
     Additionnels condensés en un seul texte par Doctrine. --- */
  {
    nom: "Cohorte Ultima",
    texte:
      "Doctrine de Cohorte axée sur la masse d'infanterie. Les Figurines ayant le Trait Solar Auxilia d'une Armée qui adhère à cette Doctrine suivent la Règle Spéciale Manœuvres Coordonnées : à chaque Phase de Mouvement, de Tir et d'Assaut, la première Réaction déclarée dont l'Unité Réactive est une Section de Ryeliers a un coût en Points de Réaction modifié de -1 (minimum 0), et une Section de Ryeliers peut effectuer une Réaction de plus par Phase pour un Point d'Attribution de Réactions de moins. Débloque, pour chaque Détachement Auxiliaire de Tercio d'Infanterie de la Feuille d'Armée, un Détachement Auxiliaire de Tercio d'Infanterie supplémentaire sans occuper de Case d'État-major.",
  },
  {
    nom: "Cohorte Solaire",
    texte:
      "Doctrine de Cohorte axée sur l'assaut débarqué. Les Figurines ayant le Trait Solar Auxilia et la Règle Spéciale Avant-garde (X) d'une Armée qui adhère à cette Doctrine ne rendent pas Désordonnée une Charge déclarée pour une Unité entièrement composée de telles Figurines au Tour de Joueur où elle Débarque d'un Dracosan. Débloque, pour chaque Détachement Auxiliaire de Tercio Veletaris de la Feuille d'Armée, un Détachement Auxiliaire de Tercio Veletaris supplémentaire sans occuper de Case d'État-major.",
  },
  {
    nom: "Cohorte de Reconnaissance",
    texte:
      "Doctrine de Cohorte axée sur les escadrons de Sentinelles. Les Figurines de Type Cavalerie ayant le Trait Solar Auxilia d'une Armée qui adhère à cette Doctrine peuvent Contrôler ou Contester des Objectifs, se déplacer plus loin au cours d'une Réaction Se Dérober, et portent leur Caractéristique d'Initiative à 5 pour cette Réaction. Débloque, pour chaque Détachement Auxiliaire de Tercio d'Éclaireurs de la Feuille d'Armée, un Détachement Auxiliaire de Tercio d'Éclaireurs supplémentaire sans occuper de Case d'État-major.",
  },
  {
    nom: "Cohorte Mécanisée",
    texte:
      "Doctrine de Cohorte axée sur le soutien blindé. Les Figurines de Type Véhicule (hors Sous-type Aéronef) ayant le Trait Solar Auxilia d'une Armée qui adhère à cette Doctrine peuvent se Déplacer tout en bénéficiant de la Règle Spéciale Lourde (X) ; si elles ne se déplacent pas de plus de 4 pouces à la Phase de Mouvement et ne Foncent pas, elles comptent comme étant à l'Arrêt ce Tour pour toute variante Lourde (X) de leurs Armes. Débloque, pour chaque Détachement Auxiliaire de Tercio Blindé de la Feuille d'Armée, un Détachement Auxiliaire de Tercio Blindé supplémentaire sans occuper de Case d'État-major.",
  },
  {
    nom: "Cohorte de Siège",
    texte:
      "Doctrine de Cohorte axée sur l'artillerie lourde. Les Figurines ayant le Trait Solar Auxilia d'une Armée qui adhère à cette Doctrine améliorent de +1 la valeur de X de la Règle Spéciale Fixation (X) de leurs Armes ayant la Règle Spéciale Barrage (X), et de toute Arme dotée à la fois de Barrage (X) et Fixation (X). Débloque, pour chaque Détachement Auxiliaire de Tercio d'Artillerie de la Feuille d'Armée, un Détachement Auxiliaire de Tercio d'Artillerie supplémentaire sans occuper de Case d'État-major.",
  },
  {
    nom: "Cohorte de Fer",
    texte:
      "Doctrine de Cohorte qui intègre des automates du Mechanicum aux Sections de Ryeliers. Chaque Figurine d'une Unité de Section de Ryeliers d'une Armée qui adhère à cette Doctrine gagne la Règle Spéciale Sacrifiable (1). Débloque le Détachement Auxiliaire de Tercio de Fer, qui permet de sélectionner des Unités de Manipule Castellax Destructor, de Technoprêtre, de Manipule de Combat Castellax ou de Cohorte Thallax (Liber Mechanicum, non transcrites sur ce site) — les Figurines sélectionnées y remplacent leur Trait [Mechanicum]/Cybernetica/Reductor par le Trait de Faction Tercio de Fer.",
  },
  {
    // Journal Tactica : Prospero Burns.
    nom: "Cohorte Oblitum",
    texte:
      "Doctrine de Cohorte réservée aux Armées d'Allégeance Loyaliste, axée sur le psycho-conditionnement. Les Figurines ayant le Trait Solar Auxilia d'une Armée qui adhère à cette Doctrine suivent deux Règles Spéciales. Psycho-conditionné : ces Figurines ignorent les modificateurs négatifs de Commandement et ne peuvent jamais en subir sur leur Caractéristique de Commandement, mais quand une Unité entièrement composée de telles Figurines est choisie pour marquer un Objectif ou déclarée comme Unité Réactive d'une Réaction, elle doit d'abord réussir un Test de Volonté avant que des Points de Victoire ne soient marqués ou que l'Attribution de Réactions ne soit dépensée ; en cas d'échec, l'Unité gagne aussitôt le Statut Sonnée et ne marque pas l'Objectif ou ne poursuit pas la Réaction (d'autres Unités éligibles du Joueur peuvent toujours marquer cet Objectif). Mandat Impérial : ces Figurines gagnent le Trait Serres de l'Empereur, peuvent être incluses dans un Détachement Allié d'une Armée Legio Custodes, et l'Armée ne peut jamais avoir de Désignation de Legiones Auxilia. Débloque, pour chaque Détachement Auxiliaire de Tercio Veletaris de la Feuille d'Armée, un Détachement Auxiliaire de Tercio Hilote sans occuper de Case d'État-major, lié au Détachement qui inclut la Section d'État-major Veletaris ayant débloqué ce Tercio Veletaris — ses Unités sont issues de la Liste d'Armée de l'Imperialis Militia (non transcrite sur ce site).",
  },
  {
    // Journal Tactica : The Battle for the Signus Cluster.
    nom: "Cohorte Sublime",
    texte:
      "Doctrine de Cohorte réservée aux Armées d'Allégeance Renégate, vouée au culte de Slaanesh. Les Figurines ayant le Trait Solar Auxilia d'une Armée qui adhère à cette Doctrine suivent la Règle Spéciale Disciples de la Douleur : elles gagnent le Trait Slaanesh et la Règle Spéciale Vif (1) ; une telle Figurine de Sous-type Commandement gagne en outre le Trait Psyker et la Discipline Psychique Ravissement (Enraptura), et ne peut recevoir aucune autre Discipline Psychique. Débloque, pour chaque Détachement Auxiliaire de Tercio d'Infanterie de la Feuille d'Armée, un Détachement Antemasque sans occuper de Case d'État-major, lié au même Détachement que ce Tercio d'Infanterie — ses Cases n'accueillent que des Unités de la Liste d'Armée des Démons de Slaanesh.",
  },

  /* --- Réactions Avancées « Legiones Auxilia » (livre Legiones
     Auxilia intégré au Liber Auxilia, p. 50-84) : accessibles quand une
     Armée Solar Auxilia adopte la Désignation de Legiones Auxilia
     correspondante (menu « Désignation de Legiones Auxilia » des
     paramètres de la partie, voir DESIGNATIONS_LEGIONES_AUXILIA,
     js/organigramme-data.js), réservée aux Détachements Principaux
     dont la moindre Figurine n'a pas d'autre Trait [Legiones Astartes]
     que celui de la Légion indiquée. Condensées ici en référence
     (texte de règle uniquement, fluff omis) plutôt que reproduites
     avec la structure Déclencheur/Coût/Cible/Processus intégrale du
     livre — une par Légion transcrite dans ce livre, dans l'ordre des
     Légions (voir la table des Légions, CLAUDE.md). --- */
  {
    nom: "Abattez-le!",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Chasseurs Calibanites (Ire Légion, Dark Angels). Le Joueur Réactif peut la déclarer à la fin de l'Étape 5 d'une Charge réussie du Joueur Actif dont l'Unité Assaillante inclut une Figurine de Type Marcheur/Automate ou de Sous-type Maléfique ayant Massif (3) ou plus, contre une Unité Cible composée uniquement de Figurines qui ont le Trait Solar Auxilia (coût : 1 Point d'Attribution de Réactions) : chaque Figurine de l'Unité Réactive dotée d'une Arme ayant la Règle Spéciale Détonation attaque aussitôt l'Unité Assaillante comme si elle lui était Engagée à ce Rang d'Initiative, les Pertes infligées comptant pour la Résolution de Combat.",
  },
  {
    nom: "Redoubler",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Palatins Archites (IIIe Légion, Emperor's Children). Le Joueur Réactif peut la déclarer à la Sous-phase de Moral de la Phase de Tir, quand une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia mais pas la Règle Spéciale Massif (X) réussit un Test de Sang-froid ou de Commandement pour éviter un Statut Tactique (coût : 1 Point d'Attribution de Réactions) : cette Unité fait un Déplacement standard (sans Foncer), puis chaque Unité amie non-Véhicule ayant le Trait Solar Auxilia à 12 pouces peut à son tour se Déplacer d'un nombre de pouces égal à sa Caractéristique d'Initiative, ce Déplacement comptant comme une Réaction à ce Tour de Bataille.",
  },
  {
    nom: "Endurer la Tourmente",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Thorakites Sélucides (IVe Légion, Iron Warriors). Le Joueur Réactif peut la déclarer à la Sous-phase de Moral de la Phase de Tir, quand une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie ou Cavalerie qui ont le Trait Solar Auxilia est censée gagner le Statut Tactique Fixée, Sonnée ou Neutralisée après un Test de Caractéristique raté (coût : 1 Point d'Attribution de Réactions) : l'Unité ne gagne pas ce Statut, comme si le Test avait été réussi.",
  },
  {
    nom: "Terrain d'Élection",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Limitanei Chogoriens (Ve Légion, White Scars). Une fois par Bataille, le Joueur Réactif peut la déclarer gratuitement à la Sous-phase de Résolution de la Phase d'Assaut, quand un Test de Panique est raté pour une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia, dont au moins une Figurine est à 3 pouces d'un Objectif : l'Unité ne gagne pas le Statut En Déroute, et la Bataille passe directement à l'Étape de Répercussions, où le Joueur Réactif doit déclarer l'option Tenir pour cette Unité.",
  },
  {
    nom: "Frappe de Chasseur",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Kaerls Fenrissiens (VIe Légion, Space Wolves). Une fois par Bataille, le Joueur Réactif peut la déclarer gratuitement quand une Unité ennemie finit d'entrer en jeu depuis les Réserves, en Ligne de Vue d'une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia mais pas la Règle Spéciale Massif (X) : cette Unité se Déplace droit vers l'Unité ennemie (sans droit de Foncer) puis fait un Jet de Charge contre elle, avec Mouvement de Charge et Verrouillage en Combat en cas de succès.",
  },
  {
    nom: "Rempart Inexpugnable",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Phalangites d'Inwit (VIIe Légion, Imperial Fists). Le Joueur Réactif peut la déclarer au début de l'Étape 3 d'une Attaque de Tir du Joueur Actif contre une Unité sous son contrôle composée uniquement de Figurines qui ont le Trait Solar Auxilia mais pas la Règle Spéciale Massif (X), dont la majorité jouit de la Sauvegarde de Couvert (coût : 1 Point d'Attribution de Réactions) : toutes les Figurines de l'Unité Réactive gagnent +1 en Endurance (jusqu'à un maximum de 4) pour la durée de cette Phase de Tir.",
  },
  {
    nom: "Brouillard de Combat",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Damnatii Nostramiens (VIIIe Légion, Night Lords). Le Joueur Réactif peut la déclarer à la Sous-phase de Moral de la Phase de Tir, quand une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia est censée gagner le Statut En Déroute après un Test de Commandement raté (coût : 1 Point d'Attribution de Réactions) : l'Unité ne gagne pas ce Statut, mais gagne aussitôt les Règles Spéciales Négligence et Impact (A) pour le reste de la Bataille, et perd toute version de Ligne (X) ainsi que ses éventuels Traits Tercio d'Infanterie/Vétéranis/d'Artillerie.",
  },
  {
    nom: "Contre-assaut",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Elevatii Saiphains (IXe Légion, Blood Angels). Le Joueur Réactif peut la déclarer à l'Étape 2 de la Sous-phase de Déplacement, quand une Unité ennemie termine son Déplacement à 6 pouces et en Ligne de Vue d'une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia mais pas la Règle Spéciale Massif (X) (coût : 1 Point d'Attribution de Réactions) : l'Unité Réactive fait aussitôt un Jet de Charge contre cette Unité ennemie, sans Test de Sang-froid en cas d'échec.",
  },
  {
    nom: "Augmentations Cérébrales",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Suaire de Chaînes Médusien (Xe Légion, Iron Hands). Le Joueur Réactif peut la déclarer à la Sous-phase de Moral de la Phase de Tir, ou à l'Étape Faire les Tests de Panique de la Phase d'Assaut, quand une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia mais pas la Règle Spéciale Massif (X) est censée gagner le Statut En Déroute (coût : 1 Point d'Attribution de Réactions) : l'Unité ne gagne pas ce Statut, mais subit aussitôt D3 blessures automatiques ignorant les Sauvegardes d'Armure et de Couvert (Sauvegardes Invulnérables et Jets de Mitigation de Dégâts autorisés).",
  },
  {
    nom: "Le Dû du Boucher",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Thraexii Nagrakals (XIIe Légion, World Eaters). Le Joueur Réactif peut la déclarer à la Sous-phase de Résolution de la Phase d'Assaut, quand une Unité ennemie se déplace dans le cadre d'une option de Répercussions de Désengagement ou de Retraite et se trouve en Ligne de Vue d'une Unité sous son contrôle composée uniquement de Figurines qui ont le Trait Solar Auxilia et ne sont pas Verrouillées en Combat (coût : 1 Point d'Attribution de Réactions) : l'Unité Réactive fait aussitôt une Attaque de Tir contre cette seule Unité ennemie.",
  },
  {
    nom: "Combinaison Interarmes",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Haute Garde d'Ultramar (XIIIe Légion, Ultramarines). Le Joueur Réactif peut la déclarer au début de l'Étape 3 d'une Attaque de Tir du Joueur Actif contre une Unité sous son contrôle composée uniquement de Figurines qui ont le Trait Solar Auxilia (coût : 1 Point d'Attribution de Réactions). L'Unité Réactive fait aussitôt une Attaque de Tir contre l'Unité Assaillante ; si elle lui fait perdre au moins un Point de Vie après Sauvegardes et Mitigations, la Charge de cette dernière devient aussitôt une Charge Désordonnée.",
  },
  {
    nom: "Perdurer",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Ambaxtoi de Barbarus (XIVe Légion, Death Guard). Le Joueur Réactif peut la déclarer à la Phase de Tir, à la fin de l'Étape 11 d'une Attaque de Tir du Joueur Actif qui entraînerait un Test de Panique pour Pertes contre une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia mais pas la Règle Spéciale Massif (X) (coût : 1 Point d'Attribution de Réactions), pour éviter ce Test : l'Unité Réactive fait ensuite une Attaque de Tir au Jugé contre une Unité ennemie en Ligne de Vue au choix du Joueur Réactif, puis le Test de Panique évité est résolu normalement.",
  },
  {
    nom: "Choc Psy",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Gardespire Prosperienne (XVe Légion, Thousand Sons). Le Joueur Réactif peut la déclarer à la Phase de Tir, à la fin de l'Étape 11 d'une Attaque de Tir du Joueur Actif qui entraînerait un Test de Panique pour Pertes contre une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia mais pas la Règle Spéciale Massif (X) (coût : 1 Point d'Attribution de Réactions) : l'Unité Réactive subit aussitôt un résultat du Tableau des Périls du Warp, puis on résout immédiatement un autre résultat du Tableau des Périls du Warp contre l'Unité qui a fait l'Attaque de Tir, avant que la Phase de Tir du Joueur Actif ne continue normalement.",
  },
  {
    nom: "Harangue du Maître de Guerre",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Chasseurs de Têtes Cthoniens (XVIe Légion, Sons of Horus). Le Joueur Réactif peut la déclarer à la Sous-phase de Déroute de la Phase de Mouvement, quand une Unité sous son contrôle composée uniquement de Figurines qui ont le Trait Solar Auxilia fait son Mouvement de Retraite (coût : 1 Point d'Attribution de Réactions) : cette Unité fait un Déplacement vers une ou plusieurs Unités ennemies voisines au lieu de Foncer normalement, puis chaque Unité amie composée uniquement de Figurines ayant le Trait Solar Auxilia à 12 pouces peut à son tour se Déplacer d'un nombre de pouces égal à sa Caractéristique d'Initiative, en Cohésion, ce Déplacement comptant comme une Réaction à ce Tour de Bataille.",
  },
  {
    nom: "Déplacement",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Vélites de Therion (XIXe Légion, Raven Guard). Le Joueur Réactif peut la déclarer au début de l'Étape 4 du processus de Charge de n'importe quelle Charge déclarée par le Joueur Actif qui cible une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia mais pas la Règle Spéciale Massif (X) (coût : 1 Point d'Attribution de Réactions) : l'Unité Réactive se Déplace jusqu'à sa Caractéristique d'Initiative en pouces en Cohésion, puis fait une Attaque de Volée contre l'Unité qui a déclaré la Charge, ses Armes de Tir gagnant le Trait Assaut pour l'occasion, avant que le Joueur Actif ne passe normalement à l'Étape 4 de la Charge.",
  },
  {
    nom: "Diversion",
    texte:
      "Réaction Avancée de la Désignation de Legiones Auxilia Vindictaires Sparatoi (XXe Légion, Alpha Legion). Le Joueur Réactif peut la déclarer à l'Étape 3 d'une Attaque de Tir du Joueur Actif contre une Unité sous son contrôle composée uniquement de Figurines de Type Infanterie qui ont le Trait Solar Auxilia mais pas la Règle Spéciale Massif (X) (coût : 1 Point d'Attribution de Réactions), si une autre Unité amie sans Massif (X) se trouve à 12 pouces et est à portée de toutes les Armes déclarées par le Joueur Actif : le Joueur Actif doit aussitôt faire un Test de Sang-froid pour l'Unité Cible d'origine ; s'il échoue, l'Attaque de Tir se poursuit contre cette autre Unité, désormais Cible à sa place.",
  },

  /* --- Arsenal des Taghmata du Mechanicum (Liber Mechanicum) : Règles
     Spéciales d'Unité citées par les profils du livre. --- */
  {
    nom: "Méditation Martiale",
    texte:
      "Une Figurine ayant cette Règle Spéciale peut relancer un Jet de Concentration raté en Défi, une fois par Défi.",
  },
  {
    nom: "Rite de la Pensée Pure",
    texte:
      "Une Figurine ayant cette Règle Spéciale ignore les effets de la Règle Spéciale Peur (X), et ne peut jamais gagner le Statut Tactique En Déroute : elle est Retirée comme Perte à la place si elle devait le gagner.",
  },
  {
    nom: "Égide de Souffrance",
    texte:
      "Une Figurine ayant cette Règle Spéciale ignore les modificateurs négatifs à ses Caractéristiques dus à une perte de Points de Vie.",
  },
  {
    nom: "Boucliers Réfracteurs Phasés",
    texte:
      "Une Figurine ayant cette Règle Spéciale gagne une Sauvegarde Invulnérable de 5+.",
  },
  {
    nom: "Compact",
    texte:
      "Une Figurine ayant cette Règle Spéciale ne bloque pas les Lignes de Vue, et ne peut être choisie comme Cible d'une Attaque de Tir tant qu'une autre Figurine de Type non-Automate de son Unité est plus proche du tireur et en Ligne de Vue.",
  },
  {
    nom: "Autonomie Limitée",
    texte:
      "Une Unité entièrement composée de Figurines ayant cette Règle Spéciale ne peut jamais Contrôler ni Contester un Objectif, et ne peut pas être choisie comme Cible d'une Charge tant qu'une autre Unité ennemie est une Cible valide.",
  },
  {
    nom: "Automates Réparateurs",
    texte:
      "Au lieu de faire une Attaque de Tir ou de Mêlée, une Figurine ayant cette Règle Spéciale peut tenter de réparer une Figurine amie de Type Véhicule ou Automate à 3 pouces, comme la Règle Spéciale Guerrier-artisan (2).",
  },
  {
    nom: "Maître des Machines",
    texte:
      "Une Figurine ayant cette Règle Spéciale peut relancer une fois par Rite invoqué un Test d'Invocation raté pour un Rite Cybertheurgique qu'elle connaît.",
  },
  {
    nom: "Trône de Commandement",
    texte:
      "Une Figurine ayant cette Règle Spéciale confère un bonus de +1 aux Tests de Commandement des Figurines amies à 12 pouces qui ont un Trait de Faction Mechanicum.",
  },
  {
    // Arme de personnage (Archimagos Draykavac, Mechanicum).
    nom: "Héritage de Ruse",
    texte:
      "Une Figurine ayant cette Règle Spéciale peut être retirée du jeu sans donner de Point de Victoire à l'Adversaire. À la Sous-phase des Effets de la Phase de Fin de n'importe quel Tour où le Joueur en Contrôle est le Joueur Actif, il a le droit d'activer cette Règle Spéciale (impossible si la Figurine est Verrouillée en Combat) : on fait un Test de Sang-froid pour elle, avec +1 par Unité ennemie à 12\", +1 par Statut Tactique (hors En Déroute) auquel elle est sujette, et -2 si elle est sujette au Statut Tactique En Déroute. Si le Test est réussi, la Figurine est aussitôt retirée du jeu sans compter comme Perte ; s'il est raté, il ne se passe rien et on pourra retenter à un Tour ultérieur.",
  },
  {
    // Arme de personnage (Archimagos Draykavac, Mechanicum).
    nom: "Assaut au Liquifractor",
    texte:
      "Posture disponible à une Figurine qui a cette Règle Spéciale tant qu'elle est engagée en Défi. Si elle la choisit, le Joueur en Contrôle jette un Dé additionnel à l'Étape de Concentration et défausse le résultat le plus élevé ; puis, à l'Étape de Frappe, la Figurine fait une Attaque de Tir avec son Liquifractor avant que le protagoniste et l'antagoniste ne fassent la moindre attaque. Cette Attaque de Tir doit cibler la Figurine adverse en Défi et toutes les Blessures infligées doivent lui être allouées ; on considère qu'elle se trouve à une portée de 1\" et en Ligne de Vue.",
  },
  {
    nom: "Contrôleur (X)",
    texte:
      "Une Figurine ayant le Trait Cybertheurge et cette Règle Spéciale peut Invoquer jusqu'à X Rites Cybertheurgiques par Tour de Bataille, au lieu d'un seul.",
  },
  {
    // Option d'Arcane du Techno-arcane Archimandrite (Liber Mechanicum,
    // p. 45) : +10 Points, réservée à un Archimagos ou Archimagos sur
    // Abéant qui a le Trait Archimandrite ET occupe un Choix de Quartier
    // Général. Le nom exact du livre est « Theurgika Maximus » (et non
    // « Maxima », orthographe fautive d'une transcription antérieure sur
    // l'Archimagos Scoria, corrigée depuis).
    nom: "Theurgika Maximus",
    texte:
      "Une Figurine ayant cette Règle Spéciale peut utiliser deux Rites Cybertheurgiques par Tour. On peut Invoquer deux Rites Cybertheurgiques par Tour pour une Unité qui inclut une Figurine ayant cette Règle Spéciale, mais on doit Invoquer chaque Rite à une Phase différente, et la Figurine ayant cette Règle Spéciale doit être le Focus des deux Rites. En outre, on ignore les restrictions basées sur les Traits de Faction quand on sélectionne des Rites Cybertheurgiques pour une Figurine ayant cette Règle Spéciale.",
  },

  /* --- Cybertheurgie (Liber Mechanicum, p. 53-65) : condensée au
     mécanisme central plutôt que reproduite in extenso — le livre
     reste la référence en cas de doute. --- */
  {
    nom: "Cybertheurge",
    texte:
      "Seule une Figurine qui a ce Trait peut Invoquer un Rite Cybertheurgique, et seulement un Rite qu'elle connaît (listé sur son Profil ou pris en Option). Une fois par Tour de Bataille, en tant que Joueur Actif, elle peut Invoquer un Rite Cybertheurgique qu'elle connaît, avant son propre Déplacement, avant une de ses Attaques de Tir, ou avant de déclarer une Charge pour son Unité — via un Test d'Invocation (Test d'Intelligence modifié par la Difficulté du Rite et divers facteurs de Ligne de Vue/portée/Trait), qui applique les effets du Rite à l'Unité Cible en cas de réussite.",
  },
  {
    nom: "Rétroaction Cybertheurgique",
    texte:
      "Certains Rites ou Statuts Cybertheurgiques infligent une Rétroaction Cybertheurgique à une Unité : chaque Figurine subit 1 Blessure avec une PA de « - » et des Dégâts de 1, sans Jet de Blessure ni Sauvegarde de Couvert/Invulnérable (Sauvegardes d'Armure autorisées). Une Figurine de Type Véhicule ne subit qu'une seule Touche Superficielle par Rétroaction Cybertheurgique, sans Jet de Pénétration de Blindage.",
  },
  {
    // Journal Tactica : Battle of Tallarn, Cohortes Vagus (Avantages
    // Principaux Vagus, voir js/organigramme-data.js).
    nom: "Corruption du Cortex",
    texte:
      "Les automates laissés trop longtemps sans surveillance subissent souvent une grave dégradation logique. Une Unité qui inclut au moins une Figurine ayant cette Règle Spéciale ne peut être rejointe par aucune autre Figurine, et aucune Figurine ayant cette Règle Spéciale ne peut être la cible d'un Rite Cybertheurgique invoqué pour une Figurine amie.",
  },
  {
    nom: "Vagus",
    texte:
      "Trait des Cohortes Vagus (Journal Tactica : Battle of Tallarn) : toute Figurine d'un Détachement Cohortes Vagus qui a le Trait Cybernetica le remplace par ce Trait. Les Avantages Principaux Vagus ne peuvent être choisis que pour une Case Principale occupée par une Unité composée uniquement de Figurines ayant ce Trait.",
  },
  {
    nom: "Statut Cybertheurgique : Accélérer",
    texte:
      "Une Figurine sujette à ce Statut gagne +1 à ses Caractéristiques de Mouvement et d'Initiative (ou +3 à sa Caractéristique de Mouvement si elle en a une de Base 0 ou « - », sans effet si elle n'en a pas).",
  },
  {
    nom: "Statut Cybertheurgique : Fortifier",
    texte:
      "Une Figurine sujette à ce Statut gagne +1 à ses Caractéristiques de Force et d'Endurance (ou +1 à la Valeur de Blindage d'une Face choisie par le Joueur en Contrôle si elle n'a pas de Caractéristique d'Endurance, sans dépasser 14).",
  },
  {
    nom: "Statut Cybertheurgique : Guider",
    texte:
      "Une Figurine sujette à ce Statut gagne +1 à ses Caractéristiques de Capacité de Tir et de Capacité de Combat.",
  },
  {
    nom: "Statut Cybertheurgique : Négation",
    texte:
      "Une Figurine sujette à ce Statut Cybertheurgique Hétérodoxe ne gagne ni bonus ni malus. Quand il s'applique à au moins une Figurine d'une Unité, on défausse tous les autres Statuts Cybertheurgiques de l'ensemble des Figurines de ladite Unité (Rétroaction Cybertheurgique immédiate, qu'il y en ait eu ou non), et aucune de ces Figurines ne peut gagner de nouveau Statut Cybertheurgique tant qu'au moins une Figurine de l'Unité reste sujette à Négation.",
  },
  {
    nom: "Hétérodoxe",
    texte:
      "Une Figurine qui a ce Trait doit avoir le Trait d'Allégeance Renégat, et peut sélectionner des Rites/Statuts Cybertheurgiques Hétérodoxes en plus des Rites Standard/de Sous-faction qu'elle connaît déjà. Une Figurine qui a le Trait Malagra ne peut jamais avoir le Trait Hétérodoxe.",
  },
  {
    nom: "Maléfique",
    texte:
      "Une Unité entièrement composée de Figurines de ce Sous-type ne peut jamais gagner de Statut Tactique, et ne peut être Ralliée que par une Figurine qui peut elle-même gagner des Statuts Tactiques et se retrouver En Déroute ; quand elle est censée gagner un Statut Tactique, elle subit à la place D3 Blessures automatiques (PA 2, Dégâts 1, aucune Sauvegarde possible). Les Figurines de ce Sous-type ne sont pas affectées par les Règles Spéciales qui modifient négativement leur Commandement, leur Volonté ou leur Intelligence, et aucune Figurine qui n'est pas elle-même Maléfique ne peut rejoindre, ni être rejointe par, une telle Figurine.",
  },
  {
    // FAQ octobre 2026. Exception à « Maléfique » ci-dessus, pour les
    // Cybertheurges Hétérodoxes devenus Maléfiques.
    nom: "Hétérodoxistes",
    texte:
      "FAQ octobre 2026. Une Figurine possédant le Trait Hétérodoxe et le Sous-type Maléfique peut voir ses Caractéristiques modifiées dans le but d'Invoquer des Rites Cybertheurgiques. Ce changement constitue une exception spécifique aux Règles s'appliquant aux Figurines possédant le Sous-type Maléfique.",
  },
  {
    // Superviseur (État-major, Legiones Astartes) : voir
    // js/unites-data.js. Texte remplacé par la FAQ octobre 2026.
    nom: "Maître des Auxilia",
    texte:
      "FAQ octobre 2026. Si une Figurine possédant cette Règle Spéciale rejoint une Unité ayant le Trait Solar Auxilia ou Imperialis Militia, les Caractéristiques de Commandement et de Sang-froid des Figurines de cette Unité ne sont pas réduites de ce fait, mais peuvent être modifiées normalement par d'autres règles.",
  },

  /* --- Techno-arcanes Majeurs (Liber Mechanicum, p. 45-51) : chacun
     confère un Bénéfice d'Arcane passif et débloque un Détachement
     d'Apex thématique quand une Figurine de Rôle Tactique Quartier
     Général qui a ce Trait est incluse dans l'Armée (voir js/
     organigramme-data.js — non câblé en Détachement interactif ici,
     le débloqueur étant un Trait choisi en Option et non une Unité
     précise). Options d'Arcane (avantages/postures propres à chaque
     Techno-arcane) condensées dans le même paragraphe. --- */
  {
    nom: "Archimandrite",
    texte:
      "Techno-arcane Majeur : Bénéfice d'Arcane L'Engramme d'Autorité (+1 aux Caractéristiques de Base de Commandement et de Sang-froid, et peut rejoindre des Unités d'un Trait de Faction différent sans pénalité). Option d'Arcane Theurgika Maximus (+10 Points, Quartier Général seulement) : la Figurine peut Invoquer deux Rites Cybertheurgiques par Tour, en ignorant les restrictions de Trait de Faction. Débloque le Détachement d'Apex Le Cœur du Pouvoir (Suites) si une Figurine Archimandrite occupe une Case de Quartier Général.",
  },
  {
    nom: "Cybernetica",
    texte:
      "Techno-arcane Majeur : Bénéfice d'Arcane Le Deus Machina (une Unité qui inclut au moins un Archimagos/Magos/Technoprêtre et une Figurine de Type Automate qui ont ce Trait peut Contrôler ou Contester un Objectif). Avantage Principal du Mechanicum Parangon de Métal (Unité entièrement Cybernetica seulement) : +4 Commandement/Intelligence/Volonté, +1 Initiative/Capacité de Combat et Sous-type Sergent à une Figurine. Débloque le Détachement d'Apex Manipule de Commandement (1 Appui, 1 Élite et 1 Engins de Guerre, toutes Principales ; Automates uniquement) si une Figurine Cybernetica occupe une Case de Quartier Général.",
  },
  {
    nom: "Lacrymaerta",
    texte:
      "Techno-arcane Majeur : Bénéfice d'Arcane Une Servitude Sans Fin (utilise Guerrier-artisan (X) pour rendre des Points de Vie aux Figurines de Type Infanterie, en plus de Coque/Véhicule/Marcheur/Automate ; les Figurines de Cénacle de Technoserfs ciblées gagnent en outre une option de Réassembler, ajoutant des Figurines à l'Unité). Avantage Principal du Mechanicum Spécimens de Choix (Unité entièrement Lacrymaerta d'Infanterie seulement) : +2 Force, +1 Points de Vie de Base. Débloque le Détachement d'Apex La Panoplie de Cruauté (Assaut Lourd, Unités de Cohorte d'Ursarax uniquement) si une Figurine Lacrymaerta occupe une Case de Quartier Général.",
  },
  {
    nom: "Myrmidax",
    texte:
      "Techno-arcane Majeur : Bénéfice d'Arcane La Force des Âges (+1 Points de Vie de Base, gagne Méditation Martiale et Avance Implacable, et Massif (3) — ou +3 à une valeur de Massif (X) déjà présente — pour le Sous-type Champion). Posture du Mechanicum La Voie du Myrmidon : Attaque de Tir bonus avant les autres attaques en Défi, avec une seule Arme dépourvue d'Explosion (X)/Souffle/Barrage. Débloque le Détachement d'Apex L'Ost de Destruction (Elite, Unités ayant le Trait Myrmidax uniquement) si une Figurine Myrmidax occupe une Case de Quartier Général.",
  },
  {
    nom: "Malagra",
    texte:
      "Techno-arcane Majeur : Bénéfice d'Arcane Même les Immortels Peuvent Avoir Peur (-1 Capacité de Combat/Capacité de Tir aux Figurines ennemies de Sous-type [Maléfique] à 12\" d'une Unité comprenant une Figurine Malagra, sans effet sur les Unités entièrement Maléfique). Posture du Mechanicum Pouvoir de l'Esprit de la Machine (répartit le bonus de la variante Guerrier-artisan (X) de la Figurine sous contrôle entre Capacité de Combat/Force/Attaques/Initiative, après un Test d'Intelligence). Débloque le Détachement d'Apex Supplice du Jugement (Quartier Général, Unités d'Arcuitor Magisterium uniquement, non liées aux Détachements Auxiliaires) si une Figurine Malagra occupe une Case de Quartier Général.",
  },
  {
    nom: "Macrotek",
    texte:
      "Techno-arcane Majeur : Bénéfice d'Arcane Protecteur de Fer (une Figurine amie de Type Véhicule non Super-lourd à 3\" d'une Figurine Macrotek gagne une Sauvegarde Invulnérable de 6+, non cumulable). Avantage Principal du Mechanicum Convoyeur Principal (Unité composée d'une seule Figurine de Type Véhicule non Super-lourd seulement) : +1 Blindage Avant/Flanc (max 14), +2 Points de Coque, et +2 Capacité de Transport si Sous-type Transport. Débloque le Détachement d'Apex Phalange de Fer (Blindés, Figurines de Type Véhicule dotées de l'Avantage Convoyeur Principal uniquement) si une Figurine Macrotek occupe une Case de Quartier Général.",
  },
  {
    nom: "Reductor",
    texte:
      "Techno-arcane Majeur : Bénéfice d'Arcane Brise-muraille (+1 à la Force de toutes les Touches infligées par une Unité comprenant une Figurine Reductor contre un Bâtiment, une Fortification ou un Véhicule à l'Arrêt ; interdit la Réaction Avancée Mur de Boucliers! pour l'Unité Cible). Avantage Principal du Mechanicum Principe Thallaxi (Unité de Cohorte de Thallax seulement) : Sauvegarde Invulnérable de Base à 5+ et +1 Commandement de Base. Débloque le Détachement d'Apex Cohorte de Commandement Thallax (Quartier Général, Unités de Cohorte de Thallax uniquement) si une Figurine Reductor occupe une Case de Quartier Général.",
  },

  /* --- Rites Cybertheurgiques nommés (Liber Mechanicum, p. 56-65) :
     chacun a une Difficulté et une Portée propres au Test d'Invocation
     (voir Cybertheurge ci-dessus), condensées ici avec l'Effet. --- */
  {
    nom: "Rite : Interruption de Programme",
    texte:
      "Rite Cybertheurgique Standard (Difficulté 4, Portée 18\") : cible une Unité amie non Verrouillée en Combat, de Type Automate/Véhicule ou ayant le Trait Cybertheurge, sans Figurine de Sous-type Super-lourd ou Chevalier. Confère à toutes ses Figurines un même Statut Cybertheurgique au choix (Accélérer, Fortifier ou Guider), retiré à la prochaine Phase de Début (avec Rétroaction Cybertheurgique s'il n'a pas servi à une Réaction).",
  },
  {
    nom: "Rite : Purge de Cogitateur",
    texte:
      "Rite Cybertheurgique Standard (Difficulté 3, Portée 12\") : cible une Unité ennemie non Verrouillée en Combat, de Type Automate/Marcheur/Véhicule ou ayant le Trait Cybertheurge. Retire aussitôt tous les Statuts Cybertheurgiques de l'Unité Cible (Rétroaction Cybertheurgique au retrait, infligeant alors 2 Blessures par Figurine au lieu d'une).",
  },
  {
    nom: "Rite : Réacteurs Suralimentés",
    texte:
      'Rite Cybertheurgique Standard (Difficulté 2, Portée 12") : mêmes Cible et effet que le Rite Interruption de Programme (Statut Accélérer, Fortifier ou Guider), mais ne peut pas cibler une Unité qui inclut une Figurine de Sous-type Super-lourd ou Chevalier ; se résout immédiatement.',
  },
  {
    nom: "Rite : Protocoles Oméga",
    texte:
      'Rite Cybertheurgique Lacrymaerta (Difficulté 4, Portée 12") : cible une Unité amie non Verrouillée en Combat, entièrement composée de Figurines Lacrymaerta. Retire tous ses Statuts Cybertheurgiques (Rétroaction Cybertheurgique au retrait) ; si une Figurine de l\'Unité Cible est Retirée comme Perte par cette Rétroaction, toutes les autres Unités présentes à 6" (amies et ennemies) subissent chacune deux Touches de Force 6, PA 5, Dégâts 1, qui ne comptent pas pour la Résolution de Combat.',
  },
  {
    nom: "Rite : Protocoles de la Chair",
    texte:
      'Rite Cybertheurgique Lacrymaerta (Difficulté 2, Portée 12") : cible une Unité amie non Verrouillée en Combat, entièrement composée de Figurines Lacrymaerta. Confère le Statut Cybertheurgique Accélérer ou Fortifier, retiré à la prochaine Phase de Début (Rétroaction Cybertheurgique au retrait).',
  },
  {
    nom: "Rite : Portail Déverrouillé",
    texte:
      "Rite Cybertheurgique Reductor (Difficulté 3, Portée 6\") : cible un Bâtiment, une Fortification, ou une Unité non Verrouillée en Combat composée d'une seule Figurine de Type Véhicule. Force toutes les Figurines Embarquées de l'Unité Cible à Débarquer d'Urgence aussitôt, puis inflige une Rétroaction Cybertheurgique à l'Unité Cible ; se résout immédiatement.",
  },
  {
    nom: "Rite : Coupure d'Antalgique",
    texte:
      'Rite Cybertheurgique Reductor (Difficulté 3, Portée 24") : cible une Unité amie non Verrouillée en Combat, entièrement composée de Figurines Reductor. Confère un même Statut Cybertheurgique au choix (Accélérer, Fortifier ou Guider), retiré à la prochaine Phase de Début (Rétroaction Cybertheurgique au retrait).',
  },
  {
    nom: "Rite : Fureur des Âges",
    texte:
      'Rite Cybertheurgique Ésotérique, réservé aux Cybertheurges Myrmidax (Difficulté 2, Portée 6") : cible une Unité amie composée uniquement de Figurines qui ont le Trait Myrmidax, y compris Verrouillée en Combat. Confère le Statut Cybertheurgique Fortifier ou Guider, retiré à la prochaine Phase de Début (Rétroaction Cybertheurgique au retrait).',
  },
  {
    nom: "Rite : Châtier l'Esprit de la Machine",
    texte:
      "Rite Cybertheurgique Ésotérique, accessible aux Cybertheurges de toute Sous-faction (Difficulté 4, Portée 18\") : cible une Unité ennemie non Verrouillée en Combat, sans Figurine de Type Parangon ni de Sous-type Super-lourd. Confère un même Statut Tactique au choix (Sonnée ou Neutralisée) à toutes les Figurines de l'Unité Cible ; si l'Invocation échoue, l'Unité qui inclut le Focus subit une Rétroaction Cybertheurgique.",
  },
  {
    nom: "Rite : Amplification Éthérique",
    texte:
      'Rite Cybertheurgique Hétérodoxe, +10 Points (Difficulté 2, Portée 6") : cible une Unité amie entièrement composée de Figurines de Sous-type Maléfique, y compris Verrouillée en Combat. Confère un même Statut Cybertheurgique au choix (Accélérer, Fortifier ou Guider), retiré à la prochaine Phase de Début (Rétroaction Cybertheurgique au retrait).',
  },
  {
    nom: "Rite : Infection d'Anticode",
    texte:
      "Rite Cybertheurgique Hétérodoxe, +10 Points (Difficulté 3, Portée 18\") : cible une Unité ennemie non Verrouillée en Combat, comprenant au moins une Figurine sujette à un Statut Cybertheurgique autre que Négation. Confère le Statut Cybertheurgique Négation à toutes les Figurines de l'Unité Cible.",
  },
  {
    nom: "Damné",
    texte:
      "Certains cultistes sont si dévoués aux Puissances Ruineuses qu'ils considèrent même les plus monstrueusement corrompus par le Warp parmi les leurs comme des parangons bénis qu'ils doivent guider sur le droit chemin. Une Figurine ayant cette Règle Spéciale peut rejoindre des Unités de Sous-type Maléfique comme si elle avait ce Sous-type ; tant qu'elle fait partie d'une telle Unité, elle est considérée comme ayant ce Sous-type.",
  },
  {
    nom: "Discipline du Diabolisme",
    texte:
      "Au début de l'Hérésie d'Horus, les Word Bearers étaient comme des enfants exultant avec un nouveau jouet, maniant le pouvoir du Warp sans retenue et avec peu de conscience du prix réel qu'il exigerait d'eux. Une Figurine ayant la Discipline du Diabolisme gagne la Règle Spéciale Peur (1), l'Arme Psychique Feu Infernal, le Pouvoir Psychique Canalisation Ténébreuse, et le Trait « Diaboliste ».",
  },
  {
    nom: "Canalisation Ténébreuse",
    texte:
      "Pouvoir Psychique (Bénédiction) : puisant dans les profondeurs tourmentées du Warp, le Diaboliste confère des bénédictions maléfiques aux Légionnaires de la XVIIe, les nourrissant d'une énergie ténébreuse tout en les rendant toujours plus monstrueux aux yeux de leurs ennemis. Le Joueur Actif peut choisir de le Manifester au début de la Sous-Phase de Combat de sa Phase d'Assaut ; le Foyer doit être une Figurine ayant le Trait Diaboliste sous son contrôle, et l'Unité Cible doit être une Unité du Joueur Réactif comptant au moins une Figurine à 12 pouces du Foyer et en Ligne de Vue de celui-ci, entièrement composée de Figurines ayant le Trait Word Bearers. En cas de Manifestation réussie, toutes les Figurines de l'Unité Cible gagnent les Règles Spéciales En Feu (1) et Insensible à la Douleur (6+) jusqu'à la fin de la Phase d'Assaut.",
  },
  {
    // Trait des Diabolistes (Word Bearers) : voir js/unites-data.js.
    nom: "Diaboliste",
    texte:
      "Trait accordé par la Discipline du Diabolisme (Word Bearers) : une Figurine qui l'a peut être le Focus du Pouvoir Psychique Canalisation Ténébreuse.",
  },
  /* --- Discipline Anathemata (Ésotériste, Lorgar, Erebus, option
     Tradition Ardente des Word Bearers — p. 35) : voir js/unites-data.js,
     et l'Arme Psychique Dards du Néant dans js/armes-data.js. --- */
  {
    nom: "Discipline Anathemata",
    texte:
      "Certains Ésotéristes étudient le Warp dans le seul but de découvrir les points faibles des entités qui y rôdent. D'autres voient en elles des outils fort commodes pour remporter la victoire, dénuées de loyauté ou d'intentions propres. Une Figurine ayant la Discipline Anathemata gagne la Règle Spéciale Peur (1), l'Arme Psychique Dards du Néant et le Trait « Anathemata » ; si elle a le Trait Loyaliste, elle peut utiliser la Réaction Psychique Sceller le Voile, et si elle a le Trait Renégat, le Pouvoir Psychique Déchirer le Voile.",
  },
  {
    nom: "Anathemata",
    texte:
      "Trait conféré par la Discipline Anathemata : sert de Focus aux Pouvoir et Réaction Psychiques Déchirer le Voile et Sceller le Voile.",
  },
  {
    // Arsenal des Word Bearers (XVIIe Légion) : voir optionTraditionArdente, js/unites-data.js.
    nom: "Tradition Ardente",
    texte:
      "Arsenal des Word Bearers : toute Figurine de Rôle Tactique Quartier Général ayant le Trait Word Bearers peut, pour +40 Points, être dotée du Trait Psyker et de la Discipline Psychique Anathemata.",
  },
  {
    nom: "Déchirer le Voile",
    texte:
      "Pouvoir Psychique (Bénédiction) de la Discipline Anathemata, réservé aux Figurines ayant le Trait Renégat : pliant les entités du Warp à sa volonté, l'Ésotériste déchire le tissu de la réalité pour attirer ses alliés extra-dimensionnels sur le champ de bataille. Le Joueur Actif peut le Manifester au début de la Sous-phase de Réserves de sa Phase de Mouvement ; le Focus doit être une Figurine ayant le Trait Anathemata sous son contrôle, et ce Pouvoir n'a pas de Cible. On fait un Test de Manifestation : en cas de réussite, le Joueur Actif peut choisir une Unité d'un Détachement de Manifestation Démoniaque de la même Armée que le Focus et qui est en Réserves — ses Jets de Réserves sont automatiquement réussis jusqu'à la fin de cette Sous-phase de Réserves.",
  },
  {
    nom: "Sceller le Voile",
    texte:
      "Réaction Psychique (Malédiction) de la Discipline Anathemata, réservée aux Figurines ayant le Trait Loyaliste : nombre d'Ésotéristes ont appris à sceller les fissures dans la réalité et à repousser les immondes créatures qui se déversent du Warp. Le Joueur Réactif peut la déclarer au début de l'Étape 3 de la Procédure de Charge, lors d'une Charge déclarée par le Joueur Actif pour une Unité incluant au moins une Figurine de Sous-type Maléfique (Coût : 1 Point d'Attribution de Réactions, payé dès la déclaration). Le Focus doit être une Figurine ayant le Trait Anathemata, sous le contrôle du Joueur Réactif et faisant partie de l'Unité ciblée par la Charge ; la Cible est l'Unité qui Charge. On fait un Test de Résistance : en cas de réussite, l'Unité Cible ne peut pas faire de Mouvement de Positionnement supérieur à 1 pouce, et lors de son Jet de Charge (Étape 5 de la Procédure de Charge), on défausse le Dé qui donne le résultat le plus élevé au lieu du plus faible. Effets résolus immédiatement.",
  },
  {
    // Lorgar, Primarque des Word Bearers (XVIIe Légion) : voir
    // js/unites-data.js.
    nom: "Le Pouvoir du Verbe",
    texte:
      "Lorgar aimait à s'entourer de ses fils les plus fervents, en favorisant ceux qui s'étaient voués corps et âme aux puissances du Warp. Une Figurine ayant cette Règle Spéciale peut rejoindre des Unités de Sous-type Maléfique comme si elle était de ce Sous-type, et tant qu'elle fait partie d'une telle Unité, on la traite comme si elle était de ce Sous-type.",
  },
  {
    // Lorgar, Primarque des Word Bearers (XVIIe Légion) : voir
    // js/unites-data.js. Condition de la Case Principale câblée dans
    // REGLES_SIRE_TROUPES, js/organigramme.js ; le bonus de Test de
    // Commandement automatique jusqu'à la fin du premier Tour de
    // Bataille, effet de pur combat sans incidence sur la
    // construction de liste, n'est pas modélisé.
    nom: "Sire des Word Bearers",
    texte:
      "Conduisant la prière, Lorgar exhorte ses fils à des actes de dévotion toujours plus grandioses. Oubliant leurs préoccupations de mortels, les porteurs du verbe marchent au-devant des canons ennemis, convaincus de la justesse de leur cause. Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, le Joueur en Contrôle peut appliquer les Règles Spéciales supplémentaires suivantes à tous les Détachements Principaux, Auxiliaires et d'Apex qui ont le même Trait de Faction que la Figurine ayant cette Règle Spéciale : si au moins quatre Cases de Rôle Tactique Troupes du Détachement Principal de cette Armée sont occupées par des Unités d'Escouade Nettoyeuse et/ou d'Escouade Tactique, on considère que les Cases d'Organigramme de Force de Rôle Tactique Troupes du Détachement Principal sont toutes des Cases Principales. En outre, si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, on confère la Règle Spéciale suivante à toutes les Figurines de la même Armée qui ont le Trait Word Bearers : jusqu'à la fin du premier Tour de Bataille, chaque fois que le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale est appelé à faire un Test de Commandement pour une Unité composée uniquement de Figurines qui ont le Trait Word Bearers, ce Test de Commandement est automatiquement réussi.",
  },
  {
    nom: "Baies de Transport Auxiliaires",
    texte:
      "Les Transporteurs Thunderhawk sont équipés d'armatures flexibles, capables d'acheminer rapidement au combat divers véhicules Legiones Astartes, tout en participant à leur récupération et à celle d'autre matériel lourd. Un Transporteur Thunderhawk peut transporter certaines Figurines de Type Véhicule en plus de l'Infanterie. En plus de toute autre Figurine Embarquée sur une Figurine ayant cette Règle Spéciale, elle peut également avoir Embarquée sur elle l'une des Figurines suivantes : jusqu'à deux Figurines Rhino, ou une Figurine Porteur Land Raider ou Land Raider Explorator.",
  },
  /* --- Personnages et unités des Word Bearers (XVIIe Légion) : Kor
     Phaeron, Erebus, Zardu Layak, Escouade du Cercle de Cendres (voir
     js/unites-data.js). --- */
  {
    nom: "Sombre Éloquence",
    texte:
      "La maîtrise de l'art oratoire de Kor Phaeron est légendaire. Pendant la Grande Croisade, il était capable de rallier des populations entières à la cause impériale, et mit plus tard ses talents au service d'un plus noir dessein. Le Joueur en Contrôle de Kor Phaeron peut appliquer des Règles Spéciales additionnelles aux Unités amies à la Sous-phase des Effets. À sa Sous-phase des Effets, le Joueur en Contrôle de cette Figurine peut choisir une Unité amie composée uniquement de Figurines qui ont le Trait Word Bearers à 6 pouces de cette Figurine, puis choisir un des effets suivants. Cruelle Invective : jusqu'au début de la prochaine Sous-phase des Effets du Joueur en Contrôle, toutes les Figurines de l'Unité choisie gagnent la Règle Spéciale Haine (Loyalistes). Suppliques Menaçantes : jusqu'au début de la prochaine Sous-phase des Effets du Joueur en Contrôle, on modifie de +2 les Caractéristiques de Commandement et de Sang-froid de toutes les Figurines de l'Unité choisie.",
  },
  {
    nom: "Commandement Jaloux",
    texte:
      "Kor Phaeron était réputé pour son arrogance et son orgueil sans limites. Il ne tolérait aucune autorité au-dessus de la sienne, hormis celle de son Primarque et fils adoptif Lorgar. Ce dernier était le seul homme devant lequel Kor Phaeron acceptait de ployer le genou — mais beaucoup se demandaient s'il le faisait par respect, ou pour manipuler le Primarque depuis la droite de son trône. Les Caractéristiques de Kor Phaeron s'améliorent s'il est la seule Figurine de Sous-type Unique de l'Armée. Si cette Figurine est la seule Figurine de Sous-type Unique que compte votre Armée, on modifie de +1 les Caractéristiques de Points de Vie et de Commandement de ladite Figurine.",
  },
  {
    nom: "Seigneur des Bénis",
    texte:
      "Erebus faisait en sorte de toujours s'entourer de ceux qui avaient été bénis par le panthéon dont il cherchait la bénédiction. Erebus peut rejoindre des Unités de Sous-type Maléfique. Une Figurine ayant cette Règle Spéciale peut rejoindre des Unités de Sous-type Maléfique comme si elle était de ce Sous-type, et tant qu'elle fait partie d'une telle Unité, on la traite comme si elle était de ce Sous-type.",
  },
  {
    nom: "Émissaire du Chaos",
    texte:
      "Architecte des ténèbres, Erebus disposait d'un pouvoir que bien peu soupçonnaient, et pouvait invoquer une véritable armée soumise à sa seule volonté. Dans une Armée dont le Détachement Principal comprend une Figurine ayant cette Règle Spéciale, on peut sélectionner des Détachements Auxiliaires de Manifestation Démoniaque quel que soit le nombre de Cases d'Organigramme de Force d'État-major occupées par des Unités d'Ésotériste.",
  },
  {
    nom: "Entraveur d'Âmes",
    texte:
      "Digne acolyte d'Erebus, Zardu Layak jouit d'une maîtrise sans égale du malveillant art du Warp. Zardu Layak a des Pouvoirs Psychiques particuliers. Une Figurine ayant cette Règle Spéciale gagne le Pouvoir Psychique Entraves de l'Âme et le Pouvoir Psychique Déchirer le Voile (Discipline Anathemata).",
  },
  {
    // Processus corrigé à la main dans le livre (photo fournie par
    // Jean) : Test de Résistance, et non de Manifestation — la Cible
    // est sous contrôle si ce Test est raté, sans effet s'il est réussi.
    nom: "Entraves de l'Âme",
    texte:
      "Pouvoir Psychique (Malédiction) de Zardu Layak, qui maîtrise depuis longtemps l'art d'asservir la volonté d'autrui à la sienne pour transformer ses ennemis en marionnettes entièrement sous son contrôle. Déclencheur : le Joueur Actif peut Manifester le Pouvoir Psychique Entraves de l'Âme à la Phase d'Assaut, au début de l'Étape Déclarer les Armes et Définir les Rangs d'Initiative de la Sous-phase de Combat. Focus : le Focus du Pouvoir doit être une Figurine de Zardu Layak. Cible : l'Unité Cible doit être une Unité ennemie impliquée dans le même Combat que la Figurine du Focus. Durée : si on réussit à manifester ce Pouvoir Psychique, ses effets durent jusqu'à la fin de l'Étape Faire les Mises au Contact Finales de ce Combat. Processus : 1) une fois décidés le Focus et l'Unité Cible, on fait un Test de Résistance ; 2) si le Test de Résistance est raté, le Joueur en Contrôle de la Figurine de Focus peut choisir une Figurine de l'Unité Cible qui a une Caractéristique de Volonté de 7 ou moins ; 3) pour la Durée de ce Pouvoir Psychique, on considère que la Figurine choisie est sous le contrôle du Joueur en Contrôle du Focus de ce Pouvoir ; 4) si le Test de Résistance est réussi, il n'y a pas d'autre effet.",
  },
  {
    nom: "La Panoplie de Flammes",
    texte:
      "La Panoplie de Flammes est à la fois une bannière et une arme contre les ennemis de Zardu Layak, qui peut modeler à volonté la flamme impure qu'elle produit. La Panoplie de Flammes donne au Joueur en Contrôle un Point de Résolution de Combat bonus. Quand on résout un Combat à la Sous-phase de Résolution de la Phase d'Assaut, on marque 1 Point de Résolution de Combat pour l'Unité qui comprend une Figurine dotée de la Panoplie de Flammes.",
  },
  {
    nom: "Annonciateurs de la Vérité",
    texte:
      "Les guerriers du Cercle de Cendres fondent au cœur des formations ennemies sans crier gare, pour les repousser par la force de leur conviction dans des gerbes de flammes purificatrices. La Caractéristique de Puissance de Feu des lance-flammes légers akkadiques du Cercle de Cendres s'améliore à l'Étape des Attaques de Volée. Quand une Figurine ayant cette Règle Spéciale fait des Attaques de Volée, on modifie de +1 la Caractéristique de Puissance de Feu du lance-flammes léger akkadique de ladite Figurine.",
  },
  {
    nom: "Invocation de la Tempête Ravageuse",
    texte:
      "Les Karaoghlanlar étaient souvent accompagnés au combat par un Devin de l'Orage, qui marquait rituellement leur armure avant la bataille, afin que leur esprit ne soit pas souillé par les actes qu'ils devaient accomplir. Cette accordance permettait également aux Devins de l'Orage de les rejoindre par la pensée, leur portant secours plus aisément même dans le tumulte de la bataille. Une Unité qui inclut une Figurine ayant cette Règle Spéciale peut être sélectionnée comme Cible du Pouvoir Psychique Appel du Vent de la Discipline Appel de l'Orage tant qu'elle compte au moins une Figurine à 24 pouces du Foyer au lieu de 12, et même si aucune de ses Figurines n'a de Ligne de Vue au Foyer.",
  },
  {
    nom: "Ombres du Jugement",
    texte:
      "Alors que les membres des Ofanim étaient des escrimeurs accomplis, c'est en Défi que leur véritable talent se révélait. Tant qu'une Figurine ayant cette Règle Spéciale est engagée dans un Défi, elle gagne les Règles Spéciales Atout du Duelliste (1) et Insensible à la Douleur (5+).",
  },
  {
    nom: "Porteurs de la Main Sanglante",
    texte:
      "Ceux qui portaient la marque de la main sanglante s'efforçaient d'incarner la fureur et la soif de sang qui leur avait valu cet honneur, jusqu'à l'instant où ils tombaient sur le champ de bataille, entourés des corps déchiquetés de leurs ennemis. Donne un bonus à la Résolution de Combat : quand on résout un Combat à la Sous-phase de Résolution de la Phase d'Assaut, on marque 1 Point de Résolution de Combat pour chaque Unité impliquée dans ce Combat qui inclut une Figurine ayant cette Règle Spéciale.",
  },
  {
    nom: "Moissonneur de Chair",
    texte:
      "Les Procurateurs ratissaient le champ de bataille en quête de composants organiques, prélevés sur les morts, pour alimenter des rituels profanes ; les organes remportés en combat singulier détenaient un pouvoir particulier, attirant l'attention des créatures du Warp les plus puissantes et les plus agressives. Une Figurine ayant cette Règle Spéciale peut gagner des Points de Moisson de Chair : elle en gagne 1 chaque fois qu'une Unité qui l'inclut est sélectionnée pour Consolider, si des Figurines ennemies de ce Combat avaient le Type Infanterie ou Cavalerie (2 à la place si une Figurine de Type Parangon a été Retirée comme Perte pendant ce Combat). Si une Figurine ayant des Points de Moisson de Chair est Retirée comme Perte, elle perd tous ses Points de Moisson de Chair. Lors de l'Étape de Décision du Vainqueur, à la fin de la Bataille, le Joueur en Contrôle de toute Figurine ayant cette Règle Spéciale marque un nombre de Points de Victoire égal au nombre de Points de Moisson de Chair que possède l'une de ces Figurines, choisie par lui.",
  },

  /* --- Arsenal des Ordinatus et Automata du Mechanicum (Liber
     Mechanicum, Legacies) : Cohorte de Défense Servo-esclave, Manipule
     de Combat Arlatax, Batterie Tarantula, Macrocarid Explorator,
     Ordinatus Ulator/Sagittar/Aktaeus (voir js/unites-data.js). --- */
  {
    nom: "Servo-esclaves",
    texte:
      "Bien qu'équipés d'un armement différent, les esclaves qui composent les Cohortes de Défense partagent les mêmes corps de simples servo-automates que les formations plus courantes. Une Unité qui inclut des Figurines ayant cette Règle Spéciale est considérée comme une Unité de Cohorte Servo-esclave aux fins du Bienfait Arcane Une Servitude Sans Fin (voir Liber Mechanicum, page 47).",
  },
  {
    nom: "Griffe Anbarique",
    texte:
      "Ce système défensif est considéré comme archaïque et capricieux par la plupart des Prêtres-Techniciens, mais reste en usage sur les véhicules plus anciens — comme le Macrocarid. Il utilise une batterie de condensateurs électrochimiques pour générer une puissante impulsion de choc électromagnétique à travers la coque du véhicule. Un Véhicule ayant cette Règle Spéciale inflige davantage de Dégâts quand il traverse des Unités ennemies. Quand une Figurine ayant cette Règle Spéciale et le Type Véhicule traverse une Unité ennemie, le nombre de Touches infligées passe de D6 à D3+3. Ces Touches ont la Règle Spéciale Sonner (1). De plus, si le Joueur Réactif déclare une Réaction Mort ou Gloire visant une Figurine ayant cette Règle Spéciale, celle-ci gagne une Sauvegarde Invulnérable de 6+ contre toutes les Touches infligées par cette Réaction.",
  },
  {
    nom: "Sentinelles Indépendantes",
    texte:
      "Les canons sentinelles Tarantula se déploient en des points clés du champ de bataille, choisis pour couvrir les goulets d'étranglement cruciaux et offrir une puissance de feu optimale et complémentaire avec les autres unités. Les Tarantula se déploient et opèrent individuellement. Bien qu'incluse dans une armée en tant qu'Unité comprenant plusieurs Figurines, chaque Figurine ayant cette Règle Spéciale est considérée comme une Unité séparée à toutes fins, y compris pour le Déploiement et le décompte des Points de Victoire.",
  },
  {
    nom: "Protocoles de Tir Automatisé",
    texte:
      "Les canons sentinelles Tarantula assurent un tir de zone d'interdiction, engageant les ennemis qui pénètrent leur périmètre de détection avec leur puissant armement lourd. Une Figurine ayant cette Règle Spéciale ne peut faire d'Attaque de Tir que dans le cadre d'une Réaction. Une Figurine ayant cette Règle Spéciale ne peut pas être sélectionnée pour faire une Attaque de Tir à la Phase de Tir du Joueur en Contrôle, et ne peut faire que la Réaction Répliquer ainsi que les Réactions Avancées Interception et Tir Automatisé. Quand elle fait une Attaque de Tir dans le cadre de l'une de ces Réactions Avancées, une Figurine ayant cette Règle Spéciale peut attaquer avec n'importe laquelle de ses Armes, pas seulement ses Armes Défensives. Réaction Avancée Tir Automatisé : le Joueur Réactif peut la déclarer à l'Étape 2 de la Sous-phase de Déplacement si une Unité ennemie termine un Déplacement à 48 pouces d'une Unité sous son contrôle entièrement composée de Figurines ayant la Règle Spéciale Protocoles de Tir Automatisé (Coût : aucun ; Cible : l'Unité dont le Déplacement déclenche la Réaction — le Joueur Réactif doit choisir comme Unité Réactive une Unité sous son contrôle, entièrement composée de Figurines ayant la Règle Spéciale Protocoles de Tir Automatisé, se trouvant à 48 pouces de l'Unité Cible). Une fois cette Réaction Avancée déclarée, le Joueur Réactif fait une Attaque de Tir avec l'Unité Réactive, ciblant obligatoirement l'Unité Cible de cette Réaction. Une fois cette Attaque de Tir entièrement résolue, retrait des Pertes inclus, le Joueur Actif termine de résoudre les éléments restants du Déplacement de l'Unité Cible.",
  },
  {
    nom: "Champ de Dispersion",
    texte:
      "Une Figurine ayant cette Règle Spéciale peut faire l'objet de la Réaction Avancée Dispersion : le Joueur Réactif peut la déclarer chaque fois qu'une Figurine ayant la Règle Spéciale Champ de Dispersion est la Cible d'une Attaque de Tir, la déclaration se faisant après l'Étape 3 de l'Attaque de Tir, une fois les Armes à utiliser déclarées (Coût : 1 Point d'Attribution de Réactions, payé dès la déclaration ; Cible : l'Unité Réactive est l'Unité qui subit l'Attaque de Tir, l'Unité Attaquante est celle qui fait l'Attaque de Tir ayant déclenché cette Réaction). Une fois la Réaction Dispersion déclarée, le Joueur Actif doit résoudre normalement toutes les étapes restantes de la Procédure d'Attaque de Tir jusqu'au début de l'Étape 5. À cette Étape 5, le Joueur en Contrôle de l'Unité Réactive peut choisir de réduire à 1 les Dégâts de toutes les Touches d'un Groupe de Tirs. S'il choisit de ne pas réduire les Dégâts des Touches du Groupe de Tirs sélectionné, l'Attaque de Tir se poursuit normalement, mais le Joueur Réactif peut refaire le même choix pour chaque Groupe de Tirs suivant de cette Attaque de Tir. Une fois que le Joueur Réactif a choisi de réduire les Dégâts d'un seul Groupe de Tirs, il ne peut plus affecter aucun Groupe de Tirs suivant, et l'Attaque de Tir se résout normalement.",
  },
  {
    nom: "Baie de Transport de Macro-foreuse",
    texte:
      "Une Figurine ayant cette Règle Spéciale et le Sous-type Transport peut avoir des Figurines Embarquées à son bord comme le prévoient les Règles normales — cependant des Figurines de n'importe quel Type autre que Véhicule peuvent y Embarquer, et plus d'une Unité peut y Embarquer en même temps. Seules 4 Figurines n'ayant ni le Type Parangon ni le Type Infanterie peuvent y être Embarquées, et les Figurines ayant une variante de la Règle Spéciale Massif (X) avec une Valeur de X supérieure à 6, ou une Caractéristique de Points de Vie de Base de 10 ou plus, ne peuvent pas y Embarquer du tout. De plus, les Figurines ne peuvent Embarquer ou Débarquer d'une Figurine ayant cette Règle Spéciale que si celle-ci n'a pas encore fait d'attaque avec sa foreuse sismique. Une fois qu'une attaque a été faite avec cette Arme, plus aucune Figurine ne peut Embarquer ni Débarquer de cette Figurine. Si la foreuse sismique d'une Figurine ayant cette Règle Spéciale est détruite ou rendue inopérante d'une autre façon, toutes les Figurines Embarquées sur la Figurine subissent une Touche de Force 8, PA3, Dégâts 4. Toute Figurine non Retirée comme Perte doit alors faire un Débarquement d'Urgence.",
  },
  {
    nom: "Foreuse Sismique",
    texte:
      "Quand une Arme ayant cette Règle Spéciale fait une Attaque de Tir, le Joueur qui attaque peut choisir de cibler n'importe quel point du champ de bataille à portée, sans tenir compte de la Ligne de Vue et sans avoir besoin de cibler une Figurine ennemie. Le Jet de Touche se fait normalement, mais une fois la position finale du Gabarit déterminée, le Joueur Attaquant ne résout aucune Touche, que des Figurines se trouvent sous le Gabarit ou non, et doit à la place choisir l'une des deux options suivantes : Émerger ou Creuser un Tunnel. S'il choisit de Creuser un Tunnel, le Gabarit reste en place, mais aucune Touche n'est résolue et le Gabarit n'a aucun effet sur la Ligne de Vue, le Mouvement ou tout autre aspect du jeu — il marque simplement la position de la macro-foreuse, profondément enfouie sous terre. Au début de la prochaine Phase de Tir du Joueur en Contrôle, celui-ci doit de nouveau choisir de Creuser un Tunnel ou d'Émerger. S'il choisit de nouveau de Creuser un Tunnel, le Gabarit peut alors être déplacé de 36 pouces au maximum dans n'importe quelle direction, et reste de nouveau en place jusqu'à la prochaine Phase de Tir du Joueur en Contrôle. Émerger ne peut être choisi que si aucune partie du Gabarit ne touche de Terrain Infranchissable. Une fois ce choix fait, toutes les Figurines ennemies recouvertes entièrement ou partiellement par le Gabarit subissent une blessure avec une PA de 2 et des Dégâts de 1, et toutes les Figurines ennemies non recouvertes par le Gabarit, mais à moins de 2 pouces de l'un quelconque de ses points de bordure, subissent une Touche de Force 6 avec une PA de 4 et des Dégâts de 1. Si une Unité subit une ou plusieurs Pertes du fait de l'un de ces deux effets, un Test de Sang-froid doit être fait pour cette Unité ; s'il est raté, toutes les Figurines de cette Unité gagnent le Statut Sonnée. Une fois toutes les Touches et blessures entièrement résolues, les Figurines ennemies recouvertes entièrement ou partiellement par le Gabarit sont déplacées par leur Joueur en Contrôle de la plus courte distance possible afin de ne plus être recouvertes par le Gabarit. Le Joueur en Contrôle de la macro-foreuse sismique peut alors choisir de faire Débarquer tout ou partie des Unités Embarquées sur la macro-foreuse sismique, en utilisant n'importe quel point du Gabarit comme Point d'Accès. Les Figurines débarquées de cette façon peuvent être placées sur le Gabarit. Le Gabarit reste alors en place, et toute Figurine encore Embarquée sur la macro-foreuse sismique peut en Débarquer lors d'une Phase de Mouvement ultérieure comme d'habitude, mais ne peut plus y Embarquer de nouveau. Le Gabarit reste en place jusqu'à ce que toutes les Figurines aient Débarqué de la macro-foreuse sismique ; il ne bloque pas la Ligne de Vue, n'entrave pas le Mouvement, et n'est considéré comme aucun type de Terrain. Bien qu'il s'agisse d'une Arme Stratégique, une Arme ayant cette Règle Spéciale ne peut pas être utilisée pour cibler des Objectifs Stratégiques.",
  },

  /* --- Arsenal des Solar Auxilia (Legacies, Liber Auxilia) : Surgeon-
     Primus Aevos Jovan, Expeditionary Navigator, Davinite Lodge
     Priest, Companion Section, Medicae Section, Cyclops Demolition
     Vehicle (voir js/unites-data.js). Médecin (X) est un Addenda aux
     Règles (Rules Addenda) du livre de base, pas propre aux Solar
     Auxilia : transcrit ici car aucune des Unités qui l'utilisaient
     jusqu'ici (le cas échéant) ne l'avait encore rendu nécessaire. --- */
  {
    nom: "Médecin (X)",
    texte:
      "Certains spécialistes s'entraînent aux soins de combat et transportent un équipement dédié, d'une simple sacoche de pansements et d'antalgiques aux dispositifs complexes portés par les Apothicaires des Légions. S'ils parviennent à intervenir à temps sur un blessé, de tels combattants peuvent le renvoyer au combat. Cette Règle Spéciale fixe la difficulté de tout Test de Récupération dû à une autre Règle Spéciale, Réaction ou Aptitude — elle n'autorise pas de Test de Récupération par elle-même, elle en fixe seulement le Nombre Cible quand une autre source (par exemple la Réaction Avancée Médecin !) l'autorise. Un Test de Récupération se fait quand une ou plusieurs Blessures Non Sauvegardées sont allouées à une Figurine : on lance un dé et on le compare à la Valeur de X ; en cas de réussite, une seule Blessure Non Sauvegardée allouée à la Figurine voit ses Dégâts réduits de 1 (jusqu'à un minimum de 0). Réaction Avancée Médecin ! : le Joueur Réactif peut la déclarer à l'Étape 9 de toute Attaque de Tir si l'Unité Cible de cette Attaque de Tir inclut une ou plusieurs Figurines ayant la Règle Spéciale Médecin (X) (Coût : 1 Point d'Attribution de Réactions, payé dès la déclaration ; Cible : l'Unité Cible de l'Attaque de Tir qui déclenche la Réaction). Une fois cette Réaction Avancée déclarée, le Joueur Actif continue de résoudre cette Attaque de Tir normalement ; à l'Étape 11, le Joueur Réactif peut faire un Test de Récupération pour chaque Figurine de l'Unité Cible qui se voit allouer une Blessure Non Sauvegardée — au maximum un Test de Récupération par Figurine, et aucun pour une Figurine qui a elle-même la Règle Spéciale Médecin (X).",
  },
  {
    nom: "Suite Chirurgicale",
    texte:
      "Seul Aevos Jovan comprend véritablement l'auto-gurney qui l'accompagne (ou a la compétence de s'en servir) : il est équipé de servo-scalpels et de scanners augure médicaux qui permettent de pratiquer des opérations complexes sur le champ de bataille par une petite équipe. Une Figurine ayant cette Règle Spéciale permet de faire des Tests de Récupération à la Sous-phase de Moral, mais est automatiquement Retirée comme Perte si elle devient la seule Figurine restante d'une Unité. Si une Unité qui inclut une Figurine ayant la Règle Spéciale Suite Chirurgicale n'est pas Verrouillée en Combat, avant que son Joueur en Contrôle ne fasse un Test de Caractéristique pour cette Unité à la Sous-phase de Moral, il peut faire un Test de Récupération pour cette Unité. Si ce Test de Récupération est réussi, ce Joueur peut soustraire 2 au résultat du Test de Caractéristique. Un seul Test de Récupération peut être fait de cette façon pour chaque Unité à chaque Sous-phase de Moral. De plus, si une Figurine ayant cette Règle Spéciale devient la seule Figurine restante d'une Unité, elle est immédiatement Retirée comme Perte.",
  },
  {
    nom: "Triage",
    texte:
      "Si les infirmiers médicaux qui accompagnent Aevos Jovan ne partagent pas son talent médical hors pair, ils sont formés à stabiliser les blessés sur le champ de bataille afin qu'ils puissent revoir de futurs combats. Les Figurines ayant cette Règle Spéciale peuvent conférer une variante de la Règle Spéciale Sacrifiable (X) à des Unités Solar Auxilia. Tant qu'une Unité entièrement composée de Figurines ayant le Trait Solar Auxilia inclut une ou plusieurs Figurines ayant cette Règle Spéciale, chaque Figurine de cette Unité a la Règle Spéciale Sacrifiable (X), X étant égal au nombre de Figurines ayant la Règle Spéciale Triage dans l'Unité.",
  },
  {
    nom: "Compact",
    texte:
      "Certains engins sont conçus pour être transportés facilement à bord des divers convoyeurs blindés dont dispose l'Imperium — certains sont assez souples pour passer par des ouvertures prévues pour des créatures plus petites, d'autres sont conçus pour se replier en un mode de transport compact, ou sont tout simplement de petite taille. Une Figurine ayant cette Règle Spéciale peut Embarquer ou Débarquer d'un Transport même si son Type l'en empêcherait normalement. Une Figurine ayant cette Règle Spéciale peut Embarquer et Débarquer d'une Figurine de Sous-type Transport comme si elle avait le Type Infanterie. Cela ne remplace pas son Type existant ni ne lui accorde aucun autre bénéfice du Type Infanterie, et ne lui permet pas d'interagir avec d'autres Règles ou Règles Spéciales qui ciblent ou affectent le Type Infanterie.",
  },
  {
    nom: "Véhicule de Démolition",
    texte:
      "Ces véhicules ne sont pas destinés au combat de première ligne, mais servent d'outils de démolition pour abattre bâtiments ou fortifications qui auraient entravé l'avance de forces amies ; dans les situations les plus extrêmes, ils peuvent être employés comme armes, mais restent vulnérables au tir ennemi. Les Véhicules ayant cette Règle Spéciale peuvent faire des Charges et infliger des Touches automatiques à toute Figurine d'un Combat en cas de réussite. Une Figurine ayant cette Règle Spéciale et le Type Véhicule peut se voir déclarer une Charge à la Phase d'Assaut. Si un Jet de Charge fait pour cette Figurine échoue, elle est Retirée comme Perte, mais explose aussitôt comme le décrit sa Règle Spéciale Explose (X). Si le Jet de Charge réussit, alors à la fin de l'Étape 2 de la Sous-phase de Combat, chaque Unité de ce Combat subit un nombre de Touches automatiques égal au nombre de Figurines de cette Unité, chacune de Force 8, PA « - », Dégâts 2, avec la Règle Spéciale Fléau des Blindages. Une fois ces Touches entièrement résolues, la Figurine ayant cette Règle Spéciale est immédiatement Retirée comme Perte, et toute variante de la Règle Spéciale Explose (X) qu'elle possède est ignorée.",
  },
  {
    nom: "Bâton Ætherlabe",
    texte:
      "L'Ætherlabe monté sur le bâton du Navigateur l'aide à tracer les courants de l'Immatérium, détectant l'onde de choc éthérique de toute approche née du Warp. Les Unités ne peuvent pas Frapper en Profondeur près d'une Figurine dotée d'un bâton Ætherlabe : aucune Figurine ne peut être placée à moins de 8 pouces d'une Figurine dotée d'un bâton Ætherlabe dans le cadre de la Règle Spéciale Frappe en Profondeur.",
  },
  {
    nom: "Arts du Navigateur",
    texte:
      "Les pouvoirs d'un Navigateur comptent parmi les plus puissants de toutes les castes de Psykers, bien qu'ils soient rarement de nature ouvertement offensive. Poussés dans leurs retranchements, les Navigateurs sont cependant capables de canaliser les marées de l'Empyréen et de les diriger contre leurs ennemis. Une Figurine ayant cette Règle Spéciale a une Discipline Psychique précise : elle a la Discipline Psychique Navis Astrologis, qui lui donne l'Arme Psychique Regard sans Paupières et le Trait « Navis Astrologien ».",
  },
  {
    // Discipline du Navigateur d'Expédition (Solar Auxilia, Legacies).
    nom: "Navis Astrologis",
    texte:
      "Discipline Psychique propre aux Navigateurs (règle Arts du Navigateur) : une Figurine qui la possède gagne l'Arme Psychique Regard sans Paupières et le Trait « Navis Astrologien ».",
  },
  {
    // Trait du Navigateur d'Expédition (Solar Auxilia, Legacies).
    nom: "Navis Astrologien",
    texte:
      "Trait accordé par la Discipline Psychique Navis Astrologis (règle Arts du Navigateur) à une Figurine qui la possède.",
  },
  {
    nom: "Soutien Médical",
    texte:
      "Les Solar Auxilia entretiennent des cadres de médicae entraînés, assignés aux Unités qui se tiendront au plus près des combats. Bien que dépourvus de l'équipement avancé des Apothicaires des Légions, ces soignants n'en sont pas moins dévoués à la protection de leurs frères d'armes, même dans les échanges de tir les plus meurtriers. Les Auxiliaires médicae se déploient et opèrent individuellement. Bien qu'incluse dans une Armée en tant qu'Unité comprenant plusieurs Figurines, chaque Figurine ayant cette Règle Spéciale est considérée comme une Unité séparée à toutes fins, y compris pour le Déploiement et le décompte des Points de Victoire.",
  },
  {
    nom: "Guérison Rituelle",
    texte:
      "Les techniques de guérison sorcières des loges Davinites sont tenues en grande suspicion, car l'on murmure qu'elles ont pu jouer un rôle dans le basculement d'Horus vers la traîtrise. Une Figurine ayant cette Règle Spéciale a la Réaction Psychique Résurrection, issue de la Discipline Psychique Thaumaturgie.",
  },

  /* --- Arsenal des État-majors génériques Legiones Astartes (Legacies,
     toutes Légions) : Seigneur de Forge, Primus Medicae, Delegatus,
     Mortificator, Fauteur de Guerre (voir js/unites-data.js et le
     commentaire de iron-father-armure-artificer, qui documentait déjà
     leur absence). --- */
  {
    nom: "Legiones Thallaxes",
    texte:
      "Les plus anciens de leur espèce, ce sont les Seigneurs de Forge qui veillent sur les accords liant leur Légion aux différentes factions du Mechanicum, y compris les sinistres magi de l'Ordo Reductor. Aussi beaucoup vont-ils au combat accompagnés d'une cohorte de cyborgs Thallax parés de l'héraldique de la Légion, chargés de superviser ces troupes, qu'elles soient le fruit d'un simple échange ou un symbole de respect légué au terme d'une campagne commune. Cette Règle Spéciale permet de sélectionner des Unités de Thallax au sein d'un Détachement qui inclut un Seigneur de Forge. Quand une Figurine ayant cette Règle Spéciale est incluse dans un Détachement, deux Cases d'Organigramme de Force supplémentaires sont ajoutées à ce Détachement. Ces Cases ne peuvent être remplies que par des Unités de Cohorte Thallax choisies dans le Liber Mechanicum (non transcrites sur ce site). Quand une telle Unité est incluse de cette façon, le Trait Reductor de toutes ses Figurines est remplacé par « Reductor Lié », et la Règle Spéciale Égide de Souffrance leur est retirée. Ces Unités peuvent être incluses même si elles n'ont pas le même Trait de Faction que les autres Unités de ce Détachement.",
  },
  {
    nom: "Épisseur de Jonction Éthérique",
    texte:
      "Ces reliques portables datant de l'Âge des Rébellions permettent à un petit groupe de guerriers de se téléporter sans disposer d'un téléportarium complet ni de l'équipement de ciblage et des champs de protection normalement requis pour une manœuvre aussi périlleuse. Ils sont cependant réputés pour leur tendance à mal fonctionner si la moindre erreur est commise lors de leur calibrage : aussi, seuls les commandants les plus téméraires ou les plus vaniteux sanctionnent-ils leur usage au combat. Une Figurine dotée d'un épisseur de jonction éthérique a la Règle Spéciale Frappe en Profondeur. Tant qu'une telle Figurine a rejoint, en Réserves, une Unité qui n'inclut que des Figurines ayant le Trait [Legiones Astartes], le Type Infanterie et pas de variante de la Règle Spéciale Massif (X) où X est supérieur à 2, toutes les Figurines de cette Unité gagnent aussi la Règle Spéciale Frappe en Profondeur. De plus, quand une Unité qui inclut une ou plusieurs Figurines dotées d'un épisseur de jonction éthérique subit une ou plusieurs Blessures Non Sauvegardées du fait de la Réaction Avancée Interception, cette Unité gagne immédiatement le Statut Tactique Supprimée.",
  },
  {
    nom: "Griffe de Dreadnoughts",
    texte:
      "Quand une Unité de Mortificator ou de Mortificator en Armure Terminator est sélectionnée pour remplir une Case d'Organigramme de Force d'État-major, le Joueur en Contrôle peut choisir d'ajouter un Détachement Auxiliaire Griffe de Dreadnoughts à l'Armée au lieu des options normalement disponibles dans l'Organigramme de Force de Croisade. Les Cases d'Engins de Guerre de ce Détachement ne peuvent servir qu'à sélectionner des Unités de Dreadnought Contemptor.",
  },

  /* --- Arsenal des Conclaves Skitarii. --- */
  {
    nom: "Suiveurs Zélés",
    texte:
      "Les Glaneurs peuvent faire leurs Tests de Caractéristique sous les Caractéristiques des Unités Skitarii voisines. Quand on fait un Jet de Test de Caractéristique pour une Unité composée de Figurines ayant cette Règle Spéciale, on peut le faire sous la Caractéristique de Base de toute Figurine amie qui a le Trait [Skitarii], qui n'est pas sujette au Statut Tactique En Déroute, et qui fait partie d'une Unité dont au moins une Figurine se trouve à 6\" et en Ligne de Vue d'une Figurine de l'Unité pour laquelle on fait le Test de Caractéristique. Notez que les Modificateurs qui s'appliquent à l'Unité pour laquelle on fait le Test de Caractéristique, par exemple en vertu de la Règle Spéciale Fixation (X), s'appliquent à la Caractéristique de la Figurine qui a le Trait Skitarii dont on se sert pour le Test.",
  },
  {
    nom: "Acquisitor",
    texte:
      "Toutes les Figurines qui ont le Trait Acquisitor (sauf les Figurines de Type Véhicule) gagnent la Règle Spéciale Ligne (1).",
  },
  {
    nom: "Expurgator",
    texte:
      "Toutes les Figurines qui ont le Trait Expurgator (sauf les Figurines de Type Véhicule) gagnent la Règle Spéciale Avant-garde (3).",
  },
  {
    nom: "Vindicator",
    texte:
      "Toutes les Figurines qui ont le Trait Vindicator (sauf les Figurines de Type Véhicule) augmentent de +1 la valeur de toute déclinaison de la Règle Spéciale Déflagration (X) qu'elles possèdent, elles ou leurs Armes. Réservé aux Armées d'Allégeance Loyaliste.",
  },
  {
    nom: "Flagellator",
    texte:
      "Toutes les Figurines qui ont le Trait Flagellator (sauf les Figurines de Type Véhicule) doivent ajouter +1\" à leurs Mouvements de Positionnement, jusqu'à un maximum de 6\". Réservé aux Armées d'Allégeance Renégate.",
  },
  {
    nom: "Maréchal Élu",
    texte:
      "Réaction Avancée des Conclaves Skitarii qui permet de remplacer en urgence un maréchal tombé au combat. Le Joueur Réactif, en Contrôle d'Unités composées uniquement de Figurines qui ont le Trait Skitarii, peut la déclarer une fois par Bataille quand une Figurine de Maréchal des Pérégrins de Combat Skitarii amie est réduite à 0 Point de Vie (coût : 1 Point d'Attribution de Réactions, à payer dès la déclaration) ; l'Unité Cible est toujours une Unité amie qui a le Trait [Skitarii] et qui compte au moins une Figurine d'Ordinator. À la Phase de Fin du Tour où la Réaction a été déclarée, le Joueur Réactif choisit une Figurine d'Ordinator de l'Unité Cible : elle gagne le Sous-type État-major, augmente de +1 ses Caractéristiques de Base de Capacité de Combat, d'Attaques et de Commandement, et le Joueur en Contrôle peut choisir une de ses Armes de Mêlée pour lui faire gagner la Règle Spéciale Icône d'Autorité.",
  },

  /* --- Legacies of the Age of Darkness : The Legiones Inductii (p.
     1-22, toutes Légions sauf II et XI) : Escouade Inductii, voir
     js/unites-data.js. « Prime Advantage »/« Prime Force Organisation
     Slot » (mécanique du livre de règles) n'ont pas de traduction déjà
     établie ici : rendues par « Avantage Principal »/« Case
     d'Organigramme de Force Suprême » (demande explicite du proprio de
     réutiliser « Avantage Principal », malgré l'homonymie avec les
     Avantages Principaux des Cases Principales déjà modélisés sur ce
     site — voir CLAUDE.md), purement informatif puisque non modélisé
     ici. --- */
  {
    nom: "Inductii",
    texte:
      "Une Unité qui compte au moins une Figurine ayant cette Règle Spéciale ne peut jamais servir à choisir un Avantage Principal. Quand une Unité qui compte au moins une Figurine ayant cette Règle Spéciale est sélectionnée pour remplir une Case d'Organigramme de Force Suprême, aucun Avantage Principal correspondant ne peut être choisi.",
  },
  {
    // Escouade Inductii (World Eaters) : voir js/unites-data.js.
    nom: "Fous Voraces",
    texte:
      "Une Unité comprenant des Figurines possédant cette Règle Spéciale ne peut rejoindre, ou être rejointe par, que des Figurines possédant cette Règle Spéciale.",
  },
  {
    nom: "Perfection Incarnée",
    texte:
      "Quand on fait un Test pour éviter de gagner un Statut Tactique pour une Unité qui compte au moins une Figurine ayant cette Règle Spéciale, le Joueur en Contrôle doit lancer un Dé supplémentaire, en écartant le Dé dont le résultat, une fois lancé, est le plus élevé si le Test est fait à la Sous-phase du Moral, ou le Dé dont le résultat est le plus faible si le Test est fait à la Sous-phase de Résolution.",
  },
  {
    nom: "Preuve de Valeur",
    texte:
      "Pour tout Groupe d'Attaque dont les Combattants attaquants ont une Caractéristique de Capacité de Combat actuelle de 5, le Chiffre à Atteindre de tout Test pour Toucher résultant de ce Groupe d'Attaque est toujours de 4+ si l'Unité Cible de ce Groupe d'Attaque est entièrement composée de Figurines ayant cette Règle Spéciale.",
  },
  {
    nom: "Fougueux",
    texte:
      "Une Figurine ayant cette Règle Spéciale peut se voir déclarer une Charge au cours du même Tour où elle a fait un Mouvement de Ruée, mais si le Jet de Charge de cette Charge est raté, elle gagne aussitôt les Statuts Tactiques Sonnée et Fixée. Une Unité entièrement composée de Figurines ayant cette Règle Spéciale peut se voir déclarer une Charge au cours du même Tour de Joueur où elle a fait un Mouvement de Ruée, mais si le Jet de Charge de cette Charge est raté, toutes les Figurines de cette Unité gagnent immédiatement les Statuts Tactiques Sonnée et Fixée.",
  },
  {
    nom: "Tir de Soutien",
    texte:
      "À la Phase de Tir du Joueur en Contrôle, les Attaques de Tir faites par des Figurines ayant cette Règle Spéciale qui font partie d'une Unité restée Stationnaire à la Phase de Mouvement précédente du Joueur en Contrôle gagnent la Règle Spéciale Fixation (0).",
  },
  {
    nom: "Assassins sans Scrupules",
    texte:
      "Cette Règle Spéciale permet de choisir une option d'Après-combat unique donnant à chaque Figurine qui la possède une chance d'infliger une Touche de Précision. Une Unité qui compte au moins une Figurine ayant cette Règle Spéciale peut se voir choisir l'option d'Après-combat L'Art du Meurtre à l'Étape 4 de la Sous-phase de Résolution de la Phase d'Assaut, pour tout Combat que cette Unité a gagné ou dont elle a fait match nul. L'Art du Meurtre : le Joueur en Contrôle lance un Dé pour chaque Figurine de cette Unité ayant la Règle Spéciale Assassins sans Scrupules. Pour chaque résultat non modifié de « 6 », le Joueur en Contrôle peut allouer une seule Blessure, avec une PA de « – » et des Dégâts de 1, résolue immédiatement, à une Figurine ennemie de son choix parmi celles du Combat sélectionné dont l'Unité a vu choisir l'option d'Après-combat Tenir, Se Dégager ou Repli.",
  },
  {
    nom: "Mangeurs de Morts",
    texte:
      "Une Unité qui compte au moins une Figurine ayant cette Règle Spéciale peut se voir choisir une option d'Après-combat unique obligeant toute Unité ennemie ayant au moins une Figurine à 8 pouces à faire un Test de Panique. À l'Étape 4 de la Sous-phase de Résolution, le Joueur qui a gagné le Combat doit choisir cette option d'Après-combat pour toute Unité de ce Combat entièrement composée de Figurines ayant cette Règle Spéciale ; une Unité qui n'en est que partiellement composée peut se voir faire un Test de Sang-froid à la place, pour choisir une autre option d'Après-combat en cas de réussite. La Soif : on fait immédiatement un Test de Commandement pour chaque Unité ennemie qui n'est pas impliquée dans le Combat et qui a au moins une Figurine à 8 pouces d'une ou plusieurs Figurines de cette Unité. Si ce Test est raté, toutes les Figurines de cette Unité ennemie gagnent le Statut Tactique En Déroute. Cette option d'Après-combat est résolue après toutes les autres options d'Après-combat de ce Combat.",
  },
  {
    nom: "Augmentations Interdites",
    texte:
      "La Réaction Avancée Médecin ! peut être déclarée pour une Unité entièrement composée de Figurines ayant cette Règle Spéciale, y compris si aucune n'a la Règle Spéciale Médic (X) : elle est considérée comme en ayant une pour les besoins de la déclaration. Si une Unité entièrement composée de Figurines ayant cette Règle Spéciale est l'Unité Cible d'une Réaction Avancée Médecin !, tous les Tests de Rétablissement faits dans le cadre de cette Réaction ont un Chiffre à Atteindre de 5+.",
  },
  {
    nom: "Certitude et Détermination",
    texte:
      "Une Figurine ayant cette Règle Spéciale n'est jamais Retirée comme Perte quand elle Bat en Retraite jusqu'à une Bordure de Champ de Bataille, et a plus de chances de perdre le Statut Tactique En Déroute à la Phase de Fin. Quand une ou plusieurs Figurines d'une Unité entièrement composée de Figurines ayant cette Règle Spéciale entrent en contact avec une Bordure de Champ de Bataille de la Zone de Déploiement du Joueur en Contrôle dans le cadre d'un Mouvement de Repli, cette Unité perd aussitôt le Statut Tactique En Déroute et gagne le Statut Tactique Supprimée. De plus, quand on fait un Test de Commandement à la Sous-phase des Statuts de la Phase de Fin pour retirer le Statut Tactique En Déroute d'une Unité entièrement composée de Figurines ayant cette Règle Spéciale, le Joueur en Contrôle peut lancer un Dé supplémentaire, en écartant le Dé dont le résultat, une fois lancé, est le plus élevé.",
  },
  {
    nom: "Résilience de Barbarus",
    texte:
      "Une Unité qui compte au moins une Figurine ayant cette Règle Spéciale ne gagne jamais le Statut Tactique En Déroute pour avoir subi 25 % ou plus de Pertes à la Phase de Tir. Une Unité qui compte au moins une Figurine ayant cette Règle Spéciale n'a jamais à faire de Test de Commandement à la Sous-phase du Moral pour éviter de gagner le Statut Tactique En Déroute suite à un certain nombre de Figurines retirées comme Pertes de cette Unité par une seule Attaque de Tir.",
  },
  {
    nom: "Praticiens Désaccordés",
    texte:
      "Les Figurines Inductii des Thousand Sons ont un Arcane de Prospero fixe. Une Unité qui compte des Figurines ayant cette Règle Spéciale ne peut pas se voir choisir d'Arcane de Prospero : elle a à la place l'Arcane de Prospero Désaccordée, qui suit toutes les règles des Arcanes de Prospero. Toutes les Figurines d'une Unité ayant l'Arcane de Prospero Désaccordée gagnent le Pouvoir Psychique Guidage Éthérique et le Trait « Désaccordé ». Guidage Éthérique (Pouvoir Psychique, Bénédiction) qui améliore les Attaques de Tir de l'Unité : le Joueur Actif peut le Manifester à la Phase de Tir, au début de l'Étape 4 d'une Attaque de Tir faite par une Unité incluant au moins une Figurine ayant le Trait Désaccordé sous son contrôle. Le Focus doit être une Figurine ayant le Trait Désaccordé de l'Unité qui tire ; la Cible est cette même Unité, entièrement composée de Figurines ayant le Trait Thousand Sons. En cas de réussite, ses effets durent jusqu'à la fin de l'Attaque de Tir en cours : toutes les Armes de Tir dont sont dotées les Figurines de l'Unité Cible, sauf celles ayant la Règle Spéciale Explosion (X), gagnent la Règle Spéciale Brèche (6+).",
  },
  {
    // Inductii des Thousand Sons : voir la règle Praticiens Désaccordés.
    nom: "Désaccordé",
    texte:
      "Trait accordé par l'Arcane de Prospero Désaccordée (règle Praticiens Désaccordés) : une Figurine qui l'a peut être le Focus du Pouvoir Psychique Guidage Éthérique.",
  },
  {
    // Inductii des Thousand Sons : voir la règle Praticiens Désaccordés.
    nom: "Guidage Éthérique",
    texte:
      "Pouvoir Psychique (Bénédiction) de l'Arcane de Prospero Désaccordée, qui améliore les Attaques de Tir de l'Unité : le Joueur Actif peut le Manifester à la Phase de Tir, au début de l'Étape 4 d'une Attaque de Tir faite par une Unité incluant au moins une Figurine ayant le Trait Désaccordé sous son contrôle. Le Focus doit être une Figurine ayant le Trait Désaccordé de l'Unité qui tire ; la Cible est cette même Unité, entièrement composée de Figurines ayant le Trait Thousand Sons. En cas de réussite, ses effets durent jusqu'à la fin de l'Attaque de Tir en cours : toutes les Armes de Tir dont sont dotées les Figurines de l'Unité Cible, sauf celles ayant la Règle Spéciale Explosion (X), gagnent la Règle Spéciale Brèche (6+).",
  },
  {
    nom: "Credo de Brutalité",
    texte:
      "Si une Unité qui compte au moins une Figurine ayant cette Règle Spéciale réussit un Test de Commandement à la Phase de Début, elle gagne la Règle Spéciale Impact (F) jusqu'à la fin du Tour de Bataille. À la Sous-phase des Effets de sa Phase de Début, le Joueur en Contrôle d'une Unité qui compte au moins une Figurine ayant cette Règle Spéciale peut faire un Test de Commandement pour cette Unité ; si une Figurine de l'Unité se trouve à 6 pouces d'une Figurine amie ayant le Trait Sons of Horus et une Caractéristique de Capacité de Combat de 5 ou plus, on peut utiliser le Commandement de cette Figurine amie pour ce Test. Si le Test est réussi, toutes les Figurines de l'Unité gagnent la Règle Spéciale Impact (F) jusqu'à la fin de ce Tour de Bataille. S'il est raté, toutes les Figurines de l'Unité gagnent aussitôt le Statut Tactique Sonnée.",
  },
  {
    nom: "Vaisseaux Vides",
    texte:
      "Une Unité qui compte au moins une Figurine ayant cette Règle Spéciale gagne le Sous-type Maléfique et la Règle Spéciale Insensible à la Douleur (6+) dès qu'elle marque des Points de Victoire en vertu de la Règle Spéciale Avant-garde (X), après avoir subi D3 Blessures. Une Unité qui compte des Figurines ayant cette Règle Spéciale ne peut jamais être rejointe par une Figurine qui ne l'a pas. De plus, la première fois qu'une Bataille où une Unité qui compte des Figurines ayant cette Règle Spéciale marque des Points de Victoire en vertu de la Règle Spéciale Avant-garde (X), cette Unité subit aussitôt D3 Blessures automatiques avec une PA de 2 et des Dégâts de 1, contre lesquelles aucune Sauvegarde n'est possible. Une fois ces Blessures résolues, toutes les Figurines de cette Unité gagnent immédiatement le Sous-type Maléfique et la Règle Spéciale Insensible à la Douleur (6+) pour le reste de la Bataille.",
  },
  {
    nom: "Équipement des Héros",
    texte:
      "Les Figurines ayant cette Règle Spéciale qui infligent au moins une Blessure Non Sauvegardée confèrent un bonus au Résultat de Combat. Quand on résout un Combat à la Sous-phase de Résolution de la Phase d'Assaut, le Joueur en Contrôle de toute Figurine ayant cette Règle Spéciale ayant infligé au moins une Blessure Non Sauvegardée dans ce Combat au même Tour marque 1 Point de Résolution de Combat supplémentaire.",
  },
  {
    nom: "Conviction Déchaînée",
    texte:
      "Une Figurine ayant cette Règle Spéciale qui devrait gagner le Statut Tactique Fixée fait à la place un Mouvement de Repli immédiat. Dès que des Figurines d'une Unité entièrement composée de Figurines ayant cette Règle Spéciale gagnent le Statut Tactique Fixée, cette Unité doit aussitôt faire un Mouvement de Repli. Une fois ce Mouvement résolu, toutes les Figurines de cette Unité perdent le Statut Tactique Fixée.",
  },
  {
    nom: "Leurre Perfide",
    texte:
      "Une Unité entièrement composée de Figurines ayant cette Règle Spéciale ne peut pas être prise pour cible par une Attaque de Tir au premier Tour de Bataille. Une Unité entièrement composée de Figurines ayant cette Règle Spéciale ne peut pas être choisie comme Unité Cible d'une Attaque de Tir au premier Tour de Bataille. Cette Règle Spéciale n'a aucun effet sur les Attaques de Volée ni sur les Attaques de Tir faites dans le cadre d'une Réaction.",
  },

  /* --- Legio Custodes (livre d'armée officiel, GW 2026) : Tactica de
     Legio, Postures de Défi et Réaction Avancée propres au Trait
     Legio Custodes, plus les deux boucliers Praesidium. Non injectées
     automatiquement dans les `regles` des Unités (aucun mécanisme de
     rattachement Trait → Règle Spéciale automatique n'existe pour ce
     Trait, à la différence de `reglesAppliquees` qui ne vise que les
     Avantages Principaux) : entrées de glossaire de référence
     uniquement, gap documenté dans CLAUDE.md. --- */
  {
    nom: "Seule la Mort",
    texte:
      "Tactica de Legio : toutes les Figurines qui ont le Trait Legio Custodes, sauf les Figurines de Type Véhicule, sont sujettes à cette Règle Spéciale. En Combat, les Unités composées uniquement de Figurines ayant cette Règle Spéciale sont Sonnées au lieu d'être en Déroute, et ne peuvent ni Battre en Retraite ni se Désengager d'un Combat. Quand une Figurine ayant cette Règle Spéciale est censée gagner le Statut Tactique En Déroute à l'étape Faire les Tests de Panique de la Sous-phase de Résolution de la Phase d'Assaut, elle gagne à la place le Statut Tactique Sonnée, à moins qu'il y ait, dans la même Unité qu'elle, au moins une Figurine dépourvue de cette Règle Spéciale. De plus, une Unité composée uniquement de Figurines ayant cette Règle Spéciale ne peut jamais choisir de se Désengager ni de Battre en Retraite parmi les options de Répercussions, sauf si par ailleurs elle se compose uniquement de Figurines de Sous-type Antigrav, auquel cas elle a malgré tout l'option de se Désengager.",
  },
  {
    nom: "Maître de la Légion d'Or",
    texte:
      "Si une Figurine ayant cette Règle Spéciale fait partie d'une Armée, toutes les Figurines de la même Armée qui ont le Trait Legio Custodes (sauf les Figurines de Type Véhicule) ont la Règle Spéciale Peur (1) jusqu'à la fin du premier Tour de Bataille. En outre, une fois par Tour, quand le Joueur en Contrôle fait un Jet de Réserves pour une Unité composée uniquement de Figurines qui ont le Trait Legio Custodes et la Règle Spéciale Frappe en Profondeur, avant de faire le Jet de Réserves, ledit Joueur a le droit de le modifier de +1. S'il applique ce modificateur, il doit déployer l'Unité concernée selon la Règle Spéciale Frappe en Profondeur.",
  },
  {
    nom: "La Lame se Scinde",
    texte:
      "Réaction Avancée de la Legio Custodes qui scinde une Unité Réactive en deux Unités distinctes. Une fois par Bataille, le Joueur Réactif peut la déclarer à l'Étape 2 du processus de la Sous-phase de Déplacement si une Unité ennemie finit un Déplacement à 12 pouces et en Ligne de Vue d'une Unité sous son contrôle (coût : 1 Point d'Attribution de Réactions). L'Unité Réactive doit se trouver à 12 pouces et en Ligne de Vue de l'Unité Cible, être uniquement composée de Figurines qui ont les Traits Legio Custodes ET La Sodalité, et comprendre au moins six Figurines. Une fois le Déplacement de l'Unité Cible résolu, le Joueur Réactif doit déplacer au moins trois Figurines de l'Unité Réactive d'un nombre de pouces égal à la Caractéristique d'Initiative de chaque Figurine, de sorte qu'elles ne se trouvent plus en Cohésion d'Unité avec le reste de l'Unité Réactive mais restent en Cohésion d'Unité entre elles ; il doit rester au moins trois Figurines de l'Unité Réactive qui ne se sont pas déplacées et qui demeurent en Cohésion d'Unité entre elles. Les Figurines déplacées forment alors une nouvelle Unité distincte du reste de l'Unité Réactive à tous égards, y compris pour marquer des Points de Victoire (l'Objectif Secondaire Dernier Debout (X) excepté). Toutes les Figurines qui se trouvaient dans l'Unité Réactive au moment où la Réaction a été déclarée sont considérées comme ayant effectué une Réaction à ce Tour de Joueur.",
  },
  {
    nom: "Élan du Rapace",
    texte:
      "Posture de Défi de la Legio Custodes disponible tant qu'une Figurine ayant le Trait Legio Custodes est Engagée en Défi. Cette Posture confère à une Figurine des attaques supplémentaires en fonction du nombre de Figurines ennemies impliquées dans le même Combat qu'elle. Si cette Posture est choisie, dans le cas où le Joueur Adverse a un Bonus de Soutien Extérieur supérieur à celui du Joueur en Contrôle à l'Étape de Concentration, la Figurine qui l'adopte gagne un bonus à sa Caractéristique d'Attaques actuelle à l'Étape de Frappe suivante égal à la différence entre les Bonus de Soutien Extérieur des Joueurs lors de ce Défi, jusqu'à un maximum de +3.",
  },
  {
    nom: "Frappe des Cieux",
    texte:
      "Posture de Défi de la Legio Custodes qui réduit de moitié la Caractéristique d'Attaques de la Figurine, mais remplace la Règle Spéciale Touche Critique (6+) par Touche Critique (5+) sur son Arme. Si cette Posture est choisie, tant que la Figurine qui l'adopte a déclaré au début de l'Étape de Concentration qu'elle utilise une Arme ayant la Règle Spéciale Touche Critique (6+), cette dernière est remplacée par la Règle Spéciale Touche Critique (5+), et la Caractéristique d'Attaques de Base de la Figurine est divisée pour la durée de l'Étape de Frappe.",
  },
  {
    nom: "Fléau du Serpent du Monde",
    texte:
      "Posture de Défi de la Legio Custodes qui limite une Figurine à une seule attaque, mais dont la Caractéristique de Dégâts est fixée au nombre de Points de Vie restants de la Figurine. Si cette Posture est choisie, la Figurine qui l'adopte ne peut faire qu'une seule attaque à l'Étape de Frappe suivante, quelle que soit sa Caractéristique d'Attaques, mais la Caractéristique de Dégâts de l'Arme utilisée pour cette attaque est modifiée de sorte à être égale à la Valeur Actuelle de la Caractéristique de Points de Vie de la Figurine, le temps de résoudre cette attaque.",
  },
  {
    nom: "Égide de la Pierre",
    texte:
      "Posture de Défi de la Legio Custodes, réservée à une Figurine qui a le Trait Bouclier, qui modifie de +1 l'Endurance d'une Figurine mais fait rater automatiquement sur un résultat naturel de 1 ou 2 les Jets de Blessure faits pour elle. Si cette Posture est choisie, la Figurine qui l'adopte gagne un modificateur de +1 à sa Caractéristique d'Endurance pour la durée de l'Étape de Frappe, mais tous les Jets de Blessure faits pour ladite Figurine à la même Étape de Frappe ratent automatiquement sur un résultat naturel de 1 ou 2.",
  },
  {
    nom: "Bouclier Praesidium",
    texte:
      "Une Figurine dotée d'un bouclier Praesidium gagne une Sauvegarde Invulnérable de 5+ et le Trait Bouclier.",
  },
  {
    nom: "Bouclier Praesidium Gravis",
    texte:
      "Cumulant des strates de boucliers énergétiques et un véritable rempart de plastacier et de céramite renforcée, le Praesidium Gravis est un pavois impénétrable quelles que soient les attaques. Ses dimensions et sa masse sont telles qu'aucun guerrier normal ne pourrait en faire usage ; le maniement d'un tel bouclier est l'apanage du châssis blindé d'un Dreadnought. Une Figurine dotée d'un bouclier Praesidium Gravis gagne une Sauvegarde Invulnérable de 4+ et le Trait Bouclier.",
  },
  {
    nom: "Bocle Tarsus",
    texte:
      "Ce petit bouclier n'offre à lui seul guère de protection, mais il émet des champs d'énergie complexes qui diffractent et affaiblissent les radiations et l'énergie cinétique destinées au porteur. Ces champs directionnels affectent une aire relativement réduite, ce qui nécessite d'orienter le bocle précisément, chose ardue hormis pour la Legio Custodes. On modifie de -1 la Force de Tir des attaques faites au cours d'une Attaque de Volée ou d'une Réaction État d'Alerte quand on résout les Jets de Blessure contre une Unité qui inclut au moins une Figurine dotée d'un bocle Tarsus.",
  },
  {
    nom: "Bouclier éclipse",
    texte:
      "Le bouclier éclipse confère un Jet de Mitigation de Dégâts de Dissimulation de 5+ contre les Attaques de Tir quand une Figurine subit une Touche Pénétrante. La première fois d'un Tour de Bataille qu'une Figurine dotée d'un bouclier éclipse subit une Touche Pénétrante, elle gagne un Jet de Mitigation de Dégâts de Dissimulation de 5+ contre toutes les Attaques de Tir suivantes, jusqu'à ce qu'elle retourne en Réserves Aériennes.",
  },
  {
    nom: "Fumigènes",
    texte: "Une Figurine dotée de fumigènes a le Trait Écran de Fumée.",
  },
  {
    nom: "Hurleur Arae",
    texte:
      "Une Figurine dotée d'un hurleur Arae gagne la Règle Spéciale Frappe en Profondeur, et si elle rejoint une Unité en Réserve composée uniquement de Figurines qui ont le Trait Legio Custodes, toutes ces dernières gagnent elles aussi la Règle Spéciale Frappe en Profondeur. De plus, à la Sous-phase des Effets de la Phase de Fin de son Tour de Joueur, le Joueur en Contrôle d'une Figurine dotée d'un hurleur Arae qui se trouve sur le Champ de Bataille peut faire un Test d'Intelligence pour ladite Figurine ; s'il est réussi, le Joueur adverse doit appliquer un modificateur de -1 au résultat du premier Jet de Réserves qu'il tente à la Sous-phase de Réserves du Tour de Joueur suivant. Aucun Jet de Réserves ne peut être modifié de la sorte par plus d'un hurleur Arae.",
  },
  {
    nom: "Vexillum du Magisterium",
    texte:
      "Les Unités à 8 pouces d'une Figurine ennemie dotée d'un vexillum du Magisterium doivent réussir un Test de Commandement quand elles marquent un Objectif, sous peine de ne marquer qu'un seul Point de Victoire. À la Sous-phase de Victoire de toute Phase de Fin, quand une Unité dont au moins une Figurine se trouve à 8 pouces et en Ligne de Vue d'une Figurine ennemie dotée d'un vexillum du Magisterium est censée marquer des Points de Victoire car elle Contrôle ou Conteste un Objectif, elle doit d'abord faire un Test de Commandement. En cas de réussite, il n'y a pas d'autre effet ; en cas d'échec, l'Unité ne peut marquer qu'un seul Point de Victoire du fait qu'elle Contrôle ou Conteste l'Objectif à cette Sous-phase de Victoire, sans tenir compte des autres Règles Spéciales telles que Ligne (X) ou Comptrôleur (X).",
  },
  {
    nom: "Misericordia",
    texte:
      "Une Unité qui comprend au moins une Figurine dotée d'une Misericordia peut choisir une option de Répercussions unique, au cours de laquelle elle fait une attaque spéciale contre une Unité ennemie impliquée dans le même Combat : « La Lame de Miséricorde », choisissable à l'Étape 4 de la Sous-phase de Résolution de la Phase d'Assaut de tout Combat qui s'est soldé par une victoire ou une égalité pour l'Unité. Le Joueur en Contrôle choisit une seule Figurine dotée d'une Misericordia de cette Unité, avec laquelle il résout les Étapes 4 à 10 de la séquence Résoudre un Rang d'Initiative en ciblant une Unité ennemie impliquée dans le Combat pour laquelle a été choisie l'option de Répercussions Battre en Retraite. Ces attaques utilisent le profil suivant : MI 1, MA 1, MF (Force normale), PA 3, Précision (2+), Brèche (5+), Trait Énergétique ; la Caractéristique de Dégâts de cette Arme de Mêlée est égale au nombre de Figurines dotées d'une Misericordia que comprend l'Unité pour laquelle on a choisi cette option de Répercussions.",
  },
  {
    nom: "Coups Éclairs",
    texte:
      "Après une Charge réussie, les Armes de Mêlée d'une Figurine ayant la Règle Spéciale Coups Éclairs gagnent temporairement la Règle Spéciale Touche Critique (6+). Si une Unité qui inclut au moins une Figurine ayant cette Règle Spéciale réussit une Charge, jusqu'à la fin de la Phase d'Assaut, toutes les Figurines de l'Unité ayant cette Règle Spéciale gagnent la Règle Spéciale Touche Critique (6+) pour les Armes de Mêlée dont elles sont dotées.",
  },
  /* Journal Tactica : The Battle for the Signus Cluster (Proconsul-
     Délégué Hykanatoi et Venatari-Proconsul Ephoroi, js/unites-data.js). */
  {
    nom: "Hykanatoi Excelsis",
    texte:
      "Sous la direction d'un Proconsul-Délégué Hykanatoi, les guerriers déjà redoutables de la Legio Custodes font preuve d'une coordination terrifiante, rendant dérisoires les considérations tactiques ordinaires face à l'« Auric Mortalis ». Les vexillums du Magisterium dans la même Unité qu'une Figurine ayant cette Règle Spéciale ont une portée de 10 pouces. Tant qu'une Figurine ayant cette Règle Spéciale a rejoint une Unité de Sodalité de Gardes Custodiens ou de Sodalité de Gardes Sentinelles, toute Figurine de cette Unité dotée d'un vexillum du Magisterium est considérée comme se trouvant 2 pouces plus près de toute Figurine ennemie pour déterminer si cet objet d'Équipement prend effet.",
  },
  {
    nom: "Ephoroi Excelsis",
    texte:
      "Vétérans d'innombrables infiltrations et frappes de décapitation, les Venatari-Proconsuls Ephoroi mènent avec une précision absolue les Sodalités de Venatari placées sous leur commandement, calculant leurs incursions pour semer le chaos le plus total parmi l'ennemi. Si une Figurine ayant cette Règle Spéciale a rejoint une Unité de Sodalité de Venatari en Réserve, le Joueur en Contrôle peut choisir de réussir automatiquement tout Test de Réserves qu'il fait pour cette Unité.",
  },
  {
    nom: "Ex Oblivio",
    texte:
      "À la fin d'un Combat, les Figurines ayant cette Règle Spéciale infligent automatiquement les Périls du Warp à toute Unité comprenant des Figurines de Sous-type Maléfique ou qui ont le Trait Psyker. Si, à la fin de l'Étape 5 de la Sous-phase de Combat de la Phase d'Assaut, un Combat implique au moins une Figurine ayant cette Règle Spéciale, toutes les Unités (amies ou ennemies) dans ce même Combat comprenant au moins une Figurine de Sous-type Maléfique ou qui a le Trait Psyker subissent immédiatement le résultat Rupture Warp sur le Tableau des Périls du Warp. De plus, on considère qu'une Figurine ayant cette Règle Spéciale a le Trait Psyker pour ce qui est de désigner une Figurine comme Focus de la Réaction Avancée Annuler, tant qu'au moins une Figurine de l'Unité Cible se trouve à 12 pouces de la Figurine ayant cette Règle Spéciale.",
  },

  /* Collision de nom relevée en transcrivant l'Arsenal des Forces de
     l'Empereur (Legio Custodes) : la page « Choc Psy » y définit une
     Règle Spéciale d'Arme (Missiles vratins lourds) sans aucun rapport
     avec la Réaction Avancée « Choc Psy » de la Désignation Gardespire
     Prosperienne déjà transcrite ci-dessus (js/regles-data.js) — même
     nom exact, deux mécaniques distinctes. `trouverDefinitionRegle`
     (js/main.js) indexe par nom normalisé dans une seule Map : une
     seconde entrée « Choc Psy » écraserait silencieusement l'une des
     deux définitions pour tous les usages du site (tables d'Armes ET
     Règles Spéciales d'Unité confondues), sans distinction de contexte
     possible. Volontairement NON ajoutée pour préserver l'entrée déjà
     établie : le tag "Choc Psy" sur Missiles vratins lourds reste donc
     sans info-bulle (repli documenté, comme une Règle Spéciale connue
     par son nom seul). À résoudre uniquement si un mécanisme de
     désambiguïsation par contexte est ajouté à trouverDefinitionRegle. */

  /* --- Anathema Psykana (livre d'armée officiel, la Sororité
     Silencieuse) : Tactica de Divisio, Posture de Défi de Jenetia
     Krole et Trait Investigatus-Militant. --- */
  {
    nom: "Anathème",
    texte:
      "Tactica de Divisio : toutes les Figurines qui ont le Trait Anathema Psykana, sauf les Figurines de Type Véhicule, sont sujettes à cette Règle Spéciale. Les Figurines ayant cette Règle Spéciale ignorent les effets des Aptitudes Psychiques et des Armes Psychiques, et une Arme qui a le Trait Psychique ou Immatériel ne peut les blesser que sur 5+. Une Unité qui inclut la moindre Figurine ayant cette Règle Spéciale ne peut jamais être choisie comme cible d'une Bénédiction ou d'une Malédiction Psychique, et les Figurines ayant cette Règle Spéciale ignorent tout Dégât infligé par des Pouvoirs Psychiques, Armes Psychiques, Réactions Psychiques ou Périls du Warp : si une telle Figurine est choisie comme Figurine Cible d'une attaque ou d'une blessure infligée de la sorte, les Dégâts occasionnés sont sans effet et on ne fait aucun Jet de Blessure, de Sauvegarde d'Armure ou de Mitigation de Dégâts. En outre, les Jets de Blessure faits pour des Armes qui ont le Trait Psychique ou Immatériel, qui ciblent une Unité composée uniquement de Figurines ayant cette Règle Spéciale, et qui obtiennent un résultat non modifié de 1, 2, 3 ou 4, sont toujours des échecs, quelles que soient la Caractéristique de Force d'une Touche ou les Règles Spéciales qui fixent le Nombre Cible des Jets de Blessure. Cette Règle Spéciale est sans effet sur les Jets de Pénétration de Blindage.",
  },
  {
    nom: "La Reine Sans Âme",
    texte:
      "Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : Frappe Abyssale — quand cette Posture est choisie, le Joueur en Contrôle gagne un modificateur positif à son Jet de Concentration égal à la Valeur de Base de la Caractéristique de Volonté de Krole, moins la Caractéristique Actuelle de Volonté de la Figurine adverse en Défi.",
  },
  {
    nom: "Investigatus-Militant",
    texte:
      "Si le Détachement Principal d'une Armée est issu de la Liste d'Armée de l'Anathema Psykana et inclut au moins une Unité ayant ce Trait, le Joueur en Contrôle gagne un Point de Réaction bonus pour ce Détachement.",
  },

  /* --- Divisio Assassinorum (livre d'armée officiel) : Tactica de
     Divisio, et Règles Spéciales/équipement de l'Assassin Adamus et de
     l'Assassin Callidus. --- */
  {
    nom: "Némésis",
    texte:
      "Tactica de Divisio : toutes les Figurines qui ont le Trait Divisio Assassinorum, sauf les Figurines de Type Véhicule, sont sujettes à cette Règle Spéciale. Les Attaques de Tir qui ciblent une Figurine ayant cette Règle Spéciale se font toujours au Jugé, sauf si c'est la Figurine ennemie la plus proche. Quand une Unité composée uniquement de Figurines ayant cette Règle Spéciale est la cible d'une Attaque de Tir, toutes les attaques faites au cours de ladite Attaque de Tir doivent se faire au Jugé, sauf si l'Unité en question est l'Unité ennemie la plus proche de l'Unité qui fait l'Attaque de Tir. Cette Règle Spéciale est sans effet sur les Attaques de Volée et les attaques faites avec la Règle Spéciale Précision (X).",
  },
  {
    nom: "Chercheur d'Expiation",
    texte:
      "Posture de Défi de Hibou Khan (White Scars) qui lui permet de tenter d'éviter d'être Retiré comme Perte. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle peut choisir cette Posture : si cette Figurine est réduite à 0 Point de Vie à l'Étape 4 de l'Étape de Frappe, son Joueur en Contrôle peut jeter un Dé — sur un résultat de 4+, cette Figurine n'est pas Retirée comme Perte, mais demeure Engagée en Défi avec une Caractéristique de Points de Vie de 1, et son Joueur en Contrôle gagne l'Avantage en Défi.",
  },
  {
    nom: "Artisan de Mort",
    texte:
      "Cette Posture permet à un Assassin Adamus en Défi de Toucher sur un Nombre Cible fixe et de combattre à une Étape de Frappe lors de laquelle il a perdu son dernier Point de Vie. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle doit adopter la Posture Forme Miroir ; on ignore toute Règle Spéciale ou Posture susceptible d'empêcher le Joueur en Contrôle d'adopter cette Posture. Forme Miroir : si cette Posture est choisie, les Jets de Touche faits pour cette Figurine à l'Étape de Frappe suivante réussissent toujours sur un résultat de 4+, quelle que soit la Caractéristique de Capacité de Combat de la Figurine adverse. En outre, si le Joueur en Contrôle n'a pas l'Avantage en Défi à l'Étape de Frappe suivante et que la Caractéristique de Points de Vie de cette Figurine est réduite à 0 ou moins, le Joueur en Contrôle peut malgré tout faire des attaques pour cette Figurine à cette Étape de Frappe, avant qu'elle soit retirée comme Perte.",
  },
  {
    nom: "Grenades Nemesii",
    texte:
      "Une Charge déclarée contre une Unité comprenant au moins une Figurine dotée de grenades Nemesii et qui n'est pas Verrouillée en Combat est toujours une Charge Désordonnée, et si on fait un Mouvement de Charge pour une telle Charge, on considère que toutes les Figurines de l'Unité Assaillante traversent du Terrain Dangereux.",
  },
  {
    nom: "Polymorphine",
    texte:
      "Une Figurine ayant cette Règle Spéciale ne peut être ciblée ni par les Attaques de Tir ni par les Charges, sauf si elle a déjà attaqué au cours de la Bataille ou si une Unité ennemie a réussi un Test d'Intelligence à cette fin. Une Unité composée uniquement de Figurines ayant cette Règle Spéciale ne peut pas être choisie comme Cible d'une Attaque de Tir ou d'une Charge. Quand une Unité ennemie achève un Déplacement à 3 pouces d'une Figurine ayant cette Règle Spéciale, le Joueur en Contrôle de l'Unité ennemie peut faire un Test d'Intelligence pour ladite Unité ; s'il est réussi, cette Règle Spéciale n'a plus aucun effet sur cette Figurine pour le reste de la Bataille.",
  },
  {
    nom: "La Confusion Règne",
    texte:
      "La première Unité qu'une Figurine ayant cette Règle Spéciale Charge au cours de la Bataille se retrouve Sonnée.",
  },
  {
    nom: "Décalage de Phase (X)",
    texte:
      "Les Attaques faites avec la Règle Spéciale Décalage de Phase (X) ignorent parfois l'ensemble des Jets de Mitigation de Dégâts et des Jets de Sauvegarde. Quand on fait un Jet de Blessure pour une Attaque ayant cette Règle Spéciale, et que ce Jet de Blessure est supérieur ou égal à la Valeur de X attachée à cette variante de la Règle Spéciale, on ignore tout Jet de Mitigation de Dégâts et de Sauvegarde pour la Blessure infligée. Cette Règle Spéciale ne peut être déclenchée que par un Jet de Blessure et n'a aucun effet quand on fait un Jet de Pénétration de Blindage.",
  },
  {
    nom: "Etherium",
    texte:
      "Quand une Figurine ayant cette Règle Spéciale se voit allouer une Blessure Non Sauvegardée suite à une Attaque de Tir, les Dégâts de ladite Blessure Non Sauvegardée sont réduits de 1, jusqu'à un minimum de 1.",
  },
  {
    nom: "Frenzon",
    texte:
      "Posture de Défi qui augmente la Caractéristique d'Attaques de la Figurine et confère un bonus au résultat d'un Jet de Concentration qu'on fait pour elle en Défi, au prix d'une Blessure automatique. Tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi, son Joueur en Contrôle doit adopter la Posture Surcharge Biologique ; on ignore toute Règle Spéciale ou Posture susceptible de l'en empêcher. Surcharge Biologique : si cette Posture est choisie, le Joueur en Contrôle gagne un modificateur de +3 à son Jet de Concentration à l'Étape de Concentration suivante, et on modifie de +3 la Caractéristique d'Attaques de cette Figurine pour la durée de l'Étape de Frappe suivante. Cependant, pour chaque résultat de 1 obtenu à un Jet de Touche fait pour les Attaques de cette Figurine à cette Étape de Frappe, cette dernière subit une Blessure Non Sauvegardée avec des Dégâts de 1, allouée à la fin de l'Étape de Frappe.",
  },
  {
    nom: "Infocyte",
    texte:
      "Une Figurine ayant cette Règle Spéciale donne accès aux Réactions Avancées Auspectre et Dérivation de Signum à son Joueur en Contrôle.",
  },
  {
    nom: "Servomembres Autotomiques",
    texte:
      "À l'Étape Répercussions de la Sous-phase de Résolution de la Phase d'Assaut, une Figurine ayant cette Règle Spéciale choisit toujours l'option de Répercussions Se Désengager, quel que soit le vainqueur du Combat.",
  },
  {
    nom: "Auspectre",
    texte:
      "Réaction Avancée du Clade Vanus (Divisio Assassinorum) qui permet au Joueur Réactif de perturber le placement d'un Aéronef ennemi qui arrive des Réserves Aériennes. Déclencheur : le Joueur Réactif peut la déclarer à la Sous-phase de Réserves quand le Joueur Actif réussit un Jet de Réserves pour une Unité qui arrive des Réserves Aériennes. Coût : gratuite. Cible : l'Unité en Réserves Aériennes pour laquelle le Joueur Actif vient de réussir ce Jet de Réserves. Processus : (1) le Joueur Actif doit donner une Affectation de Combat à l'Unité Cible ; (2) avant que le Joueur Actif ne la place sur le Champ de Bataille, le Joueur Réactif fait un Test d'Intelligence pour l'Unité Réactive ; (3) s'il est réussi, le Joueur Réactif peut, à la place du Joueur Actif, placer l'Unité Cible n'importe où le long d'un Bord du Champ de Bataille valide pour son Affectation de Combat — s'il est raté, cette Réaction est sans effet ; (4) à la Phase de Mouvement suivante, le Joueur Actif peut aussitôt faire pivoter l'Unité Cible avant de la déplacer normalement, conformément à son Affectation de Combat.",
  },
  {
    nom: "Dérivation de Signum",
    texte:
      "Réaction Avancée du Clade Vanus (Divisio Assassinorum) qui permet au Joueur Réactif de tenter de Neutraliser ou de Fixer une Unité qui arrive des Réserves. Déclencheur : le Joueur Réactif peut la déclarer à la Phase de Mouvement, quand le Joueur Actif déploie une Unité qui arrive des Réserves. Coût : gratuite. Cible : l'Unité qui entre ainsi en jeu depuis les Réserves, si elle se trouve à 12 pouces et en Ligne de Vue du Joueur Réactif. Processus : le Joueur en Contrôle fait un Test d'Intelligence pour l'Unité Réactive ; s'il est réussi, l'Unité Cible gagne le Statut Tactique Neutralisée ou Fixée, au choix du Joueur Réactif ; s'il est raté, cette Réaction est sans effet.",
  },
  {
    nom: "Conditionnement Contre-nature",
    texte:
      "Les Règles Spéciales Phage (X) et Empoisonnée (X) sont sans effet sur une Figurine ayant cette Règle Spéciale : on ignore les effets de toutes les variantes de ces deux Règles Spéciales quand on cible une Figurine ayant cette Règle Spéciale.",
  },
  {
    nom: "Le Venem",
    texte:
      "Une Figurine blessée par une Arme ayant cette Règle Spéciale doit réussir un Jet d'Endurance à la fin de chaque Tour de Bataille suivant, sous peine de subir une nouvelle Blessure. On ne peut tenter aucun Jet de Sauvegarde ni de Mitigation de Dégâts contre une Blessure ainsi subie. Une Figurine dont la Caractéristique de Points de Vie est réduite à 0 à cause de cette Règle Spéciale est retirée comme Perte, y compris si elle est Embarquée à bord d'une autre Figurine ou si elle se trouve en Réserves.",
  },
  /* --- Cults Abominatio (Abomination Infernus). --- */
  {
    nom: "Régénération Osméotique",
    texte:
      "Posture disponible tant qu'une Figurine ayant cette Règle Spéciale est Engagée en Défi : quand elle est choisie, le Joueur en Contrôle de cette Figurine ne peut appliquer aucun modificateur positif au Jet de Concentration. Cependant, si cette Figurine n'est pas réduite à 0 Point de Vie à l'Étape 4 de l'Étape de Frappe et que la Figurine adverse a subi au moins 1 Blessure, elle augmente de +1 sa Caractéristique de Points de Vie, jusqu'à concurrence de sa Caractéristique de Points de Vie de Base, avant que les joueurs reprennent l'Étape 2 de la procédure de Défi ou qu'ils passent à l'Étape de Gloire. Aucun Point de Vie regagné en vertu de cette Règle Spéciale n'affecte le nombre de Blessures infligées par l'Adversaire pour la Résolution de Combat.",
  },
  {
    nom: "Tir Fatal",
    texte:
      "Les Figurines ayant cette Règle Spéciale ignorent les Jets de Mitigation de Dégâts de Dissimulation (X) contre les Blessures infligées au cours d'une Attaque de Tir. En outre, quand on fait une Attaque de Tir pour une Figurine ayant cette Règle Spéciale, au début de l'Étape 3 de la procédure d'Attaque de Tir, le Joueur en Contrôle peut appliquer une des Règles Spéciales suivantes à toutes les Armes dont la Figurine est dotée, pour la durée de cette Attaque de Tir : Meurtrière (5+), Lacération (5+), ou Choc (Fixée, Neutralisée).",
  },
  {
    // Journal Tactica : Zone Mortalis (Section Technicien de Combat
    // Auxilia). Le passage décrivant précisément « Contourner le
    // Cogitateur (X) »/le Test d'Interface était partiellement
    // recouvert par une autre colonne de texte sur la photo source :
    // gardé seulement le mécanisme clairement lisible.
    nom: "Décrypteur de combat",
    texte:
      "Ces dispositifs sont amorcés avec des données-djinn de faible qualité et d'autres esprits-codes agressifs mais éphémères. Une fois libérés dans un système, ils envahissent en masse les nœuds cogitateurs, retardant temporairement le déploiement des protocoles de sécurité et permettant à l'opérateur de manipuler librement l'hôte. Les Décrypteurs de combat permettent aux Figurines d'interagir avec les Règles Spéciales et Réactions Avancées de Zone Mortalis : une Unité qui compte au moins une Figurine dotée d'un Décrypteur de combat peut utiliser la Règle Spéciale Bypass Cogitator (X) comme si cette Figurine avait la Règle Spéciale Guerrier-artisan (X) ; de plus, lors d'un Test d'Interface, une Figurine dotée d'un Décrypteur de combat est considérée avoir une caractéristique d'Intelligence de base de 9.",
  },
  {
    // Journal Tactica : The Forges of Saturn (Centurion en Armure
    // Terminator Saturnine, Escouade de Commandement Terminator
    // Saturnine, Conclave des Phraetus Oints).
    nom: "Synchroniseur de téléportation Saturnine",
    texte:
      "Intégrés aux imposants plastrons qui caractérisent l'Armure Terminator Saturnine, les synchroniseurs de téléportation se lient aux transpondeurs de téléportation des officiers supérieurs, permettant des assauts de téléportation massifs par des guerriers équipés en Saturnine. Une Figurine dotée d'un synchroniseur de téléportation Saturnine qui est en Réserves gagne la Règle Spéciale Frappe en Profondeur si son Unité a été rejointe par une Figurine dotée d'un transpondeur de téléportation Saturnine.",
  },
  {
    // Journal Tactica : The Forges of Saturn (Conclave des Phraetus
    // Oints, Word Bearers). Le passage décrivant précisément le
    // déclenchement était réparti sur deux colonnes qui se recoupaient
    // sur la photo source : reconstruit en ne gardant que le mécanisme
    // clairement identifiable (Test d'Endurance des Unités proches en
    // fin de Sous-Phase d'Attaques, D3 Blessures automatiques en cas
    // d'échec).
    nom: "Manteau à Feu Warp",
    texte:
      "Choisis par prognostication rituelle, les démons liés aux armures Saturnine que portent les Oints Phraetus dégagent un maléfique effluve d'ombre, drainant l'énergie de la puissance de feu adverse pour la restituer en geysers de Feu Warp bouillonnant. Les manteaux à Feu Warp donnent aux Figurines une chance d'infliger des Blessures aux Unités proches quand elles sont touchées par des Attaques de Tir. À la fin de la Sous-Phase d'Attaques de toute Phase de Tir, si une Unité comprend au moins une Figurine dotée d'un manteau à Feu Warp et qu'elle a réussi au moins un Test de Sauvegarde d'Armure ou Invulnérable contre des Blessures infligées par des Attaques de Tir au cours de cette Phase de Tir, toute Unité ayant au moins une Figurine à moins de 8 pouces d'au moins une Figurine de cette Unité doit faire un Test d'Endurance, sauf si elle comprend elle-même au moins une Figurine dotée d'un manteau à Feu Warp. Une Unité qui échoue ce Test subit D3 Blessures automatiques avec une Caractéristique de Dégâts de 1 et un PA de 2, sans Sauvegarde d'aucune sorte, qui peuvent être allouées comme si elles avaient été infligées par une Attaque de Tir.",
  },
  {
    // Journal Tactica : Dropsite (Escouade de Commandement et de
    // Contrôle Augure).
    nom: "Coordinateurs de Champ de Bataille",
    texte:
      "Certains guerriers sont spécifiquement entraînés à l'exécution de stratégies plus larges, dignes de confiance pour coordonner leurs semblables sous la conduite de leur commandant. Cette Règle Spéciale permet au Joueur en Contrôle de réduire le coût en Points de Réaction d'une Réaction, une fois par Tour. Une fois par Tour, si une Unité qui comprend au moins une Figurine ayant cette Règle Spéciale est à moins de 18 pouces d'une Unité qui fait une Réaction, le Joueur en Contrôle peut faire un Test d'Intelligence pour cette Unité. Si une Figurine de l'Unité ayant cette Règle Spéciale a Ligne de Vue sur une Figurine de l'Unité Réactive, le Joueur en Contrôle peut modifier le résultat de ce Test de -1. Si le Test est réussi, cette Réaction coûte un Point de Réaction de moins (jusqu'à un minimum de 0).",
  },
  {
    // Journal Tactica : Dropsite (Maître de la Descente).
    nom: "Maître de la Descente",
    texte:
      "Les Maîtres de la Descente plongent sur le champ de bataille en avant du reste de leurs forces, souvent les premiers à fouler le sol du champ de bataille. Une Figurine ayant cette Règle Spéciale peut arriver par Frappe en Profondeur dès le premier Tour de Bataille. Si une Figurine ayant cette Règle Spéciale est en Réserves, et si cette Figurine ainsi que toutes les autres Figurines de la même Unité ont le Type Infanterie et le Sous-type Antigrav, l'Unité de cette Figurine peut utiliser la Règle Spéciale Frappe en Profondeur pour entrer en jeu dès le premier Tour de Bataille. Une seule Unité d'une Armée peut faire usage de cette Règle Spéciale au cours d'un même Tour de Bataille.",
  },
  {
    // Journal Tactica : Dropsite (Maître de la Descente) — débloque le
    // Détachement Auxiliaire Fer de Lance de Chute
    // (organigramme-data.js).
    nom: "Fer de Lance",
    texte:
      "En tant que fer de lance d'un assaut aéroporté des Legiones Astartes, les Maîtres de la Descente s'entourent des guerriers les plus capables de leur compagnie, chacun un exemple de leur Légion et armé des meilleures armes et compétences aiguisées au fil d'innombrables batailles. Une Armée dont le Détachement Principal comprend une Figurine ayant cette Règle Spéciale peut choisir le Détachement Auxiliaire Fer de Lance de Chute une fois par Armée, en suivant toutes les Règles normales de sélection des Détachements Auxiliaires.",
  },
  {
    // Journal Tactica : Dropsite (Maître de la Descente).
    nom: "Strato-vox",
    texte:
      "Les strato-vox sont des terminaux de commandement et de contrôle à haut gain, capables de se coordonner avec les systèmes de guidage des Drop Pods et autres engins de largage, et même des téléportariums, ajustant automatiquement les coordonnées d'arrivée en temps réel pendant que la cible est en approche du champ de bataille, assurant un déploiement précis des forces d'appui. Tant qu'au moins une Figurine dotée d'un strato-vox est sur le champ de bataille, avant de faire un Test de Réserves pour une Unité en Réserves qui comprend des Figurines ayant la Règle Spéciale Frappe en Profondeur, le Joueur en Contrôle peut choisir d'activer ce strato-vox. S'il le fait, ce Test de Réserves est automatiquement réussi, mais l'Unité pour laquelle il a été activé doit faire une Frappe en Profondeur au lieu de se déployer normalement.",
  },
  {
    // Journal Tactica : Dropsite, page « Additional Prime Advantage ».
    // Mécanique de Case d'Organigramme de Force Suprême/Avantage
    // Principal au sens du LIVRE ANGLAIS (« Prime Slot »), distincte des
    // Avantages Principaux de Cases Principales déjà modélisés sur ce
    // site (même homonymie déjà actée pour Avantage Principal/Case
    // d'Organigramme de Force Suprême, voir CLAUDE.md, Inductii) — non
    // modélisée mécaniquement, texte seul.
    nom: "Cadres d'Interdiction",
    texte:
      "Si une Unité Escouade Tactique ou Despoiler Squad (non transcrite pour les Legiones Astartes à ce jour) de la Liste d'Armée des Legiones Astartes est sélectionnée pour occuper une Case d'Organigramme de Force Suprême, le Joueur en Contrôle peut sélectionner l'Avantage Principal suivant : Cadres d'Interdiction — toutes les Figurines d'une Unité sélectionnée pour occuper une Case d'Organigramme de Force Suprême avec cet Avantage Principal gagnent les Règles Spéciales Positions Dissimulées et Sacrifiable (1).",
  },
  {
    nom: "Positions Dissimulées",
    texte:
      "Que ce soit par dissimulation optique, repaires cachés ou simplement en se soustrayant à la vue, de nombreuses forces usent de subterfuges pour tendre une embuscade à leur ennemi. Cette Règle Spéciale permet aux Figurines d'utiliser une Réaction Avancée pour arriver depuis les Réserves à proximité immédiate d'une Unité ennemie. Le Joueur en Contrôle d'une Unité qui ne comprend que des Figurines ayant cette Règle Spéciale peut utiliser la Réaction Avancée Embuscade Dissimulée.",
  },
  {
    nom: "Embuscade Dissimulée",
    texte:
      "Réaction Avancée. Déclencheur : le Joueur Réactif peut déclarer cette Réaction à l'Étape 2 du processus de la Sous-Phase de Mouvement, après qu'une Unité ennemie a terminé un Mouvement. Coût : le Joueur Réactif doit dépenser 1 point de son Allocation de Réactions pour la déclarer, payé dès que la déclaration est faite. Cible : l'Unité Cible est toujours l'Unité dont le Mouvement a déclenché la Réaction. Le Joueur Réactif doit sélectionner une Unité sous son contrôle qui ne comprend que des Figurines ayant la Règle Spéciale Positions Dissimulées et qui est en Réserves ; cette Unité est l'Unité Réactive. Processus : (1) le Joueur Réactif sélectionne un Modèle de l'Unité Réactive et le place n'importe où sur le champ de bataille hors de la Zone de Déploiement adverse, à moins de 6 pouces de l'Unité ayant déclenché la Réaction et à au moins 5 pouces de toute Figurine ennemie, ainsi qu'à 1 pouce de toute Bordure de champ de bataille ou pièce de Terrain Infranchissable ; les Modèles restants sont ensuite placés en Cohérence d'Unité avec au moins une autre Figurine de la même Unité et à moins de 6 pouces du premier Modèle placé, sous les mêmes contraintes de distance ; toute Figurine qui ne peut être placée ainsi est Retirée comme Perte immédiatement ; (2) une fois l'Unité Réactive déployée, le Joueur Réactif peut soit faire une Attaque de Tir avec elle contre l'Unité ayant déclenché la Réaction (en Tirs au Jugé), soit faire une Charge Désordonnée avec elle, qui doit viser cette même Unité.",
  },

  /* --- Démons de la Tempête de la Ruine (« Legacies of the Age of
     Darkness : Daemons of the Ruinstorm », Faction complète — pas des
     ajouts Legacy sur un roster de Légion existant, voir CLAUDE.md).
     Les 8 Dominions Éthériques ci-dessous sont normalement choisis UNE
     FOIS pour toute l'Armée (menu « Dominion Éthérique »,
     js/organigramme.js) ; Ka'bandha/Cor'bax Utterblight/Samus ont
     chacun le leur fixé en dur (Trait non remplaçable). --- */
  {
    nom: "Profanateurs",
    texte:
      "Un Modèle ayant cette Règle Spéciale qui réussit un Test de Volonté gagne la Règle Spéciale Ligne (X). Au début de chaque Sous-phase de Victoire, le Joueur en Contrôle d'une Unité entièrement composée de Modèles ayant cette Règle Spéciale peut faire un Test de Volonté ; s'il est réussi, tous les Modèles de l'Unité gagnent la Règle Spéciale Ligne (X) jusqu'à la fin de la Sous-phase de Victoire en cours, la valeur de X étant déterminée par l'écart entre le résultat final du Test et la Caractéristique de Volonté utilisée pour ce Test : 0-1 → Ligne (1) ; 2 → Ligne (2) ; 3 ou plus → Ligne (3). Si le Test de Volonté est raté, l'Unité subit les Périls du Warp.",
  },
  {
    nom: "Terreur Primordiale",
    texte:
      "Quand une Unité qui comprend une Figurine ayant cette Règle Spéciale est déclarée Unité Cible d'une Charge, ou Unité Cible d'une Réaction ou d'une Réaction Avancée, le Joueur en Contrôle de l'Unité pour laquelle la Charge ou la Réaction est déclarée doit faire un Test de Commandement. Si le Test est réussi, la Charge ou la Réaction se résout normalement. Si le Test est raté, l'Unité pour laquelle la Charge ou la Réaction a été déclarée gagne immédiatement le Statut Sonnée et le Joueur en Contrôle ne peut déclarer aucune autre Charge ni Réaction pour cette Unité pendant cette Phase, mais son Allocation de Réactions restante n'est pas réduite.",
  },
  {
    nom: "Champion du Dominion",
    texte:
      "Pendant la Sous-phase de Défi, si une Figurine ayant cette Règle Spéciale est éligible, elle doit être déclarée Challenger ou pour accepter un Défi ; si plusieurs Figurines ayant cette Règle Spéciale sont éligibles, le Joueur en Contrôle choisit laquelle. De plus, si une Figurine ayant cette Règle Spéciale devait gagner le Statut Disgracié, elle subit à la place des blessures automatiques selon le Sous-type Maléfique, mais ces blessures doivent être allouées à la Figurine ayant cette Règle Spéciale, et ne peuvent pas être allouées aux Figurines de toute Unité qu'elle aurait rejointe.",
  },
  {
    nom: "Héraut de l'Irréalité",
    texte:
      "Pendant l'Étape Déclarer les Réserves de la Mission, le Joueur en Contrôle peut sélectionner une autre Unité de la Liste d'Armée des Démons de la Tempête de la Ruine faisant partie de l'Armée, pour chaque Figurine ayant cette Règle Spéciale dans l'Armée. Chaque Figurine de chacune des Unités sélectionnées gagne la Règle Spéciale Frappe en Profondeur et le Trait Faille du Warp pour la durée de la Bataille. Pendant l'une de ses Sous-phases de Réserves, le Joueur en Contrôle d'une Figurine ayant cette Règle Spéciale peut sélectionner une Figurine amie ayant cette Règle Spéciale, qui n'est pas Verrouillée en Combat, pour ouvrir une faille du warp ; s'il le fait, il peut alors sélectionner une Unité de son Armée qui est en Réserves et qui ne comporte que des Figurines ayant le Trait Faille du Warp. Les Jets de Réserve faits pour cette Unité pendant cette Sous-phase réussissent automatiquement et l'Unité effectue une Frappe en Profondeur normalement, à deux exceptions près : la première Figurine de l'Unité doit être placée au Contact Socle à Socle avec la Figurine qui a ouvert la faille du warp, et une Charge peut être déclarée pour l'Unité pendant la Sous-phase de Charge de ce même Tour de Joueur.",
  },
  {
    // Objet de Wargear (page 23), pas une Règle Spéciale d'Arme — même
    // principe que le Bouclier tempête modèle Proteus déjà existant.
    nom: "Totem de Dominion",
    texte:
      "Quand une Unité entièrement composée de Modèles de Sous-type Maléfique qui comprend au moins un Modèle ayant cet objet de Wargear devrait gagner un Statut Tactique quel qu'il soit, cette Unité subit à la place 1 blessure automatique avec une Caractéristique de Dégâts de 1, contre laquelle aucune Sauvegarde d'aucune sorte ne peut être faite, au lieu des D3 blessures normalement prévues par le Sous-type Maléfique.",
  },
  {
    // Trait porté par le Souverain Démoniaque, Ka'bandha, Cor'bax
    // Utterblight et Samus — lié au bonus de Réaction « Additional
    // Reaction Point » (p. 6), non simulé mécaniquement par cet outil
    // (même principe que État-major Suprême de Cohorte/Investigatus-
    // Militant).
    nom: "Champion de la Tempête de la Ruine",
    texte:
      "Si le Détachement Principal d'une Armée est issu de la Liste d'Armée des Démons de la Tempête de la Ruine et inclut au moins une Figurine ayant ce Trait, ou qu'un Détachement de Seigneur des Batailles de la même Liste d'Armée en inclut une, le Joueur en Contrôle gagne un Point de Réaction bonus.",
  },
  {
    nom: "Ruine Rampante",
    texte:
      "Dominion Éthérique. Un Modèle ayant ce Trait gagne les Règles Spéciales Frappe en Profondeur et Profanateurs. Un Modèle ayant ce Trait de Dominion Éthérique et le Sous-type État-major ou Champion peut recevoir le Trait Psyker et jusqu'à deux des Disciplines Psychiques suivantes : Pyromancie (+10 Points par Modèle), Télékinésie (+20 Points par Modèle), Divination (+20 Points par Modèle).",
  },
  {
    nom: "Massacre Insouciant",
    texte:
      "Dominion Éthérique. Un Modèle ayant ce Trait gagne la Règle Spéciale Profanateurs. De plus, aucune Unité qui comprend au moins un Modèle ayant ce Trait ne peut jamais être la Cible ou le Focus d'une Bénédiction ou d'une Malédiction Psychique.",
  },
  {
    nom: "Corruption Putride",
    texte:
      "Dominion Éthérique. Tout Modèle ayant ce Trait gagne la Règle Spéciale Profanateurs, la Règle Spéciale Insensible à la Douleur (6+) et le Sous-type Lourd. De plus, chaque Modèle ayant ce Trait qui a aussi une variante de la Règle Spéciale Massif (X) gagne également la Règle Spéciale Explose (5+). Un Modèle ayant ce Trait de Dominion Éthérique et le Sous-type État-major ou Champion peut recevoir le Trait Psyker et la Discipline Psychique Biomancie pour +20 Points par Modèle.",
  },
  {
    nom: "Sensation Extatique",
    texte:
      "Dominion Éthérique. Un Modèle ayant ce Trait gagne la Règle Spéciale Profanateurs. Tout Modèle ayant ce Trait qui n'a pas le Sous-type Lourd gagne le Sous-type Léger. Un Modèle ayant ce Trait de Dominion Éthérique et le Sous-type État-major ou Champion peut recevoir le Trait Psyker et jusqu'à deux des Disciplines Psychiques suivantes : Télékinésie (+20 Points par Modèle), Télépathie (+10 Points par Modèle).",
  },
  {
    nom: "Distorsion Informe",
    texte:
      "Dominion Éthérique. Un Modèle ayant ce Trait gagne la Règle Spéciale Profanateurs. Chaque fois qu'une Unité qui comprend un Modèle ayant ce Trait est déclarée Unité Cible d'une Charge, tout Mouvement de Mise en Place fait par l'Unité chargeuse adverse est réduit de D3 pouces, jusqu'à un minimum de 1 pouce. Un Modèle ayant ce Trait de Dominion Éthérique et le Sous-type État-major ou Champion peut recevoir le Trait Psyker et jusqu'à deux des Disciplines Psychiques suivantes : Divination (+20 Points par Modèle), Télépathie (+10 Points par Modèle).",
  },
  {
    nom: "Tempête Infernale",
    texte:
      "Dominion Éthérique. Tout Modèle ayant ce Trait gagne la Règle Spéciale Profanateurs et la Règle Spéciale En Feu (1). Un Modèle ayant ce Trait de Dominion Éthérique et le Sous-type État-major ou Champion peut recevoir le Trait Psyker et la Discipline Psychique Pyromancie pour +10 Points par Modèle.",
  },
  {
    nom: "Dissolution Vorace",
    texte:
      "Dominion Éthérique. Tout Modèle ayant ce Trait gagne la Règle Spéciale Profanateurs et la Règle Spéciale Haine (Maléfique, Psyker). Un Modèle ayant ce Trait de Dominion Éthérique et le Sous-type État-major ou Champion peut recevoir le Trait Psyker et jusqu'à deux des Disciplines Psychiques suivantes : Télékinésie (+20 Points par Modèle), Divination (+20 Points par Modèle), Télépathie (+10 Points par Modèle).",
  },
  {
    nom: "Artifice Malveillant",
    texte:
      "Dominion Éthérique. Tout Modèle ayant ce Trait gagne la Règle Spéciale Profanateurs et la Règle Spéciale Brise-blindage (4+).",
  },

  /* --- Démons de Tzeentch (Journal Tactica : Prospero Burns,
     traduction maison) — sous-faction de la Faction Démons, voir
     js/unites-data.js. Terreur Primordiale, Totem de Dominion et
     Héraut de l'Irréalité sont communs avec la Tempête de la Ruine
     (définis plus haut). --- */
  {
    nom: "Tzeentch",
    texte:
      "Dominion Éthérique (Trait) des Démons de Tzeentch, porté à la place du Trait [Dominion Éthérique] et jamais remplaçable. Toutes les Figurines ayant ce Trait gagnent la Règle Spéciale Convocateurs ; celles qui ont aussi le Trait Psyker ont la Discipline Psychique Tisse-Destin et ne peuvent recevoir aucune autre Discipline Psychique, sauf mention contraire. Alignement des Puissances Ruineuses : si une Unité d'un Détachement a ce Trait, des Unités ayant les Traits Tempête Infernale, Distorsion Informe, Ruine Rampante ou Artifice Malveillant peuvent être sélectionnées dans la même Armée sans restriction ; en revanche, si des Figurines ayant un autre Trait [Dominion Éthérique] figurent dans la même Armée que des Figurines ayant ce Trait, toutes les Figurines de la Faction Démons de l'Armée subissent un modificateur de -2 à leur Commandement, Sang-froid, Volonté et Intelligence (exception spécifique aux règles du Sous-type Maléfique). Gambit Maître des Destins : quand il sélectionne un Gambit, le Joueur en Contrôle d'une Figurine ayant ce Trait peut choisir Maître des Destins à la place de tout autre — il peut alors faire les Tests de Touche et de Blessure de l'Étape de Frappe avec la Capacité de Combat, la Force et les Profils d'Arme du Seigneur du Changement au lieu de ceux de la Figurine.",
  },
  {
    nom: "Maître des Destins",
    texte:
      "Gambit des Figurines ayant le Trait Tzeentch, sélectionnable à la place de tout autre Gambit disponible. Le Joueur en Contrôle peut utiliser les Caractéristiques d'un Seigneur du Changement pour faire ses Attaques : tant que ce Gambit est sélectionné pour une Figurine, il peut faire les Tests de Touche et de Blessure pendant l'Étape de Frappe avec la Capacité de Combat, la Force et les Profils d'Arme du Seigneur du Changement, au lieu des Caractéristiques et des Armes de la Figurine pour laquelle ce Gambit est sélectionné.",
  },
  {
    nom: "Convocateurs",
    texte:
      "Les Psykers peuvent être sélectionnés comme Nœuds pour modifier la valeur de Ligne (X) d'Unités amies ou ennemies. Au début de chaque Sous-phase de Victoire, le Joueur en Contrôle d'au moins une Figurine sur le champ de bataille ayant cette Règle Spéciale peut désigner une Unité amie ou ennemie. Il doit alors sélectionner un Nœud : une Figurine amie ayant à la fois le Trait Psyker et cette Règle Spéciale, qui n'a pas déjà été Nœud pendant ce Tour de Bataille, qui n'est pas Verrouillée en Combat et ne subit aucun Statut Tactique, et faire un Test de Volonté avec la Volonté du Nœud. Si le Test est réussi, toutes les Figurines de l'Unité désignée perdent toute variante d'Avant-garde (X) et gagnent la Règle Spéciale Ligne (1), ou voient toute variante de Ligne (X) qu'elles possèdent déjà modifiée de +1, jusqu'à un maximum de Ligne (3), jusqu'à la fin de la Sous-phase de Victoire en cours ; le Joueur en Contrôle peut ensuite sélectionner un nouveau Nœud et répéter ce processus. Si le Test est raté, le Nœud subit D3 Blessures, contre lesquelles aucune Sauvegarde d'Armure ni Mitigation de Dégâts ne peut être faite (les Sauvegardes Invulnérables restent possibles) ; de plus, toutes les Figurines de l'Unité désignée voient la valeur de toute variante de Ligne (X) qu'elles possèdent modifiée de -1, jusqu'à un minimum de 0, et ne peuvent avoir aucune variante de Ligne (X) modifiée positivement, jusqu'à la fin de la Sous-phase de Victoire en cours.",
  },
  {
    nom: "Tisse-Destin",
    texte:
      "Discipline Psychique des Figurines ayant les Traits Tzeentch et Psyker. Une Figurine qui la possède gagne le Trait Tisseur de Destin, les Pouvoirs Psychiques Métamorphose et Transphasage, et la Réaction Psychique Bouclier Warp.",
  },
  {
    nom: "Tisseur de Destin",
    texte:
      "Trait accordé par la Discipline Psychique Tisse-Destin. Une Figurine ayant ce Trait peut être le Focus des Pouvoirs Psychiques Métamorphose et Transphasage et de la Réaction Psychique Bouclier Warp.",
  },
  {
    nom: "Métamorphose",
    texte:
      "Pouvoir Psychique (Malédiction) de la Discipline Tisse-Destin : si elle réussit, la Cible gagne un Statut Tactique aléatoire. Déclencheur : le Joueur Actif peut le Manifester pendant la Phase de Tir. Focus : une Figurine ayant le Trait Tisseur de Destin contrôlée par le Joueur Actif. Cible : une Unité sans Figurine de Type Véhicule contrôlée par le Joueur Réactif, avec au moins une Figurine à 15 pouces ou moins du Focus et en Ligne de Vue de celui-ci. Durée : effets résolus immédiatement. Processus : le Joueur en Contrôle de l'Unité Cible fait un Test de Résistance, dont le résultat est modifié de l'écart entre la Volonté du Focus et celle de la Cible (ex : Volonté 10 contre 8 → +2 ; Volonté 7 contre 9 → -2 ; une Figurine sans Volonté est considérée comme ayant Volonté 12). S'il est raté, il lance un D6 et l'Unité Cible gagne le Statut Tactique correspondant : 1 → Fixée ; 2-3 → Sonnée ; 4-6 → Neutralisée. S'il est réussi, aucun effet.",
  },
  {
    nom: "Transphasage",
    texte:
      "Pouvoir Psychique (Malédiction) de la Discipline Tisse-Destin : s'il réussit, le Terrain de Zone ciblé ne bloque pas la Ligne de Vue. Déclencheur : le Joueur Actif peut le Manifester pendant la Phase de Tir. Focus : une Figurine ayant le Trait Tisseur de Destin contrôlée par le Joueur Actif. Cible : une zone de Terrain de Zone Moyen ou Lourd ne dépassant 10 pouces dans aucune dimension ; s'il n'y en a aucune sur le champ de bataille, un point unique dans une zone de Terrain Moyen ou Lourd. Durée : jusqu'à la fin de la prochaine Phase de Tir du Joueur adverse. Processus : le Joueur en Contrôle du Focus fait un Test de Manifestation ; s'il est réussi, la zone sélectionnée (ou toute zone de Terrain de Zone à 5 pouces ou moins du point sélectionné) ne bloque pas la Ligne de Vue pendant la Durée du Pouvoir ; s'il est raté, aucun effet.",
  },
  {
    nom: "Bouclier Warp",
    texte:
      "Réaction Psychique (Bénédiction) de la Discipline Tisse-Destin : permet à une Unité de gagner une Mitigation de Dégâts de Dissimulation. Déclencheur : le Joueur Réactif peut la déclarer au début de l'Étape 3 d'une Attaque de Tir du Joueur Actif qui cible une Unité comprenant au moins une Figurine ayant le Trait Tisseur de Destin. Coût : 1 point d'Allocation de Réactions, payé seulement si le Test de Volonté est réussi. Focus : une Figurine ayant le Trait Tisseur de Destin contrôlée par le Joueur Réactif et faisant partie de l'Unité ciblée. Cible : l'Unité du Focus. Durée : jusqu'à la fin de la Sous-phase où elle a été déclarée. Processus : le Joueur en Contrôle du Focus fait un Test de Manifestation ; s'il est réussi, toutes les Figurines de l'Unité Cible gagnent une Mitigation de Dégâts de Dissimulation (5+) contre toutes les blessures infligées ; s'il est raté, aucun effet.",
  },
  {
    nom: "Champion des Dieux Sombres",
    texte:
      "Pendant la Sous-phase de Défi, si une Figurine ayant cette Règle Spéciale est éligible, elle doit être déclarée Challenger ou pour accepter un Défi ; si plusieurs Figurines ayant cette Règle Spéciale sont éligibles, le Joueur en Contrôle choisit laquelle. De plus, si une Figurine ayant cette Règle Spéciale devait gagner le Statut Disgracié, elle est à la place retirée du champ de bataille et placée en Réserves.",
  },
  {
    nom: "Mitose Infernale",
    texte:
      "Réaction des Horreurs de Tzeentch. Déclencheur : le Joueur Réactif peut la déclarer à l'Étape 9 de toute Attaque de Tir dont l'Unité Cible comprend une ou plusieurs Figurines ayant cette Règle Spéciale ; elle ne peut pas être déclenchée par une Attaque de Tir faite uniquement avec des Armes ayant le Trait Désintégrateur. Coût : 1 point d'Allocation de Réactions. Cible : l'Unité Réactive est toujours l'Unité ciblée par l'Attaque de Tir qui a déclenché la Réaction ; une majorité de ses Figurines doit avoir cette Règle Spéciale au moment de la déclaration. Processus : à l'Étape 11, une fois toutes les Pertes de l'Unité Cible retirées, deux Horreurs Bleues sont placées sur le champ de bataille pour chaque Horreur Rose retirée comme Perte, en Cohérence d'Unité avec une Figurine de l'Unité qui n'a pas été placée par cette Réaction, et jamais à 1 pouce ou moins d'une Figurine ennemie. Les Figurines qui ne peuvent pas être placées à cause de ces restrictions sont considérées comme Détruites.",
  },
  {
    nom: "Marées du Changement",
    texte:
      "L'Allocation de Réactions de Base d'un Joueur dont l'Armée comprend une Figurine ayant cette Règle Spéciale est déterminée en lançant un D3 au début de chacun des Tours de Joueur où il est le Joueur Réactif. Le résultat de ce jet, plus les éventuels Points de Réaction bonus obtenus via la Limite de Points de Bataille, donne son Allocation de Réactions pour ce Tour.",
  },
  {
    // Règle Spéciale d'Arme (Bâton du Changement).
    nom: "Fléau Warp",
    texte:
      "Si une Figurine est réduite à 0 Points de Vie ou 0 Points de Coque par une attaque faite avec une Arme ayant cette Règle Spéciale, elle Explose automatiquement, comme décrit par la Règle Spéciale Explose (X), avant d'être retirée comme Perte.",
  },
  {
    // Règle Spéciale d'Arme (Regard funeste).
    nom: "Embrasement Warp",
    texte:
      "Une Figurine qui subit une Blessure Non Sauvegardée infligée par une Arme ayant cette Règle Spéciale subit D3 blessures au lieu de 1. Le nombre de blessures subies peut être limité par des Règles Spéciales telles que Guerrier Éternel (X).",
  },

  /* --- Démons de Slaanesh (Journal Tactica : The Battle for the
     Signus Cluster, traduction maison) — sous-faction de la Faction
     Démons, voir js/unites-data.js. Terreur Primordiale, Totem de
     Dominion, Héraut de l'Irréalité et Champion des Dieux Sombres sont
     communs avec la Tempête de la Ruine/les Démons de Tzeentch
     (définis plus haut). --- */
  {
    nom: "Slaanesh",
    texte:
      "Dominion Éthérique (Trait) des Démons de Slaanesh, porté à la place du Trait [Dominion Éthérique] et jamais remplaçable. Toutes les Figurines ayant ce Trait gagnent les Règles Spéciales Hédonistes et Musc Soporifique ; celles qui ont aussi le Trait Psyker ont la Discipline Psychique Ravissement et ne peuvent recevoir aucune autre Discipline Psychique, sauf mention contraire. Alignement des Puissances Ruineuses : si une Unité d'un Détachement a ce Trait, des Unités ayant les Traits Tempête Infernale, Sensation Extatique, Ruine Rampante ou Artifice Malveillant peuvent être sélectionnées dans la même Armée sans restriction ; en revanche, si des Figurines ayant un autre Trait [Dominion Éthérique] figurent dans la même Armée que des Figurines ayant ce Trait, toutes les Figurines de la Faction Démons de l'Armée subissent un modificateur de -2 à leur Commandement, Sang-froid, Volonté et Intelligence (exception spécifique aux règles du Sous-type Maléfique). Gambit Douleur Bienheureuse et Réaction Avancée Soif de Bataille réservés aux Figurines/Unités ayant ce Trait.",
  },
  {
    nom: "Douleur Bienheureuse",
    texte:
      "Gambit des Figurines ayant le Trait Slaanesh, sélectionnable à la place de tout autre Gambit disponible. Le Joueur en Contrôle gagne des attaques pendant l'Étape de Frappe pour chaque Blessure infligée à sa Figurine, qu'elle soit sauvegardée ou non. Ce Gambit ne peut être sélectionné qu'une fois par Défi. Quand il est sélectionné, le Joueur adverse gagne l'Avantage du Défi sans qu'aucun Jet de Focus ne soit fait. En revanche, pour chaque Test de Blessure réussi par le Joueur adverse pendant l'Étape de Frappe, la Caractéristique d'Attaques de la Figurine pour laquelle ce Gambit a été sélectionné est modifiée de +2 pour la durée de cette Étape de Frappe.",
  },
  {
    nom: "Soif de Bataille",
    texte:
      "Réaction Avancée accessible au Joueur en Contrôle de toute Unité ne comprenant que des Figurines ayant le Trait Slaanesh : permet à l'Unité Réactive de se déplacer quand elle est la cible d'une Attaque de Tir ennemie, et ses Figurines survivantes gagnent +1 en Initiative. Déclencheur : une fois par Tour, le Joueur Réactif peut la déclarer pendant la Phase de Tir, à l'Étape 11 de toute Attaque de Tir faite par le Joueur Actif, après le retrait des Pertes causées par cette Attaque ; elle ne peut pas être déclenchée par une Attaque de Tir faite uniquement avec des Armes ayant le Trait Désintégrateur. Coût : 1 point d'Allocation de Réactions. Cible : l'Unité dont l'Attaque de Tir a déclenché la Réaction ; l'Unité Réactive est toujours l'Unité Cible de cette Attaque de Tir. Processus : le Joueur Réactif lance un dé ; chaque Figurine de l'Unité Réactive peut être déplacée d'une distance en pouces au plus égale au résultat. Une fois l'Unité déplacée, toutes ses Figurines gagnent un modificateur supplémentaire de +1 à leur Initiative jusqu'à la fin du prochain Tour de Joueur de leur Joueur en Contrôle.",
  },
  {
    nom: "Hédonistes",
    texte:
      "Les Figurines ayant cette Règle Spéciale gagnent ou améliorent Ligne (X) quand des Unités ennemies proches subissent des Statuts Tactiques. Au début de chacune de ses Sous-phases de Victoire en tant que Joueur Actif, le Joueur en Contrôle peut désigner une Unité amie ne comprenant que des Figurines ayant cette Règle Spéciale. Pour chaque Statut Tactique (Fixée, Sonnée, Neutralisée ou En Déroute) appliqué à toute Unité ennemie située à 18 pouces ou moins et en Ligne de Vue de l'Unité amie désignée et qui n'a pas le Type Véhicule, l'Unité désignée perd toute variante d'Avant-garde (X) et gagne la Règle Spéciale Ligne (1) pour la durée de la Sous-phase de Victoire, ou modifie de +1 la valeur de toute variante de Ligne (X) qu'elle possède, jusqu'à un maximum de Ligne (3).",
  },
  {
    nom: "Musc Soporifique",
    texte:
      "Les Unités ennemies en Combat avec une Unité ayant cette Règle Spéciale doivent réussir un Test de Volonté avant qu'une option de Conséquence ne soit sélectionnée pour elles. Si un Combat comprend des Figurines ayant cette Règle Spéciale, leur Joueur en Contrôle peut choisir que le Joueur adverse fasse un Test de Volonté pour chacune de ses Unités du Combat sélectionné, avant de choisir une option de Conséquence pour cette Unité. Si le Test est réussi, le Joueur peut choisir une option de Conséquence normalement ; s'il est raté, il doit choisir Tenir. Si une Unité comprend des Figurines ayant le Statut En Déroute, un Test de Volonté doit quand même être fait pour elle : s'il est réussi, l'Unité doit se Replier ; s'il est raté, elle doit Tenir, mais ses Figurines conservent le Statut En Déroute, quel que soit le résultat.",
  },
  {
    nom: "Souffrance Exquise",
    texte:
      "Les Démonettes marquent des Points de Résolution de Combat supplémentaires quand leur adversaire rate ses Jets de Mitigation de Dégâts d'Insensible à la Douleur. Lors du décompte des Points de Résolution de Combat marqués par les Joueurs dans un Combat, le Joueur en Contrôle de toute Figurine ayant cette Règle Spéciale gagne +1 Point de Résolution de Combat pour chaque Jet de Mitigation de Dégâts d'Insensible à la Douleur fait pour une Figurine ennemie, contre une Blessure d'une Attaque de Mêlée faite par une Figurine ayant cette Règle Spéciale, dont le résultat est un 1.",
  },
  {
    // Règle Spéciale d'Arme (Lance miroitante et bouclier).
    nom: "Déviation",
    texte:
      "Quand une Arme ayant cette Règle Spéciale est sélectionnée pour une Figurine pendant un Défi, le Joueur en Contrôle peut sélectionner un Test de Touche réussi fait par le Joueur adverse avec un résultat de 6, et en fixer le résultat à 1.",
  },
  {
    nom: "Ravissement",
    texte:
      "Discipline Psychique (Enraptura) des Figurines ayant les Traits Slaanesh et Psyker. Une Figurine qui la possède gagne le Trait Murmureur, le Pouvoir Psychique Envoûtement et l'Arme Psychique Malignité.",
  },
  {
    nom: "Murmureur",
    texte:
      "Trait accordé par la Discipline Psychique Ravissement. Une Figurine ayant ce Trait peut être le Focus du Pouvoir Psychique Envoûtement.",
  },
  {
    nom: "Envoûtement",
    texte:
      "Pouvoir Psychique (Malédiction) de la Discipline Ravissement : s'il réussit, la Cible ne peut pas faire de Réactions déclenchées par une Unité ayant le Trait Slaanesh. Déclencheur : le Joueur Actif peut le Manifester dans n'importe quelle Phase. Focus : une Figurine ayant le Trait Murmureur contrôlée par le Joueur Actif. Cible : une Unité contrôlée par le Joueur Réactif avec au moins une Figurine à 18 pouces ou moins du Focus et en Ligne de Vue de celui-ci. Durée : effets résolus immédiatement, pour la durée du Tour de Joueur en cours. Processus : le Joueur en Contrôle de l'Unité Cible fait un Test de Résistance (une Figurine sans Volonté est considérée comme ayant une Volonté de base de 8). S'il est raté, aucune Réaction ne peut être déclarée pour l'Unité Cible si l'Unité qui la déclenche comprend des Figurines ayant le Trait Slaanesh. S'il est réussi, aucun autre effet — mais si le Test de Résistance est réussi avec un double, le Focus subit les Périls du Warp.",
  },
  {
    nom: "Malignité",
    texte:
      "Arme Psychique de la Discipline Ravissement (Portée 12 pouces, Trait Psychique) : si un Test de Volonté est réussi, cette attaque utilise les Caractéristiques d'une arme quelconque de l'Unité Cible. Après avoir sélectionné l'Unité Cible d'une attaque faite avec une Arme ayant cette Règle Spéciale, mais avant tout Test de Touche, on fait un Test de Volonté pour la Figurine qui attaque. S'il est raté, l'attaque prend fin immédiatement, et si un double est obtenu, l'Unité attaquante subit les Périls du Warp. S'il est réussi, l'attaquant sélectionne une seule arme de tir parmi celles de n'importe quelle Figurine de l'Unité Cible ; le reste de l'attaque est résolu avec la PF, la FT, la PA, les D et les Règles Spéciales de l'arme sélectionnée. Si cette arme a la Règle Spéciale Explosion (X) ou Souffle, la PF de l'attaque vaut D6 au lieu de celle de l'arme, l'attaque n'utilise pas les Règles Spéciales Explosion (X) ou Souffle et aucun marqueur ni gabarit n'est placé.",
  },
  {
    nom: "Corruption Insidieuse",
    texte:
      "Journal Tactica : The Battle for the Signus Cluster. Les Unités suivantes sélectionnées dans le Détachement Principal d'une Armée d'Allégeance Renégate peuvent recevoir le Sous-type Maléfique pour +20 Points par Figurine : Praetor, Praetor à Réacteurs, Praetor Cataphractii, Praetor Tartaros, Praetor Saturnine.",
  },

  /* --- Légions Brisées (« Legacies of the Age of Darkness : The
     Shattered Legions », Third Edition, Version 1.0) — supplément qui
     réutilise entièrement la Liste d'Armée Legiones Astartes (Liber
     Astartes/Hereticus), pas une Faction avec ses propres Unités. Le
     Trait Légions Brisées remplace le Trait [Legiones Astartes] et les
     18 Traits de Légion qu'il est possible de choisir à sa place (voir
     FACTIONS/js/organigramme.js) ; les 18 entrées de Tactiques Mutables
     ci-dessous ne sont pas appliquées mécaniquement (bonus de combat
     conditionnels, comme les Mutable Tactics/Rites de Guerre déjà
     documentés ailleurs sur ce site), texte de référence seul. */
  {
    nom: "Légions Brisées",
    texte:
      "Trait de Faction qui remplace le Trait [Legiones Astartes], au même titre que les 18 Traits de Légion qu'il est possible de choisir à sa place. Une Armée qui compte au moins un Détachement à ce Trait doit choisir 2 ou 3 Légions parmi les dix-huit et les noter sur sa Feuille de Déploiement d'Armée : ce choix conditionne les Rites de Guerre Légions Brisées sélectionnables et la façon dont ils interagissent avec les Unités de l'Armée.",
  },
  {
    // Prime Advantage (« Case d'Organigramme de Force Suprême » au sens
    // du livre anglais, « Prime Slot ») — mécanique non modélisée sur
    // ce site (même limite que Cadres d'Interdiction/Paladin de
    // l'Hekatonystika/Inductii), texte seul.
    nom: "Parangons de la Légion",
    texte:
      "Avantage Principal réservé à une Unité de Rôle Tactique Commandement, entièrement composée de Modèles ayant le Trait Légions Brisées, sélectionnée pour remplir une Case d'Organigramme de Force Suprême. Ajoute une Case d'Organigramme supplémentaire (n'importe quel Rôle Tactique sauf Haut Commandement, Commandement, Seigneur de Guerre ou Seigneur des Batailles) au Détachement qui inclut cette Unité. Chaque Unité choisie pour occuper cette Case doit être issue de la Liste d'Armée Legiones Astartes, ne comprendre aucun Modèle de Sous-type Unique, et avoir un Trait de Faction correspondant à la Légion représentée par le Modèle qui a servi à choisir cet Avantage. Tous les Modèles de ces Unités voient alors leur Trait de Faction remplacé par « Légions Brisées » et gagnent la Règle Spéciale Spécialistes de Légion.",
  },
  {
    nom: "Spécialistes de Légion",
    texte:
      "Si un Modèle ayant cette Règle Spéciale devait bénéficier de la Règle Spéciale Tactiques Mutables, il ne peut bénéficier que du bonus lié à la seule Légion dont le Trait a été remplacé par l'Avantage Principal Parangons de la Légion.",
  },
  {
    nom: "Armureries de Légion",
    texte:
      "Un Modèle ayant le Trait Légions Brisées peut recevoir des options d'Armurerie (mais aucun Avantage Principal) tirées des pages d'Armurerie de Légion de n'importe laquelle des Légions choisies pour l'Armée, à raison d'une seule Légion par Modèle ; pour l'usage de ces seules options, ce Modèle est alors considéré comme ayant le Trait de cette Légion.",
  },
  {
    nom: "Commandants des Légions Brisées",
    texte:
      "Hibou Khan (White Scars), Alexis Polux (Imperial Fists), Shadrak Meduson (Iron Hands), Saul Tarvitz (Emperor's Children) et Garviel Loken (Sons of Horus) peuvent rejoindre un Détachement Légions Brisées si leur Légion figure parmi celles choisies pour l'Armée ; leur Trait d'Allégeance reste inchangé, mais leur Trait de Faction est alors remplacé par « Légions Brisées ».",
  },
  {
    nom: "Tactiques Mutables",
    texte:
      "Tactica de Légion du Rite de Guerre Les Légions Brisées. Tout Modèle ayant le Trait Légions Brisées, sauf de Type Véhicule, gagne un bonus pour chacune des Légions choisies pour les Détachements Légions Brisées de l'Armée (voir le détail de chaque Légion dans le Glossaire). Si seulement deux Légions ont été choisies, ces Modèles gagnent également la Règle Spéciale Liés par le Sang.",
  },
  {
    nom: "Liés par le Sang",
    texte:
      "Si seulement deux Légions ont été choisies pour les Détachements Légions Brisées de l'Armée, tout Modèle sujet à la Règle Spéciale Tactiques Mutables modifie ses Caractéristiques de Commandement et de Sang-froid de +1 au deuxième et au troisième Tour de Bataille, et de +2 à partir du quatrième Tour de Bataille et de tout Tour de Bataille suivant.",
  },
  {
    nom: "Enfants de l'Antique Nuit",
    texte:
      "Dark Angels. Si les Dark Angels ont été choisis pour les Détachements Légions Brisées de l'Armée, un Modèle sujet à la Règle Spéciale Tactiques Mutables n'est affecté par une Règle Spéciale Peur (X) que s'il se trouve à moins de 6 pouces (au lieu de 12 pouces) d'un Modèle ayant cette Règle Spéciale.",
  },
  {
    nom: "Habileté Sans Égale",
    texte:
      "Emperor's Children. Si les Emperor's Children ont été choisis pour les Détachements Légions Brisées de l'Armée, un résultat de 4+ à un Jet pour Toucher fait pour une Attaque de Mêlée d'un Modèle sujet à la Règle Spéciale Tactiques Mutables est toujours un succès.",
  },
  {
    nom: "Accoutumés à la Dévastation",
    texte:
      "Iron Warriors. Si les Iron Warriors ont été choisis pour les Détachements Légions Brisées de l'Armée, un résultat de 9 ou moins à un Test de Commandement fait en Sous-phase de Moral pour une Unité sujette à la Règle Spéciale Tactiques Mutables est toujours un succès.",
  },
  {
    nom: "Prompts à l'Action",
    texte:
      "White Scars. Si les White Scars ont été choisis pour les Détachements Légions Brisées de l'Armée, une Unité entièrement composée de Modèles sujets à la Règle Spéciale Tactiques Mutables qui fait un Mouvement de Mise en Place ou est sélectionnée pour Ruée modifie l'Initiative de ses Modèles de +1 jusqu'à la fin de la Sous-phase.",
  },
  {
    nom: "Esprit de Fenris",
    texte:
      "Space Wolves. Si les Space Wolves ont été choisis pour les Détachements Légions Brisées de l'Armée, pour un Mouvement de Mise en Place fait pour un Modèle sujet à la Règle Spéciale Tactiques Mutables, le Joueur en Contrôle peut ajouter +1 pouce à la distance du Mouvement, jusqu'à un maximum de 6 pouces.",
  },
  {
    nom: "Volées Dévastatrices",
    texte:
      "Imperial Fists. Si les Imperial Fists ont été choisis pour les Détachements Légions Brisées de l'Armée, pour une Attaque de Volée faite pour un Modèle sujet à la Règle Spéciale Tactiques Mutables, ce Modèle peut faire des Attaques de Volée avec un bolter comme s'il avait le Trait Assaut.",
  },
  {
    nom: "Réputation Meurtrière",
    texte:
      "Night Lords. Si les Night Lords ont été choisis pour les Détachements Légions Brisées de l'Armée, si une Unité qui comprend un Modèle sujet à la Règle Spéciale Tactiques Mutables fait Retirer comme Perte au moins un Modèle ennemi, le Joueur en Contrôle marque 1 Point de Résolution de Combat supplémentaire lors de la résolution de ce Combat pendant ce Tour de Joueur.",
  },
  {
    nom: "Coups Vengeurs",
    texte:
      "Blood Angels. Si les Blood Angels ont été choisis pour les Détachements Légions Brisées de l'Armée, pour un Jet de Blessure fait pour une Attaque de Mêlée d'un Modèle sujet à la Règle Spéciale Tactiques Mutables, ajoutez un modificateur de +1 au résultat si un Modèle de la même Unité a été Retiré comme Perte pendant cette Phase.",
  },
  {
    nom: "Résolution de Fer",
    texte:
      "Iron Hands. Si les Iron Hands ont été choisis pour les Détachements Légions Brisées de l'Armée, quand des attaques faites dans le cadre d'une Attaque de Volée sont allouées, si le Modèle Cible est sujet à la Règle Spéciale Tactiques Mutables, ce Modèle gagne la Règle Spéciale Insensible à la Douleur (4+) jusqu'à la résolution de cette attaque.",
  },
  {
    nom: "Poursuite Frénétique",
    texte:
      "World Eaters. Si les World Eaters ont été choisis pour les Détachements Légions Brisées de l'Armée, quand une Unité qui comprend un Modèle sujet à la Règle Spéciale Tactiques Mutables Poursuit une Unité ennemie, le Joueur en Contrôle peut ajouter +2 pouces à la distance du Mouvement.",
  },
  {
    nom: "Combattants Méthodiques",
    texte:
      "Ultramarines. Si les Ultramarines ont été choisis pour les Détachements Légions Brisées de l'Armée, quand une Unité ennemie fait une Attaque de Tir dans le cadre d'une Réaction Ciblant une Unité qui comprend un Modèle sujet à la Règle Spéciale Tactiques Mutables, les attaques faites dans le cadre de cette Attaque de Tir sont faites en Tirs au Jugé.",
  },
  {
    nom: "Enfants de Barbarus",
    texte:
      "Death Guard. Si les Death Guard ont été choisis pour les Détachements Légions Brisées de l'Armée, un Modèle sujet à la Règle Spéciale Tactiques Mutables ignore les effets du Terrain Difficile et du Terrain Dangereux ; s'il doit faire un Test de Terrain Dangereux, il est considéré comme le réussissant automatiquement, sans lancer de dé.",
  },
  {
    nom: "Illusions Convoquées",
    texte:
      "Thousand Sons. Si les Thousand Sons ont été choisis pour les Détachements Légions Brisées de l'Armée, une Unité ennemie ne peut pas se voir sélectionner l'option Poursuite lors des Répercussions si une Unité qui a choisi Se Replier comprend un Modèle sujet à la Règle Spéciale Tactiques Mutables.",
  },
  {
    nom: "Tradition Brutale",
    texte:
      "Sons of Horus. Si les Sons of Horus ont été choisis pour les Détachements Légions Brisées de l'Armée, pour un Jet pour Toucher fait pour un Modèle sujet à la Règle Spéciale Tactiques Mutables, ajoutez un modificateur de +1 au résultat si son Joueur en Contrôle contrôle le moins de Modèles dans ce Combat (un Modèle ayant la Règle Spéciale Massif (X) compte pour un nombre de Modèles égal à X).",
  },
  {
    nom: "Dévotion Zélée",
    texte:
      "Word Bearers. Si les Word Bearers ont été choisis pour les Détachements Légions Brisées de l'Armée, pour un Jet de Charge fait pour une Unité qui comprend un Modèle sujet à la Règle Spéciale Tactiques Mutables, le Joueur en Contrôle lance un dé supplémentaire et écarte les deux dés dont les résultats sont les plus faibles.",
  },
  {
    nom: "Rejetons de la Flamme",
    texte:
      "Salamanders. Si les Salamanders ont été choisis pour les Détachements Légions Brisées de l'Armée, une Unité qui comprend un Modèle sujet à la Règle Spéciale Tactiques Mutables n'est pas affectée par la Règle Spéciale Panique (X) portée par une Arme ayant le Trait Flamme.",
  },
  {
    nom: "Maîtres de l'Occultation",
    texte:
      "Raven Guard. Si les Raven Guard ont été choisis pour les Détachements Légions Brisées de l'Armée, un Modèle sujet à la Règle Spéciale Tactiques Mutables qui ne reste pas Stationnaire en Sous-phase de Mouvement de son Joueur en Contrôle gagne la Règle Spéciale Shrouded (6+) jusqu'au début du prochain Tour de son Joueur en Contrôle — Règle Spéciale distincte de la Dissimulation liée aux Jets de Mitigation de Dégâts déjà établie sur ce site.",
  },
  {
    nom: "Tactiques d'Assassinat",
    texte:
      "Alpha Legion. Si l'Alpha Legion a été choisie pour les Détachements Légions Brisées de l'Armée, les Attaques de Volée faites pour un Modèle sujet à la Règle Spéciale Tactiques Mutables gagnent la Règle Spéciale Précision (6+).",
  },
  {
    nom: "Faire Payer le Prix",
    texte:
      "Réaction Avancée du Rite de Guerre Les Légions Brisées. Déclencheur : une fois par Bataille, le Joueur Réactif d'une Unité qui ne comprend que des Modèles ayant le Trait Légions Brisées peut la déclarer à la fin de l'Étape 5 du processus de Charge, pour toute Charge déclarée par le Joueur Actif qui Cible cette Unité. Coût : 1, 2 ou 3 Points d'Attribution de Réactions, payés dès la déclaration. Cible : l'Unité Cible est toujours l'Unité dont la Charge a déclenché la Réaction ; l'Unité Réactive est toujours l'Unité qui a été déclarée Cible de cette Charge. Processus : le Joueur Réactif déclare combien de Points d'Attribution de Réactions il dépense. Pour 1 Point, les Modèles de l'Unité Réactive gagnent un modificateur de +1 à leur Endurance jusqu'à la fin de la Phase. Pour 2 Points, ils gagnent en plus ce même modificateur, et les Modèles qui attaquent l'Unité Cible gagnent un modificateur de +1 à leurs Attaques jusqu'à la fin de la Phase. Pour 3 Points, les Modèles qui attaquent l'Unité Cible gagnent en plus un modificateur de +1 à leur Force, toujours jusqu'à la fin de la Phase.",
  },
  {
    nom: "Frappe Vindicative",
    texte:
      "Gambit du Rite de Guerre Les Légions Brisées, sélectionnable par le Joueur en Contrôle d'un Modèle ayant le Trait Légions Brisées à la place de tout autre Gambit disponible pour ce Modèle, uniquement si sa Caractéristique de Points de Vie a été abaissée sous sa valeur de départ. Tant que ce Gambit est sélectionné, à l'Étape de Concentration, au lieu de faire un Jet de Concentration, le Modèle fait une Attaque de Mêlée avec un modificateur de +1 à son Jet pour Toucher et à son Jet de Blessure. Si le Modèle ennemi est Retiré comme Perte du fait de cette attaque, le Défi passe immédiatement à l'Étape de Gloire. S'il ne l'est pas, ce Modèle est Retiré comme Perte à la place, et le Défi passe de la même façon immédiatement à l'Étape de Gloire.",
  },

  /* --- Blackshields (« Legacies of the Age of Darkness : Legiones
     Astartes Blackshields », Third Edition, Version 1.1) — comme les
     Légions Brisées ci-dessus, ce supplément réutilise entièrement la
     Liste d'Armée Legiones Astartes (faction: "blackshields", voir
     FACTIONS/js/organigramme.js) plutôt que d'introduire un roster
     propre. Les 15 Serments du Moment ci-dessous ne sont pas câblés
     comme mécanique sélectionnable par Détachement sur ce site (même
     principe que les Rites de Guerre/Tactica de Légion déjà en place
     ailleurs) : texte de référence seul, à appliquer manuellement en
     partie. --- */
  {
    nom: "Blackshields",
    texte:
      "Trait de Faction qui remplace le Trait [Legiones Astartes] sur toute Unité sélectionnée pour un Détachement qui porte ce Trait. Seules les Unités de la Liste d'Armée Legiones Astartes qui n'ont pas de variante précise du Trait [Legiones Astartes] (c'est-à-dire aucune Unité propre à une seule Légion) peuvent être sélectionnées pour un tel Détachement, qui ne peut inclure aucun Modèle portant un autre Trait de Légion. Toute Unité ainsi sélectionnée conserve son Trait d'Allégeance [Allégeance], remplacé par Loyaliste ou Renégat selon le choix fait pour l'Armée : les Blackshields peuvent aussi bien être Loyalistes que Renégats.",
  },
  {
    nom: "Fils Bâtards du Destin",
    texte:
      "Tactica Blackshields. Tout Modèle ayant le Trait Blackshields, sauf de Type Véhicule, qui est affecté par le Statut Tactique Fixée, Neutralisée ou Sonnée gagne un bonus de +1 à ses Caractéristiques d'Endurance et de Force ; s'il est affecté par plus d'un de ces Statuts Tactiques à la fois, ce bonus passe à +2.",
  },
  {
    nom: "Redevable à Personne",
    texte:
      "Gambit du Rite de Guerre Blackshields, sélectionnable par le Joueur en Contrôle d'un Modèle ayant le Trait Blackshields à la place de tout autre Gambit disponible pour ce Modèle, uniquement si le Modèle adverse engagé dans le même Défi a le Trait Unique ou le Type Parangon. Si ce Modèle est Retiré comme Perte durant l'Étape de Frappe alors que ce Gambit était sélectionné pour lui, le Modèle adverse subit automatiquement D3 blessures à la fin de l'Étape de Gloire qui suit, avec les Caractéristiques de Dégâts et de Pénétration d'Armure de l'Arme qu'il portait.",
  },
  {
    // Endryd Haar (p. 13-14) : Règle Spéciale fixe, voir js/unites-data.js.
    nom: "Crocs de l'Empereur",
    texte:
      "Si Endryd Haar est choisi comme seul Choix de Quartier Général d'un Détachement Principal, toutes les Unités de ce Détachement Principal entièrement composées de Modèles ayant le Trait Blackshields, le Type Infanterie et n'ayant aucune variante de la Règle Spéciale Massif (X), gagnent la Règle Spéciale Infiltration (12).",
  },
  {
    nom: "Le Molosse Déchiré",
    texte:
      "Tant qu'un Modèle ayant cette Règle Spéciale est engagé dans un Défi, son Joueur en Contrôle peut sélectionner le Gambit du même nom : le Modèle ne peut alors faire qu'une seule attaque à l'Étape de Frappe, quelle que soit sa Caractéristique d'Attaques, mais gagne un bonus de +4 à sa Caractéristique de Force et un bonus de +2 à la Caractéristique de Dégâts de son Arme sélectionnée pour cette unique attaque.",
  },
  {
    nom: "La Vendetta Éternelle",
    texte:
      "Serment du Moment. Si l'Armée adverse compte un Détachement ayant une variante du Trait [Legiones Astartes], tous les Modèles d'un Détachement ayant ce Serment gagnent la Règle Spéciale Haine (Legiones Astartes) ; si l'Armée adverse compte un Détachement Principal ayant une variante de ce Trait, les effets de cette Règle Spéciale s'étendent à +1 à tous les Jets pour Toucher faits en Combat. Toutefois, toute Unité d'un Détachement ayant ce Serment qui commence la Sous-phase d'Assaut avec un Modèle à moins de 12 pouces d'un Modèle ennemi ayant le Trait Legiones Astartes doit déclarer une Charge visant l'Unité qui inclut ce Modèle ennemi, même si elle ne peut l'atteindre — sauf les Unités incapables de charger (Type Véhicule notamment).",
  },
  {
    nom: "Panoplie d'Antan",
    texte:
      "Serment du Moment. Pour chaque Détachement ayant ce Serment, le Joueur en Contrôle choisit un unique Trait de Légion : toutes les Unités de ce Détachement peuvent alors utiliser les options d'équipement de l'Armurerie de cette Légion (à l'exclusion des Règles ou options de ses Rites de Guerre et de ses Avantages Principaux — seules les options qui remplacent de l'équipement). Pour ce seul usage, tous les Modèles du Détachement sont considérés avoir le Trait de Faction de la Légion choisie.",
  },
  {
    nom: "Seule la Mort Achève le Devoir",
    texte:
      "Serment du Moment. À la Phase de Fin du Tour du Joueur en Contrôle, toute Unité d'un Détachement ayant ce Serment qui compte des Modèles ayant le Statut Tactique En Déroute peut se voir retirer immédiatement ce Statut Tactique ; si c'est le cas, cette Unité subit alors 1D3+1 blessures avec une Caractéristique de Dégâts de 1 et une Pénétration d'Armure de -.",
  },
  {
    nom: "Les Dépouilles de la Victoire",
    texte:
      "Serment du Moment. Tout Modèle ayant le Trait Blackshields dans un Détachement ayant ce Serment perd toute variante des Règles Spéciales Ligne (X) ou Avant-garde (X) qu'il possède, et ne peut plus en gagner d'aucune source par la suite ; une Unité qui compte un tel Modèle ne peut plus Contrôler ni Contester d'Objectif. À la place, ces Modèles gagnent la Règle Spéciale Piller les Morts (X) : la valeur de X est égale à celle de la variante d'Avant-garde (X) perdue divisée par deux, ou à celle de la variante de Ligne (X) perdue telle quelle. Ce Serment ne peut pas être sélectionné pour un Détachement qui a déjà le Serment Faucheurs de Vies.",
  },
  {
    nom: "Piller les Morts (X)",
    texte:
      "Accorde à une Unité qui gagne un Combat l'option Pillage et Saccage lors des Répercussions : à condition que toutes les Unités ennemies impliquées dans ce Combat aient été détruites, Se Replient ou se soient Désengagées, une seule Unité par Combat, entièrement composée de Modèles ayant cette Règle Spéciale, peut choisir cette option plutôt que de se déplacer ou d'attaquer : elle marque alors un nombre de Points de Victoire égal à X, puis tous ses Modèles gagnent le Statut Tactique Fixée.",
  },
  {
    nom: "Une Éternité de Guerre",
    texte:
      "Serment du Moment. Quand le Joueur en Contrôle d'une Unité entièrement composée de Modèles ayant le Trait Blackshields, faisant partie d'un Détachement ayant ce Serment, doit faire un Mouvement de Repli en Sous-phase de Mouvement, ce Mouvement peut se faire dans n'importe quelle direction, y compris en Contact Socle à Socle avec des Modèles ennemis ; si un Modèle de l'Unité se retrouve ainsi au contact, tous les Modèles de l'Unité perdent le Statut Tactique En Déroute s'ils l'avaient. Toutefois, si à la Sous-phase des Effets de la Phase de Fin d'un Tour de Bataille après le premier, une telle Unité n'est pas Verrouillée en Combat, elle doit faire un test de Sang-froid ; en cas d'échec, tous ses Modèles gagnent le Statut Tactique En Déroute.",
  },
  {
    nom: "La Chair est Faible",
    texte:
      "Serment du Moment. Tout Modèle ayant le Trait Blackshields et le Type Infanterie dans un Détachement ayant ce Serment du Moment doit remplacer son Type par Automate, et remplace la Règle Spéciale de la Tactica Blackshields (Fils Bâtards du Destin) par la Règle Spéciale Unités à Cogitateurs Liés. De plus, tout Modèle de Sous-type Transport sélectionné dans un tel Détachement gagne la Règle Spéciale Baie de Transport Augmétique.",
  },
  {
    nom: "Unités à Cogitateurs Liés",
    texte:
      "Un Modèle ayant cette Règle Spéciale et le Type Automate peut Contrôler et Contester des Objectifs, mais ne bénéficie pas de la Règle Spéciale Ligne (X) : il gagne à la place un bonus au nombre de Points de Victoire marqués en Contrôlant un Objectif, selon le nombre de Modèles ayant cette Règle Spéciale dans l'Unité — un Point de Victoire de moins (minimum 0) si l'Unité en compte quatre ou moins, un Point de Victoire de plus si elle en compte dix ou plus.",
  },
  {
    nom: "Baie de Transport Augmétique",
    texte:
      "Un Modèle ayant cette Règle Spéciale ne peut recevoir à son bord que des Modèles ayant le Type Automate et le Trait Blackshields, et voit sa Capacité de Transport augmentée de 3.",
  },
  {
    nom: "L'Héritage de Nikaea",
    texte:
      "Serment du Moment. Tout Modèle ayant le Trait Blackshields et le Sous-type Sergent, Champion, Spécialiste ou État-major dans un Détachement ayant ce Serment du Moment gagne le Trait Psyker et la Discipline Psychique Malfaisance (en plus de toute autre Discipline déjà accessible, s'il avait déjà le Trait Psyker).",
  },
  {
    nom: "Malfaisance",
    texte:
      "Discipline Psychique. Un Modèle qui la possède gagne la Règle Spéciale Malfaisance, l'Arme Psychique Torrent Warp et le Trait « Malfaisant ». Un Modèle ayant la Règle Spéciale Malfaisance subit davantage les Périls du Warp : quand une Unité qui compte un tel Modèle subit les Périls du Warp et obtient le résultat Rupture du Warp, la Caractéristique de Volonté de tous les Modèles ayant cette Règle Spéciale dans l'Unité est fixée à 5 pour la résolution de cet incident.",
  },
  {
    nom: "L'Hélice Brisée",
    texte:
      "Serment du Moment. Pour chaque Unité qui comprend des Modèles ayant ce Serment du Moment, le Joueur en Contrôle doit choisir l'une de deux options qui remplacent des Règles Spéciales existantes. Un Modèle ayant le Trait Blackshields dans un Détachement ayant ce Serment perd toute variante des Règles Spéciales Fureur de la Légion, Ligne (X) et Avant-garde (X), et ne peut plus en gagner d'aucune source par la suite. À la place, il gagne l'une des deux Règles Spéciales suivantes, au choix du Joueur en Contrôle — tous les Modèles d'un même Détachement ayant ce Serment doivent avoir la même Règle Spéciale sélectionnée : Clone ou Aberrant.",
  },
  {
    nom: "Clone",
    texte:
      "Tout Modèle ayant cette Règle Spéciale qui n'a pas aussi le Sous-type État-major, Champion, Spécialiste ou Sergent doit réduire de 1 ses Caractéristiques de Commandement, Volonté, Intelligence et Sang-froid. De plus, une Unité qui compte un tel Modèle ne peut faire ni Réaction ni Réaction Avancée, mais gagne un Jet de Mitigation de Dégâts de 5+, connu sous le nom de Jet de Mitigation de Dégâts de Résilience Clonée.",
  },
  {
    nom: "Aberrant",
    texte:
      "Tout Modèle ayant cette Règle Spéciale qui n'a pas aussi le Sous-type État-major, Champion, Spécialiste ou Sergent doit réduire de 1 ses Caractéristiques de Commandement, Volonté, Intelligence et Sang-froid, mais augmente de 1 ses Caractéristiques de Force et d'Attaques. De plus, une Unité qui compte un tel Modèle et qui commence la Sous-phase d'Assaut avec un Modèle à moins de 12 pouces d'un Modèle ennemi doit déclarer une Charge visant l'Unité qui inclut ce Modèle ennemi, même si elle ne peut atteindre l'Unité Cible.",
  },
  {
    nom: "Dans la Disgrâce, Tous sont Égaux",
    texte:
      "Serment du Moment. Un Détachement ayant ce Serment du Moment ne peut inclure aucun Choix d'État-major ni de Quartier Général. Toutes les autres Cases de tous les Détachements ayant ce Serment deviennent des Cases d'Organigramme de Force Suprême, mais le seul Avantage Principal sélectionnable pour l'une de ces Cases est Petit Seigneur de Guerre ; une Unité qui compte des Modèles de Type Véhicule ne peut se voir attribuer aucun Avantage Principal de ce type.",
  },
  {
    nom: "Petit Seigneur de Guerre",
    texte:
      "Avantage Principal réservé aux Cases d'Organigramme de Force Suprême du Serment du Moment Dans la Disgrâce, Tous sont Égaux. Un Modèle de Sous-type Sergent de l'Unité qui occupe la Case gagne +1 à ses Caractéristiques d'Attaques, de Capacité de Combat et de Commandement, ainsi que le Sous-type Champion (s'il l'a déjà, il gagne +1 de Commandement supplémentaire à la place). Si cet Avantage est choisi pour une Unité d'un Détachement Principal ou Allié, un Détachement Auxiliaire peut lui être rattaché comme si cette Unité occupait un Choix de Quartier Général ; toutes les Cases de ce Détachement Auxiliaire deviennent alors elles-mêmes des Cases d'Organigramme de Force Suprême, réservées au même Avantage Principal Petit Seigneur de Guerre.",
  },
  {
    nom: "La Fierté est Notre Armure",
    texte:
      "Serment du Moment. Un Détachement Principal ou Allié ayant ce Serment du Moment remplace toutes ses Cases de Troupes par des Cases d'Élite. De plus, un Détachement ayant ce Serment ne peut inclure aucun Choix de Troupes, y compris dans tout Détachement Auxiliaire ou d'Apex qui lui est rattaché.",
  },
  {
    nom: "La Souillure Xenos",
    texte:
      "Serment du Moment. Pour les Modèles ayant le Trait Blackshields dans un Détachement ayant ce Serment, le Deathlock (+15 Points) et le Doomlock (+10 Points) sont considérés comme faisant partie de la liste des Armes Spéciales de Légion, et la Lame de Halo (+15 Points) comme faisant partie de la liste d'Équipement d'Officier de Légion.",
  },
  {
    nom: "Les Armes du Désespoir",
    texte:
      "Serment du Moment. Tout Modèle ayant le Trait Blackshields dans un Détachement ayant ce Serment du Moment doit échanger la totalité de ses bolters et pistolets bolters contre une arme de la liste des Armes du Désespoir (Autofusil, Autopistolet, Fusil laser, Pistolet laser, Fusil à pompe ou Stubber lourd récupérés, ou Arme de mêlée récupérée — cette dernière limitée à un Modèle sur trois par Unité), et ne peut échanger ces bolters/pistolets bolters contre aucune arme d'une autre liste. Tous ces échanges sont gratuits.",
  },
  {
    nom: "La Lame du Juste",
    texte:
      "Serment du Moment. Tout Modèle ayant le Trait Blackshields dans un Détachement ayant ce Serment du Moment perd toute variante des Règles Spéciales Ligne (X) ou Avant-garde (X) et ne peut plus en gagner d'aucune source par la suite. Ces Modèles gagnent la Règle Spéciale Héroïsme Funeste (X), la valeur de X étant égale au double de celle de la Règle Spéciale perdue ; un Modèle qui n'avait ni Insouciant ni aucune variante de Ligne (X)/Avant-garde (X) gagne directement Héroïsme Funeste (3). Ce Serment ne peut pas être sélectionné pour un Détachement qui a déjà le Serment Faucheurs de Vies ou Les Dépouilles de la Victoire.",
  },
  {
    nom: "Héroïsme Funeste (X)",
    texte:
      "Chaque fois qu'au moins une Unité comptant une majorité de Modèles ayant cette Règle Spéciale gagne un Combat où au moins l'une des conditions suivantes était vraie au début de la Sous-phase de Combat, le Joueur en Contrôle marque un nombre de Points de Victoire égal à X (en cas de plusieurs variantes dans un même Combat, seule la plus haute valeur de X compte) : le camp ennemi compte plus du double du nombre de Modèles du camp Blackshields ; le camp ennemi compte plus de Modèles de Sous-type État-major, ou au moins un Modèle de Type Parangon ; ou le camp ennemi compte une majorité de Modèles à Capacité de Combat supérieure à celle de la majorité du camp Blackshields.",
  },
  {
    nom: "Faucheurs de Vies",
    texte:
      "Serment du Moment. Tout Modèle ayant le Trait Blackshields dans un Détachement ayant ce Serment du Moment perd toute variante des Règles Spéciales Ligne (X) ou Avant-garde (X) et ne peut plus en gagner d'aucune source par la suite ; une Unité qui en compte ne peut plus Contrôler ni Contester d'Objectif, ni marquer de Points de Victoire d'un autre Objectif Principal ou Secondaire. À la place, le Joueur en Contrôle d'un Détachement ayant ce Serment marque D3 Points de Victoire pour chaque Unité ennemie entièrement Retirée comme Perte par une Attaque de Tir faite par une Unité qui compte une majorité de Modèles ayant ce Serment, ou lors d'un Combat qui inclut de tels Modèles sous son contrôle — seulement 1 Point de Victoire si l'Unité qui porte ce Serment est de Type Véhicule, et ce total est réduit de la valeur de X si l'Unité ennemie détruite compte des Modèles ayant la Règle Spéciale Sacrifiable (X) (minimum 0). Ce Serment ne peut pas être sélectionné pour un Détachement qui a déjà le Serment Les Dépouilles de la Victoire ou La Lame du Juste.",
  },
  {
    nom: "Seuls et Oubliés",
    texte:
      "Serment du Moment. Un Détachement ayant ce Serment du Moment ne peut inclure que des Choix d'État-major. Toutes les Cases de Troupes d'un Détachement Principal ou Allié ayant ce Serment, ainsi que de tout Détachement Auxiliaire qui lui est rattaché, deviennent des Cases d'État-major — mais seuls des Centurions ou des Centurions en Armure Terminator peuvent les occuper. Tout Choix d'État-major d'un Détachement ayant ce Serment gagne +1 à sa Caractéristique de Base de Points de Vie et peut ajouter +1 à l'une des Caractéristiques suivantes, au choix (chaque Modèle peut choisir une Caractéristique différente) : Volonté, Sang-froid ou Intelligence. Tous les Centurions et Centurions en Armure Terminator ainsi sélectionnés gagnent les Règles Spéciales Insouciant et Combattre et Mourir Seul.",
  },
  {
    nom: "Combattre et Mourir Seul",
    texte:
      "Un Modèle ayant cette Règle Spéciale ne peut rejoindre aucune Unité, ni être rejoint par un autre Modèle. Tant qu'il est engagé dans un Combat où il est le seul Modèle sous le contrôle de son Joueur en Contrôle : ce dernier gagne un bonus de +1 à son Score de Résolution de Combat pour chaque Point de Vie perdu par ce Modèle lors du Round de Combat ; s'il lance ou accepte un Défi, il marque 1 Point de Victoire ; et aucun Joueur ne peut marquer de Points de Victoire si ce Modèle est Retiré comme Perte.",
  },
  {
    // PDF « Knight-Errant » (Nathaniel Garro, Tylos Rubio) — encart
    // « The Knights-Errant Trait ».
    nom: "Chevaliers Errants",
    texte:
      "Le Trait Chevaliers Errants est considéré comme un Trait de Faction, au même titre que le Trait [Legiones Astartes] et les autres Traits pouvant lui être substitués. Note du Concepteur : ceci ne déroge pas à la règle selon laquelle toutes les Unités d'un même Détachement doivent partager le même Trait de Faction — une Unité qui compte des Modèles ayant le Trait de Faction Chevaliers Errants ne peut donc être incluse que dans un Détachement dont les autres Unités ont ce même Trait.",
  },
  {
    // Tylos Rubio, Knight-Errant (PDF « Knight-Errant ») : voir
    // js/unites-data.js.
    nom: "Échos du Destin",
    texte:
      "Rubio écoute les voix fantômes toujours présentes qui le préviennent des trahisons à venir, sachant que les ignorer comme il l'a fait sur Calth reviendrait à provoquer une tragédie plus grande encore que celle qui frappa ce monde. Une Figurine ayant cette Règle Spéciale a les Disciplines Psychiques Télépathie et Divination.",
  },

  /* ---------- Bénéfices d'Arcane de Mechanicum (Liber Mechanicum,
     p. 45-49) : appliqués automatiquement quand le Détachement d'Apex
     correspondant est sélectionné. ---------- */
  {
    nom: "L'Engrangue d'Autorité",
    texte:
      "Bénéfice d'Arcane (Archimandrite). On augmente la Valeur de Base des Caractéristiques de Commandement et Sang-froid d'une Figurine nantie de ce Bénéfice d'Arcane de +1. En outre, si cette Figurine est capable de requérir les Unités, elle peut réappliquer une Unité qui a reçu l'Engrangue d'Autorité sans aucun effet sur les Unités composées de Figurines ayant une seule variante du Trait de Faction Mechanicum différente de celle d'autres Unités du Détachement.",
  },
  {
    nom: "Le Deus Machina",
    texte:
      "Bénéfice d'Arcane (Cybernetica). Une Unité qui reçoit un choix d'une Figurine nantie du Trait Cybernetica, et toute Figurine de Type Automate peut Contrôler une Unité ayant reçu l'Avantage Principal choisi pour que la Figurine de ladite Unité. On modifie l'Unité des Caractéristiques de Commandement, d'Intelligence et de Volonté, et elle gagne le Sous-type Sergent : la Figurine qui gagne ce bonus connaître comme un Technoprætre qu'à le Trait Cybernetica au regard de l'Influence d'Arcane Le Deus Machina seule fondement.",
  },
  {
    nom: "Une Servitude Sans Fin",
    texte:
      "Bénéfice d'Arcane (Lacrymaerta). Une Figurine nantie de ce Bénéfice d'Arcane et de la Règle Spéciale Guerrier-artisan (X) peut utiliser cette dernière pour retirer des Points de Vie perdus aux Figurines de type Infrastructure. À la place, une Figurine Agissante vient remporter un accès à l'ARRIÈRE Cible pour utiliser cette option. Unité qu'on qualifie ici d'Unité Câble à laquelle la Figurine peut appliqué à l'ARRIÈRE Cible la variante de la Règle Spéciale Guerrier-artisan (X) qu'elle possède en contact seul à seul avec la Figurine Agissante.",
  },
  {
    nom: "La Force des Âges",
    texte:
      "Bénéfice d'Arcane (Myrmidax). On augmente la Valeur de Base de la Caractéristique de Points de Vie d'une Figurine nantie de ce Bénéfice d'Arcane de +1, et elle gagne les Règles-Spéciales Méditation Martiale, Avance Implacable et Massif (3) ainsi que les Sous-types marchant d'une variante précédente des Modificateurs qui sont par Sous-type État-major (2) sur les Figurines sélectionnées qui en disposent.",
  },
  {
    nom: "Brise-muralles",
    texte:
      "Bénéfice d'Arcane (Reductor). Tant qu'une partie de ce Bénéfice d'Arcane fait partie d'une Unité, à l'importque Phase, toute attaque partie d'une Unité qui a été tentée contre cette Unité se voit posséder une Unité qui n'a reçu une Unité à l'ARRIÈRE gagne un modifieur de +1 à la Force de le Tir Bles incitées devant lui être attribuées d'où pour une figure supérieure de ce Bénéfice d'Arcane et aucun effet sur les unités composées uniquement de Figurines qui en ont une seule variante du Trait de Faction Mechanicum différente de celle d'autres Unités du Détachement.",
  },
  {
    nom: "Armée Implacablement Soustraite",
    texte:
      "Bénéfice d'Arcane (Malagra). Le modifié de la Règle Spéciale de Capacité de Combat, de Force ou de Tir de cette Unité, à l'importque Phase, toute attaque contre cette Unité qui n'a été tentée contre cette Unité se voit posséder une Unité à l'importque Fortification supplémentaire contre une Attaque de l'ARRIÈRE gagne un modifieur de +1 à la Force de le Tir Bles incitées devant lui être attribuées d'où pour une figure supérieure de ce Bénéfice d'Arcane et aucun effet sur les unités composées uniquement de Figurines qui en ont une seule variante du Trait de Faction Mechanicum différente de celle d'autres Unités du Détachement.",
  },
  {
    nom: "Protecteur de Fer",
    texte:
      "Bénéfice d'Arcane (Macrotek). Tant qu'une Figurine soutient de ce Bénéfice d'Arcane se tient à portée 3\" d'une Figure de Type Véhicule qui n'est pas entièrement Hors Combat, une Unité composée d'une quelconque variante de Figurines qui une seule bénéficie de ce Bénéfice d'Arcane n'a aucun effet sur les Unités composées de Figurines ayant une seule variante du Trait de Faction Mechanicum différente de celle d'autres Unités du Détachement.",
  },

  /* ---------- Options d'Arcane de Mechanicum (Liber Mechanicum,
     p. 45-49) : choix global d'Armée, une par Techno-arcane. ---------- */
  {
    nom: "Theurgika Maximus",
    texte:
      "Option d'Arcane (Archimandrite). Un Archimagos ou Archimagos sur Abéant qui sélectionne cette Option d'Arcane comme Choix de Quartier Général peut recevoir la Règle Spéciale Theurgika Maximus présentée ci-dessous par un coût de +10 Points. Une Figurine ayant cette Règle Spéciale peut utiliser des Rites Cybertheurgiques par tour.",
  },
  {
    nom: "Paragon de Métal",
    texte:
      "Option d'Arcane (Cybernetica). Une Unité de Type Automate qui sélectionne cette Option d'Arcane gagne l'Avantage Principal que pour une Unité composée uniquement de Figurines de Type Automate. On ne peut sélectionner cet Avantage Principal que pour une Unité comportant une Figurine d'Intelligence et de Volonté, et elle gagne le Sous-type Sergent : la Figurine qui gagne ce bonus connaître comme un Technoprætre qu'à le Trait Cybernetica au regard de l'Influence d'Arcane Le Paragon de Métal seule fondement.",
  },
  {
    nom: "Spécimens de Choix",
    texte:
      "Option d'Arcane (Lacrymaerta). On ne peut sélectionner ce choix de Posture que pour une Unité composée uniquement de Figurines de Type Infrastructure qui en ont un seule variante de Sous-type. Chez toutes les Figurines d'une telle Unité : +2 à la Valeur de Base de leur Caractéristique de Force au modifié de +1 à la Valeur de Base de Points de Vie.",
  },
  {
    nom: "La Voie du Myrmidion",
    texte:
      "Option d'Arcane (Myrmidax). Quand il choisit une Posture, le Joueur en Contrôle d'une Unité qui a sélectionné cette Option d'Arcane peut choisir entre la Posture disponible et la Posture La Force des Âges listée ci-dessous. Une Figurine qui est sous la forme de la Posture La Force des Âges gagne l'une des Règles Spéciales suivantes, au choix du Joueur en Contrôle : Méditation Martiale, Avance Implacable ou Massif (3).",
  },
  {
    nom: "Principe Thallakii",
    texte:
      "Option d'Arcane (Reductor et Malagra). On ne peut sélectionner cet Avantage Principal que pour une Unité de Cohorte de Thallax. Chez toutes les Figurines d'une telle Unité : à l'importque Phase, toute attaque contre cette Unité qui a été tentée reçoit un Sauvegarde Invulnérable 5+ si elle ne possédait pas de Jet de Mitigation de Dégâts. Si l'Unité reçoit déjà un Jet de Mitigation de Dégâts, augmentez sa valeur de +1.",
  },
  {
    nom: "Convoyeur Principal",
    texte:
      "Option d'Arcane (Macrotek). Un Véhicule qui sélectionne cette Option d'Arcane gagne une Capacité de Transport augmentée de +2, mais ne peut transporter que des Figurines de Sous-type Transport. Si l'Unité reçoit un Choix de Pied l'Ascencion est modifiée au lieu de désigner la Posture : elle peut ajouter +2 à la place d'une Figurine nommée de ce Bénéfice d'Arcane et aucun effet sur les unités composées uniquement de Figurines qui en ont une seule variante du Trait de Faction Mechanicum différente de celle d'autres Unités du Détachement.",
  },
  {
    nom: "Legion Specialists",
    texte:
      "Règle Spéciale accordée aux Modèles des Unités ajoutées via l'Avantage Principal Exemplars of the Legion (Légions Brisées). Si les Modèles de cette Unité auraient pu bénéficier de la Tactica Mutable Tactics Legion, ils ne bénéficient que du bonus correspondant à la Légion dont le Trait a été remplacé par Légions Brisées, et non des bonus des autres Légions du Détachement.",
  },
];
