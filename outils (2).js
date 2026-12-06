/* =========================================================
   LISTE DES OUTILS DU PORTAIL WANTZ
   ---------------------------------------------------------
   AJOUTER une tuile : copiez un bloc { ... }, collez-le sous
   le dernier, puis changez nom, description, adresse, icône.
   N'oubliez pas la virgule } , { entre deux blocs.

   SUPPRIMER une tuile : effacez son bloc { ... } en entier.

   groupes: []            -> visible par tout le monde
   groupes: ["Admin"]     -> visible seulement en mode Admin
   groupes: ["Formateurs"] -> visible par le groupe Formateurs (et l'Admin)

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
  { nom: "Admin",       code: "3a6e2b22591ed55131de9ee07ffdfd443d86554bfc60c2d23e6620d4e2c794df", voitTout: true },
  { nom: "Formateurs",  code: "03ac674216f3e15c761ee1a5e255f067953623c8b388b4459e13f978d7c846f4", voitTout: false }
];
