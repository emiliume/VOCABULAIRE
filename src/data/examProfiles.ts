export const hsgqgProfile = {
  years: ['2021', '2022/2023', '2024', '2025'],
  uniqueExams: 4,
  totalPoints: 20,
  duration: '180 minutes pour l’écrit ; 5 minutes de préparation et 5 minutes pour l’oral',
  parts: [
    { title: 'Compréhension orale', points: 4, description: 'Deux documents sonores et des QCM.' },
    { title: 'Compréhension écrite', points: 5, description: 'QCM, Vrai/Faux, questions ouvertes et texte à trous.' },
    { title: 'Connaissance de la langue', points: 5, description: 'Dix séries de cinq items, avec des formats variables.' },
    { title: 'Production écrite', points: 4, description: 'Essai argumentatif d’au moins 250 mots.' },
    { title: 'Production orale', points: 2, description: 'Exposé de cinq minutes après cinq minutes de préparation.' },
  ],
  note: 'Les fichiers 2022 et 2023 sont identiques. L’analyse porte donc sur quatre sujets uniques parmi les cinq fichiers fournis.',
};

export const languageFormats = [
  { id: 'synonym-antonym', label: 'Synonymes et antonymes', description: 'Reconnaître le sens d’un mot dans un contexte.' },
  { id: 'expressions', label: 'Expressions idiomatiques', description: 'Interpréter le sens figuré d’une expression.' },
  { id: 'word-family', label: 'Mots de la même famille', description: 'Former un nom, un adjectif ou un verbe à partir d’une base.' },
  { id: 'prefixes', label: 'Préfixes', description: 'Choisir un préfixe selon le sens et la base lexicale.' },
  { id: 'pronouns', label: 'Pronoms et anaphores', description: 'Éviter les répétitions avec des pronoms appropriés.' },
  { id: 'participles', label: 'Participes et adjectifs verbaux', description: 'Choisir la forme verbale ou adjectivale et effectuer les accords.' },
  { id: 'modes-temps', label: 'Modes et temps', description: 'Choisir le mode et le temps dans des propositions subordonnées.' },
  { id: 'connectors', label: 'Connecteurs logiques', description: 'Relier des propositions en conservant la relation de sens.' },
  { id: 'reformulation', label: 'Reformulation', description: 'Réécrire une phrase avec une expression imposée.' },
  { id: 'passive-indirect', label: 'Voix passive et discours indirect', description: 'Transformer une phrase en conservant son sens.' },
];
