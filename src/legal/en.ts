import type { PrivacyCopy, SupportCopy } from '../legal';

export const privacyEn: PrivacyCopy = {
  metaTitle: 'Privacy Policy — Peno',
  metaDescription:
    'How Peno handles your data: your projects, chats and sessions stay on your device. No account, no tracking, no code collection.',
  eyebrow: 'Legal',
  title: 'Privacy Policy',
  updated: 'Last updated: December 28, 2026',
  intro:
    'Peno is a local AI coding workspace. This policy explains, in plain language, what data is involved when you use the Peno apps and this website.',
  summaryTitle: 'The short version',
  summary: [
    'No Peno account. No sign-up required.',
    'Your projects, chats, sessions and credentials stay on your devices.',
    'We do not collect, sell or share your personal data.',
  ],
  sections: [
    {
      heading: 'Data on your device',
      paragraphs: [
        'Projects, sessions, drafts, approvals, settings and agent credentials are stored locally on your device. They are not uploaded to Peno.',
        'When you use third-party agents such as Claude Code, Codex or Pi, those services process your requests under their own terms and privacy policies.',
      ],
    },
    {
      heading: 'Remote control from your phone',
      paragraphs: [
        'Pairing uses a QR code and an end-to-end encrypted connection. Prompts, session content and approvals are encrypted between your devices. If the official relay is used, it only forwards encrypted traffic and does not store or read session content.',
        'Only paired devices you approve can connect, and you choose which sessions to share. You can unpair at any time in Settings.',
      ],
    },
    {
      heading: 'Network requests',
      paragraphs: [
        'The app checks for and downloads updates from GitHub Releases, and fetches plan usage from the agent providers you are signed in to using credentials stored locally. These requests go only to the relevant service.',
      ],
    },
    {
      heading: 'This website',
      paragraphs: [
        'This website has no accounts, ads or tracking cookies. Our hosting provider (Cloudflare) may process standard technical logs such as IP address, browser type and timestamps to deliver and secure the site. Download links point to GitHub.',
      ],
    },
    {
      heading: 'Changes to this policy',
      paragraphs: [
        'If this policy changes, the updated version will be posted on this page with a new date.',
      ],
    },
  ],
  contactTitle: 'Contact',
  contactBody: 'Questions about privacy? Email us at',
  contactLinkLabel: 'hi@peno.app',
  helpText: 'Looking for help with the app? Visit',
  helpCta: 'Support',
};


export const supportEn: SupportCopy = {
  metaTitle: 'Support — Peno',
  metaDescription:
    'Contact the Peno team by email at hi@peno.app, report issues on GitHub, and find quick answers to common questions.',
  eyebrow: 'Support',
  title: 'How can we help?',
  intro:
    'Questions, feedback or something not working? Reach us by email or open an issue on GitHub. You can also check the quick answers below.',
  contactTitle: 'Email us',
  contactBody: 'For privacy, billing, App Store or general questions, email us at',
  contactEmail: 'hi@peno.app',
  issuesTitle: 'Report a bug or request a feature',
  issuesBody:
    'Open an issue on GitHub. Including your Peno version, OS version and steps to reproduce helps us fix things faster.',
  issuesCta: 'Open an issue on GitHub',
  faqTitle: 'Quick answers',
  faq: [
    {
      question: 'Which platforms does Peno support?',
      answer:
        'Peno is a native desktop app for macOS with an Android app for remote control, and an iOS app currently in beta on TestFlight. Check the download menu on the home page for the latest desktop builds.',
    },
    {
      question: 'Peno cannot find my agent. What should I do?',
      answer:
        'Install and sign in to the agent in your terminal first (for example claude or codex). Then open Settings → Agents in Peno and click Rescan.',
    },
    {
      question: 'Why will my phone not connect?',
      answer:
        'Make sure your Mac is awake and Remote connection is enabled in Settings, then pair again with the QR code. If the local network is blocked, choose a different connection route. Only sessions that ask before running tools can be controlled from a phone.',
    },
    {
      question: 'How do I update Peno?',
      answer:
        'Peno checks for updates automatically. You can also download the latest release from GitHub Releases.',
    },
    {
      question: 'Is my code uploaded to Peno?',
      answer:
        'No. Projects, chats, sessions and credentials stay on your device. Read the Privacy Policy for details.',
    },
  ],
  resourcesTitle: 'Links',
  links: {
    privacy: 'Privacy Policy',
    releases: 'GitHub Releases',
    repo: 'GitHub repository',
  },
};

