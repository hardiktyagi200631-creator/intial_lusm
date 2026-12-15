import type { LangCode } from './languages';

export interface LegalNotice {
  noticeTitle: string;
  noticeBody: string;
  lastUpdatedLabel: string;
}

const LEGAL_I18N: Record<LangCode, LegalNotice> = {
  en: {
    noticeTitle: 'Legal & Privacy Summary',
    noticeBody: 'Let Us Simulation runs simulations client-side in your browser with no user accounts. Below is the governing English text.',
    lastUpdatedLabel: 'Last updated:',
  },
  es: {
    noticeTitle: 'Resumen Legal y de Privacidad',
    noticeBody: 'Let Us Simulation ejecuta las simulaciones en tu navegador sin cuentas de usuario. A continuación se muestra el texto legal vigente.',
    lastUpdatedLabel: 'Última actualización:',
  },
  fr: {
    noticeTitle: 'Résumé Légal et Confidentialité',
    noticeBody: 'Let Us Simulation exécute les simulations dans votre navigateur sans compte utilisateur. Le texte légal de référence figure ci-dessous.',
    lastUpdatedLabel: 'Dernière mise à jour :',
  },
  de: {
    noticeTitle: 'Rechtliche Hinweise & Datenschutz',
    noticeBody: 'Let Us Simulation führt Simulationen lokal im Browser ohne Benutzerkonten aus. Unten finden Sie den verbindlichen Rechtstext.',
    lastUpdatedLabel: 'Zuletzt aktualisiert:',
  },
  pt: {
    noticeTitle: 'Resumo Legal e Privacidade',
    noticeBody: 'O Let Us Simulation executa simulações no navegador sem contas de usuário. Abaixo está o texto legal vigente.',
    lastUpdatedLabel: 'Última atualização:',
  },
  it: {
    noticeTitle: 'Riepilogo Legale e Privacy',
    noticeBody: 'Let Us Simulation esegue le simulazioni nel browser senza account utente. Di seguito è riportato il testo legale vigente.',
    lastUpdatedLabel: 'Ultimo aggiornamento:',
  },
  ru: {
    noticeTitle: 'Правовая информация и конфиденциальность',
    noticeBody: 'Let Us Simulation запускает симуляции локально в браузере без учётных записей. Ниже приведён действующий текст документа.',
    lastUpdatedLabel: 'Последнее обновление:',
  },
  'zh-cn': {
    noticeTitle: '法律与隐私摘要',
    noticeBody: 'Let Us Simulation 在您的浏览器本地运行仿真实验，无需注册账号。以下为现行法律条款正文。',
    lastUpdatedLabel: '最后更新：',
  },
  'zh-tw': {
    noticeTitle: '法律與隱私摘要',
    noticeBody: 'Let Us Simulation 在您的瀏覽器本地執行模擬實驗，無需註冊帳號。以下為現行法律條款正文。',
    lastUpdatedLabel: '最後更新：',
  },
  ja: {
    noticeTitle: '法的情報・プライバシー概要',
    noticeBody: 'Let Us Simulation はユーザー登録不要でブラウザ上で動作します。以下は現行の規約・ポリシー本文です。',
    lastUpdatedLabel: '最終更新日：',
  },
  ko: {
    noticeTitle: '법적 고지 및 개인정보 요약',
    noticeBody: 'Let Us Simulation은 계정 없이 브라우저에서 실행됩니다. 아래에 현행 약관 및 정책 원문이 제공됩니다.',
    lastUpdatedLabel: '최종 업데이트:',
  },
  ar: {
    noticeTitle: 'ملخص قانوني والخصوصية',
    noticeBody: 'يعمل Let Us Simulation داخل متصفحك دون الحاجة لحسابات مستخدمين. يرد أدناه النص القانوني المعتمد.',
    lastUpdatedLabel: 'آخر تحديث:',
  },
  hi: {
    noticeTitle: 'कानूनी और गोपनीयता सारांश',
    noticeBody: 'Let Us Simulation बिना उपयोगकर्ता खातों के आपके ब्राउज़र में चलता है। नीचे आधिकारिक कानूनी पाठ दिया गया है।',
    lastUpdatedLabel: 'अंतिम अपडेट:',
  },
  tr: {
    noticeTitle: 'Yasal ve Gizlilik Özeti',
    noticeBody: 'Let Us Simulation, kullanıcı hesabı olmadan tarayıcınızda çalışır. Geçerli yasal metin aşağıda yer almaktadır.',
    lastUpdatedLabel: 'Son güncelleme:',
  },
  nl: {
    noticeTitle: 'Juridische & Privacysamenvatting',
    noticeBody: 'Let Us Simulation draait lokaal in uw browser zonder gebruikersaccounts. Hieronder staat de geldende juridische tekst.',
    lastUpdatedLabel: 'Laatst bijgewerkt:',
  },
  pl: {
    noticeTitle: 'Podsumowanie Prawne i Prywatności',
    noticeBody: 'Let Us Simulation działa w przeglądarce bez kont użytkowników. Poniżej znajduje się obowiązujący tekst prawny.',
    lastUpdatedLabel: 'Ostatnia aktualizacja:',
  },
};

export function getLegalNotice(lang: LangCode): LegalNotice {
  return LEGAL_I18N[lang] ?? LEGAL_I18N.en;
}
