/* 삼성SDI 상생협력 프로그램 — Service Worker
   네트워크 우선, 실패 시 캐시 fallback (오프라인 발표 대비).
   배포할 때마다 CACHE_NAME 버전을 올리면 이전 캐시가 정리된다. */
const CACHE_NAME = 'sdi-winwin-v1.4.61';
const CACHE_PREFIX = 'sdi-winwin-v';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME)
            .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});

