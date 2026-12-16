(function () {
  'use strict';

  var SUPPORTED = {
    en: 'en', es: 'es', fr: 'fr', de: 'de', pt: 'pt', it: 'it', ru: 'ru',
    'zh-cn': 'zh-cn', 'zh-tw': 'zh-tw', ja: 'ja', ko: 'ko', ar: 'ar',
    hi: 'hi', tr: 'tr', nl: 'nl', pl: 'pl',
  };

  function normalizeLang(raw) {
    if (!raw) return 'en';
    var lower = String(raw).toLowerCase();
    if (SUPPORTED[lower]) return SUPPORTED[lower];
    if (lower === 'zh-hans') return 'zh-cn';
    if (lower === 'zh-hant') return 'zh-tw';
    var base = lower.split('-')[0];
    return SUPPORTED[base] || 'en';
  }

  function detectLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var qLang = params.get('lang');
      if (qLang && SUPPORTED[qLang.toLowerCase()]) return SUPPORTED[qLang.toLowerCase()];
    } catch (e) {}
    try {
      if (window.parent && window.parent !== window && window.parent.document) {
        var pLang = window.parent.document.documentElement.getAttribute('lang');
        if (pLang) return normalizeLang(pLang);
      }
    } catch (e) {}
    try {
      var saved = localStorage.getItem('lus-lang');
      if (saved && SUPPORTED[saved]) return SUPPORTED[saved];
    } catch (e) {}
    return 'en';
  }

  var lang = detectLang();
  if (lang === 'en') return;

  // Core STEM simulation UI glossary (exact-match / trimmed UI labels, buttons, tabs, parameters)
  var DICT = {
    es: {
      'Play': 'Reproducir', 'Pause': 'Pausar', 'Resume': 'Reanudar', 'Stop': 'Detener',
      'Start': 'Iniciar', 'Reset': 'Restablecer', 'Restart': 'Reiniciar', 'Step': 'Paso',
      'Run': 'Ejecutar', 'Clear': 'Limpiar', 'Apply': 'Aplicar', 'Close': 'Cerrar',
      'Controls': 'Controles', 'Parameters': 'Parámetros', 'Settings': 'Ajustes',
      'Results': 'Resultados', 'Output': 'Salida', 'Outputs': 'Salidas', 'Input': 'Entrada', 'Inputs': 'Entradas',
      'Theory': 'Teoría', 'Formulas': 'Fórmulas', 'Formula': 'Fórmula', 'Quiz': 'Cuestionario',
      'Instructions': 'Instrucciones', 'Experiments': 'Experimentos', 'Overview': 'Resumen',
      'Export CSV': 'Exportar CSV', 'Download CSV': 'Descargar CSV',
      'Frequency': 'Frecuencia', 'Amplitude': 'Amplitud', 'Damping': 'Amortiguamiento',
      'Mass': 'Masa', 'Velocity': 'Velocidad', 'Acceleration': 'Aceleración', 'Force': 'Fuerza',
      'Energy': 'Energía', 'Kinetic Energy': 'Energía Cinética', 'Potential Energy': 'Energía Potencial',
      'Total Energy': 'Energía Total', 'Power': 'Potencia', 'Torque': 'Par Motor', 'Efficiency': 'Eficiencia',
      'Voltage': 'Voltaje', 'Current': 'Corriente', 'Resistance': 'Resistencia', 'Capacitance': 'Capacitancia',
      'Wavelength': 'Longitud de onda', 'Angle': 'Ángulo', 'Radius': 'Radio', 'Distance': 'Distancia',
      'Pressure': 'Presión', 'Temperature': 'Temperatura', 'Volume': 'Volumen', 'Density': 'Densidad',
      'Speed': 'Velocidad', 'RPM': 'RPM', 'Load': 'Carga', 'Throttle': 'Acelerador',
      'Compression Ratio': 'Relación de compresión', 'Thermal Efficiency': 'Eficiencia térmica',
      'Truth Table': 'Tabla de verdad', 'Clock': 'Reloj', 'Enable': 'Habilitar',
      'Insert': 'Insertar', 'Delete': 'Eliminar', 'Search': 'Buscar', 'Sort': 'Ordenar',
      'Time': 'Tiempo', 'Period': 'Período', 'Phase': 'Fase', 'Zoom': 'Zoom',
      'Correct!': '¡Correcto!', 'Incorrect': 'Incorrecto', 'Score': 'Puntuación', 'Submit': 'Enviar', 'Next': 'Siguiente',
    },
    fr: {
      'Play': 'Lecture', 'Pause': 'Pause', 'Resume': 'Reprendre', 'Stop': 'Arrêter',
      'Start': 'Démarrer', 'Reset': 'Réinitialiser', 'Restart': 'Redémarrer', 'Step': 'Pas à pas',
      'Run': 'Exécuter', 'Clear': 'Effacer', 'Apply': 'Appliquer', 'Close': 'Fermer',
      'Controls': 'Contrôles', 'Parameters': 'Paramètres', 'Settings': 'Réglages',
      'Results': 'Résultats', 'Output': 'Sortie', 'Outputs': 'Sorties', 'Input': 'Entrée', 'Inputs': 'Entrées',
      'Theory': 'Théorie', 'Formulas': 'Formules', 'Formula': 'Formule', 'Quiz': 'Quiz',
      'Instructions': 'Instructions', 'Experiments': 'Expériences', 'Overview': 'Aperçu',
      'Export CSV': 'Exporter CSV', 'Download CSV': 'Télécharger CSV',
      'Frequency': 'Fréquence', 'Amplitude': 'Amplitude', 'Damping': 'Amortissement',
      'Mass': 'Masse', 'Velocity': 'Vitesse', 'Acceleration': 'Accélération', 'Force': 'Force',
      'Energy': 'Énergie', 'Kinetic Energy': 'Énergie Cinétique', 'Potential Energy': 'Énergie Potentielle',
      'Total Energy': 'Énergie Totale', 'Power': 'Puissance', 'Torque': 'Couple', 'Efficiency': 'Rendement',
      'Voltage': 'Tension', 'Current': 'Courant', 'Resistance': 'Résistance', 'Capacitance': 'Capacité',
      'Wavelength': 'Longueur d’onde', 'Angle': 'Angle', 'Radius': 'Rayon', 'Distance': 'Distance',
      'Pressure': 'Pression', 'Temperature': 'Température', 'Volume': 'Volume', 'Density': 'Densité',
      'Speed': 'Vitesse', 'RPM': 'tr/min', 'Load': 'Charge', 'Throttle': 'Gaz',
      'Compression Ratio': 'Taux de compression', 'Thermal Efficiency': 'Rendement thermique',
      'Truth Table': 'Table de vérité', 'Clock': 'Horloge', 'Enable': 'Activer',
      'Insert': 'Insérer', 'Delete': 'Supprimer', 'Search': 'Rechercher', 'Sort': 'Trier',
      'Time': 'Temps', 'Period': 'Période', 'Phase': 'Phase', 'Zoom': 'Zoom',
      'Correct!': 'Correct !', 'Incorrect': 'Incorrect', 'Score': 'Score', 'Submit': 'Valider', 'Next': 'Suivant',
    },
    de: {
      'Play': 'Start', 'Pause': 'Pause', 'Resume': 'Fortsetzen', 'Stop': 'Stopp',
      'Start': 'Starten', 'Reset': 'Zurücksetzen', 'Restart': 'Neu starten', 'Step': 'Schritt',
      'Run': 'Ausführen', 'Clear': 'Leeren', 'Apply': 'Anwenden', 'Close': 'Schließen',
      'Controls': 'Steuerung', 'Parameters': 'Parameter', 'Settings': 'Einstellungen',
      'Results': 'Ergebnisse', 'Output': 'Ausgang', 'Outputs': 'Ausgänge', 'Input': 'Eingang', 'Inputs': 'Eingänge',
      'Theory': 'Theorie', 'Formulas': 'Formeln', 'Formula': 'Formel', 'Quiz': 'Quiz',
      'Instructions': 'Anleitung', 'Experiments': 'Experimente', 'Overview': 'Überblick',
      'Export CSV': 'CSV exportieren', 'Download CSV': 'CSV herunterladen',
      'Frequency': 'Frequenz', 'Amplitude': 'Amplitude', 'Damping': 'Dämpfung',
      'Mass': 'Masse', 'Velocity': 'Geschwindigkeit', 'Acceleration': 'Beschleunigung', 'Force': 'Kraft',
      'Energy': 'Energie', 'Kinetic Energy': 'Kinetische Energie', 'Potential Energy': 'Potenzielle Energie',
      'Total Energy': 'Gesamtenergie', 'Power': 'Leistung', 'Torque': 'Drehmoment', 'Efficiency': 'Wirkungsgrad',
      'Voltage': 'Spannung', 'Current': 'Stromstärke', 'Resistance': 'Widerstand', 'Capacitance': 'Kapazität',
      'Wavelength': 'Wellenlänge', 'Angle': 'Winkel', 'Radius': 'Radius', 'Distance': 'Abstand',
      'Pressure': 'Druck', 'Temperature': 'Temperatur', 'Volume': 'Volumen', 'Density': 'Dichte',
      'Speed': 'Drehzahl / Tempo', 'RPM': 'U/min', 'Load': 'Last', 'Throttle': 'Drosselklappe',
      'Compression Ratio': 'Verdichtungsverhältnis', 'Thermal Efficiency': 'Thermischer Wirkungsgrad',
      'Truth Table': 'Wahrheitstabelle', 'Clock': 'Takt', 'Enable': 'Freigabe',
      'Insert': 'Einfügen', 'Delete': 'Löschen', 'Search': 'Suchen', 'Sort': 'Sortieren',
      'Time': 'Zeit', 'Period': 'Periode', 'Phase': 'Phase', 'Zoom': 'Zoom',
      'Correct!': 'Richtig!', 'Incorrect': 'Falsch', 'Score': 'Punkte', 'Submit': 'Prüfen', 'Next': 'Weiter',
    },
    pt: {
      'Play': 'Iniciar', 'Pause': 'Pausar', 'Resume': 'Continuar', 'Stop': 'Parar',
      'Start': 'Iniciar', 'Reset': 'Redefinir', 'Restart': 'Reiniciar', 'Step': 'Passo',
      'Run': 'Executar', 'Clear': 'Limpar', 'Apply': 'Aplicar', 'Close': 'Fechar',
      'Controls': 'Controles', 'Parameters': 'Parâmetros', 'Settings': 'Configurações',
      'Results': 'Resultados', 'Output': 'Saída', 'Outputs': 'Saídas', 'Input': 'Entrada', 'Inputs': 'Entradas',
      'Theory': 'Teoria', 'Formulas': 'Fórmulas', 'Formula': 'Fórmula', 'Quiz': 'Questionário',
      'Instructions': 'Instruções', 'Experiments': 'Experimentos', 'Overview': 'Visão Geral',
      'Export CSV': 'Exportar CSV', 'Download CSV': 'Baixar CSV',
      'Frequency': 'Frequência', 'Amplitude': 'Amplitude', 'Damping': 'Amortecimento',
      'Mass': 'Massa', 'Velocity': 'Velocidade', 'Acceleration': 'Aceleração', 'Force': 'Força',
      'Energy': 'Energia', 'Kinetic Energy': 'Energia Cinética', 'Potential Energy': 'Energia Potencial',
      'Total Energy': 'Energia Total', 'Power': 'Potência', 'Torque': 'Torque', 'Efficiency': 'Eficiência',
      'Voltage': 'Tensão', 'Current': 'Corrente', 'Resistance': 'Resistência', 'Capacitance': 'Capacitância',
      'Wavelength': 'Comprimento de onda', 'Angle': 'Ângulo', 'Radius': 'Raio', 'Distance': 'Distância',
      'Pressure': 'Pressão', 'Temperature': 'Temperatura', 'Volume': 'Volume', 'Density': 'Densidade',
      'Speed': 'Velocidade', 'RPM': 'RPM', 'Load': 'Carga', 'Throttle': 'Acelerador',
      'Compression Ratio': 'Taxa de compressão', 'Thermal Efficiency': 'Eficiência térmica',
      'Truth Table': 'Tabela Verdade', 'Clock': 'Clock', 'Enable': 'Habilitar',
      'Insert': 'Inserir', 'Delete': 'Remover', 'Search': 'Buscar', 'Sort': 'Ordenar',
      'Time': 'Tempo', 'Period': 'Período', 'Phase': 'Fase', 'Zoom': 'Zoom',
      'Correct!': 'Correto!', 'Incorrect': 'Incorreto', 'Score': 'Pontuação', 'Submit': 'Enviar', 'Next': 'Próximo',
    },
    it: {
      'Play': 'Avvia', 'Pause': 'Pausa', 'Resume': 'Riprendi', 'Stop': 'Ferma',
      'Start': 'Inizia', 'Reset': 'Reimposta', 'Restart': 'Riavvia', 'Step': 'Passo',
      'Run': 'Esegui', 'Clear': 'Pulisci', 'Apply': 'Applica', 'Close': 'Chiudi',
      'Controls': 'Controlli', 'Parameters': 'Parametri', 'Settings': 'Impostazioni',
      'Results': 'Risultati', 'Output': 'Uscita', 'Outputs': 'Uscite', 'Input': 'Ingresso', 'Inputs': 'Ingressi',
      'Theory': 'Teoria', 'Formulas': 'Formule', 'Formula': 'Formula', 'Quiz': 'Quiz',
      'Instructions': 'Istruzioni', 'Experiments': 'Esperimenti', 'Overview': 'Panoramica',
      'Export CSV': 'Esporta CSV', 'Download CSV': 'Scarica CSV',
      'Frequency': 'Frequenza', 'Amplitude': 'Ampiezza', 'Damping': 'Smorzamento',
      'Mass': 'Massa', 'Velocity': 'Velocità', 'Acceleration': 'Accelerazione', 'Force': 'Forza',
      'Energy': 'Energia', 'Kinetic Energy': 'Energia Cinetica', 'Potential Energy': 'Energia Potenziale',
      'Total Energy': 'Energia Totale', 'Power': 'Potenza', 'Torque': 'Coppia', 'Efficiency': 'Rendimento',
      'Voltage': 'Tensione', 'Current': 'Corrente', 'Resistance': 'Resistenza', 'Capacitance': 'Capacità',
      'Wavelength': 'Lunghezza d’onda', 'Angle': 'Angolo', 'Radius': 'Raggio', 'Distance': 'Distanza',
      'Pressure': 'Pressione', 'Temperature': 'Temperatura', 'Volume': 'Volume', 'Density': 'Densità',
      'Speed': 'Velocità', 'RPM': 'Giri/min', 'Load': 'Carico', 'Throttle': 'Acceleratore',
      'Compression Ratio': 'Rapporto di compressione', 'Thermal Efficiency': 'Rendimento termico',
      'Truth Table': 'Tavola di verità', 'Clock': 'Clock', 'Enable': 'Abilita',
      'Insert': 'Inserisci', 'Delete': 'Elimina', 'Search': 'Cerca', 'Sort': 'Ordina',
      'Time': 'Tempo', 'Period': 'Periodo', 'Phase': 'Fase', 'Zoom': 'Zoom',
      'Correct!': 'Corretto!', 'Incorrect': 'Errato', 'Score': 'Punteggio', 'Submit': 'Invia', 'Next': 'Avanti',
    },
    ru: {
      'Play': 'Пуск', 'Pause': 'Пауза', 'Resume': 'Продолжить', 'Stop': 'Стоп',
      'Start': 'Старт', 'Reset': 'Сброс', 'Restart': 'Перезапуск', 'Step': 'Шаг',
      'Run': 'Запуск', 'Clear': 'Очистить', 'Apply': 'Применить', 'Close': 'Закрыть',
      'Controls': 'Управление', 'Parameters': 'Параметры', 'Settings': 'Настройки',
      'Results': 'Результаты', 'Output': 'Выход', 'Outputs': 'Выходы', 'Input': 'Вход', 'Inputs': 'Входы',
      'Theory': 'Теория', 'Formulas': 'Формулы', 'Formula': 'Формула', 'Quiz': 'Тест',
      'Instructions': 'Инструкция', 'Experiments': 'Эксперименты', 'Overview': 'Обзор',
      'Export CSV': 'Экспорт CSV', 'Download CSV': 'Скачать CSV',
      'Frequency': 'Частота', 'Amplitude': 'Амплитуда', 'Damping': 'Затухание',
      'Mass': 'Масса', 'Velocity': 'Скорость', 'Acceleration': 'Ускорение', 'Force': 'Сила',
      'Energy': 'Энергия', 'Kinetic Energy': 'Кинетическая энергия', 'Potential Energy': 'Потенциальная энергия',
      'Total Energy': 'Полная энергия', 'Power': 'Мощность', 'Torque': 'Крутящий момент', 'Efficiency': 'КПД',
      'Voltage': 'Напряжение', 'Current': 'Ток', 'Resistance': 'Сопротивление', 'Capacitance': 'Ёмкость',
      'Wavelength': 'Длина волны', 'Angle': 'Угол', 'Radius': 'Радиус', 'Distance': 'Расстояние',
      'Pressure': 'Давление', 'Temperature': 'Температура', 'Volume': 'Объём', 'Density': 'Плотность',
      'Speed': 'Скорость', 'RPM': 'об/мин', 'Load': 'Нагрузка', 'Throttle': 'Дроссель',
      'Compression Ratio': 'Степень сжатия', 'Thermal Efficiency': 'Термический КПД',
      'Truth Table': 'Таблица истинности', 'Clock': 'Такт', 'Enable': 'Разрешение',
      'Insert': 'Вставить', 'Delete': 'Удалить', 'Search': 'Поиск', 'Sort': 'Сортировка',
      'Time': 'Время', 'Period': 'Период', 'Phase': 'Фаза', 'Zoom': 'Масштаб',
      'Correct!': 'Верно!', 'Incorrect': 'Неверно', 'Score': 'Баллы', 'Submit': 'Проверить', 'Next': 'Далее',
    },
    'zh-cn': {
      'Play': '播放', 'Pause': '暂停', 'Resume': '继续', 'Stop': '停止',
      'Start': '开始', 'Reset': '重置', 'Restart': '重新开始', 'Step': '单步',
      'Run': '运行', 'Clear': '清除', 'Apply': '应用', 'Close': '关闭',
      'Controls': '控制面板', 'Parameters': '参数设置', 'Settings': '设置',
      'Results': '结果', 'Output': '输出', 'Outputs': '输出', 'Input': '输入', 'Inputs': '输入',
      'Theory': '理论', 'Formulas': '公式', 'Formula': '公式', 'Quiz': '测验',
      'Instructions': '操作说明', 'Experiments': '实验', 'Overview': '概览',
      'Export CSV': '导出 CSV', 'Download CSV': '下载 CSV',
      'Frequency': '频率', 'Amplitude': '振幅', 'Damping': '阻尼',
      'Mass': '质量', 'Velocity': '速度', 'Acceleration': '加速度', 'Force': '力',
      'Energy': '能量', 'Kinetic Energy': '动能', 'Potential Energy': '势能',
      'Total Energy': '总能量', 'Power': '功率', 'Torque': '扭矩', 'Efficiency': '效率',
      'Voltage': '电压', 'Current': '电流', 'Resistance': '电阻', 'Capacitance': '电容',
      'Wavelength': '波长', 'Angle': '角度', 'Radius': '半径', 'Distance': '距离',
      'Pressure': '压力', 'Temperature': '温度', 'Volume': '体积', 'Density': '密度',
      'Speed': '速度', 'RPM': '转速 (RPM)', 'Load': '负载', 'Throttle': '节气门',
      'Compression Ratio': '压缩比', 'Thermal Efficiency': '热效率',
      'Truth Table': '真值表', 'Clock': '时钟', 'Enable': '使能',
      'Insert': '插入', 'Delete': '删除', 'Search': '搜索', 'Sort': '排序',
      'Time': '时间', 'Period': '周期', 'Phase': '相位', 'Zoom': '缩放',
      'Correct!': '正确！', 'Incorrect': '错误', 'Score': '得分', 'Submit': '提交', 'Next': '下一题',
    },
    'zh-tw': {
      'Play': '播放', 'Pause': '暫停', 'Resume': '繼續', 'Stop': '停止',
      'Start': '開始', 'Reset': '重設', 'Restart': '重新開始', 'Step': '單步',
      'Run': '執行', 'Clear': '清除', 'Apply': '套用', 'Close': '關閉',
      'Controls': '控制面板', 'Parameters': '參數設定', 'Settings': '設定',
      'Results': '結果', 'Output': '輸出', 'Outputs': '輸出', 'Input': '輸入', 'Inputs': '輸入',
      'Theory': '理論', 'Formulas': '公式', 'Formula': '公式', 'Quiz': '測驗',
      'Instructions': '操作說明', 'Experiments': '實驗', 'Overview': '概覽',
      'Export CSV': '匯出 CSV', 'Download CSV': '下載 CSV',
      'Frequency': '頻率', 'Amplitude': '振幅', 'Damping': '阻尼',
      'Mass': '質量', 'Velocity': '速度', 'Acceleration': '加速度', 'Force': '力',
      'Energy': '能量', 'Kinetic Energy': '動能', 'Potential Energy': '位能',
      'Total Energy': '總能量', 'Power': '功率', 'Torque': '扭矩', 'Efficiency': '效率',
      'Voltage': '電壓', 'Current': '電流', 'Resistance': '電阻', 'Capacitance': '電容',
      'Wavelength': '波長', 'Angle': '角度', 'Radius': '半徑', 'Distance': '距離',
      'Pressure': '壓力', 'Temperature': '溫度', 'Volume': '體積', 'Density': '密度',
      'Speed': '速度', 'RPM': '轉速 (RPM)', 'Load': '負載', 'Throttle': '節氣門',
      'Compression Ratio': '壓縮比', 'Thermal Efficiency': '熱效率',
      'Truth Table': '真值表', 'Clock': '時脈', 'Enable': '致能',
      'Insert': '插入', 'Delete': '刪除', 'Search': '搜尋', 'Sort': '排序',
      'Time': '時間', 'Period': '週期', 'Phase': '相位', 'Zoom': '縮放',
      'Correct!': '正確！', 'Incorrect': '錯誤', 'Score': '得分', 'Submit': '送出', 'Next': '下一題',
    },
    ja: {
      'Play': '再生', 'Pause': '一時停止', 'Resume': '再開', 'Stop': '停止',
      'Start': '開始', 'Reset': 'リセット', 'Restart': '再起動', 'Step': 'ステップ',
      'Run': '実行', 'Clear': 'クリア', 'Apply': '適用', 'Close': '閉じる',
      'Controls': '操作パネル', 'Parameters': 'パラメータ', 'Settings': '設定',
      'Results': '結果', 'Output': '出力', 'Outputs': '出力', 'Input': '入力', 'Inputs': '入力',
      'Theory': '理論', 'Formulas': '公式', 'Formula': '公式', 'Quiz': 'クイズ',
      'Instructions': '手順', 'Experiments': '実験', 'Overview': '概要',
      'Export CSV': 'CSV出力', 'Download CSV': 'CSVダウンロード',
      'Frequency': '周波数', 'Amplitude': '振幅', 'Damping': '減衰',
      'Mass': '質量', 'Velocity': '速度', 'Acceleration': '加速度', 'Force': '力',
      'Energy': 'エネルギー', 'Kinetic Energy': '運動エネルギー', 'Potential Energy': '位置エネルギー',
      'Total Energy': '全エネルギー', 'Power': '仕事率・電力', 'Torque': 'トルク', 'Efficiency': '効率',
      'Voltage': '電圧', 'Current': '電流', 'Resistance': '抵抗', 'Capacitance': '静電容量',
      'Wavelength': '波長', 'Angle': '角度', 'Radius': '半径', 'Distance': '距離',
      'Pressure': '圧力', 'Temperature': '温度', 'Volume': '体積', 'Density': '密度',
      'Speed': '速度', 'RPM': '回転数 (RPM)', 'Load': '負荷', 'Throttle': 'スロットル',
      'Compression Ratio': '圧縮比', 'Thermal Efficiency': '熱効率',
      'Truth Table': '真理値表', 'Clock': 'クロック', 'Enable': 'イネーブル',
      'Insert': '挿入', 'Delete': '削除', 'Search': '検索', 'Sort': '整列',
      'Time': '時間', 'Period': '周期', 'Phase': '位相', 'Zoom': 'ズーム',
      'Correct!': '正解！', 'Incorrect': '不正解', 'Score': 'スコア', 'Submit': '送信', 'Next': '次へ',
    },
    ko: {
      'Play': '재생', 'Pause': '일시정지', 'Resume': '재개', 'Stop': '정지',
      'Start': '시작', 'Reset': '초기화', 'Restart': '재시작', 'Step': '단계',
      'Run': '실행', 'Clear': '지우기', 'Apply': '적용', 'Close': '닫기',
      'Controls': '제어판', 'Parameters': '매개변수', 'Settings': '설정',
      'Results': '결과', 'Output': '출력', 'Outputs': '출력', 'Input': '입력', 'Inputs': '입력',
      'Theory': '이론', 'Formulas': '공식', 'Formula': '공식', 'Quiz': '퀴즈',
      'Instructions': '사용법', 'Experiments': '실험', 'Overview': '개요',
      'Export CSV': 'CSV 내보내기', 'Download CSV': 'CSV 다운로드',
      'Frequency': '진동수', 'Amplitude': '진폭', 'Damping': '감쇠',
      'Mass': '질량', 'Velocity': '속도', 'Acceleration': '가속도', 'Force': '힘',
      'Energy': '에너지', 'Kinetic Energy': '운동 에너지', 'Potential Energy': '위치 에너지',
      'Total Energy': '총 에너지', 'Power': '전력 / 일률', 'Torque': '토크', 'Efficiency': '효율',
      'Voltage': '전압', 'Current': '전류', 'Resistance': '저항', 'Capacitance': '정전용량',
      'Wavelength': '파장', 'Angle': '각도', 'Radius': '반지름', 'Distance': '거리',
      'Pressure': '압력', 'Temperature': '온도', 'Volume': '부피', 'Density': '밀도',
      'Speed': '속력', 'RPM': '회전수 (RPM)', 'Load': '부하', 'Throttle': '스로틀',
      'Compression Ratio': '압축비', 'Thermal Efficiency': '열효율',
      'Truth Table': '진리표', 'Clock': '클록', 'Enable': '활성화',
      'Insert': '삽입', 'Delete': '삭제', 'Search': '검색', 'Sort': '정렬',
      'Time': '시간', 'Period': '주기', 'Phase': '위상', 'Zoom': '확대/축소',
      'Correct!': '정답!', 'Incorrect': '오답', 'Score': '점수', 'Submit': '제출', 'Next': '다음',
    },
    ar: {
      'Play': 'تشغيل', 'Pause': 'إيقاف مؤقت', 'Resume': 'استئناف', 'Stop': 'إيقاف',
      'Start': 'بدء', 'Reset': 'إعادة تعيين', 'Restart': 'إعادة تشغيل', 'Step': 'خطوة',
      'Run': 'تنفيذ', 'Clear': 'مسح', 'Apply': 'تطبيق', 'Close': 'إغلاق',
      'Controls': 'التحكم', 'Parameters': 'المتغيرات', 'Settings': 'الإعدادات',
      'Results': 'النتائج', 'Output': 'المخرج', 'Outputs': 'المخرجات', 'Input': 'المدخل', 'Inputs': 'المدخلات',
      'Theory': 'النظرية', 'Formulas': 'المعادلات', 'Formula': 'المعادلة', 'Quiz': 'اختبار',
      'Instructions': 'التعليمات', 'Experiments': 'التجارب', 'Overview': 'نظرة عامة',
      'Export CSV': 'تصدير CSV', 'Download CSV': 'تنزيل CSV',
      'Frequency': 'التردد', 'Amplitude': 'السعة', 'Damping': 'التخميد',
      'Mass': 'الكتلة', 'Velocity': 'السرعة', 'Acceleration': 'التسارع', 'Force': 'القوة',
      'Energy': 'الطاقة', 'Kinetic Energy': 'الطاقة الحركية', 'Potential Energy': 'طاقة الوضع',
      'Total Energy': 'الطاقة الكلية', 'Power': 'القدرة', 'Torque': 'العزم', 'Efficiency': 'الكفاءة',
      'Voltage': 'الجهد', 'Current': 'التيار', 'Resistance': 'المقاومة', 'Capacitance': 'السعة',
      'Wavelength': 'الطول الموجي', 'Angle': 'الزاوية', 'Radius': 'نصف القطر', 'Distance': 'المسافة',
      'Pressure': 'الضغط', 'Temperature': 'درجة الحرارة', 'Volume': 'الحجم', 'Density': 'الكثافة',
      'Speed': 'السرعة', 'RPM': 'دورة/دقيقة', 'Load': 'الحمل', 'Throttle': 'الخانق',
      'Compression Ratio': 'نسبة الانضغاط', 'Thermal Efficiency': 'الكفاءة الحرارية',
      'Truth Table': 'جدول الحقيقة', 'Clock': 'الساعة', 'Enable': 'تفعيل',
      'Insert': 'إدراج', 'Delete': 'حذف', 'Search': 'بحث', 'Sort': 'فرز',
      'Time': 'الزمن', 'Period': 'الدور', 'Phase': 'الطور', 'Zoom': 'تكبير',
      'Correct!': 'صحيح!', 'Incorrect': 'خطأ', 'Score': 'النتيجة', 'Submit': 'إرسال', 'Next': 'التالي',
    },
    hi: {
      'Play': 'चलाएं', 'Pause': 'रोकें', 'Resume': 'जारी रखें', 'Stop': 'बंद करें',
      'Start': 'शुरू करें', 'Reset': 'रीसेट', 'Restart': 'पुनः प्रारंभ', 'Step': 'अगला चरण',
      'Run': 'चलाएं', 'Clear': 'साफ़ करें', 'Apply': 'लागू करें', 'Close': 'बंद करें',
      'Controls': 'नियंत्रण', 'Parameters': 'पैरामीटर', 'Settings': 'सेटिंग्स',
      'Results': 'परिणाम', 'Output': 'आउटपुट', 'Outputs': 'आउटपुट', 'Input': 'इनपुट', 'Inputs': 'इनपुट',
      'Theory': 'सिद्धांत', 'Formulas': 'सूत्र', 'Formula': 'सूत्र', 'Quiz': 'प्रश्नोत्तरी',
      'Instructions': 'निर्देश', 'Experiments': 'प्रयोग', 'Overview': 'अवलोकन',
      'Export CSV': 'CSV निर्यात करें', 'Download CSV': 'CSV डाउनलोड करें',
      'Frequency': 'आवृत्ति', 'Amplitude': 'आयाम', 'Damping': 'अवमंदन',
      'Mass': 'द्रव्यमान', 'Velocity': 'वेग', 'Acceleration': 'त्वरण', 'Force': 'बल',
      'Energy': 'ऊर्जा', 'Kinetic Energy': 'गतिज ऊर्जा', 'Potential Energy': 'स्थितिज ऊर्जा',
      'Total Energy': 'कुल ऊर्जा', 'Power': 'शक्ति', 'Torque': 'बल आघूर्ण', 'Efficiency': 'दक्षता',
      'Voltage': 'वोल्टेज', 'Current': 'धारा', 'Resistance': 'प्रतिरोध', 'Capacitance': 'धारिता',
      'Wavelength': 'तरंगदैर्ध्य', 'Angle': 'कोण', 'Radius': 'त्रिज्या', 'Distance': 'दूरी',
      'Pressure': 'दाब', 'Temperature': 'तापमान', 'Volume': 'आयतन', 'Density': 'घनत्व',
      'Speed': 'चाल', 'RPM': 'RPM', 'Load': 'भार', 'Throttle': 'थ्रॉटल',
      'Compression Ratio': 'संपीड़न अनुपात', 'Thermal Efficiency': 'तापीय दक्षता',
      'Truth Table': 'सत्यता सारणी', 'Clock': 'क्लॉक', 'Enable': 'सक्षम',
      'Insert': 'डालें', 'Delete': 'हटाएं', 'Search': 'खोजें', 'Sort': 'क्रमबद्ध करें',
      'Time': 'समय', 'Period': 'आवर्तकाल', 'Phase': 'कला', 'Zoom': 'ज़ूम',
      'Correct!': 'सही!', 'Incorrect': 'गलत', 'Score': 'अंक', 'Submit': 'सबमिट करें', 'Next': 'अगला',
    },
    tr: {
      'Play': 'Oynat', 'Pause': 'Duraklat', 'Resume': 'Devam Et', 'Stop': 'Durdur',
      'Start': 'Başlat', 'Reset': 'Sıfırla', 'Restart': 'Yeniden Başlat', 'Step': 'Adım',
      'Run': 'Çalıştır', 'Clear': 'Temizle', 'Apply': 'Uygula', 'Close': 'Kapat',
      'Controls': 'Kontroller', 'Parameters': 'Parametreler', 'Settings': 'Ayarlar',
      'Results': 'Sonuçlar', 'Output': 'Çıkış', 'Outputs': 'Çıkışlar', 'Input': 'Giriş', 'Inputs': 'Girişler',
      'Theory': 'Teori', 'Formulas': 'Formüller', 'Formula': 'Formül', 'Quiz': 'Test',
      'Instructions': 'Talimatlar', 'Experiments': 'Deneyler', 'Overview': 'Genel Bakış',
      'Export CSV': 'CSV Dışa Aktar', 'Download CSV': 'CSV İndir',
      'Frequency': 'Frekans', 'Amplitude': 'Genlik', 'Damping': 'Sönümleme',
      'Mass': 'Kütle', 'Velocity': 'Hız', 'Acceleration': 'İvme', 'Force': 'Kuvvet',
      'Energy': 'Enerji', 'Kinetic Energy': 'Kinetik Enerji', 'Potential Energy': 'Potansiyel Enerji',
      'Total Energy': 'Toplam Enerji', 'Power': 'Güç', 'Torque': 'Tork', 'Efficiency': 'Verim',
      'Voltage': 'Gerilim', 'Current': 'Akım', 'Resistance': 'Direnç', 'Capacitance': 'Sığa',
      'Wavelength': 'Dalga boyu', 'Angle': 'Açı', 'Radius': 'Yarıçap', 'Distance': 'Mesafe',
      'Pressure': 'Basınç', 'Temperature': 'Sıcaklık', 'Volume': 'Hacim', 'Density': 'Yoğunluk',
      'Speed': 'Hız', 'RPM': 'Devir/dk', 'Load': 'Yük', 'Throttle': 'Gaz Kelebeği',
      'Compression Ratio': 'Sıkıştırma Oranı', 'Thermal Efficiency': 'Isıl Verim',
      'Truth Table': 'Doğruluk Tablosu', 'Clock': 'Saat', 'Enable': 'Etkin',
      'Insert': 'Ekle', 'Delete': 'Sil', 'Search': 'Ara', 'Sort': 'Sırala',
      'Time': 'Zaman', 'Period': 'Periyot', 'Phase': 'Faz', 'Zoom': 'Yakınlaştır',
      'Correct!': 'Doğru!', 'Incorrect': 'Yanlış', 'Score': 'Puan', 'Submit': 'Gönder', 'Next': 'Sonraki',
    },
    nl: {
      'Play': 'Afspelen', 'Pause': 'Pauzeren', 'Resume': 'Hervatten', 'Stop': 'Stoppen',
      'Start': 'Starten', 'Reset': 'Resetten', 'Restart': 'Herstarten', 'Step': 'Stap',
      'Run': 'Uitvoeren', 'Clear': 'Wissen', 'Apply': 'Toepassen', 'Close': 'Sluiten',
      'Controls': 'Bediening', 'Parameters': 'Parameters', 'Settings': 'Instellingen',
      'Results': 'Resultaten', 'Output': 'Uitgang', 'Outputs': 'Uitgangen', 'Input': 'Ingang', 'Inputs': 'Ingangen',
      'Theory': 'Theorie', 'Formulas': 'Formules', 'Formula': 'Formule', 'Quiz': 'Quiz',
      'Instructions': 'Instructies', 'Experiments': 'Experimenten', 'Overview': 'Overzicht',
      'Export CSV': 'CSV exporteren', 'Download CSV': 'CSV downloaden',
      'Frequency': 'Frequentie', 'Amplitude': 'Amplitude', 'Damping': 'Demping',
      'Mass': 'Massa', 'Velocity': 'Snelheid', 'Acceleration': 'Versnelling', 'Force': 'Kracht',
      'Energy': 'Energie', 'Kinetic Energy': 'Kinetische energie', 'Potential Energy': 'Potentiële energie',
      'Total Energy': 'Totale energie', 'Power': 'Vermogen', 'Torque': 'Koppel', 'Efficiency': 'Rendement',
      'Voltage': 'Spanning', 'Current': 'Stroom', 'Resistance': 'Weerstand', 'Capacitance': 'Capaciteit',
      'Wavelength': 'Golflengte', 'Angle': 'Hoek', 'Radius': 'Straal', 'Distance': 'Afstand',
      'Pressure': 'Druk', 'Temperature': 'Temperatuur', 'Volume': 'Volume', 'Density': 'Dichtheid',
      'Speed': 'Snelheid', 'RPM': 'Toeren/min', 'Load': 'Belasting', 'Throttle': 'Gashendel',
      'Compression Ratio': 'Compressieverhouding', 'Thermal Efficiency': 'Thermisch rendement',
      'Truth Table': 'Waarheidstabel', 'Clock': 'Klok', 'Enable': 'Inschakelen',
      'Insert': 'Invoegen', 'Delete': 'Verwijderen', 'Search': 'Zoeken', 'Sort': 'Sorteren',
      'Time': 'Tijd', 'Period': 'Periode', 'Phase': 'Fase', 'Zoom': 'Zoom',
      'Correct!': 'Juist!', 'Incorrect': 'Onjuist', 'Score': 'Score', 'Submit': 'Controleren', 'Next': 'Volgende',
    },
    pl: {
      'Play': 'Start', 'Pause': 'Pauza', 'Resume': 'Wznów', 'Stop': 'Stop',
      'Start': 'Rozpocznij', 'Reset': 'Resetuj', 'Restart': 'Restartuj', 'Step': 'Krok',
      'Run': 'Uruchom', 'Clear': 'Wyczyść', 'Apply': 'Zastosuj', 'Close': 'Zamknij',
      'Controls': 'Sterowanie', 'Parameters': 'Parametry', 'Settings': 'Ustawienia',
      'Results': 'Wyniki', 'Output': 'Wyjście', 'Outputs': 'Wyjścia', 'Input': 'Wejście', 'Inputs': 'Wejścia',
      'Theory': 'Teoria', 'Formulas': 'Wzory', 'Formula': 'Wzór', 'Quiz': 'Quiz',
      'Instructions': 'Instrukcja', 'Experiments': 'Eksperymenty', 'Overview': 'Przegląd',
      'Export CSV': 'Eksportuj CSV', 'Download CSV': 'Pobierz CSV',
      'Frequency': 'Częstotliwość', 'Amplitude': 'Amplituda', 'Damping': 'Tłumienie',
      'Mass': 'Masa', 'Velocity': 'Prędkość', 'Acceleration': 'Przyspieszenie', 'Force': 'Siła',
      'Energy': 'Energia', 'Kinetic Energy': 'Energia kinetyczna', 'Potential Energy': 'Energia potencjalna',
      'Total Energy': 'Energia całkowita', 'Power': 'Moc', 'Torque': 'Moment obrotowy', 'Efficiency': 'Sprawność',
      'Voltage': 'Napięcie', 'Current': 'Prąd', 'Resistance': 'Rezystancja', 'Capacitance': 'Pojemność',
      'Wavelength': 'Długość fali', 'Angle': 'Kąt', 'Radius': 'Promień', 'Distance': 'Odległość',
      'Pressure': 'Ciśnienie', 'Temperature': 'Temperatura', 'Volume': 'Objętość', 'Density': 'Gęstość',
      'Speed': 'Prędkość', 'RPM': 'obr./min', 'Load': 'Obciążenie', 'Throttle': 'Przepustnica',
      'Compression Ratio': 'Stopień sprężania', 'Thermal Efficiency': 'Sprawność cieplna',
      'Truth Table': 'Tabela prawdy', 'Clock': 'Zegar', 'Enable': 'Zezwól',
      'Insert': 'Wstaw', 'Delete': 'Usuń', 'Search': 'Szukaj', 'Sort': 'Sortuj',
      'Time': 'Czas', 'Period': 'Okres', 'Phase': 'Faza', 'Zoom': 'Powiększenie',
      'Correct!': 'Poprawnie!', 'Incorrect': 'Błędnie', 'Score': 'Wynik', 'Submit': 'Sprawdź', 'Next': 'Dalej',
    },
  };

  var table = DICT[lang];
  if (!table) return;

  document.documentElement.lang = lang === 'zh-cn' ? 'zh-CN' : lang === 'zh-tw' ? 'zh-TW' : lang;
  if (lang === 'ar') {
    document.documentElement.dir = 'rtl';
    var style = document.createElement('style');
    style.textContent = 'canvas, svg, pre, code, .formula, .math { direction: ltr; unicode-bidi: isolate; }';
    (document.head || document.documentElement).appendChild(style);
  }

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1, CANVAS: 1, SVG: 1, TEXTAREA: 1 };

  function translateText(str) {
    if (!str) return str;
    var trimmed = str.trim();
    if (!trimmed || trimmed.length > 60) return str;
    if (table[trimmed]) {
      return str.replace(trimmed, table[trimmed]);
    }
    // Handle trailing colon e.g. "Frequency:"
    if (trimmed.endsWith(':')) {
      var base = trimmed.slice(0, -1).trim();
      if (table[base]) return str.replace(base, table[base]);
    }
    return str;
  }

  function walkAndTranslate(root) {
    if (!root) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var p = node.parentElement;
      if (!p || SKIP_TAGS[p.tagName]) continue;
      var orig = node.nodeValue;
      var next = translateText(orig);
      if (next !== orig) node.nodeValue = next;
    }

    if (root.querySelectorAll) {
      root.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function (el) {
        ['placeholder', 'title', 'aria-label'].forEach(function (attr) {
          var v = el.getAttribute(attr);
          if (v) {
            var nv = translateText(v);
            if (nv !== v) el.setAttribute(attr, nv);
          }
        });
      });
    }
  }

  function loadAutoTranslate() {
    if (window.LusAutoTranslate) {
      window.LusAutoTranslate({ lang: lang, root: document.body });
      return;
    }
    var s = document.createElement('script');
    s.src = '/i18n/auto-translate.js';
    s.defer = true;
    s.onload = function () {
      if (window.LusAutoTranslate) {
        window.LusAutoTranslate({ lang: lang, root: document.body });
      }
    };
    (document.head || document.documentElement).appendChild(s);
  }

  function init() {
    walkAndTranslate(document.body);
    var obs = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === 'childList') {
          m.addedNodes.forEach(function (n) {
            if (n.nodeType === 1) walkAndTranslate(n);
          });
        }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true });
    loadAutoTranslate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
