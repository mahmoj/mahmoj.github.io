/* ═══════════════════════════════════════════════════════════════
 * ptr.js — Pull-to-Refresh + Link beautifier + Simple Mode
 * نسخه: 3.2.0 (JS-enforced Simple Mode)
 * ═══════════════════════════════════════════════════════════════ */

/* ─────────── 1) حالت ساده: CSS + JS ─────────── */
(function () {
    var isSimple = false;
    try { isSimple = localStorage.getItem('wb_simple_mode') === '1'; } catch (e) {}
    if (isSimple) document.documentElement.classList.add('wb-simple');
    if (!isSimple) return;

    /* ─────────────── Part 1: CSS ─────────────── */
    var cssParts = [
        /* متغیرها */
        'html.wb-simple{',
            '--panel:#0d1f33;',
            '--panel2:#051525;',
            '--panel-2:#051525;',
            '--stroke:rgba(217,194,0,0.28);',
            '--soft:rgba(217,194,0,0.15);',
            'scroll-behavior:auto!important;',
        '}',

        /* حذف تزئینات سنگین */
        'html.wb-simple .aurora,',
        'html.wb-simple .au,',
        'html.wb-simple #stars,',
        'html.wb-simple .bg,',
        'html.wb-simple .grain,',
        'html.wb-simple .cursor-glow,',
        'html.wb-simple .wb-tool-card::before,',
        'html.wb-simple .wb-about-card::before,',
        'html.wb-simple .wb-about-card::after,',
        'html.wb-simple .wb-hero-card::before,',
        'html.wb-simple .wb-prayer-next::before,',
        'html.wb-simple .wb-about-ring{display:none!important}',

        /* توقف همه انیمیشن/ترنزیشن/بلور/سایه */
        'html.wb-simple *,',
        'html.wb-simple *::before,',
        'html.wb-simple *::after{',
            'animation:none!important;',
            'transition:none!important;',
            'backdrop-filter:none!important;',
            '-webkit-backdrop-filter:none!important;',
            'filter:none!important;',
            'box-shadow:none!important;',
            'text-shadow:none!important;',
        '}',

        /* نجات کارت‌هایی که با opacity:0 شروع می‌شوند */
        'html.wb-simple .card,',
        'html.wb-simple .tool-card,',
        'html.wb-simple .post-card,',
        'html.wb-simple [class*="tool-card"],',
        'html.wb-simple [class*="toolcard"],',
        'html.wb-simple .wb-section,',
        'html.wb-simple .wb-hero,',
        'html.wb-simple .wb-cta,',
        'html.wb-simple .wb-quote-section,',
        'html.wb-simple .wb-keys,',
        'html.wb-simple .quiz-cta,',
        'html.wb-simple .wb-tool-card,',
        'html.wb-simple .wb-post{',
            'opacity:1!important;',
            'transform:none!important;',
            'animation:none!important;',
        '}',

        /* پس‌زمینه‌های جامد */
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
        'html.wb-simple .wb-quote,',
        'html.wb-simple .card,',
        'html.wb-simple .mbtn,',
        'html.wb-simple .back,',
        'html.wb-simple .filter,',
        'html.wb-simple .toolbar-sticky,',
        'html.wb-simple .mbox,',
        'html.wb-simple header{background:#0d1f33!important}',

        /* دکمه AI — طلایی */
        'html.wb-simple .wb-fab-ai{',
            'background:#D9C200!important;',
            'background-color:#D9C200!important;',
            'border-color:#D9C200!important;',
        '}',
        'html.wb-simple .wb-fab-ai i{',
            'color:#001830!important;',
            '-webkit-text-fill-color:#001830!important;',
        '}',

        /* آیکون کارت‌های ابزار در tools */
        'html.wb-simple .cicon{',
            'background:linear-gradient(140deg,#D9C200,#8a7a00)!important;',
            'color:#001830!important;',
        '}',
        'html.wb-simple .cicon i{',
            'color:#001830!important;',
            '-webkit-text-fill-color:#001830!important;',
        '}',

        /* بدون بلند شدن روی hover */
        'html.wb-simple .wb-tool-card:hover,',
        'html.wb-simple .card:hover,',
        'html.wb-simple .icon-btn:hover,',
        'html.wb-simple .wb-fab:hover,',
        'html.wb-simple .music-btn:hover,',
        'html.wb-simple .wb-about-card:hover,',
        'html.wb-simple .wb-cta-btn:hover,',
        'html.wb-simple .burger:hover,',
        'html.wb-simple .filter:hover{transform:none!important}',

        /* متن گرادیانی → طلایی ساده */
        'html.wb-simple .wb-greet-text,',
        'html.wb-simple .wb-greet-text *,',
        'html.wb-simple h1 em{',
            'background:none!important;',
            '-webkit-background-clip:initial!important;',
            'background-clip:initial!important;',
            'color:#D9C200!important;',
            '-webkit-text-fill-color:#D9C200!important;',
        '}'
    ];

    var style = document.createElement('style');
    style.id = 'wb-simple-style';
    style.textContent = cssParts.join('');
    document.head.appendChild(style);

    /* ─────────────── Part 2: JS Enforcement ─────────────── */

    /* نجات کارت‌های نامرئی با inline style */
    function patchCards() {
        var sels = [
            '.card',
            '.tool-card',
            '.post-card',
            '.wb-tool-card',
            '.wb-post',
            '[class*="tool-card"]',
            '[class*="toolcard"]'
        ];
        var nodes = document.querySelectorAll(sels.join(','));
        for (var i = 0; i < nodes.length; i++) {
            var el = nodes[i];
            el.style.setProperty('opacity', '1', 'important');
            el.style.setProperty('transform', 'none', 'important');
            el.style.setProperty('animation', 'none', 'important');
        }
    }

    /* رنگ‌آمیزی قطعی دکمه AI با inline style */
    function patchAiButton() {
        var btn = document.querySelector('.wb-fab-ai');
        if (!btn) return;
        btn.style.setProperty('background', '#D9C200', 'important');
        btn.style.setProperty('background-color', '#D9C200', 'important');
        btn.style.setProperty('color', '#001830', 'important');
        btn.style.setProperty('border-color', '#D9C200', 'important');

        var icons = btn.querySelectorAll('i, svg, svg *');
        for (var i = 0; i < icons.length; i++) {
            icons[i].style.setProperty('color', '#001830', 'important');
            icons[i].style.setProperty('-webkit-text-fill-color', '#001830', 'important');
        }
    }

    function runAll() {
        patchCards();
        patchAiButton();
    }

    /* اجرا در DOMContentLoaded */
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', runAll);
    } else {
        runAll();
    }

    /* چند بار دیگر برای کارت‌های دینامیک */
    setTimeout(runAll, 50);
    setTimeout(runAll, 300);
    setTimeout(runAll, 800);
    setTimeout(runAll, 1500);
    setTimeout(runAll, 3000);

    /* MutationObserver برای کارت‌های جدید (۱۰ ثانیه) */
    try {
        var observer = new MutationObserver(function () {
            patchCards();
        });
        var target = document.body || document.documentElement;
        if (target) {
            observer.observe(target, { childList: true, subtree: true });
            setTimeout(function () { observer.disconnect(); }, 10000);
        }
    } catch (e) {}
})();

/* ─────────── 2) Pull-to-Refresh ─────────── */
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

/* ─────────── 3) حذف .html از لینک‌ها ─────────── */
document.addEventListener('click', function (e) {
    var link = e.target.closest('a');
    if (!link) return;

    var rawHref = link.getAttribute('href');
    if (!rawHref || rawHref.indexOf('.html') === -1) return;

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
        var path = u.pathname.replace(/\.html$/i, '').replace(/\/index$/i, '/');
        if (!path) path = '/';
        window.location.href = path + u.search + u.hash;
    } catch (err) {
        window.location.href = rawHref.replace(/\.html/i, '');
    }
});
