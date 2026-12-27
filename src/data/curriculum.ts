import type { Lesson, Theme } from '../types';

export const themes: Theme[] = [
  {
    id: 'pronoms',
    category: 'grammar',
    title: 'Pronom',
    subtitle: 'Référents, relatives et pronodalisation',
    description: 'Du pronom relatif composé à la double pronominalisation, avec une attention particulière aux contrastes qui structurent les copies C1–C2.',
  },
  {
    id: 'articulateurs',
    category: 'grammar',
    title: 'Articulateur',
    subtitle: 'Organiser le discours',
    description: 'Articulateurs temporels, énumératifs et argumentatifs : fonction, valeur sémantique, registre, place et ponctuation.',
  },
  {
    id: 'connecteurs',
    category: 'grammar',
    title: 'Connecteur logique',
    subtitle: 'Relier les relations de sens',
    description: 'Opposition, concession, cause, conséquence, condition et hypothèse : structures grammaticales et nuances indivisibles.',
  },
  {
    id: 'modes-temps',
    category: 'grammar',
    title: 'Mode et temps',
    subtitle: 'Subjonctif, concordance et valeurs temporelles',
    description: 'Emploi des modes, concordance des temps, discours indirect et articulation des antériorités dans le passé.',
  },
  {
    id: 'accords',
    category: 'grammar',
    title: 'Accords',
    subtitle: 'Sujet, verbe et participe passé',
    description: 'Accords sujet-verbe, nom-adjectif et surtout participe passé avec avoir, être et les verbes pronominaux.',
  },
  {
    id: 'participes',
    category: 'grammar',
    title: 'Participe et adjectif verbal',
    subtitle: 'Formes et emplois',
    description: 'Formation et emploi du participe présent et passé, distinction avec l’adjectif verbal et propositions participiales.',
  },
  {
    id: 'prefixes',
    category: 'vocabulary',
    title: 'Préfixes',
    subtitle: 'Négation, relation et origine',
    description: 'Préfixes de négation, de répétition, d’opposition, de quantité et d’origine grecque ou latine, avec leurs exceptions.',
  },
  {
    id: 'expressions',
    category: 'vocabulary',
    title: 'Expressions imagées',
    subtitle: 'Sens propre et sens figuré',
    description: 'Expressions idiomatiques et métaphoriques : signification littérale, sens figuré, registre, contexte et equivalents proches.',
  },
  {
    id: 'familles',
    category: 'vocabulary',
    title: 'Mots de la même famille',
    subtitle: 'Familles lexicales et nuances',
    description: 'Formation des noms, adjectifs et verbes, préfixes et suffixes associés, collocations et nuances sémantiques.',
  },
];

