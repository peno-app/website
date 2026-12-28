import type { PrivacyCopy, SupportCopy } from '../legal';

export const privacyPtBr: PrivacyCopy = {
  metaTitle: 'Política de Privacidade — Peno',
  metaDescription:
    'Como o Peno trata seus dados: seus projetos, conversas e sessões ficam no seu dispositivo. Sem conta, sem rastreamento e sem coleta de código.',
  eyebrow: 'Jurídico',
  title: 'Política de Privacidade',
  updated: 'Última atualização: 28 de dezembro de 2026',
  intro:
    'O Peno é um espaço de trabalho local de programação com IA. Esta política explica, em linguagem simples, quais dados estão envolvidos quando você usa os apps do Peno e este site.',
  summaryTitle: 'Resumo',
  summary: [
    'Sem conta do Peno. Não é preciso se cadastrar.',
    'Seus projetos, conversas, sessões e credenciais ficam nos seus dispositivos.',
    'Não coletamos, vendemos nem compartilhamos seus dados pessoais.',
  ],
  sections: [
    {
      heading: 'Dados no seu dispositivo',
      paragraphs: [
        'Projetos, sessões, rascunhos, aprovações, configurações e credenciais dos agentes são armazenados localmente no seu dispositivo. Eles não são enviados ao Peno.',
        'Quando você usa agentes de terceiros como Claude Code, Codex ou Pi, esses serviços processam suas solicitações conforme seus próprios termos e políticas de privacidade.',
      ],
    },
    {
      heading: 'Controle remoto pelo celular',
      paragraphs: [
        'O pareamento usa um código QR e uma conexão criptografada de ponta a ponta. Prompts, conteúdo das sessões e aprovações são criptografados entre seus dispositivos. Se o relay oficial for usado, ele apenas encaminha tráfego criptografado e não armazena nem lê o conteúdo das sessões.',
        'Somente dispositivos pareados que você aprovar podem se conectar, e você escolhe quais sessões compartilhar. Você pode desparear a qualquer momento nas Configurações.',
      ],
    },
    {
      heading: 'Requisições de rede',
      paragraphs: [
        'O app verifica e baixa atualizações do GitHub Releases e obtém o uso dos planos dos provedores de agentes conectados usando credenciais armazenadas localmente. Essas requisições vão apenas para o serviço relevante.',
      ],
    },
    {
      heading: 'Este site',
      paragraphs: [
        'Este site não tem contas, anúncios nem cookies de rastreamento. Nosso provedor de hospedagem (Cloudflare) pode processar registros técnicos padrão, como endereço IP, tipo de navegador e horários, para entregar e proteger o site. Os links de download apontam para o GitHub.',
      ],
    },
    {
      heading: 'Alterações nesta política',
      paragraphs: [
        'Se esta política mudar, a versão atualizada será publicada nesta página com uma nova data.',
      ],
    },
  ],
  contactTitle: 'Contato',
  contactBody: 'Dúvidas sobre privacidade? Envie um e-mail para',
  contactLinkLabel: 'hi@peno.app',
  helpText: 'Precisa de ajuda com o app? Visite',
  helpCta: 'Suporte',
};

export const supportPtBr: SupportCopy = {
  metaTitle: 'Suporte — Peno',
  metaDescription:
    'Fale com a equipe do Peno por e-mail em hi@peno.app, relate problemas no GitHub e encontre respostas rápidas para dúvidas comuns.',
  eyebrow: 'Suporte',
  title: 'Como podemos ajudar?',
  intro:
    'Dúvidas, sugestões ou algo não está funcionando? Fale conosco por e-mail ou abra uma issue no GitHub. Você também pode consultar as respostas rápidas abaixo.',
  contactTitle: 'Envie um e-mail',
  contactBody: 'Para dúvidas sobre privacidade, cobrança, App Store ou perguntas gerais, escreva para',
  contactEmail: 'hi@peno.app',
  issuesTitle: 'Relatar um bug ou pedir um recurso',
  issuesBody:
    'Abra uma issue no GitHub. Incluir sua versão do Peno, a versão do sistema operacional e os passos para reproduzir ajuda a corrigir mais rápido.',
  issuesCta: 'Abrir uma issue no GitHub',
  faqTitle: 'Respostas rápidas',
  faq: [
    {
      question: 'Quais plataformas o Peno suporta?',
      answer:
        'O Peno é um app nativo para desktop em macOS, com um app Android para controle remoto e um app iOS atualmente em beta no TestFlight. Confira o menu de downloads da página inicial para as versões de desktop mais recentes.',
    },
    {
      question: 'O Peno não encontra meu agente. O que fazer?',
      answer:
        'Instale e faça login no agente pelo terminal primeiro (por exemplo, claude ou codex). Depois abra Configurações → Agentes no Peno e clique em Verificar novamente.',
    },
    {
      question: 'Por que meu celular não conecta?',
      answer:
        'Verifique se o seu Mac está desperto e se a Conexão remota está ativada nas Configurações, depois pareie novamente com o código QR. Se a rede local estiver bloqueada, escolha outra rota de conexão. Somente sessões que pedem confirmação antes de executar ferramentas podem ser controladas pelo celular.',
    },
    {
      question: 'Como atualizo o Peno?',
      answer:
        'O Peno verifica atualizações automaticamente. Você também pode baixar a versão mais recente no GitHub Releases.',
    },
    {
      question: 'Meu código é enviado ao Peno?',
      answer:
        'Não. Projetos, conversas, sessões e credenciais ficam no seu dispositivo. Leia a Política de Privacidade para mais detalhes.',
    },
  ],
  resourcesTitle: 'Links',
  links: {
    privacy: 'Política de Privacidade',
    releases: 'GitHub Releases',
    repo: 'Repositório no GitHub',
  },
};
