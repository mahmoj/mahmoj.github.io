/* ═══════════════════════════════════════════════════════
 *  Service Worker — مهدی مجاهد
 *  نسخه رو هر بار که posts.js یا فایل‌های اصلی تغییر کرد
 *  باید عوض کنی (مثلاً v1.0.0 → v1.0.1)
 * ═══════════════════════════════════════════════════════ */

const VERSION = 'v2.0.0';
const STATIC_CACHE = 'static-' + VERSION;
const RUNTIME_CACHE = 'runtime-' + VERSION;

/* فایل‌های ضروری که در نصب اولیه کش می‌شن */
const PRECACHE = [
  './',
  './index.html',
  './about.html',
  './tools.html',
  './blog.html',
  './portfolio.html',
  './quiz.html',
  './posts.js',
  './offline.html',
  './manifest.json',
  './img/20261011_025918.ico'
];

/* ────────── نصب ────────── */
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => Promise.allSettled(
        PRECACHE.map(url =>
          cache.add(url).catch(err => console.warn('Precache skip:', url))
        )
      ))
      .then(() => self.skipWaiting())
  );
});

/* ────────── فعال‌سازی و پاک‌سازی نسخه‌های قدیمی ────────── */
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(k => k !== STATIC_CACHE && k !== RUNTIME_CACHE)
          .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* ────────── استراتژی fetch ────────── */
self.addEventListener('fetch', event => {
  const req = event.request;

  /* فقط GET و فقط http/https */
  if (req.method !== 'GET') return;
  if (!req.url.startsWith('http')) return;

  const url = new URL(req.url);
  const isHTML = req.headers.get('accept')?.includes('text/html');
  const isPosts = url.pathname.endsWith('/posts.js');

  /* ── HTML و posts.js → Network First (همیشه جدید، آفلاین از کش) ── */
  if (isHTML || isPosts){
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && (res.ok || res.type === 'opaque')){
            const clone = res.clone();
            caches.open(RUNTIME_CACHE).then(c => c.put(req, clone));
          }
          return res;
        })
        .catch(() => caches.match(req).then(cached =>
          cached || caches.match('./index.html')
        ))
    );
    return;
  }

  /* ── بقیه (تصاویر، CSS، فونت، صدا، JS های CDN) → Cache First ── */
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached){
        /* آپدیت پس‌زمینه (Stale-While-Revalidate) */
        fetch(req).then(res => {
          if (res && (res.ok || res.type === 'opaque')){
            caches.open(RUNTIME_CACHE).then(c => c.put(req, res));
          }
        }).catch(() => {});
        return cached;
      }
      return fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')){
          const clone = res.clone();
          caches.open(RUNTIME_CACHE).then(c => c.put(req, clone));
        }
        return res;
      }).catch(() => new Response('', { status: 503 }));
    })
  );
});


// ─── استراتژی کش کردن هوشمند کتابخانه‌های خارجی ───
const externalCDNs = [
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'unpkg.com'
];

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  
  // اگر درخواست مربوط به CDNهای معروف بود
  if (externalCDNs.includes(url.hostname)) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        // اگر در کش بود، همان را برگردان (آفلاین کار می‌کند)
        if (cachedResponse) return cachedResponse;
        
        // اگر نبود، از اینترنت بگیر و همزمان در کش ذخیره کن
        return fetch(event.request).then((networkResponse) => {
          return caches.open('external-libs-v1').then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        }).catch(() => {
          // اگر اینترنت نبود و در کش هم نبود، خطا برمی‌گرداند
          return new Response('آفلاین - کتابخانه در دسترس نیست', { status: 503 });
        });
      })
    );
  }
});
