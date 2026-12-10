/* ═══════════════════════════════════════════════════════════════
 * ptr.js — Pull-to-Refresh + Link beautifier + Simple Mode
 * نسخه: 3.0.0
 * ═══════════════════════════════════════════════════════════════ */

/* ─────────── 1) حالت ساده: کلاس + CSS را فوری اعمال کن ─────────── */
(function () {
    var isSimple = false;
    try { isSimple = localStorage.getItem('wb_simple_mode') === '1'; } catch (e) {}

    if (isSimple) {
        document.documentElement.classList.add('wb-simple');
    }

    // CSS فقط وقتی حالت ساده روشن باشد تزریق می‌شود
    if (!isSimple) return;

    var css = [
        'html.wb-simple{scroll-behavior:auto!important}',

        /* حذف تزئینات سنگین */
        'html.wb-simple .aurora,',
        'html.wb-simple #stars,',
        'html.wb-simple .grain,',
        'html.wb-simple .cursor-glow,',
        'html.wb-simple .wb-tool-card::before,',
        'html.wb-simple .wb-about-card::before,',
        'html.wb-simple .wb-about-card::after,',
        'html.wb-simple .wb-hero-card::before,',
        'html.wb-simple .wb-prayer-next::before,',
        'html.wb-simple .wb-about-ring{display:none!important}',

        /* توقف انیمیشن، ترنزیشن، بلور و سایه */
        'html.wb-simple *,',
        'html.wb-simple *::before,',
        'html.wb-simple *::after{animation:none!important;transition:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;filter:none!important;box-shadow:none!important;text-shadow:none!important}',

        /* نمایش بخش‌هایی که با fade-up مخفی بودند */
        'html.wb-simple .wb-section,',
        'html.wb-simple .wb-hero,',
        'html.wb-simple .wb-cta,',
        'html.wb-simple .wb-quote-section,',
        'html.wb-simple .wb-keys{opacity:1!important;transform:none!important}',

        /* پس‌زمینه‌های بلوردار → ساده */
        'html.wb-simple .header.scrolled,',
        'html.wb-simple .wb-hero-card,',
        'html.wb-simple .wb-prayer-card,',
        'html.wb-simple .wb-tool-card,',
        'html.wb-simple .wb-note,',
        'html.wb-simple .wb-ai,',
        'html.wb-simple .wb-settings-modal,',
        'html.wb-simple .icon-btn,',
        'html.wb-simple .burger,',
        'html.wb-simple .wb-fab,',
        'html.wb-simple .music-btn,',
        'html.wb-simple .about-close,',
        'html.wb-simple .nav,',
        'html.wb-simple .wb-quote{background:#001830!important}',

        /* متن سلام گرادیانی → طلایی ساده */
        'html.wb-simple .wb-greet-text,',
        'html.wb-simple .wb-greet-text *{background:none!important;-webkit-background-clip:initial!important;background-clip:initial!important;color:var(--gold,#D9C200)!important;-webkit-text-fill-color:var(--gold,#D9C200)!important}',

        /* بدون بلند شدن روی hover */
        'html.wb-simple .wb-tool-card:hover,',
        'html.wb-simple .icon-btn:hover,',
        'html.wb-simple .wb-fab:hover,',
        'html.wb-simple .music-btn:hover,',
        'html.wb-simple .wb-about-card:hover,',
        'html.wb-simple .wb-cta-btn:hover,',
        'html.wb-simple .burger:hover{transform:none!important}',

        /* چرخش آیکون ابزار حفظ شود */
        'html.wb-simple .wb-tool-card:hover .wb-tool-icon{transform:scale(1.1) rotate(-5deg)!important}'
    ].join('');

    var st = document.createElement('style');
    st.id = 'wb-simple-style';
    st.textContent = css;
    document.head.appendChild(st);
})();

