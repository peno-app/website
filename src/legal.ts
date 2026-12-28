import type { Locale } from './i18n';

export const privacyPaths: Record<Locale, string> = {
  en: '/privacy/',
  zh: '/zh/privacy/',
  ja: '/ja/privacy/',
};

export const supportPaths: Record<Locale, string> = {
  en: '/support/',
  zh: '/zh/support/',
  ja: '/ja/support/',
};

export interface PolicySection {
  heading: string;
  paragraphs: string[];
}

export interface PrivacyCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  summaryTitle: string;
  summary: string[];
  sections: PolicySection[];
  contactTitle: string;
  contactBody: string;
  contactLinkLabel: string;
  helpText: string;
  helpCta: string;
}

const en: PrivacyCopy = {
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

const zh: PrivacyCopy = {
  metaTitle: '隐私政策 — Peno',
  metaDescription:
    'Peno 如何处理你的数据：项目、对话与会话都保存在你的设备上。无需账号，不追踪，不收集代码。',
  eyebrow: '法律条款',
  title: '隐私政策',
  updated: '最后更新：2026 年 12 月 28 日',
  intro:
    'Peno 是一个本地 AI 编程工作区。本政策用简洁的语言说明：使用 Peno 应用和本网站时会涉及哪些数据。',
  summaryTitle: '简要说明',
  summary: [
    '无需注册 Peno 账号。',
    '项目、对话、会话与凭据都保存在你的设备上。',
    '我们不会收集、出售或共享你的个人数据。',
  ],
  sections: [
    {
      heading: '设备上的数据',
      paragraphs: [
        '项目、会话、草稿、审批记录、设置以及智能体凭据都保存在你的设备本地，不会上传到 Peno。',
        '当你使用 Claude Code、Codex、Pi 等第三方智能体时，这些服务会依据其自身的条款与隐私政策处理你的请求。',
      ],
    },
    {
      heading: '手机远程控制',
      paragraphs: [
        '配对通过二维码建立端到端加密连接。提示词、会话内容与审批信息在你的设备之间加密传输。若使用官方中继，它只转发加密流量，不会存储或读取会话内容。',
        '只有你批准配对的设备才能连接，共享哪些会话由你决定。你可以随时在设置中取消配对。',
      ],
    },
    {
      heading: '网络请求',
      paragraphs: [
        '应用会从 GitHub Releases 检查并下载更新，并使用保存在本地的凭据，向已登录的智能体服务商获取套餐用量。这些请求只会发往相应的服务。',
      ],
    },
    {
      heading: '本网站',
      paragraphs: [
        '本网站没有账号、广告或追踪 Cookie。我们的托管服务商 Cloudflare 可能会处理标准的技术日志（如 IP 地址、浏览器类型和时间戳），用于提供并保护网站服务。下载链接指向 GitHub。',
      ],
    },
    {
      heading: '政策变更',
      paragraphs: ['如果本政策发生变更，我们会在本页面发布更新后的版本并注明日期。'],
    },
  ],
  contactTitle: '联系我们',
  contactBody: '如有隐私相关问题，请发送邮件至',
  contactLinkLabel: 'hi@peno.app',
  helpText: '需要应用方面的帮助？前往',
  helpCta: '支持',
};

const ja: PrivacyCopy = {
  metaTitle: 'プライバシーポリシー — Peno',
  metaDescription:
    'Peno のデータの取り扱いについて。プロジェクト、チャット、セッションはお使いのデバイスに保存されます。アカウント不要、トラッキングなし、コードの収集もありません。',
  eyebrow: '法的情報',
  title: 'プライバシーポリシー',
  updated: '最終更新日：2026 年 12 月 28 日',
  intro:
    'Peno はローカルで動作する AI コーディングワークスペースです。本ポリシーでは、Peno のアプリと本ウェブサイトの利用に際して扱うデータについて、簡潔に説明します。',
  summaryTitle: '要点',
  summary: [
    'Peno のアカウント登録は不要です。',
    'プロジェクト、チャット、セッション、認証情報はデバイス内に保存されます。',
    '個人データの収集、販売、共有は行いません。',
  ],
  sections: [
    {
      heading: 'デバイス内のデータ',
      paragraphs: [
        'プロジェクト、セッション、下書き、承認履歴、設定、エージェントの認証情報は、お使いのデバイスにローカル保存されます。Peno へアップロードされることはありません。',
        'Claude Code、Codex、Pi などのサードパーティ製エージェントを利用する場合、そのリクエストは各サービスの利用規約およびプライバシーポリシーに従って処理されます。',
      ],
    },
    {
      heading: 'スマートフォンからのリモート操作',
      paragraphs: [
        'ペアリングは QR コードとエンドツーエンド暗号化された接続で行われます。プロンプト、セッションの内容、承認情報はデバイス間で暗号化して送受信されます。公式リレーを利用する場合も、暗号化された通信を転送するだけで、セッションの内容を保存したり読み取ったりしません。',
        '接続できるのは承認したペアリング済みデバイスのみで、共有するセッションはご自身で選べます。設定からいつでもペアリングを解除できます。',
      ],
    },
    {
      heading: 'ネットワーク通信',
      paragraphs: [
        'アプリは GitHub Releases からアップデートの確認とダウンロードを行い、ローカルに保存された認証情報を使って、ログイン済みエージェントのプラン使用量を取得します。これらの通信は、それぞれの必要なサービスに対してのみ行われます。',
      ],
    },
    {
      heading: '本ウェブサイト',
      paragraphs: [
        '本ウェブサイトにはアカウント、広告、トラッキング Cookie はありません。ホスティング事業者（Cloudflare）が、サイトの提供と保護のために IP アドレス、ブラウザの種類、タイムスタンプなどの標準的な技術ログを処理する場合があります。ダウンロードリンクは GitHub を指しています。',
      ],
    },
    {
      heading: 'ポリシーの変更',
      paragraphs: [
        '本ポリシーを変更する場合は、更新日を新しくしてこのページに掲載します。',
      ],
    },
  ],
  contactTitle: 'お問い合わせ',
  contactBody: 'プライバシーに関するご質問は、メールでお問い合わせください：',
  contactLinkLabel: 'hi@peno.app',
  helpText: 'アプリのサポートが必要ですか？',
  helpCta: 'サポート',
};

export const privacyCopy: Record<Locale, PrivacyCopy> = { en, zh, ja };


export interface SupportFaq {
  question: string;
  answer: string;
}

export interface SupportCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  contactTitle: string;
  contactBody: string;
  contactEmail: string;
  issuesTitle: string;
  issuesBody: string;
  issuesCta: string;
  faqTitle: string;
  faq: SupportFaq[];
  resourcesTitle: string;
  links: {
    privacy: string;
    releases: string;
    repo: string;
  };
}

