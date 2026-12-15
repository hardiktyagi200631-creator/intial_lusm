import type { LangCode } from './languages';

export interface PageContent {
  // Home hero stats & visual bench
  statLabsLabel: string;
  statModules: string;
  statDisciplinesLabel: string;
  statFields: string;
  statRuntimeLabel: string;
  statRuntimeVal: string;
  benchCaption: string;
  benchInteractive: string;
  benchAngle: string;
  benchFreq: string;
  benchPause: string;
  benchResume: string;

  // Home Engineering Standards
  engEyebrow: string;
  engTitle: string;
  engSubtitle: string;
  eng1Title: string;
  eng1Desc: string;
  eng2Title: string;
  eng2Desc: string;
  eng3Title: string;
  eng3Desc: string;

  // Home FAQs
  homeFaqHeading: string;
  homeFaqs: { question: string; answer: string }[];

  // Workspace JS status
  wsReady: string;
  wsUnavailable: string;
  wsReloading: string;

  // About page
  aboutMissionTitle: string;
  aboutMissionBody: string;
  aboutLabsTitle: string;
  aboutAccuracyTitle: string;
  aboutAccuracyBody: string;
  aboutClientTitle: string;
  aboutClientBody: string;
  aboutGovTitle: string;
  aboutCtaTitle: string;
  aboutCtaSub: string;

  // Contact page
  contactDirectEyebrow: string;
  contactEmailTitle: string;
  contactEmailBody: string;
  contactOpenEmail: string;
  contactCopyAddr: string;
  contactCopiedAddr: string;
  contactHelpful: string;
  contactHelpEyebrow: string;
  contactCommonTitle: string;
  contactGuidanceTitle: string;
  contactGuidanceBody: string;

  // Error pages
  err404Title: string;
  err404H1: string;
  err404Body: string;
  err404BackHome: string;
  err404Report: string;
  err500Title: string;
  err500H1: string;
  err500Body: string;
  err500Reload: string;
}

const en: PageContent = {
  statLabsLabel: 'Active Laboratories',
  statModules: 'Modules',
  statDisciplinesLabel: 'Disciplines',
  statFields: 'STEM Fields',
  statRuntimeLabel: 'Runtime',
  statRuntimeVal: 'Client-Side HTML5',
  benchCaption: 'INSTRUMENT BENCH · LIVE PREVIEW',
  benchInteractive: 'Interactive',
  benchAngle: 'Angle θ:',
  benchFreq: 'Freq f:',
  benchPause: 'Pause',
  benchResume: 'Resume',

  engEyebrow: 'Engineering Standards',
  engTitle: 'Built for accuracy, speed, and zero setup',
  engSubtitle: 'Designed as a serious virtual instrument platform rather than a collection of static diagrams.',
  eng1Title: 'Isolated Execution Sandboxes',
  eng1Desc: 'Every simulation runs in its own sandboxed iframe container, preserving original precision calculations, canvas rendering, and internal state without style collisions.',
  eng2Title: 'Quantitative Lab Instrumentation',
  eng2Desc: 'Work with realistic Vernier scales, 4× magnifying loupes, analog galvanometers, digital multimeters, stopwatches, and CSV telemetry exports.',
  eng3Title: 'Data-Driven Registry',
  eng3Desc: 'All laboratories, categories, formulas, and learning objectives are generated from a single centralized registry for clean expansion.',

  homeFaqHeading: 'Frequently Asked Questions',
  homeFaqs: [
    {
      question: 'What is Let Us Simulation?',
      answer: 'Let Us Simulation is a multidisciplinary educational platform offering interactive virtual laboratories across physics, computer science, electrical and electronics engineering, mechanical engineering, biology, mathematics, and earth science.',
    },
    {
      question: 'Are the simulations free to use in classrooms and self-study?',
      answer: 'Yes. All simulations run directly in your browser without accounts, downloads, or plugins.',
    },
    {
      question: 'How do I find a specific simulation or topic?',
      answer: 'You can browse by academic discipline or use the Simulation Library search bar (press / anywhere on the site) to filter by keyword, subcategory, or difficulty level.',
    },
  ],

  wsReady: 'Interactive simulation ready',
  wsUnavailable: 'Simulation unavailable',
  wsReloading: 'Reloading simulation...',

  aboutMissionTitle: 'Our Educational Mission',
  aboutMissionBody: 'Students, teachers, and engineering learners often encounter complex concepts only as static textbook diagrams or formulas. Let Us Simulation bridges the gap between theory and intuition by turning those concepts into interactive browser-based instruments—allowing anyone to vary parameters, observe live responses, take measurements, and test hypotheses directly.',
  aboutLabsTitle: 'Multidisciplinary Virtual Labs',
  aboutAccuracyTitle: 'Scientific Accuracy & Transparency',
  aboutAccuracyBody: 'Simulations are built around established physical laws, numerical solvers, and algorithmic rules. Where models simplify real-world hardware or physiology, we clearly document those assumptions and limitations.',
  aboutClientTitle: 'Zero-Install Client-Side Access',
  aboutClientBody: 'All laboratories run directly in modern desktop, tablet, and mobile browsers using HTML5 Canvas and JavaScript—no accounts, plugins, or downloads required.',
  aboutGovTitle: 'Editorial & Platform Governance',
  aboutCtaTitle: 'Ready to start experimenting?',
  aboutCtaSub: 'Explore all interactive simulations across our STEM disciplines.',

  contactDirectEyebrow: 'Direct Communication',
  contactEmailTitle: 'Email the Platform Team',
  contactEmailBody: 'To protect your privacy, Let Us Simulation does not store form submissions in a third-party database. You can reach us directly at our official address below, and we aim to respond within 2–3 business days.',
  contactOpenEmail: 'Open Email Client',
  contactCopyAddr: 'Copy Address',
  contactCopiedAddr: 'Address copied!',
  contactHelpful: 'Helpful resources:',
  contactHelpEyebrow: 'How We Can Help',
  contactCommonTitle: 'Common Inquiries',
  contactGuidanceTitle: 'What to Include in Bug or Simulation Requests',
  contactGuidanceBody: 'When reporting a physics, math, or circuit edge case, please include the simulation URL, the parameter values you tested, and your browser or device type. For new laboratory requests, let us know the target curriculum level and key concepts you want visualized.',

  err404Title: '404 — Page Not Found',
  err404H1: 'Page not found',
  err404Body: 'The page or simulation URL you requested does not exist or may have moved. You can search all virtual labs or jump straight to a discipline below.',
  err404BackHome: 'Back to Home',
  err404Report: 'Report Broken Link',
  err500Title: '500 — Unexpected Server Error',
  err500H1: 'Something went wrong on our end',
  err500Body: 'We encountered an unexpected error while serving this request. Try reloading the page or returning to the Simulation Library.',
  err500Reload: 'Reload Page',
};

const es: PageContent = {
  statLabsLabel: 'Laboratorios Activos',
  statModules: 'Módulos',
  statDisciplinesLabel: 'Disciplinas',
  statFields: 'Áreas STEM',
  statRuntimeLabel: 'Ejecución',
  statRuntimeVal: 'HTML5 en el Navegador',
  benchCaption: 'BANCO DE INSTRUMENTOS · VISTA EN VIVO',
  benchInteractive: 'Interactivo',
  benchAngle: 'Ángulo θ:',
  benchFreq: 'Frec. f:',
  benchPause: 'Pausar',
  benchResume: 'Reanudar',

  engEyebrow: 'Estándares de Ingeniería',
  engTitle: 'Diseñado para precisión, velocidad y cero instalación',
  engSubtitle: 'Concebido como una plataforma seria de instrumentos virtuales, no como simples diagramas estáticos.',
  eng1Title: 'Entornos de Ejecución Aislados',
  eng1Desc: 'Cada simulación se ejecuta en su propio contenedor aislado, conservando la precisión numérica, el renderizado y el estado interno sin conflictos.',
  eng2Title: 'Instrumentación Cuantitativa de Laboratorio',
  eng2Desc: 'Trabaja con escalas Vernier, lupas de aumento 4×, galvanómetros, multímetros digitales, cronómetros y exportación CSV.',
  eng3Title: 'Registro Centralizado de Datos',
  eng3Desc: 'Todos los laboratorios, categorías, fórmulas y objetivos de aprendizaje se generan desde un único registro centralizado.',

  homeFaqHeading: 'Preguntas Frecuentes',
  homeFaqs: [
    {
      question: '¿Qué es Let Us Simulation?',
      answer: 'Let Us Simulation es una plataforma educativa multidisciplinaria con laboratorios virtuales interactivos de física, informática, electrónica, electricidad, ingeniería mecánica, biología, matemáticas y ciencias de la Tierra.',
    },
    {
      question: '¿Las simulaciones son gratuitas para aulas y autoaprendizaje?',
      answer: 'Sí. Todas las simulaciones funcionan directamente en tu navegador sin cuentas, descargas ni complementos.',
    },
    {
      question: '¿Cómo encuentro una simulación o tema específico?',
      answer: 'Puedes navegar por disciplina académica o usar el buscador de la Biblioteca de Simulaciones (pulsa / en cualquier página) para filtrar por palabra clave, subcategoría o nivel.',
    },
  ],

  wsReady: 'Simulación interactiva lista',
  wsUnavailable: 'Simulación no disponible',
  wsReloading: 'Recargando simulación...',

  aboutMissionTitle: 'Nuestra Misión Educativa',
  aboutMissionBody: 'Estudiantes, docentes e ingenieros suelen encontrar conceptos complejos solo en diagramas estáticos. Let Us Simulation une la teoría con la intuición convirtiendo esos conceptos en instrumentos interactivos en el navegador.',
  aboutLabsTitle: 'Laboratorios Virtuales Multidisciplinarios',
  aboutAccuracyTitle: 'Rigor Científico y Transparencia',
  aboutAccuracyBody: 'Las simulaciones se basan en leyes físicas, métodos numéricos y reglas algorítmicas establecidas, documentando claramente las hipótesis de cada modelo.',
  aboutClientTitle: 'Acceso Directo Sin Instalación',
  aboutClientBody: 'Todos los laboratorios funcionan en navegadores modernos de escritorio, tableta y móvil mediante HTML5 Canvas y JavaScript.',
  aboutGovTitle: 'Gobernanza Editorial y Plataforma',
  aboutCtaTitle: '¿Listo para experimentar?',
  aboutCtaSub: 'Explora todas las simulaciones interactivas en nuestras disciplinas STEM.',

  contactDirectEyebrow: 'Comunicación Directa',
  contactEmailTitle: 'Escribe al Equipo de la Plataforma',
  contactEmailBody: 'Para proteger tu privacidad, Let Us Simulation no almacena formularios en bases de datos externas. Escríbenos directamente a nuestra dirección oficial; respondemos en 2–3 días hábiles.',
  contactOpenEmail: 'Abrir Cliente de Correo',
  contactCopyAddr: 'Copiar Dirección',
  contactCopiedAddr: '¡Dirección copiada!',
  contactHelpful: 'Recursos útiles:',
  contactHelpEyebrow: 'Cómo Podemos Ayudar',
  contactCommonTitle: 'Consultas Frecuentes',
  contactGuidanceTitle: 'Qué Incluir en Reportes o Solicitudes',
  contactGuidanceBody: 'Al reportar un fallo físico, matemático o de circuito, incluye la URL de la simulación, los parámetros probados y tu navegador. Para nuevas propuestas, indica el nivel educativo y los conceptos clave.',

  err404Title: '404 — Página No Encontrada',
  err404H1: 'Página no encontrada',
  err404Body: 'La página o simulación solicitada no existe o ha sido movida. Puedes buscar en todos los laboratorios o ir directamente a una disciplina.',
  err404BackHome: 'Volver al Inicio',
  err404Report: 'Reportar Enlace Roto',
  err500Title: '500 — Error Inesperado del Servidor',
  err500H1: 'Algo salió mal en nuestro servidor',
  err500Body: 'Ocurrió un error inesperado al procesar esta solicitud. Intenta recargar la página o volver a la Biblioteca de Simulaciones.',
  err500Reload: 'Recargar Página',
};

