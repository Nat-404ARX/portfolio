// Photo de profil de Nathan (style SMS)
export const NAT_PHOTO = "/cv/photo-nat.jpg";

export const DIALOGUE = [

  // ── Phase 1 : présentation linéaire ────────────────────────────────────

  {
    id: "start",
    speaker: "tix",
    text: "Salut ! Moi c'est Tix, l'assistant virtuel d'Artix Studio. Nathan m'a demandé de te présenter son profil de façon originale.",
    next: "nat-1",
  },
  {
    id: "nat-1",
    speaker: "nat",
    text: "Bienvenue ! Je m'appelle Nathan Vilquin, développeur full-stack passionné. Artix Studio, c'est mon projet — et tu es en plein dedans.",
    next: "tix-2",
  },
  {
    id: "tix-2",
    speaker: "tix",
    text: "Nathan a conçu et développé ce monorepo de A à Z en solo. 8 applications, un backend commun, des packages partagés… tout ça avec React 19, Node.js et MongoDB.",
    next: "nat-2",
  },
  {
    id: "nat-2",
    speaker: "nat",
    text: "J'ai commencé à coder à 14 ans, par curiosité. Depuis, je n'ai plus arrêté.",
    next: "tix-3",
  },
  {
    id: "tix-3",
    speaker: "tix",
    text: "Et il cherche une alternance ! CDA en formation au CESI depuis 2025, disponible à partir de septembre 2027. Normandie, mais ouvert à distance.",
    next: "nat-3",
  },
  {
    id: "nat-3",
    speaker: "nat",
    text: "Je construis des projets de bout en bout — conception, backend, UI, déploiement. J'aime que les choses soient bien finies.",
    next: "choice-root",
  },

  // ── Phase 2 : arborescence de choix ────────────────────────────────────

  {
    id: "choice-root",
    speaker: "tix",
    text: "Tu veux en savoir plus ? Par où veux-tu commencer ?",
    choices: [
      { text: "🚀 Ses projets",  next: "projets-1" },
      { text: "🎓 Sa formation", next: "formation-1" },
      { text: "🎯 Ses passions", next: "passions-1" },
    ],
  },

  // Branche projets ─────────────────────────────────────────────────────
  {
    id: "projets-1",
    speaker: "tix",
    text: "Artix Studio, c'est 8 apps distinctes : messagerie chiffrée, lecteur de musique, IA avec des Axions personnalisables, jeux de cartes multijoueur, agenda de recettes…",
    next: "projets-2",
  },
  {
    id: "projets-2",
    speaker: "nat",
    text: "Chaque app est indépendante mais partage une base de composants, un système de monnaie virtuelle et une identité visuelle commune. Rien n'est laissé au hasard.",
    next: "projets-3",
  },
  {
    id: "projets-3",
    speaker: "tix",
    text: "Il a aussi fait un stage chez Boc Lab en 2026 — un outil IoT pour magiciens combinant backend, appels/SMS et intégration matérielle.",
    next: "choice-root2",
  },

  // Branche formation ───────────────────────────────────────────────────
  {
    id: "formation-1",
    speaker: "tix",
    text: "Bachelor CDA au CESI depuis 2025. Avant ça, bac général avec spécialités Maths et NSI, Maths Expertes en option.",
    next: "formation-2",
  },
  {
    id: "formation-2",
    speaker: "nat",
    text: "J'ai aussi animé des ateliers hebdomadaires de programmation Python pour initier des lycéens à l'algorithmique. Transmettre, c'est quelque chose que j'aime vraiment.",
    next: "formation-3",
  },
  {
    id: "formation-3",
    speaker: "tix",
    text: "Autonomie, méthodes Agiles, modélisation UML, API REST, C# Maui, Arduino… et évidemment React + Node.js à fond.",
    next: "choice-root2",
  },

  // Branche passions ────────────────────────────────────────────────────
  {
    id: "passions-1",
    speaker: "tix",
    text: "Tir à l'arc — il est licencié au club d'Auffay. Aïkido au club dieppois. Et bien sûr, robotique et jeux de cartes.",
    next: "passions-2",
  },
  {
    id: "passions-2",
    speaker: "nat",
    text: "La précision dans les arts martiaux et le tir, ça rejoint pas mal ma façon de coder. J'aime que les choses soient propres et réfléchies.",
    next: "passions-3",
  },
  {
    id: "passions-3",
    speaker: "tix",
    text: "Il a même implémenté la Bataille, le Poker, la Roulette et une machine à sous dans Artix Studio — juste pour le plaisir !",
    next: "choice-root2",
  },

  // Second nœud de choix ────────────────────────────────────────────────
  {
    id: "choice-root2",
    speaker: "tix",
    text: "Autre chose qui t'intéresse ?",
    choices: [
      { text: "🚀 Ses projets",   next: "projets-1" },
      { text: "🎓 Sa formation",  next: "formation-1" },
      { text: "🎯 Ses passions",  next: "passions-1" },
      { text: "📩 Le contacter",  next: "contact-1" },
    ],
  },

  // Branche contact ─────────────────────────────────────────────────────
  {
    id: "contact-1",
    speaker: "tix",
    text: "Nathan est joignable par email à vilquin.nt@gmail.com, ou sur LinkedIn et GitHub via les liens en haut de page.",
    next: "contact-2",
  },
  {
    id: "contact-2",
    speaker: "nat",
    text: "N'hésite pas, je réponds vite. Et si tu veux un aperçu concret de mon travail — tu es dessus en ce moment ! À bientôt.",
    next: null,
  },

];