const supportEn: SupportCopy = {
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

const supportZh: SupportCopy = {
  metaTitle: '支持 — Peno',
  metaDescription:
    '通过 hi@peno.app 联系 Peno 团队，在 GitHub 反馈问题，并查看常见问题的快速解答。',
  eyebrow: '支持',
  title: '我们能帮你什么？',
  intro:
    '有问题、建议或遇到故障？可以通过邮件联系我们，或在 GitHub 提交 issue。也可以先看看下面的常见解答。',
  contactTitle: '发送邮件',
  contactBody: '隐私、账单、App Store 或一般问题，请发送邮件至',
  contactEmail: 'hi@peno.app',
  issuesTitle: '反馈问题或功能建议',
  issuesBody:
    '在 GitHub 提交 issue。附上 Peno 版本、系统版本和复现步骤，能帮助我们更快定位问题。',
  issuesCta: '在 GitHub 提交 issue',
  faqTitle: '常见问题',
  faq: [
    {
      question: 'Peno 支持哪些平台？',
      answer:
        'Peno 提供原生 macOS 桌面应用、用于远程控制的 Android 应用，以及正在 TestFlight 公测的 iOS 应用。最新桌面版本请查看首页的下载菜单。',
    },
    {
      question: 'Peno 找不到我的智能体怎么办？',
      answer:
        '请先在终端安装并登录对应的智能体（例如 claude 或 codex），然后打开 Peno 的「设置 → 智能体」，点击「重新扫描」。',
    },
    {
      question: '手机无法连接怎么办？',
      answer:
        '确认你的 Mac 保持唤醒，并在设置中开启「远程连接」，然后用二维码重新配对。如果本地网络受限，可以尝试其他连接线路。只有会在执行工具前请求确认的会话，才能从手机端控制。',
    },
    {
      question: '如何更新 Peno？',
      answer: 'Peno 会自动检查更新。你也可以从 GitHub Releases 下载最新版本。',
    },
    {
      question: '我的代码会被上传到 Peno 吗？',
      answer: '不会。项目、对话、会话与凭据都保存在你的设备上。详情请查看隐私政策。',
    },
  ],
  resourcesTitle: '相关链接',
  links: {
    privacy: '隐私政策',
    releases: 'GitHub Releases',
    repo: 'GitHub 仓库',
  },
};

const supportJa: SupportCopy = {
  metaTitle: 'サポート — Peno',
  metaDescription:
    'hi@peno.app へのメール、GitHub での Issue、よくある質問で Peno のサポート情報をご案内します。',
  eyebrow: 'サポート',
  title: 'どのようなご用件でしょうか？',
  intro:
    'ご質問、ご意見、不具合などは、メールまたは GitHub の Issue でお知らせください。よくある質問も下にまとめています。',
  contactTitle: 'メールで問い合わせる',
  contactBody: 'プライバシー、お支払い、App Store、その他のご質問は、次のメールアドレスまでお送りください：',
  contactEmail: 'hi@peno.app',
  issuesTitle: '不具合の報告・機能のリクエスト',
  issuesBody:
    'GitHub で Issue を作成してください。Peno のバージョン、OS のバージョン、再現手順を添えていただくと、原因の特定がスムーズになります。',
  issuesCta: 'GitHub で Issue を作成',
  faqTitle: 'よくある質問',
  faq: [
    {
      question: 'Peno はどのプラットフォームに対応していますか？',
      answer:
        'Peno は macOS 向けのネイティブデスクトップアプリと、リモート操作用の Android アプリを提供しています。iOS アプリは TestFlight でベータ公開中です。最新のデスクトップ版はホームページのダウンロードメニューでご確認ください。',
    },
    {
      question: 'エージェントが見つかりません。どうすればよいですか？',
      answer:
        'まずターミナルでエージェントをインストールしてログインしてください（例：claude、codex）。その後、Peno の「設定 → エージェント」で「再スキャン」をクリックします。',
    },
    {
      question: 'スマートフォンが接続できません。',
      answer:
        'Mac がスリープしていないこと、設定で「リモート接続」が有効になっていることを確認し、QR コードで再度ペアリングしてください。ローカルネットワークが制限されている場合は、別の接続ルートをお試しください。スマートフォンから操作できるのは、ツール実行前に確認を求めるセッションのみです。',
    },
    {
      question: 'Peno のアップデート方法は？',
      answer:
        'Peno は自動的にアップデートを確認します。GitHub Releases から最新版をダウンロードすることもできます。',
    },
    {
      question: 'コードが Peno にアップロードされることはありますか？',
      answer:
        'いいえ。プロジェクト、チャット、セッション、認証情報はお使いのデバイスに保存されます。詳しくはプライバシーポリシーをご覧ください。',
    },
  ],
  resourcesTitle: '関連リンク',
  links: {
    privacy: 'プライバシーポリシー',
    releases: 'GitHub Releases',
    repo: 'GitHub リポジトリ',
  },
};

export const supportCopy: Record<Locale, SupportCopy> = {
  en: supportEn,
  zh: supportZh,
  ja: supportJa,
};