const fr: PageContent = {
  statLabsLabel: 'Laboratoires Actifs',
  statModules: 'Modules',
  statDisciplinesLabel: 'Disciplines',
  statFields: 'Domaines STEM',
  statRuntimeLabel: 'Exécution',
  statRuntimeVal: 'HTML5 côté client',
  benchCaption: 'BANC D’INSTRUMENTS · APERÇU EN DIRECT',
  benchInteractive: 'Interactif',
  benchAngle: 'Angle θ :',
  benchFreq: 'Fréq. f :',
  benchPause: 'Pause',
  benchResume: 'Reprendre',

  engEyebrow: 'Normes d’Ingénierie',
  engTitle: 'Conçu pour la précision, la rapidité et zéro installation',
  engSubtitle: 'Pensé comme un véritable banc d’instruments virtuels plutôt qu’une suite de schémas figés.',
  eng1Title: 'Environnements d’Exécution Isolés',
  eng1Desc: 'Chaque simulation s’exécute dans son propre conteneur isolé, préservant la précision des calculs et le rendu sans interférence.',
  eng2Title: 'Instrumentation Quantitative de Laboratoire',
  eng2Desc: 'Manipulez des verniers, loupes 4×, galvanomètres, multimètres numériques, chronomètres et exports CSV.',
  eng3Title: 'Registre Centralisé',
  eng3Desc: 'Tous les laboratoires, catégories, formules et objectifs pédagogiques proviennent d’un registre unique et structuré.',

  homeFaqHeading: 'Questions Fréquentes',
  homeFaqs: [
    {
      question: 'Qu’est-ce que Let Us Simulation ?',
      answer: 'Let Us Simulation est une plateforme éducative pluridisciplinaire proposant des laboratoires virtuels interactifs en physique, informatique, électronique, génie électrique, mécanique, biologie, mathématiques et sciences de la Terre.',
    },
    {
      question: 'Les simulations sont-elles gratuites pour les cours et l’auto-apprentissage ?',
      answer: 'Oui. Toutes les simulations fonctionnent directement dans votre navigateur sans compte, téléchargement ni extension.',
    },
    {
      question: 'Comment trouver une simulation ou un sujet précis ?',
      answer: 'Parcourez les disciplines ou utilisez la barre de recherche de la bibliothèque (appuyez sur / partout sur le site) pour filtrer par mot-clé ou niveau.',
    },
  ],

  wsReady: 'Simulation interactive prête',
  wsUnavailable: 'Simulation indisponible',
  wsReloading: 'Rechargement de la simulation...',

  aboutMissionTitle: 'Notre Mission Éducative',
  aboutMissionBody: 'Les étudiants et enseignants rencontrent souvent des notions complexes sous forme de schémas statiques. Let Us Simulation transforme ces concepts en instruments interactifs dans le navigateur.',
  aboutLabsTitle: 'Laboratoires Virtuels Pluridisciplinaires',
  aboutAccuracyTitle: 'Rigueur Scientifique & Transparence',
  aboutAccuracyBody: 'Nos simulations reposent sur des lois physiques établies, des solveurs numériques et des algorithmes éprouvés.',
  aboutClientTitle: 'Accès Direct Sans Installation',
  aboutClientBody: 'Tous les laboratoires fonctionnent sur ordinateur, tablette et mobile grâce à HTML5 Canvas et JavaScript.',
  aboutGovTitle: 'Gouvernance Éditoriale',
  aboutCtaTitle: 'Prêt à expérimenter ?',
  aboutCtaSub: 'Explorez toutes nos simulations interactives dans l’ensemble des disciplines STEM.',

  contactDirectEyebrow: 'Communication Directe',
  contactEmailTitle: 'Contacter l’Équipe',
  contactEmailBody: 'Pour protéger votre vie privée, Let Us Simulation ne stocke aucun formulaire dans une base tierce. Écrivez-nous directement ; nous répondons sous 2 à 3 jours ouvrés.',
  contactOpenEmail: 'Ouvrir la Messagerie',
  contactCopyAddr: 'Copier l’Adresse',
  contactCopiedAddr: 'Adresse copiée !',
  contactHelpful: 'Ressources utiles :',
  contactHelpEyebrow: 'Comment Nous Aider',
  contactCommonTitle: 'Demandes Courantes',
  contactGuidanceTitle: 'Informations Utiles pour Vos Demandes',
  contactGuidanceBody: 'Pour signaler un bug, indiquez l’URL de la simulation, les paramètres testés et votre navigateur. Pour proposer un labo, précisez le niveau scolaire et les notions visées.',

  err404Title: '404 — Page Introuvable',
  err404H1: 'Page introuvable',
  err404Body: 'La page ou la simulation demandée n’existe pas ou a été déplacée.',
  err404BackHome: 'Retour à l’Accueil',
  err404Report: 'Signaler un Lien Cassé',
  err500Title: '500 — Erreur Serveur Inattendue',
  err500H1: 'Un problème est survenu de notre côté',
  err500Body: 'Une erreur inattendue s’est produite. Rechargez la page ou revenez à la bibliothèque.',
  err500Reload: 'Recharger la Page',
};

const de: PageContent = {
  statLabsLabel: 'Aktive Labore',
  statModules: 'Module',
  statDisciplinesLabel: 'Fachgebiete',
  statFields: 'MINT-Bereiche',
  statRuntimeLabel: 'Laufzeit',
  statRuntimeVal: 'Clientseitiges HTML5',
  benchCaption: 'INSTRUMENTENBANK · LIVE-VORSCHAU',
  benchInteractive: 'Interaktiv',
  benchAngle: 'Winkel θ:',
  benchFreq: 'Freq. f:',
  benchPause: 'Pause',
  benchResume: 'Fortsetzen',

  engEyebrow: 'Technische Standards',
  engTitle: 'Entwickelt für Präzision, Tempo und sofortigen Start',
  engSubtitle: 'Konzipiert als vollwertige virtuelle Messplattform statt statischer Lehrbuchgrafiken.',
  eng1Title: 'Isolierte Sandbox-Umgebungen',
  eng1Desc: 'Jede Simulation läuft in einem eigenen isolierten Container und bewahrt exakte Berechnungen ohne Stilkonflikte.',
  eng2Title: 'Quantitative Laborinstrumente',
  eng2Desc: 'Arbeiten Sie mit Nonius-Skalen, 4×-Lupen, Galvanometern, Digitalmultimetern, Stoppuhren und CSV-Export.',
  eng3Title: 'Datengetriebenes Register',
  eng3Desc: 'Alle Labore, Kategorien, Formeln und Lernziele stammen aus einem zentralen, sauber erweiterbaren Register.',

  homeFaqHeading: 'Häufig gestellte Fragen',
  homeFaqs: [
    {
      question: 'Was ist Let Us Simulation?',
      answer: 'Let Us Simulation ist eine multidisziplinäre Bildungsplattform mit interaktiven virtuellen Laboren für Physik, Informatik, Elektronik, Elektrotechnik, Maschinenbau, Biologie, Mathematik und Geowissenschaften.',
    },
    {
      question: 'Sind die Simulationen für Unterricht und Selbststudium kostenlos?',
      answer: 'Ja. Alle Simulationen laufen direkt im Browser ohne Registrierung, Downloads oder Plugins.',
    },
    {
      question: 'Wie finde ich eine bestimmte Simulation oder ein Thema?',
      answer: 'Wählen Sie ein Fachgebiet oder nutzen Sie die Suchleiste der Simulationsbibliothek (drücken Sie / überall auf der Seite).',
    },
  ],

  wsReady: 'Interaktive Simulation bereit',
  wsUnavailable: 'Simulation nicht verfügbar',
  wsReloading: 'Simulation wird neu geladen...',

  aboutMissionTitle: 'Unsere Bildungsmission',
  aboutMissionBody: 'Komplexe Themen erscheinen oft nur als statische Grafiken. Let Us Simulation verwandelt sie in interaktive Messinstrumente direkt im Browser.',
  aboutLabsTitle: 'Multidisziplinäre virtuelle Labore',
  aboutAccuracyTitle: 'Wissenschaftliche Präzision & Transparenz',
  aboutAccuracyBody: 'Alle Simulationen basieren auf etablierten physikalischen Gesetzen, numerischen Lösern und dokumentierten Modellannahmen.',
  aboutClientTitle: 'Direktzugriff ohne Installation',
  aboutClientBody: 'Alle Labore laufen auf Desktop, Tablet und Smartphone mit HTML5 Canvas und JavaScript.',
  aboutGovTitle: 'Redaktionelle Grundsätze',
  aboutCtaTitle: 'Bereit zum Experimentieren?',
  aboutCtaSub: 'Entdecken Sie alle interaktiven Simulationen unserer MINT-Fachgebiete.',

  contactDirectEyebrow: 'Direkte Kommunikation',
  contactEmailTitle: 'E-Mail an das Plattform-Team',
  contactEmailBody: 'Zum Schutz Ihrer Privatsphäre speichert Let Us Simulation keine Formulardaten bei Dritten. Schreiben Sie uns direkt; wir antworten in 2–3 Werktagen.',
  contactOpenEmail: 'E-Mail-Programm öffnen',
  contactCopyAddr: 'Adresse kopieren',
  contactCopiedAddr: 'Adresse kopiert!',
  contactHelpful: 'Hilfreiche Ressourcen:',
  contactHelpEyebrow: 'Wie wir helfen können',
  contactCommonTitle: 'Häufige Anfragen',
  contactGuidanceTitle: 'Hinweise für Fehlerberichte & Vorschläge',
  contactGuidanceBody: 'Bitte nennen Sie bei Fehlermeldungen die Simulations-URL, die getesteten Parameter und Ihren Browser.',

  err404Title: '404 — Seite nicht gefunden',
  err404H1: 'Seite nicht gefunden',
  err404Body: 'Die angeforderte Seite oder Simulation existiert nicht oder wurde verschoben.',
  err404BackHome: 'Zur Startseite',
  err404Report: 'Defekten Link melden',
  err500Title: '500 — Unerwarteter Serverfehler',
  err500H1: 'Auf unserer Seite ist ein Fehler aufgetreten',
  err500Body: 'Bitte laden Sie die Seite neu oder kehren Sie zur Simulationsbibliothek zurück.',
  err500Reload: 'Seite neu laden',
};

