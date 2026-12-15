import type { LangCode } from './languages';

export interface LocalizedFaqSection {
  id: string;
  title: string;
  items: { question: string; answer: string; link?: { href: string; label: string } }[];
}

const SECTION_TITLES: Record<LangCode, Record<string, string>> = {
  en: {
    about: 'About LetUsSimulation',
    'using-simulations': 'Using the Simulations',
    'educational-learning': 'Educational Learning',
    'subjects-disciplines': 'Subjects and Disciplines',
    'accessibility-compatibility': 'Accessibility and Compatibility',
    'feedback-support': 'Feedback and Support',
  },
  es: {
    about: 'Acerca de LetUsSimulation',
    'using-simulations': 'Uso de las Simulaciones',
    'educational-learning': 'Aprendizaje Educativo',
    'subjects-disciplines': 'Materias y Disciplinas',
    'accessibility-compatibility': 'Accesibilidad y Compatibilidad',
    'feedback-support': 'Comentarios y Soporte',
  },
  fr: {
    about: 'À propos de LetUsSimulation',
    'using-simulations': 'Utilisation des Simulations',
    'educational-learning': 'Apprentissage Pédagogique',
    'subjects-disciplines': 'Matières et Disciplines',
    'accessibility-compatibility': 'Accessibilité et Compatibilité',
    'feedback-support': 'Retours et Support',
  },
  de: {
    about: 'Über LetUsSimulation',
    'using-simulations': 'Nutzung der Simulationen',
    'educational-learning': 'Didaktisches Lernen',
    'subjects-disciplines': 'Fächer und Disziplinen',
    'accessibility-compatibility': 'Barrierefreiheit & Kompatibilität',
    'feedback-support': 'Feedback & Support',
  },
  pt: {
    about: 'Sobre o LetUsSimulation',
    'using-simulations': 'Como Usar as Simulações',
    'educational-learning': 'Aprendizagem Educacional',
    'subjects-disciplines': 'Disciplinas e Áreas',
    'accessibility-compatibility': 'Acessibilidade e Compatibilidade',
    'feedback-support': 'Feedback e Suporte',
  },
  it: {
    about: 'Informazioni su LetUsSimulation',
    'using-simulations': 'Uso delle Simulazioni',
    'educational-learning': 'Apprendimento Didattico',
    'subjects-disciplines': 'Materie e Discipline',
    'accessibility-compatibility': 'Accessibilità e Compatibilità',
    'feedback-support': 'Feedback e Supporto',
  },
  ru: {
    about: 'О платформе LetUsSimulation',
    'using-simulations': 'Использование симуляций',
    'educational-learning': 'Учебный процесс',
    'subjects-disciplines': 'Предметы и дисциплины',
    'accessibility-compatibility': 'Доступность и совместимость',
    'feedback-support': 'Обратная связь и поддержка',
  },
  'zh-cn': {
    about: '关于 LetUsSimulation',
    'using-simulations': '使用仿真实验室',
    'educational-learning': '教学与学习',
    'subjects-disciplines': '学科与专业领域',
    'accessibility-compatibility': '无障碍与兼容性',
    'feedback-support': '反馈与支持',
  },
  'zh-tw': {
    about: '關於 LetUsSimulation',
    'using-simulations': '使用模擬實驗室',
    'educational-learning': '教學與學習',
    'subjects-disciplines': '學科與專業領域',
    'accessibility-compatibility': '無障礙與相容性',
    'feedback-support': '回饋與支援',
  },
  ja: {
    about: 'LetUsSimulation について',
    'using-simulations': 'シミュレーションの使い方',
    'educational-learning': '教育・学習効果',
    'subjects-disciplines': '科目と専門分野',
    'accessibility-compatibility': 'アクセシビリティと互換性',
    'feedback-support': 'フィードバックとサポート',
  },
  ko: {
    about: 'LetUsSimulation 소개',
    'using-simulations': '시뮬레이션 사용법',
    'educational-learning': '교육 및 학습',
    'subjects-disciplines': '과목 및 학문 분야',
    'accessibility-compatibility': '접근성 및 호환성',
    'feedback-support': '피드백 및 지원',
  },
  ar: {
    about: 'حول LetUsSimulation',
    'using-simulations': 'استخدام المحاكاة',
    'educational-learning': 'التعلّم التعليمي',
    'subjects-disciplines': 'المواد والتخصصات',
    'accessibility-compatibility': 'إمكانية الوصول والتوافق',
    'feedback-support': 'الملاحظات والدعم',
  },
  hi: {
    about: 'LetUsSimulation के बारे में',
    'using-simulations': 'सिमुलेशन का उपयोग',
    'educational-learning': 'शैक्षिक अधिगम',
    'subjects-disciplines': 'विषय और क्षेत्र',
    'accessibility-compatibility': 'सुलभता और संगतता',
    'feedback-support': 'प्रतिक्रिया और सहायता',
  },
  tr: {
    about: 'LetUsSimulation Hakkında',
    'using-simulations': 'Simülasyonların Kullanımı',
    'educational-learning': 'Eğitsel Öğrenme',
    'subjects-disciplines': 'Dersler ve Disiplinler',
    'accessibility-compatibility': 'Erişilebilirlik ve Uyumluluk',
    'feedback-support': 'Geri Bildirim ve Destek',
  },
  nl: {
    about: 'Over LetUsSimulation',
    'using-simulations': 'Gebruik van Simulaties',
    'educational-learning': 'Educatief Leren',
    'subjects-disciplines': 'Vakken en Disciplines',
    'accessibility-compatibility': 'Toegankelijkheid en Compatibiliteit',
    'feedback-support': 'Feedback en Ondersteuning',
  },
  pl: {
    about: 'O platformie LetUsSimulation',
    'using-simulations': 'Korzystanie z symulacji',
    'educational-learning': 'Nauka i edukacja',
    'subjects-disciplines': 'Przedmioty i dziedziny',
    'accessibility-compatibility': 'Dostępność i kompatybilność',
    'feedback-support': 'Opinie i wsparcie',
  },
};

export function getLocalizedFaqSectionTitle(id: string, fallback: string, lang: LangCode): string {
  return SECTION_TITLES[lang]?.[id] ?? fallback;
}
