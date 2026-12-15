import type { LangCode } from './languages';

export interface SubjectLocalization {
  name: string;
  creativeName: string;
  intro?: string;
}

type SubjectKey =
  | 'Physics'
  | 'Computer Science'
  | 'Electrical'
  | 'Electronics'
  | 'Mechanical Engineering'
  | 'Biology'
  | 'Mathematics'
  | 'Earth Science';

const SUBJECTS_I18N: Record<LangCode, Record<SubjectKey, SubjectLocalization>> = {
  en: {
    Physics: { name: 'Physics', creativeName: 'Visualize Physics' },
    'Computer Science': { name: 'Computer Science', creativeName: 'Explore Computer Science' },
    Electrical: { name: 'Electrical', creativeName: 'Discover Electrical Systems' },
    Electronics: { name: 'Electronics', creativeName: 'Explore Electronics' },
    'Mechanical Engineering': { name: 'Mechanical Engineering', creativeName: 'Visualize Mechanical Engineering' },
    Biology: { name: 'Biology', creativeName: 'Imagine Biology' },
    Mathematics: { name: 'Mathematics', creativeName: 'Imagine Maths' },
    'Earth Science': { name: 'Earth Science', creativeName: 'Explore Earth Science' },
  },
  es: {
    Physics: { name: 'Física', creativeName: 'Visualiza la Física' },
    'Computer Science': { name: 'Informática', creativeName: 'Explora la Informática' },
    Electrical: { name: 'Ingeniería Eléctrica', creativeName: 'Descubre los Sistemas Eléctricos' },
    Electronics: { name: 'Electrónica', creativeName: 'Explora la Electrónica' },
    'Mechanical Engineering': { name: 'Ingeniería Mecánica', creativeName: 'Visualiza la Ingeniería Mecánica' },
    Biology: { name: 'Biología', creativeName: 'Imagina la Biología' },
    Mathematics: { name: 'Matemáticas', creativeName: 'Imagina las Matemáticas' },
    'Earth Science': { name: 'Ciencias de la Tierra', creativeName: 'Explora las Ciencias de la Tierra' },
  },
  fr: {
    Physics: { name: 'Physique', creativeName: 'Visualiser la Physique' },
    'Computer Science': { name: 'Informatique', creativeName: 'Explorer l’Informatique' },
    Electrical: { name: 'Génie Électrique', creativeName: 'Découvrir les Systèmes Électriques' },
    Electronics: { name: 'Électronique', creativeName: 'Explorer l’Électronique' },
    'Mechanical Engineering': { name: 'Génie Mécanique', creativeName: 'Visualiser la Mécanique' },
    Biology: { name: 'Biologie', creativeName: 'Imaginer la Biologie' },
    Mathematics: { name: 'Mathématiques', creativeName: 'Imaginer les Maths' },
    'Earth Science': { name: 'Sciences de la Terre', creativeName: 'Explorer la Terre' },
  },
  de: {
    Physics: { name: 'Physik', creativeName: 'Physik visualisieren' },
    'Computer Science': { name: 'Informatik', creativeName: 'Informatik entdecken' },
    Electrical: { name: 'Elektrotechnik', creativeName: 'Elektrische Systeme verstehen' },
    Electronics: { name: 'Elektronik', creativeName: 'Elektronik erforschen' },
    'Mechanical Engineering': { name: 'Maschinenbau', creativeName: 'Maschinenbau visualisieren' },
    Biology: { name: 'Biologie', creativeName: 'Biologie erleben' },
    Mathematics: { name: 'Mathematik', creativeName: 'Mathematik begreifen' },
    'Earth Science': { name: 'Geowissenschaften', creativeName: 'Geowissenschaften entdecken' },
  },
  pt: {
    Physics: { name: 'Física', creativeName: 'Visualize a Física' },
    'Computer Science': { name: 'Ciência da Computação', creativeName: 'Explore a Computação' },
    Electrical: { name: 'Engenharia Elétrica', creativeName: 'Descubra Sistemas Elétricos' },
    Electronics: { name: 'Eletrônica', creativeName: 'Explore a Eletrônica' },
    'Mechanical Engineering': { name: 'Engenharia Mecânica', creativeName: 'Visualize a Mecânica' },
    Biology: { name: 'Biologia', creativeName: 'Imagine a Biologia' },
    Mathematics: { name: 'Matemática', creativeName: 'Imagine a Matemática' },
    'Earth Science': { name: 'Ciências da Terra', creativeName: 'Explore as Ciências da Terra' },
  },
  it: {
    Physics: { name: 'Fisica', creativeName: 'Visualizza la Fisica' },
    'Computer Science': { name: 'Informatica', creativeName: 'Esplora l’Informatica' },
    Electrical: { name: 'Elettrotecnica', creativeName: 'Scopri i Sistemi Elettrici' },
    Electronics: { name: 'Elettronica', creativeName: 'Esplora l’Elettronica' },
    'Mechanical Engineering': { name: 'Ingegneria Meccanica', creativeName: 'Visualizza la Meccanica' },
    Biology: { name: 'Biologia', creativeName: 'Immagina la Biologia' },
    Mathematics: { name: 'Matematica', creativeName: 'Immagina la Matematica' },
    'Earth Science': { name: 'Scienze della Terra', creativeName: 'Esplora le Scienze della Terra' },
  },
  ru: {
    Physics: { name: 'Физика', creativeName: 'Визуализируйте физику' },
    'Computer Science': { name: 'Информатика', creativeName: 'Изучайте информатику' },
    Electrical: { name: 'Электротехника', creativeName: 'Откройте электротехнику' },
    Electronics: { name: 'Электроника', creativeName: 'Изучайте электронику' },
    'Mechanical Engineering': { name: 'Машиностроение', creativeName: 'Визуализируйте механику' },
    Biology: { name: 'Биология', creativeName: 'Представьте биологию' },
    Mathematics: { name: 'Математика', creativeName: 'Представьте математику' },
    'Earth Science': { name: 'Науки о Земле', creativeName: 'Исследуйте Землю' },
  },
  'zh-cn': {
    Physics: { name: '物理学', creativeName: '可视化物理' },
    'Computer Science': { name: '计算机科学', creativeName: '探索计算机科学' },
    Electrical: { name: '电气工程', creativeName: '探索电气系统' },
    Electronics: { name: '电子学', creativeName: '探索电子学' },
    'Mechanical Engineering': { name: '机械工程', creativeName: '可视化机械工程' },
    Biology: { name: '生物学', creativeName: '想象生物学' },
    Mathematics: { name: '数学', creativeName: '想象数学' },
    'Earth Science': { name: '地球科学', creativeName: '探索地球科学' },
  },
  'zh-tw': {
    Physics: { name: '物理學', creativeName: '視覺化物理' },
    'Computer Science': { name: '資訊科學', creativeName: '探索資訊科學' },
    Electrical: { name: '電機工程', creativeName: '探索電機系統' },
    Electronics: { name: '電子學', creativeName: '探索電子學' },
    'Mechanical Engineering': { name: '機械工程', creativeName: '視覺化機械工程' },
    Biology: { name: '生物學', creativeName: '想像生物學' },
    Mathematics: { name: '數學', creativeName: '想像數學' },
    'Earth Science': { name: '地球科學', creativeName: '探索地球科學' },
  },
  ja: {
    Physics: { name: '物理学', creativeName: '物理を視覚化する' },
    'Computer Science': { name: '情報工学', creativeName: 'コンピュータ科学を探求' },
    Electrical: { name: '電気工学', creativeName: '電気システムを学ぶ' },
    Electronics: { name: '電子工学', creativeName: '電子工学を探求' },
    'Mechanical Engineering': { name: '機械工学', creativeName: '機械工学を視覚化する' },
    Biology: { name: '生物学', creativeName: '生命科学をイメージする' },
    Mathematics: { name: '数学', creativeName: '数学をイメージする' },
    'Earth Science': { name: '地球科学', creativeName: '地球科学を探求' },
  },
  ko: {
    Physics: { name: '물리학', creativeName: '물리학 시각화' },
    'Computer Science': { name: '컴퓨터 과학', creativeName: '컴퓨터 과학 탐구' },
    Electrical: { name: '전기공학', creativeName: '전기 시스템 탐구' },
    Electronics: { name: '전자공학', creativeName: '전자공학 탐구' },
    'Mechanical Engineering': { name: '기계공학', creativeName: '기계공학 시각화' },
    Biology: { name: '생물학', creativeName: '생물학 상상하기' },
    Mathematics: { name: '수학', creativeName: '수학 상상하기' },
    'Earth Science': { name: '지구과학', creativeName: '지구과학 탐구' },
  },
  ar: {
    Physics: { name: 'الفيزياء', creativeName: 'تصوّر الفيزياء' },
    'Computer Science': { name: 'علوم الحاسوب', creativeName: 'استكشف علوم الحاسوب' },
    Electrical: { name: 'الهندسة الكهربائية', creativeName: 'اكتشف الأنظمة الكهربائية' },
    Electronics: { name: 'الإلكترونيات', creativeName: 'استكشف الإلكترونيات' },
    'Mechanical Engineering': { name: 'الهندسة الميكانيكية', creativeName: 'تصوّر الهندسة الميكانيكية' },
    Biology: { name: 'الأحياء', creativeName: 'تخيّل علم الأحياء' },
    Mathematics: { name: 'الرياضيات', creativeName: 'تخيّل الرياضيات' },
    'Earth Science': { name: 'علوم الأرض', creativeName: 'استكشف علوم الأرض' },
  },
  hi: {
    Physics: { name: 'भौतिकी', creativeName: 'भौतिकी को देखें' },
    'Computer Science': { name: 'कंप्यूटर विज्ञान', creativeName: 'कंप्यूटर विज्ञान जानें' },
    Electrical: { name: 'इलेक्ट्रिकल इंजीनियरिंग', creativeName: 'विद्युत प्रणालियां समझें' },
    Electronics: { name: 'इलेक्ट्रॉनिक्स', creativeName: 'इलेक्ट्रॉनिक्स जानें' },
    'Mechanical Engineering': { name: 'मैकेनिकल इंजीनियरिंग', creativeName: 'मैकेनिकल इंजीनियरिंग देखें' },
    Biology: { name: 'जीव विज्ञान', creativeName: 'जीव विज्ञान समझें' },
    Mathematics: { name: 'गणित', creativeName: 'गणित की कल्पना करें' },
    'Earth Science': { name: 'पृथ्वी विज्ञान', creativeName: 'पृथ्वी विज्ञान जानें' },
  },
  tr: {
    Physics: { name: 'Fizik', creativeName: 'Fiziği Görselleştir' },
    'Computer Science': { name: 'Bilgisayar Bilimleri', creativeName: 'Bilgisayar Bilimlerini Keşfet' },
    Electrical: { name: 'Elektrik Mühendisliği', creativeName: 'Elektrik Sistemlerini Keşfet' },
    Electronics: { name: 'Elektronik', creativeName: 'Elektroniği Keşfet' },
    'Mechanical Engineering': { name: 'Makine Mühendisliği', creativeName: 'Makine Mühendisliğini Görselleştir' },
    Biology: { name: 'Biyoloji', creativeName: 'Biyolojiyi Hayal Et' },
    Mathematics: { name: 'Matematik', creativeName: 'Matematiği Hayal Et' },
    'Earth Science': { name: 'Yer Bilimleri', creativeName: 'Yer Bilimlerini Keşfet' },
  },
  nl: {
    Physics: { name: 'Natuurkunde', creativeName: 'Visualiseer Natuurkunde' },
    'Computer Science': { name: 'Informatica', creativeName: 'Verken Informatica' },
    Electrical: { name: 'Elektrotechniek', creativeName: 'Ontdek Elektrische Systemen' },
    Electronics: { name: 'Elektronica', creativeName: 'Verken Elektronica' },
    'Mechanical Engineering': { name: 'Werktuigbouwkunde', creativeName: 'Visualiseer Werktuigbouwkunde' },
    Biology: { name: 'Biologie', creativeName: 'Verbeeld Biologie' },
    Mathematics: { name: 'Wiskunde', creativeName: 'Verbeeld Wiskunde' },
    'Earth Science': { name: 'Aardwetenschappen', creativeName: 'Verken Aardwetenschappen' },
  },
  pl: {
    Physics: { name: 'Fizyka', creativeName: 'Wizualizuj Fizykę' },
    'Computer Science': { name: 'Informatyka', creativeName: 'Odkrywaj Informatykę' },
    Electrical: { name: 'Elektrotechnika', creativeName: 'Poznaj Systemy Elektryczne' },
    Electronics: { name: 'Elektronika', creativeName: 'Odkrywaj Elektronikę' },
    'Mechanical Engineering': { name: 'Mechanika i Budowa Maszyn', creativeName: 'Wizualizuj Mechanikę' },
    Biology: { name: 'Biologia', creativeName: 'Wyobraź sobie Biologię' },
    Mathematics: { name: 'Matematyka', creativeName: 'Wyobraź sobie Matematykę' },
    'Earth Science': { name: 'Nauki o Ziemi', creativeName: 'Odkrywaj Nauki o Ziemi' },
  },
};

export function getLocalizedSubject(subject: string, lang: LangCode): SubjectLocalization {
  const table = SUBJECTS_I18N[lang] ?? SUBJECTS_I18N.en;
  if (subject in table) {
    return table[subject as SubjectKey];
  }
  return { name: subject, creativeName: subject };
}
