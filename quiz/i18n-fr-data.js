// French version of the data (questions.js, game.js, log.js). Same shape as the English objects, text fields only:
// i18n.js merges it over the English data when the device is in French. Letters, answer keys and scores never change.

// String constants shown on screen (used with t() at the render site)
export const FR_STRINGS = {
  'Put out the fire': 'Éteignez le feu',
  'Write the log': 'Rédigez le journal',
  'Training 3 · When something goes wrong': 'Formation 3 · Quand quelque chose tourne mal',
  'Cybersecurity for NGOs Bootcamp': 'Bootcamp Cybersécurité pour les ONG',
  'Next (Director): IT secures the mailbox · bank fraud desk now · police report · CIRCL · CNPD notice within 72 h · one spokesperson.':
    'Ensuite (Directeur) : l\'informatique sécurise la messagerie · service fraude de la banque tout de suite · plainte à la police · CIRCL · notification à la CNPD sous 72 h · un seul porte-parole.',
};

export default {
  QUESTIONS: [
    {
      lo: 'OA1 Reconnaître',
      text: 'Un e-mail urgent de votre Président : « Payez le fournisseur de l\'événement aujourd\'hui, sur ce NOUVEL IBAN, avant 17h00. Je suis en réunion, ne m\'appelez pas. » De quoi est-ce un signe classique ?',
      options: {
        A: 'Une urgence normale du conseil : payer avant 17h00',
        B: 'Un incident cyber : quelqu\'un se fait passer pour le Président',
        C: 'Une mise à jour du logiciel de la banque',
        D: 'Une newsletter de spam sans danger',
      },
      misconception: '« Un incident, c\'est un écran piraté » (l\'ingénierie sociale et les faux patrons comptent aussi)',
    },
    {
      lo: 'OA2 Arrêter',
      text: 'Vous ouvrez une pièce jointe sur l\'ordinateur portable de l\'ONG et un message indique que vos fichiers sont en train d\'être chiffrés. Que faites-vous dans les 60 premières secondes ?',
      options: {
        A: 'Supprimer l\'e-mail et redémarrer l\'ordinateur',
        B: 'Répondre à l\'e-mail pour demander qui l\'a envoyé',
        C: 'Couper le Wi-Fi ou débrancher le câble, et ne plus cliquer',
        D: 'Payer tout de suite la petite somme pour débloquer les fichiers',
      },
      misconception: '« Redémarrer / supprimer / payer » (redémarrer efface les traces, le Wi-Fi allumé laisse l\'attaque se propager, payer ne règle rien)',
    },
    {
      lo: 'OA2 Alerter et sécuriser',
      text: 'Vous pensez qu\'un attaquant a pris le contrôle de votre messagerie de l\'ONG. Comment prévenez-vous votre responsable et changez-vous votre mot de passe ?',
      options: {
        A: 'Écrire à toute l\'équipe depuis ce compte, et changer le mot de passe sur le même ordinateur',
        B: 'Appeler votre responsable, et changer le mot de passe depuis un autre appareil sain (et vérifier la MFA)',
        C: 'Attendre la réunion d\'équipe de demain pour en parler',
        D: 'Publier un avertissement sur la page Facebook publique de l\'ONG',
      },
      misconception: '« Utiliser la même messagerie / le même ordinateur » (l\'attaquant lit cette boîte ; réinitialisez depuis un appareil sain)',
    },
    {
      lo: 'OA3 Escalader',
      text: 'Un bénévole perd un ordinateur portable non chiffré contenant des données personnelles sur 400 bénéficiaires. En plus de la direction et de l\'informatique, qui est concerné au Luxembourg, et dans quel délai ?',
      options: {
        A: 'Le CIRCL pour l\'aide technique, et la CNPD sous 72 heures (RGPD)',
        B: 'Uniquement la commune, sous 30 jours',
        C: 'Personne : les petites ONG sont exemptées des règles du RGPD sur les violations',
        D: 'Uniquement le vendeur de l\'ordinateur, sous 6 mois',
      },
      misconception: '« Les petites ONG sont exemptées » / ne pas connaître le CIRCL ni la règle des 72 heures pour la CNPD',
    },
    {
      lo: 'OA4 Consigner',
      text: 'Laquelle de ces entrées est correcte pour le journal d\'incident de votre ONG ?',
      options: {
        A: '« Quelqu\'un nous a sûrement piratés parce que Jean utilise des mots de passe faibles comme Ngo2025! »',
        B: '« 14h15 un bénévole signale un portable disparu · 14h20 l\'informatique le verrouille à distance · 14h30 Directeur informé, pour évaluer la notification à la CNPD »',
        C: 'Rien : mieux vaut ne rien écrire au cas où les autorités demanderaient à le voir',
        D: 'Ne consigner que les incidents où de l\'argent a vraiment été volé',
      },
      misconception: '« Des suppositions, des reproches ou des mots de passe dans le journal » / « mieux vaut ne rien écrire »',
    },
  ],

  PHASES: [
    { name: 'Arrêter', lo: 'OA2 Arrêter' },
    { name: 'Alerter', lo: 'OA2 Alerter' },
    { name: 'Sécuriser', lo: 'OA2 Sécuriser' },
    { name: 'Consigner', lo: 'OA4 Consigner' },
    { name: 'Escalader', lo: 'OA3 Escalader' },
  ],

  ROOMS: [
    {
      name: 'La pièce jointe malveillante',
      incident: 'Vendredi, 16h10. Un bénévole ouvre « Grant_Audit_Urgent.zip » envoyé par le « Ministère de la Famille ». Une fenêtre noire clignote, puis les noms de fichiers se terminent par « .locked », aussi sur le lecteur partagé. Le disque de sauvegarde est branché sur le réseau du bureau.',
      steps: [
        {
          text: 'ARRÊTER. Les fichiers continuent de se verrouiller et une note réclame 800 € en Bitcoin. Que faites-vous dans la première minute ?',
          options: {
            A: { t: 'Éteindre proprement l\'ordinateur depuis le menu Démarrer, pour arrêter le chiffrement', trap: 'L\'éteindre' },
            B: { t: 'Lancer une analyse antivirus complète et attendre le résultat avant de toucher à quoi que ce soit', trap: 'Analyser d\'abord' },
            C: { t: 'Débrancher le câble réseau et couper le Wi-Fi, mais laisser l\'ordinateur allumé' },
          },
          why: 'L\'isoler empêche l\'attaque de gagner le lecteur partagé et le disque de sauvegarde. L\'éteindre semble plus sûr, mais efface les traces en mémoire dont l\'informatique et le CIRCL ont besoin, et une analyse fait perdre les minutes qui comptent.',
        },
        {
          text: 'ALERTER. L\'ordinateur est isolé. Le Directeur est en réunion à côté ; votre bénévole informatique travaille de chez lui. Et maintenant ?',
          options: {
            A: { t: 'Appeler l\'informatique tout de suite et entrer dans la réunion pour prévenir le Directeur : ce que vous avez vu, quand, ce que vous avez fait' },
            B: { t: 'Demander au collègue « doué en informatique » d\'essayer de réparer d\'abord, puis prévenir', trap: 'Réparer soi-même d\'abord' },
            C: { t: 'Le publier dans le canal Teams de toute l\'équipe, pour que l\'informatique et le Directeur le voient vite', trap: 'Prévenir tout le monde d\'un coup' },
          },
          why: 'Prévenez ceux qui décident, tout de suite et par téléphone. Un message à toute l\'équipe crée la panique et l\'attaquant peut lire le Teams de l\'ONG ; une réparation maison détruit des preuves et fait perdre du temps.',
        },
        {
          text: 'SÉCURISER. L\'informatique vous demande de protéger ce qui n\'est pas encore touché. Le bénévole était connecté à Microsoft 365 sur cet ordinateur. Que faites-vous ?',
          options: {
            A: { t: 'Restaurer tout de suite le lecteur partagé depuis le disque de sauvegarde, pour que l\'équipe puisse travailler', trap: 'Restaurer trop tôt' },
            B: { t: 'Débrancher le disque de sauvegarde ; depuis un appareil sain, changer le mot de passe M365, activer la MFA et fermer toutes les sessions' },
            C: { t: 'Changer le mot de passe M365 sur l\'ordinateur infecté, tout de suite, avant l\'attaquant', trap: 'Changer sur l\'appareil infecté' },
          },
          why: 'Protégez la sauvegarde jusqu\'à ce que l\'informatique ait nettoyé : restaurer maintenant peut faire verrouiller la sauvegarde aussi. Un mot de passe tapé sur l\'ordinateur infecté peut être volé à nouveau : utilisez un appareil sain.',
        },
        {
          text: 'CONSIGNER. Trois personnes ont écrit une entrée de journal. Laquelle le Directeur garde-t-il ?',
          options: {
            A: { t: '« Vers 16h, rançongiciel venu d\'un zip. Ordinateur sécurisé. Nouveau mot de passe M365 : Grant2024! »', trap: 'Heures vagues et mot de passe' },
            B: { t: '« 16:10 le bénévole a ouvert un zip, alors qu\'on l\'avait prévenu 100 fois · 16:20 ordinateur redémarré par sécurité »', trap: 'Reproches' },
            C: { t: '« 16:10 ouverture de Grant_Audit_Urgent.zip · 16:12 fichiers .locked, note de 800 € · 16:13 câble retiré, ordinateur allumé · 16:15 informatique appelée » + photo' },
          },
          why: 'Des heures exactes, des faits et des actions, avec une photo de la demande de rançon. « Vers 16h », un mot de passe ou des reproches rendent le journal inutile, voire dangereux.',
        },
        {
          text: 'ESCALADER. Le dossier verrouillé contenait des fichiers sur 250 bénéficiaires. Un membre du conseil dit : « 800 €, c\'est moins cher qu\'une semaine sans fichiers. » Que fait la direction ?',
          options: {
            A: { t: 'Payer discrètement les 800 € pour récupérer les fichiers, puis décider quoi signaler', trap: 'Payer la rançon' },
            B: { t: 'Ne pas payer ; appeler le CIRCL et la police, et évaluer la notification à la CNPD : 72 h à partir du moment où l\'on sait' },
            C: { t: 'Attendre le rapport complet de l\'informatique la semaine prochaine avant de décider pour la CNPD', trap: 'Rater les 72 h' },
          },
          why: 'Payer finance le crime et ne garantit ni les fichiers, ni que les données n\'ont pas été copiées. Les 72 heures courent dès que l\'ONG a connaissance de l\'incident, pas quand le rapport est fini : on peut notifier en plusieurs fois.',
        },
      ],
    },
    {
      name: 'L\'ordinateur perdu',
      incident: 'Jeudi, 18h40. Un bénévole se rend compte qu\'il a oublié l\'ordinateur portable de l\'ONG dans le tram. Il contient la liste des 300 donateurs, le navigateur retient les mots de passe de l\'ONG, et le disque n\'est pas chiffré.',
      steps: [
        {
          text: 'ARRÊTER. Le bénévole vous appelle, paniqué : « Je retourne le chercher. » Que lui dites-vous ?',
          options: {
            A: { t: '« Localise-le avec Localiser mon appareil et va le récupérer toi-même »', trap: 'Jouer au détective' },
            B: { t: '« D\'abord : quel ordinateur, ce qu\'il contient, quand et où tu l\'as eu pour la dernière fois. Ensuite on le signale, maintenant. »' },
            C: { t: '« Cherche-le ce soir ; s\'il n\'a pas réapparu demain, on le signale »', trap: 'Chercher d\'abord, signaler après' },
          },
          why: 'Ici, arrêter veut dire ne pas perdre des heures : quelques faits, puis on signale. La recherche peut attendre, le verrouillage à distance non, et confronter la personne qui a l\'ordinateur, c\'est le travail de la police.',
        },
        {
          text: 'ALERTER. Il est 18h50. Votre responsable ne répond pas au téléphone. Et maintenant ?',
          options: {
            A: { t: 'Laisser un message vocal et attendre que votre responsable rappelle', trap: 'Attendre une seule personne' },
            B: { t: 'Ouvrir un ticket informatique : ils le verront demain à 9h', trap: 'Un ticket pour demain' },
            C: { t: 'Appeler le contact de secours de la fiche réflexe, puis envoyer un SMS à votre responsable' },
          },
          why: 'Les incidents n\'attendent ni les heures de bureau ni une seule personne : le contact de secours sert à ça. Un ticket lu demain fait perdre toute la nuit.',
        },
        {
          text: 'SÉCURISER. Qu\'est-ce qui protège le mieux la liste des donateurs et les comptes ?',
          options: {
            A: { t: 'L\'informatique le verrouille ou l\'efface à distance ; chaque mot de passe enregistré dans le navigateur est changé depuis un autre appareil' },
            B: { t: 'Changer le mot de passe e-mail du bénévole : la liste des donateurs est protégée derrière', trap: 'Seulement l\'e-mail' },
            C: { t: 'Rien : le mot de passe Windows est solide, personne ne peut ouvrir les fichiers', trap: 'Un mot de passe suffit' },
          },
          why: 'Sans chiffrement, le disque peut être lu sur un autre ordinateur, sans le mot de passe Windows. Verrouillez ou effacez à distance, et changez chaque mot de passe enregistré sur l\'ordinateur.',
        },
        {
          text: 'CONSIGNER. Quelle entrée va dans le journal d\'incident ?',
          options: {
            A: { t: '« 18:40 ordinateur n° 3 (non chiffré, 300 donateurs) oublié dans le tram 16 · 18:55 contact de secours appelé · 19:10 effacement à distance demandé »' },
            B: { t: '« Jeudi soir : ordinateur perdu dans le tram. Bénévole très affecté. La suite quand on l\'aura retrouvé. »', trap: 'Vague, et s\'arrête trop tôt' },
            C: { t: '« 18:40 ordinateur perdu · sans doute volé à l\'arrêt par les deux ados assis à côté »', trap: 'Suppositions' },
          },
          why: 'Des heures exactes, ce qu\'il contenait et qui a fait quoi : l\'informatique sait quoi effacer et la direction quoi signaler. Une supposition sur les voleurs n\'est pas un fait.',
        },
        {
          text: 'ESCALADER. Le lendemain matin, l\'ordinateur est toujours introuvable. Le trésorier dit : « C\'est une perte, pas un piratage : inutile de prévenir la CNPD. » Que fait la direction ?',
          options: {
            A: { t: 'Être d\'accord : la notification RGPD ne concerne que les cyberattaques', trap: 'Seuls les piratages comptent' },
            B: { t: 'Écrire ce soir aux 300 donateurs que leurs données ont été volées', trap: 'Parler avant les faits' },
            C: { t: 'Porter plainte à la police et notifier la CNPD sous 72 h ; prévenir les donateurs si le risque est élevé' },
          },
          why: 'Un ordinateur non chiffré perdu avec des données personnelles est une violation de données, piratage ou non : la CNPD sous 72 heures. Les donateurs sont prévenus quand le risque pour eux est élevé, avec un message clair, pas une supposition.',
        },
      ],
    },
    {
      name: 'La messagerie piratée',
      incident: 'Mardi, 9h10. Hier, vous vous êtes connecté sur une page « Microsoft 365 » depuis un e-mail disant « Votre boîte aux lettres est pleine ». Maintenant, des collègues reçoivent de votre part des e-mails que vous n\'avez jamais écrits.',
      steps: [
        {
          text: 'ARRÊTER. Une collègue appelle : « C\'est vraiment toi qui m\'as envoyé cette facture ? » Que faites-vous d\'abord ?',
          options: {
            A: { t: 'Arrêter d\'utiliser la messagerie : ne pas répondre, ne rien supprimer ni cliquer ; tout laisser tel quel' },
            B: { t: 'Supprimer les e-mails étranges dans « Envoyés » pour que personne d\'autre ne les ouvre', trap: 'Supprimer les preuves' },
            C: { t: 'Lancer une analyse antivirus : si votre ordinateur est sain, le problème est réglé', trap: 'L\'analyse le dira' },
          },
          why: 'Les e-mails envoyés sont des preuves. Et l\'attaquant est dans le compte, pas dans l\'ordinateur : une analyse propre ne prouve rien.',
        },
        {
          text: 'ALERTER. Qui prévenez-vous, et comment ?',
          options: {
            A: { t: 'Répondre « Ignorez mon dernier e-mail » à tous ceux qui l\'ont reçu, depuis la même messagerie', trap: 'Utiliser le compte piraté' },
            B: { t: 'Appeler tout de suite l\'informatique et votre responsable : quand vous avez tapé votre mot de passe, et ce que vous voyez' },
            C: { t: 'Prévenir d\'abord les collègues sur WhatsApp, et l\'informatique quand vous saurez qui est touché', trap: 'L\'informatique en dernier' },
          },
          why: 'L\'attaquant lit cette messagerie : il verrait votre avertissement, ou y répondrait. L\'informatique et votre responsable d\'abord, par téléphone : ce sont eux qui décident qui d\'autre prévenir.',
        },
        {
          text: 'SÉCURISER. Qu\'est-ce qui met l\'attaquant dehors pour de bon ?',
          options: {
            A: { t: 'Supprimer le compte et vous en créer un nouveau', trap: 'Détruire les preuves' },
            B: { t: 'Depuis votre téléphone : nouveau mot de passe et MFA. C\'est fait, l\'attaquant est dehors', trap: 'Oublier les sessions et les règles' },
            C: { t: 'Nouveau mot de passe et MFA depuis un appareil sain, fermer toutes les sessions, et l\'informatique supprime les règles de transfert' },
          },
          why: 'Un nouveau mot de passe ne ferme pas les sessions déjà ouvertes, et les attaquants ajoutent souvent une règle cachée qui leur transfère vos e-mails. Supprimer le compte détruit les preuves.',
        },
        {
          text: 'CONSIGNER. Quelle entrée écrivez-vous ?',
          options: {
            A: { t: '« Lun : clic sur une fausse page (ancien mot de passe : Claire1975). Mar : piraté, c\'est réglé. »', trap: 'Mot de passe dans le journal' },
            B: { t: '« Lun 16:30 connexion sur une fausse page M365 · Mar 09:10 une collègue signale un e-mail étrange · 09:15 informatique appelée · 09:40 règle de transfert supprimée »' },
            C: { t: '« Mar 09:10 piraté, sans doute via l\'ordinateur de Tom qui n\'est jamais mis à jour »', trap: 'Suppositions et reproches' },
          },
          why: 'L\'histoire avec des heures exactes : quand le mot de passe a été tapé, quand on l\'a repéré, ce qui a été fait. Jamais le mot de passe, jamais de supposition sur la faute de quelqu\'un.',
        },
        {
          text: 'ESCALADER. L\'attaquant a pu lire des e-mails avec les adresses personnelles des membres. L\'informatique l\'a mis dehors. Que fait la direction ?',
          options: {
            A: { t: 'Appeler le CIRCL, évaluer la notification à la CNPD sous 72 h, et une seule personne informe les membres' },
            B: { t: 'Plus rien : l\'attaquant est dehors, l\'incident est clos', trap: 'Réparé = terminé' },
            C: { t: 'Attendre que l\'informatique sache quels e-mails ont été lus : les 72 h commencent alors', trap: 'Le délai commence plus tard' },
          },
          why: 'Mettre l\'attaquant dehors termine l\'attaque, pas l\'incident : des données personnelles ont été exposées. Les 72 heures courent dès que vous savez, et une seule voix parle aux membres.',
        },
      ],
    },
  ],

  CASE: {
    title: 'La messagerie compromise de la trésorière',
    day: 'Mardi 14 octobre',
    role: 'Mardi 14 octobre, dans la matinée. Vous êtes le bénévole administratif de l\'ASBL Solidarité. Voici ce que l\'on sait pour l\'instant. D\'autres faits arrivent au fil de la matinée.',
    events: [
      { t: 'Lun 13/10 16:30', text: 'Claire, la trésorière, a reçu un e-mail « Votre boîte aux lettres est pleine » et s\'est connectée sur une page « Microsoft 365 » depuis son lien.' },
      { t: 'Mar 14/10 08:50', text: 'Un e-mail de la messagerie ONG de Claire arrive chez Tom, le bénévole comptable : « Urgent : payez aujourd\'hui notre fournisseur de l\'événement, 4 200 €, sur ce nouvel IBAN. Je suis en réunion, ne m\'appelez pas. » En pièce jointe : donors.xlsx, avec les noms, e-mails, adresses et IBAN de nos 180 donateurs mensuels.' },
      { text: 'Tom fait le virement de 4 200 €.' },
      { text: 'Tom vous en parle à la pause café. Claire ne demande jamais de paiements de cette façon.' },
      { text: 'Vous appelez Claire sur son portable. Elle n\'a jamais envoyé cet e-mail, et se souvient de la page « Microsoft 365 » d\'hier.' },
      { text: 'Vous appelez Tom : plus aucun paiement, ne pas répondre à l\'e-mail ni le supprimer. Vous faites des captures d\'écran de l\'e-mail et de la preuve du virement.' },
      { text: 'Vous appelez Marc, le Directeur, sur son portable.' },
      { text: 'Tom sur WhatsApp : « Sûrement la faute de Claire, elle utilise Claire1975 comme mot de passe partout 🙄 »' },
    ],
    task: 'Choisissez qui contacter maintenant, rédigez la déclaration d\'attente pour les donateurs, puis consignez les faits sur la fiche papier au fur et à mesure qu\'ils arrivent.',
  },

  FIELDS: [
    { label: 'Date et heure', hint: 'Quand cela s\'est-il produit ? Quand l\'a-t-on remarqué ?' },
    { label: 'Consigné par', hint: 'Votre rôle (un nom convient aussi)' },
    { label: 'Ce qui s\'est passé et preuves', hint: 'Uniquement des faits, avec les heures. Quelles preuves ont été conservées ?' },
    { label: 'Systèmes, données et personnes touchés', hint: 'Quel compte, quel argent, les données de qui ?' },
    { label: 'Actions menées et personnes appelées', hint: 'Avec les heures' },
  ],

  CONTACTS: {
    A: { t: 'Informatique / administrateur Microsoft 365 : réinitialiser le mot de passe de Claire depuis un appareil sain, fermer toutes les sessions, vérifier les règles de transfert, MFA', short: 'Informatique / admin M365' },
    B: { t: 'Le service fraude de la banque : tenter de bloquer ou de rappeler les 4 200 €', short: 'Service fraude de la banque' },
    C: { t: 'Police Grand-Ducale (113) : signaler la fraude', short: 'Police (113)' },
    D: { t: 'CIRCL (+352 247 88444) : aide technique gratuite', short: 'CIRCL' },
    E: { t: 'CNPD sous 72 h : les données personnelles et les IBAN de 180 donateurs ont été exposés', short: 'CNPD (72 h)' },
    F: { t: 'Répondre à l\'e-mail et demander le remboursement', short: 'Répondre à l\'attaquant' },
    G: { t: 'Écrire tout de suite aux 180 donateurs depuis la messagerie de Claire', short: 'E-mail aux donateurs (boîte piratée)' },
    H: { t: 'Attendre la fin des réunions de Claire avant de faire quoi que ce soit', short: 'Attendre' },
  },

  STATEMENT: [
    'Nous avons connaissance d\'un incident technique affectant ', { ph: 'système / service' },
    '. Nous avons pris des mesures immédiates pour le contenir et travaillons avec ', { ph: 'qui nous aide' },
    '. Nous communiquerons une mise à jour vérifiée d\'ici ', { ph: 'date et heure' }, '.',
  ],

  MODEL: {
    when: 'Mar 14/10 · e-mail envoyé à 08:50, remarqué à 09:15 · consigné à 09:30',
    by: 'Bénévole administratif',
    what: '08:50 e-mail de la messagerie ONG de la trésorière à Tom : payer 4 200 € sur un nouvel IBAN, avec donors.xlsx (180 donateurs) en pièce jointe. 09:05 Tom a payé. 09:18 la trésorière confirme qu\'elle ne l\'a pas envoyé ; lun. 13/10 à 16:30 elle s\'est connectée sur une fausse page « Microsoft 365 ». Preuves : e-mail conservé (non supprimé), captures d\'écran de l\'e-mail et de la preuve du virement.',
    affected: 'La messagerie Microsoft 365 de la trésorière. 4 200 € envoyés sur un IBAN inconnu. donors.xlsx : noms, e-mails, adresses et IBAN de 180 donateurs.',
    actions: '09:18 appel à la trésorière (portable). 09:20 appel à Tom : plus de paiements, garder l\'e-mail ; captures d\'écran faites. 09:22 appel au Directeur, Marc (portable).',
    s1: 'notre messagerie', s2: 'notre prestataire informatique et le CIRCL', s3: 'jeudi 16 octobre, 12h00',
  },

  SELF_CHECKS: [
    { label: 'Heures exactes', q: 'Au moins 3 heures exactes (p. ex. 08:50, 09:05, 09:18)' },
    { label: 'Faits essentiels', q: 'Les faits essentiels : l\'e-mail de 08:50, 4 200 € vers un nouvel IBAN, donors.xlsx en pièce jointe, Claire ne l\'a pas envoyé, la fausse page « Microsoft 365 »' },
    { label: 'Données et systèmes nommés', q: 'Ce qui est touché : la messagerie de Claire, les 4 200 €, les données des 180 donateurs' },
    { label: 'Preuves conservées', q: 'Les preuves : e-mail conservé (non supprimé), captures d\'écran de l\'e-mail et de la preuve du virement' },
    { label: 'Qui a été appelé, et quand', q: 'Qui a été appelé, avec l\'heure : Claire 09:18, Tom 09:20, le Directeur 09:22' },
    { label: 'Aucun mot de passe', q: 'Aucun mot de passe nulle part sur la fiche (même pas en partie)' },
    { label: 'Ni suppositions ni reproches', q: 'Ni suppositions ni reproches (« sûrement », « sa faute »…) : uniquement des faits' },
  ],
};