const pt: PageContent = {
  statLabsLabel: 'Laboratórios Ativos',
  statModules: 'Módulos',
  statDisciplinesLabel: 'Disciplinas',
  statFields: 'Áreas STEM',
  statRuntimeLabel: 'Execução',
  statRuntimeVal: 'HTML5 no Navegador',
  benchCaption: 'BANCADA DE INSTRUMENTOS · PRÉVIA AO VIVO',
  benchInteractive: 'Interativo',
  benchAngle: 'Ângulo θ:',
  benchFreq: 'Freq. f:',
  benchPause: 'Pausar',
  benchResume: 'Continuar',

  engEyebrow: 'Padrões de Engenharia',
  engTitle: 'Construído para precisão, velocidade e zero instalação',
  engSubtitle: 'Projetado como uma plataforma séria de instrumentos virtuais, não apenas diagramas estáticos.',
  eng1Title: 'Ambientes Isolados de Execução',
  eng1Desc: 'Cada simulação roda em seu próprio contêiner isolado, preservando cálculos de precisão e renderização sem conflitos.',
  eng2Title: 'Instrumentação Quantitativa',
  eng2Desc: 'Trabalhe com escalas Vernier, lupas 4×, galvanômetros, multímetros digitais, cronômetros e exportação CSV.',
  eng3Title: 'Registro Orientado a Dados',
  eng3Desc: 'Todos os laboratórios, categorias, fórmulas e objetivos são gerados a partir de um registro centralizado.',

  homeFaqHeading: 'Perguntas Frequentes',
  homeFaqs: [
    {
      question: 'O que é o Let Us Simulation?',
      answer: 'Let Us Simulation é uma plataforma educacional multidisciplinar com laboratórios virtuais interativos de física, computação, eletrônica, elétrica, engenharia mecânica, biologia, matemática e ciências da Terra.',
    },
    {
      question: 'As simulações são gratuitas para salas de aula e estudo individual?',
      answer: 'Sim. Todas as simulações funcionam diretamente no navegador sem contas, downloads ou plugins.',
    },
    {
      question: 'Como encontro uma simulação ou tópico específico?',
      answer: 'Navegue por disciplina ou use a barra de pesquisa na Biblioteca de Simulações (pressione / em qualquer página).',
    },
  ],

  wsReady: 'Simulação interativa pronta',
  wsUnavailable: 'Simulação indisponível',
  wsReloading: 'Recarregando simulação...',

  aboutMissionTitle: 'Nossa Missão Educacional',
  aboutMissionBody: 'Conceitos complexos costumam aparecer apenas em diagramas estáticos. O Let Us Simulation transforma essas ideias em instrumentos interativos no navegador.',
  aboutLabsTitle: 'Laboratórios Virtuais Multidisciplinares',
  aboutAccuracyTitle: 'Precisão Científica e Transparência',
  aboutAccuracyBody: 'Nossas simulações seguem leis físicas estabelecidas, métodos numéricos e algoritmos validados.',
  aboutClientTitle: 'Acesso Direto Sem Instalação',
  aboutClientBody: 'Todos os laboratórios funcionam em computadores, tablets e celulares usando HTML5 Canvas e JavaScript.',
  aboutGovTitle: 'Governança Editorial',
  aboutCtaTitle: 'Pronto para experimentar?',
  aboutCtaSub: 'Explore todas as simulações interativas nas disciplinas STEM.',

  contactDirectEyebrow: 'Comunicação Direta',
  contactEmailTitle: 'Envie um E-mail para a Equipe',
  contactEmailBody: 'Para proteger sua privacidade, não armazenamos formulários em bancos externos. Escreva diretamente; respondemos em 2–3 dias úteis.',
  contactOpenEmail: 'Abrir Cliente de E-mail',
  contactCopyAddr: 'Copiar Endereço',
  contactCopiedAddr: 'Endereço copiado!',
  contactHelpful: 'Recursos úteis:',
  contactHelpEyebrow: 'Como Podemos Ajudar',
  contactCommonTitle: 'Dúvidas Comuns',
  contactGuidanceTitle: 'O que Incluir em Relatos ou Pedidos',
  contactGuidanceBody: 'Ao relatar um erro, inclua a URL da simulação, os valores testados e seu navegador.',

  err404Title: '404 — Página Não Encontrada',
  err404H1: 'Página não encontrada',
  err404Body: 'A página ou simulação solicitada não existe ou foi movida.',
  err404BackHome: 'Voltar ao Início',
  err404Report: 'Reportar Link Quebrado',
  err500Title: '500 — Erro Inesperado do Servidor',
  err500H1: 'Algo deu errado do nosso lado',
  err500Body: 'Ocorreu um erro inesperado. Tente recarregar a página ou voltar à Biblioteca.',
  err500Reload: 'Recarregar Página',
};

const it: PageContent = {
  statLabsLabel: 'Laboratori Attivi',
  statModules: 'Moduli',
  statDisciplinesLabel: 'Discipline',
  statFields: 'Ambiti STEM',
  statRuntimeLabel: 'Esecuzione',
  statRuntimeVal: 'HTML5 lato client',
  benchCaption: 'BANCO STRUMENTI · ANTEPRIMA LIVE',
  benchInteractive: 'Interattivo',
  benchAngle: 'Angolo θ:',
  benchFreq: 'Freq. f:',
  benchPause: 'Pausa',
  benchResume: 'Riprendi',

  engEyebrow: 'Standard Ingegneristici',
  engTitle: 'Progettato per precisione, velocità e zero configurazione',
  engSubtitle: 'Pensato come una vera piattaforma di strumenti virtuali anziché semplici schemi statici.',
  eng1Title: 'Sandbox di Esecuzione Isolate',
  eng1Desc: 'Ogni simulazione gira in un contenitore isolato, preservando calcoli di precisione e stato interno senza conflitti.',
  eng2Title: 'Strumentazione Quantitativa',
  eng2Desc: 'Lavora con scale Nonio/Vernier, lenti 4×, galvanometri, multimetri digitali, cronometri ed esportazione CSV.',
  eng3Title: 'Registro Centralizzato',
  eng3Desc: 'Tutti i laboratori, categorie, formule e obiettivi didattici derivano da un unico registro strutturato.',

  homeFaqHeading: 'Domande Frequenti',
  homeFaqs: [
    {
      question: 'Che cos’è Let Us Simulation?',
      answer: 'Let Us Simulation è una piattaforma educativa multidisciplinare con laboratori virtuali interattivi per fisica, informatica, elettronica, elettrotecnica, ingegneria meccanica, biologia, matematica e scienze della Terra.',
    },
    {
      question: 'Le simulazioni sono gratuite per scuole e studio autonomo?',
      answer: 'Sì. Tutte le simulazioni funzionano nel browser senza account, download o plugin.',
    },
    {
      question: 'Come trovo una simulazione o un argomento specifico?',
      answer: 'Sfoglia per disciplina oppure usa la barra di ricerca nella Libreria Simulazioni (premi / ovunque sul sito).',
    },
  ],

  wsReady: 'Simulazione interattiva pronta',
  wsUnavailable: 'Simulazione non disponibile',
  wsReloading: 'Ricaricamento simulazione...',

  aboutMissionTitle: 'La Nostra Missione Educativa',
  aboutMissionBody: 'I concetti scientifici complessi appaiono spesso solo su schemi statici. Let Us Simulation li trasforma in strumenti interattivi nel browser.',
  aboutLabsTitle: 'Laboratori Virtuali Multidisciplinari',
  aboutAccuracyTitle: 'Accuratezza Scientifica e Trasparenza',
  aboutAccuracyBody: 'Le simulazioni si basano su leggi fisiche consolidate, risolutori numerici e ipotesi documentate.',
  aboutClientTitle: 'Accesso Diretto Senza Installazione',
  aboutClientBody: 'Tutti i laboratori funzionano su desktop, tablet e smartphone con HTML5 Canvas e JavaScript.',
  aboutGovTitle: 'Gestione Editoriale',
  aboutCtaTitle: 'Pronto a sperimentare?',
  aboutCtaSub: 'Esplora tutte le simulazioni interattive nelle nostre discipline STEM.',

  contactDirectEyebrow: 'Comunicazione Diretta',
  contactEmailTitle: 'Scrivi al Team della Piattaforma',
  contactEmailBody: 'Per tutelare la privacy, non salviamo moduli su database esterni. Scrivici direttamente; rispondiamo in 2–3 giorni lavorativi.',
  contactOpenEmail: 'Apri Client Email',
  contactCopyAddr: 'Copia Indirizzo',
  contactCopiedAddr: 'Indirizzo copiato!',
  contactHelpful: 'Risorse utili:',
  contactHelpEyebrow: 'Come Possiamo Aiutare',
  contactCommonTitle: 'Richieste Comuni',
  contactGuidanceTitle: 'Cosa Includere nelle Segnalazioni',
  contactGuidanceBody: 'Quando segnali un problema, indica l’URL della simulazione, i parametri impostati e il browser utilizzato.',

  err404Title: '404 — Pagina Non Trovata',
  err404H1: 'Pagina non trovata',
  err404Body: 'La pagina o simulazione richiesta non esiste o è stata spostata.',
  err404BackHome: 'Torna alla Home',
  err404Report: 'Segnala Link Non Valido',
  err500Title: '500 — Errore Imprevisto del Server',
  err500H1: 'Qualcosa è andato storto',
  err500Body: 'Si è verificato un errore imprevisto. Ricarica la pagina o torna alla Libreria.',
  err500Reload: 'Ricarica Pagina',
};

