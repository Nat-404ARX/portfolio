export const NAT_PHOTO = "/cv/photo-nat.jpg";

// Phase 1 : entretien linéaire — le recruteur pose, Nathan répond
export const PHASE1 = [
  {
    question: "Pour commencer, pouvez-vous vous présenter en quelques mots ?",
    answer:
      "Je m'appelle Nathan Vilquin. Je suis étudiant en deuxième année de Bachelor Concepteur Développeur d'Applications au CESI de Rouen. Je suis passionné par le développement depuis plusieurs années et j'aime particulièrement les projets qui me permettent de mélanger technique, créativité et résolution de problèmes. En dehors de mes études, je développe régulièrement des projets personnels, notamment autour de l'intelligence artificielle, de la robotique et du développement d'applications.",
  },
  {
    question: "Qu'est-ce qui vous a donné envie de devenir développeur ?",
    answer:
      "J'ai toujours aimé comprendre comment fonctionnent les choses. Lorsque j'ai découvert la programmation, j'ai réalisé que je pouvais transformer une idée en quelque chose de concret. Ce qui me plaît particulièrement, c'est le fait qu'un simple projet puisse partir d'une feuille blanche et devenir un outil réellement utilisé par d'autres personnes.",
  },
  {
    question: "Quelle est selon vous la qualité la plus importante pour un développeur ?",
    answer:
      "La capacité d'apprendre et de s'adapter, l'évolution continue. Les technologies évoluent constamment et personne ne peut tout connaître. Selon moi, savoir chercher une solution, comprendre ses erreurs et progresser continuellement est plus important que maîtriser un langage particulier.",
  },
  {
    question: "Parlez-moi d'une difficulté que vous avez rencontrée sur un projet.",
    answer:
      "J'ai souvent rencontré des difficultés techniques sur mes projets personnels, notamment lorsque j'explorais des domaines que je ne maîtrisais pas encore. Avec le temps, j'ai appris à découper les problèmes en étapes plus simples, à documenter mes recherches et à tester différentes approches plutôt que de chercher immédiatement la solution parfaite.",
  },
];

// Phase 2a : choix sur le parcours académique
export const PHASE2_PARCOURS = {
  intro:
    "Très bien. J'ai maintenant une meilleure vision de votre profil. J'aimerais revenir sur certains éléments de votre parcours. Parlez-moi davantage de votre…",
  choices: [
    {
      label: "Parcours au lycée Pablo Neruda",
      answer:
        "Au lycée Pablo Neruda de Dieppe, j'ai suivi un baccalauréat général avec les spécialités Mathématiques et NSI — Numérique et Sciences Informatiques — ainsi que l'option Mathématiques Expertes. C'est durant cette période que ma passion pour l'informatique s'est vraiment structurée : la spécialité NSI m'a permis de formaliser ce que je pratiquais déjà en autodidacte depuis quelques années.",
    },
    {
      label: "Parcours au CESI",
      answer:
        "Je suis actuellement en deuxième année de Bachelor Concepteur Développeur d'Applications au CESI de Rouen. La formation est très orientée pratique : projets concrets, modélisation UML, méthodes Agiles et un large panel technologique couvrant aussi bien le frontend que le backend. Les projets en équipe m'ont également aidé à mieux communiquer et à m'organiser dans un cadre professionnel.",
    },
  ],
};

// Phase 2b : choix sur les expériences professionnelles
export const PHASE2_EXPERIENCE = {
  intro:
    "Merci. Je constate que vous avez également plusieurs expériences professionnelles à votre actif. Pourriez-vous me parler davantage de votre expérience chez…",
  choices: [
    {
      label: "CIM Normandie",
      answer:
        "J'ai effectué un stage d'observation en 3ème chez CIM Normandie à Offranville, une entreprise spécialisée dans la conception et la fabrication de machines et robots sur mesure. J'ai pu suivre le cycle complet, de la conception assistée par ordinateur jusqu'à la mise en place sur site. Ce stage a vraiment renforcé mon intérêt pour la robotique et les systèmes automatisés.",
    },
    {
      label: "Boc Lab",
      answer:
        "J'ai réalisé un stage chez Boc Lab en 2026, chez Pierre Boc, un magicien professionnel basé à Rouen. J'y ai développé un outil numérique combinant IoT, un backend Python et un service d'appels et de SMS pour assister ses performances. Ce projet m'a permis de travailler sur des contraintes techniques réelles et de livrer un outil opérationnel dans un contexte très stimulant.",
    },
  ],
};

// Conclusion de l'entretien
export const OUTRO = {
  recruiter:
    "Parfait. Merci pour ces échanges, Nathan. Nous reprendrons contact très prochainement.",
  nat: "Avec plaisir. N'hésitez pas si vous avez d'autres questions. À très bientôt !",
};
