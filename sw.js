/* ═══════════════════════════════════════════════════════════════
 * sw.js — Service Worker (Full Offline)
 * نسخه: v2.1.0
 * ─────────────────────────────────────────────────────────────
 * ⚠️ هر بار فایل اصلی (HTML/JS) تغییر کرد، VERSION را یکی بالا ببر
 * ═══════════════════════════════════════════════════════════════ */

const VERSION       = 'v2.1.1';
const STATIC_CACHE  = 'static-'  + VERSION;
const RUNTIME_CACHE = 'runtime-' + VERSION;
const CDN_CACHE     = 'cdn-'     + VERSION;

/* ═══ ۱) فایل‌های محلی (ضروری — همیشه کش می‌شوند) ═══ */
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

/* ═══ ۲) کتابخانه‌های CDN (ضروری) ═══ */
const PRECACHE_CDN = [
  // QR Code + html2canvas (ابزارهای tools.html)
  'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js',
  'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',

  // Font Awesome (CSS + فونت‌های اصلی)
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/webfonts/fa-solid-900.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/webfonts/fa-regular-400.woff2',
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/webfonts/fa-brands-400.woff2',

  // Google Fonts CSS
  'https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100..900&family=Space+Grotesk:wght@400;500;600;700&family=Readex+Pro:wght@200..700&display=swap'
];

/* ═══ ۳) فایل‌های اختیاری (بزرگ یا کم‌مصرف — نبودشان خطا نمی‌دهد) ═══ */
const PRECACHE_OPTIONAL = [
  './audio/f4b6ed86-c45b-4c96-aa29-50a0ae687ab1.mp3',
  'https://developer.eitaa.com/eitaa-web-app.js'
];

/* ═══ ۴) هاست‌هایی که هرگز کش نمی‌شوند (APIهای زنده) ═══ */
const NO_CACHE_HOSTS = [
  'api.kilo.ai',
  'text.pollinations.ai',
  'oai.endpoints.kepler.ai.cloud.ovh.net',
  'generativelanguage.googleapis.com'
];

/* ═══ ۵) CDNهایی که همیشه cache-first هستند ═══ */
const CDN_HOSTS = [
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'kit.fontawesome.com',
  'developer.eitaa.com'
];

/* ─────────── نصب ─────────── */
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(STATIC_CACHE);

    // فایل‌های محلی
    await Promise.allSettled(
      PRECACHE_LOCAL.map(url =>
        cache.add(url).catch(err => console.warn('[SW] skip local:', url, err.message))
      )
    );

    // فایل‌های CDN (با fallback به no-cors)
    await Promise.allSettled(
      PRECACHE_CDN.map(url => cacheAddSafe(cache, url))
    );

    // فایل‌های اختیاری
    await Promise.allSettled(
      PRECACHE_OPTIONAL.map(url => cacheAddSafe(cache, url))
    );

    await self.skipWaiting();
    console.log('[SW] Install complete — VERSION:', VERSION);
  })());
});

/* ─────────── فعال‌سازی ─────────── */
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

/* ─────────── پیام از صفحه (برای آپدیت دستی) ─────────── */
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

/* ─────────── استراتژی fetch ─────────── */
self.addEventListener('fetch', event => {
  const req = event.request;

  // فقط GET
  if (req.method !== 'GET') return;

  // فقط http/https
  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (!url.protocol.startsWith('http')) return;

  // APIهای زنده → هرگز کش نکن
  if (NO_CACHE_HOSTS.includes(url.hostname)) return;

  // ناوبری (HTML) → Network-First با fallback به کش
  if (req.mode === 'navigate') {
    event.respondWith(handleNavigation(req));
    return;
  }

  // raw.githubusercontent.com → Network-First (داده‌های اوقات شرعی)
  if (url.hostname === 'raw.githubusercontent.com') {
    event.respondWith(networkFirst(req, RUNTIME_CACHE));
    return;
  }

  // CDNها → Cache-First
  if (CDN_HOSTS.includes(url.hostname)) {
    event.respondWith(cacheFirst(req, CDN_CACHE));
    return;
  }

  // هم‌مبدأ (تصاویر، CSS، JS، صدا) → Cache-First
  if (url.origin === location.origin) {
    event.respondWith(cacheFirst(req, RUNTIME_CACHE));
    return;
  }

  // بقیه‌ی خارجی‌ها → رفتار پیش‌فرض (شبکه)
});

/* ─────────── هلپرها ─────────── */

// ناوبری: شبکه اول، در صورت شکست کش، در آخر offline.html
async function handleNavigation(req) {
  try {
    const res = await fetch(req);
    if (res && (res.ok || res.type === 'opaque')) {
      const clone = res.clone();
      caches.open(RUNTIME_CACHE).then(c => c.put(req, clone)).catch(() => {});
    }
    return res;
  } catch (err) {
    // آفلاین: ابتدا همان صفحه، سپس offline.html، سپس index.html
    const cached = await caches.match(req);
    if (cached) return cached;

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

// Cache-First با به‌روزرسانی پس‌زمینه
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

// Network-First با fallback به کش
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

// ذخیره‌ی ایمن: اول CORS، در صورت شکست no-cors (برای پاسخ‌های opaque)
async function cacheAddSafe(cache, url) {
  // تلاش اول: CORS
  try {
    const res = await fetch(url, { mode: 'cors', credentials: 'omit' });
    if (res.ok) {
      await cache.put(url, res.clone());
      return true;
    }
  } catch (e) { /* noop */ }

  // تلاش دوم: no-cors (پاسخ opaque — قابل استفاده در cache)
  try {
    const res = await fetch(url, { mode: 'no-cors', credentials: 'omit' });
    await cache.put(url, res.clone());
    return true;
  } catch (e) {
    console.warn('[SW] skip CDN:', url, e.message);
    return false;
  }
}