const ru: PageContent = {
  statLabsLabel: 'Активных лабораторий',
  statModules: 'модуля',
  statDisciplinesLabel: 'Дисциплин',
  statFields: 'направлений STEM',
  statRuntimeLabel: 'Среда',
  statRuntimeVal: 'Клиентский HTML5',
  benchCaption: 'ПРИБОРНЫЙ СТЕНД · ПРЕДПРОСМОТР',
  benchInteractive: 'Интерактивно',
  benchAngle: 'Угол θ:',
  benchFreq: 'Част. f:',
  benchPause: 'Пауза',
  benchResume: 'Продолжить',

  engEyebrow: 'Инженерные стандарты',
  engTitle: 'Создано для точности, скорости и работы без установки',
  engSubtitle: 'Платформа спроектирована как полноценный виртуальный приборный комплекс, а не набор статичных схем.',
  eng1Title: 'Изолированные среды выполнения',
  eng1Desc: 'Каждая симуляция работает в отдельном изолированном контейнере, сохраняя точность расчётов и состояние.',
  eng2Title: 'Количественные измерительные приборы',
  eng2Desc: 'Используйте шкалы нониуса, лупы 4×, гальванометры, цифровые мультиметры, секундомеры и экспорт CSV.',
  eng3Title: 'Единый реестр данных',
  eng3Desc: 'Все лаборатории, категории, формулы и учебные цели формируются из централизованного реестра.',

  homeFaqHeading: 'Часто задаваемые вопросы',
  homeFaqs: [
    {
      question: 'Что такое Let Us Simulation?',
      answer: 'Let Us Simulation — мультидисциплинарная образовательная платформа с виртуальными лабораториями по физике, информатике, электронике, электротехнике, механике, биологии, математике и наукам о Земле.',
    },
    {
      question: 'Бесплатны ли симуляции для занятий и самообучения?',
      answer: 'Да. Все симуляции работают прямо в браузере без регистрации, скачивания и плагинов.',
    },
    {
      question: 'Как найти нужную симуляцию или тему?',
      answer: 'Выберите дисциплину или воспользуйтесь строкой поиска в Библиотеке симуляций (нажмите / на любой странице).',
    },
  ],

  wsReady: 'Интерактивная симуляция готова',
  wsUnavailable: 'Симуляция недоступна',
  wsReloading: 'Перезагрузка симуляции...',

  aboutMissionTitle: 'Наша образовательная миссия',
  aboutMissionBody: 'Сложные научные понятия часто даются лишь в виде статичных иллюстраций. Let Us Simulation превращает их в интерактивные браузерные приборы.',
  aboutLabsTitle: 'Мультидисциплинарные лаборатории',
  aboutAccuracyTitle: 'Научная точность и прозрачность',
  aboutAccuracyBody: 'Симуляции основаны на проверенных физических законах, численных методах и алгоритмах.',
  aboutClientTitle: 'Доступ без установки',
  aboutClientBody: 'Все лаборатории работают на компьютерах, планшетах и смартфонах на базе HTML5 Canvas и JavaScript.',
  aboutGovTitle: 'Редакционные стандарты',
  aboutCtaTitle: 'Готовы к экспериментам?',
  aboutCtaSub: 'Откройте все интерактивные симуляции по направлениям STEM.',

  contactDirectEyebrow: 'Прямая связь',
  contactEmailTitle: 'Написать команде платформы',
  contactEmailBody: 'Для защиты конфиденциальности мы не храним данные форм на сторонних серверах. Пишите напрямую на наш официальный адрес — отвечаем за 2–3 рабочих дня.',
  contactOpenEmail: 'Открыть почту',
  contactCopyAddr: 'Копировать адрес',
  contactCopiedAddr: 'Адрес скопирован!',
  contactHelpful: 'Полезные разделы:',
  contactHelpEyebrow: 'Чем мы можем помочь',
  contactCommonTitle: 'Частые обращения',
  contactGuidanceTitle: 'Что указать в сообщении об ошибке',
  contactGuidanceBody: 'При сообщении об ошибке укажите URL симуляции, заданные параметры и ваш браузер.',

  err404Title: '404 — Страница не найдена',
  err404H1: 'Страница не найдена',
  err404Body: 'Запрошенная страница или симуляция не существует или была перемещена.',
  err404BackHome: 'На главную',
  err404Report: 'Сообщить о битой ссылке',
  err500Title: '500 — Ошибка сервера',
  err500H1: 'Что-то пошло не так на нашей стороне',
  err500Body: 'Произошла непредвиденная ошибка. Попробуйте обновить страницу или вернуться в библиотеку.',
  err500Reload: 'Обновить страницу',
};

const zhCn: PageContent = {
  statLabsLabel: '活跃实验室',
  statModules: '个模块',
  statDisciplinesLabel: '学科领域',
  statFields: '大 STEM 学科',
  statRuntimeLabel: '运行环境',
  statRuntimeVal: '浏览器端 HTML5',
  benchCaption: '仪器工作台 · 实时预览',
  benchInteractive: '交互式',
  benchAngle: '角度 θ:',
  benchFreq: '频率 f:',
  benchPause: '暂停',
  benchResume: '继续',

  engEyebrow: '工程标准',
  engTitle: '为精确、高速与零配置而生',
  engSubtitle: '定位为严谨的虚拟仪器实验平台，而非静态教材插图集合。',
  eng1Title: '独立沙箱运行环境',
  eng1Desc: '每个仿真都在独立的沙箱容器中运行，完整保留数值精度、画布渲染与内部状态。',
  eng2Title: '定量实验仪器工具',
  eng2Desc: '提供游标刻度、4× 光学放大镜、检流计、数字万用表、秒表与 CSV 数据导出。',
  eng3Title: '数据驱动中心注册表',
  eng3Desc: '所有实验室、分类、公式与学习目标均由统一的中央注册表自动生成。',

  homeFaqHeading: '常见问题',
  homeFaqs: [
    {
      question: '什么是 Let Us Simulation？',
      answer: 'Let Us Simulation 是一个跨学科教育平台，提供物理、计算机科学、电子、电气、机械工程、生物、数学与地球科学的交互式虚拟实验室。',
    },
    {
      question: '这些仿真实验是否免费用于课堂教学与自学？',
      answer: '是的。所有仿真均直接在浏览器中运行，无需注册、下载或安装插件。',
    },
    {
      question: '如何快速找到特定仿真或主题？',
      answer: '您可以按学科浏览，或在仿真实验室库中使用搜索栏（在任意页面按 / 键）按关键词或难度筛选。',
    },
  ],

  wsReady: '交互式仿真已就绪',
  wsUnavailable: '仿真暂不可用',
  wsReloading: '正在重新加载仿真...',

  aboutMissionTitle: '我们的教育使命',
  aboutMissionBody: '学生与教师常只能通过静态插图学习复杂原理。Let Us Simulation 将理论转化为浏览器中的交互式实验仪器，让学习者直接调节参数、观察现象并验证假设。',
  aboutLabsTitle: '跨学科虚拟实验室',
  aboutAccuracyTitle: '科学严谨性与透明度',
  aboutAccuracyBody: '仿真基于公认的物理定律、数值求解器与算法规则构建，并清晰说明模型假设。',
  aboutClientTitle: '免安装纯客户端访问',
  aboutClientBody: '所有实验室基于 HTML5 Canvas 与 JavaScript，在桌面、平板和手机浏览器中均可流畅运行。',
  aboutGovTitle: '平台治理与规范',
  aboutCtaTitle: '准备好开始实验了吗？',
  aboutCtaSub: '探索涵盖多个 STEM 学科的全部交互式仿真。',

  contactDirectEyebrow: '直接联系',
  contactEmailTitle: '发送邮件至平台团队',
  contactEmailBody: '为保护您的隐私，Let Us Simulation 不在第三方数据库中存储表单。请直接发送邮件至官方邮箱，我们通常在 2–3 个工作日内回复。',
  contactOpenEmail: '打开邮件客户端',
  contactCopyAddr: '复制邮箱地址',
  contactCopiedAddr: '已复制邮箱地址！',
  contactHelpful: '常用链接：',
  contactHelpEyebrow: '我们可以如何协助',
  contactCommonTitle: '常见咨询',
  contactGuidanceTitle: '提交反馈或实验需求时请包含',
  contactGuidanceBody: '反馈问题时请附上仿真链接、测试参数与浏览器类型；申请新实验时请说明适用学段与核心知识点。',

  err404Title: '404 — 页面未找到',
  err404H1: '页面未找到',
  err404Body: '您访问的页面或仿真链接不存在或已移动。您可以搜索全部实验或直接选择学科。',
  err404BackHome: '返回首页',
  err404Report: '反馈失效链接',
  err500Title: '500 — 服务器异常',
  err500H1: '服务器出现意外错误',
  err500Body: '处理请求时发生异常，请尝试刷新页面或返回仿真实验室库。',
  err500Reload: '刷新页面',
};

