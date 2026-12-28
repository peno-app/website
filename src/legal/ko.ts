import type { PrivacyCopy, SupportCopy } from '../legal';

export const privacyKo: PrivacyCopy = {
  metaTitle: '개인정보 처리방침 — Peno',
  metaDescription:
    'Peno가 데이터를 처리하는 방식: 프로젝트, 대화, 세션은 모두 사용자의 기기에 저장됩니다. 계정 없음, 추적 없음, 코드 수집 없음.',
  eyebrow: '법적 정보',
  title: '개인정보 처리방침',
  updated: '최종 업데이트: 2026년 12월 28일',
  intro:
    'Peno는 로컬에서 동작하는 AI 코딩 워크스페이스입니다. 본 방침은 Peno 앱과 이 웹사이트를 사용할 때 어떤 데이터가 다루어지는지 쉬운 말로 설명합니다.',
  summaryTitle: '간단 요약',
  summary: [
    'Peno 계정이 필요 없습니다. 가입도 필요 없습니다.',
    '프로젝트, 대화, 세션, 인증 정보는 사용자의 기기에 저장됩니다.',
    '개인 데이터를 수집, 판매 또는 공유하지 않습니다.',
  ],
  sections: [
    {
      heading: '기기 내 데이터',
      paragraphs: [
        '프로젝트, 세션, 임시 저장, 승인 기록, 설정, 에이전트 인증 정보는 사용자의 기기에 로컬로 저장되며 Peno에 업로드되지 않습니다.',
        'Claude Code, Codex, Pi 등 제3자 에이전트를 사용할 때 해당 서비스는 자체 약관과 개인정보 처리방침에 따라 요청을 처리합니다.',
      ],
    },
    {
      heading: '휴대폰 원격 제어',
      paragraphs: [
        '페어링은 QR 코드와 종단 간 암호화 연결을 사용합니다. 프롬프트, 세션 내용, 승인 정보는 기기 간에 암호화되어 전송됩니다. 공식 릴레이를 사용하는 경우에도 암호화된 트래픽만 전달하며 세션 내용을 저장하거나 읽지 않습니다.',
        '사용자가 승인한 페어링 기기만 연결할 수 있으며, 공유할 세션은 사용자가 선택합니다. 설정에서 언제든 페어링을 해제할 수 있습니다.',
      ],
    },
    {
      heading: '네트워크 요청',
      paragraphs: [
        '앱은 GitHub Releases에서 업데이트를 확인하고 다운로드하며, 로컬에 저장된 인증 정보를 사용해 로그인한 에이전트 제공자에게 요금제 사용량을 요청합니다. 이러한 요청은 해당 서비스로만 전송됩니다.',
      ],
    },
    {
      heading: '이 웹사이트',
      paragraphs: [
        '이 웹사이트는 계정, 광고, 추적 쿠키를 사용하지 않습니다. 호스팅 제공업체(Cloudflare)는 사이트 제공과 보안을 위해 IP 주소, 브라우저 유형, 타임스탬프 같은 표준 기술 로그를 처리할 수 있습니다. 다운로드 링크는 GitHub를 가리킵니다.',
      ],
    },
    {
      heading: '방침 변경',
      paragraphs: ['본 방침이 변경되면 새로운 날짜와 함께 업데이트된 버전을 이 페이지에 게시합니다.'],
    },
  ],
  contactTitle: '문의',
  contactBody: '개인정보 보호 관련 질문은 이메일로 보내 주세요:',
  contactLinkLabel: 'hi@peno.app',
  helpText: '앱 사용에 도움이 필요하신가요? 방문하세요:',
  helpCta: '지원',
};

export const supportKo: SupportCopy = {
  metaTitle: '지원 — Peno',
  metaDescription:
    'hi@peno.app으로 Peno 팀에 이메일을 보내거나 GitHub에서 문제를 보고하고, 자주 묻는 질문의 빠른 답변을 확인하세요.',
  eyebrow: '지원',
  title: '무엇을 도와드릴까요?',
  intro:
    '질문, 의견, 또는 작동하지 않는 부분이 있나요? 이메일로 연락하거나 GitHub에 이슈를 등록하세요. 아래의 빠른 답변도 확인해 볼 수 있습니다.',
  contactTitle: '이메일 보내기',
  contactBody: '개인정보 보호, 결제, App Store 또는 일반적인 문의는 다음 주소로 보내 주세요:',
  contactEmail: 'hi@peno.app',
  issuesTitle: '버그 신고 또는 기능 요청',
  issuesBody:
    'GitHub에 이슈를 등록하세요. Peno 버전, 운영체제 버전, 재현 단계를 함께 적어 주시면 더 빠르게 해결할 수 있습니다.',
  issuesCta: 'GitHub에 이슈 등록',
  faqTitle: '빠른 답변',
  faq: [
    {
      question: 'Peno는 어떤 플랫폼을 지원하나요?',
      answer:
        'Peno는 macOS용 네이티브 데스크톱 앱과 원격 제어용 Android 앱을 제공하며, iOS 앱은 현재 TestFlight에서 베타 테스트 중입니다. 최신 데스크톱 빌드는 홈페이지의 다운로드 메뉴에서 확인하세요.',
    },
    {
      question: 'Peno가 에이전트를 찾지 못합니다. 어떻게 해야 하나요?',
      answer:
        '먼저 터미널에서 에이전트를 설치하고 로그인하세요(예: claude 또는 codex). 그다음 Peno의 설정 → 에이전트에서 다시 스캔을 클릭하세요.',
    },
    {
      question: '휴대폰이 연결되지 않는 이유는 무엇인가요?',
      answer:
        'Mac이 깨어 있는지, 설정에서 원격 연결이 켜져 있는지 확인한 뒤 QR 코드로 다시 페어링하세요. 로컬 네트워크가 차단되어 있다면 다른 연결 경로를 선택하세요. 휴대폰에서 제어할 수 있는 세션은 도구 실행 전에 확인을 요청하는 세션뿐입니다.',
    },
    {
      question: 'Peno는 어떻게 업데이트하나요?',
      answer: 'Peno는 자동으로 업데이트를 확인합니다. GitHub Releases에서 최신 버전을 직접 다운로드할 수도 있습니다.',
    },
    {
      question: '내 코드가 Peno에 업로드되나요?',
      answer: '아니요. 프로젝트, 대화, 세션, 인증 정보는 기기에 저장됩니다. 자세한 내용은 개인정보 처리방침을 확인하세요.',
    },
  ],
  resourcesTitle: '링크',
  links: {
    privacy: '개인정보 처리방침',
    releases: 'GitHub Releases',
    repo: 'GitHub 저장소',
  },
};
