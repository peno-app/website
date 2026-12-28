import type { PrivacyCopy, SupportCopy } from '../legal';

export const privacyTr: PrivacyCopy = {
  metaTitle: 'Gizlilik Politikası — Peno',
  metaDescription:
    'Peno verilerinizi nasıl işler: projeleriniz, sohbetleriniz ve oturumlarınız cihazınızda kalır. Hesap yok, izleme yok, kod toplama yok.',
  eyebrow: 'Yasal',
  title: 'Gizlilik Politikası',
  updated: 'Son güncelleme: 28 Aralık 2026',
  intro:
    'Peno, yerel bir yapay zekâ kodlama çalışma alanıdır. Bu politika, Peno uygulamalarını ve bu web sitesini kullandığınızda hangi verilerin söz konusu olduğunu sade bir dille açıklar.',
  summaryTitle: 'Kısa özet',
  summary: [
    'Peno hesabı yok. Kayıt olmak gerekmez.',
    'Projeleriniz, sohbetleriniz, oturumlarınız ve kimlik bilgileriniz cihazlarınızda kalır.',
    'Kişisel verilerinizi toplamıyor, satmıyor veya paylaşmıyoruz.',
  ],
  sections: [
    {
      heading: 'Cihazınızdaki veriler',
      paragraphs: [
        'Projeler, oturumlar, taslaklar, onaylar, ayarlar ve ajan kimlik bilgileri cihazınızda yerel olarak depolanır. Peno’ya yüklenmez.',
        'Claude Code, Codex veya Pi gibi üçüncü taraf ajanları kullandığınızda bu hizmetler isteklerinizi kendi şartları ve gizlilik politikalarına göre işler.',
      ],
    },
    {
      heading: 'Telefondan uzaktan kontrol',
      paragraphs: [
        'Eşleştirme bir QR kodu ve uçtan uca şifreli bağlantı kullanır. İstemler, oturum içeriği ve onaylar cihazlarınız arasında şifrelenir. Resmî aktarıcı kullanılırsa yalnızca şifreli trafiği iletir; oturum içeriğini saklamaz veya okumaz.',
        'Yalnızca onayladığınız eşleştirilmiş cihazlar bağlanabilir ve hangi oturumların paylaşılacağını siz seçersiniz. Eşleştirmeyi istediğiniz zaman Ayarlar’dan kaldırabilirsiniz.',
      ],
    },
    {
      heading: 'Ağ istekleri',
      paragraphs: [
        'Uygulama GitHub Releases üzerinden güncellemeleri denetler ve indirir; yerel olarak saklanan kimlik bilgilerini kullanarak oturum açtığınız ajan sağlayıcılarından plan kullanımını alır. Bu istekler yalnızca ilgili hizmete gider.',
      ],
    },
    {
      heading: 'Bu web sitesi',
      paragraphs: [
        'Bu web sitesinde hesap, reklam veya izleme çerezi yoktur. Barındırma sağlayıcımız (Cloudflare), siteyi sunmak ve korumak için IP adresi, tarayıcı türü ve zaman damgaları gibi standart teknik günlükleri işleyebilir. İndirme bağlantıları GitHub’a yönlendirir.',
      ],
    },
    {
      heading: 'Bu politikadaki değişiklikler',
      paragraphs: [
        'Bu politika değişirse güncellenmiş sürüm yeni bir tarihle bu sayfada yayımlanır.',
      ],
    },
  ],
  contactTitle: 'İletişim',
  contactBody: 'Gizlilikle ilgili sorularınız mı var? Bize e-posta gönderin:',
  contactLinkLabel: 'hi@peno.app',
  helpText: 'Uygulamayla ilgili yardım mı arıyorsunuz? Şuraya gidin:',
  helpCta: 'Destek',
};

export const supportTr: SupportCopy = {
  metaTitle: 'Destek — Peno',
  metaDescription:
    'Peno ekibiyle hi@peno.app adresinden e-posta ile iletişime geçin, GitHub’da sorun bildirin ve sık sorulan sorulara hızlı yanıtlar bulun.',
  eyebrow: 'Destek',
  title: 'Size nasıl yardımcı olabiliriz?',
  intro:
    'Sorularınız, geri bildirimleriniz veya çalışmayan bir şey mi var? Bize e-posta gönderin veya GitHub’da bir issue açın. Aşağıdaki hızlı yanıtlara da göz atabilirsiniz.',
  contactTitle: 'E-posta gönderin',
  contactBody: 'Gizlilik, faturalandırma, App Store veya genel sorular için bize yazın:',
  contactEmail: 'hi@peno.app',
  issuesTitle: 'Hata bildirin veya özellik isteyin',
  issuesBody:
    'GitHub’da bir issue açın. Peno sürümünüzü, işletim sistemi sürümünüzü ve yeniden oluşturma adımlarını eklemeniz sorunları daha hızlı düzeltmemize yardımcı olur.',
  issuesCta: 'GitHub’da issue aç',
  faqTitle: 'Hızlı yanıtlar',
  faq: [
    {
      question: 'Peno hangi platformları destekliyor?',
      answer:
        'Peno, macOS için yerel bir masaüstü uygulamasıdır; uzaktan kontrol için bir Android uygulaması ve şu anda TestFlight’ta beta olan bir iOS uygulaması da vardır. En son masaüstü sürümler için ana sayfadaki indirme menüsüne bakın.',
    },
    {
      question: 'Peno ajanımı bulamıyor. Ne yapmalıyım?',
      answer:
        'Önce ajanı terminalinizde yükleyip oturum açın (örneğin claude veya codex). Ardından Peno’da Ayarlar → Ajanlar bölümünü açın ve Yeniden tara düğmesine tıklayın.',
    },
    {
      question: 'Telefonum neden bağlanmıyor?',
      answer:
        'Mac’inizin uyanık olduğundan ve Ayarlar’da Uzak bağlantının açık olduğundan emin olun, ardından QR koduyla tekrar eşleştirin. Yerel ağ engelliyse farklı bir bağlantı rotası seçin. Telefondan yalnızca araç çalıştırmadan önce onay isteyen oturumlar kontrol edilebilir.',
    },
    {
      question: 'Peno’yu nasıl güncellerim?',
      answer:
        'Peno güncellemeleri otomatik olarak denetler. En son sürümü GitHub Releases üzerinden de indirebilirsiniz.',
    },
    {
      question: 'Kodum Peno’ya yükleniyor mu?',
      answer:
        'Hayır. Projeler, sohbetler, oturumlar ve kimlik bilgileri cihazınızda kalır. Ayrıntılar için Gizlilik Politikası’na bakın.',
    },
  ],
  resourcesTitle: 'Bağlantılar',
  links: {
    privacy: 'Gizlilik Politikası',
    releases: 'GitHub Releases',
    repo: 'GitHub deposu',
  },
};