const zhTw: PageContent = {
  statLabsLabel: '活躍實驗室',
  statModules: '個模組',
  statDisciplinesLabel: '學科領域',
  statFields: '大 STEM 學科',
  statRuntimeLabel: '執行環境',
  statRuntimeVal: '瀏覽器端 HTML5',
  benchCaption: '儀器工作台 · 即時預覽',
  benchInteractive: '互動式',
  benchAngle: '角度 θ:',
  benchFreq: '頻率 f:',
  benchPause: '暫停',
  benchResume: '繼續',

  engEyebrow: '工程標準',
  engTitle: '為精確、高速與零安裝而生',
  engSubtitle: '定位為嚴謹的虛擬儀器實驗平台，而非靜態教材插圖集合。',
  eng1Title: '獨立沙箱執行環境',
  eng1Desc: '每個模擬皆在獨立的沙箱容器中執行，完整保留數值精度、畫布渲染與內部狀態。',
  eng2Title: '定量實驗儀器工具',
  eng2Desc: '提供游標刻度、4× 光學放大鏡、檢流計、數位萬用電錶、碼錶與 CSV 資料匯出。',
  eng3Title: '資料驅動中心註冊表',
  eng3Desc: '所有實驗室、分類、公式與學習目標均由統一的中央註冊表自動生成。',

  homeFaqHeading: '常見問題',
  homeFaqs: [
    {
      question: '什麼是 Let Us Simulation？',
      answer: 'Let Us Simulation 是一個跨學科教育平台，提供物理、資訊科學、電子、電機、機械工程、生物、數學與地球科學的互動式虛擬實驗室。',
    },
    {
      question: '這些模擬實驗是否免費供課堂教學與自學使用？',
      answer: '是的。所有模擬均直接在瀏覽器中執行，無需註冊、下載或安裝外掛程式。',
    },
    {
      question: '如何快速找到特定模擬或主題？',
      answer: '您可以依學科瀏覽，或在模擬實驗室庫中使用搜尋列（在任意頁面按 / 鍵）依關鍵字或難度篩選。',
    },
  ],

  wsReady: '互動式模擬已就緒',
  wsUnavailable: '模擬暫時無法使用',
  wsReloading: '正在重新載入模擬...',

  aboutMissionTitle: '我們的教育使命',
  aboutMissionBody: '學生與教師常只能透過靜態插圖學習複雜原理。Let Us Simulation 將理論轉化為瀏覽器中的互動式實驗儀器，讓學習者直接調整參數並驗證假設。',
  aboutLabsTitle: '跨學科虛擬實驗室',
  aboutAccuracyTitle: '科學嚴謹性與透明度',
  aboutAccuracyBody: '模擬依據公認的物理定律、數值求解器與演算法規則建構，並清楚說明模型假設。',
  aboutClientTitle: '免安裝純用戶端存取',
  aboutClientBody: '所有實驗室基於 HTML5 Canvas 與 JavaScript，在桌機、平板與手機瀏覽器皆可流暢執行。',
  aboutGovTitle: '平台治理與規範',
  aboutCtaTitle: '準備好開始實驗了嗎？',
  aboutCtaSub: '探索涵蓋多個 STEM 學科的全部互動式模擬。',

  contactDirectEyebrow: '直接聯絡',
  contactEmailTitle: '寄信至平台團隊',
  contactEmailBody: '為保護您的隱私，Let Us Simulation 不在第三方資料庫儲存表單。請直接寄信至官方信箱，我們通常於 2–3 個工作天內回覆。',
  contactOpenEmail: '開啟郵件程式',
  contactCopyAddr: '複製信箱位址',
  contactCopiedAddr: '已複製信箱位址！',
  contactHelpful: '常用資源：',
  contactHelpEyebrow: '我們能如何協助',
  contactCommonTitle: '常見諮詢',
  contactGuidanceTitle: '回報問題或提出需求時請附上',
  contactGuidanceBody: '回報問題時請附上模擬網址、測試參數與瀏覽器類型；申請新實驗時請說明適用程度與核心概念。',

  err404Title: '404 — 找不到頁面',
  err404H1: '找不到頁面',
  err404Body: '您造訪的頁面或模擬連結不存在或已移動。您可以搜尋全部實驗或直接選擇學科。',
  err404BackHome: '返回首頁',
  err404Report: '回報失效連結',
  err500Title: '500 — 伺服器發生錯誤',
  err500H1: '伺服器發生預期外錯誤',
  err500Body: '處理請求時發生異常，請重新載入頁面或返回模擬實驗室庫。',
  err500Reload: '重新載入頁面',
};

const ja: PageContent = {
  statLabsLabel: '稼働ラボ数',
  statModules: 'モジュール',
  statDisciplinesLabel: '専門分野',
  statFields: 'STEM分野',
  statRuntimeLabel: '動作環境',
  statRuntimeVal: 'ブラウザ HTML5',
  benchCaption: '計測ベンチ · ライブプレビュー',
  benchInteractive: '対話型',
  benchAngle: '角度 θ:',
  benchFreq: '周波数 f:',
  benchPause: '一時停止',
  benchResume: '再開',

  engEyebrow: 'エンジニアリング基準',
  engTitle: '高精度・高速・セットアップ不要',
  engSubtitle: '静的な図解集ではなく、本格的な仮想計測プラットフォームとして設計されています。',
  eng1Title: '独立したサンドボックス環境',
  eng1Desc: '各シミュレーションは独立したコンテナ内で動作し、数値計算精度や描画状態を干渉なく維持します。',
  eng2Title: '定量的な実験計測ツール',
  eng2Desc: 'バーニア目盛、4倍ルーペ、検流計、デジタルマルチメータ、ストップウォッチ、CSV出力に対応。',
  eng3Title: 'データ駆動型レジストリ',
  eng3Desc: 'すべてのラボ、カテゴリ、公式、学習目標は単一の中央レジストリから自動生成されます。',

  homeFaqHeading: 'よくある質問',
  homeFaqs: [
    {
      question: 'Let Us Simulation とは何ですか？',
      answer: '物理、情報工学、電子工学、電気工学、機械工学、生物学、数学、地球科学の対話型仮想実験室を提供する教育プラットフォームです。',
    },
    {
      question: '授業や自習で無料で利用できますか？',
      answer: 'はい。アカウント登録やダウンロード、プラグインなしでブラウザから直接無料で利用できます。',
    },
    {
      question: '目的のシミュレーションやトピックをどう探せますか？',
      answer: '分野別ページから探すか、シミュレーション一覧の検索バー（任意のページで / キー）を使ってキーワードや難易度で絞り込めます。',
    },
  ],

  wsReady: 'シミュレーション準備完了',
  wsUnavailable: 'シミュレーションを利用できません',
  wsReloading: '再読み込み中...',

  aboutMissionTitle: '教育ミッション',
  aboutMissionBody: '複雑な科学概念は静的な図だけで理解するのが難しいことがあります。Let Us Simulation はそれらをブラウザ上の対話型計測器へと変え、直感的な理解を助けます。',
  aboutLabsTitle: '学際的な仮想実験室',
  aboutAccuracyTitle: '科学的正確性と透明性',
  aboutAccuracyBody: '確立された物理法則、数値ソルバー、アルゴリズムに基づき、モデルの前提条件も明記しています。',
  aboutClientTitle: 'インストール不要のアクセス',
  aboutClientBody: 'HTML5 Canvas と JavaScript により、PC・タブレット・スマートフォンのブラウザで直接動作します。',
  aboutGovTitle: '運営とガバナンス',
  aboutCtaTitle: '実験を始めましょう',
  aboutCtaSub: 'STEM分野のすべてのインタラクティブ・シミュレーションをご覧ください。',

  contactDirectEyebrow: '直接のお問い合わせ',
  contactEmailTitle: '運営チームへメールする',
  contactEmailBody: 'プライバシー保護のため、外部データベースにフォーム送信内容を保存しません。下記メールアドレスへ直接ご連絡ください（通常2〜3営業日以内に返信）。',
  contactOpenEmail: 'メールソフトを開く',
  contactCopyAddr: 'アドレスをコピー',
  contactCopiedAddr: 'コピーしました！',
  contactHelpful: '関連ページ:',
  contactHelpEyebrow: 'サポート内容',
  contactCommonTitle: 'よくあるお問い合わせ',
  contactGuidanceTitle: '不具合報告・要望時に記載いただく情報',
  contactGuidanceBody: '不具合の場合はシミュレーションURL、入力パラメータ、ブラウザ環境をお知らせください。',

  err404Title: '404 — ページが見つかりません',
  err404H1: 'ページが見つかりません',
  err404Body: 'お探しのページまたはシミュレーションは存在しないか移動した可能性があります。',
  err404BackHome: 'ホームへ戻る',
  err404Report: 'リンク切れを報告',
  err500Title: '500 — サーバーエラー',
  err500H1: 'サーバー側でエラーが発生しました',
  err500Body: 'リクエストの処理中に予期しないエラーが発生しました。再読み込みするか一覧へお戻りください。',
  err500Reload: 'ページを再読み込み',
};

