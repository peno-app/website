import type { Locale } from './i18n';

export const privacyPaths: Record<Locale, string> = {
  en: '/privacy/',
  zh: '/zh/privacy/',
  ja: '/ja/privacy/',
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
  backHome: string;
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
  contactBody: 'Questions about privacy? Open an issue in our GitHub repository:',
  contactLinkLabel: 'github.com/peno-app/peno/issues',
  backHome: 'Back to home',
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
  contactBody: '如有隐私相关问题，欢迎在 GitHub 仓库提交 issue：',
  contactLinkLabel: 'github.com/peno-app/peno/issues',
  backHome: '返回首页',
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
  contactBody: 'プライバシーに関するご質問は、GitHub リポジトリの Issue でお知らせください：',
  contactLinkLabel: 'github.com/peno-app/peno/issues',
  backHome: 'ホームに戻る',
};

export const privacyCopy: Record<Locale, PrivacyCopy> = { en, zh, ja };
