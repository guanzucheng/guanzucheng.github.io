/* 豫膳煌小账本 · 极简 Service Worker
   仅用于满足安卓「添加到主屏幕 / 安装应用」的条件，不缓存任何文件，
   避免旧版本被缓存住；所有请求直接走网络。 */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){ /* 不拦截，交给浏览器正常请求 */ });