/* ─────────── 2) Pull-to-Refresh (در حالت ساده غیرفعال) ─────────── */
(function () {
    if (document.documentElement.classList.contains('wb-simple')) return;

    document.documentElement.style.overscrollBehaviorY = 'contain';
    document.body.style.overscrollBehaviorY = 'contain';
    document.body.style.transition = 'margin-top 0.4s cubic-bezier(0.16, 1, 0.3, 1)';

    var style = document.createElement('style');
    style.innerHTML = `
        #custom-ptr-wrap {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(-30px) scale(0.7);
            display: flex;
            flex-direction: column;
            align-items: center;
            opacity: 0;
            transition: opacity 0.2s ease, transform 0.2s ease;
            z-index: 2147483647;
            pointer-events: none;
        }
        #ptr-circle {
            width: 36px; height: 36px; border-radius: 50%;
            background: rgba(0, 24, 48, 0.9);
            border: 1.5px solid rgba(255, 255, 255, 0.15);
            display: grid; place-items: center;
            box-shadow: 0 4px 15px rgba(0,0,0,0.4);
            transition: border-color 0.2s, background 0.2s;
        }
        #ptr-circle .icon-mask {
            width: 18px; height: 18px;
            background-color: #D9C200;
            -webkit-mask-image: url('img/20261011_025918.ico');
            mask-image: url('img/20261011_025918.ico');
            -webkit-mask-size: contain; mask-size: contain;
            -webkit-mask-position: center; mask-position: center;
            -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
        }
        #ptr-text {
            margin-top: 8px;
            color: #ffffff;
            font-family: "Vazirmatn", sans-serif;
            font-size: 0.68rem;
            font-weight: 700;
            text-align: center;
            text-shadow: 0 2px 6px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.7);
            transition: color 0.3s;
            white-space: nowrap;
        }
        #custom-ptr-wrap.pulling { opacity: 1; }
        #custom-ptr-wrap.ready #ptr-circle { border-color: #D9C200; background: rgba(217, 194, 0, 0.2); }
        #custom-ptr-wrap.ready #ptr-text { color: #D9C200; }
        #custom-ptr-wrap.refreshing .icon-mask { animation: ptr-spin 0.8s linear infinite; }
        @keyframes ptr-spin { 100% { transform: rotate(360deg); } }
    `;
    document.head.appendChild(style);

    var ptrWrap = document.createElement('div');
    ptrWrap.id = 'custom-ptr-wrap';
    ptrWrap.innerHTML = '<div id="ptr-circle"><div class="icon-mask"></div></div><div id="ptr-text">برای بروزرسانی بکشید</div>';
    document.body.appendChild(ptrWrap);

    var startY = 0, currentY = 0, isPulling = false, isReady = false;
    var threshold = 90, maxPull = 150;

    window.addEventListener('touchstart', function (e) {
        if (window.scrollY <= 0 && !document.body.classList.contains('lock')) {
            startY = e.touches[0].clientY;
            isPulling = true;
            isReady = false;
            document.body.style.transition = 'none';
        }
    }, { passive: true });

    window.addEventListener('touchmove', function (e) {
        if (!isPulling) return;
        currentY = e.touches[0].clientY;
        var distance = currentY - startY;
        if (distance < 0) {
            isPulling = false;
            document.body.style.marginTop = '0px';
            return;
        }
        if (distance > 5) {
            if (e.cancelable) e.preventDefault();
            ptrWrap.classList.add('pulling');
            var pullHeight = Math.pow(distance, 0.85);
            if (pullHeight > maxPull) pullHeight = maxPull;
            document.body.style.marginTop = pullHeight + 'px';
            var headerOffset = 70;
            var loaderY = Math.min(headerOffset + pullHeight * 0.3, pullHeight - 40);
            var scale = Math.min(1, distance / 60);
            ptrWrap.style.transform = 'translateX(-50%) translateY(' + loaderY + 'px) scale(' + scale + ')';
            if (distance > threshold && !isReady) {
                isReady = true;
                ptrWrap.classList.add('ready');
                ptrWrap.querySelector('#ptr-text').textContent = 'رها کنید تا بروزرسانی شود';
                if (navigator.vibrate) navigator.vibrate(30);
            } else if (distance <= threshold && isReady) {
                isReady = false;
                ptrWrap.classList.remove('ready');
                ptrWrap.querySelector('#ptr-text').textContent = 'برای بروزرسانی بکشید';
            }
        }
    }, { passive: false });

    window.addEventListener('touchend', function () {
        if (!isPulling) return;
        isPulling = false;
        document.body.style.transition = 'margin-top 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        ptrWrap.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        if (isReady) {
            ptrWrap.classList.add('refreshing');
            ptrWrap.querySelector('#ptr-text').textContent = 'در حال بروزرسانی...';
            document.body.style.marginTop = threshold + 'px';
            var headerOffset = 70;
            var loaderY = Math.min(headerOffset + threshold * 0.3, threshold - 40);
            ptrWrap.style.transform = 'translateX(-50%) translateY(' + loaderY + 'px) scale(1)';
            setTimeout(function () { window.location.reload(); }, 700);
        } else {
            document.body.style.marginTop = '0px';
            ptrWrap.style.transform = 'translateX(-50%) translateY(-30px) scale(0.7)';
            ptrWrap.style.opacity = '0';
            setTimeout(function () { ptrWrap.classList.remove('pulling', 'ready'); }, 400);
        }
        startY = 0;
        currentY = 0;
    });
})();

/* ─────────── 3) حذف .html از لینک‌ها (بدون تکرار # یا ?id=) ─────────── */
document.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (!link) return;

    var rawHref = link.getAttribute('href');
    if (!rawHref || rawHref.indexOf('.html') === -1) return;

    // رد کردن لینک‌های غیرمرتبط
    if (/^(mailto:|tel:|javascript:)/i.test(rawHref)) return;
    if (/^#/.test(rawHref)) return;
    if (/^(https?:)?\/\//i.test(rawHref)) {
        try {
            if (new URL(rawHref, location.href).hostname !== location.hostname) return;
        } catch (err) { return; }
    }
    if (link.target === '_blank' || link.hasAttribute('download')) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;

    e.preventDefault();
    try {
        var u = new URL(rawHref, location.href);
        // .html از انتهای pathname حذف می‌شود (فقط یک بار)
        var path = u.pathname.replace(/\.html$/i, '').replace(/\/index$/i, '/');
        if (!path) path = '/';
        // search و hash هر کدام فقط یک بار اضافه می‌شوند
        window.location.href = path + u.search + u.hash;
    } catch (err) {
        // fallback ساده
        window.location.href = rawHref.replace(/\.html/i, '');
    }
});
