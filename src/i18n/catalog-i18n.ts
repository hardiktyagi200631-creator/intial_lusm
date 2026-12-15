import type { LangCode } from './languages';
import { getLocalizedSubject } from './subjects';
import { getLocalizedSubcategory } from './subcategories';

const CAT_INTRO_TEMPLATES: Record<LangCode, (subj: string, count: number, subs: string) => { intro: string; howItHelps: string; metaDesc: string }> = {
  en: (s, c, subs) => ({
    intro: `Explore ${c} interactive ${s} simulations covering ${subs}. Adjust physical and mathematical parameters in real time and observe live responses.`,
    howItHelps: `Interactive ${s} laboratories let you manipulate variables directly, test hypotheses, and connect equations with visual intuition.`,
    metaDesc: `Interactive ${s} simulations (${c} virtual labs) covering ${subs} on Let Us Simulation.`,
  }),
  es: (s, c, subs) => ({
    intro: `Explora ${c} simulaciones interactivas de ${s} sobre ${subs}. Ajusta parámetros en tiempo real y observa gráficas y mediciones en vivo.`,
    howItHelps: `Los laboratorios interactivos de ${s} te permiten variar magnitudes directamente, comprobar hipótesis y conectar las fórmulas con la intuición visual.`,
    metaDesc: `Simulaciones interactivas de ${s} (${c} laboratorios virtuales) sobre ${subs} en Let Us Simulation.`,
  }),
  fr: (s, c, subs) => ({
    intro: `Explorez ${c} simulations interactives en ${s} couvrant ${subs}. Ajustez les paramètres en temps réel et observez les mesures en direct.`,
    howItHelps: `Les laboratoires interactifs de ${s} permettent de manipuler directement les variables, de tester des hypothèses et de relier les équations à l’intuition.`,
    metaDesc: `Simulations interactives de ${s} (${c} laboratoires virtuels) couvrant ${subs} sur Let Us Simulation.`,
  }),
  de: (s, c, subs) => ({
    intro: `Entdecken Sie ${c} interaktive Simulationen für ${s} zu den Themen ${subs}. Verändern Sie Parameter in Echtzeit und beobachten Sie Live-Messwerte.`,
    howItHelps: `Interaktive Labore in ${s} ermöglichen es, Variablen direkt zu variieren, Hypothesen zu prüfen und Gleichungen anschaulich zu verstehen.`,
    metaDesc: `Interaktive ${s}-Simulationen (${c} virtuelle Labore) zu ${subs} auf Let Us Simulation.`,
  }),
  pt: (s, c, subs) => ({
    intro: `Explore ${c} simulações interativas de ${s} abrangendo ${subs}. Ajuste parâmetros em tempo real e observe gráficos e leituras ao vivo.`,
    howItHelps: `Os laboratórios interativos de ${s} permitem manipular variáveis diretamente, testar hipóteses e conectar equações à intuição visual.`,
    metaDesc: `Simulações interativas de ${s} (${c} laboratórios virtuais) sobre ${subs} no Let Us Simulation.`,
  }),
  it: (s, c, subs) => ({
    intro: `Esplora ${c} simulazioni interattive di ${s} su ${subs}. Regola i parametri in tempo reale e osserva grafici e strumenti dal vivo.`,
    howItHelps: `I laboratori interattivi di ${s} consentono di variare direttamente le grandezze, verificare ipotesi e collegare le formule all’intuizione.`,
    metaDesc: `Simulazioni interattive di ${s} (${c} laboratori virtuali) su ${subs} su Let Us Simulation.`,
  }),
  ru: (s, c, subs) => ({
    intro: `Изучите ${c} интерактивных симуляций по предмету «${s}» (${subs}). Изменяйте параметры в реальном времени и наблюдайте живые графики и показания приборов.`,
    howItHelps: `Интерактивные лаборатории по направлению «${s}» позволяют менять переменные напрямую, проверять гипотезы и связывать формулы с наглядной моделью.`,
    metaDesc: `Интерактивные симуляции по предмету «${s}» (${c} виртуальных лабораторий): ${subs}.`,
  }),
  'zh-cn': (s, c, subs) => ({
    intro: `探索 ${c} 个交互式${s}仿真实验，涵盖${subs}。实时调节参数并观察动态曲线与仪器读数。`,
    howItHelps: `交互式${s}实验室让您直接操作变量、验证假设，并将数学公式与直观现象紧密结合。`,
    metaDesc: `Let Us Simulation ${s}交互式仿真实验室（${c} 个实验），涵盖${subs}。`,
  }),
  'zh-tw': (s, c, subs) => ({
    intro: `探索 ${c} 個互動式${s}模擬實驗，涵蓋${subs}。即時調整參數並觀察動態曲線與儀器讀數。`,
    howItHelps: `互動式${s}實驗室讓您直接操作變數、驗證假設，並將數學公式與直覺現象緊密結合。`,
    metaDesc: `Let Us Simulation ${s}互動式模擬實驗室（${c} 個實驗），涵蓋${subs}。`,
  }),
  ja: (s, c, subs) => ({
    intro: `${subs}を扱う ${c} 件の対話型${s}シミュレーションを体験できます。パラメータをリアルタイムに操作し、グラフや計測値を観察しましょう。`,
    howItHelps: `${s}の仮想実験室では、変数を直接操作して仮説を検証し、数式と視覚的理解を結びつけることができます。`,
    metaDesc: `Let Us Simulation の${s}インタラクティブ仮想実験室（${c}件）：${subs}。`,
  }),
  ko: (s, c, subs) => ({
    intro: `${subs}을(를) 다루는 ${c}개의 인터랙티브 ${s} 시뮬레이션을 탐구해 보세요. 매개변수를 실시간으로 조절하고 그래프와 계측값을 확인할 수 있습니다.`,
    howItHelps: `${s} 가상 실험실에서는 변수를 직접 조작하고 가설을 검증하며 수식과 직관적 이해를 연결할 수 있습니다.`,
    metaDesc: `Let Us Simulation의 ${s} 인터랙티브 가상 실험실(${c}개): ${subs}.`,
  }),
  ar: (s, c, subs) => ({
    intro: `استكشف ${c} محاكاة تفاعلية في ${s} تغطي ${subs}. اضبط المتغيرات في الوقت الفعلي وراقب الرسوم البيانية والقراءات الحية.`,
    howItHelps: `تتيح لك مختبرات ${s} التفاعلية تغيير المتغيرات مباشرة واختبار الفرضيات وربط المعادلات بالفهم البصري.`,
    metaDesc: `محاكاة تفاعلية في ${s} (${c} مختبرات افتراضية) تغطي ${subs} على Let Us Simulation.`,
  }),
  hi: (s, c, subs) => ({
    intro: `${subs} को कवर करने वाले ${c} इंटरैक्टिव ${s} सिमुलेशन देखें। रीयल-टाइम में पैरामीटर बदलें और लाइव ग्राफ़ व मापन देखें।`,
    howItHelps: `इंटरैक्टिव ${s} प्रयोगशालाएं आपको सीधे चर बदलने, परिकल्पनाओं का परीक्षण करने और सूत्रों को दृश्य समझ से जोड़ने देती हैं।`,
    metaDesc: `Let Us Simulation पर ${s} के ${c} इंटरैक्टिव वर्चुअल सिमुलेशन: ${subs}।`,
  }),
  tr: (s, c, subs) => ({
    intro: `${subs} konularını kapsayan ${c} etkileşimli ${s} simülasyonunu keşfedin. Parametreleri gerçek zamanlı ayarlayın ve canlı ölçümleri izleyin.`,
    howItHelps: `Etkileşimli ${s} laboratuvarları değişkenleri doğrudan değiştirmenize, hipotezleri test etmenize ve formülleri görsel sezgiyle birleştirmenize olanak tanır.`,
    metaDesc: `Let Us Simulation üzerinde ${subs} kapsayan ${c} etkileşimli ${s} simülasyonu.`,
  }),
  nl: (s, c, subs) => ({
    intro: `Verken ${c} interactieve ${s}-simulaties over ${subs}. Pas parameters in realtime aan en bekijk live grafieken en meetwaarden.`,
    howItHelps: `Interactieve ${s}-laboratoria laten u variabelen direct wijzigen, hypothesen testen en formules koppelen aan visueel inzicht.`,
    metaDesc: `Interactieve ${s}-simulaties (${c} virtuele labs) over ${subs} op Let Us Simulation.`,
  }),
  pl: (s, c, subs) => ({
    intro: `Poznaj ${c} interaktywnych symulacji z dziedziny ${s} obejmujących ${subs}. Zmieniaj parametry w czasie rzeczywistym i obserwuj wykresy na żywo.`,
    howItHelps: `Interaktywne laboratoria z dziedziny ${s} pozwalają bezpośrednio manipulować zmiennymi, testować hipotezy i łączyć wzory z intuicją.`,
    metaDesc: `Interaktywne symulacje z dziedziny ${s} (${c} wirtualnych labów): ${subs} w Let Us Simulation.`,
  }),
};

