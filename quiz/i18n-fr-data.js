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
      incident: 'Vendredi, 16h10. Un bénévole ouvre « Grant_Audit_Urgent.zip » envoyé par le « Ministère de la Famille ». Une fenêtre noire clignote, puis les noms de fichiers se terminent par « .locked ».',
      steps: [
        {
          text: 'ARRÊTER. Les fichiers continuent de se verrouiller, et une note réclame 800 € en Bitcoin. Que faites-vous d\'abord ?',
          options: {
            A: { t: 'Débrancher le câble et couper le Wi-Fi, laisser l\'ordinateur allumé' },
            B: { t: 'Redémarrer l\'ordinateur : ça arrête la plupart des virus', trap: 'Redémarrer pour voir' },
            C: { t: 'Payer les 800 € avant que d\'autres fichiers soient verrouillés', trap: 'Payer la rançon' },
          },
          why: 'Coupez le réseau pour que l\'attaque ne gagne pas le lecteur partagé, mais laissez l\'ordinateur allumé : redémarrer efface les traces dont l\'informatique et le CIRCL ont besoin.',
        },
        {
          text: 'ALERTER. Le Directeur et l\'informatique doivent être prévenus. Comment ?',
          options: {
            A: { t: 'Attendre quelques minutes pour voir si ça se calme', trap: 'Attendre pour voir' },
            B: { t: 'Appeler le Directeur et l\'informatique avec votre téléphone portable' },
            C: { t: 'Leur envoyer un e-mail depuis cet ordinateur', trap: 'Utiliser l\'appareil infecté' },
          },
          why: 'Téléphone ou SMS, tout de suite. L\'ordinateur infecté et sa messagerie peuvent être surveillés par l\'attaquant.',
        },
        {
          text: 'SÉCURISER. L\'ordinateur est connecté au compte Microsoft 365 de l\'ONG. Et maintenant ?',
          options: {
            A: { t: 'Changer le mot de passe sur cet ordinateur, vite', trap: 'Réinitialiser sur l\'appareil infecté' },
            B: { t: 'Supprimer les fichiers verrouillés pour limiter les dégâts', trap: 'Supprimer les preuves' },
            C: { t: 'Depuis un appareil sain : nouveau mot de passe, MFA activée, l\'informatique ferme toutes les sessions' },
          },
          why: 'Ne tapez jamais un nouveau mot de passe sur un ordinateur infecté. Utilisez un appareil sain, activez la MFA et fermez toutes les sessions ouvertes.',
        },
        {
          text: 'CONSIGNER. Le Directeur demande une trace écrite. Quelle entrée écrivez-vous ?',
          options: {
            A: { t: '« Le bénévole a encore cliqué, comme d\'habitude. Son mot de passe est Spring2024. »', trap: 'Reproches et mots de passe' },
            B: { t: '« 16h10 ouverture de Grant_Audit_Urgent.zip · 16h12 fichiers .locked · 16h13 Wi-Fi coupé, ordinateur allumé · 16h15 appel au Directeur » + photo' },
            C: { t: '« Sûrement un groupe de hackers étrangers, peut-être russes. »', trap: 'Suppositions' },
          },
          why: 'Heures exactes, faits et ce que vous avez fait, avec une photo de l\'écran. Jamais de mots de passe, de reproches ni de suppositions.',
        },
        {
          text: 'ESCALADER. Le dossier verrouillé contenait des fichiers sur 250 bénéficiaires. Que fait la direction ?',
          options: {
            A: { t: 'Appeler le CIRCL, évaluer la notification à la CNPD (72 h) et désigner un seul porte-parole' },
            B: { t: 'Rien : les petites ONG sont exemptées des règles du RGPD', trap: 'Le cacher' },
            C: { t: 'Publier sur Facebook : « Nous avons été piratés par des criminels »', trap: 'Parler avant les faits' },
          },
          why: 'Le CIRCL aide gratuitement sur la partie technique ; des données personnelles en danger, c\'est la CNPD sous 72 heures. Une seule voix parle au nom de l\'ONG.',
        },
      ],
    },
    {
      name: 'L\'ordinateur perdu',
      incident: 'Jeudi, 18h40. Une bénévole se rend compte qu\'elle a oublié l\'ordinateur portable de l\'ONG dans le tram. Il contient la liste des 300 donateurs, et le disque n\'est pas chiffré.',
      steps: [
        {
          text: 'ARRÊTER. La bénévole vous appelle, paniquée. Quel est le premier geste ?',
          options: {
            A: { t: 'Acheter discrètement un nouvel ordinateur, pour que personne ne le sache', trap: 'Le cacher' },
            B: { t: 'Fouiller tous les trams de la ligne pendant toute la soirée', trap: 'Attendre pour voir' },
            C: { t: 'Faire une pause, noter quand et où il a été vu pour la dernière fois, et agir maintenant' },
          },
          why: 'Il n\'y a rien à débrancher : s\'arrêter, ici, c\'est ne pas cacher et ne pas perdre des heures. Notez les faits et passez à l\'alerte.',
        },
        {
          text: 'ALERTER. Il est 18h50 et votre responsable ne répond pas. Qui appelez-vous ?',
          options: {
            A: { t: 'Le contact de secours indiqué sur la fiche réflexe, tout de suite' },
            B: { t: 'Personne avant lundi matin', trap: 'Attendre lundi' },
            C: { t: 'Écrire dans le groupe WhatsApp des bénévoles : « Quelqu\'un l\'a vu ? »', trap: 'Prévenir tout le monde' },
          },
          why: 'Les incidents n\'attendent pas les heures de bureau : c\'est à ça que sert le contact de secours.',
        },
        {
          text: 'SÉCURISER. Que faut-il faire de l\'ordinateur et des comptes qu\'il contient ?',
          options: {
            A: { t: 'Rien : l\'ordinateur a un mot de passe de session', trap: 'Un mot de passe suffit' },
            B: { t: 'L\'informatique le verrouille ou l\'efface à distance ; les mots de passe sont changés depuis un autre appareil' },
            C: { t: 'Attendre que la personne qui l\'a trouvé le rapporte', trap: 'Attendre pour voir' },
          },
          why: 'Sans chiffrement, les fichiers peuvent être lus même sans le mot de passe de session. Verrouillez-le à distance et changez les mots de passe enregistrés dessus.',
        },
        {
          text: 'CONSIGNER. Quelle entrée va dans le journal d\'incident ?',
          options: {
            A: { t: '« Ordinateur perdu. Marie est vraiment négligente avec le matériel de l\'ONG. »', trap: 'Reproches' },
            B: { t: 'Rien : c\'était juste de la malchance', trap: 'Aucune trace' },
            C: { t: '« 18h40 portable n°3 oublié dans le tram 16, liste des donateurs dessus · 18h55 appel au contact de secours · 19h10 verrouillage à distance demandé à l\'informatique »' },
          },
          why: 'Quand, où, ce qu\'il contenait et qui a fait quoi : cela dit à l\'informatique quoi verrouiller et à la direction quoi déclarer.',
        },
        {
          text: 'ESCALADER. L\'ordinateur est toujours introuvable le lendemain matin. Que fait la direction ?',
          options: {
            A: { t: 'Attendre 30 jours au cas où il réapparaîtrait', trap: 'Rater les 72 h' },
            B: { t: 'Déclarer la perte à la police et évaluer la notification à la CNPD sous 72 h' },
            C: { t: 'Prévenir seulement le magasin qui a vendu l\'ordinateur', trap: 'Mauvais contact' },
          },
          why: 'Des données personnelles non chiffrées sont sorties de l\'ONG : le délai de 72 heures pour la CNPD court. Une déclaration à la police aide aussi.',
        },
      ],
    },
    {
      name: 'La messagerie piratée',
      incident: 'Mardi, 9h10. Hier, vous vous êtes connecté sur une page « Microsoft 365 » depuis un e-mail disant « Votre boîte aux lettres est pleine ». Aujourd\'hui, des collègues reçoivent de votre part des e-mails que vous n\'avez jamais écrits.',
      steps: [
        {
          text: 'ARRÊTER. Que faites-vous d\'abord ?',
          options: {
            A: { t: 'Supprimer les e-mails envoyés suspects pour que personne ne les voie', trap: 'Supprimer les preuves' },
            B: { t: 'Stop : ne plus rien cliquer, garder les e-mails tels quels' },
            C: { t: 'Cliquer à nouveau sur le lien « boîte pleine » pour vérifier', trap: 'Cliquer pour vérifier' },
          },
          why: 'On ne touche à rien : les e-mails envoyés et le faux lien sont des preuves, et le lien peut être dangereux.',
        },
        {
          text: 'ALERTER. Comment prévenez-vous les gens ?',
          options: {
            A: { t: 'Écrire à tout le monde depuis votre compte : « ignorez mes e-mails »', trap: 'Utiliser le compte piraté' },
            B: { t: 'Ne rien dire, c\'est gênant', trap: 'Le cacher' },
            C: { t: 'Appeler votre responsable et l\'informatique par téléphone' },
          },
          why: 'L\'attaquant contrôle cette messagerie : il lirait votre avertissement, ou y répondrait. Utilisez le téléphone.',
        },
        {
          text: 'SÉCURISER. Que faites-vous du compte ?',
          options: {
            A: { t: 'Depuis votre téléphone : nouveau mot de passe, MFA activée, fermer toutes les sessions' },
            B: { t: 'Garder le même mot de passe et ajouter un « 1 » à la fin', trap: 'Correctif trop faible' },
            C: { t: 'Laisser tel quel : ils n\'ont envoyé que quelques e-mails', trap: 'Attendre pour voir' },
          },
          why: 'Un nouveau mot de passe solide, la MFA et la fermeture de toutes les sessions bloquent l\'attaquant. L\'informatique vérifie aussi les règles de transfert.',
        },
        {
          text: 'CONSIGNER. Quelle entrée écrivez-vous ?',
          options: {
            A: { t: '« Mon ancien mot de passe était Claire1975, il est changé maintenant. »', trap: 'Mot de passe dans le journal' },
            B: { t: '« Lun 16h30 connexion sur une fausse page M365 · Mar 9h10 un collègue signale un e-mail bizarre · 9h15 appel à l\'informatique · 9h25 mot de passe changé depuis le téléphone, MFA activée »' },
            C: { t: '« L\'informatique voit tout dans le système, inutile d\'écrire. »', trap: 'Laisser faire l\'informatique' },
          },
          why: 'Le journal raconte l\'histoire avec les heures : quand le mot de passe a été saisi, quand on s\'en est aperçu, ce qui a été fait. Jamais le mot de passe lui-même.',
        },
        {
          text: 'ESCALADER. L\'attaquant a pu lire des e-mails contenant l\'adresse personnelle de membres. Que fait la direction ?',
          options: {
            A: { t: 'Écrire à tous les membres depuis le compte piraté pour expliquer', trap: 'Utiliser le compte piraté' },
            B: { t: 'Prévenir l\'éditeur du logiciel sous 6 mois', trap: 'Mauvais contact' },
            C: { t: 'Appeler le CIRCL pour de l\'aide et évaluer la notification à la CNPD sous 72 h' },
          },
          why: 'Des données personnelles de membres ont été exposées : le CIRCL pour la partie technique, la CNPD sous 72 heures s\'il y a un risque pour les personnes.',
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
