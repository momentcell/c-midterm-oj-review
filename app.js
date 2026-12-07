/* C11 OJ 期中上机交互复习工作台 · 极简开发工具版核心逻辑（零 Emoji · 线性 SVG · 实时高亮 IDE） */
(function () {
  'use strict';

  const STORAGE_KEY = 'c_midterm_oj_review_v1';

  const DATA = window.C_REVIEW_PROBLEMS || { totalSlots: 0, totalUnique: 0, groups: [], problems: [] };
  const KNOW = window.C_REVIEW_KNOWLEDGE || { modules: [], pitfalls: [], checklist: [] };
  const QUIZZES = window.C_REVIEW_QUIZZES || [];

  const probById = Object.create(null);
  DATA.problems.forEach((p) => { probById[p.id] = p; });

  const modById = Object.create(null);
  KNOW.modules.forEach((m) => { modById[m.id] = m; });

  const pitfallById = Object.create(null);
  KNOW.pitfalls.forEach((pf) => { pitfallById[pf.id] = pf; });

  /* ===================== 统一 1.65px 线性 SVG 图标库（全站 0 Emoji） ===================== */
  const ICON_PATHS = {
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    xCircle: '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>',
    alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    starFill: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="currentColor"/>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    chevLeft: '<polyline points="15 18 9 12 15 6"/>',
    chevRight: '<polyline points="9 18 15 12 9 6"/>',
    chevDown: '<polyline points="6 9 12 15 18 9"/>',
    extLink: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    bulb: '<path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    rotate: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    sun: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    snowflake: '<line x1="12" y1="2" x2="12" y2="22"/><line x1="4.93" y1="7" x2="19.07" y2="17"/><line x1="19.07" y1="7" x2="4.93" y2="17"/><polyline points="9 4 12 7 15 4"/><polyline points="9 20 12 17 15 20"/><polyline points="4 10 8 9 7 5"/><polyline points="20 14 16 15 17 19"/>',
    volumeOn: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
    volumeOff: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
    fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>'
  };

  function svg(name, size = 14, cls = 'ic') {
    const inner = ICON_PATHS[name] || '';
    return `<svg class="${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  /* ===================== 持久化状态（无缝兼容 v1 进度） ===================== */
  function defaultState() {
    return {
      theme: null,
      enginePref: 'auto',
      ideSplitPct: 47,
      xmasFx: true,
      soundFx: true,
      mastered: {},
      acSolved: {},
      wrong: {},
      starred: {},
      notes: {},
      drafts: {},
      drillResults: {},
      checklist: {},
      mockExam: null
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  /* ===================== 运行时状态 ===================== */
  const ui = {
    view: 'dashboard',
    knowledgeTab: 'modules',
    activeModuleId: 'M01',
    pitfallCat: 'ALL',
    probFilter: { group: 'ALL', module: 'ALL', tag: 'ALL', query: '', sort: 'default' },
    activeProblemId: null,
    showWhitespace: false,
    mobilePane: 'statement',
    consoleTab: 'result', // 'result' | 'sample' | 'custom'
    customInput: '',
    lastJudge: null,
    isRunning: false,
    drillFilter: { type: 'ALL', module: 'ALL', mode: 'ALL' },
    drillIndex: 0,
    drillSubmitted: {},
    cmdkQuery: '',
    cmdkActiveIdx: 0,
    localBase: null,
    localCompiler: '',
    examTimerId: null
  };

  /* ===================== 工具函数 ===================== */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripAnsi(s) {
    return String(s || '').replace(/\x1b\[[0-9;]*m/g, '');
  }

  function renderWS(str) {
    const text = String(str == null ? '' : str);
    if (!ui.showWhitespace) return esc(text);
    return esc(text)
      .replace(/ /g, '<span class="ws-space">&middot;</span>')
      .replace(/\t/g, '<span class="ws-space">&rarr;   </span>')
      .replace(/\n/g, '<span class="ws-nl">&crarr;</span>\n');
  }

  const C_KEYWORDS = new Set([
    'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default',
    'break', 'continue', 'return', 'sizeof', 'struct', 'typedef', 'enum', 'const', 'static', 'goto'
  ]);
  const C_TYPES = new Set([
    'int', 'long', 'short', 'char', 'float', 'double', 'void', 'unsigned', 'signed', 'size_t', 'bool'
  ]);

  function highlightC(code) {
    const src = String(code || '');
    const tokenRe = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|^\s*#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?(?:[eE][+-]?\d+)?[fFlLuU]*\b|\b[A-Za-z_]\w*\b)/gm;
    let out = '';
    let last = 0;
    let m;
    while ((m = tokenRe.exec(src)) !== null) {
      if (m.index > last) out += esc(src.slice(last, m.index));
      const tok = m[0];
      if (tok.startsWith('//') || tok.startsWith('/*')) out += '<span class="tok-com">' + esc(tok) + '</span>';
      else if (/^\s*#/.test(tok)) out += '<span class="tok-pre">' + esc(tok) + '</span>';
      else if (tok.startsWith('"') || tok.startsWith("'")) out += '<span class="tok-str">' + esc(tok) + '</span>';
      else if (/^\d/.test(tok)) out += '<span class="tok-num">' + esc(tok) + '</span>';
      else if (C_KEYWORDS.has(tok)) out += '<span class="tok-kw">' + esc(tok) + '</span>';
      else if (C_TYPES.has(tok)) out += '<span class="tok-type">' + esc(tok) + '</span>';
      else out += esc(tok);
      last = tokenRe.lastIndex;
    }
    if (last < src.length) out += esc(src.slice(last));
    return out;
  }

  function toast(msg) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    region.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.22s';
      setTimeout(() => el.remove(), 240);
    }, 2200);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      toast(label || '已复制到剪贴板');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      toast(label || '已复制到剪贴板');
    }
  }

  /* ===================== 主题控制 ===================== */
  function applyTheme() {
    const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = state.theme || (sysDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    const slot = document.getElementById('theme-icon-slot');
    if (slot) slot.innerHTML = svg(theme === 'dark' ? 'sun' : 'moon', 15, '');
    if (state.ideSplitPct) {
      document.documentElement.style.setProperty('--ide-split', state.ideSplitPct + '%');
    }
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    state.theme = cur === 'dark' ? 'light' : 'dark';
    saveState();
    applyTheme();
    toast(state.theme === 'dark' ? '已切换至深色外观' : '已切换至浅色外观');
  }

  /* ===================== 三层 C 判题引擎 ===================== */
  async function probeLocalJudge() {
    const candidates = [];
    if (location.protocol === 'http:' && (location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
      candidates.push(location.origin);
    }
    if (!candidates.includes('http://127.0.0.1:8765')) {
      candidates.push('http://127.0.0.1:8765');
    }
    ui.localBase = null;
    ui.localCompiler = '';
    for (const base of candidates) {
      try {
        const ctrl = new AbortController();
        const tid = setTimeout(() => ctrl.abort(), 1100);
        const r = await fetch(base + '/api/health', { signal: ctrl.signal });
        clearTimeout(tid);
        if (r.ok) {
          const info = await r.json();
          if (info && info.ok) {
            ui.localBase = base;
            ui.localCompiler = info.compiler || '本机 GCC';
            break;
          }
        }
      } catch {}
    }
    updateEngineBadge();
    return Boolean(ui.localBase);
  }

  function updateEngineBadge() {
    const dot = document.getElementById('engine-dot');
    const lbl = document.getElementById('engine-label');
    const detail = document.getElementById('local-engine-detail');
    if (detail) {
      detail.innerHTML = ui.localBase
        ? '<span style="color:var(--ok);font-weight:600;">已在线：</span>' + esc(ui.localCompiler) + '（' + esc(ui.localBase) + '）'
        : '运行 <code>local_judge/启动本地评测服务.bat</code> 即可离线毫秒级判题。';
    }
    if (!dot || !lbl) return;
    dot.className = 'status-dot';
    if ((state.enginePref === 'auto' || state.enginePref === 'local') && ui.localBase) {
      dot.classList.add('is-local');
      lbl.textContent = '本机 GCC';
    } else if (state.enginePref === 'local' && !ui.localBase) {
      dot.classList.add('is-off');
      lbl.textContent = '本机离线';
    } else if (state.enginePref === 'browser') {
      dot.classList.add('is-local');
      lbl.textContent = '内置离线引擎';
    } else if (state.enginePref === 'judge0') {
      dot.classList.add('is-cloud');
      lbl.textContent = 'Judge0 GCC';
    } else if (state.enginePref === 'godbolt') {
      dot.classList.add('is-cloud');
      lbl.textContent = 'Godbolt GCC';
    } else if (state.enginePref === 'wandbox') {
      dot.classList.add('is-cloud');
      lbl.textContent = 'Wandbox GCC';
    } else {
      dot.classList.add('is-cloud');
      lbl.textContent = '云端 / 离线就绪';
    }
  }

  function normalizeLines(s) {
    const lines = String(s || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    while (lines.length && lines[lines.length - 1] === '') lines.pop();
    return lines;
  }

  function judgeOutputClient(actual, expected, mode) {
    if (mode === 'custom' || !expected || !expected.trim()) {
      return { verdict: 'RUN', diff: [] };
    }
    const actLines = normalizeLines(actual);
    const expLines = normalizeLines(expected);
    if (actLines.length === expLines.length && actLines.every((v, i) => v === expLines[i])) {
      return { verdict: 'AC', diff: [] };
    }
    const diff = [];
    const maxLen = Math.max(actLines.length, expLines.length);
    for (let i = 0; i < maxLen; i++) {
      const e = i < expLines.length ? expLines[i] : null;
      const a = i < actLines.length ? actLines[i] : null;
      if (e !== a) diff.push({ line: i + 1, expected: e, actual: a });
    }
    const actToks = String(actual || '').trim().split(/\s+/).filter(Boolean);
    const expToks = String(expected || '').trim().split(/\s+/).filter(Boolean);
    const isPE = actToks.length === expToks.length && actToks.every((v, i) => v === expToks[i]);
    return { verdict: isPE ? 'PE' : 'WA', diff: diff.slice(0, 30) };
  }

  function diagnoseCompileError(log) {
    const tips = [];
    if (!log) return tips;
    if (/expected ['‘];['’]/.test(log)) tips.push('检测到缺少分号 `;`，请检查报错行及其上一行末尾。');
    if (/undefined reference to [`'‘](sqrt|pow|fabs|sin|cos|atan|ceil|floor)/.test(log)) {
      tips.push('数学函数链接失败：请确认包含 `#include <math.h>`（引擎已自动附带 `-lm`）。');
    }
    if (/implicit declaration of function [`'‘]gets['’]/.test(log) || /undefined reference to [`'‘]gets['’]/.test(log)) {
      tips.push('C11 已移除 `gets()`，请改用 `fgets(s, sizeof(s), stdin)` 并去除行尾换行符。');
    }
    if (/undeclared/.test(log)) tips.push('存在未声明标识符：检查拼写、作用域或是否漏引头文件。');
    if (/format ['‘]%f['’] expects argument of type ['‘]float \*['’], but argument.*double \*/.test(log)) {
      tips.push('`scanf` 读入 `double` 必须写 `%lf`，不能写 `%f`。');
    }
    if (/format ['‘]%d['’] expects argument of type ['‘]int['’], but argument.*long long/.test(log)) {
      tips.push('`long long` 需使用 `%lld` 输入输出。');
    }
    return tips;
  }

  async function runViaLocal(code, stdin, expected, mode) {
    const t0 = performance.now();
    const res = await fetch(ui.localBase + '/api/judge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, stdin, expected, mode, timeLimitMs: 2000 })
    });
    if (!res.ok) throw new Error('本地判题响应异常 (' + res.status + ')');
    const data = await res.json();
    data.engineName = '本机 ' + (ui.localCompiler || 'GCC');
    if (data.elapsedMs == null) data.elapsedMs = Math.round(performance.now() - t0);
    return data;
  }

  function b64EncodeUtf8(str) {
    const bytes = new TextEncoder().encode(String(str || ''));
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function b64DecodeUtf8(b64) {
    if (!b64) return '';
    const bin = atob(String(b64).replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  }

  function formatEngineErr(e) {
    if (!e) return '未知错误';
    if (e.name === 'AbortError' || /abort/i.test(String(e.message || e))) {
      return '请求超时（网络较慢或代码可能死循环）';
    }
    return e.message || String(e);
  }

  async function runViaJudge0(code, stdin, expected, mode) {
    const t0 = performance.now();
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 11000);
    const runStdin = stdin && !stdin.endsWith('\n') ? stdin + '\n' : stdin;
    let res;
    try {
      res = await fetch('https://ce.judge0.com/submissions/?base64_encoded=true&wait=true', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          source_code: b64EncodeUtf8(code),
          language_id: 50,
          stdin: b64EncodeUtf8(runStdin),
          cpu_time_limit: 2,
          wall_time_limit: 5
        })
      });
    } finally {
      clearTimeout(tid);
    }
    if (!res.ok) throw new Error('Judge0 HTTP ' + res.status);
    const data = await res.json();
    const elapsedMs = Math.round(performance.now() - t0);
    const stId = data.status && data.status.id;
    const compileLog = stripAnsi(b64DecodeUtf8(data.compile_output)).trim();
    const actual = b64DecodeUtf8(data.stdout);
    const errOut = b64DecodeUtf8(data.stderr);

    if (stId === 6) {
      return { verdict: 'CE', compileLog: compileLog || '编译失败', elapsedMs, engineName: '云端 Judge0 GCC' };
    }
    if (stId === 5) {
      return { verdict: 'TLE', compileLog, stderr: '程序运行超过 2 秒（请检查是否存在死循环或缺少 EOF 终止条件）。', elapsedMs, engineName: '云端 Judge0 GCC' };
    }
    if (stId && stId !== 3) {
      const desc = (data.status && data.status.description) || ('状态 ' + stId);
      return {
        verdict: 'RE',
        compileLog,
        stdout: actual,
        stderr: errOut || ('程序运行异常：' + desc),
        elapsedMs,
        engineName: '云端 Judge0 GCC'
      };
    }
    const judged = judgeOutputClient(actual, expected, mode);
    return { verdict: judged.verdict, diff: judged.diff, compileLog, stdout: actual, stderr: errOut, elapsedMs, engineName: '云端 Judge0 GCC' };
  }

  let jscppLoadPromise = null;
  function ensureJSCPP() {
    if (window.JSCPP) return Promise.resolve(window.JSCPP);
    if (jscppLoadPromise) return jscppLoadPromise;
    jscppLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = 'vendor/JSCPP.es5.min.js';
      s.async = true;
      s.onload = () => (window.JSCPP ? resolve(window.JSCPP) : reject(new Error('JSCPP 初始化失败')));
      s.onerror = () => reject(new Error('无法加载 vendor/JSCPP.es5.min.js'));
      document.head.appendChild(s);
    });
    return jscppLoadPromise;
  }

  function adaptCForJSCPP(src) {
    let s = String(src || '');
    s = s.replace(/\bint\s+main\s*\(\s*void\s*\)/g, 'int main()');
    return s;
  }

  function createC11StdioInclude(JSCPP, stdinStr) {
    const origLoad = JSCPP.includes && JSCPP.includes.cstdio && JSCPP.includes.cstdio.load;
    return {
      load: function (rt) {
        if (origLoad) {
          const realReg = rt.regFunc;
          rt.regFunc = function (f, type, name) {
            if (name === 'scanf' || name === 'sscanf' || name === 'getchar') return;
            return realReg.apply(this, arguments);
          };
          try { origLoad(rt); } finally { rt.regFunc = realReg; }
        }
        // Ensure EOF constant is defined
        try { rt.defVar('EOF', rt.intTypeLiteral, rt.val(rt.intTypeLiteral, -1, true)); } catch {}

        const stateIn = { buf: String(stdinStr || ''), pos: 0 };
        const charPtr = rt.normalPointerType(rt.charTypeLiteral);

        function assignTarget(ptr, rawVal, isChar) {
          if (!ptr) return false;
          if (rt.isNormalPointerType(ptr)) {
            const tt = ptr.t.targetType;
            const v = isChar
              ? rt.val(tt, typeof rawVal === 'string' ? rawVal.charCodeAt(0) : rawVal, true)
              : rt.val(tt, rawVal, true);
            ptr.v.target.v = v.v;
            return true;
          }
          if (rt.isArrayType(ptr) && typeof rawVal === 'string') {
            const arr = ptr.v.target;
            const len = Math.min(rawVal.length, arr.length - 1);
            for (let k = 0; k < len; k++) arr[k].v = rawVal.charCodeAt(k);
            if (len < arr.length) arr[len].v = 0;
            return true;
          }
          return false;
        }

        function parseScanf(srcObj, fmt, args) {
          let matched = 0;
          let fi = 0;
          let argIdx = 0;
          const skipWs = () => {
            while (srcObj.pos < srcObj.buf.length && /\s/.test(srcObj.buf[srcObj.pos])) srcObj.pos++;
          };

          while (fi < fmt.length) {
            if (/\s/.test(fmt[fi])) {
              skipWs();
              while (fi < fmt.length && /\s/.test(fmt[fi])) fi++;
              continue;
            }
            if (fmt[fi] !== '%') {
              if (srcObj.pos >= srcObj.buf.length) return matched === 0 ? -1 : matched;
              if (srcObj.buf[srcObj.pos] !== fmt[fi]) return matched;
              srcObj.pos++;
              fi++;
              continue;
            }
            fi++; // skip '%'
            if (fmt[fi] === '%') {
              if (srcObj.pos < srcObj.buf.length && srcObj.buf[srcObj.pos] === '%') { srcObj.pos++; fi++; continue; }
              return matched;
            }
            // Optional length modifiers: l, ll, h, L
            while (fi < fmt.length && (fmt[fi] === 'l' || fmt[fi] === 'h' || fmt[fi] === 'L')) fi++;
            const spec = fmt[fi++];
            if (!spec) break;
            const target = args[argIdx++];

            if (spec === 'c') {
              if (srcObj.pos >= srcObj.buf.length) return matched === 0 ? -1 : matched;
              const ch = srcObj.buf[srcObj.pos++];
              assignTarget(target, ch, true);
              matched++;
              continue;
            }

            skipWs();
            if (srcObj.pos >= srcObj.buf.length) return matched === 0 ? -1 : matched;
            const rest = srcObj.buf.slice(srcObj.pos);

            if (spec === 'd' || spec === 'i' || spec === 'u') {
              const m = rest.match(/^[+-]?\d+/);
              if (!m) return matched;
              srcObj.pos += m[0].length;
              assignTarget(target, parseInt(m[0], 10), false);
              matched++;
            } else if (spec === 'x' || spec === 'X') {
              const m = rest.match(/^(?:0[xX])?[0-9a-fA-F]+/);
              if (!m) return matched;
              srcObj.pos += m[0].length;
              assignTarget(target, parseInt(m[0], 16), false);
              matched++;
            } else if (spec === 'o') {
              const m = rest.match(/^[0-7]+/);
              if (!m) return matched;
              srcObj.pos += m[0].length;
              assignTarget(target, parseInt(m[0], 8), false);
              matched++;
            } else if (spec === 'f' || spec === 'e' || spec === 'g' || spec === 'E' || spec === 'G') {
              const m = rest.match(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
              if (!m) return matched;
              srcObj.pos += m[0].length;
              assignTarget(target, parseFloat(m[0]), false);
              matched++;
            } else if (spec === 's') {
              const m = rest.match(/^\S+/);
              if (!m) return matched;
              srcObj.pos += m[0].length;
              assignTarget(target, m[0], false);
              matched++;
            } else {
              return matched;
            }
          }
          return matched;
        }

        rt.regFunc(function (rt2, _this, fmtArg) {
          const fmt = rt2.getStringFromCharArray(fmtArg);
          const extra = Array.prototype.slice.call(arguments, 3);
          const cnt = parseScanf(stateIn, fmt, extra);
          return rt2.val(rt2.intTypeLiteral, cnt, true);
        }, 'global', 'scanf', [charPtr, '?'], rt.intTypeLiteral);

        rt.regFunc(function (rt2, _this, strArg, fmtArg) {
          const src = { buf: rt2.getStringFromCharArray(strArg), pos: 0 };
          const fmt = rt2.getStringFromCharArray(fmtArg);
          const extra = Array.prototype.slice.call(arguments, 4);
          const cnt = parseScanf(src, fmt, extra);
          return rt2.val(rt2.intTypeLiteral, cnt, true);
        }, 'global', 'sscanf', [charPtr, charPtr, '?'], rt.intTypeLiteral);

        rt.regFunc(function (rt2) {
          if (stateIn.pos >= stateIn.buf.length) return rt2.val(rt2.intTypeLiteral, -1, true);
          return rt2.val(rt2.intTypeLiteral, stateIn.buf.charCodeAt(stateIn.pos++), true);
        }, 'global', 'getchar', [], rt.intTypeLiteral);
      }
    };
  }

  async function runViaBrowserJSCPP(code, stdin, expected, mode) {
    const JSCPP = await ensureJSCPP();
    const t0 = performance.now();
    let actual = '';
    const runStdin = stdin && !stdin.endsWith('\n') ? stdin + '\n' : (stdin || '');
    try {
      const prepared = adaptCForJSCPP(code)
        // JSCPP printf formats %lld/%llu/%lf via standard %d/%u/%f
        .replace(/%(\d*\.?\d*)ll([du])/g, '%$1$2')
        .replace(/%(\d*\.?\d*)l([feg])/g, '%$1$2');
      const customStdio = createC11StdioInclude(JSCPP, runStdin);
      const exitCode = JSCPP.run(prepared, runStdin, {
        stdio: { write: (s) => { actual += s; } },
        includes: { 'stdio.h': customStdio, cstdio: customStdio },
        unsigned_overflow: 'warn',
        maxTimeout: 2500
      });
      const elapsedMs = Math.max(1, Math.round(performance.now() - t0));
      if (exitCode && exitCode !== 0) {
        return { verdict: 'RE', exitCode, stdout: actual, stderr: '程序返回非零退出码 ' + exitCode, elapsedMs, engineName: '浏览器内置离线 C 引擎 (JSCPP)' };
      }
      const judged = judgeOutputClient(actual, expected, mode);
      return { verdict: judged.verdict, diff: judged.diff, stdout: actual, stderr: '', elapsedMs, engineName: '浏览器内置离线 C 引擎 (JSCPP)' };
    } catch (e) {
      const elapsedMs = Math.max(1, Math.round(performance.now() - t0));
      const msg = e && e.message ? e.message : String(e);
      if (/timeout|time limit/i.test(msg)) {
        return { verdict: 'TLE', stderr: '浏览器离线引擎运行超过 2.5 秒（请检查死循环或缺少 EOF 终止判断）。', elapsedMs, engineName: '浏览器内置离线 C 引擎 (JSCPP)' };
      }
      return {
        verdict: 'CE',
        compileLog: msg + '\n（提示：当前为浏览器内置离线精简解释器，部分 C11 高级特性如 fgets/sscanf 建议联网使用云端 GCC 或启动本机 local_judge。）',
        elapsedMs,
        engineName: '浏览器内置离线 C 引擎 (JSCPP)'
      };
    }
  }

  async function runViaWandbox(code, stdin, expected, mode) {
    const t0 = performance.now();
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 14000);
    let res;
    try {
      res = await fetch('https://wandbox.org/api/compile.json', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          code,
          compiler: 'gcc-head-c',
          'compiler-option-raw': '-lm',
          options: 'warning,c11',
          stdin: stdin && !stdin.endsWith('\n') ? stdin + '\n' : stdin
        })
      });
    } finally {
      clearTimeout(tid);
    }
    if (!res.ok) throw new Error('Wandbox HTTP ' + res.status);
    const data = await res.json();
    const elapsedMs = Math.round(performance.now() - t0);
    const compileLog = stripAnsi(data.compiler_message || data.compiler_error || '').trim();
    const hasRunOut = data.program_output != null || data.program_error != null;

    if (data.status !== '0' && compileLog && !hasRunOut) {
      return { verdict: 'CE', compileLog, elapsedMs, engineName: '云端 Wandbox GCC' };
    }
    if (data.signal && /XCPU|KILL|ALRM/i.test(data.signal)) {
      return { verdict: 'TLE', compileLog, stderr: '运行超时，请检查是否存在死循环或缺少 EOF 终止判断。', elapsedMs, engineName: '云端 Wandbox GCC' };
    }
    if (data.status && data.status !== '0') {
      if (compileLog && /error:/i.test(compileLog)) {
        return { verdict: 'CE', compileLog, elapsedMs, engineName: '云端 Wandbox GCC' };
      }
      return {
        verdict: 'RE',
        exitCode: data.status,
        compileLog,
        stdout: data.program_output || '',
        stderr: data.program_error || ('程序异常退出（状态码 ' + data.status + (data.signal ? ' / ' + data.signal : '') + '）'),
        elapsedMs,
        engineName: '云端 Wandbox GCC'
      };
    }
    const actual = data.program_output || '';
    const judged = judgeOutputClient(actual, expected, mode);
    return { verdict: judged.verdict, diff: judged.diff, compileLog, stdout: actual, stderr: data.program_error || '', elapsedMs, engineName: '云端 Wandbox GCC' };
  }

  async function runViaGodbolt(code, stdin, expected, mode) {
    const t0 = performance.now();
    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 11000);
    let res;
    try {
      res = await fetch('https://godbolt.org/api/compiler/cg142/compile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: ctrl.signal,
        body: JSON.stringify({
          source: code,
          options: {
            userArguments: '-O2 -Wall -std=c11 -lm',
            executeParameters: { args: [], stdin: stdin && !stdin.endsWith('\n') ? stdin + '\n' : stdin },
            compilerOptions: { executorRequest: true },
            filters: { execute: true }
          }
        })
      });
    } finally {
      clearTimeout(tid);
    }
    if (!res.ok) throw new Error('Godbolt HTTP ' + res.status);
    const data = await res.json();
    const elapsedMs = Math.round(performance.now() - t0);
    const build = data.buildResult || {};
    const compileLog = (build.stderr || []).map((x) => stripAnsi(x.text)).join('\n').trim();
    if (build.code && build.code !== 0) {
      return { verdict: 'CE', compileLog: compileLog || '编译失败', elapsedMs, engineName: '云端 Godbolt GCC 14.2' };
    }
    if (data.timedOut) {
      return { verdict: 'TLE', compileLog, stderr: '运行超时，请检查死循环或 EOF 处理。', elapsedMs, engineName: '云端 Godbolt GCC 14.2' };
    }
    const actual = (data.stdout || []).map((x) => x.text).join('\n');
    const errOut = (data.stderr || []).map((x) => x.text).join('\n');
    if (data.code && data.code !== 0) {
      return { verdict: 'RE', exitCode: data.code, compileLog, stdout: actual, stderr: errOut || ('异常退出码 ' + data.code), elapsedMs, engineName: '云端 Godbolt GCC 14.2' };
    }
    const judged = judgeOutputClient(actual, expected, mode);
    return { verdict: judged.verdict, diff: judged.diff, compileLog, stdout: actual, stderr: errOut, elapsedMs, engineName: '云端 Godbolt GCC 14.2' };
  }

  async function executeJudge(code, stdin, expected, mode) {
    const order = [];
    if (state.enginePref === 'local') {
      if (!ui.localBase) await probeLocalJudge();
      if (!ui.localBase) {
        return { verdict: 'ERR', stderr: '未检测到本地判题服务。请运行 local_judge/启动本地评测服务.bat，或切换引擎为“智能自动”/“浏览器内置离线引擎”。' };
      }
      order.push('local');
    } else if (state.enginePref === 'browser') {
      order.push('browser');
    } else if (state.enginePref === 'judge0') {
      order.push('judge0', 'godbolt', 'browser');
    } else if (state.enginePref === 'godbolt') {
      order.push('godbolt', 'judge0', 'browser');
    } else if (state.enginePref === 'wandbox') {
      order.push('wandbox', 'judge0', 'godbolt', 'browser');
    } else {
      if (ui.localBase) order.push('local');
      order.push('judge0', 'godbolt', 'wandbox', 'browser');
    }
    const errors = [];
    for (const eng of order) {
      try {
        if (eng === 'local') return await runViaLocal(code, stdin, expected, mode);
        if (eng === 'judge0') return await runViaJudge0(code, stdin, expected, mode);
        if (eng === 'godbolt') return await runViaGodbolt(code, stdin, expected, mode);
        if (eng === 'wandbox') return await runViaWandbox(code, stdin, expected, mode);
        if (eng === 'browser') return await runViaBrowserJSCPP(code, stdin, expected, mode);
      } catch (e) {
        errors.push(eng + ': ' + formatEngineErr(e));
        if (eng === 'local') { ui.localBase = null; updateEngineBadge(); }
      }
    }
    return { verdict: 'ERR', stderr: '所有编译引擎均不可用：\n' + errors.join('\n') + '\n提示：可在右上角切换到「浏览器内置离线 C 引擎」或运行 local_judge 离线服务。' };
  }

  /* ===================== 骨架代码 ===================== */
  function getSkeleton(type) {
    if (type === 'eof') return `#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    while (scanf("%d %d", &a, &b) != EOF) {\n        printf("%d\\n", a + b);\n    }\n    return 0;\n}\n`;
    if (type === 'tcase') return `#include <stdio.h>\n\nint main(void) {\n    int T;\n    if (scanf("%d", &T) != 1) return 0;\n    while (T--) {\n        int n;\n        scanf("%d", &n);\n        // 每组开头记得重置累加器\n        printf("%d\\n", n);\n    }\n    return 0;\n}\n`;
    if (type === 'zero') return `#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    while (scanf("%d %d", &a, &b) == 2 && (a != 0 || b != 0)) {\n        printf("%d\\n", a + b);\n    }\n    return 0;\n}\n`;
    return `#include <stdio.h>\n\nint main(void) {\n    // 在此编写 C11 代码，按 Ctrl+Enter 编译判题\n    \n    return 0;\n}\n`;
  }

  function defaultDraftFor(prob) {
    if (prob.ioPattern === 'EOF多组') return getSkeleton('eof');
    if (prob.ioPattern === 'T组多组') return getSkeleton('tcase');
    if (prob.ioPattern === '0结束多组') return getSkeleton('zero');
    return getSkeleton('single');
  }

  /* ===================== 统计与导航 ===================== */
  function getStats() {
    const total = DATA.problems.length || 1;
    const masteredCount = Object.keys(state.mastered).filter((id) => state.mastered[id] && probById[id]).length;
    const acCount = Object.keys(state.acSolved).filter((id) => state.acSolved[id] && probById[id]).length;
    const solvedSet = new Set([...Object.keys(state.mastered).filter((id) => state.mastered[id] && probById[id]), ...Object.keys(state.acSolved).filter((id) => state.acSolved[id] && probById[id])]);
    const wrongProbCount = Object.keys(state.wrong).filter((id) => state.wrong[id] && probById[id]).length;
    const drillDone = Object.keys(state.drillResults).length;
    const drillRight = Object.values(state.drillResults).filter((r) => r && r.correct).length;
    const drillWrongCount = Object.values(state.drillResults).filter((r) => r && !r.correct).length;
    return {
      total,
      masteredCount,
      readyCount: solvedSet.size,
      readyPct: Math.round((solvedSet.size / total) * 100),
      acCount,
      wrongProbCount,
      drillDone,
      drillRight,
      drillWrongCount,
      drillAcc: drillDone ? Math.round((drillRight / drillDone) * 100) : 0,
      totalWrongBadge: wrongProbCount + drillWrongCount
    };
  }

  function moduleStats(modId) {
    const probs = DATA.problems.filter((p) => (p.modules || []).includes(modId));
    const done = probs.filter((p) => state.mastered[p.id] || state.acSolved[p.id]).length;
    return { total: probs.length, done, pct: probs.length ? Math.round((done / probs.length) * 100) : 0 };
  }

  function updateNavBadges() {
    const st = getStats();
    const pc = document.getElementById('nav-prob-count');
    const dc = document.getElementById('nav-drill-count');
    const wc = document.getElementById('nav-wrong-count');
    if (pc) pc.textContent = String(DATA.problems.length);
    if (dc) dc.textContent = String(QUIZZES.length);
    if (wc) wc.textContent = String(st.totalWrongBadge);
  }

  function syncBodyMode() {
    const isIde = ui.view === 'problems' && Boolean(ui.activeProblemId && probById[ui.activeProblemId]);
    document.body.classList.toggle('is-ide-mode', isIde);
    document.body.classList.toggle('has-exam-bar', Boolean(state.mockExam && state.mockExam.active));
  }

  function switchView(view, opts = {}) {
    const cmdkDlg = document.getElementById('dlg-cmdk');
    if (cmdkDlg && cmdkDlg.open) cmdkDlg.close();
    ui.view = view;
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === view);
    });
    document.querySelectorAll('.view-section').forEach((sec) => {
      const show = sec.id === 'view-' + view;
      sec.hidden = !show;
      sec.classList.toggle('is-active', show);
    });
    syncBodyMode();

    if (!opts.skipHash) {
      let hash = '#' + view;
      if (view === 'problems' && ui.activeProblemId) hash = '#problem/' + ui.activeProblemId;
      else if (view === 'knowledge') hash = ui.knowledgeTab === 'pitfalls' ? '#pitfalls' : '#knowledge/' + ui.activeModuleId;
      if (location.hash !== hash) history.replaceState(null, '', hash);
    }
    renderActiveView();
    if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openProblem(pid, opts = {}) {
    if (!probById[pid]) return;
    ui.activeProblemId = pid;
    ui.lastJudge = null;
    ui.consoleTab = 'result';
    ui.customInput = probById[pid].sampleIn || '';
    ui.mobilePane = 'statement';
    switchView('problems', opts);
  }

  function openModule(modId) {
    if (modById[modId]) ui.activeModuleId = modId;
    ui.knowledgeTab = 'modules';
    switchView('knowledge');
  }

  function applyHashRoute() {
    const h = (location.hash || '').replace(/^#/, '');
    if (!h || h === 'dashboard') { ui.activeProblemId = null; switchView('dashboard', { skipHash: true }); }
    else if (h.startsWith('problem/')) {
      const pid = h.split('/')[1];
      if (probById[pid]) openProblem(pid, { skipHash: true });
      else switchView('problems', { skipHash: true });
    } else if (h === 'problems') { ui.activeProblemId = null; switchView('problems', { skipHash: true }); }
    else if (h === 'pitfalls') { ui.knowledgeTab = 'pitfalls'; switchView('knowledge', { skipHash: true }); }
    else if (h.startsWith('knowledge')) {
      const mid = h.split('/')[1];
      if (mid && modById[mid]) ui.activeModuleId = mid;
      ui.knowledgeTab = 'modules';
      switchView('knowledge', { skipHash: true });
    } else if (h.startsWith('drills')) {
      if (h === 'drills/wrong') ui.drillFilter.mode = 'wrong';
      switchView('drills', { skipHash: true });
    } else if (h === 'wrongbook') { switchView('wrongbook', { skipHash: true }); }
    else { switchView('dashboard', { skipHash: true }); }
  }

  function renderActiveView() {
    updateNavBadges();
    renderExamBar();
    syncBodyMode();
    if (ui.view === 'dashboard') renderDashboard();
    else if (ui.view === 'knowledge') renderKnowledge();
    else if (ui.view === 'problems') renderProblemsView();
    else if (ui.view === 'drills') renderDrillsView();
    else if (ui.view === 'wrongbook') renderWrongbookView();
  }

  /* ===================== 视图 1：冲刺总览（14 题组热力矩阵 + 发丝列表） ===================== */
  function renderDashboard() {
    const el = document.getElementById('view-dashboard');
    const st = getStats();
    const repeatProbs = DATA.problems.filter((p) => p.repeatCount >= 2).sort((a, b) => b.repeatCount - a.repeatCount);
    const killerProbs = DATA.problems.filter((p) => p.isKiller).sort((a, b) => (a.acRate || 99) - (b.acRate || 99));

    el.innerHTML = `
      <div class="page-head">
        <div>
          <h1>期中上机备考总览</h1>
          <p>收录 14 个课程题组共 157 题次（去重 141 题），全量参考代码已通过 GCC 15.2.0 实测对拍。</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" id="dash-btn-mock" type="button">${svg('clock', 14)}开启模拟上机考</button>
          <button class="btn btn-secondary" id="dash-btn-probs" type="button">${svg('code', 14)}进入题库</button>
          <button class="btn btn-secondary" id="dash-btn-pitfalls" type="button">${svg('alert', 14)}24 个高频坑点</button>
        </div>
      </div>

      <div class="stat-strip">
        <div class="stat-cell">
          <span class="stat-k">整体掌握度</span>
          <span class="stat-v tnum">${st.readyCount}<small> / ${st.total}</small></span>
          <div class="hairline-bar"><div class="hairline-fill is-ok" style="width:${st.readyPct}%"></div></div>
        </div>
        <div class="stat-cell">
          <span class="stat-k">网页判题 AC</span>
          <span class="stat-v tnum" style="color:var(--ok)">${st.acCount}</span>
          <span class="stat-sub">支持云端 GCC 与本机离线</span>
        </div>
        <div class="stat-cell">
          <span class="stat-k">微技能自测</span>
          <span class="stat-v tnum">${st.drillDone ? st.drillAcc + '%' : '—'}</span>
          <span class="stat-sub">已完成 ${st.drillDone} / ${QUIZZES.length} 题</span>
        </div>
        <div class="stat-cell">
          <span class="stat-k">待复盘错题</span>
          <span class="stat-v tnum" style="color:${st.totalWrongBadge ? 'var(--danger)' : 'var(--ink)'}">${st.totalWrongBadge}</span>
          <span class="stat-sub">编程 ${st.wrongProbCount} · 自测 ${st.drillWrongCount}</span>
        </div>
      </div>

      <div class="sec-head">
        <h2>全学期 14 题组掌握度矩阵</h2>
        <span class="muted">点击任意题号方格直接进入双栏 IDE 编码，点击左侧题组名按实验筛选</span>
      </div>
      <div class="matrix-panel">
        <div class="matrix-bar">
          <span class="muted tnum">共 ${DATA.groups.length} 个题组 · ${DATA.totalSlots} 题次（去重 ${DATA.totalUnique} 题）</span>
          <div class="matrix-legend">
            <span class="legend-item"><span class="legend-sq"></span>未做</span>
            <span class="legend-item"><span class="legend-sq is-ok"></span>已掌握 / AC</span>
            <span class="legend-item"><span class="legend-sq is-wrong"></span>错题本</span>
            <span class="legend-item"><span class="legend-sq is-killer"></span>角标：重考 / 杀手题</span>
          </div>
        </div>
        <div class="lab-matrix">
          ${DATA.groups.map((g) => {
            const doneInGroup = g.items.filter((it) => state.acSolved[it.id] || state.mastered[it.id]).length;
            return `
              <div class="lab-row">
                <button type="button" class="lab-name" data-filter-group="${esc(g.key)}">${esc(g.label)}</button>
                <div class="tile-strip">
                  ${g.items.map((it) => {
                    const p = probById[it.id];
                    const isOk = state.acSolved[it.id] || state.mastered[it.id];
                    const isW = state.wrong[it.id];
                    const cls = [
                      'ptile',
                      isOk ? 'is-ok' : (isW ? 'is-wrong' : ''),
                      p && p.isKiller ? 'is-killer' : (p && p.repeatCount >= 2 ? 'is-repeat' : '')
                    ].filter(Boolean).join(' ');
                    const tip = p ? `${g.label}-${it.letter} (${p.id}) ${p.title} · AC ${p.acRate != null ? p.acRate + '%' : '-'}` : it.id;
                    return `<button type="button" class="${cls}" data-open-prob="${it.id}" title="${esc(tip)}" aria-label="${esc(tip)}">${esc(it.letter)}</button>`;
                  }).join('')}
                </div>
                <span class="lab-ratio tnum">${doneInGroup}/${g.items.length}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="dash-two-col">
        <div>
          <div class="sec-head">
            <h2>高频重考榜（${repeatProbs.length}）</h2>
            <button class="btn btn-xs btn-ghost" id="dash-all-repeat" type="button">查看全部${svg('arrowRight', 12)}</button>
          </div>
          <div class="issue-table">
            ${repeatProbs.slice(0, 8).map((p) => renderCompactIssueRow(p, 'repeat')).join('')}
          </div>
        </div>
        <div>
          <div class="sec-head">
            <h2>低通过率杀手榜（AC &lt; 35%）</h2>
            <button class="btn btn-xs btn-ghost" id="dash-all-killer" type="button">查看全部${svg('arrowRight', 12)}</button>
          </div>
          <div class="issue-table">
            ${killerProbs.slice(0, 8).map((p) => renderCompactIssueRow(p, 'killer')).join('')}
          </div>
        </div>
      </div>

      <div class="sec-head">
        <h2>10 大核心知识模块</h2>
        <button class="btn btn-xs btn-ghost" id="dash-open-know" type="button">进入知识图谱${svg('arrowRight', 12)}</button>
      </div>
      <div class="mod-table">
        ${KNOW.modules.map((m) => {
          const ms = moduleStats(m.id);
          return `
            <button type="button" class="mod-row" data-open-mod="${m.id}">
              <span class="mod-idx tnum">${m.code}</span>
              <span class="mod-info">
                <strong>${esc(m.title)}</strong>
                <span>${esc(m.labs)} · ${esc(m.subtitle.slice(0, 26))}</span>
              </span>
              <span class="mod-prog">
                <span class="tnum">${ms.done}/${ms.total}</span>
                <div class="hairline-bar"><div class="hairline-fill is-ok" style="width:${ms.pct}%"></div></div>
              </span>
            </button>
          `;
        }).join('')}
      </div>
    `;

    el.querySelector('#dash-btn-mock').addEventListener('click', openMockModal);
    el.querySelector('#dash-btn-probs').addEventListener('click', () => { ui.activeProblemId = null; switchView('problems'); });
    el.querySelector('#dash-btn-pitfalls').addEventListener('click', () => { ui.knowledgeTab = 'pitfalls'; switchView('knowledge'); });
    el.querySelector('#dash-open-know').addEventListener('click', () => switchView('knowledge'));
    el.querySelector('#dash-all-repeat').addEventListener('click', () => {
      ui.activeProblemId = null;
      ui.probFilter = { group: 'ALL', module: 'ALL', tag: 'repeat', query: '', sort: 'repeat_desc' };
      switchView('problems');
    });
    el.querySelector('#dash-all-killer').addEventListener('click', () => {
      ui.activeProblemId = null;
      ui.probFilter = { group: 'ALL', module: 'ALL', tag: 'killer', query: '', sort: 'ac_asc' };
      switchView('problems');
    });
    el.querySelectorAll('[data-filter-group]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.activeProblemId = null;
        ui.probFilter = { group: btn.dataset.filterGroup, module: 'ALL', tag: 'ALL', query: '', sort: 'default' };
        switchView('problems');
      });
    });
    el.querySelectorAll('[data-open-mod]').forEach((btn) => {
      btn.addEventListener('click', () => openModule(btn.dataset.openMod));
    });
    el.querySelectorAll('[data-open-prob]').forEach((btn) => {
      btn.addEventListener('click', () => openProblem(btn.dataset.openProb));
    });
  }

  function renderCompactIssueRow(p, kind) {
    const done = state.acSolved[p.id] || state.mastered[p.id];
    const wrong = state.wrong[p.id];
    const dotCls = done ? 'is-ok' : (wrong ? 'is-danger' : (kind === 'killer' ? 'is-danger' : 'is-warn'));
    const occStr = p.occurrences.map((o) => o.group + '-' + o.letter).join(' · ');
    return `
      <button type="button" class="issue-row" data-open-prob="${p.id}">
        <span class="sdot ${dotCls}" aria-hidden="true"></span>
        <span class="issue-id tnum">${p.id}</span>
        <span class="issue-main">
          <span class="issue-title">${esc(p.title)}</span>
          <span class="issue-sub">${esc(occStr)}</span>
        </span>
        <span class="issue-right">
          ${kind === 'repeat'
            ? `<span class="tag tag-warn tnum">${p.repeatCount}×</span>`
            : `<span class="ac-num is-low tnum">${p.acRate}%</span>`}
        </span>
      </button>
    `;
  }

  /* ===================== 视图 2：知识图谱与避坑指南 ===================== */
  function renderKnowledge() {
    const el = document.getElementById('view-knowledge');
    const isPit = ui.knowledgeTab === 'pitfalls';

    let content = '';
    if (!isPit) {
      const m = modById[ui.activeModuleId] || KNOW.modules[0];
      const relProbs = DATA.problems.filter((p) => (p.modules || []).includes(m.id));
      const relPitfalls = (m.pitfallIds || []).map((id) => pitfallById[id]).filter(Boolean);

      content = `
        <div class="knowledge-shell">
          <aside class="k-rail" aria-label="知识模块目录">
            ${KNOW.modules.map((mod) => {
              const ms = moduleStats(mod.id);
              return `
                <button type="button" class="rail-item ${mod.id === m.id ? 'is-active' : ''}" data-sel-mod="${mod.id}">
                  <span><span class="rail-num tnum">${mod.code}</span>${esc(mod.title)}</span>
                  <span class="muted tnum" style="font-size:11.5px;">${ms.done}/${ms.total}</span>
                </button>
              `;
            }).join('')}
          </aside>

          <div class="k-article">
            <div class="page-head" style="margin-bottom:14px;">
              <div>
                <h2 style="font-size:21px;">${esc(m.title)}</h2>
                <div class="k-meta-line">
                  <span>${esc(m.labs)}</span>
                  <span>&middot;</span>
                  <span>权重：${esc(m.weight)}</span>
                  <span>&middot;</span>
                  <span>共 ${relProbs.length} 道关联真题</span>
                </div>
              </div>
              <div class="page-actions">
                <button class="btn btn-sm btn-secondary" data-mod-drills="${m.id}" type="button">${svg('zap', 13)}刷本模块自测</button>
                <button class="btn btn-sm btn-primary" data-mod-probs="${m.id}" type="button">${svg('code', 13)}筛选本模块真题</button>
              </div>
            </div>

            <p style="color:var(--ink-2);">${esc(m.summary)}</p>

            <div class="kp-grid">
              ${m.keyPoints.map((kp) => `
                <div class="kp-cell">
                  <strong>${esc(kp.term)}</strong>
                  <p>${esc(kp.detail)}</p>
                </div>
              `).join('')}
            </div>

            <div class="sec-head">
              <h3>上机必背 C11 代码模板</h3>
            </div>
            ${(m.templates || []).map((tpl, idx) => `
              <div class="code-frame">
                <div class="code-frame-head">
                  <span><strong style="color:var(--ink);font-weight:600;">${esc(tpl.title)}</strong> &mdash; ${esc(tpl.note)}</span>
                  <button class="btn btn-xs btn-secondary" data-copy-tpl="${idx}" type="button">${svg('copy', 12)}复制</button>
                </div>
                <pre><code>${highlightC(tpl.code)}</code></pre>
              </div>
            `).join('')}

            ${relPitfalls.length ? `
              <div class="sec-head">
                <h3>本模块高频避坑对照</h3>
              </div>
              <div class="pitfall-list">
                ${relPitfalls.map(renderPitfallItem).join('')}
              </div>
            ` : ''}

            <div class="sec-head">
              <h3>关联作业真题（${relProbs.length}）</h3>
            </div>
            <div class="issue-table">
              ${relProbs.map(renderFullIssueRow).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      const cats = ['ALL', ...Array.from(new Set(KNOW.pitfalls.map((pf) => pf.category)))];
      const list = ui.pitfallCat === 'ALL' ? KNOW.pitfalls : KNOW.pitfalls.filter((pf) => pf.category === ui.pitfallCat);

      content = `
        <div class="toolbar-bar" style="margin-bottom:16px;">
          <div class="seg-group" role="tablist" aria-label="按坑点类型筛选">
            ${cats.map((c) => `<button type="button" class="seg-btn ${ui.pitfallCat === c ? 'is-active' : ''}" data-pf-cat="${esc(c)}">${c === 'ALL' ? '全部 (' + KNOW.pitfalls.length + ')' : esc(c)}</button>`).join('')}
          </div>
          <span class="muted">全部提炼自本课程 141 道真题真实踩坑场景</span>
        </div>
        <div class="pitfall-list">
          ${list.map(renderPitfallItem).join('')}
        </div>
      `;
    }

    el.innerHTML = `
      <div class="page-head" style="margin-bottom:18px;">
        <div>
          <h1>知识图谱与避坑指南</h1>
          <p>面向纯上机编程考试的高频模板、格式控制与边界排雷速查。</p>
        </div>
        <div class="seg-group" role="tablist">
          <button type="button" class="seg-btn ${!isPit ? 'is-active' : ''}" id="ktab-modules">10 大核心模块</button>
          <button type="button" class="seg-btn ${isPit ? 'is-active' : ''}" id="ktab-pitfalls">24 个高频坑点</button>
        </div>
      </div>
      ${content}
    `;

    el.querySelector('#ktab-modules').addEventListener('click', () => { ui.knowledgeTab = 'modules'; switchView('knowledge'); });
    el.querySelector('#ktab-pitfalls').addEventListener('click', () => { ui.knowledgeTab = 'pitfalls'; switchView('knowledge'); });
    el.querySelectorAll('[data-sel-mod]').forEach((b) => b.addEventListener('click', () => { ui.activeModuleId = b.dataset.selMod; switchView('knowledge'); }));
    el.querySelectorAll('[data-pf-cat]').forEach((b) => b.addEventListener('click', () => { ui.pitfallCat = b.dataset.pfCat; renderKnowledge(); }));
    el.querySelectorAll('[data-copy-tpl]').forEach((b) => b.addEventListener('click', () => {
      const m = modById[ui.activeModuleId] || KNOW.modules[0];
      const tpl = m.templates[Number(b.dataset.copyTpl)];
      if (tpl) copyText(tpl.code, '模板代码已复制');
    }));
    el.querySelectorAll('[data-mod-probs]').forEach((b) => b.addEventListener('click', () => {
      ui.activeProblemId = null;
      ui.probFilter = { group: 'ALL', module: b.dataset.modProbs, tag: 'ALL', query: '', sort: 'default' };
      switchView('problems');
    }));
    el.querySelectorAll('[data-mod-drills]').forEach((b) => b.addEventListener('click', () => {
      ui.drillFilter = { type: 'ALL', module: b.dataset.modDrills, mode: 'ALL' };
      ui.drillIndex = 0;
      switchView('drills');
    }));
    el.querySelectorAll('[data-open-prob]').forEach((b) => b.addEventListener('click', () => openProblem(b.dataset.openProb)));
  }

  function renderPitfallItem(pf) {
    return `
      <article class="pitfall-item">
        <div class="pitfall-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="sdot ${pf.severity === '高危' ? 'is-danger' : 'is-warn'}" aria-hidden="true"></span>
            <h3>${esc(pf.title)}</h3>
            <span class="tag">${esc(pf.category)}</span>
          </div>
          <span class="muted" style="font-size:12px;">常见报错：${esc(pf.symptom)}</span>
        </div>
        <div class="pitfall-diff">
          <div class="pdiff-col is-bad">
            <div class="pdiff-lbl">${svg('xCircle', 12)}典型错法</div>
            <pre><code>${highlightC(pf.wrongCode)}</code></pre>
          </div>
          <div class="pdiff-col is-good">
            <div class="pdiff-lbl">${svg('checkCircle', 12)}推荐 AC 写法</div>
            <pre><code>${highlightC(pf.rightCode)}</code></pre>
          </div>
        </div>
        <div class="pitfall-foot">
          <p>${esc(pf.explanation)}</p>
          <div class="link-strip">
            ${(pf.relatedProblems || []).map((pid) => {
              const p = probById[pid];
              return p ? `<button type="button" class="link-pill" data-open-prob="${pid}" title="${esc(p.title)}">${pid}</button>` : '';
            }).join('')}
          </div>
        </div>
      </article>
    `;
  }

  /* ===================== 视图 3：题库列表 & 全高可拖拽双栏 IDE ===================== */
  function getFilteredProblems() {
    const f = ui.probFilter;
    let list;
    if (f.group !== 'ALL') {
      const grp = DATA.groups.find((g) => g.key === f.group);
      list = grp ? grp.items.map((it) => Object.assign({ _groupLetter: it.letter }, probById[it.id])).filter(Boolean) : [];
    } else {
      list = DATA.problems.slice();
    }
    if (f.module !== 'ALL') list = list.filter((p) => (p.modules || []).includes(f.module));
    if (f.tag === 'repeat') list = list.filter((p) => p.repeatCount >= 2);
    else if (f.tag === 'killer') list = list.filter((p) => p.isKiller);
    else if (f.tag === 'wrong') list = list.filter((p) => state.wrong[p.id]);
    else if (f.tag === 'mastered') list = list.filter((p) => state.mastered[p.id] || state.acSolved[p.id]);
    else if (f.tag === 'starred') list = list.filter((p) => state.starred[p.id]);
    else if (f.tag === 'unac') list = list.filter((p) => !state.acSolved[p.id] && !state.mastered[p.id]);

    if (f.query.trim()) {
      const q = f.query.trim().toLowerCase();
      list = list.filter((p) => [
        p.id, p.title, p.idea || '',
        ...(p.occurrences || []).map((o) => o.group + '-' + o.letter),
        ...(p.desc || []).map((b) => b[1])
      ].join(' ').toLowerCase().includes(q));
    }

    if (f.sort === 'ac_asc') list.sort((a, b) => (a.acRate ?? 999) - (b.acRate ?? 999));
    else if (f.sort === 'repeat_desc') list.sort((a, b) => b.repeatCount - a.repeatCount || (a.acRate ?? 999) - (b.acRate ?? 999));
    else if (f.sort === 'diff_asc') list.sort((a, b) => (a.difficulty || 1) - (b.difficulty || 1));
    return list;
  }

  function renderFullIssueRow(p) {
    const f = ui.probFilter;
    const isOk = state.acSolved[p.id] || state.mastered[p.id];
    const isWrong = state.wrong[p.id];
    const dotCls = isOk ? 'is-ok' : (isWrong ? 'is-danger' : '');
    const codeId = p._groupLetter ? (f.group + '-' + p._groupLetter) : p.id;
    const occText = p.occurrences.map((o) => o.group + '-' + o.letter).join(' · ');
    const modFirst = (p.modules && p.modules[0]) || '';
    return `
      <button type="button" class="issue-row" data-open-prob="${p.id}">
        <span class="sdot ${dotCls}" title="${isOk ? '已通过/掌握' : (isWrong ? '错题本' : '未开始')}" aria-hidden="true"></span>
        <span class="issue-id tnum">${esc(codeId)}</span>
        <span class="issue-main">
          <span class="issue-title">${esc(p.title)}</span>
          <span class="issue-sub">${esc(occText)} &middot; ${esc(p.ioPattern || '单组')}${modFirst ? ' &middot; ' + modFirst : ''}</span>
        </span>
        <span class="issue-right">
          ${p.repeatCount >= 2 ? `<span class="tag tag-warn tnum">重考 ${p.repeatCount}×</span>` : ''}
          ${state.starred[p.id] ? `<span style="color:var(--warn);display:inline-flex;">${svg('starFill', 12, '')}</span>` : ''}
          <span class="ac-num tnum ${p.isKiller ? 'is-low' : ''}" title="ZSTUOJ 通过率">${p.acRate != null ? p.acRate + '%' : '—'}</span>
        </span>
      </button>
    `;
  }

  function renderProblemsView() {
    if (ui.activeProblemId && probById[ui.activeProblemId]) {
      renderProblemIDE(probById[ui.activeProblemId]);
    } else {
      renderProblemList();
    }
  }

  function renderProblemList() {
    const el = document.getElementById('view-problems');
    const f = ui.probFilter;
    const filtered = getFilteredProblems();

    el.innerHTML = `
      <div class="page-head" style="margin-bottom:16px;">
        <div>
          <h1>全题库</h1>
          <p>选择任一题目进入视口全高双栏 IDE，直接编写 C11 代码并在线真机判题。</p>
        </div>
        <span class="muted tnum">显示 <strong>${filtered.length}</strong> / ${DATA.problems.length} 题</span>
      </div>

      <div class="toolbar-bar">
        <div class="toolbar-group">
          <input type="search" class="input-box" id="prob-search" placeholder="搜索题号、题名或实验（如 P044、鞍点）…" value="${esc(f.query)}" autocomplete="off">
          <select class="select-box" id="prob-group-sel" aria-label="按题组筛选">
            <option value="ALL" ${f.group === 'ALL' ? 'selected' : ''}>全部去重 (${DATA.problems.length})</option>
            ${DATA.groups.map((g) => `<option value="${esc(g.key)}" ${f.group === g.key ? 'selected' : ''}>${esc(g.label)} (${g.items.length})</option>`).join('')}
          </select>
          <select class="select-box" id="prob-mod-sel" aria-label="按知识点筛选">
            <option value="ALL" ${f.module === 'ALL' ? 'selected' : ''}>全部模块</option>
            ${KNOW.modules.map((m) => `<option value="${m.id}" ${f.module === m.id ? 'selected' : ''}>${m.id} ${esc(m.title)}</option>`).join('')}
          </select>
          <select class="select-box" id="prob-sort-sel" aria-label="排序方式">
            <option value="default" ${f.sort === 'default' ? 'selected' : ''}>课程顺序</option>
            <option value="ac_asc" ${f.sort === 'ac_asc' ? 'selected' : ''}>AC 率从低到高</option>
            <option value="repeat_desc" ${f.sort === 'repeat_desc' ? 'selected' : ''}>重考频次优先</option>
            <option value="diff_asc" ${f.sort === 'diff_asc' ? 'selected' : ''}>难度由易到难</option>
          </select>
        </div>

        <div class="seg-group" role="tablist" aria-label="快捷筛选">
          <button type="button" class="seg-btn ${f.tag === 'ALL' ? 'is-active' : ''}" data-ptag="ALL">全部</button>
          <button type="button" class="seg-btn ${f.tag === 'repeat' ? 'is-active' : ''}" data-ptag="repeat">重考 (15)</button>
          <button type="button" class="seg-btn ${f.tag === 'killer' ? 'is-active' : ''}" data-ptag="killer">杀手 (&lt;35%)</button>
          <button type="button" class="seg-btn ${f.tag === 'unac' ? 'is-active' : ''}" data-ptag="unac">未掌握</button>
          <button type="button" class="seg-btn ${f.tag === 'wrong' ? 'is-active' : ''}" data-ptag="wrong">错题</button>
          <button type="button" class="seg-btn ${f.tag === 'starred' ? 'is-active' : ''}" data-ptag="starred">收藏</button>
          <button type="button" class="seg-btn ${f.tag === 'mastered' ? 'is-active' : ''}" data-ptag="mastered">已掌握</button>
        </div>
      </div>

      ${filtered.length ? `
        <div class="issue-table">
          ${filtered.map(renderFullIssueRow).join('')}
        </div>
      ` : `
        <div class="panel" style="text-align:center;padding:42px 20px;">
          <p style="font-weight:600;margin-bottom:10px;">当前筛选下暂无题目</p>
          <button class="btn btn-secondary btn-sm" id="btn-clear-pfilter" type="button">重置筛选条件</button>
        </div>
      `}
    `;

    const searchInput = el.querySelector('#prob-search');
    searchInput.addEventListener('input', (e) => {
      ui.probFilter.query = e.target.value;
      renderProblemList();
      const s2 = document.getElementById('prob-search');
      if (s2) { s2.focus(); s2.setSelectionRange(s2.value.length, s2.value.length); }
    });
    el.querySelector('#prob-group-sel').addEventListener('change', (e) => { ui.probFilter.group = e.target.value; renderProblemList(); });
    el.querySelector('#prob-mod-sel').addEventListener('change', (e) => { ui.probFilter.module = e.target.value; renderProblemList(); });
    el.querySelector('#prob-sort-sel').addEventListener('change', (e) => { ui.probFilter.sort = e.target.value; renderProblemList(); });
    el.querySelectorAll('[data-ptag]').forEach((b) => b.addEventListener('click', () => { ui.probFilter.tag = b.dataset.ptag; renderProblemList(); }));
    const clr = el.querySelector('#btn-clear-pfilter');
    if (clr) clr.addEventListener('click', () => { ui.probFilter = { group: 'ALL', module: 'ALL', tag: 'ALL', query: '', sort: 'default' }; renderProblemList(); });
    el.querySelectorAll('[data-open-prob]').forEach((row) => row.addEventListener('click', () => openProblem(row.dataset.openProb)));
  }

  function renderBlocks(blocks) {
    if (!blocks || !blocks.length) return '<p class="muted">（见标题与输入输出要求）</p>';
    return blocks.map(([kind, text]) => {
      if (kind === 'code') return `<div class="code-frame"><pre><code>${highlightC(text)}</code></pre></div>`;
      return `<p style="white-space:pre-line;">${esc(text)}</p>`;
    }).join('');
  }

  function renderProblemIDE(p) {
    const el = document.getElementById('view-problems');
    const filtered = getFilteredProblems();
    const curIdx = filtered.findIndex((x) => x.id === p.id);
    const prevProb = curIdx > 0 ? filtered[curIdx - 1] : null;
    const nextProb = curIdx >= 0 && curIdx < filtered.length - 1 ? filtered[curIdx + 1] : null;

    const draft = state.drafts[p.id] != null ? state.drafts[p.id] : defaultDraftFor(p);
    const note = state.notes[p.id] || '';
    const isMastered = !!state.mastered[p.id];
    const isWrong = !!state.wrong[p.id];
    const isStarred = !!state.starred[p.id];
    const isAC = !!state.acSolved[p.id];
    const occText = p.occurrences.map((o) => o.group + '-' + o.letter).join(' · ');

    el.innerHTML = `
      <div class="ide-root">
        <div class="ide-subbar">
          <div class="ide-sub-left">
            <button class="btn btn-xs btn-ghost" id="btn-back-list" type="button">${svg('arrowLeft', 13)}题库</button>
            <span class="ide-divider-v" aria-hidden="true"></span>
            <button class="icon-btn" id="btn-prev-prob" type="button" title="上一题" aria-label="上一题" ${prevProb ? '' : 'disabled'}>${svg('chevLeft', 15, '')}</button>
            <button class="icon-btn" id="btn-next-prob" type="button" title="下一题" aria-label="下一题" ${nextProb ? '' : 'disabled'}>${svg('chevRight', 15, '')}</button>
            <span class="issue-id tnum" style="margin-left:4px;">${p.id}</span>
            <span class="ide-crumb-title">${esc(p.title)}</span>
          </div>
          <div class="ide-sub-right">
            <button class="ide-action-btn ${isMastered ? 'is-ok' : ''}" id="btn-toggle-mastered" type="button">${svg('checkCircle', 13)}${isMastered ? '已掌握' : '掌握'}</button>
            <button class="ide-action-btn ${isWrong ? 'is-danger' : ''}" id="btn-toggle-wrong" type="button">${svg('flag', 13)}${isWrong ? '已在错题本' : '错题'}</button>
            <button class="ide-action-btn ${isStarred ? 'is-warn' : ''}" id="btn-toggle-star" type="button" aria-label="${isStarred ? '取消收藏' : '收藏本题'}">${svg(isStarred ? 'starFill' : 'star', 13)}</button>
            <button class="ide-action-btn" id="btn-share-link" type="button" title="复制题目直达链接发给同学">${svg('link', 13)}分享</button>
          </div>
        </div>

        <div class="mobile-pane-bar">
          <div class="seg-group" style="width:100%;">
            <button type="button" class="seg-btn ${ui.mobilePane === 'statement' ? 'is-active' : ''}" data-mpane="statement" style="flex:1;">题面与解析</button>
            <button type="button" class="seg-btn ${ui.mobilePane === 'editor' ? 'is-active' : ''}" data-mpane="editor" style="flex:1;">代码与判题</button>
          </div>
        </div>

        <div class="ide-split" id="ide-split" data-mobile-pane="${ui.mobilePane}">
          <!-- 左栏：题面与渐进式折叠解析 -->
          <div class="ide-left">
            <div class="ide-left-inner">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                <h1 style="font-size:20px;">${esc(p.title)}</h1>
                ${isAC ? `<span class="tag tag-ok">${svg('check', 11)}AC</span>` : ''}
              </div>
              <div class="prob-header-meta tnum">
                <span>${esc(occText)}</span>
                <span>&middot;</span>
                <span>${esc(p.ioPattern || '单组')}</span>
                <span>&middot;</span>
                <span style="${p.isKiller ? 'color:var(--danger);font-weight:600;' : ''}">AC ${p.acRate != null ? p.acRate + '%' : '—'}</span>
                ${p.repeatCount >= 2 ? `<span>&middot;</span><span style="color:var(--warn);font-weight:600;">重考 ${p.repeatCount}×</span>` : ''}
                <span>&middot;</span>
                <span>${esc(p.time || '1.000')}s / ${esc(p.mem || '64')}MB</span>
                ${p.url ? `<span>&middot;</span><a href="${esc(p.url)}" target="_blank" rel="noopener">ZSTUOJ 原题 ${svg('extLink', 11)}</a>` : ''}
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px;">
                ${(p.modules || []).map((mid) => `<button type="button" class="link-pill" data-jump-mod="${mid}">${mid} ${esc(modById[mid] ? modById[mid].title : '')}</button>`).join('')}
              </div>

              <div class="prob-sec">
                <div class="prob-sec-lbl"><span>题目描述</span></div>
                ${renderBlocks(p.desc)}
              </div>

              <div class="prob-sec">
                <div class="prob-sec-lbl"><span>输入格式</span></div>
                ${renderBlocks(p.input)}
              </div>

              <div class="prob-sec">
                <div class="prob-sec-lbl"><span>输出格式</span></div>
                ${renderBlocks(p.output)}
              </div>

              <div class="prob-sec">
                <div class="prob-sec-lbl">
                  <span>官方样例</span>
                  <label class="check-row" style="font-size:12px;font-weight:500;">
                    <input type="checkbox" id="chk-show-ws" ${ui.showWhitespace ? 'checked' : ''}>
                    <span>显隐空格与换行</span>
                  </label>
                </div>
                <div class="sample-grid">
                  <div class="sample-box">
                    <div class="sample-head">
                      <span>样例输入</span>
                      <button class="btn btn-xs btn-ghost" id="btn-copy-sin" type="button">${svg('copy', 11)}复制</button>
                    </div>
                    <pre class="sample-pre">${p.sampleIn ? renderWS(p.sampleIn) : '<span class="muted">（无输入）</span>'}</pre>
                  </div>
                  <div class="sample-box">
                    <div class="sample-head">
                      <span>样例输出</span>
                      <button class="btn btn-xs btn-ghost" id="btn-copy-sout" type="button">${svg('copy', 11)}复制</button>
                    </div>
                    <pre class="sample-pre">${p.sampleOut ? renderWS(p.sampleOut) : (p.verifyOut ? renderWS(p.verifyOut) + '\n<span class="muted">（校验输出）</span>' : '<span class="muted">（无固定样例）</span>')}</pre>
                  </div>
                </div>
              </div>

              ${p.hint && p.hint.length ? `
                <div class="prob-sec">
                  <div class="prob-sec-lbl"><span>原题提示</span></div>
                  ${renderBlocks(p.hint)}
                </div>
              ` : ''}

              <div class="hint-group">
                <details class="hint-row">
                  <summary>
                    <span class="sum-left">${svg('bulb', 14)}解题思路</span>
                    ${svg('chevDown', 14, 'ic sum-chevron')}
                  </summary>
                  <div class="hint-content"><p style="margin:0;">${esc(p.idea || '暂无思路说明')}</p></div>
                </details>

                <details class="hint-row">
                  <summary>
                    <span class="sum-left">${svg('alert', 14)}易错边界与避坑提醒</span>
                    ${svg('chevDown', 14, 'ic sum-chevron')}
                  </summary>
                  <div class="hint-content">
                    <ul class="pitfall-ul">
                      ${(p.pitfalls || []).map((pf) => `<li>${esc(pf)}</li>`).join('')}
                    </ul>
                  </div>
                </details>

                <details class="hint-row">
                  <summary>
                    <span class="sum-left">${svg('checkCircle', 14)}GCC 实测通过参考代码（C11）</span>
                    ${svg('chevDown', 14, 'ic sum-chevron')}
                  </summary>
                  <div class="hint-content">
                    <div class="code-frame" style="margin:4px 0 0;">
                      <div class="code-frame-head">
                        <span>main.c &middot; gcc -O2 -Wall -std=c11 -lm</span>
                        <div style="display:flex;gap:6px;">
                          <button class="btn btn-xs btn-secondary" id="btn-copy-ref" type="button">${svg('copy', 11)}复制</button>
                          <button class="btn btn-xs btn-primary" id="btn-load-ref" type="button">载入右侧运行</button>
                        </div>
                      </div>
                      <pre><code>${highlightC(p.code || '')}</code></pre>
                    </div>
                  </div>
                </details>
              </div>

              <div class="prob-sec">
                <label class="prob-sec-lbl" for="prob-note-input" style="cursor:default;"><span>个人笔记（自动存本机）</span></label>
                <textarea id="prob-note-input" class="note-area" placeholder="记下你在这道题踩过的边界、公式或易错细节…">${esc(note)}</textarea>
              </div>
            </div>
          </div>

          <!-- 可拖拽分隔条 -->
          <div class="split-resizer" id="split-resizer" role="separator" aria-orientation="vertical" aria-label="拖拽调节左右分栏宽度"></div>

          <!-- 右栏：实时语法高亮 C11 编辑器 + 底部集成评测台 -->
          <div class="ide-right">
            <div class="editor-bar">
              <div class="editor-bar-l">
                <span class="muted editor-filename" style="font-family:var(--font-mono);font-size:12px;">main.c</span>
                <select class="editor-select" id="sel-skeleton" aria-label="插入代码骨架">
                  <option value="">插入骨架…</option>
                  <option value="single">单组标准框架</option>
                  <option value="eof">多组 EOF 输入</option>
                  <option value="tcase">多组 T-- 输入</option>
                  <option value="zero">0 0 结束输入</option>
                  <option value="reset">重置默认骨架</option>
                </select>
                <button class="btn btn-xs btn-ghost" id="btn-copy-editor" type="button">${svg('copy', 12)}复制</button>
              </div>
              <div class="editor-bar-r">
                <button class="btn btn-sm btn-primary" id="btn-run-judge" type="button" title="编译并判题 (快捷键 Ctrl+Enter)" ${ui.isRunning ? 'disabled' : ''}>
                  ${svg('play', 12)}${ui.isRunning ? '编译运行中…' : '编译判题'}
                </button>
              </div>
            </div>

            <div class="editor-stage">
              <div class="editor-gutter" id="editor-gutter" aria-hidden="true"></div>
              <div class="editor-stack">
                <pre class="code-hl-layer" id="code-hl-layer" aria-hidden="true"></pre>
                <textarea id="code-editor" class="code-ta" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="C11 代码编辑器">${esc(draft)}</textarea>
              </div>
            </div>

            <div class="judge-console">
              <div class="console-head">
                <div class="console-tabs" role="tablist">
                  <button type="button" class="ctab ${ui.consoleTab === 'result' ? 'is-active' : ''}" data-ctab="result">
                    ${svg('terminal', 12)}评测结果
                    ${ui.lastJudge ? `<span class="sdot ${ui.lastJudge.verdict === 'AC' ? 'is-ok' : (ui.lastJudge.verdict === 'PE' ? 'is-warn' : (ui.lastJudge.verdict === 'RUN' ? 'is-accent' : 'is-danger'))}"></span>` : ''}
                  </button>
                  <button type="button" class="ctab ${ui.consoleTab === 'custom' ? 'is-active' : ''}" data-ctab="custom">
                    ${svg('sliders', 12)}自定义输入调试
                  </button>
                </div>
                <span class="muted console-hint" style="font-size:11.5px;">Tab 4 格 &middot; Ctrl+Enter 运行 &middot; 自动存草稿</span>
              </div>
              <div class="console-body" id="console-body">
                ${renderConsoleBody(p)}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Live syntax highlight + 1-to-1 line-number sync
    const ta = el.querySelector('#code-editor');
    const hl = el.querySelector('#code-hl-layer');
    const gutter = el.querySelector('#editor-gutter');

    function syncEditor() {
      const val = ta.value;
      const lines = val.split('\n').length;
      let gStr = '';
      for (let i = 1; i <= lines; i++) gStr += i + '\n';
      gutter.textContent = gStr;
      // Append trailing newline so <pre> height matches <textarea> identically when last line is blank
      hl.innerHTML = highlightC(val) + (val.endsWith('\n') ? '\n ' : '\n');
      syncScroll();
    }
    function syncScroll() {
      hl.scrollTop = ta.scrollTop;
      hl.scrollLeft = ta.scrollLeft;
      gutter.scrollTop = ta.scrollTop;
    }
    syncEditor();
    ta.addEventListener('scroll', syncScroll);
    ta.addEventListener('input', () => {
      syncEditor();
      state.drafts[p.id] = ta.value;
      saveState();
    });
    function replaceEditorText(text, repStart, repEnd, caretStart, caretEnd) {
      ta.focus();
      ta.setSelectionRange(repStart, repEnd);
      let ok = false;
      try {
        ok = document.execCommand('insertText', false, text);
      } catch {}
      if (!ok) {
        ta.setRangeText(text, repStart, repEnd, 'end');
      }
      ta.setSelectionRange(caretStart, caretEnd == null ? caretStart : caretEnd);
      state.drafts[p.id] = ta.value;
      saveState();
      syncEditor();
    }

    const PAIRS = { '{': '}', '(': ')', '[': ']', '"': '"', "'": "'" };
    const CLOSERS = new Set(['}', ')', ']', '"', "'"]);

    ta.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        triggerRun(p);
        return;
      }
      if (e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;

      const val = ta.value;
      const start = ta.selectionStart;
      const end = ta.selectionEnd;

      // 1) Smart Enter: inherit previous-line indent, deepen after '{' or case/default, expand '{|}' into 3 lines
      if (e.key === 'Enter') {
        e.preventDefault();
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        const lineBefore = val.slice(lineStart, start);
        const baseIndent = (lineBefore.match(/^[ \t]*/) || [''])[0];
        const trimmedBefore = lineBefore.trimEnd();
        const charAfter = val[end] || '';

        if (trimmedBefore.endsWith('{') && charAfter === '}') {
          const inner = baseIndent + '    ';
          const ins = '\n' + inner + '\n' + baseIndent;
          replaceEditorText(ins, start, end, start + 1 + inner.length);
        } else if (trimmedBefore.endsWith('{') || /^(?:case\b[^:]*|default)\s*:$/.test(trimmedBefore.trim())) {
          const ins = '\n' + baseIndent + '    ';
          replaceEditorText(ins, start, end, start + ins.length);
        } else {
          const ins = '\n' + baseIndent;
          replaceEditorText(ins, start, end, start + ins.length);
        }
        return;
      }

      // 2) Tab & Shift+Tab (single-line and multi-line block indent/outdent)
      if (e.key === 'Tab') {
        e.preventDefault();
        const hasMultiLine = start !== end && val.slice(start, end).includes('\n');
        if (!e.shiftKey && !hasMultiLine) {
          replaceEditorText('    ', start, end, start + 4);
          return;
        }
        const blockStart = val.lastIndexOf('\n', start - 1) + 1;
        const nextNl = val.indexOf('\n', end);
        const blockEnd = nextNl === -1 ? val.length : nextNl;
        const lines = val.slice(blockStart, blockEnd).split('\n');

        if (!e.shiftKey) {
          const indented = lines.map((ln) => '    ' + ln).join('\n');
          replaceEditorText(indented, blockStart, blockEnd, start + 4, end + lines.length * 4);
        } else {
          let firstRemoved = 0;
          let totalRemoved = 0;
          const outdented = lines.map((ln, idx) => {
            const m = ln.match(/^(?: {1,4}|\t)/);
            const rem = m ? m[0].length : 0;
            if (idx === 0) firstRemoved = rem;
            totalRemoved += rem;
            return ln.slice(rem);
          }).join('\n');
          if (totalRemoved > 0) {
            const newStart = Math.max(blockStart, start - firstRemoved);
            const newEnd = Math.max(newStart, end - totalRemoved);
            replaceEditorText(outdented, blockStart, blockEnd, newStart, newEnd);
          }
        }
        return;
      }

      // 3) Smart '}' auto-dedent when typed on an indented whitespace-only line
      if (e.key === '}' && start === end) {
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        const lineBefore = val.slice(lineStart, start);
        if (/^[ \t]+$/.test(lineBefore)) {
          const m = lineBefore.match(/(?: {1,4}|\t)$/);
          if (m) {
            e.preventDefault();
            const dedented = lineBefore.slice(0, lineBefore.length - m[0].length);
            if (val[start] === '}') {
              replaceEditorText(dedented, lineStart, start, lineStart + dedented.length + 1);
            } else {
              replaceEditorText(dedented + '}', lineStart, start, lineStart + dedented.length + 1);
            }
            return;
          }
        }
      }

      // 4) Skip over already-present closing char
      if (CLOSERS.has(e.key) && start === end && val[start] === e.key) {
        e.preventDefault();
        ta.setSelectionRange(start + 1, start + 1);
        return;
      }

      // 5) Gentle auto-close pairs for brackets & quotes
      if (Object.prototype.hasOwnProperty.call(PAIRS, e.key)) {
        const close = PAIRS[e.key];
        if (start !== end) {
          e.preventDefault();
          const selected = val.slice(start, end);
          replaceEditorText(e.key + selected + close, start, end, start + 1, end + 1);
          return;
        }
        const prev = start > 0 ? val[start - 1] : '';
        const next = val[start] || '';
        const isQuote = e.key === '"' || e.key === "'";
        const okNext = next === '' || /[\s)\]},;:]/.test(next);
        const okPrev = !isQuote || (prev !== '\\' && !/[A-Za-z0-9_]/.test(prev));
        if (okNext && okPrev) {
          e.preventDefault();
          replaceEditorText(e.key + close, start, end, start + 1);
          return;
        }
      }

      // 6) Smart Backspace: delete empty pair or snap back 4-space indent stop
      if (e.key === 'Backspace' && start === end && start > 0) {
        const prev = val[start - 1];
        const next = val[start] || '';
        if (PAIRS[prev] && PAIRS[prev] === next) {
          e.preventDefault();
          replaceEditorText('', start - 1, start + 1, start - 1);
          return;
        }
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        const lineBefore = val.slice(lineStart, start);
        if (lineBefore.length >= 2 && /^ +$/.test(lineBefore)) {
          const step = ((lineBefore.length - 1) % 4) + 1;
          e.preventDefault();
          replaceEditorText('', start - step, start, start - step);
          return;
        }
      }
    });

    // Draggable vertical split resizer
    const resizer = el.querySelector('#split-resizer');
    const splitEl = el.querySelector('#ide-split');
    resizer.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      resizer.classList.add('is-dragging');
      resizer.setPointerCapture(e.pointerId);
      const rect = splitEl.getBoundingClientRect();
      function onMove(ev) {
        const pct = Math.max(30, Math.min(68, ((ev.clientX - rect.left) / rect.width) * 100));
        state.ideSplitPct = Math.round(pct * 10) / 10;
        document.documentElement.style.setProperty('--ide-split', state.ideSplitPct + '%');
      }
      function onUp() {
        resizer.classList.remove('is-dragging');
        resizer.removeEventListener('pointermove', onMove);
        resizer.removeEventListener('pointerup', onUp);
        saveState();
      }
      resizer.addEventListener('pointermove', onMove);
      resizer.addEventListener('pointerup', onUp);
    });

    // Actions
    el.querySelector('#btn-back-list').addEventListener('click', () => { ui.activeProblemId = null; switchView('problems'); });
    if (prevProb) el.querySelector('#btn-prev-prob').addEventListener('click', () => openProblem(prevProb.id));
    if (nextProb) el.querySelector('#btn-next-prob').addEventListener('click', () => openProblem(nextProb.id));

    el.querySelector('#btn-toggle-mastered').addEventListener('click', () => {
      state.mastered[p.id] = !state.mastered[p.id];
      if (state.mastered[p.id]) delete state.wrong[p.id];
      saveState();
      renderProblemIDE(p);
      updateNavBadges();
    });
    el.querySelector('#btn-toggle-wrong').addEventListener('click', () => {
      state.wrong[p.id] = !state.wrong[p.id];
      saveState();
      renderProblemIDE(p);
      updateNavBadges();
    });
    el.querySelector('#btn-toggle-star').addEventListener('click', () => {
      state.starred[p.id] = !state.starred[p.id];
      saveState();
      renderProblemIDE(p);
    });
    el.querySelector('#btn-share-link').addEventListener('click', () => {
      copyText(location.origin + location.pathname + '#problem/' + p.id, '题目直达链接已复制');
    });
    el.querySelectorAll('[data-jump-mod]').forEach((b) => b.addEventListener('click', () => openModule(b.dataset.jumpMod)));
    el.querySelectorAll('[data-mpane]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.mobilePane = b.dataset.mpane;
        splitEl.setAttribute('data-mobile-pane', ui.mobilePane);
        el.querySelectorAll('[data-mpane]').forEach((x) => x.classList.toggle('is-active', x.dataset.mpane === ui.mobilePane));
      });
    });

    el.querySelector('#chk-show-ws').addEventListener('change', (e) => { ui.showWhitespace = e.target.checked; renderProblemIDE(p); });
    el.querySelector('#btn-copy-sin').addEventListener('click', () => copyText(p.sampleIn || '', '已复制样例输入'));
    el.querySelector('#btn-copy-sout').addEventListener('click', () => copyText(p.sampleOut || p.verifyOut || '', '已复制样例输出'));
    el.querySelector('#btn-copy-ref').addEventListener('click', () => copyText(p.code || '', '参考代码已复制'));
    el.querySelector('#btn-load-ref').addEventListener('click', () => {
      state.drafts[p.id] = p.code || '';
      saveState();
      ta.value = state.drafts[p.id];
      syncEditor();
      ui.mobilePane = 'editor';
      splitEl.setAttribute('data-mobile-pane', 'editor');
      el.querySelectorAll('[data-mpane]').forEach((x) => x.classList.toggle('is-active', x.dataset.mpane === 'editor'));
      toast('已载入 GCC 参考代码到编辑器');
    });

    el.querySelector('#prob-note-input').addEventListener('input', (e) => { state.notes[p.id] = e.target.value; saveState(); });
    el.querySelector('#sel-skeleton').addEventListener('change', (e) => {
      const v = e.target.value;
      if (!v) return;
      state.drafts[p.id] = v === 'reset' ? defaultDraftFor(p) : getSkeleton(v);
      saveState();
      ta.value = state.drafts[p.id];
      syncEditor();
      e.target.value = '';
      toast('已填入代码骨架');
    });
    el.querySelector('#btn-copy-editor').addEventListener('click', () => copyText(ta.value, '编辑器代码已复制'));
    el.querySelector('#btn-run-judge').addEventListener('click', () => triggerRun(p));

    el.querySelectorAll('[data-ctab]').forEach((b) => {
      b.addEventListener('click', () => {
        ui.consoleTab = b.dataset.ctab;
        el.querySelectorAll('[data-ctab]').forEach((x) => x.classList.toggle('is-active', x.dataset.ctab === ui.consoleTab));
        const body = document.getElementById('console-body');
        if (body) { body.innerHTML = renderConsoleBody(p); bindConsoleEvents(p); }
      });
    });
    bindConsoleEvents(p);
  }

  function renderConsoleBody(p) {
    if (ui.consoleTab === 'custom') {
      return `
        <div style="display:flex;flex-direction:column;gap:8px;height:100%;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="muted" style="font-size:12px;">输入自定义边界测试数据，然后点击上方“编译判题”仅运行查看输出</span>
            <button class="btn btn-xs btn-secondary" id="btn-run-custom-now" type="button">${svg('play', 11)}运行自定义输入</button>
          </div>
          <textarea id="custom-stdin" class="custom-stdin" placeholder="输入自定义测试数据（如 3 1、0、负数等）…">${esc(ui.customInput)}</textarea>
        </div>
      `;
    }
    return renderJudgeResult(ui.lastJudge, p);
  }

  function bindConsoleEvents(p) {
    const cin = document.getElementById('custom-stdin');
    if (cin) cin.addEventListener('input', (e) => { ui.customInput = e.target.value; });
    const runCust = document.getElementById('btn-run-custom-now');
    if (runCust) runCust.addEventListener('click', () => triggerRun(p, 'custom'));
    const btnMark = document.getElementById('btn-ac-mark-mastered');
    if (btnMark) {
      btnMark.addEventListener('click', () => {
        state.mastered[p.id] = true;
        delete state.wrong[p.id];
        saveState();
        toast('已将 ' + p.id + ' 标记为已掌握');
        renderProblemIDE(p);
      });
    }
    const btnReplayXmas = document.getElementById('btn-replay-xmas');
    if (btnReplayXmas && window.C_XMAS_FX) {
      btnReplayXmas.addEventListener('click', () => {
        window.C_XMAS_FX.unlockAudio();
        const acTotal = Object.keys(state.acSolved).filter((id) => state.acSolved[id] && probById[id]).length;
        window.C_XMAS_FX.celebrate({ problemId: p.id, title: p.title, acTotal: Math.max(1, acTotal), sound: state.soundFx !== false });
      });
    }
  }

  async function triggerRun(p, forceMode) {
    if (ui.isRunning) return;
    if (state.soundFx !== false && window.C_XMAS_FX) window.C_XMAS_FX.unlockAudio();
    const ta = document.getElementById('code-editor');
    const code = ta ? ta.value : (state.drafts[p.id] || '');
    if (!code.trim()) { toast('请先编写 C 代码'); return; }

    const runMode = forceMode || (ui.consoleTab === 'custom' ? 'custom' : 'judge');
    ui.isRunning = true;
    ui.consoleTab = 'result';
    const runBtn = document.getElementById('btn-run-judge');
    const body = document.getElementById('console-body');
    document.querySelectorAll('[data-ctab]').forEach((x) => x.classList.toggle('is-active', x.dataset.ctab === 'result'));
    if (runBtn) { runBtn.disabled = true; runBtn.innerHTML = svg('play', 12) + '编译运行中…'; }
    if (body) body.innerHTML = '<p class="muted">正在调用 GCC 编译并执行测试数据…</p>';

    const stdin = runMode === 'custom' ? ui.customInput : (p.sampleIn || '');
    const expected = runMode === 'custom' ? '' : (p.verifyOut || p.sampleOut || '');

    const result = await executeJudge(code, stdin, expected, runMode);
    ui.isRunning = false;
    ui.lastJudge = result;

    if (result.verdict === 'AC') {
      state.acSolved[p.id] = true;
      if (state.mockExam && state.mockExam.active && state.mockExam.ids.includes(p.id)) {
        state.mockExam.acMap[p.id] = true;
      }
      saveState();
      updateNavBadges();
      renderExamBar();
      if (state.xmasFx !== false && window.C_XMAS_FX) {
        const acTotal = Object.keys(state.acSolved).filter((id) => state.acSolved[id] && probById[id]).length;
        window.C_XMAS_FX.celebrate({ problemId: p.id, title: p.title, acTotal, sound: state.soundFx !== false });
      } else {
        if (state.soundFx !== false && window.C_XMAS_FX) window.C_XMAS_FX.playChime();
        toast('Accepted — 样例输出完全通过');
      }
    }

    if (runBtn) {
      runBtn.disabled = false;
      runBtn.innerHTML = svg('play', 12) + '编译判题';
    }
    if (body) { body.innerHTML = renderConsoleBody(p); bindConsoleEvents(p); }
  }

  function renderJudgeResult(res, p) {
    if (!res) {
      return `
        <p class="muted" style="margin:0;line-height:1.7;">
          按 <kbd class="kbd">Ctrl+Enter</kbd> 或点击右上角 <strong style="color:var(--ink);">编译判题</strong> 使用真实 GCC 验证官方样例。<br>
          支持判定 <strong>AC</strong>（通过）、<strong>PE</strong>（空格/换行格式差）、<strong>WA</strong>（逐行 Diff）、<strong>CE</strong>（报错定位）与 <strong>TLE / RE</strong>。
        </p>
      `;
    }
    const labels = {
      AC: ['checkCircle', 'Accepted — 样例完全通过'],
      PE: ['alert', 'Presentation Error — 空格或换行格式差异'],
      WA: ['xCircle', 'Wrong Answer — 输出与样例不一致'],
      CE: ['xCircle', 'Compile Error — 编译失败'],
      TLE: ['clock', 'Time Limit Exceeded — 运行超时'],
      RE: ['alert', 'Runtime Error — 运行异常'],
      RUN: ['terminal', '自定义输入运行完成'],
      ERR: ['alert', '引擎连接提示']
    };
    const [ic, text] = labels[res.verdict] || ['alert', res.verdict];
    const tips = res.verdict === 'CE' ? diagnoseCompileError(res.compileLog) : [];

    let html = `
      <div class="verdict-row v-${esc(res.verdict)}">
        <span class="verdict-lbl">${svg(ic, 15)}${esc(text)}</span>
        <span style="display:inline-flex;align-items:center;gap:10px;font-size:12px;">
          ${res.engineName ? `<span>${esc(res.engineName)}</span>` : ''}
          ${res.elapsedMs != null ? `<span class="tnum">${res.elapsedMs} ms</span>` : ''}
          ${res.verdict === 'AC' ? `<button class="btn btn-xs btn-secondary" id="btn-replay-xmas" type="button" title="重放圣诞树 AC 粒子特效">${svg('snowflake', 12)}圣诞特效</button>` : ''}
          ${res.verdict === 'AC' && !state.mastered[p.id] ? `<button class="btn btn-xs btn-primary" id="btn-ac-mark-mastered" type="button">标为已掌握</button>` : ''}
        </span>
      </div>
    `;

    if (tips.length) {
      html += `<div class="ce-tips"><strong>排错建议：</strong><ul style="margin:4px 0 0;padding-left:18px;">${tips.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
    }
    if (res.compileLog) {
      html += `<div class="code-frame" style="margin:0 0 8px;"><div class="code-frame-head"><span>编译器输出 (gcc -Wall)</span></div><pre style="white-space:pre-wrap;font-size:12px;">${esc(res.compileLog)}</pre></div>`;
    }
    if (res.stderr) {
      html += `<pre class="sample-pre" style="background:var(--danger-soft);color:var(--danger);border-radius:6px;white-space:pre-wrap;margin-bottom:8px;">${esc(res.stderr)}</pre>`;
    }

    if ((res.verdict === 'WA' || res.verdict === 'PE') && res.diff && res.diff.length) {
      html += `
        <table class="diff-table">
          <thead><tr><th style="width:42px;">行</th><th>期望输出 (Expected)</th><th>你的输出 (Actual)</th></tr></thead>
          <tbody>
            ${res.diff.map((r) => `
              <tr class="${res.verdict === 'PE' ? 'is-pe' : ''}">
                <td class="tnum">${r.line}</td>
                <td class="col-exp">${r.expected == null ? '<span class="muted">（无）</span>' : esc(r.expected).replace(/ /g, '<span class="ws-space">&middot;</span>')}</td>
                <td class="col-act">${r.actual == null ? '<span class="muted">（空）</span>' : esc(r.actual).replace(/ /g, '<span class="ws-space">&middot;</span>')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    } else if (res.stdout != null && (res.verdict === 'AC' || res.verdict === 'RUN' || res.verdict === 'RE')) {
      html += `<div class="sample-box"><div class="sample-head"><span>标准输出 (stdout)</span></div><pre class="sample-pre">${res.stdout ? esc(res.stdout) : '<span class="muted">（无输出）</span>'}</pre></div>`;
    }
    return html;
  }

  /* ===================== 视图 4：交互式微技能自测 ===================== */
  function getFilteredDrills() {
    const f = ui.drillFilter;
    return QUIZZES.filter((q) => {
      if (f.type !== 'ALL' && q.type !== f.type) return false;
      if (f.module !== 'ALL' && q.moduleId !== f.module) return false;
      const res = state.drillResults[q.id];
      if (f.mode === 'wrong' && !(res && !res.correct)) return false;
      if (f.mode === 'todo' && res) return false;
      return true;
    });
  }

  function normFillAnswer(str, type) {
    const s = String(str || '').trim().replace(/;+$/, '').trim();
    return type === 'trace' ? s.replace(/\s+/g, ' ') : s.replace(/\s+/g, '');
  }

  function renderDrillsView() {
    const el = document.getElementById('view-drills');
    const f = ui.drillFilter;
    const list = getFilteredDrills();
    if (ui.drillIndex >= list.length) ui.drillIndex = Math.max(0, list.length - 1);
    const q = list[ui.drillIndex];
    const st = getStats();
    const typeLabels = { debug: 'WA/PE 排雷找错', fill: '核心代码填空', trace: '跟踪写输出', concept: '模板与语法' };
    const pct = list.length ? Math.round(((ui.drillIndex + 1) / list.length) * 100) : 0;

    el.innerHTML = `
      <div class="drill-shell">
        <div class="page-head" style="margin-bottom:14px;">
          <div>
            <h1>OJ 微技能自测</h1>
            <p>已完成 ${st.drillDone} / ${QUIZZES.length} 题${st.drillDone ? ' · 正确率 ' + st.drillAcc + '%' : ''} &middot; 选择题支持键盘 1–4 快答，→ 切下一题。</p>
          </div>
        </div>

        <div class="toolbar-bar">
          <div class="seg-group">
            <button type="button" class="seg-btn ${f.type === 'ALL' ? 'is-active' : ''}" data-dtype="ALL">全部 (${QUIZZES.length})</button>
            <button type="button" class="seg-btn ${f.type === 'debug' ? 'is-active' : ''}" data-dtype="debug">排雷 (20)</button>
            <button type="button" class="seg-btn ${f.type === 'fill' ? 'is-active' : ''}" data-dtype="fill">填空 (16)</button>
            <button type="button" class="seg-btn ${f.type === 'trace' ? 'is-active' : ''}" data-dtype="trace">跟踪输出 (12)</button>
            <button type="button" class="seg-btn ${f.type === 'concept' ? 'is-active' : ''}" data-dtype="concept">快测 (12)</button>
          </div>
          <div class="toolbar-group">
            <select class="select-box" id="drill-mod-sel" aria-label="按模块筛选">
              <option value="ALL" ${f.module === 'ALL' ? 'selected' : ''}>全部模块</option>
              ${KNOW.modules.map((m) => `<option value="${m.id}" ${f.module === m.id ? 'selected' : ''}>${m.id} ${esc(m.title)}</option>`).join('')}
            </select>
            <select class="select-box" id="drill-mode-sel" aria-label="练习范围">
              <option value="ALL" ${f.mode === 'ALL' ? 'selected' : ''}>全部题目</option>
              <option value="todo" ${f.mode === 'todo' ? 'selected' : ''}>仅未做</option>
              <option value="wrong" ${f.mode === 'wrong' ? 'selected' : ''}>仅错题 (${st.drillWrongCount})</option>
            </select>
          </div>
        </div>

        ${q ? renderDrillCard(q, typeLabels, list.length, pct) : `
          <div class="panel" style="text-align:center;padding:42px 20px;">
            <p style="font-weight:600;margin-bottom:10px;">当前筛选下暂无题目</p>
            <button class="btn btn-secondary btn-sm" id="btn-drill-reset" type="button">查看全部 60 题</button>
          </div>
        `}
      </div>
    `;

    el.querySelectorAll('[data-dtype]').forEach((b) => b.addEventListener('click', () => { ui.drillFilter.type = b.dataset.dtype; ui.drillIndex = 0; renderDrillsView(); }));
    el.querySelector('#drill-mod-sel').addEventListener('change', (e) => { ui.drillFilter.module = e.target.value; ui.drillIndex = 0; renderDrillsView(); });
    el.querySelector('#drill-mode-sel').addEventListener('change', (e) => { ui.drillFilter.mode = e.target.value; ui.drillIndex = 0; renderDrillsView(); });
    const rb = el.querySelector('#btn-drill-reset');
    if (rb) rb.addEventListener('click', () => { ui.drillFilter = { type: 'ALL', module: 'ALL', mode: 'ALL' }; ui.drillIndex = 0; renderDrillsView(); });
    if (q) bindDrillCardEvents(q, list);
  }

  function renderDrillCard(q, typeLabels, totalLen, pct) {
    const prevRec = ui.drillSubmitted[q.id] || state.drillResults[q.id];
    const isAnswered = Boolean(ui.drillSubmitted[q.id]);
    const relProb = probById[q.problemId];
    const mod = modById[q.moduleId];

    let inputHtml = '';
    if (q.type === 'debug' || q.type === 'concept') {
      const letters = ['A', 'B', 'C', 'D'];
      inputHtml = `
        <div class="drill-options">
          ${q.options.map((opt, idx) => {
            let cls = '';
            if (isAnswered) {
              if (idx === q.answer) cls = 'is-correct';
              else if (idx === prevRec.lastInput) cls = 'is-wrong';
            }
            return `
              <button type="button" class="opt-btn ${cls}" data-opt="${idx}" ${isAnswered ? 'disabled' : ''}>
                <span class="opt-key">${letters[idx]}</span>
                <span>${esc(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    } else {
      inputHtml = `
        <div class="fill-row">
          <input type="text" class="fill-input" id="drill-text-input" placeholder="${esc((q.placeholder || '输入答案') + '…')}" value="${isAnswered ? esc(prevRec.lastInput || '') : ''}" autocomplete="off" spellcheck="false" ${isAnswered ? 'disabled' : ''}>
          ${!isAnswered ? '<button type="button" class="btn btn-primary" id="btn-submit-fill">提交判分</button>' : ''}
        </div>
      `;
    }

    return `
      <article class="drill-panel">
        <div class="drill-progress-track"><div class="drill-progress-fill" style="width:${pct}%"></div></div>
        <div class="drill-body">
          <div class="drill-meta-row">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="issue-id tnum">${q.id}</span>
              <span class="tag">${esc(typeLabels[q.type])}</span>
              ${mod ? `<span class="muted" style="font-size:12px;">${mod.id} ${esc(mod.title)}</span>` : ''}
              ${prevRec && !isAnswered ? `<span class="tag ${prevRec.correct ? 'tag-ok' : 'tag-danger'}">${prevRec.correct ? '历史正确' : '历史错题'}</span>` : ''}
            </div>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="muted tnum" style="font-size:12px;">${ui.drillIndex + 1} / ${totalLen}</span>
              <button class="icon-btn" id="btn-drill-prev" type="button" aria-label="上一题" ${ui.drillIndex <= 0 ? 'disabled' : ''}>${svg('chevLeft', 15, '')}</button>
              <button class="icon-btn" id="btn-drill-next" type="button" aria-label="下一题" ${ui.drillIndex >= totalLen - 1 ? 'disabled' : ''}>${svg('chevRight', 15, '')}</button>
            </div>
          </div>

          <h2 style="font-size:17.5px;">${esc(q.title)}</h2>
          <p style="margin:0;color:var(--ink-2);">${esc(q.prompt)}</p>

          ${q.code ? `<div class="code-frame" style="margin:0;"><pre><code>${highlightC(q.code)}</code></pre></div>` : ''}
          ${inputHtml}

          ${isAnswered ? `
            <div class="explain-box ${prevRec.correct ? 'is-ok' : 'is-wrong'}">
              <strong style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
                ${svg(prevRec.correct ? 'checkCircle' : 'xCircle', 14)}
                ${prevRec.correct ? '回答正确' : '回答有误，已自动加入错题本'}
              </strong>
              ${q.displayAnswer ? `<div style="margin-bottom:5px;">参考答案：<code>${esc(q.displayAnswer)}</code></div>` : ''}
              <div style="color:var(--ink-2);">${esc(q.explanation)}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${relProb ? `<button class="btn btn-sm btn-secondary" id="btn-drill-goto-prob" type="button">${svg('code', 13)}去做关联真题：${relProb.id}</button>` : ''}
                <button class="btn btn-sm btn-ghost" id="btn-drill-retry" type="button">${svg('rotate', 13)}重做</button>
              </div>
              ${ui.drillIndex < totalLen - 1 ? `<button class="btn btn-sm btn-primary" id="btn-drill-next2" type="button">下一题${svg('arrowRight', 13)}</button>` : ''}
            </div>
          ` : ''}
        </div>
      </article>
    `;
  }

  function submitChoiceDrill(q, chosenIdx) {
    const correct = chosenIdx === q.answer;
    const rec = { correct, attempts: ((state.drillResults[q.id] && state.drillResults[q.id].attempts) || 0) + 1, lastInput: chosenIdx };
    state.drillResults[q.id] = rec;
    ui.drillSubmitted[q.id] = rec;
    saveState();
    updateNavBadges();
    renderDrillsView();
  }

  function bindDrillCardEvents(q, list) {
    const el = document.getElementById('view-drills');
    el.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => submitChoiceDrill(q, Number(btn.dataset.opt)));
    });
    const fillBtn = el.querySelector('#btn-submit-fill');
    const fillIn = el.querySelector('#drill-text-input');
    function submitFill() {
      if (!fillIn) return;
      const val = fillIn.value;
      if (!val.trim()) { toast('请先输入答案'); return; }
      const ok = (q.answers || []).some((ans) => normFillAnswer(ans, q.type) === normFillAnswer(val, q.type));
      const rec = { correct: ok, attempts: ((state.drillResults[q.id] && state.drillResults[q.id].attempts) || 0) + 1, lastInput: val.trim() };
      state.drillResults[q.id] = rec;
      ui.drillSubmitted[q.id] = rec;
      saveState();
      updateNavBadges();
      renderDrillsView();
    }
    if (fillBtn) fillBtn.addEventListener('click', submitFill);
    if (fillIn) fillIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submitFill(); } });

    const prevB = el.querySelector('#btn-drill-prev');
    const nextB = el.querySelector('#btn-drill-next');
    const nextB2 = el.querySelector('#btn-drill-next2');
    const retryB = el.querySelector('#btn-drill-retry');
    const gotoP = el.querySelector('#btn-drill-goto-prob');
    if (prevB) prevB.addEventListener('click', () => { if (ui.drillIndex > 0) { ui.drillIndex--; renderDrillsView(); } });
    if (nextB) nextB.addEventListener('click', () => { if (ui.drillIndex < list.length - 1) { ui.drillIndex++; renderDrillsView(); } });
    if (nextB2) nextB2.addEventListener('click', () => { if (ui.drillIndex < list.length - 1) { ui.drillIndex++; renderDrillsView(); } });
    if (retryB) retryB.addEventListener('click', () => { delete ui.drillSubmitted[q.id]; renderDrillsView(); });
    if (gotoP) gotoP.addEventListener('click', () => openProblem(q.problemId));
  }

  /* ===================== 视图 5：错题本与考前检查清单 ===================== */
  function renderWrongbookView() {
    const el = document.getElementById('view-wrongbook');
    const wrongProbs = DATA.problems.filter((p) => state.wrong[p.id]);
    const notedProbs = DATA.problems.filter((p) => (state.notes[p.id] || '').trim());
    const wrongDrills = QUIZZES.filter((q) => state.drillResults[q.id] && !state.drillResults[q.id].correct);

    el.innerHTML = `
      <div class="page-head" style="margin-bottom:18px;">
        <div>
          <h1>错题本与考前清单</h1>
          <p>集中复盘编程薄弱题、自测错题与个人笔记，提交 OJ 前逐项过一遍检查清单。</p>
        </div>
      </div>

      <div class="wb-layout">
        <div>
          <div class="sec-head" style="margin-top:0;">
            <h2>编程错题（${wrongProbs.length}）</h2>
          </div>
          ${wrongProbs.length ? `
            <div class="issue-table">
              ${wrongProbs.map(renderFullIssueRow).join('')}
            </div>
          ` : '<div class="panel" style="padding:18px;color:var(--ink-muted);font-size:13px;">暂无编程错题。在刷题页面点击顶栏“错题”按钮即可收录。</div>'}

          <div class="sec-head">
            <h2>自测错题（${wrongDrills.length}）</h2>
            ${wrongDrills.length ? `<button class="btn btn-xs btn-primary" id="wb-redo-drills" type="button">专刷全部错题${svg('arrowRight', 12)}</button>` : ''}
          </div>
          ${wrongDrills.length ? `
            <div class="issue-table">
              ${wrongDrills.map((q) => `
                <button type="button" class="issue-row" data-goto-drill="${q.id}">
                  <span class="sdot is-danger" aria-hidden="true"></span>
                  <span class="issue-id tnum">${q.id}</span>
                  <span class="issue-main">
                    <span class="issue-title">${esc(q.title)}</span>
                    <span class="issue-sub">${esc(q.explanation)}</span>
                  </span>
                  <span class="issue-right"><span class="tag tag-danger">重练</span></span>
                </button>
              `).join('')}
            </div>
          ` : '<div class="panel" style="padding:18px;color:var(--ink-muted);font-size:13px;">暂无自测错题。</div>'}

          <div class="sec-head">
            <h2>个人题目笔记（${notedProbs.length}）</h2>
          </div>
          ${notedProbs.length ? `
            <div class="issue-table">
              ${notedProbs.map((p) => `
                <button type="button" class="issue-row" data-open-prob="${p.id}">
                  <span class="sdot is-accent" aria-hidden="true"></span>
                  <span class="issue-id tnum">${p.id}</span>
                  <span class="issue-main">
                    <span class="issue-title">${esc(p.title)}</span>
                    <span class="issue-sub">${esc(state.notes[p.id])}</span>
                  </span>
                  <span class="issue-right"><span class="muted" style="font-size:12px;">打开</span></span>
                </button>
              `).join('')}
            </div>
          ` : '<div class="panel" style="padding:18px;color:var(--ink-muted);font-size:13px;">在任意题目下方写下的笔记会自动汇总到这里。</div>'}
        </div>

        <aside>
          <div class="sec-head" style="margin-top:0;">
            <h2>上机提交前 10 条自查清单</h2>
            <button class="btn btn-xs btn-ghost" id="btn-reset-ck" type="button">重置</button>
          </div>
          <div class="check-list">
            ${KNOW.checklist.map((ck) => {
              const done = !!state.checklist[ck.id];
              return `
                <label class="check-item ${done ? 'is-done' : ''}">
                  <input type="checkbox" data-ck="${ck.id}" ${done ? 'checked' : ''}>
                  <span>${esc(ck.text)}</span>
                </label>
              `;
            }).join('')}
          </div>
        </aside>
      </div>
    `;

    el.querySelectorAll('[data-open-prob]').forEach((b) => b.addEventListener('click', () => openProblem(b.dataset.openProb)));
    const redo = el.querySelector('#wb-redo-drills');
    if (redo) redo.addEventListener('click', () => { ui.drillFilter = { type: 'ALL', module: 'ALL', mode: 'wrong' }; ui.drillIndex = 0; ui.drillSubmitted = {}; switchView('drills'); });
    el.querySelectorAll('[data-goto-drill]').forEach((b) => b.addEventListener('click', () => {
      ui.drillFilter = { type: 'ALL', module: 'ALL', mode: 'wrong' };
      const wl = getFilteredDrills();
      ui.drillIndex = Math.max(0, wl.findIndex((x) => x.id === b.dataset.gotoDrill));
      delete ui.drillSubmitted[b.dataset.gotoDrill];
      switchView('drills');
    }));
    el.querySelectorAll('[data-ck]').forEach((box) => box.addEventListener('change', (e) => { state.checklist[box.dataset.ck] = e.target.checked; saveState(); renderWrongbookView(); }));
    el.querySelector('#btn-reset-ck').addEventListener('click', () => { state.checklist = {}; saveState(); renderWrongbookView(); });
  }

  /* ===================== Ctrl+K 全局快速命令面板 ===================== */
  function getCmdkItems(query) {
    const q = (query || '').trim().toLowerCase();
    const actions = [
      { kind: 'action', id: 'act-mock', icon: 'clock', title: '开启模拟上机考试（分层抽题 + 倒计时）', meta: '动作', run: () => openMockModal() },
      { kind: 'action', id: 'act-pitfalls', icon: 'alert', title: '查看 24 个高频 OJ 避坑对照卡', meta: '动作', run: () => { ui.knowledgeTab = 'pitfalls'; switchView('knowledge'); } },
      { kind: 'action', id: 'act-theme', icon: 'moon', title: '切换浅色 / 深色外观主题', meta: '外观', run: () => toggleTheme() },
      { kind: 'action', id: 'act-xmas', icon: 'snowflake', title: '预览圣诞节 AC 3D 粒子圣诞树特效', meta: '特效', run: () => { if (window.C_XMAS_FX) { window.C_XMAS_FX.unlockAudio(); window.C_XMAS_FX.celebrate({ preview: true, sound: state.soundFx !== false }); } } },
      { kind: 'action', id: 'act-wrong', icon: 'zap', title: '专刷自测错题本', meta: '自测', run: () => { ui.drillFilter = { type: 'ALL', module: 'ALL', mode: 'wrong' }; ui.drillIndex = 0; switchView('drills'); } }
    ];
    const mods = KNOW.modules.map((m) => ({
      kind: 'module', id: m.id, icon: 'book', title: m.id + ' ' + m.title, meta: m.labs,
      search: (m.id + ' ' + m.title + ' ' + m.subtitle + ' ' + m.labs).toLowerCase(),
      run: () => openModule(m.id)
    }));
    const probs = DATA.problems.map((p) => {
      const occ = p.occurrences.map((o) => o.group + '-' + o.letter).join(' ');
      return {
        kind: 'problem', id: p.id, icon: 'code', title: p.id + '  ' + p.title, meta: occ,
        search: (p.id + ' ' + p.title + ' ' + occ + ' ' + (p.modules || []).join(' ')).toLowerCase(),
        run: () => openProblem(p.id)
      };
    });

    if (!q) {
      return [...actions, ...mods.slice(0, 4), ...probs.filter((p) => probById[p.id].isKiller).slice(0, 6)];
    }
    const matched = [];
    // Prioritize exact problem ID / title matches first so pressing Enter opens the intended problem
    probs.forEach((p) => { if (p.title.toLowerCase().includes(q) || p.id.toLowerCase() === q) matched.push(p); });
    actions.forEach((a) => { if ((a.title + ' ' + a.meta).toLowerCase().includes(q)) matched.push(a); });
    mods.forEach((m) => { if (m.search.includes(q)) matched.push(m); });
    probs.forEach((p) => { if (p.search.includes(q) && !matched.includes(p)) matched.push(p); });
    return matched.slice(0, 18);
  }

  function openCmdk() {
    const dlg = document.getElementById('dlg-cmdk');
    const inp = document.getElementById('cmdk-input');
    ui.cmdkQuery = '';
    ui.cmdkActiveIdx = 0;
    inp.value = '';
    renderCmdkResults();
    dlg.showModal();
    inp.focus();
  }

  function renderCmdkResults() {
    const box = document.getElementById('cmdk-results');
    const items = getCmdkItems(ui.cmdkQuery);
    if (ui.cmdkActiveIdx >= items.length) ui.cmdkActiveIdx = 0;
    if (!items.length) {
      box.innerHTML = '<div class="muted" style="padding:20px;text-align:center;">未找到匹配的题目、模块或命令</div>';
      return;
    }
    box.innerHTML = items.map((it, idx) => `
      <button type="button" class="cmdk-item ${idx === ui.cmdkActiveIdx ? 'is-selected' : ''}" data-cmdk-idx="${idx}" role="option" aria-selected="${idx === ui.cmdkActiveIdx}">
        <span class="cmdk-item-left">${svg(it.icon, 14)}<span class="cmdk-item-title">${esc(it.title)}</span></span>
        <span class="muted tnum" style="font-size:11.5px;flex-shrink:0;">${esc(it.meta)}</span>
      </button>
    `).join('');
    box.querySelectorAll('[data-cmdk-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = items[Number(btn.dataset.cmdkIdx)];
        document.getElementById('dlg-cmdk').close();
        if (chosen) chosen.run();
      });
    });
  }

  /* ===================== 模拟上机考试 ===================== */
  function openMockModal() {
    const dlg = document.getElementById('dlg-mock-exam');
    if (dlg) dlg.showModal();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startMockExam() {
    const count = Number(document.getElementById('mock-count').value) || 8;
    const mins = Number(document.getElementById('mock-minutes').value) || 90;
    const preferUnmastered = document.getElementById('mock-prefer-unmastered').checked;
    const includeKillers = document.getElementById('mock-include-killers').checked;

    const buckets = [['M01', 'M02', 'M03'], ['M04', 'M05', 'M06'], ['M07', 'M08'], ['M09', 'M10']];
    const picked = [];
    const used = new Set();

    function pickFrom(pool, n) {
      let cand = pool.filter((p) => !used.has(p.id));
      if (preferUnmastered) {
        const unm = shuffle(cand.filter((p) => !state.mastered[p.id] && !state.acSolved[p.id]));
        const rest = shuffle(cand.filter((p) => state.mastered[p.id] || state.acSolved[p.id]));
        cand = unm.concat(rest);
      } else cand = shuffle(cand);
      for (const p of cand) {
        if (picked.length >= count || n <= 0) break;
        picked.push(p.id);
        used.add(p.id);
        n--;
      }
    }

    if (includeKillers) pickFrom(DATA.problems.filter((p) => p.isKiller || p.repeatCount >= 2), 2);
    const perBucket = Math.max(1, Math.floor((count - picked.length) / buckets.length));
    for (const mods of buckets) pickFrom(DATA.problems.filter((p) => (p.modules || []).some((m) => mods.includes(m))), perBucket);
    if (picked.length < count) pickFrom(DATA.problems, count - picked.length);

    state.mockExam = { active: true, ids: picked, acMap: {}, startMs: Date.now(), durationSec: mins * 60 };
    saveState();
    document.getElementById('dlg-mock-exam').close();
    renderExamBar();
    openProblem(picked[0]);
    toast('模拟上机已开始，共 ' + picked.length + ' 题');
  }

  function renderExamBar() {
    const bar = document.getElementById('exam-bar');
    if (!bar) return;
    const ex = state.mockExam;
    if (!ex || !ex.active) {
      bar.hidden = true;
      syncBodyMode();
      if (ui.examTimerId) { clearInterval(ui.examTimerId); ui.examTimerId = null; }
      return;
    }
    bar.hidden = false;
    syncBodyMode();
    const slots = document.getElementById('exam-slots');
    slots.innerHTML = ex.ids.map((pid, idx) => {
      const isAc = !!ex.acMap[pid];
      const isCur = ui.view === 'problems' && ui.activeProblemId === pid;
      return `<button type="button" class="exam-slot-btn ${isAc ? 'is-ac' : ''} ${isCur ? 'is-current' : ''}" data-ex-pid="${pid}" title="${esc(probById[pid] ? probById[pid].title : pid)}">${String.fromCharCode(65 + idx)}</button>`;
    }).join('');
    slots.querySelectorAll('[data-ex-pid]').forEach((b) => b.addEventListener('click', () => openProblem(b.dataset.exPid)));

    function tick() {
      if (!state.mockExam || !state.mockExam.active) return;
      const elapsed = Math.floor((Date.now() - state.mockExam.startMs) / 1000);
      const remain = Math.max(0, state.mockExam.durationSec - elapsed);
      const mm = String(Math.floor(remain / 60)).padStart(2, '0');
      const ss = String(remain % 60).padStart(2, '0');
      const tEl = document.getElementById('exam-timer');
      if (tEl) { tEl.textContent = mm + ':' + ss; tEl.classList.toggle('is-urgent', remain <= 600); }
      if (remain === 0) finishMockExam();
    }
    tick();
    if (!ui.examTimerId) ui.examTimerId = setInterval(tick, 1000);
  }

  function finishMockExam() {
    const ex = state.mockExam;
    if (!ex) return;
    const usedSec = Math.min(ex.durationSec, Math.floor((Date.now() - ex.startMs) / 1000));
    const acList = ex.ids.filter((id) => ex.acMap[id]);
    ex.ids.filter((id) => !ex.acMap[id]).forEach((id) => { state.wrong[id] = true; });
    state.mockExam = null;
    saveState();
    renderExamBar();
    updateNavBadges();

    const score = Math.round((acList.length / ex.ids.length) * 100);
    const body = document.getElementById('exam-report-body');
    body.innerHTML = `
      <div style="display:flex;align-items:baseline;gap:14px;">
        <span class="stat-v tnum" style="color:${score >= 60 ? 'var(--ok)' : 'var(--danger)'}">${score} 分</span>
        <span class="muted">通过 ${acList.length} / ${ex.ids.length} 题 &middot; 用时 ${Math.floor(usedSec / 60)} 分 ${usedSec % 60} 秒</span>
      </div>
      <div class="issue-table">
        ${ex.ids.map((pid, idx) => {
          const p = probById[pid];
          const ok = !!ex.acMap[pid];
          return `
            <button type="button" class="issue-row" data-rep-pid="${pid}">
              <span class="sdot ${ok ? 'is-ok' : 'is-danger'}" aria-hidden="true"></span>
              <span class="issue-id tnum">${String.fromCharCode(65 + idx)}. ${pid}</span>
              <span class="issue-main"><span class="issue-title">${esc(p ? p.title : '')}</span></span>
              <span class="issue-right"><span class="tag ${ok ? 'tag-ok' : 'tag-danger'}">${ok ? 'AC' : '未通过'}</span></span>
            </button>
          `;
        }).join('')}
      </div>
    `;
    body.querySelectorAll('[data-rep-pid]').forEach((b) => b.addEventListener('click', () => {
      document.getElementById('dlg-exam-report').close();
      openProblem(b.dataset.repPid);
    }));
    document.getElementById('dlg-exam-report').showModal();
  }

  /* ===================== 全局事件与快捷键 ===================== */
  function bindGlobalEvents() {
    document.getElementById('brand-home').addEventListener('click', () => { ui.activeProblemId = null; switchView('dashboard'); });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.view === 'problems') ui.activeProblemId = null;
        switchView(btn.dataset.view);
      });
    });
    document.getElementById('btn-theme').addEventListener('click', toggleTheme);
    document.getElementById('btn-open-cmdk').addEventListener('click', openCmdk);

    function syncXmasToggleBtn() {
      const btn = document.getElementById('btn-xmas-toggle');
      if (!btn) return;
      const on = state.xmasFx !== false;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.title = on ? '圣诞 AC 粒子特效：已开启（点击关闭）' : '圣诞 AC 粒子特效：已关闭（点击开启）';
    }
    syncXmasToggleBtn();
    const xmasBtn = document.getElementById('btn-xmas-toggle');
    if (xmasBtn) {
      xmasBtn.addEventListener('click', () => {
        state.xmasFx = state.xmasFx === false;
        saveState();
        syncXmasToggleBtn();
        if (state.xmasFx) {
          toast('圣诞 AC 粒子特效已开启');
          if (window.C_XMAS_FX) {
            window.C_XMAS_FX.unlockAudio();
            window.C_XMAS_FX.celebrate({ preview: true, sound: state.soundFx !== false });
          }
        } else {
          if (window.C_XMAS_FX) window.C_XMAS_FX.dismiss();
          toast('圣诞 AC 粒子特效已关闭');
        }
      });
    }

    function syncSoundToggleBtn() {
      const btn = document.getElementById('btn-sound-toggle');
      const slot = document.getElementById('sound-icon-slot');
      if (!btn || !slot) return;
      const on = state.soundFx !== false;
      btn.setAttribute('aria-pressed', String(on));
      btn.title = on ? 'AC 清脆音效：已开启（点击静音）' : 'AC 清脆音效：已静音（点击开启）';
      slot.innerHTML = svg(on ? 'volumeOn' : 'volumeOff', 15, '');
    }
    syncSoundToggleBtn();
    const soundBtn = document.getElementById('btn-sound-toggle');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        state.soundFx = state.soundFx === false;
        saveState();
        syncSoundToggleBtn();
        if (state.soundFx) {
          if (window.C_XMAS_FX) { window.C_XMAS_FX.unlockAudio(); window.C_XMAS_FX.playChime(); }
          toast('AC 清脆音效已开启');
        } else {
          toast('AC 音效已静音');
        }
      });
    }

    document.querySelectorAll('dialog').forEach((dlg) => {
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    });

    // Ctrl+K / Cmd+K & Drills keyboard shortcuts
    const cmdkInput = document.getElementById('cmdk-input');
    cmdkInput.addEventListener('input', (e) => { ui.cmdkQuery = e.target.value; ui.cmdkActiveIdx = 0; renderCmdkResults(); });
    cmdkInput.addEventListener('keydown', (e) => {
      const items = getCmdkItems(ui.cmdkQuery);
      if (!items.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); ui.cmdkActiveIdx = (ui.cmdkActiveIdx + 1) % items.length; renderCmdkResults(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); ui.cmdkActiveIdx = (ui.cmdkActiveIdx - 1 + items.length) % items.length; renderCmdkResults(); }
      else if (e.key === 'Enter') {
        e.preventDefault();
        const chosen = items[ui.cmdkActiveIdx];
        document.getElementById('dlg-cmdk').close();
        if (chosen) chosen.run();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openCmdk();
        return;
      }
      // Keyboard shortcuts on Drills view when not typing in an input
      const tag = document.activeElement && document.activeElement.tagName;
      if (ui.view === 'drills' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        const list = getFilteredDrills();
        const q = list[ui.drillIndex];
        if (!q) return;
        if (!ui.drillSubmitted[q.id] && (q.type === 'debug' || q.type === 'concept') && ['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < q.options.length) submitChoiceDrill(q, idx);
        } else if (e.key === 'ArrowRight' && ui.drillIndex < list.length - 1) {
          ui.drillIndex++;
          renderDrillsView();
        } else if (e.key === 'ArrowLeft' && ui.drillIndex > 0) {
          ui.drillIndex--;
          renderDrillsView();
        }
      }
    });

    document.getElementById('btn-start-mock-confirm').addEventListener('click', startMockExam);
    document.getElementById('btn-exam-finish').addEventListener('click', finishMockExam);
    document.getElementById('btn-exam-exit').addEventListener('click', () => { state.mockExam = null; saveState(); renderExamBar(); toast('已退出模拟考'); });
    document.getElementById('btn-close-report').addEventListener('click', () => document.getElementById('dlg-exam-report').close());
    document.getElementById('btn-close-report-ok').addEventListener('click', () => document.getElementById('dlg-exam-report').close());

    const dlgEng = document.getElementById('dlg-engine');
    document.getElementById('btn-engine-status').addEventListener('click', () => {
      dlgEng.querySelectorAll('input[name="judge-engine"]').forEach((r) => { r.checked = r.value === state.enginePref; });
      updateEngineBadge();
      dlgEng.showModal();
    });
    dlgEng.querySelectorAll('input[name="judge-engine"]').forEach((r) => {
      r.addEventListener('change', () => { state.enginePref = r.value; saveState(); updateEngineBadge(); });
    });
    document.getElementById('btn-recheck-local').addEventListener('click', async () => {
      const msg = document.getElementById('engine-recheck-msg');
      msg.textContent = '探测中…';
      const ok = await probeLocalJudge();
      msg.textContent = ok ? '已连接：' + ui.localCompiler : '未检测到本地服务（云端 GCC 可直接使用）';
    });
    document.getElementById('btn-close-engine').addEventListener('click', () => dlgEng.close());
    document.getElementById('btn-close-engine-ok').addEventListener('click', () => dlgEng.close());

    const dlgBak = document.getElementById('dlg-backup');
    document.getElementById('btn-backup').addEventListener('click', () => dlgBak.showModal());
    document.getElementById('btn-close-backup').addEventListener('click', () => dlgBak.close());
    document.getElementById('btn-close-backup-ok').addEventListener('click', () => dlgBak.close());
    document.getElementById('btn-export-json').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'c-midterm-progress-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      URL.revokeObjectURL(a.href);
      toast('进度备份已导出');
    });
    document.getElementById('input-import-json').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          state = Object.assign(defaultState(), JSON.parse(String(reader.result || '{}')));
          saveState();
          applyTheme();
          updateEngineBadge();
          renderActiveView();
          dlgBak.close();
          toast('进度备份已导入');
        } catch { toast('导入失败：JSON 格式无效'); }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (!confirm('确定要清空当前浏览器的全部刷题进度、错题本、自测记录与草稿吗？')) return;
      const keepTheme = state.theme;
      state = defaultState();
      state.theme = keepTheme;
      saveState();
      ui.drillSubmitted = {};
      renderActiveView();
      dlgBak.close();
      toast('进度已重置');
    });

    window.addEventListener('hashchange', applyHashRoute);
  }

  applyTheme();
  bindGlobalEvents();
  probeLocalJudge();
  applyHashRoute();
})();
