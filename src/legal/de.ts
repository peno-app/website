import type { PrivacyCopy, SupportCopy } from '../legal';

export const privacyDe: PrivacyCopy = {
  metaTitle: 'Datenschutzerklärung — Peno',
  metaDescription:
    'Wie Peno mit Ihren Daten umgeht: Ihre Projekte, Chats und Sitzungen bleiben auf Ihrem Gerät. Kein Konto, kein Tracking, kein Sammeln von Code.',
  eyebrow: 'Rechtliches',
  title: 'Datenschutzerklärung',
  updated: 'Zuletzt aktualisiert: 28. Dezember 2026',
  intro:
    'Peno ist ein lokaler KI-Coding-Arbeitsbereich. Diese Erklärung beschreibt in verständlicher Sprache, welche Daten beim Einsatz der Peno-Apps und dieser Website verarbeitet werden.',
  summaryTitle: 'Die Kurzfassung',
  summary: [
    'Kein Peno-Konto. Keine Registrierung erforderlich.',
    'Ihre Projekte, Chats, Sitzungen und Zugangsdaten bleiben auf Ihren Geräten.',
    'Wir erheben, verkaufen oder teilen Ihre personenbezogenen Daten nicht.',
  ],
  sections: [
    {
      heading: 'Daten auf Ihrem Gerät',
      paragraphs: [
        'Projekte, Sitzungen, Entwürfe, Freigaben, Einstellungen und Zugangsdaten der Agenten werden lokal auf Ihrem Gerät gespeichert. Sie werden nicht in Peno hochgeladen.',
        'Wenn Sie Agenten von Drittanbietern wie Claude Code, Codex oder Pi nutzen, verarbeiten diese Dienste Ihre Anfragen nach ihren eigenen Bedingungen und Datenschutzerklärungen.',
      ],
    },
    {
      heading: 'Fernsteuerung vom Smartphone',
      paragraphs: [
        'Die Kopplung nutzt einen QR-Code und eine Ende-zu-Ende-verschlüsselte Verbindung. Prompts, Sitzungsinhalte und Freigaben werden zwischen Ihren Geräten verschlüsselt. Wird der offizielle Relay verwendet, leitet er nur verschlüsselten Datenverkehr weiter und speichert oder liest keine Sitzungsinhalte.',
        'Nur von Ihnen freigegebene gekoppelte Geräte können sich verbinden, und Sie entscheiden, welche Sitzungen geteilt werden. Sie können die Kopplung jederzeit in den Einstellungen aufheben.',
      ],
    },
    {
      heading: 'Netzwerkanfragen',
      paragraphs: [
        'Die App prüft und lädt Updates von GitHub Releases und ruft die Tarifnutzung bei den Agent-Anbietern ab, bei denen Sie angemeldet sind, wobei lokal gespeicherte Zugangsdaten verwendet werden. Diese Anfragen gehen ausschließlich an den jeweiligen Dienst.',
      ],
    },
    {
      heading: 'Diese Website',
      paragraphs: [
        'Diese Website hat keine Konten, Anzeigen oder Tracking-Cookies. Unser Hosting-Anbieter (Cloudflare) kann standardmäßige technische Protokolle wie IP-Adresse, Browsertyp und Zeitstempel verarbeiten, um die Website bereitzustellen und abzusichern. Download-Links verweisen auf GitHub.',
      ],
    },
    {
      heading: 'Änderungen dieser Erklärung',
      paragraphs: [
        'Wenn sich diese Erklärung ändert, wird die aktualisierte Fassung mit einem neuen Datum auf dieser Seite veröffentlicht.',
      ],
    },
  ],
  contactTitle: 'Kontakt',
  contactBody: 'Fragen zum Datenschutz? Schreiben Sie uns an',
  contactLinkLabel: 'hi@peno.app',
  helpText: 'Brauchen Sie Hilfe mit der App? Besuchen Sie',
  helpCta: 'Support',
};

export const supportDe: SupportCopy = {
  metaTitle: 'Support — Peno',
  metaDescription:
    'Kontaktieren Sie das Peno-Team per E-Mail an hi@peno.app, melden Sie Probleme auf GitHub und finden Sie schnelle Antworten auf häufige Fragen.',
  eyebrow: 'Support',
  title: 'Wie können wir helfen?',
  intro:
    'Fragen, Feedback oder funktioniert etwas nicht? Schreiben Sie uns oder eröffnen Sie ein Issue auf GitHub. Unten finden Sie auch schnelle Antworten.',
  contactTitle: 'Schreiben Sie uns',
  contactBody: 'Bei Fragen zu Datenschutz, Abrechnung, App Store oder allgemeinen Themen schreiben Sie an',
  contactEmail: 'hi@peno.app',
  issuesTitle: 'Fehler melden oder Funktion wünschen',
  issuesBody:
    'Eröffnen Sie ein Issue auf GitHub. Angaben zu Ihrer Peno-Version, Betriebssystemversion und den Schritten zum Nachstellen helfen uns, schneller zu reagieren.',
  issuesCta: 'Issue auf GitHub eröffnen',
  faqTitle: 'Schnelle Antworten',
  faq: [
    {
      question: 'Welche Plattformen unterstützt Peno?',
      answer:
        'Peno ist eine native Desktop-App für macOS mit einer Android-App zur Fernsteuerung sowie einer iOS-App, die derzeit als Beta bei TestFlight läuft. Die neuesten Desktop-Builds finden Sie im Download-Menü auf der Startseite.',
    },
    {
      question: 'Peno findet meinen Agenten nicht. Was tun?',
      answer:
        'Installieren Sie den Agenten zuerst in Ihrem Terminal und melden Sie sich an (zum Beispiel claude oder codex). Öffnen Sie dann in Peno Einstellungen → Agenten und klicken Sie auf Erneut suchen.',
    },
    {
      question: 'Warum verbindet sich mein Smartphone nicht?',
      answer:
        'Stellen Sie sicher, dass Ihr Mac wach ist und die Fernverbindung in den Einstellungen aktiviert ist, und koppeln Sie dann erneut per QR-Code. Ist das lokale Netzwerk blockiert, wählen Sie eine andere Verbindungsroute. Vom Smartphone aus lassen sich nur Sitzungen steuern, die vor dem Ausführen von Tools nachfragen.',
    },
    {
      question: 'Wie aktualisiere ich Peno?',
      answer:
        'Peno prüft automatisch auf Updates. Sie können die neueste Version auch von GitHub Releases herunterladen.',
    },
    {
      question: 'Wird mein Code in Peno hochgeladen?',
      answer:
        'Nein. Projekte, Chats, Sitzungen und Zugangsdaten bleiben auf Ihrem Gerät. Weitere Details finden Sie in der Datenschutzerklärung.',
    },
  ],
  resourcesTitle: 'Links',
  links: {
    privacy: 'Datenschutzerklärung',
    releases: 'GitHub Releases',
    repo: 'GitHub-Repository',
  },
};