export function getLocalizedCategoryCopy(
  subject: string,
  count: number,
  subcategories: string[],
  lang: LangCode,
  fallback: { intro: string; howItHelps: string; metaDescription: string },
) {
  if (lang === 'en') {
    return {
      intro: fallback.intro,
      howItHelps: fallback.howItHelps,
      metaDescription: fallback.metaDescription,
    };
  }
  const localSubj = getLocalizedSubject(subject, lang).name;
  const localSubs = subcategories.map((s) => getLocalizedSubcategory(s, lang)).join(' · ');
  const tpl = CAT_INTRO_TEMPLATES[lang]?.(localSubj, count, localSubs);
  if (!tpl) return fallback;
  return {
    intro: tpl.intro,
    howItHelps: tpl.howItHelps,
    metaDescription: tpl.metaDesc,
  };
}

const SIM_DESC_PREFIX: Record<LangCode, (subj: string, subcat: string, diff: string) => string> = {
  en: () => '',
  es: (s, c, d) => `Simulación interactiva de ${s} (${c}, nivel ${d}): `,
  fr: (s, c, d) => `Simulation interactive de ${s} (${c}, niveau ${d}) : `,
  de: (s, c, d) => `Interaktive Simulation für ${s} (${c}, Niveau ${d}): `,
  pt: (s, c, d) => `Simulação interativa de ${s} (${c}, nível ${d}): `,
  it: (s, c, d) => `Simulazione interattiva di ${s} (${c}, livello ${d}): `,
  ru: (s, c, d) => `Интерактивная симуляция (${s} — ${c}, уровень: ${d}): `,
  'zh-cn': (s, c, d) => `${s}交互式仿真（${c}，${d}）：`,
  'zh-tw': (s, c, d) => `${s}互動式模擬（${c}，${d}）：`,
  ja: (s, c, d) => `${s}の対話型シミュレーション（${c}・${d}）：`,
  ko: (s, c, d) => `${s} 인터랙티브 시뮬레이션(${c}, ${d}): `,
  ar: (s, c, d) => `محاكاة تفاعلية في ${s} (${c}، المستوى: ${d}): `,
  hi: (s, c, d) => `${s} इंटरैक्टिव सिमुलेशन (${c}, स्तर: ${d}): `,
  tr: (s, c, d) => `Etkileşimli ${s} simülasyonu (${c}, ${d} seviye): `,
  nl: (s, c, d) => `Interactieve ${s}-simulatie (${c}, niveau ${d}): `,
  pl: (s, c, d) => `Interaktywna symulacja z dziedziny ${s} (${c}, poziom: ${d}): `,
};

export function getLocalizedSimMetaDescription(
  subject: string,
  category: string,
  difficultyLabel: string,
  shortDescription: string,
  lang: LangCode,
): string {
  if (lang === 'en') return shortDescription;
  const localSubj = getLocalizedSubject(subject, lang).name;
  const localCat = getLocalizedSubcategory(category, lang);
  const prefix = SIM_DESC_PREFIX[lang]?.(localSubj, localCat, difficultyLabel) ?? '';
  return `${prefix}${shortDescription}`.slice(0, 165);
}
