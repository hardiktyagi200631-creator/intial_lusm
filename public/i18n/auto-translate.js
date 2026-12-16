(function () {
  'use strict';

  var GT_MAP = {
    es: 'es',
    fr: 'fr',
    de: 'de',
    pt: 'pt',
    it: 'it',
    ru: 'ru',
    'zh-cn': 'zh-CN',
    'zh-tw': 'zh-TW',
    ja: 'ja',
    ko: 'ko',
    ar: 'ar',
    hi: 'hi',
    tr: 'tr',
    nl: 'nl',
    pl: 'pl',
  };

  var SKIP_TAGS = {
    SCRIPT: 1,
    STYLE: 1,
    CODE: 1,
    PRE: 1,
    CANVAS: 1,
    SVG: 1,
    TEXTAREA: 1,
    NOSCRIPT: 1,
    KBD: 1,
  };

  function hasTranslatableLatin(str) {
    if (!str) return false;
    var t = str.trim();
    if (t.length < 2) return false;
    // Skip pure URLs, emails, or single-letter variables
    if (/^(https?:\/\/|mailto:|\/labs\/|\/simulations\/)/i.test(t)) return false;
    if (/^[\w.+-]+@[\w-]+\.[\w.-]+$/.test(t)) return false;
    return /[A-Za-z]{2,}/.test(t);
  }

  function isSkippedElement(el) {
    while (el && el.nodeType === 1) {
      if (SKIP_TAGS[el.tagName]) return true;
      if (
        el.getAttribute('translate') === 'no' ||
        el.hasAttribute('data-i18n-done') ||
        el.classList.contains('formula-block') ||
        el.classList.contains('formula') ||
        el.classList.contains('brand-name') ||
        el.classList.contains('footer-title')
      ) {
        return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  function loadCache(lang) {
    try {
      var raw = localStorage.getItem('lus-tr-v1:' + lang);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveCache(lang, cache) {
    try {
      var keys = Object.keys(cache);
      if (keys.length > 1500) {
        var trimmed = {};
        for (var i = keys.length - 1200; i < keys.length; i++) {
          trimmed[keys[i]] = cache[keys[i]];
        }
        cache = trimmed;
      }
      localStorage.setItem('lus-tr-v1:' + lang, JSON.stringify(cache));
    } catch (e) {}
  }

  async function translateBatch(texts, tl) {
    if (!texts.length) return [];
    var SEP = '\n[[~]]\n';
    var joined = texts.join(SEP);
    var url =
      'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
      encodeURIComponent(tl) +
      '&dt=t&q=' +
      encodeURIComponent(joined);

    var res = await fetch(url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    var data = await res.json();
    var out = '';
    if (Array.isArray(data) && Array.isArray(data[0])) {
      for (var i = 0; i < data[0].length; i++) {
        if (data[0][i] && data[0][i][0]) out += data[0][i][0];
      }
    }
    var parts = out.split(/\s*\[\[~\]\]\s*/);
    if (parts.length === texts.length) return parts;

    // Fallback: translate individually if delimiter count differed
    var results = [];
    for (var j = 0; j < texts.length; j++) {
      try {
        var r2 = await fetch(
          'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' +
            encodeURIComponent(tl) +
            '&dt=t&q=' +
            encodeURIComponent(texts[j]),
        );
        var d2 = await r2.json();
        var s2 = '';
        if (Array.isArray(d2) && Array.isArray(d2[0])) {
          for (var k = 0; k < d2[0].length; k++) {
            if (d2[0][k] && d2[0][k][0]) s2 += d2[0][k][0];
          }
        }
        results.push(s2 || texts[j]);
      } catch (e) {
        results.push(texts[j]);
      }
    }
    return results;
  }

  window.LusAutoTranslate = function (opts) {
    var lang = String((opts && opts.lang) || '').toLowerCase();
    var tl = GT_MAP[lang];
    if (!tl) return;
    var root = (opts && opts.root) || document.body;
    if (!root) return;

    var cache = loadCache(lang);
    var inFlight = new Set();
    var timer = null;

    async function processRoot() {
      var nodes = [];
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        if (node.__lusTranslated === lang) continue;
        var p = node.parentElement;
        if (!p || isSkippedElement(p)) continue;
        var val = node.nodeValue;
        if (!hasTranslatableLatin(val)) continue;
        var key = val.trim();
        if (cache[key]) {
          node.nodeValue = val.replace(key, cache[key]);
          node.__lusTranslated = lang;
        } else if (!inFlight.has(key)) {
          nodes.push({ node: node, val: val, key: key });
        }
      }

      if (!nodes.length) return;

      // Deduplicate keys and batch by <= 1800 chars per request
      var uniqueKeys = [];
      var seen = {};
      for (var i = 0; i < nodes.length; i++) {
        var k = nodes[i].key;
        if (!seen[k]) {
          seen[k] = true;
          uniqueKeys.push(k);
          inFlight.add(k);
        }
      }

      var batches = [];
      var cur = [];
      var curLen = 0;
      for (var b = 0; b < uniqueKeys.length; b++) {
        var item = uniqueKeys[b];
        if (cur.length >= 20 || (curLen + item.length > 1600 && cur.length > 0)) {
          batches.push(cur);
          cur = [];
          curLen = 0;
        }
        cur.push(item);
        curLen += item.length;
      }
      if (cur.length) batches.push(cur);

      await Promise.all(
        batches.map(async function (batch) {
          try {
            var translated = await translateBatch(batch, tl);
            for (var idx = 0; idx < batch.length; idx++) {
              cache[batch[idx]] = (translated[idx] || batch[idx]).trim();
              inFlight.delete(batch[idx]);
            }
          } catch (e) {
            for (var idx2 = 0; idx2 < batch.length; idx2++) {
              inFlight.delete(batch[idx2]);
            }
          }
        }),
      );

      saveCache(lang, cache);

      for (var n = 0; n < nodes.length; n++) {
        var entry = nodes[n];
        if (cache[entry.key] && entry.node.nodeValue === entry.val) {
          entry.node.nodeValue = entry.val.replace(entry.key, cache[entry.key]);
          entry.node.__lusTranslated = lang;
        }
      }
    }

    function schedule() {
      if (timer) clearTimeout(timer);
      timer = setTimeout(processRoot, 80);
    }

    processRoot();

    var obs = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        if (mutations[i].addedNodes && mutations[i].addedNodes.length) {
          schedule();
          return;
        }
      }
    });
    obs.observe(root, { childList: true, subtree: true });
  };
})();