const ko: PageContent = {
  statLabsLabel: '활성 실험실',
  statModules: '개 모듈',
  statDisciplinesLabel: '학문 분야',
  statFields: '개 STEM 분야',
  statRuntimeLabel: '실행 환경',
  statRuntimeVal: '브라우저 HTML5',
  benchCaption: '계측 벤치 · 실시간 미리보기',
  benchInteractive: '인터랙티브',
  benchAngle: '각도 θ:',
  benchFreq: '주파수 f:',
  benchPause: '일시정지',
  benchResume: '재개',

  engEyebrow: '엔지니어링 표준',
  engTitle: '정확성, 속도, 무설치를 위한 설계',
  engSubtitle: '단순한 정적 도표 모음이 아닌 전문적인 가상 계측 플랫폼으로 구축되었습니다.',
  eng1Title: '독립 실행 샌드박스',
  eng1Desc: '모든 시뮬레이션은 격리된 컨테이너에서 실행되어 정밀 계산과 렌더링 상태를 충돌 없이 유지합니다.',
  eng2Title: '정량적 실험 계측 도구',
  eng2Desc: '버니어 눈금, 4배 확대경, 검류계, 디지털 멀티미터, 스톱워치 및 CSV 데이터 내보내기를 지원합니다.',
  eng3Title: '데이터 기반 중앙 레지스트리',
  eng3Desc: '모든 실험실, 분류, 공식, 학습 목표가 단일 중앙 레지스트리에서 자동으로 생성됩니다.',

  homeFaqHeading: '자주 묻는 질문',
  homeFaqs: [
    {
      question: 'Let Us Simulation이란 무엇인가요?',
      answer: '물리학, 컴퓨터과학, 전자공학, 전기공학, 기계공학, 생물학, 수학, 지구과학을 다루는 인터랙티브 가상 실험실 교육 플랫폼입니다.',
    },
    {
      question: '수업이나 자율 학습에서 무료로 사용할 수 있나요?',
      answer: '네. 회원가입, 다운로드 또는 플러그인 없이 브라우저에서 바로 무료로 실행됩니다.',
    },
    {
      question: '특정 시뮬레이션이나 주제는 어떻게 찾나요?',
      answer: '분야별 페이지에서 탐색하거나 시뮬레이션 라이브러리 검색창(어디서나 / 키)을 이용해 키워드와 난이도로 필터링할 수 있습니다.',
    },
  ],

  wsReady: '인터랙티브 시뮬레이션 준비됨',
  wsUnavailable: '시뮬레이션을 사용할 수 없음',
  wsReloading: '시뮬레이션 다시 불러오는 중...',

  aboutMissionTitle: '교육 사명',
  aboutMissionBody: '복잡한 개념은 정적인 그림만으로 이해하기 어렵습니다. Let Us Simulation은 이론을 브라우저 내 인터랙티브 계측 도구로 구현해 직접 실험할 수 있게 합니다.',
  aboutLabsTitle: '융합형 가상 실험실',
  aboutAccuracyTitle: '과학적 정확성과 투명성',
  aboutAccuracyBody: '검증된 물리 법칙, 수치 해석기, 알고리즘 규칙을 바탕으로 구현되며 모델의 가정도 명확히 안내합니다.',
  aboutClientTitle: '설치 없는 클라이언트 실행',
  aboutClientBody: 'HTML5 Canvas와 JavaScript를 기반으로 데스크톱, 태블릿, 모바일 브라우저에서 즉시 작동합니다.',
  aboutGovTitle: '플랫폼 운영 원칙',
  aboutCtaTitle: '직접 실험해 볼 준비가 되셨나요?',
  aboutCtaSub: '모든 STEM 분야의 인터랙티브 시뮬레이션을 탐색해 보세요.',

  contactDirectEyebrow: '직접 문의',
  contactEmailTitle: '플랫폼 팀에 이메일 보내기',
  contactEmailBody: '개인정보 보호를 위해 외부 데이터베이스에 양식을 저장하지 않습니다. 아래 공식 이메일로 연락해 주시면 2~3영업일 내에 답변드립니다.',
  contactOpenEmail: '이메일 앱 열기',
  contactCopyAddr: '주소 복사',
  contactCopiedAddr: '주소가 복사되었습니다!',
  contactHelpful: '유용한 리소스:',
  contactHelpEyebrow: '도움말',
  contactCommonTitle: '일반 문의 유형',
  contactGuidanceTitle: '버그 신고 및 요청 시 포함할 내용',
  contactGuidanceBody: '오류 신고 시 시뮬레이션 URL, 테스트한 매개변수 값, 브라우저 정보를 함께 알려주세요.',

  err404Title: '404 — 페이지를 찾을 수 없음',
  err404H1: '페이지를 찾을 수 없습니다',
  err404Body: '요청하신 페이지 또는 시뮬레이션이 존재하지 않거나 이동되었습니다.',
  err404BackHome: '홈으로 돌아가기',
  err404Report: '깨진 링크 신고',
  err500Title: '500 — 서버 오류',
  err500H1: '서버에 문제가 발생했습니다',
  err500Body: '요청을 처리하는 중 예기치 않은 오류가 발생했습니다. 새로고침하거나 라이브러리로 돌아가세요.',
  err500Reload: '페이지 새로고침',
};

const ar: PageContent = {
  statLabsLabel: 'مختبر نشط',
  statModules: 'وحدة',
  statDisciplinesLabel: 'تخصصات',
  statFields: 'مجالات STEM',
  statRuntimeLabel: 'التشغيل',
  statRuntimeVal: 'HTML5 في المتصفح',
  benchCaption: 'منصة القياس · معاينة حية',
  benchInteractive: 'تفاعلي',
  benchAngle: 'الزاوية θ:',
  benchFreq: 'التردد f:',
  benchPause: 'إيقاف مؤقت',
  benchResume: 'استئناف',

  engEyebrow: 'معايير هندسية',
  engTitle: 'صُممت للدقة والسرعة دون الحاجة إلى تثبيت',
  engSubtitle: 'منصة أجهزة قياس افتراضية متكاملة وليست مجرد رسوم توضيحية ثابتة.',
  eng1Title: 'بيئات تشغيل معزولة',
  eng1Desc: 'تعمل كل محاكاة داخل حاوية معزولة تحافظ على دقة الحسابات الرياضية والرسوم دون أي تعارض.',
  eng2Title: 'أدوات قياس مخبرية كمّية',
  eng2Desc: 'تدرّب على مقياس الورنية، العدسة المكبّرة 4×، الجلفانومتر، الملتيميتر الرقمي، ساعة الإيقاف، وتصدير CSV.',
  eng3Title: 'سجل بيانات مركزي',
  eng3Desc: 'يتم توليد جميع المختبرات والفئات والمعادلات وأهداف التعلم من سجل مركزي موحد.',

  homeFaqHeading: 'الأسئلة الشائعة',
  homeFaqs: [
    {
      question: 'ما هي منصة Let Us Simulation؟',
      answer: 'منصة تعليمية متعددة التخصصات توفر مختبرات افتراضية تفاعلية في الفيزياء وعلوم الحاسوب والإلكترونيات والهندسة الكهربائية والميكانيكية والأحياء والرياضيات وعلوم الأرض.',
    },
    {
      question: 'هل المحاكاة مجانية للاستخدام في الفصول الدراسية والدراسة الذاتية؟',
      answer: 'نعم، تعمل جميع المحاكاة مباشرة في متصفحك مجاناً دون تسجيل حساب أو تنزيل برامج.',
    },
    {
      question: 'كيف أجد محاكاة أو موضوعاً محدداً؟',
      answer: 'تصفح حسب التخصص الأكاديمي أو استخدم شريط البحث في مكتبة المحاكاة (اضغط / من أي صفحة).',
    },
  ],

  wsReady: 'المحاكاة التفاعلية جاهزة',
  wsUnavailable: 'المحاكاة غير متاحة',
  wsReloading: 'جارٍ إعادة تحميل المحاكاة...',

  aboutMissionTitle: 'رسالتنا التعليمية',
  aboutMissionBody: 'غالباً ما يواجه الطلاب المفاهيم العلمية المعقدة كرسوم ثابتة فقط. تحوّل Let Us Simulation هذه المفاهيم إلى أدوات قياس تفاعلية داخل المتصفح.',
  aboutLabsTitle: 'مختبرات افتراضية متعددة التخصصات',
  aboutAccuracyTitle: 'الدقة العلمية والشفافية',
  aboutAccuracyBody: 'تعتمد المحاكاة على قوانين فيزيائية راسخة ومحللات عددية وخوارزميات دقيقة مع توضيح فرضيات النماذج.',
  aboutClientTitle: 'وصول فوري دون تثبيت',
  aboutClientBody: 'تعمل جميع المختبرات على الحاسوب والأجهزة اللوحية والهواتف باستخدام HTML5 Canvas وJavaScript.',
  aboutGovTitle: 'حوكمة المنصة والمحتوى',
  aboutCtaTitle: 'هل أنت مستعد لبدء التجربة؟',
  aboutCtaSub: 'استكشف جميع المحاكاة التفاعلية عبر تخصصات STEM.',

  contactDirectEyebrow: 'تواصل مباشر',
  contactEmailTitle: 'راسل فريق المنصة',
  contactEmailBody: 'حفاظاً على خصوصيتك، لا نخزّن بيانات النماذج في قواعد بيانات خارجية. راسلنا مباشرة وسنرد خلال 2–3 أيام عمل.',
  contactOpenEmail: 'فتح تطبيق البريد',
  contactCopyAddr: 'نسخ العنوان',
  contactCopiedAddr: 'تم نسخ العنوان!',
  contactHelpful: 'موارد مفيدة:',
  contactHelpEyebrow: 'كيف نساعدك',
  contactCommonTitle: 'الاستفسارات الشائعة',
  contactGuidanceTitle: 'ما يُفضّل تضمينه في البلاغات',
  contactGuidanceBody: 'عند الإبلاغ عن خطأ، يُرجى إرفاق رابط المحاكاة والقيم التي اختبرتها ونوع المتصفح.',

  err404Title: '404 — الصفحة غير موجودة',
  err404H1: 'الصفحة غير موجودة',
  err404Body: 'الصفحة أو رابط المحاكاة المطلوب غير موجود أو تم نقله.',
  err404BackHome: 'العودة إلى الرئيسية',
  err404Report: 'الإبلاغ عن رابط معطل',
  err500Title: '500 — خطأ غير متوقع في الخادم',
  err500H1: 'حدث خطأ غير متوقع',
  err500Body: 'حاول إعادة تحميل الصفحة أو العودة إلى مكتبة المحاكاة.',
  err500Reload: 'إعادة تحميل الصفحة',
};

