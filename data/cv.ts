// Tout le contenu du CV est ici. La mise en page est dans app/page.tsx.

export const profil = {
  prenom: "Alexy",
  nom: "Ringard",
  recherche: "Recherche de stage en développement d'applications à partir de mars 2027",
};

export const formations = [
  {
    titre: "BUT Informatique, 3ème année",
    periode: "Depuis sept. 2023",
    structure: "IUT",
    ville: "Lens",
    details: [],
  },
  {
    titre: "Baccalauréat général",
    periode: "De sept. 2020 à juin 2023",
    structure: "Lycée Edmond Labbé",
    ville: "Douai",
    details: [
      "Mention assez bien",
      "Options Mathématiques et Numérique & Sciences Informatiques",
    ],
  },
];

export const experiences = [
  {
    titre: "Développeur d'applications",
    periode: "D'avr. 2026 à juin 2026",
    structure: "Mairie",
    ville: "Courchelettes",
    details: [
      "Conception et développement d'une application interne pour fluidifier les échanges et le suivi des interventions entre les services municipaux.",
      "Création d'un logiciel de personnalisation dynamique et de génération de modèles pour les cérémonies civiles.",
    ],
  },
  {
    titre: "Bénévolat en refuge animalier",
    periode: "Depuis août 2022",
    structure: "SOS Animaux",
    ville: "Pecquencourt",
    details: [
      "Nettoyage et entretien des cages",
      "Aide à la mise en place d'événements (marché de Noël)",
      "Soins et promenade des chiens",
    ],
  },
];

export const projets = [
  {
    nom: "Liquipédia",
    contexte: "Équipe de 3",
    technos: "Python, Flask",
    details: [
      "Création d'une application de quiz interactif permettant de deviner les ingrédients d'un cocktail à partir d'une image.",
    ],
  },
  {
    nom: "UNO",
    contexte: "Projet personnel",
    technos: "Java, JavaFX",
    details: [
      "Réalisation d'un jeu complet en Java dans le terminal (logique du jeu et mise en place des règles).",
      "Version avec interface graphique en JavaFX (gestion des cartes, affichage interactif).",
    ],
  },
  {
    nom: "Simon",
    contexte: "Projet personnel",
    technos: "Angular, TypeScript",
    details: [
      "Développement d'un jeu de mémoire interactif reproduisant le fonctionnement du Simon (génération dynamique de séquences de couleurs et gestion du score).",
      "Architecture des composants et logique écrites avec Angular et TypeScript.",
    ],
  },
  {
    nom: "LateBox",
    contexte: "Équipe de 8",
    technos: "PHP, Laravel",
    details: [
      "Réalisation d'un blog musical dédié à l'histoire et aux origines de la House Music.",
    ],
  },
];

export const competences = [
  "TypeScript, Angular, React",
  "Python, Flask",
  "PHP, Laravel",
  "Java, JavaFX",
  "SQL, PL/pgSQL",
  "HTML, CSS",
  "Git, Docker, Podman",
];

export const langues = [
  { langue: "Anglais", niveau: "B2" },
  { langue: "Allemand", niveau: "B1+" },
];

export const interets = ["Photographie", "Natation"];

export const reseaux = [
  {
    nom: "LinkedIn",
    pseudo: "alexyringard",
    url: "https://www.linkedin.com/in/alexyringard",
  },
  {
    nom: "GitHub",
    pseudo: "Volterborn",
    url: "https://github.com/Volterborn",
  },
];
