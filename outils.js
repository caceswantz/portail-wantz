/* =========================================================
   LISTE DES OUTILS DU PORTAIL WANTZ
   ---------------------------------------------------------
   AJOUTER une tuile : copiez un bloc { ... }, collez-le sous
   le dernier, puis changez nom, description, adresse, icône.
   N'oubliez pas la virgule } , { entre deux blocs.

   SUPPRIMER une tuile : effacez son bloc { ... } en entier.

   groupes: []            -> visible par tout le monde
   groupes: ["Admin"]     -> visible seulement en mode Admin
   groupes: ["Testeurs"]  -> visible par le groupe Testeurs (et l'Admin)

   cadre: true  -> l'outil s'ouvre avec la barre « ← Accueil »
   cadre: false -> l'outil s'ouvre seul (retour avec le bouton Retour)
   ========================================================= */

const OUTILS = [
  {
    nom: "Planning formateurs",
    description: "Voir et gérer le planning",
    adresse: "/Planning-formateur/",
    icone: "📅",
    groupes: [],
    cadre: true
  },
  {
    nom: "Évaluations",
    description: "Autorisations de conduite et CACES®",
    adresse: "/evaluation-autorisation-de-conduite-et-caces/",
    icone: "📝",
    groupes: [],
    cadre: true
  },
  {
    nom: "Feuille d'heures",
    description: "Saisir les heures du mois",
    adresse: "/feuille-d-heure/",
    icone: "⏱️",
    groupes: [],
    cadre: true
  },
  {
    nom: "Fiche R489 cat. 1A",
    description: "Grille d'évaluation catégorie 1A",
    adresse: "/Fiche-d-valuation-R489-cat-gorie-1A/",
    icone: "🚜",
    groupes: [],
    cadre: true
  },
  {
    nom: "FORM-17",
    description: "Suite à donner en cas d'échec",
    adresse: "/FORM-17/",
    icone: "📄",
    groupes: [],
    cadre: true
  },
  {
    nom: "Durée d'épreuve",
    description: "Calculer l'heure de fin d'épreuve",
    adresse: "/calculateur-dur-preuve-pratique/",
    icone: "🧮",
    groupes: [],
    cadre: true
  },
  {
    nom: "Admin Planning",
    description: "Administration du planning",
    adresse: "/Planning-formateur/admin.html",
    icone: "🔧",
    groupes: ["Admin"],
    cadre: true
  },
  {
    nom: "Admin Évaluations",
    description: "Administration des évaluations",
    adresse: "/evaluation-autorisation-de-conduite-et-caces/admin.html",
    icone: "🔧",
    groupes: ["Admin"],
    cadre: true
  }
];

/* =========================================================
   GROUPES ET CODES
   Les codes sont enregistrés sous forme codée (jamais en clair).
   Pour créer un groupe ou changer un code, demandez à Claude
   la ligne à coller.
   voitTout: true -> ce groupe voit toutes les tuiles
   ========================================================= */

const GROUPES = [
  { nom: "Admin",    code: "a1fb4e703a9ef1fa4936801721ff285a97ac85330856674412e054892afe6972", voitTout: true },
  { nom: "Testeurs", code: "f3e055913a0b1eb0f07317896f9a1bc466b9a50db85a7f882f3ffde9ffb23aca", voitTout: false }
];
