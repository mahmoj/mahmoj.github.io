/* ═══════════════════════════════════════════════════════════════
 * sw.js — Service Worker (Full Offline)
 * نسخه: v2.1.2
 * ─────────────────────────────────────────────────────────────
 * ⚠️ هر بار فایل اصلی (HTML/JS) تغییر کرد، VERSION را یکی بالا ببر
 * ═══════════════════════════════════════════════════════════════ */

const VERSION       = 'v2.1.3';
const STATIC_CACHE  = 'static-'  + VERSION;
const RUNTIME_CACHE = 'runtime-' + VERSION;
const CDN_CACHE     = 'cdn-'     + VERSION;

/* ═══ فایل‌های محلی (ضروری) ═══ */
const PRECACHE_LOCAL = [
  './',
  './index.html',
  './about.html',
  './tools.html',
  './blog.html',
  './portfolio.html',
  './quiz.html',
  './offline.html',
  './posts.js',
  './ptr.js',
  './manifest.json',
  './img/20261011_025918.ico'
];

/* ═══ کتابخانه‌های CDN ═══ */
const PRECACHE_CDN = [
  'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js',
  'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/webfonts/fa-solid-900.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/webfonts/fa-regular-400.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/webfonts/fa-brands-400.woff2',
  'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&family=Space+Grotesk:wght@400;500;600;700&family=Readex+Pro:wght@200..700&display=swap',
'https://raw.githubusercontent.com/MiladJoodi/FarsiUI/main/calendar/years/1405/holidays.json',
'https://raw.githubusercontent.com/MiladJoodi/FarsiUI/main/calendar/years/1405/events.json'

];

/* ═══ فایل‌های اختیاری ═══ */
const PRECACHE_OPTIONAL = [
  './audio/f4b6ed86-c45b-4c96-aa29-50a0ae687ab1.mp3',
  'https://developer.eitaa.com/eitaa-web-app.js'
];

/* ═══ هاست‌هایی که هرگز کش نمی‌شوند ═══ */
const NO_CACHE_HOSTS = [
  'api.kilo.ai',
  'text.pollinations.ai',
  'oai.endpoints.kepler.ai.cloud.ovh.net',
  'generativelanguage.googleapis.com'
];

/* ═══ CDNها ═══ */
const CDN_HOSTS = [
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'kit.fontawesome.com',
  'developer.eitaa.com'
];

/* ─────────── install ─────────── */
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);

    // ★ از cacheAddFresh استفاده می‌کنیم که HTTP cache را دور می‌زند
    await Promise.allSettled(
      PRECACHE_LOCAL.map(url => cacheAddFresh(cache, url))
    );

    await Promise.allSettled(
      PRECACHE_CDN.map(url => cacheAddSafeFresh(cache, url))
    );

    await Promise.allSettled(
      PRECACHE_OPTIONAL.map(url => cacheAddSafeFresh(cache, url))
    );

    await self.skipWaiting();
    console.log('[SW] Install complete — VERSION:', VERSION);
  })());
});

/* ─────────── activate ─────────── */
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const keep = [STATIC_CACHE, RUNTIME_CACHE, CDN_CACHE];
    await Promise.all(
      keys.filter(k => !keep.includes(k)).map(k => caches.delete(k))
    );
    await self.clients.claim();
    console.log('[SW] Activate complete — old caches cleared');
  })());
});

/* ─────────── message ─────────── */
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/* ─────────── fetch ─────────── */
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (!url.protocol.startsWith('http')) return;

  if (NO_CACHE_HOSTS.includes(url.hostname)) return;

  if (req.mode === 'navigate') {
    event.respondWith(handleNavigation(req));
    return;
  }

  if (url.hostname === 'raw.githubusercontent.com') {
    event.respondWith(networkFirst(req, RUNTIME_CACHE));
    return;
  }

  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(cacheFirst(req, CDN_CACHE));
    return;
  }

  if (url.origin === location.origin) {
    event.respondWith(cacheFirst(req, RUNTIME_CACHE));
    return;
  }
});

