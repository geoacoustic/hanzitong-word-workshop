/* ============================================================
 * 韩梓桐的单词学习工坊 · 路径与平台配置【唯一入口】
 * ------------------------------------------------------------
 * 【换托管平台只改这里】
 *   BASE: 'auto'                      = 自动以 config.js 所在目录为站点根（推荐）
 *                                      根域名 / GitHub Pages 子目录 / 任意子路径都自适应
 *   BASE: '/word/'                    = 固定子路径
 *   BASE: 'https://cdn.xxx.com/app/'  = 资源放在独立 CDN / 对象存储
 *
 * 全站所有 link / script / img / SW 注册 / fetch 路径都经 APP.asset()
 * 解析，代码中不存在任何硬编码的托管子路径。
 * ============================================================ */
(function () {
  'use strict';

  var CFG = {
    BASE: 'auto',                       // ← 换平台唯一需要改动的地方
    THEME_COLOR: '#ff8fab',             // 沿用现有主色 --pink
    SW_FILE: 'service-worker.js',
    BACKUP_VERSION: 1
  };

  function resolveRoot(v) {
    if (v && v !== 'auto') return new URL(v, location.href).href;
    // 自动推导：以本文件所在目录为站点根
    var src = (document.currentScript && document.currentScript.src) || location.href;
    return new URL('.', src).href;
  }

  var root = resolveRoot(CFG.BASE);
  if (root.slice(-1) !== '/') root += '/';

  /** 把站点内相对路径解析为完整 URL；已是绝对/协议 URL 则原样返回 */
  function asset(rel) {
    if (rel == null) return root;
    var s = String(rel);
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(s)) return s;
    return new URL(s.replace(/^\.?\//, ''), root).href;
  }

  window.APP = {
    CONFIG: CFG,
    BASE: root,
    asset: asset,
    /** 站点内 fetch 统一走 base */
    fetch: function (rel, opts) { return fetch(asset(rel), opts); }
  };
})();
