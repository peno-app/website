import type { PrivacyCopy, SupportCopy } from '../legal';

export const privacyFr: PrivacyCopy = {
  metaTitle: 'Politique de confidentialité — Peno',
  metaDescription:
    "Comment Peno traite vos données : vos projets, discussions et sessions restent sur votre appareil. Sans compte, sans suivi et sans collecte de code.",
  eyebrow: 'Mentions légales',
  title: 'Politique de confidentialité',
  updated: 'Dernière mise à jour : 28 décembre 2026',
  intro:
    "Peno est un espace de travail local de codage IA. Cette politique explique, en langage clair, quelles données sont concernées lorsque vous utilisez les applications Peno et ce site web.",
  summaryTitle: 'En bref',
  summary: [
    'Pas de compte Peno. Aucune inscription requise.',
    'Vos projets, discussions, sessions et identifiants restent sur vos appareils.',
    'Nous ne collectons, ne vendons ni ne partageons vos données personnelles.',
  ],
  sections: [
    {
      heading: 'Données sur votre appareil',
      paragraphs: [
        'Les projets, sessions, brouillons, approbations, réglages et identifiants des agents sont stockés localement sur votre appareil. Ils ne sont pas envoyés à Peno.',
        "Lorsque vous utilisez des agents tiers comme Claude Code, Codex ou Pi, ces services traitent vos demandes selon leurs propres conditions et politiques de confidentialité.",
      ],
    },
    {
      heading: 'Contrôle distant depuis votre téléphone',
      paragraphs: [
        "L'appairage utilise un code QR et une connexion chiffrée de bout en bout. Les prompts, le contenu des sessions et les approbations sont chiffrés entre vos appareils. Si le relais officiel est utilisé, il ne fait que transférer le trafic chiffré et ne stocke ni ne lit le contenu des sessions.",
        'Seuls les appareils appairés que vous approuvez peuvent se connecter, et vous choisissez les sessions à partager. Vous pouvez dissocier un appareil à tout moment dans les paramètres.',
      ],
    },
    {
      heading: 'Requêtes réseau',
      paragraphs: [
        "L'application recherche et télécharge les mises à jour depuis GitHub Releases et récupère l'utilisation des forfaits auprès des fournisseurs d'agents auxquels vous êtes connecté à l'aide d'identifiants stockés localement. Ces requêtes ne vont qu'au service concerné.",
      ],
    },
    {
      heading: 'Ce site web',
      paragraphs: [
        "Ce site web n'a ni comptes, ni publicités, ni cookies de suivi. Notre hébergeur (Cloudflare) peut traiter des journaux techniques standard tels que l'adresse IP, le type de navigateur et les horodatages afin de fournir et sécuriser le site. Les liens de téléchargement pointent vers GitHub.",
      ],
    },
    {
      heading: 'Modifications de cette politique',
      paragraphs: [
        'Si cette politique change, la version mise à jour sera publiée sur cette page avec une nouvelle date.',
      ],
    },
  ],
  contactTitle: 'Contact',
  contactBody: 'Une question sur la confidentialité ? Écrivez-nous à',
  contactLinkLabel: 'hi@peno.app',
  helpText: "Besoin d'aide avec l'application ? Consultez",
  helpCta: 'Assistance',
};

export const supportFr: SupportCopy = {
  metaTitle: 'Assistance — Peno',
  metaDescription:
    "Contactez l'équipe Peno par e-mail à hi@peno.app, signalez des problèmes sur GitHub et trouvez des réponses rapides aux questions courantes.",
  eyebrow: 'Assistance',
  title: 'Comment pouvons-nous vous aider ?',
  intro:
    "Questions, remarques ou quelque chose ne fonctionne pas ? Écrivez-nous ou ouvrez un ticket sur GitHub. Vous pouvez aussi consulter les réponses rapides ci-dessous.",
  contactTitle: 'Écrivez-nous',
  contactBody: 'Pour toute question sur la confidentialité, la facturation, l’App Store ou générale, écrivez-nous à',
  contactEmail: 'hi@peno.app',
  issuesTitle: 'Signaler un bug ou demander une fonctionnalité',
  issuesBody:
    'Ouvrez un ticket sur GitHub. Indiquer votre version de Peno, la version de votre système et les étapes pour reproduire nous aide à corriger plus vite.',
  issuesCta: 'Ouvrir un ticket sur GitHub',
  faqTitle: 'Réponses rapides',
  faq: [
    {
      question: 'Quelles plateformes Peno prend-il en charge ?',
      answer:
        "Peno est une application native de bureau pour macOS, accompagnée d'une application Android pour le contrôle distant et d'une application iOS actuellement en bêta sur TestFlight. Consultez le menu de téléchargement de la page d'accueil pour les dernières versions de bureau.",
    },
    {
      question: 'Peno ne trouve pas mon agent. Que faire ?',
      answer:
        "Installez d'abord l'agent et connectez-vous dans votre terminal (par exemple claude ou codex). Ouvrez ensuite Paramètres → Agents dans Peno et cliquez sur Analyser à nouveau.",
    },
    {
      question: 'Pourquoi mon téléphone ne se connecte-t-il pas ?',
      answer:
        "Vérifiez que votre Mac est éveillé et que la connexion distante est activée dans les paramètres, puis appairez à nouveau avec le code QR. Si le réseau local est bloqué, choisissez une autre route de connexion. Seules les sessions qui demandent confirmation avant d'exécuter des outils peuvent être contrôlées depuis un téléphone.",
    },
    {
      question: 'Comment mettre à jour Peno ?',
      answer:
        'Peno recherche automatiquement les mises à jour. Vous pouvez aussi télécharger la dernière version depuis GitHub Releases.',
    },
    {
      question: 'Mon code est-il envoyé à Peno ?',
      answer:
        'Non. Les projets, discussions, sessions et identifiants restent sur votre appareil. Consultez la Politique de confidentialité pour plus de détails.',
    },
  ],
  resourcesTitle: 'Liens',
  links: {
    privacy: 'Politique de confidentialité',
    releases: 'GitHub Releases',
    repo: 'Dépôt GitHub',
  },
};
