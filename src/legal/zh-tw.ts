import type { PrivacyCopy, SupportCopy } from '../legal';

export const privacyZhTw: PrivacyCopy = {
  metaTitle: '隱私權政策 — Peno',
  metaDescription:
    'Peno 如何處理你的資料：專案、對話與工作階段都保存在你的裝置上。無須帳號、不追蹤、不收集程式碼。',
  eyebrow: '法律條款',
  title: '隱私權政策',
  updated: '最後更新：2026 年 12 月 28 日',
  intro:
    'Peno 是一個本地 AI 程式設計工作區。本政策以淺顯的語言說明：使用 Peno 應用程式與本網站時會涉及哪些資料。',
  summaryTitle: '簡要說明',
  summary: [
    '無須註冊 Peno 帳號。',
    '專案、對話、工作階段與憑證都保存在你的裝置上。',
    '我們不會收集、出售或分享你的個人資料。',
  ],
  sections: [
    {
      heading: '裝置上的資料',
      paragraphs: [
        '專案、工作階段、草稿、核准記錄、設定以及代理憑證都儲存在你的裝置本機，不會上傳到 Peno。',
        '當你使用 Claude Code、Codex、Pi 等第三方代理時，這些服務會依其自身的條款與隱私權政策處理你的請求。',
      ],
    },
    {
      heading: '手機遠端控制',
      paragraphs: [
        '配對會透過 QR 碼建立端對端加密連線。提示詞、工作階段內容與核准資訊會在你的裝置之間加密傳輸。若使用官方中繼服務，它只轉送加密流量，不會儲存或讀取工作階段內容。',
        '只有你核准配對的裝置才能連線，要分享哪些工作階段由你決定。你可以隨時在設定中取消配對。',
      ],
    },
    {
      heading: '網路請求',
      paragraphs: [
        '應用程式會從 GitHub Releases 檢查並下載更新，並使用儲存在本機的憑證，向已登入的代理服務商取得方案用量。這些請求只會送往對應的服務。',
      ],
    },
    {
      heading: '本網站',
      paragraphs: [
        '本網站沒有帳號、廣告或追蹤 Cookie。我們的託管服務商 Cloudflare 可能會處理標準技術日誌（例如 IP 位址、瀏覽器類型與時間戳記），用於提供並保護網站服務。下載連結指向 GitHub。',
      ],
    },
    {
      heading: '政策變更',
      paragraphs: ['如果本政策變更，我們會在本頁面發布更新後的版本並註明日期。'],
    },
  ],
  contactTitle: '聯絡我們',
  contactBody: '有隱私權相關問題嗎？請寄信至',
  contactLinkLabel: 'hi@peno.app',
  helpText: '需要應用程式方面的協助嗎？前往',
  helpCta: '支援',
};

export const supportZhTw: SupportCopy = {
  metaTitle: '支援 — Peno',
  metaDescription:
    '透過 hi@peno.app 聯絡 Peno 團隊、在 GitHub 回報問題，並查看常見問題的快速解答。',
  eyebrow: '支援',
  title: '我們能幫你什麼？',
  intro:
    '有問題、建議或遇到故障嗎？可以透過電子郵件聯絡我們，或在 GitHub 提交 issue。也可以先看看下方的常見解答。',
  contactTitle: '寄送電子郵件',
  contactBody: '隱私權、帳務、App Store 或一般問題，請寄信至',
  contactEmail: 'hi@peno.app',
  issuesTitle: '回報問題或提出功能建議',
  issuesBody:
    '在 GitHub 提交 issue。附上 Peno 版本、系統版本與重現步驟，能幫助我們更快找到問題。',
  issuesCta: '在 GitHub 提交 issue',
  faqTitle: '常見問題',
  faq: [
    {
      question: 'Peno 支援哪些平台？',
      answer:
        'Peno 提供原生 macOS 桌面應用程式、用於遠端控制的行動版 Android 應用程式，以及正在 TestFlight 公測的 iOS 應用程式。最新桌面版本請查看首頁的下載選單。',
    },
    {
      question: 'Peno 找不到我的代理怎麼辦？',
      answer:
        '請先在終端機安裝並登入對應的代理（例如 claude 或 codex），然後開啟 Peno 的「設定 → 代理」，點擊「重新掃描」。',
    },
    {
      question: '手機無法連線怎麼辦？',
      answer:
        '確認你的 Mac 保持喚醒，並在設定中開啟「遠端連線」，再用 QR 碼重新配對。如果區域網路受限，可以嘗試其他連線路徑。只有會在執行工具前請求確認的工作階段，才能從手機端控制。',
    },
    {
      question: '如何更新 Peno？',
      answer: 'Peno 會自動檢查更新。你也可以從 GitHub Releases 下載最新版本。',
    },
    {
      question: '我的程式碼會被上傳到 Peno 嗎？',
      answer: '不會。專案、對話、工作階段與憑證都保存在你的裝置上。詳情請查看隱私權政策。',
    },
  ],
  resourcesTitle: '相關連結',
  links: {
    privacy: '隱私權政策',
    releases: 'GitHub Releases',
    repo: 'GitHub 倉庫',
  },
};
