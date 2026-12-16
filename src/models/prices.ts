export interface PriceItem {
  label: string;
  price: string;
  details?: string[];
  itemNote?: string;
  recommended?: boolean;
  separatorBefore?: boolean;
  /** Shown in a popup (i) next to the price to justify the tariff for clients */
  priceExplanation?: string;
}

export interface PriceGroup {
  id: string;
  title: string;
  intro?: string;
  items: PriceItem[];
  note?: string | string[];
}

export const priceGroups: PriceGroup[] = [
  {
    id: 'recuperation',
    title: 'Récupération de données',
    intro:
      "Nous savons à quel point vos fichiers sont importants. Qu'il s'agisse de documents personnels, de souvenirs ou de données professionnelles, nous évaluons chaque situation avec rigueur pour maximiser les chances de récupération.",
    items: [
      {
        label: 'Récupération de fichiers (disque accessible)',
        price: 'À partir de 69€',
        details: ['Fichiers supprimés', 'Corbeille vidée', 'Formatage simple', 'Support accessible'],
      },
      {
        label: 'Récupération sur PC qui ne démarre plus',
        price: 'À partir de 99€',
        details: [
          'Accès au disque (démonté si nécessaire)',
          'Extraction des données utilisateur',
          'Windows bloqué ou corrompu',
        ],
      },
      {
        label: 'Récupération complexe / tri approfondi',
        price: 'Sur devis',
        details: ['Gros volume', 'Tri manuel', 'Recherche manuelle approfondie'],
        itemNote:
          'Devis après évaluation du volume et du niveau de tri. Labo mécanique HS hors offre standard.',
      },
    ],
    note:
      'Les supports physiquement endommagés (chocs, disques HS mécaniquement) nécessitent un laboratoire spécialisé disposant de moyens spécifiques. Cette prestation ne fait pas partie de notre offre standard.',
  },
  {
    id: 'conseil',
    title: 'Conseil & Accompagnement',
    intro:
      "Nous vous aidons à y voir clair avant tout achat, upgrade ou optimisation : choix de composants adaptés, compatibilité matérielle et logicielle, et recommandations pour tirer le meilleur parti de votre PC.",
    items: [
      {
        label: 'Bilan avant achat',
        price: '39€',
        details: [
          'Besoins et existant pour orienter un achat ou un upgrade',
          'Ce n’est pas un diagnostic de panne',
          'Frontière : bilan = quoi / pour qui ; conseils composants = quelles références',
        ],
      },
      {
        label: 'Conseils composants et compatibilité (liste d’achat)',
        price: '59€',
        details: [
          'Pièces adaptées à l’usage et au budget',
          'Vérification de compatibilité',
          'Liste d’achat avec références',
        ],
      },
      {
        label: 'Pack Accompagnement avant achat / assemblage',
        price: '89€',
        separatorBefore: true,
        recommended: true,
        details: [
          'Besoins + liste de composants + compatibilité',
          'Accompagnement jusqu’à la mise en œuvre',
          'Bilan avant achat (39 €) inclus si vous validez ce pack',
        ],
      },
      {
        label: 'Accompagnement upgrade PC',
        price: 'Sur devis',
        details: [
          'Faire évoluer un PC existant (GPU, SSD, RAM…) ou bâtir une config',
          'Conseil composants + installation / montage selon le cas',
          'Peut intégrer le Pack PC prêt à l’emploi',
          'Devis composé à partir des lignes Conseil + Montage / main-d’œuvre pièce',
        ],
        itemNote:
          'Pas un pack opaque : le devis reprend les lignes existantes de la grille.',
      },
    ],
    note:
      "Les tarifs concernent uniquement la consultation et le conseil, sauf pour l’Accompagnement upgrade (devis composé). Ils ne comprennent aucune intervention matérielle ou logicielle hors devis. Le Bilan avant achat (39 €) est inclus si vous validez le Pack Accompagnement avant achat / assemblage.",
  },
  {
    id: 'depannage',
    title: 'Dépannage & Réparation Informatique',
    intro:
      "Un PC lent, bruyant ou instable n'est pas forcément bon à remplacer. Nous identifions la cause du problème et intervenons de manière claire, transparente et efficace.",
    items: [
      {
        label: 'Diagnostic PC (analyse de panne)',
        price: '49€',
        details: [
          'Analyse du matériel et du logiciel',
          'Identification de la cause',
          'Explication de la suite possible',
          'Ce n’est pas encore la réparation',
        ],
      },
      {
        label: 'Intervention ponctuelle (atelier ou à distance)',
        price: '49€',
        details: [
          'Petit dépannage ou réglage ciblé',
          'Quand le PC démarre encore, ou prise en main à distance suffisante',
          'Ex. priorité de boot, paramètre Windows, logiciel',
          'Si plusieurs pièces sont concernées ou si le travail en atelier devient long, on ne reste pas sur ce forfait : on passe par un Diagnostic PC, puis un devis avant la suite',
        ],
        itemNote:
          'Le prix affiché (49 €) est une estimation de séance, à confirmer selon votre cas. À distance : logiciel et réglages uniquement, pas de hardware.',
      },
      {
        label: 'Optimisation Windows',
        price: '59€',
        details: [
          'Fichiers inutiles',
          'Démarrage allégé',
          'Programmes inutiles',
          'Mises à jour',
          'PC plus réactif',
        ],
      },
      {
        label: 'Nettoyage interne complet',
        price: '59€',
        details: [
          'Dépoussiérage à la soufflette et à l’alcool isopropylique, isopropanol 99,9 %',
          'Nettoyage complet des ventilateurs',
          'Contrôle du refroidissement et des températures',
          'Sans pâte thermique (ligne ou pack dédié)',
        ],
      },
      {
        label: 'Installation ou remplacement d’une pièce',
        price: '49€',
        details: [
          'Main-d’œuvre seule : la pièce est fournie par le client',
          'Pose / échange (RAM, SSD, alimentation, ventilateur, GPU…)',
          'Fixe ou portable selon accessibilité',
        ],
      },
      {
        label: 'Remplacement de la pâte thermique',
        price: '39€',
        details: [
          'Ancienne pâte retirée',
          'Pâte haute performance',
          'Meilleures températures',
        ],
      },
      {
        label: 'Pack Entretien Performance - Pour un PC qui chauffe ou fait du bruit',
        price: '89€',
        separatorBefore: true,
        details: [
          'Nettoyage interne complet (dépoussiérage, soufflette et isopropanol)',
          'Remplacement de la pâte thermique',
          'Contrôle des températures après intervention',
        ],
      },
      {
        label: 'Pack Nouvelle Vie - Pour remettre un PC à neuf',
        price: '114€',
        recommended: true,
        details: [
          'Diagnostic matériel et santé des disques',
          'Nettoyage interne approfondi',
          'Remplacement de la pâte thermique',
          'Optimisation Windows',
          'Vérification des performances et de la stabilité (consignée au compte rendu)',
        ],
      },
    ],
    note:
      'Le Diagnostic PC (49 €) est déduit si vous validez dans la foulée une intervention ARKENYX de la grille Dépannage : optimisation Windows, nettoyage interne, pâte thermique, installation/remplacement de pièce, pack Entretien Performance ou pack Nouvelle Vie. Il reste dû si diagnostic seul, ou sans suite. Le Bilan avant achat (Conseil) est une prestation distincte, inclus si vous validez le Pack Accompagnement avant achat / assemblage. Les pièces ou consommables nécessaires ne sont pas inclus dans les tarifs affichés.',
  },
  {
    id: 'montage',
    title: 'Montage & Installation PC',
    intro:
      "Nous assemblons votre machine sur mesure, quelle que soit votre gamme de composants. Que ce soit un PC neuf ou une mise à niveau complète, nous livrons une machine prête à l'emploi.",
    items: [
      {
        label: 'Montage PC (assemblage seul)',
        price: '89€',
        details: [
          'Assemblage',
          'Branchements',
          'Test de bon fonctionnement',
          'Composants fournis par le client',
        ],
        itemNote: "Le prix du matériel n'est pas inclus dans cette prestation.",
      },
      {
        label: 'Installation Windows',
        price: '45€',
        details: [
          'Installation du système',
          'Mises à jour',
          'Préparation initiale',
        ],
        itemNote: "Le prix de la licence Windows n'est pas inclus.",
      },
      {
        label: 'Installation des pilotes et logiciels de base',
        price: '34€',
        details: [
          'Pilotes',
          'Navigateur / utilitaires',
          'Vérification du fonctionnement',
        ],
      },
      {
        label: 'Pack PC prêt à l’emploi',
        price: '149€',
        separatorBefore: true,
        recommended: true,
        details: [
          'Montage',
          'Windows',
          'Pilotes et logiciels de base',
          'Configuration',
          'Tests de performances et de stabilité',
        ],
        itemNote: "Le prix du matériel et des licences logicielles n'est pas inclus.",
      },
    ],
    note:
      "Tous les composants (RAM, GPU, SSD, etc.) doivent être fournis par le client. Le prix du matériel et des licences (Windows, logiciels, etc.) n'est pas inclus dans les tarifs affichés. Un devis complet est proposé avant toute intervention.",
  },
  {
    id: 'forfaits',
    title: 'Forfaits et services optionnels',
    intro:
      'Des prestations complémentaires pour un suivi adapté à vos besoins, avec possibilité de contrat sans engagement. Entretien périodique : 1 à 2 fois par an, choix base ou approfondi.',
    items: [
      {
        label: 'Entretien périodique du PC - Base',
        price: '59€ / visite',
        details: [
          'Vérification de l’état général : Windows, drivers, santé du disque',
          'Mise à jour Windows et drivers, pas le BIOS',
          'Nettoyage logiciel léger : fichiers temporaires et programmes au démarrage',
        ],
        itemNote:
          'Recommandation : 1 à 2 interventions par an. Peut être intégré dans un contrat sans engagement.',
      },
      {
        label: 'Entretien périodique du PC - Approfondi',
        price: '79€ / visite',
        details: [
          'Base incluse',
          'Dépoussiérage interne à la soufflette uniquement : ouverture du capot, passage sur les ventilateurs, watercooling ou ventirad, ventilateur d’alimentation et nids à poussière, sans démontage de pièces (pas de retrait GPU, watercooling ou ventirad, aucun dévissage)',
          'Contrôle du refroidissement : températures au repos et en charge, ventilateurs qui tournent correctement, efficacité du refroidissement après le dépoussiérage',
        ],
        itemNote:
          'Recommandation : 1 à 2 interventions par an. Peut être intégré dans un contrat sans engagement.',
      },
      {
        label: 'Formation / aide à l’utilisation',
        price: '39€ / heure',
        details: [
          'Initiation à Windows et aux logiciels bureautiques courants : traitement de texte, tableur, messagerie',
          'Public débutant ou intermédiaire',
          'Hors fonctions avancées ou spécifiques à un métier',
        ],
      },
      {
        label: 'Conseil sauvegarde et entretien',
        price: '49€',
        details: [
          'Conseils anti-perte de données',
          'Bon entretien du PC',
          'Conseils pour optimiser le bureau, la barre des tâches et ranger ses fichiers',
        ],
      },
      {
        label: 'Pack Protection & Sauvegarde',
        price: '99€',
        separatorBefore: true,
        details: [
          'Sauvegarde complète (support client)',
          'Contrôle de santé du disque système : données SMART, erreurs détectées, espace libre, signes de panne',
          'Mise en place d’une sauvegarde récurrente vers le support fourni par le client (externe ou cloud), via tâche planifiée, outil Windows intégré ou logiciel dédié',
          'Compte rendu écrit : fonctionnement de la sauvegarde, bonnes pratiques à respecter, emplacement des copies',
        ],
        itemNote:
          'Le support de stockage (disque externe ou abonnement cloud) est à la charge du client et n’est pas inclus. Volume de données important ou sauvegarde vers un NAS : sur devis.',
      },
    ],
    note:
      'Les tarifs sont donnés hors coût du matériel ou support de stockage lorsque celui-ci est nécessaire. Un devis personnalisé peut être fourni pour des interventions mixtes ou complexes.',
  },
  {
    id: 'reseau',
    title: 'Installation & configuration réseau',
    intro:
      "Un réseau simple, stable et fonctionnel. Sans prise de tête.\n\nQue ce soit pour une nouvelle box, un changement d'opérateur ou simplement un Wi-Fi capricieux, on configure votre installation pour que tout fonctionne correctement : ordinateur, imprimante, objets connectés.",
    items: [
      {
        label: 'Mise en service box + PC principal',
        price: '39€',
        details: ['Configuration box, Wi-Fi et PC principal incluse'],
      },
      {
        label: 'Appareil supplémentaire',
        price: '+10€ / appareil',
        details: ['Imprimante', 'Smartphone / tablette', 'Smart TV', 'Objets connectés'],
      },
      {
        label: 'Installation répéteur Wi-Fi / CPL',
        price: '49€',
      },
    ],
    note: [
      "La configuration de votre box, du Wi-Fi et de votre PC principal est incluse dans notre forfait réseau. Chaque appareil supplémentaire connecté peut être ajouté pour un petit tarif, afin de rester adapté à vos besoins et à votre budget.",
      "Chaque appareil supplémentaire inclus dans le forfait est configuré et connecté uniquement. L'achat, la réparation ou le remplacement de l'appareil n'est pas compris.",
    ],
  },
  {
    id: 'site-vitrine',
    title: 'Création de sites web',
    intro:
      "Sites vitrines ou dynamiques (base de données, formulaires enregistrés). Livrable : charte respectée, RGPD, responsive et tests. Pas de vente en ligne ni de paiement en ligne.",
    items: [
      {
        label: 'Site vitrine One-page (simple)',
        price: 'À partir de 749€',
        priceExplanation:
          "Une one-page : un écran, un défilement, un formulaire de contact. Travail ciblé, tarif d'entrée.",
        details: [
          'Une page (présentation, services, contact), charte et textes selon vos demandes',
          'Formulaire de contact, responsive (mobile, tablette, desktop), RGPD',
          'Hébergement et nom de domaine ; tests des parcours',
        ],
        itemNote:
          'Idéal pour artisans et petites structures.',
      },
      {
        label: 'Site vitrine Multi-pages (standard)',
        price: 'À partir de 1 990€',
        priceExplanation:
          "Plusieurs écrans, navigation cohérente, plus de contenu. Temps de réalisation plus important.",
        details: [
          'Plusieurs pages (accueil, services, à propos, contact, etc.) avec navigation cohérente',
          'Design sur mesure, charte graphique respectée, responsive avec tests',
          'Formulaires de contact et contenu intégrés ; SEO de base (titres, meta)',
          'Conformité RGPD ; intégration hébergement et tests pratiques des parcours',
        ],
        itemNote:
          'Idéal pour TPE/PME, site structuré livré clé en main.',
      },
      {
        label: 'Site dynamique One-page (base de données)',
        price: 'À partir de 2 090€',
        priceExplanation:
          "Back-end et base de données pour enregistrer les données (formulaires, avis, contenu). Travail technique supplémentaire.",
        details: [
          'Une page avec BDD (formulaires enregistrés, avis, contenu géré), pas d\'e-commerce',
          'Charte, responsive, RGPD et tests ; hébergement adapté',
        ],
        itemNote:
          'Présence en ligne avec données enregistrées, sans e-commerce.',
      },
      {
        label: 'Site dynamique Multi-pages (base de données)',
        price: 'À partir de 2 990€',
        priceExplanation:
          "Multi-pages + base de données. Projet plus conséquent en conception et développement.",
        details: [
          'Plusieurs pages avec BDD et gestion de contenu, formulaires enregistrés',
          'Design sur mesure, responsive, RGPD, hébergement adapté, livraison clé en main',
        ],
        itemNote:
          'Site complet avec données (avis, contacts, contenu), sans plateforme de vente.',
      },
      {
        label: 'Option : Espace membre (authentification, profil)',
        price: 'À partir de +1 290€',
        separatorBefore: true,
        priceExplanation:
          "Comptes utilisateur, sécurisation des accès, données de profil (email, téléphone, nom) en RGPD. Couche supplémentaire au site dynamique.",
        details: [
          'Inscription et connexion ; profil (email, téléphone, nom) ; à ajouter à un site dynamique',
        ],
        itemNote:
          'Sans gestion de paiement en ligne.',
      },
      {
        label: 'Option : Suivi et mises à jour (forfait mensuel)',
        price: 'À partir de 35€ / mois',
        separatorBefore: true,
        priceExplanation:
          "Forfait mensuel : suivi hébergement et déploiement + quota de petites modifs. Au-delà du quota, devis dédié.",
        details: [
          'Quota de petites modifs inclus (texte, image, lien, horaire) ; volume défini au devis. Au-delà : devis (ex. page simple à partir d\'env. 120€).',
          'Suivi hébergement et déploiement ; vous restez propriétaire. Réservé aux sites créés par ARKENYX.',
        ],
        itemNote:
          'Option facultative. Sans elle, le site est livré clé en main, vous en assurez la gestion.',
      },
    ],
    note:
      "Tarifs indicatifs. Le coût final dépend de la complexité, du design et des fonctionnalités. L'hébergement et le nom de domaine peuvent être inclus ou à votre charge selon le devis. Chaque projet est livré avec charte respectée, responsive, RGPD et tests. Les sites dynamiques et l'option espace membre impliquent des données personnelles : les modalités sont précisées au devis et dans les documents contractuels. Une option de suivi et mises à jour (forfait mensuel) est proposée après livraison.",
  },
];

export type QuotePrestationGroup = {
  groupId: string;
  groupTitle: string;
  items: { id: string; label: string }[];
};

const quotePrestationGroups: QuotePrestationGroup[] = priceGroups.map((g) => ({
  groupId: g.id,
  groupTitle: g.title,
  items: g.items.map((item, i) => ({
    id: `${g.id}-${i}`,
    label: item.label,
  })),
}));

export function getQuotePrestationGroups(): QuotePrestationGroup[] {
  return quotePrestationGroups;
}