const hi: PageContent = {
  statLabsLabel: 'सक्रिय प्रयोगशालाएं',
  statModules: 'मॉड्यूल',
  statDisciplinesLabel: 'विषय क्षेत्र',
  statFields: 'STEM क्षेत्र',
  statRuntimeLabel: 'रनटाइम',
  statRuntimeVal: 'ब्राउज़र HTML5',
  benchCaption: 'उपकरण बेंच · लाइव पूर्वावलोकन',
  benchInteractive: 'इंटरैक्टिव',
  benchAngle: 'कोण θ:',
  benchFreq: 'आवृत्ति f:',
  benchPause: 'रोकें',
  benchResume: 'जारी रखें',

  engEyebrow: 'इंजीनियरिंग मानक',
  engTitle: 'सटीकता, गति और बिना सेटअप के लिए निर्मित',
  engSubtitle: 'स्थिर चित्रों के बजाय एक वास्तविक वर्चुअल उपकरण मंच के रूप में डिज़ाइन किया गया।',
  eng1Title: 'पृथक सैंडबॉक्स वातावरण',
  eng1Desc: 'प्रत्येक सिमुलेशन अलग कंटेनर में चलता है जिससे सटीक गणना और ग्राफ़िक्स बिना किसी टकराव के सुरक्षित रहते हैं।',
  eng2Title: 'मात्रात्मक प्रयोगशाला उपकरण',
  eng2Desc: 'वर्नियर स्केल, 4× मैग्नीफाइंग लूप, गैल्वेनोमीटर, डिजिटल मल्टीमीटर, स्टॉपवॉच और CSV एक्सपोर्ट के साथ काम करें।',
  eng3Title: 'डेटा-संचालित केंद्रीय रजिस्ट्री',
  eng3Desc: 'सभी प्रयोगशालाएं, श्रेणियां, सूत्र और सीखने के उद्देश्य एक केंद्रीकृत रजिस्ट्री से उत्पन्न होते हैं।',

  homeFaqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
  homeFaqs: [
    {
      question: 'Let Us Simulation क्या है?',
      answer: 'यह भौतिकी, कंप्यूटर विज्ञान, इलेक्ट्रॉनिक्स, इलेक्ट्रिकल, मैकेनिकल इंजीनियरिंग, जीव विज्ञान, गणित और पृथ्वी विज्ञान के लिए इंटरैक्टिव वर्चुअल प्रयोगशाला मंच है।',
    },
    {
      question: 'क्या ये सिमुलेशन कक्षा और स्व-अध्ययन के लिए निःशुल्क हैं?',
      answer: 'हाँ। सभी सिमुलेशन बिना किसी खाते, डाउनलोड या प्लगइन के सीधे ब्राउज़र में चलते हैं।',
    },
    {
      question: 'मैं कोई विशिष्ट सिमुलेशन या विषय कैसे खोज सकता हूँ?',
      answer: 'विषय के अनुसार ब्राउज़ करें या सिमुलेशन लाइब्रेरी सर्च बार (किसी भी पृष्ठ पर / दबाएं) का उपयोग करें।',
    },
  ],

  wsReady: 'इंटरैक्टिव सिमुलेशन तैयार है',
  wsUnavailable: 'सिमुलेशन उपलब्ध नहीं है',
  wsReloading: 'सिमुलेशन पुनः लोड हो रहा है...',

  aboutMissionTitle: 'हमारा शैक्षिक उद्देश्य',
  aboutMissionBody: 'जटिल सिद्धांत अक्सर केवल स्थिर चित्रों में पढ़ाए जाते हैं। Let Us Simulation उन्हें ब्राउज़र में इंटरैक्टिव उपकरणों में बदल देता है।',
  aboutLabsTitle: 'बहु-विषयक वर्चुअल प्रयोगशालाएं',
  aboutAccuracyTitle: 'वैज्ञानिक सटीकता और पारदर्शिता',
  aboutAccuracyBody: 'सिमुलेशन स्थापित भौतिक नियमों, संख्यात्मक सॉल्वर और एल्गोरिदम पर आधारित हैं।',
  aboutClientTitle: 'बिना इंस्टॉलेशन के सीधा उपयोग',
  aboutClientBody: 'HTML5 Canvas और JavaScript की मदद से डेस्कटॉप, टैबलेट और मोबाइल पर तुरंत चलता है।',
  aboutGovTitle: 'संपादकीय और मंच संचालन',
  aboutCtaTitle: 'प्रयोग शुरू करने के लिए तैयार हैं?',
  aboutCtaSub: 'सभी STEM विषयों में इंटरैक्टिव सिमुलेशन देखें।',

  contactDirectEyebrow: 'सीधा संपर्क',
  contactEmailTitle: 'प्लेटफ़ॉर्म टीम को ईमेल करें',
  contactEmailBody: 'आपकी गोपनीयता के लिए हम बाहरी डेटाबेस में फ़ॉर्म डेटा नहीं रखते। नीचे दिए ईमेल पर सीधे संपर्क करें; हम 2–3 कार्यदिवसों में उत्तर देते हैं।',
  contactOpenEmail: 'ईमेल क्लाइंट खोलें',
  contactCopyAddr: 'पता कॉपी करें',
  contactCopiedAddr: 'पता कॉपी हो गया!',
  contactHelpful: 'उपयोगी लिंक:',
  contactHelpEyebrow: 'हम कैसे मदद कर सकते हैं',
  contactCommonTitle: 'सामान्य पूछताछ',
  contactGuidanceTitle: 'बग या अनुरोध भेजते समय क्या शामिल करें',
  contactGuidanceBody: 'समस्या की रिपोर्ट करते समय सिमुलेशन URL, परीक्षण किए गए मान और अपना ब्राउज़र अवश्य बताएं।',

  err404Title: '404 — पृष्ठ नहीं मिला',
  err404H1: 'पृष्ठ नहीं मिला',
  err404Body: 'आपका अनुरोधित पृष्ठ या सिमुलेशन मौजूद नहीं है या स्थानांतरित हो गया है।',
  err404BackHome: 'मुख्य पृष्ठ पर लौटें',
  err404Report: 'टूटा हुआ लिंक रिपोर्ट करें',
  err500Title: '500 — सर्वर त्रुटि',
  err500H1: 'हमारी ओर से कुछ गलत हो गया',
  err500Body: 'इस अनुरोध को संसाधित करते समय एक त्रुटि हुई। कृपया पृष्ठ पुनः लोड करें।',
  err500Reload: 'पृष्ठ पुनः लोड करें',
};

const tr: PageContent = {
  statLabsLabel: 'Aktif Laboratuvar',
  statModules: 'Modül',
  statDisciplinesLabel: 'Disiplin',
  statFields: 'STEM Alanı',
  statRuntimeLabel: 'Çalışma',
  statRuntimeVal: 'Tarayıcı HTML5',
  benchCaption: 'ÖLÇÜM TEZGAHI · CANLI ÖNİZLEME',
  benchInteractive: 'Etkileşimli',
  benchAngle: 'Açı θ:',
  benchFreq: 'Frek. f:',
  benchPause: 'Duraklat',
  benchResume: 'Devam Et',

  engEyebrow: 'Mühendislik Standartları',
  engTitle: 'Doğruluk, hız ve sıfır kurulum için tasarlandı',
  engSubtitle: 'Statik diyagram koleksiyonu değil, ciddi bir sanal ölçüm enstrümanı platformu.',
  eng1Title: 'Yalıtılmış Çalışma Alanları',
  eng1Desc: 'Her simülasyon kendi yalıtılmış konteynerinde çalışır; hassas hesaplamaları ve görsel durumu korur.',
  eng2Title: 'Nicel Laboratuvar Ölçüm Araçları',
  eng2Desc: 'Verniyer ölçekleri, 4× büyüteç, galvanometre, dijital multimetre, kronometre ve CSV dışa aktarma ile çalışın.',
  eng3Title: 'Veri Odaklı Merkezi Kayıt',
  eng3Desc: 'Tüm laboratuvarlar, kategoriler, formüller ve öğrenme hedefleri tek bir merkezi kayıttan üretilir.',

  homeFaqHeading: 'Sıkça Sorulan Sorular',
  homeFaqs: [
    {
      question: 'Let Us Simulation nedir?',
      answer: 'Fizik, bilgisayar bilimleri, elektronik, elektrik, makine mühendisliği, biyoloji, matematik ve yer bilimleri alanlarında etkileşimli sanal laboratuvarlar sunan eğitim platformudur.',
    },
    {
      question: 'Simülasyonlar ders ve bireysel çalışma için ücretsiz mi?',
      answer: 'Evet. Tüm simülasyonlar hesap, indirme veya eklenti olmadan doğrudan tarayıcıda çalışır.',
    },
    {
      question: 'Belirli bir simülasyonu veya konuyu nasıl bulabilirim?',
      answer: 'Disipline göre göz atın veya Simülasyon Kütüphanesi arama çubuğunu (her sayfada / tuşu) kullanın.',
    },
  ],

  wsReady: 'Etkileşimli simülasyon hazır',
  wsUnavailable: 'Simülasyon kullanılamıyor',
  wsReloading: 'Simülasyon yeniden yükleniyor...',

  aboutMissionTitle: 'Eğitim Misyonumuz',
  aboutMissionBody: 'Karmaşık kavramlar çoğu zaman yalnızca statik çizimlerle anlatılır. Let Us Simulation bu kavramları tarayıcıda etkileşimli araçlara dönüştürür.',
  aboutLabsTitle: 'Çok Disiplinli Sanal Laboratuvarlar',
  aboutAccuracyTitle: 'Bilimsel Doğruluk ve Şeffaflık',
  aboutAccuracyBody: 'Simülasyonlar yerleşik fizik yasaları, sayısal çözücüler ve algoritmalar üzerine kuruludur.',
  aboutClientTitle: 'Kurulumsuz Doğrudan Erişim',
  aboutClientBody: 'HTML5 Canvas ve JavaScript ile masaüstü, tablet ve mobil tarayıcılarda anında çalışır.',
  aboutGovTitle: 'Platform Yönetimi',
  aboutCtaTitle: 'Deney yapmaya hazır mısınız?',
  aboutCtaSub: 'Tüm STEM disiplinlerindeki etkileşimli simülasyonları keşfedin.',

  contactDirectEyebrow: 'Doğrudan İletişim',
  contactEmailTitle: 'Platform Ekibine E-posta Gönderin',
  contactEmailBody: 'Gizliliğinizi korumak için form verilerini harici veritabanlarında saklamıyoruz. Doğrudan e-posta gönderebilirsiniz; 2–3 iş günü içinde yanıt veriyoruz.',
  contactOpenEmail: 'E-posta İstemcisini Aç',
  contactCopyAddr: 'Adresi Kopyala',
  contactCopiedAddr: 'Adres kopyalandı!',
  contactHelpful: 'Faydalı bağlantılar:',
  contactHelpEyebrow: 'Nasıl Yardımcı Olabiliriz',
  contactCommonTitle: 'Sık İletilen Talepler',
  contactGuidanceTitle: 'Hata Bildirimlerinde Neler Eklenmeli',
  contactGuidanceBody: 'Bir hata bildirirken simülasyon URL’sini, test ettiğiniz parametreleri ve tarayıcınızı belirtin.',

  err404Title: '404 — Sayfa Bulunamadı',
  err404H1: 'Sayfa bulunamadı',
  err404Body: 'İstediğiniz sayfa veya simülasyon mevcut değil ya da taşınmış olabilir.',
  err404BackHome: 'Ana Sayfaya Dön',
  err404Report: 'Kırık Bağlantı Bildir',
  err500Title: '500 — Sunucu Hatası',
  err500H1: 'Bizim tarafımızda bir sorun oluştu',
  err500Body: 'İstek işlenirken beklenmeyen bir hata oluştu. Sayfayı yenilemeyi deneyin.',
  err500Reload: 'Sayfayı Yenile',
};