/* ─────────── helpers ─────────── */

async function handleNavigation(req) {
  try {
    // ★ با cache: 'reload' همیشه از شبکهٔ واقعی می‌خوانیم
    const res = await fetch(req, { cache: 'reload' });
    if (res && (res.ok || res.type === 'opaque')) {
      const clone = res.clone();
      caches.open(RUNTIME_CACHE).then(c => c.put(req, clone)).catch(() => {});
    }
    return res;
  } catch (err) {
    // آفلاین: اول runtime (تازه‌ترین)، بعد static
    const runtime = await caches.open(RUNTIME_CACHE).then(c => c.match(req)).catch(() => null);
    if (runtime) return runtime;

    const staticHit = await caches.open(STATIC_CACHE).then(c => c.match(req)).catch(() => null);
    if (staticHit) return staticHit;

    const anyCached = await caches.match(req);
    if (anyCached) return anyCached;

    // تلاش با URL بدون query (برای پست‌های وبلاگ)
    try {
      const cleanUrl = new URL(req.url);
      cleanUrl.search = '';
      const withoutQuery = await caches.match(cleanUrl.toString());
      if (withoutQuery) return withoutQuery;
    } catch (e) {}

    const offline = await caches.match('./offline.html');
    if (offline) return offline;

    const shell = await caches.match('./index.html');
    if (shell) return shell;

    return new Response(
      '<!doctype html><html dir="rtl"><meta charset="utf-8"><title>آفلاین</title>' +
      '<body style="font-family:Vazirmatn,sans-serif;background:#000d18;color:#f1f5f7;' +
      'display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:2rem">' +
      '<div><h1 style="color:#D9C200;font-size:2rem;margin-bottom:1rem">آفلاین هستید</h1>' +
      '<p style="color:#8b9ba6;margin-bottom:1rem">این صفحه در حافظه موجود نیست.</p>' +
      '<a href="./" style="display:inline-block;padding:.8rem 1.5rem;background:#D9C200;' +
      'color:#001830;border-radius:99px;text-decoration:none;font-weight:700">بازگشت به میزکار</a>' +
      '</div></body></html>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
    );
  }
}

async function cacheFirst(req, cacheName) {
  const cached = await caches.match(req);
  if (cached) {
    fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) {
        caches.open(cacheName).then(c => c.put(req, res)).catch(() => {});
      }
    }).catch(() => {});
    return cached;
  }
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      const clone = res.clone();
      caches.open(cacheName).then(c => c.put(req, clone)).catch(() => {});
    }
    return res;
  } catch (e) {
    return new Response('', { status: 503 });
  }
}

async function networkFirst(req, cacheName) {
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      const clone = res.clone();
      caches.open(cacheName).then(c => c.put(req, clone)).catch(() => {});
    }
    return res;
  } catch (e) {
    const cached = await caches.match(req);
    if (cached) return cached;
    return new Response('', { status: 503 });
  }
}

// ★ Fetch fresh برای فایل‌های هم‌مبدأ — HTTP cache را دور می‌زند
async function cacheAddFresh(cache, url) {
  try {
    const req = new Request(url, { cache: 'reload', credentials: 'omit' });
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      await cache.put(url, res);
      return true;
    }
  } catch (e) {
    console.warn('[SW] cacheAddFresh skip:', url, e.message);
  }
  return false;
}

// ★ Fetch fresh برای CDN — اول CORS، در صورت شکست no-cors
async function cacheAddSafeFresh(cache, url) {
  // تلاش اول: CORS
  try {
    const req = new Request(url, { cache: 'reload', mode: 'cors', credentials: 'omit' });
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      await cache.put(url, res);
      return true;
    }
  } catch (e) {}

  // تلاش دوم: no-cors
  try {
    const req = new Request(url, { cache: 'reload', mode: 'no-cors', credentials: 'omit' });
    const res = await fetch(req);
    await cache.put(url, res);
    return true;
  } catch (e) {
    console.warn('[SW] skip CDN:', url, e.message);
    return false;
  }
}
