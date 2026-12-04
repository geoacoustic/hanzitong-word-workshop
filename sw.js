/* ============================================================
 * 兼容占位：v1～v4 老用户浏览器里注册的是 sw.js。
 * 本文件只做一件事：让旧 SW 平滑让位给新的 service-worker.js。
 * 页面 <head> 已注册 service-worker.js（同一 scope 会直接接管），
 * 本文件同时清理旧缓存并注销自身，避免离线时更新检查报错。
 * 部署一两个版本后（确认无老用户）可安全删除本文件。
 * ============================================================ */
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => /^htww-v/.test(k)).map((k) => caches.delete(k)));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try { await self.clients.claim(); } catch (err) {}
  })());
});
// 兜底：若本 SW 仍短暂控制页面，全部直连网络，不缓存、不报错
self.addEventListener('fetch', () => {});