const nl: PageContent = {
  statLabsLabel: 'Actieve Labs',
  statModules: 'Modules',
  statDisciplinesLabel: 'Disciplines',
  statFields: 'STEM-vakken',
  statRuntimeLabel: 'Uitvoering',
  statRuntimeVal: 'Client-side HTML5',
  benchCaption: 'INSTRUMENTENBANK · LIVE VOORBEELD',
  benchInteractive: 'Interactief',
  benchAngle: 'Hoek θ:',
  benchFreq: 'Freq. f:',
  benchPause: 'Pauzeren',
  benchResume: 'Hervatten',

  engEyebrow: 'Technische Standaarden',
  engTitle: 'Gebouwd voor nauwkeurigheid, snelheid en zonder installatie',
  engSubtitle: 'Ontworpen als een serieus virtueel meetplatform in plaats van statische diagrammen.',
  eng1Title: 'Geïsoleerde Sandboxes',
  eng1Desc: 'Elke simulatie draait in een eigen geïsoleerde container zodat berekeningen en status behouden blijven.',
  eng2Title: 'Kwantitatieve Meetinstrumenten',
  eng2Desc: 'Werk met nonius-schalen, 4× loepen, galvanometers, digitale multimeters, stopwatches en CSV-export.',
  eng3Title: 'Datagedreven Register',
  eng3Desc: 'Alle labs, categorieën, formules en leerdoelen worden gegenereerd vanuit één centraal register.',

  homeFaqHeading: 'Veelgestelde Vragen',
  homeFaqs: [
    {
      question: 'Wat is Let Us Simulation?',
      answer: 'Een multidisciplinair onderwijsplatform met interactieve virtuele laboratoria voor natuurkunde, informatica, elektronica, elektrotechniek, werktuigbouwkunde, biologie, wiskunde en aardwetenschappen.',
    },
    {
      question: 'Zijn de simulaties gratis voor klassen en zelfstudie?',
      answer: 'Ja. Alle simulaties draaien direct in uw browser zonder account, downloads of plug-ins.',
    },
    {
      question: 'Hoe vind ik een specifieke simulatie of onderwerp?',
      answer: 'Blader per vakgebied of gebruik de zoekbalk in de Simulatiebibliotheek (druk op / op elke pagina).',
    },
  ],

  wsReady: 'Interactieve simulatie gereed',
  wsUnavailable: 'Simulatie niet beschikbaar',
  wsReloading: 'Simulatie herladen...',

  aboutMissionTitle: 'Onze Onderwijsmissie',
  aboutMissionBody: 'Complexe concepten worden vaak alleen als statische tekeningen getoond. Let Us Simulation maakt er interactieve browser-instrumenten van.',
  aboutLabsTitle: 'Multidisciplinaire Virtuele Labs',
  aboutAccuracyTitle: 'Wetenschappelijke Nauwkeurigheid',
  aboutAccuracyBody: 'Simulaties zijn gebaseerd op bewezen natuurkundige wetten, numerieke solvers en algoritmen.',
  aboutClientTitle: 'Directe Toegang Zonder Installatie',
  aboutClientBody: 'Alle labs draaien op desktop, tablet en mobiel via HTML5 Canvas en JavaScript.',
  aboutGovTitle: 'Redactioneel Beheer',
  aboutCtaTitle: 'Klaar om te experimenteren?',
  aboutCtaSub: 'Ontdek alle interactieve simulaties binnen onze STEM-vakgebieden.',

  contactDirectEyebrow: 'Direct Contact',
  contactEmailTitle: 'Mail het Platformteam',
  contactEmailBody: 'Om uw privacy te beschermen slaan wij geen formulieren op in externe databases. Mail ons rechtstreeks; we reageren binnen 2–3 werkdagen.',
  contactOpenEmail: 'E-mailclient openen',
  contactCopyAddr: 'Adres kopiëren',
  contactCopiedAddr: 'Adres gekopieerd!',
  contactHelpful: 'Handige pagina’s:',
  contactHelpEyebrow: 'Hoe wij helpen',
  contactCommonTitle: 'Veelgestelde Verzoeken',
  contactGuidanceTitle: 'Wat te vermelden bij meldingen',
  contactGuidanceBody: 'Vermeld bij een foutmelding de simulatie-URL, geteste waarden en uw browser.',

  err404Title: '404 — Pagina Niet Gevonden',
  err404H1: 'Pagina niet gevonden',
  err404Body: 'De opgevraagde pagina of simulatie bestaat niet of is verplaatst.',
  err404BackHome: 'Terug naar Home',
  err404Report: 'Defecte link melden',
  err500Title: '500 — Serverfout',
  err500H1: 'Er ging iets mis aan onze kant',
  err500Body: 'Er trad een onverwachte fout op. Vernieuw de pagina of ga terug naar de bibliotheek.',
  err500Reload: 'Pagina herladen',
};

const pl: PageContent = {
  statLabsLabel: 'Aktywnych Labów',
  statModules: 'Modułów',
  statDisciplinesLabel: 'Dziedzin',
  statFields: 'Obszarów STEM',
  statRuntimeLabel: 'Środowisko',
  statRuntimeVal: 'HTML5 w przeglądarce',
  benchCaption: 'STANOWISKO POMIAROWE · PODGLĄD NA ŻYWO',
  benchInteractive: 'Interaktywny',
  benchAngle: 'Kąt θ:',
  benchFreq: 'Częst. f:',
  benchPause: 'Pauza',
  benchResume: 'Wznów',

  engEyebrow: 'Standardy Inżynierskie',
  engTitle: 'Zbudowane dla precyzji, szybkości i pracy bez instalacji',
  engSubtitle: 'Zaprojektowane jako poważna platforma wirtualnych przyrządów pomiarowych, a nie zbiór statycznych rysunków.',
  eng1Title: 'Izolowane Środowiska Wykonawcze',
  eng1Desc: 'Każda symulacja działa we własnym izolowanym kontenerze, zachowując dokładność obliczeń i stan wewnętrzny.',
  eng2Title: 'Ilościowe Przyrządy Laboratoryjne',
  eng2Desc: 'Korzystaj ze skal noniusza, lup 4×, galwanometrów, multimetrów cyfrowych, stoperów oraz eksportu CSV.',
  eng3Title: 'Centralny Rejestr Danych',
  eng3Desc: 'Wszystkie laboratoria, kategorie, wzory i cele nauczania powstają z jednego centralnego rejestru.',

  homeFaqHeading: 'Często Zadawane Pytania',
  homeFaqs: [
    {
      question: 'Czym jest Let Us Simulation?',
      answer: 'To multidyscyplinarna platforma edukacyjna oferująca interaktywne wirtualne laboratoria z fizyki, informatyki, elektroniki, elektrotechniki, mechaniki, biologii, matematyki i nauk o Ziemi.',
    },
    {
      question: 'Czy symulacje są darmowe do nauki i na lekcje?',
      answer: 'Tak. Wszystkie symulacje działają bezpośrednio w przeglądarce bez kont, pobierania i wtyczek.',
    },
    {
      question: 'Jak znaleźć konkretną symulację lub temat?',
      answer: 'Przeglądaj według dziedziny lub użyj wyszukiwarki w Bibliotece Symulacji (naciśnij / na dowolnej stronie).',
    },
  ],

  wsReady: 'Symulacja interaktywna gotowa',
  wsUnavailable: 'Symulacja niedostępna',
  wsReloading: 'Ponowne ładowanie symulacji...',

  aboutMissionTitle: 'Nasza Misja Edukacyjna',
  aboutMissionBody: 'Złożone zagadnienia często przedstawiane są jedynie na statycznych schematach. Let Us Simulation zamienia je w interaktywne przyrządy w przeglądarce.',
  aboutLabsTitle: 'Multidyscyplinarne Wirtualne Laby',
  aboutAccuracyTitle: 'Rzetelność Naukowa i Przejrzystość',
  aboutAccuracyBody: 'Symulacje opierają się na sprawdzonych prawach fizyki, solverach numerycznych i algorytmach.',
  aboutClientTitle: 'Dostęp Bez Instalacji',
  aboutClientBody: 'Wszystkie laboratoria działają na komputerach, tabletach i smartfonach dzięki HTML5 Canvas i JavaScript.',
  aboutGovTitle: 'Zasady Platformy',
  aboutCtaTitle: 'Gotowy do eksperymentów?',
  aboutCtaSub: 'Poznaj wszystkie interaktywne symulacje z dziedzin STEM.',

  contactDirectEyebrow: 'Bezpośredni Kontakt',
  contactEmailTitle: 'Napisz do Zespołu Platformy',
  contactEmailBody: 'Aby chronić Twoją prywatność, nie przechowujemy formularzy w zewnętrznych bazach danych. Napisz bezpośrednio na nasz adres — odpowiadamy w 2–3 dni robocze.',
  contactOpenEmail: 'Otwórz Program Pocztowy',
  contactCopyAddr: 'Kopiuj Adres',
  contactCopiedAddr: 'Adres skopiowany!',
  contactHelpful: 'Przydatne linki:',
  contactHelpEyebrow: 'W czym możemy pomóc',
  contactCommonTitle: 'Najczęstsze Zgłoszenia',
  contactGuidanceTitle: 'Co zawrzeć w zgłoszeniu błędu',
  contactGuidanceBody: 'Zgłaszając błąd, podaj adres URL symulacji, przetestowane parametry oraz używaną przeglądarkę.',

  err404Title: '404 — Nie znaleziono strony',
  err404H1: 'Nie znaleziono strony',
  err404Body: 'Żądana strona lub symulacja nie istnieje albo została przeniesiona.',
  err404BackHome: 'Wróć na stronę główną',
  err404Report: 'Zgłoś niedziałający link',
  err500Title: '500 — Błąd serwera',
  err500H1: 'Coś poszło nie tak po naszej stronie',
  err500Body: 'Wystąpił nieoczekiwany błąd. Odśwież stronę lub wróć do biblioteki.',
  err500Reload: 'Odśwież stronę',
};

export const PAGE_CONTENT: Record<LangCode, PageContent> = {
  en,
  es,
  fr,
  de,
  pt,
  it,
  ru,
  'zh-cn': zhCn,
  'zh-tw': zhTw,
  ja,
  ko,
  ar,
  hi,
  tr,
  nl,
  pl,
};

export function getPageContent(lang: LangCode): PageContent {
  return PAGE_CONTENT[lang] ?? PAGE_CONTENT.en;
}
