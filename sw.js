/* ============================================================================
   몽글몽글 힐링 펫 — Service Worker
   전략
     · 설치 시: 앱 셸(App Shell) 주요 파일 미리 캐시 (오프라인 실행)
     · HTML(네비게이션): 네트워크 우선 → 실패하면 캐시된 index.html
     · 나머지 정적 자산: 캐시 우선 + 뒤에서 조용히 갱신(stale-while-revalidate)
   캐시 버전을 올리면 이전 캐시는 activate 단계에서 자동 삭제됩니다.
   ========================================================================== */
'use strict';

const CACHE_VERSION = 'v1.0.9';
const CACHE_NAME = 'healing-pet-' + CACHE_VERSION;

/* 오프라인 첫 실행에 꼭 필요한 파일들 (없는 파일이 하나 있어도 설치는 계속) */
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './privacy.html',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon.ico'
];

/* ---------------------------------------------------- install */
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(PRECACHE_URLS.map(async (url) => {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res && (res.ok || res.type === 'opaque')) await cache.put(url, res);
      } catch (err) {
        /* 개별 파일 실패는 설치를 막지 않는다 */
      }
    }));
    await self.skipWaiting();
  })());
});

/* ---------------------------------------------------- activate */
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => {
      if (key.startsWith('healing-pet-') && key !== CACHE_NAME) return caches.delete(key);
      return undefined;
    }));
    if (self.registration.navigationPreload) {
      try { await self.registration.navigationPreload.disable(); } catch (e) {}
    }
    await self.clients.claim();
  })());
});

/* ---------------------------------------------------- fetch */
self.addEventListener('fetch', (event) => {
  const req = event.request;

  /* GET 이외(향후 결제·광고 등)와 교차 출처 요청은 그대로 네트워크로 */
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  /* 페이지 이동: 네트워크 우선, 오프라인이면 캐시된 앱 셸 */
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req, {cache:'no-store'});
        if (!fresh.ok) return fresh;
        const cache = await caches.open(CACHE_NAME);
        cache.put('./index.html', fresh.clone()).catch(() => {});
        return fresh;
      } catch (err) {
        const cache = await caches.open(CACHE_NAME);
        return (await cache.match('./index.html')) ||
               (await cache.match('./')) ||
               new Response('<h1>오프라인</h1><p>한 번 접속한 뒤에는 오프라인에서도 실행됩니다.</p>',
                 { headers: { 'Content-Type': 'text/html; charset=utf-8' }, status: 200 });
      }
    })());
    return;
  }

  /* 정적 자산: 캐시 우선 + 백그라운드 갱신 */
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: false });
    const network = fetch(req).then((res) => {
      if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
      return res;
    }).catch(() => null);
    return cached || (await network) || Response.error();
  })());
});

/* ---------------------------------------------------- message (수동 갱신) */
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});
