import type { ClozeBlank, Question } from '../types';

const source = 'Format HSGQG 2021–2025 – texte original';

function makeCloze(id: string, themeId: string, subTheme: string, lessonId: string, passage: string, blanks: ClozeBlank[]): Question {
  return {
    id,
    themeId,
    subTheme,
    level: 5,
    type: 'Texte à compléter',
    prompt: 'Complétez le texte avec les éléments qui conviennent.',
    passage,
    blanks,
    answer: blanks.map((blank) => blank.answer),
    explanation: 'Chaque item est corrigé selon la règle grammaticale ou lexicale correspondante.',
    tags: [themeId, 'texte à compléter'],
    lessonId,
    source,
    examFormat: 'cloze',
  };
}

export const clozeQuestions: Question[] = [
  makeCloze(
    'cz001', 'articulateurs', 'Articulateurs du discours', 'articulateurs-argumentatifs',
    '{{a1}}, nous avons défini le corpus. {{a2}}, nous avons comparé les sources. {{a3}}, cette méthode préserve la complexité du texte. {{a4}}, le corpus reste restreint. {{a5}}, l’analyse demeure rigoureuse.',
    [
      { id: 'a1', choices: ['D’abord', 'En revanche', 'Par ailleurs', 'Donc'], answer: 'D’abord', explanation: 'D’abord ouvre une séquence.' },
      { id: 'a2', choices: ['Ensuite', 'Pourtant', 'Ainsi', 'Car'], answer: 'Ensuite', explanation: 'Ensuite marque l’étape suivante.' },
      { id: 'a3', choices: ['Par ailleurs', 'En revanche', 'Cependant', 'Donc'], answer: 'Par ailleurs', explanation: 'Par ailleurs ajoute un avantage.' },
      { id: 'a4', choices: ['En revanche', 'Par ailleurs', 'D’abord', 'Ensuite'], answer: 'En revanche', explanation: 'En revanche oppose deux propriétés.' },
      { id: 'a5', choices: ['Donc', 'Pourtant', 'Par ailleurs', 'Ensuite'], answer: 'Donc', explanation: 'Donc introduit la conséquence du raisonnement.' },
    ],
  ),
  makeCloze(
    'cz002', 'connecteurs', 'Connecteurs logiques', 'connecteurs-condition',
    '{{c1}} le corpus soit limité, l’analyse demeure convaincante. {{c2}} sa prudence, l’auteur formule des réserves. {{c3}} les sources sont publiques, nous pouvons les comparer. {{c4}} les sources soient citées, nous publierons l’analyse. {{c5}} le corpus est homogène, la comparaison est directe.',
    [
      { id: 'c1', choices: ['Bien que', 'Malgré', 'Cependant', 'Parce que'], answer: 'Bien que', explanation: 'Bien que introduit une concession avec le subjonctif.' },
      { id: 'c2', choices: ['Malgré', 'Bien que', 'Ainsi que', 'Si bien que'], answer: 'Malgré', explanation: 'Malgré est suivi d’un groupe nominal.' },
      { id: 'c3', choices: ['Puisque', 'Donc', 'Pour que', 'À moins que'], answer: 'Puisque', explanation: 'Puisque présente une raison connue.' },
      { id: 'c4', choices: ['À condition que', 'Parce que', 'Même si', 'Si bien que'], answer: 'À condition que', explanation: 'À condition que commande le subjonctif soient.' },
      { id: 'c5', choices: ['Si bien que', 'Bien que', 'Malgré', 'Pourvu que'], answer: 'Si bien que', explanation: 'Si bien que marque une conséquence effective.' },
    ],
  ),
  makeCloze(
    'cz003', 'pronoms', 'Pronoms relatifs et complements', 'pronoms-relatifs',
    'Les arguments {{p1}} elle dispose sont solidement étayés. Le projet {{p2}} nous parlons est ambitieux. Voici la ville {{p3}} nous sommes nés. Il faut {{p4}} voir la conséquence. Nous parlons {{p5}}.',
    [
      { id: 'p1', choices: ['dont', 'que', 'qui', 'où'], answer: 'dont', explanation: 'Disposer de quelque chose commande dont.' },
      { id: 'p2', choices: ['dont', 'que', 'où', 'lequel'], answer: 'dont', explanation: 'Parler de quelque chose commande dont.' },
      { id: 'p3', choices: ['où', 'dont', 'que', 'qui'], answer: 'où', explanation: 'Où marque un lieu.' },
      { id: 'p4', choices: ['y', 'en', 'le', 'lui'], answer: 'y', explanation: 'Y reprend ici le domaine ou la chose dont il est question.' },
      { id: 'p5', choices: ['en', 'y', 'le', 'lui'], answer: 'en', explanation: 'En reprend un complément de de : parler de ce projet.' },
    ],
  ),
  makeCloze(
    'cz004', 'modes-temps', 'Modes et temps', 'modes-subjonctif',
    'Il faut que nous {{m1}} le corpus. Il est clair que nous {{m2}} les sources. Après que nous {{m3}} les références, nous avons conclu. Si nous {{m4}} plus de temps, nous {{m5}} finir.',
    [
      { id: 'm1', choices: ['finissons', 'finissions', 'finirons', 'finirais'], answer: 'finissions', explanation: 'Il faut que commande le subjonctif finissions.' },
      { id: 'm2', choices: ['choisissons', 'choisissions', 'choisirons', 'choisirais'], answer: 'choisissons', explanation: 'Il est clair que présente un fait établi et commande l’indicatif.' },
      { id: 'm3', choices: ['avons vérifié', 'avions vérifié', 'aurons vérifié', 'aurions vérifié'], answer: 'avons vérifié', explanation: 'Après que est généralement suivi de l’indicatif.' },
      { id: 'm4', choices: ['avions', 'aurions', 'avons', 'aurons'], answer: 'avions', explanation: 'Si + imparfait introduit une hypothèse actuelle.' },
      { id: 'm5', choices: ['pourrions', 'pourrons', 'finissions', 'avions'], answer: 'pourrions', explanation: 'La conséquence d’une hypothèse avec si + imparfait est au conditionnel présent.' },
    ],
  ),
  makeCloze(
    'cz005', 'accords', 'Accords et participes', 'accords-participe',
    'Les décisions {{a1}} il a {{a2}} sont fondées. Elles {{a3}} parties hier. Elles se sont {{a4}} les mains. La multitude {{a5}} réunie.',
    [
      { id: 'a1', choices: ['qu’', 'que', 'dont', 'où'], answer: 'qu’', explanation: 'Qu’ représente les décisions, COD antéposé.' },
      { id: 'a2', choices: ['prises', 'pris', 'prise', 'prendre'], answer: 'prises', explanation: 'Le participe s’accorde avec le COD féminin pluriel.' },
      { id: 'a3', choices: ['sont', 'est', 'seront', 'soient'], answer: 'sont', explanation: 'Le sujet Elles commande le pluriel.' },
      { id: 'a4', choices: ['lavé', 'lavées', 'lavé-es', 'lavé-e-s'], answer: 'lavé', explanation: 'Le pronom se est COI et les mains est COD postposé ; le participe reste invariable.' },
      { id: 'a5', choices: ['était', 'étaient', 'seront', 'soient'], answer: 'était', explanation: 'La multitude est un nom collectif singulier.' },
    ],
  ),
  makeCloze(
    'cz006', 'participes', 'Participes et adjectifs verbaux', 'participes-adjectif',
    '{{p1}} ses exercices, il est sorti. Une sculpture {{p2}} de couleurs vives attirait le regard. Un argument {{p3}} impose une réponse. Les visiteurs {{p4}} tranquillement comparaient les courants. Le musée a organisé une soirée {{p5}} chaque œuvre.',
    [
      { id: 'p1', choices: ['Ayant terminé', 'Ayant terminée', 'Ayant terminer', 'Ayant finit'], answer: 'Ayant terminé', explanation: 'Ayant est le participe présent de avoir ; terminé est invariable ici.' },
      { id: 'p2', choices: ['éclatante', 'éclatant', 'éclatants', 'éclatantes'], answer: 'éclatante', explanation: 'L’adjectif s’accorde avec sculpture au féminin singulier.' },
      { id: 'p3', choices: ['convaincant', 'convainquant', 'convaincu', 'conviction'], answer: 'convaincant', explanation: 'Convaincant est l’adjectif usuel pour un argument.' },
      { id: 'p4', choices: ['déambulant', 'déambulants', 'déambulé', 'déambuler'], answer: 'déambulant', explanation: 'Le participe présent déambulant est invariable.' },
      { id: 'p5', choices: ['valorisant', 'valorisé', 'valorisante', 'valorisants'], answer: 'valorisant', explanation: 'Valorisant est le participe présent invariable dans cette construction.' },
    ],
  ),
  makeCloze(
    'cz007', 'prefixes', 'Préfixes', 'prefixes-relation',
    'Ce raisonnement est {{p1}}. Une approche {{p2}}disciplinaire relie plusieurs champs. Il faut {{p3}}organiser les données. Ce patient présente une {{p4}}thyroïdie. Ce discours est {{p5}}constitutionnel.',
    [
      { id: 'p1', choices: ['illogique', 'inlogique', 'imlogique', 'irlogique'], answer: 'illogique', explanation: 'Le mot attesté est illogique, avec il-.' },
      { id: 'p2', choices: ['inter', 'anti', 'hyper', 'intra'], answer: 'inter', explanation: 'Inter- marque la relation entre les disciplines.' },
      { id: 'p3', choices: ['ré', 'anti', 'inter', 'hyper'], answer: 'ré', explanation: 'Ré- marque le nouveau classement.' },
      { id: 'p4', choices: ['hypo', 'hyper', 'anti', 'inter'], answer: 'hypo', explanation: 'Hypo- marque une insuffisance dans hypothyroïdie.' },
      { id: 'p5', choices: ['anti', 'ré', 'inter', 'hypo'], answer: 'anti', explanation: 'Anti- marque l’opposition dans anticonstitutionnel.' },
    ],
  ),
  makeCloze(
    'cz008', 'expressions', 'Expressions imagées', 'expressions-societe',
    'Après plusieurs échecs, il a fini par {{e1}}. Elle {{e2}} sur la main en partageant ses ressources. Il a {{e3}} l’herbe sous le pied de son concurrent. Il a {{e4}} dans le plat en disant une chose déplacée. Il {{e5}} dans la main parce qu’il ne veut pas travailler.',
    [
      { id: 'e1', choices: ['jeter l’éponge', 'mettre la main à la pâte', 'avoir le cœur sur la main', 'couper l’herbe sous le pied'], answer: 'jeter l’éponge', explanation: 'Jeter l’éponge signifie abandonner.' },
      { id: 'e2', choices: ['a le cœur', 'a la tête', 'a un poil', 'a la main'], answer: 'a le cœur', explanation: 'Avoir le cœur sur la main signifie être généreux.' },
      { id: 'e3', choices: ['coupé', 'mis', 'jeté', 'pris'], answer: 'coupé', explanation: 'Couper l’herbe sous le pied signifie devancer.' },
      { id: 'e4', choices: ['mis les pieds', 'donné sa langue', 'jeté l’éponge', 'pris la main'], answer: 'mis les pieds', explanation: 'Mettre les pieds dans le plat signifie dire une chose déplacée.' },
      { id: 'e5', choices: ['a un poil', 'a le cœur', 'a la tête', 'a les pieds'], answer: 'a un poil', explanation: 'Avoir un poil dans la main signifie être paresseux.' },
    ],
  ),
  makeCloze(
    'cz009', 'familles', 'Familles lexicales', 'familles-formation',
    'La {{f1}} de cette question est difficile. La {{f2}} du travail dépend de l’organisation. Sa {{f3}} repose sur des arguments convaincants. La {{f4}} du problème demande du temps. Le résultat reste {{f5}} jusqu’à la consultation des sources.',
    [
      { id: 'f1', choices: ['décision', 'décisif', 'indécis', 'indécision'], answer: 'décision', explanation: 'Décision est le nom de décider.' },
      { id: 'f2', choices: ['productivité', 'productif', 'producteur', 'produire'], answer: 'productivité', explanation: 'Productivité est le nom abstrait de productif.' },
      { id: 'f3', choices: ['conviction', 'convaincant', 'convaincu', 'convaincre'], answer: 'conviction', explanation: 'Conviction désigne la croyance.' },
      { id: 'f4', choices: ['résolution', 'résolu', 'résolue', 'résoudre'], answer: 'résolution', explanation: 'Résolution est le nom de résoudre.' },
      { id: 'f5', choices: ['indécis', 'indécise', 'indécision', 'décisif'], answer: 'indécis', explanation: 'Indécis s’accorde avec résultat au masculin singulier.' },
    ],
  ),
];
