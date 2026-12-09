/* ============================================================
 * 韩梓桐的单词学习工坊 · Service Worker
 * base 由页面注册时通过 ?base= 传入（来自 config.js 单一入口），
 * 未传则回退到 self.registration.scope，天然适配任意子目录。
 * 缓存分三层：
 *   CORE  预缓存核心静态资源 + 词条数据(JS常量) + 游戏/画面资源
 *   RUNTIME 运行时缓存同源动态内容（stale-while-revalidate）
 *   OFFLINE 导航请求断网回退到首页
 * ============================================================ */
const VERSION = 'htww-pwa-v8';
const CORE = VERSION + '-core';
const RUNTIME = VERSION + '-runtime';

function getBase() {
  try {
    const q = new URL(self.location.href).searchParams.get('base');
    if (q) return q.endsWith('/') ? q : q + '/';
  } catch (e) {}
  return new URL('./', self.registration.scope).href;
}
const BASE = getBase();
const U = (rel) => new URL(String(rel).replace(/^\.?\//, ''), BASE).href;

// 核心静态资源：页面 + 配置 + 样式 + 全部脚本(含词条数据) + 图标 + 宠物图
const CORE_ASSETS = [
  './', './index.html', './config.js', './manifest.json', './css/style.css',
  './js/data.js', './js/data-extra.js', './js/visuals.js', './js/db.js',
  './js/weekly.js', './js/graph.js', './js/games.js', './js/vendor/three.min.js', './js/pet3d.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png',
  './images/pets/cat.jpg', './images/pets/panda.jpg',
  './images/pets/dino.jpg', './images/pets/dragon.jpg',
  './images/pets/CREDITS.txt'
].map(U);
const OFFLINE_URL = U('./index.html');

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const cache = await caches.open(CORE);
    // 逐个添加并容错：单个资源 404 不影响整体安装
    await Promise.all(CORE_ASSETS.map((url) =>
      cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((k) => k !== CORE && k !== RUNTIME)
      .map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  // 只接管同源 http(s) 请求
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin !== self.location.origin) return;
  // SW 脚本自身的更新请求直连网络，避免被旧缓存卡住
  if (url.pathname.endsWith('service-worker.js')) return;

  if (req.mode === 'navigate') {
    // 导航：网络优先，断网回退首页（保证离线刷新能打开）
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res && res.ok) {
          const c = await caches.open(RUNTIME);
          c.put(req, res.clone()).catch(() => {});
        }
        return res;
      } catch (err) {
        const cached = await caches.match(req);
        if (cached) return cached;
        const offline = await caches.match(OFFLINE_URL);
        if (offline) return offline;
        return new Response('离线了，请联网后再试一次 🌸', {
          status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      }
    })());
    return;
  }

  // 静态/动态资源：缓存优先 + 后台更新（stale-while-revalidate）
  e.respondWith((async () => {
    const cache = await caches.open(RUNTIME);
    const cached = await cache.match(req);
    const network = fetch(req).then((res) => {
      if (res && res.ok && res.type === 'basic') {
        cache.put(req, res.clone()).catch(() => {});
      }
      return res;
    }).catch(() => null);
    if (cached) return cached;
    const res = await network;
    if (res) return res;
    const core = await caches.match(req, { cacheName: CORE });
    if (core) return core;
    if (req.destination === 'image') return new Response('', { status: 404 });
    return new Response('', { status: 504 });
  })());
});
