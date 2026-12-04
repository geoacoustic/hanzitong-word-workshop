/* ============================================================
 * 韩梓桐的单词学习工坊 · 数据层（IndexedDB）
 * ------------------------------------------------------------
 * object stores:
 *   words     词条只读缓存（离线查阅，key: id）
 *   progress  学习进度（key: 'main'）
 *   scores    答题记录明细（自增 id）
 *   pets      宠物状态（key: 'main'）
 *   settings  设置与迁移版本号（key: string）
 *
 * 设计要点（不推倒重来、在已有同步代码上迭代）：
 *   - app.js 仍以同步全局对象 S 工作，零改动业务逻辑；
 *   - save() 同步写 localStorage 镜像（即时、绝不丢），防抖异步写 IndexedDB；
 *   - 首次启动把 localStorage['htww_v1'] 拆分导入 IndexedDB 并标记版本号；
 *   - 隐私模式 / IDB 不可用时自动降级为纯 localStorage，功能完整；
 *   - 断网可完整学习：所有数据都在本地。
 * ============================================================ */
(function () {
  'use strict';

  const DB_NAME = 'hanzitong-word-workshop';
  const DB_VER = 1;
  const MIRROR = 'htww_v1';           // 沿用旧 localStorage 键，作为即时镜像/降级存储
  const STORES = ['words', 'progress', 'scores', 'pets', 'settings'];

  let dbp = null;                     // open() 的 Promise 缓存
  let _get = null, _set = null;       // 由 app.js 绑定：读取/替换内存状态 S
  let _timer = null, _pending = null;

  // ---------- localStorage 镜像（同步、即时） ----------
  function readLS() { try { return JSON.parse(localStorage.getItem(MIRROR) || 'null'); } catch (e) { return null; } }
  function writeLS(s) { try { localStorage.setItem(MIRROR, JSON.stringify(s)); } catch (e) {} }
  function hasIDB() { try { return !!window.indexedDB; } catch (e) { return false; } }

  // ---------- 打开数据库 ----------
  function open() {
    if (dbp) return dbp;
    if (!hasIDB()) { dbp = Promise.resolve(null); return dbp; }
    dbp = new Promise((resolve) => {
      let req;
      try { req = indexedDB.open(DB_NAME, DB_VER); } catch (e) { resolve(null); return; }
      req.onupgradeneeded = () => {
        const d = req.result;
        if (!d.objectStoreNames.contains('words')) d.createObjectStore('words', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('progress')) d.createObjectStore('progress', { keyPath: 'key' });
        if (!d.objectStoreNames.contains('scores')) d.createObjectStore('scores', { keyPath: 'id', autoIncrement: true });
        if (!d.objectStoreNames.contains('pets')) d.createObjectStore('pets', { keyPath: 'key' });
        if (!d.objectStoreNames.contains('settings')) d.createObjectStore('settings', { keyPath: 'key' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    });
    return dbp;
  }

  // ---------- 基础操作 ----------
  function put(store, value) {
    return open().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const t = db.transaction(store, 'readwrite');
          t.objectStore(store).put(value);
          t.oncomplete = () => resolve(true);
          t.onerror = () => resolve(false);
          t.onabort = () => resolve(false);
        } catch (e) { resolve(false); }
      });
    });
  }
  function getAll(store) {
    return open().then((db) => {
      if (!db) return [];
      return new Promise((resolve) => {
        try {
          const t = db.transaction(store, 'readonly');
          const r = t.objectStore(store).getAll();
          r.onsuccess = () => resolve(r.result || []);
          r.onerror = () => resolve([]);
        } catch (e) { resolve([]); }
      });
    });
  }
  function clearStore(store) {
    return open().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const t = db.transaction(store, 'readwrite');
          t.objectStore(store).clear();
          t.oncomplete = () => resolve(true);
          t.onerror = () => resolve(false);
        } catch (e) { resolve(false); }
      });
    });
  }

  // ---------- 状态拆分 / 合并 ----------
  const PROGRESS_KEYS = ['points', 'checkins', 'records', 'rootLearned', 'daily', 'timeline', 'totalLearned'];
  const PET_KEYS = ['active', 'sat', 'owned', 'clothes', 'wearing', 'float3d'];

  function split(s) {
    s = s || {};
    const progress = { key: 'main' }, pet = { key: 'main' };
    PROGRESS_KEYS.forEach((k) => { if (s[k] !== undefined) progress[k] = s[k]; });
    const p = s.pet || {};
    PET_KEYS.forEach((k) => { if (p[k] !== undefined) pet[k] = p[k]; });
    return { progress, pet };
  }
  function join(progress, pet) {
    const s = Object.assign({}, progress || {});
    delete s.key;
    const p = Object.assign({}, pet || {});
    delete p.key;
    s.pet = p;
    return s;
  }

  // ---------- 持久化 ----------
  function persist(s) {
    writeLS(s);                                  // 同步镜像，刷新/关闭页面绝不丢
    if (!hasIDB()) return Promise.resolve(false);
    const parts = split(s);
    return open().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const t = db.transaction(['progress', 'pets'], 'readwrite');
          t.objectStore('progress').put(parts.progress);
          t.objectStore('pets').put(parts.pet);
          t.oncomplete = () => resolve(true);
          t.onerror = () => resolve(false);
          t.onabort = () => resolve(false);
        } catch (e) { resolve(false); }
      });
    });
  }
  function save(s) {
    _pending = s;
    writeLS(s);                                  // 每次 save 都即时写镜像
    clearTimeout(_timer);
    _timer = setTimeout(() => { flush(); }, 220);   // 防抖合并高频写入
    return Promise.resolve();
  }
  function flush() {
    clearTimeout(_timer); _timer = null;
    if (!_pending) return Promise.resolve(false);
    const s = _pending; _pending = null;
    return persist(s);
  }

  // ---------- 只读词条缓存 ----------
  function seedWords() {
    const list = (typeof WORDS !== 'undefined' && WORDS && WORDS.length) ? WORDS : [];
    if (!list.length) return Promise.resolve(false);
    return open().then((db) => {
      if (!db) return false;
      return new Promise((resolve) => {
        try {
          const t = db.transaction('words', 'readwrite');
          const os = t.objectStore('words');
          list.forEach((w) => os.put({
            id: w.id, w: w.w, level: w.level || '', freq: w.freq || '', rootId: w.rootId || '',
            senses: (w.senses || []).map((x) => x.cn), forms: w.forms || null
          }));
          t.oncomplete = () => resolve(true);
          t.onerror = () => resolve(false);
        } catch (e) { resolve(false); }
      });
    });
  }

  // ---------- 首次迁移 ----------
  function migrate() {
    const ls = readLS();
    return persist(ls || {})
      .then(() => put('settings', { key: 'schemaVersion', value: DB_VER }))
      .then(() => put('settings', {
        key: 'migratedFrom', value: ls ? ('localStorage:' + MIRROR) : 'fresh', at: Date.now()
      }))
      .then(() => seedWords());
  }

  // ---------- 启动载入（返回完整状态或 null） ----------
  function load() {
    return open().then(async (db) => {
      if (!db) return readLS();                 // 降级：直接用镜像
      const settings = await getAll('settings');
      if (!settings.some((x) => x.key === 'schemaVersion')) await migrate();
      const ps = await getAll('progress'), pts = await getAll('pets');
      const p = ps.find((x) => x.key === 'main'), pet = pts.find((x) => x.key === 'main');
      if (!p && !pet) {
        const ls = readLS();
        if (ls) await persist(ls);
        return ls;
      }
      return join(p, pet);
    }).catch(() => readLS());
  }

  // ---------- 答题记录明细 ----------
  function logScore(rec) {
    return put('scores', Object.assign({ ts: Date.now() }, rec || {}));
  }

  // ---------- 清空 ----------
  function clearAll() {
    try { localStorage.removeItem(MIRROR); } catch (e) {}
    return Promise.all(STORES.map(clearStore)).then(() => true);
  }

  // ---------- 导出 / 导入 JSON 备份 ----------
  function exportJSON() {
    return open().then(async (db) => {
      const out = {
        app: '韩梓桐的单词学习工坊', format: 'htww-backup', version: DB_VER,
        exportedAt: new Date().toISOString(), stores: {}
      };
      for (const s of STORES) out.stores[s] = db ? await getAll(s) : [];
      if (!db) {                                 // 降级：从镜像导出
        const ls = readLS(), parts = split(ls || {});
        out.stores.progress = [parts.progress]; out.stores.pets = [parts.pet];
      }
      return JSON.stringify(out, null, 2);
    });
  }
  function importJSON(text) {
    let data;
    try { data = JSON.parse(text); } catch (e) { throw new Error('文件不是有效的 JSON'); }
    if (!data || !data.stores) throw new Error('这不是单词工坊的备份文件');
    return clearAll().then(async () => {
      for (const s of STORES) {
        const rows = data.stores[s] || [];
        for (const row of rows) await put(s, row);
      }
      const ps = data.stores.progress || [], pts = data.stores.pets || [];
      const p = ps.find((x) => x.key === 'main') || {}, pet = pts.find((x) => x.key === 'main') || {};
      const st = join(p, pet);
      writeLS(st);
      await put('settings', { key: 'schemaVersion', value: DB_VER });
      if (_set) _set(st); else location.reload();
      return true;
    });
  }

  // ---------- 与 app.js 的绑定 ----------
  function bind(getter, setter) { _get = getter; _set = setter; }
  function state() { try { return _get ? _get() : readLS(); } catch (e) { return readLS(); } }

  // 页面隐藏/关闭前立即落盘（镜像已同步写，此处尽力补齐 IDB）
  document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  window.addEventListener('pagehide', () => { flush(); });

  window.HTWW = {
    open, save, flush, load, state, bind, put, getAll,
    logScore, clearAll, exportJSON, importJSON,
    get available() { return hasIDB(); },
    get version() { return DB_VER; }
  };
})();
