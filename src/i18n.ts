export const locales = ['en', 'zh', 'ja'] as const;
export type Locale = (typeof locales)[number];

export const localeInfo: Record<
  Locale,
  { label: string; short: string; htmlLang: string; ogLocale: string; path: string }
> = {
  en: { label: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US', path: '/' },
  zh: { label: '简体中文', short: '中文', htmlLang: 'zh-CN', ogLocale: 'zh_CN', path: '/zh/' },
  ja: { label: '日本語', short: '日本語', htmlLang: 'ja', ogLocale: 'ja_JP', path: '/ja/' },
};

const en = {
  meta: {
    title: 'Peno — All your AI coding agents, one app',
    description:
      'Peno brings Claude Code, Codex, Pi and more into one native macOS app. Keep sessions running after you close the window and continue from your phone.',
    image: '/og.png',
    imageAlt: 'Peno — All your AI coding agents. One native workspace.',
  },
  nav: {
    links: [
      { href: '#why', label: 'Why Peno' },
      { href: '#features', label: 'Features' },
      { href: '#privacy', label: 'Privacy' },
      { href: '#mobile', label: 'Mobile' },
    ],
    primaryLabel: 'Primary',
    mobileLabel: 'Mobile',
    footerLabel: 'Footer',
    githubAria: 'Peno on GitHub',
    github: 'GitHub',
    download: 'Download',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageLabel: 'Language',
    homeLabel: 'Peno — home',
    backHome: 'Back to home',
  },
  hero: {
    pill: 'AI coding workspace · macOS',
    title1: 'All your agents.',
    title2: 'One native workspace.',
    lead: 'Peno brings Claude Code, Codex, Pi and seven more AI coding agents into one beautiful macOS app. Chat, approve changes and keep every session running — with the plans you already use.',
    macos: 'Download for macOS',
    desktopMenuLabel: 'Choose desktop platform',
    desktopDownloads: 'Desktop downloads',
    macArmTitle: 'macOS · Apple Silicon',
    macArmSub: 'M1, M2, M3, M4 · arm64',
    macArmTag: 'Apple Silicon',
    macIntelTitle: 'macOS · Intel',
    macIntelSub: 'x86_64',
    macIntelTag: 'Intel',
    winTitle: 'Windows',
    winSub: 'x64',
    winTag: 'x64',
    windows: 'Download for Windows',
    currentDevice: 'This device',
    android: 'Download for Android',
    ios: 'Join iOS beta',
    beta: 'TestFlight',
    explore: "See what's inside",
    meta: ['Native macOS app', 'Use your existing plans', 'Private by design'],
    agentsLabel: 'Works with the agents you already use',
  },
  showcase: {
    boardMeta: 'Desktop + Mobile / 02',
    appearanceLabel: 'Preview appearance',
    light: 'Light',
    dark: 'Dark',
    tabsLabel: 'Product screens',
    panelLabel: 'Selected product screen',
    screens: [
      {
        id: 'sessions',
        mobile: 'chat',
        board: 'Sessions',
        label: 'Sessions',
        caption:
          'Follow live replies, file edits and test results in one calm conversation — with token and context counts in reach.',
        desktopAlt:
          'Peno desktop app showing a Claude Code session with a file diff and passing test results',
        phoneAlt: 'Peno on a phone showing the same Claude Code session',
      },
      {
        id: 'approval',
        mobile: 'approval',
        board: 'Approval',
        label: 'Approval',
        caption:
          'Review the exact command before it runs, then allow once, allow for the session or deny.',
        desktopAlt:
          'Peno asking for approval before running a test command, with deny and allow options',
        phoneAlt: 'Peno on a phone asking for approval to run a test command',
      },
      {
        id: 'usage',
        mobile: 'usage',
        board: 'Usage',
        label: 'Usage',
        caption:
          'Plan limits for every signed-in agent in one place, refreshed in place without losing the last values.',
        desktopAlt:
          'Peno plan usage screen showing limits for Claude Code, Codex, Qoder and DeepSeek Harness',
        phoneAlt: 'Peno on a phone showing plan usage details',
      },
      {
        id: 'agents',
        mobile: 'agents',
        board: 'Agents',
        label: 'Agents',
        caption:
          'Peno finds the agents installed on your Mac. Pick a default agent and model for new sessions.',
        desktopAlt:
          'Peno local agents settings with detected agents, default agent and default model pickers',
        phoneAlt: 'Peno on a phone choosing an agent for a new session',
      },
      {
        id: 'remote',
        mobile: 'remote',
        board: 'Remote',
        label: 'Remote',
        caption:
          'Share a session with your phone, choose a connection route and approve or prompt from anywhere.',
        desktopAlt:
          'Peno remote connection settings with share sessions, connection route and LAN access controls',
        phoneAlt: 'Peno on a phone showing paired computers and approval notifications',
      },
    ],
  },
  pillars: {
    eyebrow: 'Why Peno',
    headingPre: 'Built for the way you ',
    headingEm: 'already',
    headingPost: ' work.',
    lead: 'No new account, no credit card, no switching costs. Peno fits around the tools, folders and plans you already use.',
    items: [
      {
        num: '01',
        title: 'Use the agents you already have.',
        copy: 'Claude Code, Codex, Pi and more — keep the subscriptions and project folders you already use. Peno never routes your work through a cloud agent.',
      },
      {
        num: '02',
        title: 'Close the window. Keep the session.',
        copy: 'Start a long task and shut the window. Peno keeps your session running in the background, so the work is ready the moment you come back.',
      },
      {
        num: '03',
        title: 'Leave the desk.',
        copy: 'Pair your phone once to follow live sessions, send prompts or photos, and approve changes from wherever you are.',
      },
    ],
    notes: {
      cli: 'Your Mac · your plans',
      stay: 'Window closed · work continues',
      phone: 'Works on Wi-Fi or anywhere',
    },
  },
  features: {
    eyebrow: 'The workspace',
    headingPre: 'Everything a session ',
    headingEm: 'needs.',
    lead: 'A complete workspace around every agent — no browser tabs, no copy-paste, no lost context.',
    cards: {
      chat: {
        title: 'Chat that keeps up',
        copy: 'Watch replies stream in with formatted code blocks, copy buttons, thinking steps, collapsible tool calls, and live token, speed and context indicators.',
      },
      approval: {
        title: 'Approvals in reach',
        copy: 'Allow once, allow for the session, or decline. Stopping a task dismisses anything still waiting.',
      },
      composer: {
        title: 'Composer built for flow',
        copy: 'Per-session drafts, attachments via picker, drop or paste, {at} file mentions, and {slash} commands from your own setup.',
      },
      workspaces: {
        title: 'Workspaces, organised',
        copy: 'Open folders from your Mac, search and organize them, give each an icon, and see which sessions are running or need you at a glance.',
      },
      sessions: {
        title: 'Sessions that stay yours',
        copy: "Give sessions clear titles, pin or archive them, and resume any conversation straight from your agent's history.",
      },
    },
    approval: {
      question: 'Allow Claude Code to run this command?',
      deny: 'Deny',
      session: 'Allow for session',
      once: 'Allow once',
      reset: 'Reset',
      messages: {
        once: 'Approved once — pnpm test --filter search is running.',
        session: 'Approved for this session — matching commands run without asking.',
        deny: 'Denied — the command was not run.',
      },
    },
    alsoLabel: 'Also included',
    also: [
      'Ten AI agents in one picker',
      'Default agent and model',
      'Switch models or effort mid-session',
      'Themes and language — English / 简体中文 / 日本語',
      'Verified in-app updates',
    ],
  },
  privacy: {
    eyebrow: 'Private by design',
    headingPre: 'Your code stays ',
    headingEm: 'yours.',
    lead: "Peno works on your Mac with the accounts and plans you already have. There's no Peno account, no cloud workspace and no middleman between you and your agents.",
    macLabel: 'On your Mac',
    phoneLabel: 'On your phone',
    macItems: [
      { title: 'Your folders', copy: 'Projects open in place, right on your disk.' },
      { title: 'Your agents', copy: 'Claude Code · Codex · Pi · Qoder · more' },
      { title: 'Your sessions', copy: 'Chats, drafts and approvals stay with you.' },
    ],
    hotTag: 'YOUR PLANS',
    remote: { title: 'Private remote control', copy: 'Watch, prompt and approve on the go.' },
    points: ['End-to-end encrypted', 'Pair once with a QR code', 'Share only the sessions you choose'],
    badge: 'No account needed',
    footer: ['Your Mac, not our cloud', 'No sign-up', 'No token markup'],
    specs: [
      {
        icon: 'folder',
        title: 'Your folders, in place',
        copy: 'Projects open straight from your Mac. Nothing is copied into the cloud and nothing is uploaded to a hosted AI service.',
      },
      {
        icon: 'shield',
        title: 'No account, no markup',
        copy: "Keep the subscription you already pay for. Peno doesn't resell tokens, add usage fees or lock features behind a plan.",
      },
      {
        icon: 'zap',
        title: 'Native, not a browser tab',
        copy: 'Peno is built specifically for macOS — quick to open, light on memory and at home on your desktop.',
      },
    ],
  },
  mobile: {
    eyebrow: 'On the go',
    headingLead: 'Leave the desk. ',
    headingEm: 'Keep the session.',
    lead: 'Pair your phone once and keep working from anywhere — watch replies come in, send prompts and approve changes on the go.',
    bullets: [
      {
        title: 'Pair once with a QR code',
        copy: 'Open Peno on your phone, scan the code on your Mac, and confirm the matching number on both screens.',
      },
      {
        title: 'Watch replies stream in',
        copy: 'Follow the conversation live, expand thinking and tool details, and catch up on earlier messages.',
      },
      {
        title: 'Prompt, queue, attach',
        copy: 'Send a prompt as you think of one — up to eight can wait while the agent is busy — and attach photos or files up to 10 MB each.',
      },
      {
        title: 'Approve on the go',
        copy: 'Say yes or no to tool calls, stop a task, switch models where available, and move between your desktops without going back to your desk.',
      },
    ],
    note: 'For safety, phone prompts only reach sessions that ask before running tools; full-access sessions stay desktop-only. Your Mac needs to be awake while remote control is on.',
    tabsLabel: 'Phone screens',
    screens: [
      {
        id: 'chat',
        label: 'Chat',
        caption: 'Follow replies as they stream in, expand steps and catch up on earlier messages.',
        alt: 'Peno on a phone showing a Claude Code conversation with a file diff and test results',
      },
      {
        id: 'approval',
        label: 'Approval',
        caption: 'Review the command, then allow once, allow for the session or deny from your phone.',
        alt: 'Peno on a phone asking to allow a command, with deny and allow buttons',
      },
      {
        id: 'connect',
        label: 'Pair',
        caption: 'Scan an invitation on your Mac once — no account, end-to-end encrypted.',
        alt: 'Peno on a phone showing the connect a desktop screen with a scan invitation button',
      },
    ],
    chips: {
      e2eeTitle: 'End-to-end encrypted',
      e2eeSub: 'Pair once with QR',
      lanTitle: 'Wi-Fi or anywhere',
      lanSub: 'Reconnects automatically',
    },
  },
  download: {
    eyebrow: 'Get Peno',
    headingPre: 'Download, open a folder, ',
    headingEm: 'start coding.',
    lead: "Peno is free and open source, with apps for macOS and Android plus an iOS beta on TestFlight. Use an agent you already have — if it's installed and signed in, Peno will find it.",
    steps: [
      {
        title: 'Download Peno',
        copy: "Grab the latest macOS build from GitHub Releases and open the app. There's no account to create and no plan to pick.",
        link: 'Get the latest release',
      },
      {
        title: 'Use your own agent',
        copy: 'Already using Claude Code, Codex, Pi or another supported agent? Sign in as usual — Peno picks it up and lets you choose a default, switch models or change effort any time.',
      },
      {
        title: 'Open a folder and go',
        copy: 'Choose a project folder, start a session and ask for what you need. Close the window whenever you like — your session keeps running until you come back.',
      },
    ],
    card: {
      subtitle: 'Free download · macOS, Android & iOS beta',
      list: [
        'An agent you already use, signed in',
        'No account or subscription to Peno',
        'Your projects stay right where they are',
      ],
      macos: 'Download for macOS',
      android: 'Download for Android',
      ios: 'Join iOS beta',
      beta: 'TestFlight',
      note: 'Downloads come from GitHub Releases. New versions are verified before they install.',
      source: 'Open source on GitHub',
    },
    roadsLabel: "What's next",
    roads: [
      'Built-in terminal',
      'Diff review',
      'Multi-agent workflows',
      'MCP management',
      'Parallel git worktrees',
      'Windows & Linux support',
    ],
  },
  footer: {
    description:
      'A local AI coding workspace for macOS. Bring your own agents and pick up where you left off — at your desk or on your phone.',
    productLabel: 'Product',
    links: {
      why: 'Why Peno',
      features: 'Features',
      privacy: 'Privacy',
      privacyPolicy: 'Privacy Policy',
      support: 'Support',
      mobile: 'Mobile',
      download: 'Download',
      android: 'Android APK',
      ios: 'iOS TestFlight',
      github: 'GitHub',
    },
    agentsLabel: 'Supported agents',
    copyright: '© 2026 Peno. Private by design.',
    langs: 'macOS · English / 简体中文 / 日本語',
  },
};

export type Dictionary = typeof en;

const zh: Dictionary = {
  meta: {
    title: 'Peno — 所有 AI 编程智能体，一个应用',
    description:
      'Peno 将 Claude Code、Codex、Pi 等智能体汇聚到一个优雅的 macOS 应用中。关闭窗口后会话继续运行，还能在手机上随时接着处理。',
    image: '/og-zh.png',
    imageAlt: 'Peno — 所有 AI 编程智能体，一个原生工作区',
  },
  nav: {
    links: [
      { href: '#why', label: '为什么选 Peno' },
      { href: '#features', label: '功能' },
      { href: '#privacy', label: '隐私' },
      { href: '#mobile', label: '手机端' },
    ],
    primaryLabel: '主导航',
    mobileLabel: '移动端导航',
    footerLabel: '页脚导航',
    githubAria: '在 GitHub 上查看 Peno',
    github: 'GitHub',
    download: '下载',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    languageLabel: '语言',
    homeLabel: 'Peno — 首页',
    backHome: '返回首页',
  },
  hero: {
    pill: 'AI 编程工作区 · macOS',
    title1: '所有智能体',
    title2: '一个原生工作区',
    lead: 'Peno 将 Claude Code、Codex、Pi 等十款 AI 编程智能体汇聚到一个优雅的 macOS 应用中。直接聊天、审批改动，让每个会话持续运行——继续使用你已有的订阅。',
    macos: '下载 macOS 版',
    desktopMenuLabel: '选择桌面平台',
    desktopDownloads: '桌面端下载',
    macArmTitle: 'macOS · Apple 芯片',
    macArmSub: 'M1 / M2 / M3 / M4 · arm64',
    macArmTag: 'Apple 芯片',
    macIntelTitle: 'macOS · Intel',
    macIntelSub: 'x86_64',
    macIntelTag: 'Intel',
    winTitle: 'Windows',
    winSub: 'x64',
    winTag: 'x64',
    windows: '下载 Windows 版',
    currentDevice: '当前设备',
    android: '下载 Android 版',
    ios: '加入 iOS 测试版',
    beta: 'TestFlight',
    explore: '看看里面有什么',
    meta: ['原生 macOS 应用', '使用你已有的订阅', '隐私优先'],
    agentsLabel: '支持你已经在用的智能体',
  },
  showcase: {
    boardMeta: '桌面端 + 手机端 / 02',
    appearanceLabel: '预览外观',
    light: '浅色',
    dark: '深色',
    tabsLabel: '产品界面',
    panelLabel: '当前选中的产品界面',
    screens: [
      {
        id: 'sessions',
        mobile: 'chat',
        board: '会话',
        label: '会话',
        caption:
          '在一个安静的对话里跟进实时回复、文件修改和测试结果，token 与上下文用量一目了然。',
        desktopAlt: 'Peno 桌面应用展示 Claude Code 会话，包含文件差异与通过的测试结果',
        phoneAlt: 'Peno 手机端展示同一个 Claude Code 会话',
      },
      {
        id: 'approval',
        mobile: 'approval',
        board: '审批',
        label: '审批',
        caption: '命令执行前先核对具体内容，然后选择允许一次、本会话允许或拒绝。',
        desktopAlt: 'Peno 在运行测试命令前请求审批，提供拒绝与允许选项',
        phoneAlt: 'Peno 手机端请求审批以运行测试命令',
      },
      {
        id: 'usage',
        mobile: 'usage',
        board: '用量',
        label: '用量',
        caption: '在一个地方查看每个已登录智能体的套餐额度，原地刷新且保留上次数值。',
        desktopAlt:
          'Peno 套餐用量页面，显示 Claude Code、Codex、Qoder 和 DeepSeek Harness 的额度',
        phoneAlt: 'Peno 手机端显示套餐用量详情',
      },
      {
        id: 'agents',
        mobile: 'agents',
        board: '智能体',
        label: '智能体',
        caption: 'Peno 会自动发现 Mac 上已安装的智能体。为新会话选择默认智能体和模型。',
        desktopAlt:
          'Peno 本地智能体设置，包含已检测到的智能体以及默认智能体和默认模型选择器',
        phoneAlt: 'Peno 手机端为新会话选择智能体',
      },
      {
        id: 'remote',
        mobile: 'remote',
        board: '远程',
        label: '远程',
        caption: '将会话分享到手机，选择连接线路，随时随地进行审批或发送提示词。',
        desktopAlt: 'Peno 远程连接设置，包含共享会话、连接线路和局域网访问控制',
        phoneAlt: 'Peno 手机端显示已配对的电脑与审批通知',
      },
    ],
  },
  pillars: {
    eyebrow: '为什么选 Peno',
    headingPre: '为你',
    headingEm: '现有',
    headingPost: '的工作方式而建',
    lead: '无需注册新账号、无需绑定信用卡、没有迁移成本。Peno 围绕你已经在用的工具、文件夹和订阅展开。',
    items: [
      {
        num: '01',
        title: '继续用你已有的智能体',
        copy: 'Claude Code、Codex、Pi 等等——保留你正在使用的订阅和项目文件夹。Peno 绝不会把你的工作转到云端智能体上。',
      },
      {
        num: '02',
        title: '关掉窗口，会话继续',
        copy: '开始一个长任务后直接关掉窗口。Peno 会在后台让会话持续运行，等你回来时工作已经就绪。',
      },
      {
        num: '03',
        title: '离开电脑也能继续',
        copy: '手机配对一次，就能随时跟进实时会话、发送提示词或照片，并在任何地方审批改动。',
      },
    ],
    notes: {
      cli: '你的 Mac · 你的订阅',
      stay: '窗口已关闭 · 工作继续',
      phone: 'Wi-Fi 或任意网络均可',
    },
  },
  features: {
    eyebrow: '工作区',
    headingPre: '一个会话所需的',
    headingEm: '全部',
    lead: '围绕每个智能体的完整工作区——无需浏览器标签页，无需复制粘贴，上下文不丢失。',
    cards: {
      chat: {
        title: '跟得上的聊天体验',
        copy: '实时查看回复流，支持格式化代码块、复制按钮、思考步骤、可折叠工具调用，以及 token、速度和上下文的实时指标。',
      },
      approval: {
        title: '触手可及的审批',
        copy: '允许一次、本会话允许，或拒绝。停止任务时，所有等待中的审批会自动关闭。',
      },
      composer: {
        title: '为流畅而生的输入框',
        copy: '每个会话独立草稿，支持选择器、拖放或粘贴添加附件，用 {at} 提及文件，用 {slash} 调用你本地配置的命令。',
      },
      workspaces: {
        title: '井井有条的工作区',
        copy: '直接从 Mac 打开文件夹，搜索和整理它们，为每个工作区设置图标，并一眼看出哪些会话正在运行或等待你处理。',
      },
      sessions: {
        title: '始终属于你的会话',
        copy: '为会话起清晰的标题，置顶或归档，并直接从智能体的历史记录中恢复任何对话。',
      },
    },
    approval: {
      question: '允许 Claude Code 运行此命令吗？',
      deny: '拒绝',
      session: '本会话允许',
      once: '允许一次',
      reset: '重置',
      messages: {
        once: '已允许一次——正在运行 pnpm test --filter search。',
        session: '已为本会话允许——匹配的命令将直接运行，不再询问。',
        deny: '已拒绝——命令未运行。',
      },
    },
    alsoLabel: '还包括',
    also: [
      '十款 AI 智能体，一个选择器',
      '默认智能体与模型',
      '会话中随时切换模型或推理强度',
      '主题与语言 — English / 简体中文 / 日本語',
      '经过验证的应用内更新',
    ],
  },
  privacy: {
    eyebrow: '隐私优先',
    headingPre: '你的代码始终',
    headingEm: '属于你',
    lead: 'Peno 直接运行在你的 Mac 上，使用你已有的账号和订阅。没有 Peno 账号，没有云端工作区，也没有横在你和智能体之间的中间商。',
    macLabel: '在你的 Mac 上',
    phoneLabel: '在你的手机上',
    macItems: [
      { title: '你的文件夹', copy: '项目就在本地打开，文件留在你的磁盘上。' },
      { title: '你的智能体', copy: 'Claude Code · Codex · Pi · Qoder · 更多' },
      { title: '你的会话', copy: '对话、草稿与审批始终由你掌控。' },
    ],
    hotTag: '你的订阅',
    remote: { title: '私密远程控制', copy: '随时随地查看、发送提示词并审批。' },
    points: ['端到端加密', '扫码一次即可配对', '只共享你选择的会话'],
    badge: '无需账号',
    footer: ['用你的 Mac，而不是我们的云', '无需注册', '不赚 token 差价'],
    specs: [
      {
        icon: 'folder',
        title: '你的文件夹，原地使用',
        copy: '项目直接从 Mac 打开，不会复制到云端，也不会上传到托管的 AI 服务。',
      },
      {
        icon: 'shield',
        title: '无需账号，不赚差价',
        copy: '继续使用你已付费的订阅。Peno 不转售 token、不收取用量费，也不会把功能锁在付费套餐后面。',
      },
      {
        icon: 'zap',
        title: '原生应用，不是浏览器标签页',
        copy: 'Peno 专为 macOS 打造——打开迅速、占用内存低，与你的桌面融为一体。',
      },
    ],
  },
  mobile: {
    eyebrow: '随时随地',
    headingLead: '离开桌面，',
    headingEm: '会话继续',
    lead: '手机配对一次，就能在任何地方继续工作——实时查看回复、发送提示词、随时审批改动。',
    bullets: [
      {
        title: '扫码一次即可配对',
        copy: '在手机上打开 Peno，扫描 Mac 上的二维码，并在两块屏幕上确认相同的数字。',
      },
      {
        title: '实时查看回复',
        copy: '像看直播一样跟进对话，展开思考过程和工具详情，也能回看更早的消息。',
      },
      {
        title: '发送、排队、添加附件',
        copy: '灵感来了就发送提示词——智能体忙碌时最多可排队八条——还可附加照片或文件，每个最大 10 MB。',
      },
      {
        title: '随时随地审批',
        copy: '对工具调用说“可以”或“不可以”，停止任务，在支持时切换模型，还能在多台电脑之间切换，而不用回到桌前。',
      },
    ],
    note: '为安全起见，手机端发送的提示词只会触达那些在执行工具前会请求确认的会话；完全访问模式的会话仅限桌面端操作。远程控制开启时，你的 Mac 需要保持唤醒。',
    tabsLabel: '手机界面',
    screens: [
      {
        id: 'chat',
        label: '对话',
        caption: '实时跟进回复，展开执行步骤，回看更早的消息。',
        alt: 'Peno 手机端显示 Claude Code 对话、文件差异与测试结果',
      },
      {
        id: 'approval',
        label: '审批',
        caption: '先核对命令，再在手机上选择允许一次、本会话允许或拒绝。',
        alt: 'Peno 手机端请求允许运行命令，提供拒绝和允许按钮',
      },
      {
        id: 'connect',
        label: '配对',
        caption: '在 Mac 上扫描一次邀请即可——无需账号，端到端加密。',
        alt: 'Peno 手机端显示连接桌面页面与扫描邀请按钮',
      },
    ],
    chips: {
      e2eeTitle: '端到端加密',
      e2eeSub: '扫码一次即可配对',
      lanTitle: 'Wi-Fi 或任意网络',
      lanSub: '自动重新连接',
    },
  },
  download: {
    eyebrow: '获取 Peno',
    headingPre: '下载，打开文件夹，',
    headingEm: '开始编码',
    lead: 'Peno 免费且开源，提供 macOS 与 Android 应用，以及 TestFlight 上的 iOS 测试版。使用你已有的智能体——只要安装并登录，Peno 就能找到它。',
    steps: [
      {
        title: '下载 Peno',
        copy: '从 GitHub Releases 获取最新的 macOS 版本并打开应用。无需创建账号，也不用选择套餐。',
        link: '获取最新版本',
      },
      {
        title: '使用你自己的智能体',
        copy: '已经在用 Claude Code、Codex、Pi 或其他受支持的智能体？照常登录即可——Peno 会自动识别，并允许你设置默认项、随时切换模型或推理强度。',
      },
      {
        title: '打开文件夹，开始工作',
        copy: '选择项目文件夹，新建会话并说出你的需求。随时可以关掉窗口——会话会持续运行，直到你回来。',
      },
    ],
    card: {
      subtitle: '免费下载 · macOS、Android 与 iOS 测试版',
      list: ['已登录你正在用的智能体', '无需 Peno 账号或订阅', '项目留在原来的位置'],
      macos: '下载 macOS 版',
      android: '下载 Android 版',
      ios: '加入 iOS 测试版',
      beta: 'TestFlight',
      note: '下载来自 GitHub Releases。新版本会在安装前进行验证。',
      source: '在 GitHub 上开源',
    },
    roadsLabel: '接下来',
    roads: ['内置终端', '差异审查', '多智能体工作流', 'MCP 管理', '并行 git worktree', 'Windows 与 Linux 支持'],
  },
  footer: {
    description: '面向 macOS 的本地 AI 编程工作区。带上你自己的智能体，在桌前或手机上随时接着之前的工作继续。',
    productLabel: '产品',
    links: {
      why: '为什么选 Peno',
      features: '功能',
      privacy: '隐私',
      privacyPolicy: '隐私政策',
      support: '支持',
      mobile: '手机端',
      download: '下载',
      android: 'Android APK',
      ios: 'iOS TestFlight',
      github: 'GitHub',
    },
    agentsLabel: '支持的智能体',
    copyright: '© 2026 Peno. 隐私优先',
    langs: 'macOS · English / 简体中文 / 日本語',
  },
};

const ja: Dictionary = {
  meta: {
    title: 'Peno — すべての AI コーディングエージェントを、ひとつのアプリに',
    description:
      'Peno は Claude Code、Codex、Pi などの AI コーディングエージェントを、美しい macOS アプリひとつにまとめます。ウインドウを閉じてもセッションは動き続け、スマートフォンから続きを操作できます。',
    image: '/og-ja.png',
    imageAlt: 'Peno — すべての AI コーディングエージェントを、ひとつのネイティブワークスペースに。',
  },
  nav: {
    links: [
      { href: '#why', label: 'Peno が選ばれる理由' },
      { href: '#features', label: '機能' },
      { href: '#privacy', label: 'プライバシー' },
      { href: '#mobile', label: 'モバイル' },
    ],
    primaryLabel: 'メインナビゲーション',
    mobileLabel: 'モバイルナビゲーション',
    footerLabel: 'フッターナビゲーション',
    githubAria: 'GitHub で Peno を見る',
    github: 'GitHub',
    download: 'ダウンロード',
    openMenu: 'メニューを開く',
    closeMenu: 'メニューを閉じる',
    languageLabel: '言語',
    homeLabel: 'Peno — ホーム',
    backHome: 'ホームに戻る',
  },
  hero: {
    pill: 'AI コーディングワークスペース · macOS',
    title1: 'すべてのエージェントを。',
    title2: 'ひとつのネイティブ\nワークスペースに。',
    lead: 'Peno は Claude Code、Codex、Pi など 10 種類の AI コーディングエージェントを、美しい macOS アプリひとつにまとめます。チャットで変更を承認し、セッションを動かしたまま——使い慣れたプランをそのまま利用できます。',
    macos: 'macOS 版をダウンロード',
    desktopMenuLabel: 'デスクトップ版を選択',
    desktopDownloads: 'デスクトップ版をダウンロード',
    macArmTitle: 'macOS · Apple シリコン',
    macArmSub: 'M1 / M2 / M3 / M4 · arm64',
    macArmTag: 'Apple シリコン',
    macIntelTitle: 'macOS · Intel',
    macIntelSub: 'x86_64',
    macIntelTag: 'Intel',
    winTitle: 'Windows',
    winSub: 'x64',
    winTag: 'x64',
    windows: 'Windows 版をダウンロード',
    currentDevice: 'このデバイス',
    android: 'Android 版をダウンロード',
    ios: 'iOS ベータに参加',
    beta: 'TestFlight',
    explore: '中身を見てみる',
    meta: ['ネイティブ macOS アプリ', '既存のプランを利用', 'プライバシー第一'],
    agentsLabel: 'お使いのエージェントに対応',
  },
  showcase: {
    boardMeta: 'デスクトップ + モバイル / 02',
    appearanceLabel: 'プレビューの外観',
    light: 'ライト',
    dark: 'ダーク',
    tabsLabel: 'プロダクト画面',
    panelLabel: '選択中のプロダクト画面',
    screens: [
      {
        id: 'sessions',
        mobile: 'chat',
        board: 'セッション',
        label: 'セッション',
        caption:
          'ライブの返信、ファイル編集、テスト結果を落ち着いたひとつの会話で確認。トークン数とコンテキスト使用量もすぐ目に入ります。',
        desktopAlt:
          'Claude Code のセッション、ファイル差分、合格したテスト結果を表示した Peno デスクトップアプリ',
        phoneAlt: '同じ Claude Code セッションを表示した Peno のスマートフォン画面',
      },
      {
        id: 'approval',
        mobile: 'approval',
        board: '承認',
        label: '承認',
        caption: '実行前に正確なコマンドを確認し、1 回許可・セッション中許可・拒否を選択できます。',
        desktopAlt:
          'テストコマンドの実行前に承認を求める Peno の画面。拒否と許可の選択肢を表示',
        phoneAlt: 'テストコマンドの実行許可を求める Peno のスマートフォン画面',
      },
      {
        id: 'usage',
        mobile: 'usage',
        board: '使用量',
        label: '使用量',
        caption:
          'ログイン済みの各エージェントのプラン上限をひとつの場所で。直前の値を保持したまま更新されます。',
        desktopAlt:
          'Claude Code、Codex、Qoder、DeepSeek Harness の上限を表示した Peno のプラン使用量画面',
        phoneAlt: 'プラン使用量の詳細を表示した Peno のスマートフォン画面',
      },
      {
        id: 'agents',
        mobile: 'agents',
        board: 'エージェント',
        label: 'エージェント',
        caption:
          'Peno は Mac にインストールされたエージェントを見つけます。新しいセッション用に既定のエージェントとモデルを選べます。',
        desktopAlt:
          '検出済みエージェントと既定のエージェント・モデルのピッカーを表示した Peno のローカルエージェント設定',
        phoneAlt: '新しいセッションのエージェントを選ぶ Peno のスマートフォン画面',
      },
      {
        id: 'remote',
        mobile: 'remote',
        board: 'リモート',
        label: 'リモート',
        caption:
          'セッションをスマートフォンと共有し、接続ルートを選んで、どこからでも承認やプロンプト送信ができます。',
        desktopAlt:
          'セッション共有、接続ルート、LAN アクセス設定を表示した Peno のリモート接続設定',
        phoneAlt: 'ペアリング済みのコンピュータと承認通知を表示した Peno のスマートフォン画面',
      },
    ],
  },
  pillars: {
    eyebrow: 'Peno が選ばれる理由',
    headingPre: 'いつもの',
    headingEm: '働き方',
    headingPost: 'のために。',
    lead: '新しいアカウントも、クレジットカードも、乗り換えコストも不要。Peno は、すでに使っているツール、フォルダ、プランに寄り添います。',
    items: [
      {
        num: '01',
        title: '使い慣れたエージェントをそのまま。',
        copy: 'Claude Code、Codex、Pi など——すでに契約しているプランとプロジェクトフォルダをそのまま利用できます。Peno が作業をクラウドのエージェントへ送ることはありません。',
      },
      {
        num: '02',
        title: 'ウインドウを閉じても、セッションは続く。',
        copy: '時間のかかるタスクを始めてウインドウを閉じても大丈夫。Peno がバックグラウンドでセッションを動かし続けるので、戻ったときには作業が終わっています。',
      },
      {
        num: '03',
        title: 'デスクを離れても。',
        copy: 'スマートフォンと一度ペアリングすれば、ライブセッションの追跡、プロンプトや写真の送信、変更の承認をどこからでも行えます。',
      },
    ],
    notes: {
      cli: 'あなたの Mac · あなたのプラン',
      stay: 'ウインドウは閉鎖 · 作業は継続',
      phone: 'Wi-Fi でも、外出先でも',
    },
  },
  features: {
    eyebrow: 'ワークスペース',
    headingPre: 'セッションに必要な',
    headingEm: 'すべてを。',
    lead: 'すべてのエージェントを囲む完璧なワークスペース——ブラウザのタブも、コピー＆ペーストも、失われるコンテキストもありません。',
    cards: {
      chat: {
        title: '追随するチャット',
        copy: '返信をストリーム表示し、整形されたコードブロック、コピーボタン、思考ステップ、折りたたみ可能なツール呼び出し、トークン・速度・コンテキストのライブ指標を備えます。',
      },
      approval: {
        title: '手の届く承認',
        copy: '1 回許可、セッション中許可、拒否を選択。タスクを停止すると、待機中の承認はすべて閉じられます。',
      },
      composer: {
        title: '流れに沿うコンポーザー',
        copy: 'セッションごとの下書き、ピッカー・ドラッグ・ペーストでの添付、{at} でファイル参照、{slash} で自分の環境のコマンドを呼び出せます。',
      },
      workspaces: {
        title: '整理されたワークスペース',
        copy: 'Mac のフォルダを直接開き、検索・整理し、アイコンを付けられます。どのセッションが実行中か、あなたの対応待ちかも一目でわかります。',
      },
      sessions: {
        title: '自分のものとして残るセッション',
        copy: 'セッションにわかりやすい名前を付け、ピン留めやアーカイブができ、エージェントの履歴から会話をそのまま再開できます。',
      },
    },
    approval: {
      question: 'Claude Code にこのコマンドの実行を許可しますか？',
      deny: '拒否',
      session: 'セッション中許可',
      once: '1 回許可',
      reset: 'リセット',
      messages: {
        once: '1 回許可しました——pnpm test --filter search を実行中です。',
        session: 'セッション中許可しました——一致するコマンドは確認なしで実行されます。',
        deny: '拒否しました——コマンドは実行されていません。',
      },
    },
    alsoLabel: 'その他にも',
    also: [
      '10 種類の AI エージェントを 1 つのピッカーで',
      '既定のエージェントとモデル',
      'セッション中にモデルや推論強度を切替',
      'テーマと言語 — English / 简体中文 / 日本語',
      '検証済みのアプリ内アップデート',
    ],
  },
  privacy: {
    eyebrow: 'プライバシー第一',
    headingPre: 'あなたのコードは、',
    headingEm: 'あなたのもの。',
    lead: 'Peno は、すでに持っているアカウントとプランで Mac 上で動作します。Peno のアカウントも、クラウドワークスペースも、あなたとエージェントの間の仲介者もありません。',
    macLabel: 'あなたの Mac 上で',
    phoneLabel: 'スマートフォンで',
    macItems: [
      { title: 'あなたのフォルダ', copy: 'プロジェクトはその場で開かれ、ディスク上に残ります。' },
      { title: 'あなたのエージェント', copy: 'Claude Code · Codex · Pi · Qoder · ほか' },
      { title: 'あなたのセッション', copy: 'チャット、下書き、承認はすべて手元に。' },
    ],
    hotTag: 'あなたのプラン',
    remote: { title: 'プライベートなリモート操作', copy: '外出先から確認、プロンプト送信、承認ができます。' },
    points: ['エンドツーエンド暗号化', 'QR コードで一度ペアリング', '選んだセッションだけを共有'],
    badge: 'アカウント不要',
    footer: ['あなたの Mac で、私たちのクラウドではなく', 'サインアップ不要', 'トークンの上乗せなし'],
    specs: [
      {
        icon: 'folder',
        title: 'フォルダはその場所のまま',
        copy: 'プロジェクトは Mac から直接開きます。クラウドへコピーされることも、ホスト型 AI サービスへアップロードされることもありません。',
      },
      {
        icon: 'shield',
        title: 'アカウント不要、上乗せなし',
        copy: 'すでに支払っているプランをそのまま利用。Peno はトークンを転売せず、利用料も上乗せせず、機能をプランの後ろに隠すこともありません。',
      },
      {
        icon: 'zap',
        title: 'ブラウザのタブではなく、ネイティブ',
        copy: 'Peno は macOS のために作られています——起動は素早く、メモリ使用量も軽く、デスクトップに自然になじみます。',
      },
    ],
  },
  mobile: {
    eyebrow: '外出先でも',
    headingLead: 'デスクを離れても、',
    headingEm: 'セッションはそのまま。',
    lead: 'スマートフォンと一度ペアリングすれば、どこからでも作業を続けられます——返信の確認、プロンプトの送信、変更の承認を外出先で。',
    bullets: [
      {
        title: 'QR コードで一度ペアリング',
        copy: 'スマートフォンで Peno を開き、Mac 上のコードをスキャンして、両方の画面に表示される数字が一致することを確認します。',
      },
      {
        title: '返信をストリームで確認',
        copy: '会話をライブで追いかけ、思考やツールの詳細を展開し、以前のメッセージにもさかのぼれます。',
      },
      {
        title: '送信・キュー・添付',
        copy: '思いついたプロンプトをすぐ送信。エージェントが多忙な間は最大 8 件まで待機でき、写真やファイルも各 10 MB まで添付できます。',
      },
      {
        title: '外出先で承認',
        copy: 'ツール呼び出しを許可・拒否し、タスクを停止し、対応している場合はモデルも切り替え。複数のデスクトップを移動してもデスクに戻る必要はありません。',
      },
    ],
    note: '安全のため、スマートフォンからのプロンプトはツール実行前に確認を求めるセッションにのみ届きます。フルアクセスのセッションはデスクトップ専用です。リモート操作の間、Mac はスリープしない状態にしてください。',
    tabsLabel: 'スマートフォン画面',
    screens: [
      {
        id: 'chat',
        label: 'チャット',
        caption: '返信をストリームで追いかけ、ステップを展開し、以前のメッセージも確認できます。',
        alt: 'Claude Code の会話、ファイル差分、テスト結果を表示した Peno のスマートフォン画面',
      },
      {
        id: 'approval',
        label: '承認',
        caption: 'コマンドを確認し、スマートフォンから 1 回許可・セッション中許可・拒否を選べます。',
        alt: 'コマンド実行の許可を求める Peno のスマートフォン画面。拒否と許可ボタンを表示',
      },
      {
        id: 'connect',
        label: 'ペアリング',
        caption: 'Mac の招待を一度スキャンするだけ——アカウント不要、エンドツーエンド暗号化。',
        alt: 'デスクトップ接続画面と招待スキャンボタンを表示した Peno のスマートフォン画面',
      },
    ],
    chips: {
      e2eeTitle: 'エンドツーエンド暗号化',
      e2eeSub: 'QR で一度ペアリング',
      lanTitle: 'Wi-Fi でも、外出先でも',
      lanSub: '自動的に再接続',
    },
  },
  download: {
    eyebrow: 'Peno を入手',
    headingPre: 'ダウンロードして、\nフォルダを開いて、\n',
    headingEm: 'コーディング開始。',
    lead: 'Peno は無料のオープンソースで、macOS 版と Android 版、さらに TestFlight で iOS ベータ版を提供しています。使い慣れたエージェントをそのまま——インストールしてログイン済みなら、Peno が見つけます。',
    steps: [
      {
        title: 'Peno をダウンロード',
        copy: 'GitHub Releases から最新の macOS ビルドを入手してアプリを開きます。アカウント作成もプラン選択も不要です。',
        link: '最新リリースを入手',
      },
      {
        title: '自分のエージェントを使う',
        copy: 'Claude Code、Codex、Pi などの対応エージェントをすでに使っていますか？いつもどおりログインするだけ——Peno が検出し、既定の設定やモデル・推論強度の切り替えができます。',
      },
      {
        title: 'フォルダを開いて開始',
        copy: 'プロジェクトフォルダを選び、セッションを開始して必要なことを伝えます。ウインドウはいつ閉じても大丈夫——セッションは戻るまで動き続けます。',
      },
    ],
    card: {
      subtitle: '無料ダウンロード · macOS・Android・iOS ベータ',
      list: [
        '使い慣れたエージェントにログイン済み',
        'Peno のアカウントやサブスクリプション不要',
        'プロジェクトは今の場所のまま',
      ],
      macos: 'macOS 版をダウンロード',
      android: 'Android 版をダウンロード',
      ios: 'iOS ベータに参加',
      beta: 'TestFlight',
      note: 'ダウンロードは GitHub Releases から。新しいバージョンはインストール前に検証されます。',
      source: 'GitHub でオープンソース',
    },
    roadsLabel: 'これから',
    roads: [
      '内蔵ターミナル',
      '差分レビュー',
      'マルチエージェントワークフロー',
      'MCP 管理',
      '並列 git worktree',
      'Windows・Linux 対応',
    ],
  },
  footer: {
    description:
      'macOS 向けのローカル AI コーディングワークスペース。使い慣れたエージェントを持ち込み、デスクでもスマートフォンでも続きから再開できます。',
    productLabel: 'プロダクト',
    links: {
      why: 'Peno が選ばれる理由',
      features: '機能',
      privacy: 'プライバシー',
      privacyPolicy: 'プライバシーポリシー',
      support: 'サポート',
      mobile: 'モバイル',
      download: 'ダウンロード',
      android: 'Android APK',
      ios: 'iOS TestFlight',
      github: 'GitHub',
    },
    agentsLabel: '対応エージェント',
    copyright: '© 2026 Peno. プライバシー第一。',
    langs: 'macOS · English / 简体中文 / 日本語',
  },
};

export const dictionaries: Record<Locale, Dictionary> = { en, zh, ja };

export const t = (locale: Locale) => dictionaries[locale];

export const agents = [
  'Claude Code',
  'Codex',
  'Pi',
  'Qoder',
  'CodeBuddy',
  'Antigravity',
  'Command Code',
  'OpenCode',
  'DeepSeek Harness',
  'fx',
];
