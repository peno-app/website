import type { PrivacyCopy, SupportCopy } from '../legal';

export const privacyZh: PrivacyCopy = {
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


export const supportZh: SupportCopy = {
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