export const lessons: Lesson[] = [
  {
    id: 'pronoms-relatifs',
    themeId: 'pronoms',
    title: 'Pronoms relatifs simples et composés',
    summary: 'Choisir qui, que, dont, où ou lequel selon la fonction et le référent.',
    level: 4,
    objectives: [
      'Identifier la fonction du pronom relatif dans la proposition subordonnée.',
      'Distinguer un relatif simple d’un relatif composé introduit par une préposition.',
      'Choisir entre un relatif personnel et un relatif neutre ce qui, ce que, ce dont.',
    ],
    sections: [
      {
        title: 'Fonction avant forme',
        body: [
          'Le choix du relatif dépend d’abord de sa fonction dans la proposition subordonnée et, pour les relatifs composés, de la préposition imposée par l’antécédent ou par le verbe.',
          'Qui convient à un sujet ; que à un COD ; dont à un complément introduit par de ; où à une circumstance de lieu ou de temps. Lequel, laquelle, lesquels, lesquelles peuvent être précédés de toute préposition.',
        ],
      },
      {
        title: 'Relatifs neutres',
        body: [
          'Ce qui, ce que et ce dont remplacent une idée ou une proposition entière. Ce qui est sujet ; ce que est COD ; ce dont est complément de de. Ce à quoi est plus marqué et ne doit pas être confondu avec le relatif composé ordinaire.',
        ],
      },
    ],
    comparison: {
      title: 'Contraste des relatifs',
      headers: ['Relatif', 'Fonction', 'Exemple'],
      rows: [
        ['qui', 'sujet', 'L’élève qui a raisonnné est convaincu.'],
        ['que', 'COD', 'Le livre que je lis est dense.'],
        ['dont', 'complément de de', 'La thèse dont tu parles est rigoureuse.'],
        ['où', 'lieu ou temps', 'Le lieu où nous nous sommes réunis est historique.'],
        ['auquel / duquel', 'COD ou COI avec préposition', 'Le problème auquel tu penses est central.'],
      ],
    },
    examples: [
      {
        sentence: 'Les arguments dont elle dispose sont solidement étayés.',
        analysis: 'Disposer de quelque chose : dont est donc le complément de de. L’antécédent arguments impose le relatif dont.',
      },
      {
        sentence: 'Ce que nous proposons repose sur une analyse contrastive.',
        analysis: 'Ce que est COD de proposons ; la proposition entière est le référent, non un nom singulier.',
      },
    ],
    pitfalls: [
      'Ne pas utiliser que pour un complément de de : La règle dont, non La règle que.',
      'Ne pas confondre où et dont : où marque lieu ou temps, dont marque un complément de de.',
      'Avec une préposition, utiliser lequel, auquel, duquel et non qui ou que.',
    ],
    revision: ['Qui = sujet', 'Que = COD', 'Dont = complément de de', 'Lequel = préposition + référent animé ou inanimé'],
  },
  {
    id: 'pronoms-complements',
    themeId: 'pronoms',
    title: 'Pronoms complément et double pronominalisation',
    summary: 'Maîtriser le choix entre le, la, lui, en et y ainsi que l’ordre des pronoms.',
    level: 5,
    objectives: [
      'Distinguer COD, COI, en et y.',
      'Appliquer l’ordre des pronoms dans une phrase à deux pronoms.',
      'Reconnaître les cas où le verbe pronominal change la nature du complément.',
    ],
    sections: [
      {
        title: 'Le, la, les, lui, leur, en, y',
        body: [
          'Le, la, les représentent un COD ; lui et leur un COI ; en reprend un complément de de ou une quantité ; y reprend un lieu ou un complément introduit par à. Le choix dépend de la préposition et du sens, non seulement de la personne.',
        ],
      },
      {
        title: 'Ordre à l’indicatif',
        body: [
          'Devant le verbe conjugué, le premier pronom est une forme personnelle ou réfléchie : me, te, se, nous, vous. Viennent ensuite le, la, les, puis lui, leur, puis y, en dans les combinaisons possibles. Exemple : Il me le donne. Elle y en a mis.',
        ],
      },
    ],
    comparison: {
      title: 'Choix du pronom',
      headers: ['Rapport', 'Pronom', 'Exemple'],
      rows: [
        ['COD personne ou chose', 'le, la, les', 'Je lis le texte → Je le lis.'],
        ['COI à quelqu’un', 'lui, leur', 'Je parle à Paul → Je lui parle.'],
        ['complément de de', 'en', 'Je parle de ce projet → J’en parle.'],
        ['lieu ou à + chose', 'y', 'Je pense à ce problème → J’y pense.'],
      ],
    },
    examples: [
      {
        sentence: 'Elle nous les a expliquées.',
        analysis: 'Nous est COI, les est COD pluriel ; l’ordre nous + les est respecté et le participe s’accorde avec les.',
      },
      {
        sentence: 'Il y en a assez.',
        analysis: 'Y reprend le lieu ou le domaine ; en marque une quantité. L’ordre y + en est obligatoire.',
      },
    ],
    pitfalls: [
      'Ne pas employer y pour un complément de de et en pour un lieu.',
      'Dans une double pronominalisation, ne pas inverser le, la, les et lui, leur.',
      'Vérifier l’accord du participe lorsque le COD est placé avant le verbe.',
    ],
    revision: ['le/la/les = COD', 'lui/leur = COI', 'en = de ou quantité', 'y = lieu ou à + chose'],
  },
  {
    id: 'articulateurs-temporels',
    themeId: 'articulateurs',
    title: 'Articulateurs temporels',
    summary: 'Ordonnancer les événements sans confondre simultanéité et postériorité.',
    level: 3,
    objectives: [
      'Choisir un articulateur selon la relation temporelle exacte.',
      'Identifier la place et la ponctuation des articulateurs.',
      'Adapter le registre à un texte argumentatif C1.',
    ],
    sections: [
      {
        title: 'Séquence et simultanéité',
        body: [
          'D’abord, ensuite, puis et enfin organisent une séquence. Pendant que et tandis que expriment une simultanéité ; dès que et après que marquent une postériorité ou un point de déclenchement.',
          'En tête de phrase, ces articulateurs sont généralement suivis d’une virgule. Au milieu de la phrase, la ponctuation dépend de l’incise ou de la proposition introduite.',
        ],
      },
    ],
    comparison: {
      title: 'Temporalité',
      headers: ['Articulateur', 'Valeur', 'Exemple'],
      rows: [
        ['d’abord / ensuite', 'séquence', 'D’abord, il a défini le corpus.'],
        ['pendant que', 'simultanéité', 'Pendant qu’elle relisait, il cherchait des sources.'],
        ['dès que', 'point de déclenchement', 'Dès que le corpus est établi, l’analyse commence.'],
        ['après que', 'postériorité', 'Après que les données sont vérifiées, on interprète.'],
      ],
    },
    examples: [
      {
        sentence: 'Tandis que le premier auteur décrit un phénomène, le second en propose l’explication.',
        analysis: 'Tandis que établit une simultanéité et oppose implicitement deux démarches.',
      },
      {
        sentence: 'Dès que le corpus est stabilisé, nous procéderons à la comparaison.',
        analysis: 'Dès que introduit la condition temporelle de réalisation de l’action principale.',
      },
    ],
    pitfalls: [
      'Ne pas employer ensuite pour exprimer une simultanéité.',
      'Après que est généralement suivi de l’indicatif ; ne pas le confondre avec avant que, qui appelle le subjonctif.',
      'Veiller à la virgule après un articulateur placé en tête de phrase.',
    ],
    revision: ['d’abord → ensuite → enfin', 'pendant que = simultanéité', 'dès que = déclenchement', 'après que = postériorité + indicatif'],
  },
  {
    id: 'articulateurs-argumentatifs',
    themeId: 'articulateurs',
    title: 'Articulateurs argumentatifs',
    summary: 'Structurer une démonstration sans confondre ajout, opposition et conclusion.',
    level: 4,
    objectives: [
      'Distinguer articulateur d’énumération et connecteur logique.',
      'Choisir un marqueur d’opposition ou d’ajout selon la relation voulue.',
      'Employer les formulations soutenues avec la ponctuation appropriée.',
    ],
    sections: [
      {
        title: 'Énumération et ajout',
        body: [
          'D’une part... d’une autre part, en premier lieu, en second lieu et par ailleurs organisent le discours. Par ailleurs ajoute une information nouvelle ; il ne marque pas nécessairement une opposition.',
        ],
      },
      {
        title: 'Opposition et conclusion',
        body: [
          'En revanche oppose deux termes ou deux idées ; cependant et néanmoins atténuent l’opposition sans la supprimer. Donc et par conséquent introduisent une conséquence logique.',
        ],
      },
    ],
    comparison: {
      title: 'Ne pas confondre',
      headers: ['Marqueur', 'Relation', 'Registre'],
      rows: [
        ['par ailleurs', 'ajout', 'soutenu'],
        ['en revanche', 'opposition', 'soutenu'],
        ['cependant', 'opposition atténuée', 'soutenu'],
        ['donc', 'conséquence', 'neutre à soutenu'],
      ],
    },
    examples: [
      {
        sentence: 'Par ailleurs, cette approche préserve la complexité du corpus.',
        analysis: 'Par ailleurs ajoute un avantage ; il ne marque pas un contraste avec la phrase précédente.',
      },
      {
        sentence: 'Le corpus est restreint ; en revanche, il permet une analyse fine.',
        analysis: 'En revanche met en relation deux propriétés contrastées.',
      },
    ],
    pitfalls: [
      'Ne pas employer par ailleurs comme synonyme systématique de en revanche.',
      'Ne pas placer donc pour introduire une simple addition.',
      'D’une part appelle d’une autre part, non une seconde formulation libre.',
    ],
    revision: ['par ailleurs = ajout', 'en revanche = opposition', 'cependant = opposition atténuée', 'donc = conséquence'],
  },
  {
    id: 'connecteurs-opposition',
    themeId: 'connecteurs',
    title: 'Opposition et concession',
    summary: 'Bien que, quoique, malgré, en dépit de, cependant et leurs constructions.',
    level: 4,
    objectives: [
      'Choisir entre une proposition subordonnée et un groupe nominal.',
      'Identifier les connecteurs qui exigent le subjonctif.',
      'Percevoir la nuance de concession ou d’opposition.',
    ],
    sections: [
      {
        title: 'Subjonctif ou groupe nominal',
        body: [
          'Bien que et quoique introduisent une proposition au subjonctif. Malgré et en dépit de sont suivis d’un nom ou d’un pronom, jamais d’une proposition conjuguée.',
          'Cependant, néanmoins et toutefois sont des articulateurs d’opposition placés généralement en deuxième position ou entre virgules ; ils n’introduisent pas une proposition au subjonctif.',
        ],
      },
    ],
    comparison: {
      title: 'Structures contrastées',
      headers: ['Connecteur', 'Construction', 'Exemple'],
      rows: [
        ['bien que', 'subjonctif', 'Bien qu’il soit prudent, il argue.'],
        ['quoique', 'subjonctif', 'Quoiqu’elle soit occupée, elle répond.'],
        ['malgré', 'nom / pronom', 'Malgré sa prudence, il argue.'],
        ['cependant', 'articulateur', 'Il est prudent ; cependant, il argue.'],
      ],
    },
    examples: [
      {
        sentence: 'Bien que le corpus soit limité, l’analyse demeure convaincante.',
        analysis: 'Bien queintroduit une concession et exige le subjonctif soit.',
      },
      {
        sentence: 'Malgré ses réserves, l’auteur conclut à la validité du modèle.',
        analysis: 'Malgré est suivi du groupe nominal ses réserves.',
      },
    ],
    pitfalls: [
      'Après bien que, employer soit et non est.',
      'Après malgré, employer le nom et non une proposition avec est.',
      'Cependant ne se place pas comme bien que en tête de subordonnée.',
    ],
    revision: ['bien que / quoique + subjonctif', 'malgré / en dépit de + nom', 'cependant = articulateur'],
  },
  {
    id: 'connecteurs-cause',
    themeId: 'connecteurs',
    title: 'Cause et conséquence',
    summary: 'Parce que, puisque, étant donné que et les marqueurs de conséquence.',
    level: 4,
    objectives: [
      'Distinguer cause objective, raison partagée et conséquence logique.',
      'Identifier le mode et la place des connecteurs.',
      'Éviter les confusions de registre et de ponctuation.',
    ],
    sections: [
      {
        title: 'Cause',
        body: [
          'Parce que présente une cause ; puisque et étant donné que présentent une raison tenue pour connue ou partageable. Du fait que est plus lourd et convient à un registre soutenu.',
          'Ces connecteurs introduisent une proposition à l’indicatif. En tête de phrase, ils sont suivis d’une virgule.',
        ],
      },
      {
        title: 'Conséquence',
        body: [
          'Donc, par conséquent et ainsi que marquent une conséquence. Si bien que introduit une conséquence effective ; la proposition qui suit est à l’indicatif lorsque le fait est réalisé.',
        ],
      },
    ],
    comparison: {
      title: 'Cause ou conséquence ?',
      headers: ['Connecteur', 'Relation', 'Mode usuel'],
      rows: [
        ['parce que', 'cause', 'indicatif'],
        ['puisque', 'raison connue', 'indicatif'],
        ['étant donné que', 'raison connue', 'indicatif'],
        ['si bien que', 'conséquence effective', 'indicatif'],
      ],
    },
    examples: [
      {
        sentence: 'Puisque le corpus est public, nous pouvons le comparer.',
        analysis: 'Puisque présente la disponibilité du corpus comme une raison connue.',
      },
      {
        sentence: 'Le corpus est homogène ; si bien que la comparaison est directe.',
        analysis: 'Si bien que marque la conséquence effective de l’homogénéité.',
      },
    ],
    pitfalls: [
      'Ne pas employer puisque pour introduire une information entièrement nouvelle.',
      'Ne pas confondre parce que et donc : l’un introduit une cause, l’autre une conséquence.',
      'Après si bien que, ne pas passer automatiquement au subjonctif.',
    ],
    revision: ['parce que = cause', 'puisque = raison connue', 'si bien que = conséquence effective + indicatif'],
  },
  {
    id: 'connecteurs-condition',
    themeId: 'connecteurs',
    title: 'Condition, but et hypothèse',
    summary: 'À condition que, pourvu que, à moins que, afin que et les hypothèses avec si.',
    level: 5,
    objectives: [
      'Identifier les subordonnées au subjonctif.',
      'Distinguer condition réelle, condition nécessaire et but.',
      'Construire les hypothèses avec si selon la temporalité.',
    ],
    sections: [
      {
        title: 'Condition et but',
        body: [
          'À condition que et pourvu que introduisent une condition au subjonctif. À moins que exprime une condition négative ou une réserve. Afin que et pour que introduisent un but au subjonctif.',
        ],
      },
      {
        title: 'Hypothèses avec si',
        body: [
          'Si + imparfait appelle le conditionnel présent pour une hypothèse actuelle ou future. Si + plus-que-parfait appelle le conditionnel passé pour une hypothèse passée non réalisée.',
        ],
      },
    ],
    comparison: {
      title: 'Constructions à retenir',
      headers: ['Connecteur', 'Valeur', 'Construction'],
      rows: [
        ['à condition que', 'condition', 'subjonctif'],
        ['pourvu que', 'condition favorable', 'subjonctif'],
        ['à moins que', 'condition négative', 'subjonctif + négation'],
        ['afin que / pour que', 'but', 'subjonctif'],
        ['si + imparfait', 'hypothèse présente ou future', 'conditionnel présent'],
        ['si + plus-que-parfait', 'hypothèse passée', 'conditionnel passé'],
      ],
    },
    examples: [
      {
        sentence: 'Nous publierons l’analyse à condition que les sources soient citées.',
        analysis: 'À condition que introduit la condition et commande soient.',
      },
      {
        sentence: 'Si j’avais consulté les sources, j’aurais nuancé ma conclusion.',
        analysis: 'Si + plus-que-parfait (avais consulté) appelle le conditionnel passé (aurais nuancé).',
      },
    ],
    pitfalls: [
      'Ne pas employer l’indicatif après à condition que.',
      'Ne pas confondre pour que et parce que : le premier exprime le but.',
      'Dans une hypothèse passée, ne pas employer si j’aurais su.',
    ],
    revision: ['à condition que / pourvu que + subjonctif', 'afin que / pour que + subjonctif', 'si + imparfait → conditionnel présent', 'si + plus-que-parfait → conditionnel passé'],
  },
  {
    id: 'modes-subjonctif',
    themeId: 'modes-temps',
    title: 'Emploi du subjonctif',
    summary: 'Volonté, emotion, doute, nécessité et exceptions de l’indicatif.',
    level: 4,
    objectives: [
      'Reconnaître les valeurs qui commandent le subjonctif.',
      'Distinguer subjonctif présent et passé.',
      'Identifier les locutions qui passent à l’indicatif.',
    ],
    sections: [
      {
        title: 'Valeurs du subjonctif',
        body: [
          'Le subjonctif exprime une réalisation envisagée : volonté,emotion, doute, nécessité, ordre ou hypothèse non tenue pour acquise. Il apparaît après que, bien que, afin que, il faut que et de nombreuses locutions similaires.',
          'Après il est clair que, il est certain que ou il est évident que, l’indicatif domine parce que le locuteur présente le fait comme établi.',
        ],
      },
      {
        title: 'Antériorité',
        body: [
          'Le subjonctif passé se forme avec l’auxiliaire être ou avoir au subjonctif présent, suivi du participe passé. Il marque l’antériorité par rapport au présent de la principale.',
        ],
      },
    ],
    comparison: {
      title: 'Subjonctif ou indicatif ?',
      headers: ['Contexte', 'Mode', 'Exemple'],
      rows: [
        ['il faut que', 'subjonctif', 'Il faut que nous vérifiions.'],
        ['il est clair que', 'indicatif', 'Il est clair que nous vérifions.'],
        ['avant que', 'subjonctif', 'Avant que nous partions...'],
        ['après que', 'indicatif usuel', 'Après que nous avons vérifié...'],
      ],
    },
    examples: [
      {
        sentence: 'Il est essentiel que la conclusion soit nuancée.',
        analysis: 'Il est essentiel que introduit une nécessité ; la subordonnée est au subjonctif.',
      },
      {
        sentence: 'Il est certain que la conclusion est nuancée.',
        analysis: 'Il est certain que présente le fait comme établi ; l’indicatif est attendu.',
      },
    ],
    pitfalls: [
      'Ne pas employer le subjonctif après un verbe de certitude à la forme affirmative.',
      'Ne pas confondre après que et avant que.',
      'Vérifier l’auxiliaire et le participe du subjonctif passé.',
    ],
    revision: ['subjonctif = réalisé envisagé', 'certitude affirmative = indicatif', 'avant que = subjonctif', 'après que = indicatif usuel'],
  },
  {
    id: 'modes-concordance',
    themeId: 'modes-temps',
    title: 'Concordance des temps et discours indirect',
    summary: 'Transformer le discours direct sans altérer les rapports temporels.',
    level: 5,
    objectives: [
      'Appliquer la concordance des temps au discours indirect.',
      'Conserver les pronoms et les repères temporels appropriés.',
      'Reconnaître les exceptions lorsque le savoir demeure valide.',
    ],
    sections: [
      {
        title: 'Discours direct → indirect',
        body: [
          'Au passé, le présent du direct devient généralement l’imparfait ; le passé composé devient le plus-que-parfait ; le futur devient le conditionnel présent.',
          'Les pronoms et les adjectifs démonstratifs sont adaptés au nouveau point de vue. Les repères temporels comme aujourd’hui deviennent ce jour-là.',
        ],
      },
    ],
    comparison: {
      title: 'Concordance usuelle',
      headers: ['Discours direct', 'Discours indirect au passé'],
      rows: [
        ['présent', 'imparfait'],
        ['passé composé', 'plus-que-parfait'],
        ['futur simple', 'conditionnel présent'],
        ['conditionnel présent', 'conditionnel passé'],
      ],
    },
    examples: [
      {
        sentence: 'Elle dit : « Je suis prête. » → Elle dit qu’elle est prête.',
        analysis: 'Au présent de l’énonciation, aucune concordance au passé n’est nécessaire.',
      },
      {
        sentence: 'Elle dit : « Je serai prête. » → Elle a dit qu’elle serait prête.',
        analysis: 'Le futur devient conditionnel présent dans le récit au passé.',
      },
    ],
    pitfalls: [
      'Ne pas transformer une vérité générale en imparfait de façon systématique.',
      'Ne pas oublier l’adaptation des pronoms et des déterminants démonstratifs.',
      'Ne pas confondre conditionnel présent et conditionnel passé.',
    ],
    revision: ['présent → imparfait au récit passé', 'passé composé → plus-que-parfait', 'futur → conditionnel présent', 'adapter pronoms et repères'],
  },
  {
    id: 'modes-passe',
    themeId: 'modes-temps',
    title: 'Valeurs des temps du passé',
    summary: 'Passé composé, imparfait, passé simple et plus-que-parfait.',
    level: 4,
    objectives: [
      'Choisir un temps selon l’aspect et le registre.',
      'Exprimer antériorité, simultanéité et postériorité.',
      'Reconnaître la valeur narrative du passé simple.',
    ],
    sections: [
      {
        title: 'Aspect et registre',
        body: [
          'L’imparfait dépeint un arrière-plan, une habitude ou un état. Le passé composé présente un événement achevé dans le récit courant. Le passé simple appartient surtout au registre littéraire narratif.',
          'Le plus-que-parfait situe un antécédent par rapport à un autre passé.',
        ],
      },
    ],
    comparison: {
      title: 'Choix du temps',
      headers: ['Temps', 'Valeur principale', 'Exemple'],
      rows: [
        ['imparfait', 'arrière-plan / habitude', 'Elle relisait les sources.'],
        ['passé composé', 'événement achevé', 'Elle a relu les sources.'],
        ['passé simple', 'narration littéraire', 'Elle relut les sources.'],
        ['plus-que-parfait', 'antériorité', 'Elle avait relu les sources avant de conclure.'],
      ],
    },
    examples: [
      {
        sentence: 'Quand elle est entrée, nous discutions depuis longtemps.',
        analysis: 'Discutions situe l’arrière-plan ; est entrée marque l’événement qui interrompt.',
      },
      {
        sentence: 'Il avait vérifié les références avant que la thèse ne soit défendue.',
        analysis: 'Avait vérifié est antérieur à la défense ; la proposition avec avant que est au subjonctif.',
      },
    ],
    pitfalls: [
      'Ne pas employer le passé simple dans un récit courant sans valeur littéraire.',
      'Ne pas confondre imparfait d’arrière-plan et passé composé d’événement.',
      'Vérifier l’orthographe du participe dans les formes composées.',
    ],
    revision: ['imparfait = arrière-plan', 'passé composé = événement achevé', 'passé simple = récit littéraire', 'plus-que-parfait = antériorité'],
  },
  {
    id: 'accords-sujet',
    themeId: 'accords',
    title: 'Accord sujet-verbe',
    summary: 'Sujets coordonnés, noms collectifs et expressions de quantité.',
    level: 3,
    objectives: [
      'Identifier le sujet grammatical réel.',
      'Accorder le verbe avec des sujets coordonnés.',
      'Reconnaître les noms collectifs et expressions de quantité.',
    ],
    sections: [
      {
        title: 'Sujet et nombre',
        body: [
          'Le verbe s’accorde avec le sujet grammatical, non avec le nom le plus proche. Les sujets coordonnés au pluriel appellent généralement un verbe au pluriel.',
          'Un nom collectif peut rester singulier s’il désigne un ensemble ; les expressions de quantité comme beaucoup de, la majorité de peuvent commander le singulier ou le pluriel selon le sens.',
        ],
      },
    ],
    comparison: {
      title: 'Accords délicats',
      headers: ['Sujet', 'Verbe', 'Exemple'],
      rows: [
        ['nom collectif singulier', 'singulier', 'La multitude était réunie.'],
        ['deux sujets coordonnés', 'pluriel', 'Le corpus et la méthode sont analysés.'],
        ['la majorité de + pluriel', 'selon le sens', 'La majorité des sources est citée.'],
      ],
    },
    examples: [
      {
        sentence: 'Le corpus et l’hypothèse sont désormais stabilisés.',
        analysis: 'Deux sujets coordonnés demandent sont.',
      },
      {
        sentence: 'La majorité des réponses est favorable.',
        analysis: 'La majorité de peut commander le singulier lorsqu’on considère le tout.',
      },
    ],
    pitfalls: [
      'Ne pas accorder le verbe avec le nom placé après lui.',
      'Ne pas transformer automatiquement un nom collectif en pluriel.',
      'Vérifier le sens avant d’accorder la majorité de ou une expression de quantité.',
    ],
    revision: ['identifier le sujet grammatical', 'sujets coordonnés = pluriel', 'nom collectif = singulier possible', 'quantité = accord selon le sens'],
  },
  {
    id: 'accords-participe',
    themeId: 'accords',
    title: 'Accord du participe passé',
    summary: 'Avec être, avec avoir, COD antéposé et verbes pronominaux.',
    level: 5,
    objectives: [
      'Déterminer l’auxiliaire et la fonction du COD.',
      'Accorder le participe avec être et avec avoir.',
      'Analyser les verbes pronominaux et les cas particuliers.',
    ],
    sections: [
      {
        title: 'Avec être et avec avoir',
        body: [
          'Avec être, le participe passé s’accorde avec le sujet. Avec avoir, le participe s’accorde avec le COD placé avant le verbe ; il reste invariable si le COD suit le verbe ou s’il n’y a pas de COD.',
          'Avec un verbe pronominal, le participe s’accorde avec le sujet si le pronom réfléchi est COD ; il reste invariable si le pronom est COI.',
        ],
      },
    ],
    comparison: {
      title: 'Accord du participe',
      headers: ['Construction', 'Règle', 'Exemple'],
      rows: [
        ['être', 'accord avec le sujet', 'Elles sont parties.'],
        ['avoir + COD antéposé', 'accord avec le COD', 'Les lettres qu’elle a écrites.'],
        ['avoir + COD postposé', 'pas d’accord', 'Elle a écrit les lettres.'],
        ['pronominal + COD', 'accord avec le sujet', 'Elles se sont lavées.'],
        ['pronominal + COI', 'pas d’accord', 'Elles se sont lavé les mains.'],
      ],
    },
    examples: [
      {
        sentence: 'Les décisions qu’il a prises sont fondées.',
        analysis: 'Qu’ = les décisions est COD antéposé ; prises s’accorde au féminin pluriel.',
      },
      {
        sentence: 'Elles se sont lavé les mains.',
        analysis: 'Les mains est COD postposé ; se est COI et le participe reste lavé.',
      },
    ],
    pitfalls: [
      'Ne pas accorder avec avoir lorsque le COD suit le verbe.',
      'Ne pas accorder le participe pronominal lorsque le pronom est COI.',
      'Ne pas généraliser l’accord lorsque le participe est suivi d’un infinitif ; analyser le rapport syntaxique exact.',
    ],
    revision: ['être = accord sujet', 'avoir = accord COD antéposé', 'pronominal COD = accord sujet', 'pronominal COI = invariable'],
  },
  {
    id: 'participes-formation',
    themeId: 'participes',
    title: 'Formation du participe présent et passé',
    summary: 'Radical, terminaisons et formes irrégulières essentielles.',
    level: 3,
    objectives: [
      'Former le participe présent à partir du radical du présent.',
      'Mémoriser les participes passés irréguliers fréquents.',
      'Distinguer formation verbale et adjectivation.',
    ],
    sections: [
      {
        title: 'Participe présent',
        body: [
          'Le participe présent se forme sur le radical de la première personne du pluriel du présent de l’indicatif, auquel on ajoute -ant. Nous parlons → parlant ; nous finissons → finissant.',
          'Être donne étant, avoir donne ayant et savoir donne sachant.',
        ],
      },
      {
        title: 'Participe passé',
        body: [
          'Les verbes du premier groupe donnent généralement -é, ceux du deuxième -i et ceux du troisième ont des participes variables : pris, fait, ouvert, venu, été.',
        ],
      },
    ],
    comparison: {
      title: 'Formes irrégulières',
      headers: ['Infinitif', 'Participe passé'],
      rows: [
        ['être', 'été'],
        ['avoir', 'eu'],
        ['faire', 'fait'],
        ['prendre', 'pris'],
        ['venir', 'venu'],
        ['savoir', 'su'],
      ],
    },
    examples: [
      {
        sentence: 'Ayant vérifié les sources, elle a nuancé sa conclusion.',
        analysis: 'Ayant est le participe présent de avoir ; il marque l’antériorité dans la proposition participiale.',
      },
      {
        sentence: 'Les données recueillies sont nombreuses.',
        analysis: 'Recueilli est le participe passé de recueillir, employé comme adjectif avec accord.',
      },
    ],
    pitfalls: [
      'Ne pas former le participe présent sur l’infinitif.',
      'Ne pas oublier étant, ayant et sachant.',
      'Ne pas confondre participe passé et adjectif verbal.',
    ],
    revision: ['radical de nous + -ant', 'étant / ayant / sachant', 'premier groupe = -é', 'mémoriser les irréguliers'],
  },
  {
    id: 'participes-adjectif',
    themeId: 'participes',
    title: 'Participe présent et adjectif verbal',
    summary: 'Fatigant, convaincant, différent, négligeant et communicant.',
    level: 5,
    objectives: [
      'Distinguer forme verbale et adjectif usuel.',
      'Accorder l’adjectif verbal.',
      'Choisir la forme المناسبة dans un contexte soutenu.',
    ],
    sections: [
      {
        title: 'Deux parcours de formation',
        body: [
          'Le participe présent suit la formation régulière en -ant. L’adjectif verbal peut suivre une évolution propre, s’accorder et se comporter comme un adjectif ordinaire.',
          'Certaines paires sont fréquentes dans les copies : il faut reconnaître la forme consacrée et le sens plutôt que appliquer une règle mécanique.',
        ],
      },
    ],
    comparison: {
      title: 'Paires à distinguer',
      headers: ['Forme verbale', 'Adjectif usuel', 'Remarque'],
      rows: [
        ['fatiguant', 'fatigant', 'fatigant est l’adjectif courant.'],
        ['convainquant', 'convaincant', 'convaincant qualifie un argument.'],
        ['diffèrent', 'différent', 'différent signifie distinct.'],
        ['négligeant', 'négligent', 'négligent = qui néglige.'],
        ['communiquant', 'communicant', 'communicant = qui communique.'],
      ],
    },
    examples: [
      {
        sentence: 'Un argument convaincant impose une réponse précise.',
        analysis: 'Convaincant est l’adjectif usuel ; il s’accorde avec argument.',
      },
      {
        sentence: 'Les données différant de l’hypothèse doivent être examinées.',
        analysis: 'Différent signifie ici distinct de ; la forme diffèrent est plus rare avec ce sens.',
      },
    ],
    pitfalls: [
      'Ne pas employer la forme verbale là où l’adjectif consacré est attendu.',
      'Ne pas laisser un adjectif verbal au singulier après un nom pluriel.',
      'Ne pas confondre différent et diffèrent sans contexte.',
    ],
    revision: ['reconnaître l’adjectif consacré', 'accorder l’adjectif verbal', 'vérifier le sens dans le contexte'],
  },
  {
    id: 'prefixes-negation',
    themeId: 'prefixes',
    title: 'Préfixes de négation',
    summary: 'In-, im-, il-, ir-, dé-, dés- et non-.',
    level: 4,
    objectives: [
      'Choisir la forme du préfixe selon la base lexicale.',
      'Distinguer négation et privation.',
      'Reconnaître les exceptions et les changements de sens.',
    ],
    sections: [
      {
        title: 'Formes et distribution',
        body: [
          'In-, im-, il- et ir- sont des variantes du préfixe latin negatif. Leur choix dépend de la base et de l’histoire du mot : impossible, impatient, illégible, irrégulier.',
          'Dé- et dés- peuvent marque rune privation, une inversion ou une séparation ; non- estplus productif en formation savante et dans certains composés.',
        ],
      },
    ],
    comparison: {
      title: 'Négation ou privation ?',
      headers: ['Mot', 'Préfixe', 'Sens'],
      rows: [
        ['impossible', 'im-', 'qui ne peut être possible'],
        ['invisible', 'in-', 'qui ne peut être vu'],
        ['désorganiser', 'dés-', 'retirer l’organisation'],
        ['non-violent', 'non-', 'négation explicite'],
      ],
    },
    examples: [
      {
        sentence: 'La méthode est imparfaite sans être invalide.',
        analysis: 'Imparfait contient im- ; invalide contient in-. La forme est lexicale, non déductible d’une règle phonétique unique.',
      },
      {
        sentence: 'Il faut réorganiser les données plutôt que les désorganiser.',
        analysis: 'Ré- marque le nouveau classement ; dés- marque la destruction de l’organisation.',
      },
    ],
    pitfalls: [
      'Ne pas choisir im-, il- ou ir- par une règle phonétique mécanique.',
      'Ne pas confondre dés- de privation et ré- de répétition.',
      'Ne pas supposer que tout mot en in- est négatif : intact, par exemple, appartient à une autre histoire.',
    ],
    revision: ['variantes in-/im-/il-/ir- sont lexicales', 'dé- / dés- = privation ou inversion', 'non- = négation explicite', 'vérifier le sens du mot dérivé'],
  },
  {
    id: 'prefixes-relation',
    themeId: 'prefixes',
    title: 'Préfixes de relation et d’origine',
    summary: 'Anti-, re-, hyper-, inter-, trans- et bases grecques ou latines.',
    level: 4,
    objectives: [
      'Interpréter la valeur d’un préfixe de relation.',
      'Distinguer répétition, opposition et position.',
      'Reconnaître les préfixes savants d’origine grecque ou latine.',
    ],
    sections: [
      {
        title: 'Valeurs productives',
        body: [
          'Anti- et contre- expriment l’opposition ; ré- et re- la répétition ou le retour ; hyper- et hypo- un degré excessif ou inférieur ; inter-, intra-, trans-, sub- et super- une position ou une relation.',
          'Les préfixes savants ne se combinent pas toujours avec n’importe quelle base : leur distribution est lexicale.',
        ],
      },
    ],
    comparison: {
      title: 'Valeurs courantes',
      headers: ['Préfixe', 'Valeur', 'Exemple'],
      rows: [
        ['anti-', 'opposition', 'anticonstitutionnel'],
        ['ré-', 'répétition / nouveau', 'réorganiser'],
        ['hyper-', 'excès', 'hyperactif'],
        ['hypo-', 'insuffisance', 'hypothyroïdie'],
        ['inter-', 'entre', 'interdisciplinaire'],
        ['trans-', 'à travers / changement', 'transformation'],
      ],
    },
    examples: [
      {
        sentence: 'Une approche interdisciplinaire relie plusieurs champs sans les confondre.',
        analysis: 'Inter- marque la relation entre les disciplines.',
      },
      {
        sentence: 'L’hypothèse reste hypothétique jusqu’à ce que la validation expérimentale soit achevée.',
        analysis: 'Le préfixe hypo- appartient ici à l’histoire du mot hypothèse ; ne pas le confondre avec la série productive hypo- d’insuffisance.',
      },
    ],
    pitfalls: [
      'Ne pas attribuer automatiquement le même sens à toutes les occurrences d’un préfixe.',
      'Ne pas confondre ré- et anti-.',
      'Ne pas former un mot savant sans vérifier son existence.',
    ],
    revision: ['anti- = opposition', 'ré- = nouveau ou répétition', 'hyper-/hypo- = degré', 'inter-/trans- = relation spatiale'],
  },
  {
    id: 'expressions-emotions',
    themeId: 'expressions',
    title: 'Expressions des émotions et de l’esprit',
    summary: 'Sens littéral, sens figuré, registre et equivalents.',
    level: 4,
    objectives: [
      'Interpréter le sens figuré d’une expression.',
      'Identifier le registre familier ou soutenu.',
      'Trouver une expression proche sans la confondre.',
    ],
    sections: [
      {
        title: 'Lecture à deux niveaux',
        body: [
          'Une expression imagée se comprend à la fois par son sens littéral et par son sens figuré conventionnel. Le contexte et le registre guident l’interprétation.',
          'Avoir le cœur sur la main signifie être généreux ; avoir la tête dans les nuages signifie être distrait ou rêver ; être dans de beaux draps signifie être dans une situation difficile.',
        ],
      },
    ],
    comparison: {
      title: 'Expressions et sens',
      headers: ['Expression', 'Sens figuré', 'Registre'],
      rows: [
        ['avoir le cœur sur la main', 'être généreux', 'familier'],
        ['avoir la tête dans les nuages', 'rêver / être distrait', 'familier'],
        ['être dans de beaux draps', 'être dans une situation difficile', 'familier'],
        ['jeter l’éponge', 'abandonner', 'familier'],
      ],
    },
    examples: [
      {
        sentence: 'Elle a le cœur sur la main : elle a partagé ses dernières ressources.',
        analysis: 'Le sens figuré est la générosité, non une qualité anatomique.',
      },
      {
        sentence: 'Après ces échecs, il était dans de beaux draps.',
        analysis: 'L’expression familière signifie qu’il se trouvait dans une situation délicate.',
      },
    ],
    pitfalls: [
      'Ne pas traduire mot à mot une expression imagée.',
      'Ne pas confondre jeter l’éponge et renoncer définitivement dans tous les contextes.',
      'Vérifier le registre avant de réutiliser l’expression.',
    ],
    revision: ['cœur sur la main = générosité', 'tête dans les nuages = distraction', 'beaux draps = situation difficile', 'jeter l’éponge = abandonner'],
  },
  {
    id: 'expressions-societe',
    themeId: 'expressions',
    title: 'Expressions du travail, de la société et du corps',
    summary: 'Mettre la main à la pâte, couper l’herbe sous le pied et autres formulations.',
    level: 5,
    objectives: [
      'Analyser les expressions liées au travail et aux relations humaines.',
      'Distinguer expressions synonymes et expressions à ne pas confondre.',
      'Employer une expression dans un exemple contextué.',
    ],
    sections: [
      {
        title: 'Travail et relations',
        body: [
          'Mettre la main à la pâte signifie participer activement à un travail. Couper l’herbe sous le pied signifie devancer quelqu’un en lui prenant sa proie ou son occasion.',
          'Mettre les pieds dans le plat signifie dire une chose déplacée ; donner sa langue au chat signifie abandonner une devinette sans en connaître la solution.',
        ],
      },
    ],
    comparison: {
      title: 'Contraste des expressions',
      headers: ['Expression', 'Sens figuré', 'Contraste'],
      rows: [
        ['mettre la main à la pâte', 'participer au travail', 'ne pas rester spectateur'],
        ['couper l’herbe sous le pied', 'devancer', 'ne pas confondre avec aider'],
        ['mettre les pieds dans le plat', 'dire une chose déplacée', 'ne pas signifier simplement se tromper'],
        ['donner sa langue au chat', 'abandonner une devinette', 'ne pas signifier mentir'],
      ],
    },
    examples: [
      {
        sentence: 'Tous ont mis la main à la pâte pour finir le dossier.',
        analysis: 'L’expression signifie que chacun a participé au travail.',
      },
      {
        sentence: 'Il a coupé l’herbe sous le pied de son concurrent.',
        analysis: 'Le sens figuré est l’action de devancer le concurrent.',
      },
    ],
    pitfalls: [
      'Ne pas confondre participer et devancer.',
      'Ne pas employer mettre les pieds dans le plat pour toute erreur.',
      'Ne pas traduire ces formulations mot à mot en vietnamien.',
    ],
    revision: ['main à la pâte = participation', 'couper l’herbe sous le pied = devancer', 'pieds dans le plat = parole déplacée', 'langue au chat = devinette abandonnée'],
  },
  {
    id: 'familles-formation',
    themeId: 'familles',
    title: 'Familles lexicales et formation',
    summary: 'Du verbe au nom, à l’adjectif et à l’adverbe.',
    level: 3,
    objectives: [
      'Identifier la nature grammaticale d’un dérivé.',
      'Reconnaître les préfixes et suffixes de la famille.',
      'Ne pas créer de forme inexistante.',
    ],
    sections: [
      {
        title: 'Réseaux dérivationnels',
        body: [
          'Une famille lexicale regroupe des mots liés par une base commune. Décider donne décision, décisif, indécis et indécision ; produire donne production, productif, productivité et producteur.',
          'Tous les mots ne possèdent pas toutes les catégories. Il faut vérifier l’existence et le sens du dérivé dans un dictionnaire de référence.',
        ],
      },
    ],
    comparison: {
      title: 'Familles à retenir',
      headers: ['Verbe', 'Nom', 'Adjectif', 'Autre dérivé'],
      rows: [
        ['décider', 'décision', 'décisif', 'indécision'],
        ['produire', 'production', 'productif', 'productivité'],
        ['concevoir', 'conception', 'concevable', 'concepteur'],
        ['résoudre', 'résolution', 'résolu', 'insoluble'],
      ],
    },
    examples: [
      {
        sentence: 'Le résultat reste indécis jusqu’à la consultation des sources.',
        analysis: 'Décision est le nom de décider ; indécis contient le préfixe de négation in-.',
      },
      {
        sentence: 'La productivité dépend de l’organisation du travail.',
        analysis: 'Productivité est le nom abstrait associé à productif.',
      },
    ],
    pitfalls: [
      'Ne pas créer un adjectif ou un nom sans attestation.',
      'Ne pas confondre nature grammaticale et fonction dans la phrase.',
      'Ne pas ignorer les changements de sens causés par les affixes.',
    ],
    revision: ['identifier la base commune', 'vérifier la catégorie du dérivé', 'relever les affixes', 'ne créer que des formes attestées'],
  },
  {
    id: 'familles-nuances',
    themeId: 'familles',
    title: 'Nuances sémantiques des dérivés',
    summary: 'Convaincre, prévoir et résoudre dans leurs familles.',
    level: 5,
    objectives: [
      'Distinguer les dérivés proches.',
      'Choisir la forme adaptée au contexte.',
      'Analyser les collocations.',
    ],
    sections: [
      {
        title: 'Proximité sans identité',
        body: [
          'Convaincre donne conviction, convaincant et convaincu ; prévoir donne prévision, prévisible et imprévisible ; résoudre donne résolution, résolu et insoluble.',
          'Ces dérivés sont proches mais non interchangeables : un argument convaincant produit une conviction ; un problème peut demeurer insoluble en l’état.',
        ],
      },
    ],
    comparison: {
      title: 'Choix du dérivé',
      headers: ['Besoin d’expression', 'Forme', 'Exemple'],
      rows: [
        ['qualifier un argument', 'convaincant', 'un argument convaincant'],
        ['nommer la croyance', 'conviction', 'une conviction profonde'],
        ['nommer l’opération', 'résolution', 'la résolution du problème'],
        ['qualifier une question', 'résolu', 'une question résolue.'],
      ],
    },
    examples: [
      {
        sentence: 'Sa conviction repose sur des arguments convaincants.',
        analysis: 'Conviction désigne la croyance ; convaincants qualifie les arguments.',
      },
      {
        sentence: 'Le problème demeure insoluble en l’état.',
        analysis: 'Insoluble qualifie le problème ; il ne signifie pas simplement qu’une personne ne l’a pas résolu.',
      },
    ],
    pitfalls: [
      'Ne pas remplacer conviction par convaincu dans n’importe quel contexte.',
      'Ne pas confondre résolue, qui qualifie une question, et aboutie, qui qualifie une issue.',
      'Ne pas confondre prévisible et imprévisible.',
    ],
    revision: ['convaincant = argument', 'conviction = croyance', 'résolution = opération', 'insoluble = problème sans solution en l’état'],
  },
];
