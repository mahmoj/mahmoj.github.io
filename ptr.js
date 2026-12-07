(function() {
    // غیرفعال کردن رفرش پیش‌فرض مرورگر
    document.documentElement.style.overscrollBehaviorY = 'contain';
    document.body.style.overscrollBehaviorY = 'contain';
    
    // آماده‌سازی صفحه اصلی (بدنه) برای حرکت و قرار گرفتن روی لودر
    document.body.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    document.body.style.willChange = 'transform';
    document.body.style.position = 'relative';
    document.body.style.zIndex = '10';
    document.body.style.backgroundColor = 'var(--bg)'; // رنگ پس‌زمینه اصلی سایت روی بدنه

    // تزریق استایل‌های اختصاصی
    const style = document.createElement('style');
    style.innerHTML = `
        /* فضای پشت صفحه (لایه زیرین) */
        #ptr-bg-layer {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: #00050a; /* کمی تیره‌تر از پس‌زمینه اصلی برای ایجاد عمق */
            z-index: 1; /* زیر بدنه اصلی (که z-index 10 دارد) */
            display: flex;
            justify-content: center;
            pointer-events: none;
            overflow: hidden;
        }

        /* کانتینر لودر */
        #custom-ptr-wrap {
            position: absolute;
            top: 30px; /* فاصله از بالای صفحه */
            display: flex;
            flex-direction: column;
            align-items: center;
            opacity: 0;
            transform: translateY(-20px) scale(0.8);
            transition: opacity 0.2s ease, transform 0.2s ease;
        }

        /* دایره لودر */
        #ptr-circle {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            background: rgba(0, 24, 48, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.1);
            display: grid;
            place-items: center;
            box-shadow: 0 4px 15px rgba(0,0,0,0.4);
        }

        /* آیکون با روش ماسک (تضمینی برای رنگ زرد) */
        #ptr-circle .icon-mask {
            width: 20px;
            height: 20px;
            background-color: #D9C200; /* رنگ زرد سایت */
            -webkit-mask: url('img/20261011_025918.ico') no-repeat center / contain;
            mask: url('img/20261011_025918.ico') no-repeat center / contain;
            transition: transform 0.1s linear;
        }

        /* متن راهنما */
        #ptr-text {
            margin-top: 12px;
            color: #8b9ba6;
            font-family: "Vazirmatn", sans-serif;
            font-size: 0.7rem;
            font-weight: 700;
            text-align: center;
            transition: color 0.3s ease;
        }
        
        /* حالت‌های کشیدن */
        #custom-ptr-wrap.pulling { opacity: 1; transform: translateY(0) scale(1); }
        #custom-ptr-wrap.ready #ptr-circle { border-color: #D9C200; background: rgba(217, 194, 0, 0.15); }
        #custom-ptr-wrap.ready #ptr-text { color: #D9C200; }
        
        /* انیمیشن چرخش موقع رفرش */
        #custom-ptr-wrap.refreshing .icon-mask {
            animation: ptr-spin 0.8s linear infinite;
        }
        @keyframes ptr-spin {
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    // ساخت لایه پشت و المان‌های لودر
    const bgLayer = document.createElement('div');
    bgLayer.id = 'ptr-bg-layer';
    
    const ptrWrap = document.createElement('div');
    ptrWrap.id = 'custom-ptr-wrap';
    ptrWrap.innerHTML = `
        <div id="ptr-circle"><div class="icon-mask"></div></div>
        <div id="ptr-text">برای بروزرسانی بکشید</div>
    `;
    
    bgLayer.appendChild(ptrWrap);
    document.body.appendChild(bgLayer);

    let startY = 0;
    let currentY = 0;
    let isPulling = false;
    let isReady = false;
    const threshold = 90; // کشش لازم برای رفرش
    const maxPull = 150; // حداکثر کشش مجاز

    // شروع لمس
    window.addEventListener('touchstart', (e) => {
        if (window.scrollY <= 0 && !document.body.classList.contains('lock')) {
            startY = e.touches[0].clientY;
            isPulling = true;
            isReady = false;
            // حذف transition برای اینکه کشیدن انگشت فوری و دقیق باشد
            document.body.style.transition = 'none';
        }
    }, { passive: true });

    // حرکت انگشت
    window.addEventListener('touchmove', (e) => {
        if (!isPulling) return;
        
        currentY = e.touches[0].clientY;
        let distance = currentY - startY;

        if (distance < 0) {
            isPulling = false;
            document.body.style.transform = 'translate3d(0,0,0)';
            return;
        }

        if (distance > 5) {
            if (e.cancelable) e.preventDefault(); // جلوگیری از رفتار پیش‌فرض مرورگر
            
            ptrWrap.classList.add('pulling');
            
            // فرمول ایجاد مقاومت (کشش سخت‌تر می‌شود)
            let pullHeight = Math.pow(distance, 0.85); 
            if (pullHeight > maxPull) pullHeight = maxPull;
            
            // ۱. حرکت دادن کل صفحه به پایین (بدنه سایت)
            document.body.style.transform = `translate3d(0, ${pullHeight}px, 0)`;

            // ۲. حرکت دادن لودر با تاخیر (حس پارالاکس - حرکت با سرعت کمتر)
            // وقتی صفحه ۱۰۰ پیکسل پایین می‌آید، لودر فقط ۵۰ پیکسل پایین می‌آید
            let loaderTranslate = pullHeight * 0.5;
            ptrWrap.style.transform = `translateY(${loaderTranslate}px) scale(${Math.min(1, distance / 50)})`;

            // چرخش ملایم آیکون حین کشیدن
            let rotation = distance * 2;
            ptrWrap.querySelector('.icon-mask').style.transform = `rotate(${rotation}deg)`;

            // بررسی رسیدن به آستانه
            if (distance > threshold && !isReady) {
                isReady = true;
                ptrWrap.classList.add('ready');
                ptrWrap.querySelector('#ptr-text').textContent = 'رها کنید تا بروزرسانی شود';
                if (navigator.vibrate) navigator.vibrate(30); // لرزش ظریف
            } else if (distance <= threshold && isReady) {
                isReady = false;
                ptrWrap.classList.remove('ready');
                ptrWrap.querySelector('#ptr-text').textContent = 'برای بروزرسانی بکشید';
            }
        }
    }, { passive: false });

    // رها کردن انگشت
    window.addEventListener('touchend', () => {
        if (!isPulling) return;
        isPulling = false;
        
        // بازگرداندن transition برای انیمیشن نرم و فنری
        document.body.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        ptrWrap.style.transition = 'transform 0.4s ease, opacity 0.4s ease';

        if (isReady) {
            // حالت رفرش
            ptrWrap.classList.add('refreshing');
            ptrWrap.querySelector('#ptr-text').textContent = 'در حال بروزرسانی...';
            
            // نگه داشتن صفحه در حالت پایین و لودر در مرکز
            document.body.style.transform = `translate3d(0, ${threshold}px, 0)`;
            ptrWrap.style.transform = `translateY(${threshold * 0.5}px) scale(1)`;

            setTimeout(() => {
                window.location.reload();
            }, 700);
        } else {
            // بازگشت به حالت اولیه
            document.body.style.transform = 'translate3d(0, 0, 0)';
            ptrWrap.style.transform = 'translateY(-20px) scale(0.8)';
            ptrWrap.style.opacity = '0';
            
            setTimeout(() => {
                ptrWrap.classList.remove('pulling', 'ready');
                ptrWrap.querySelector('.icon-mask').style.transform = 'rotate(0deg)';
            }, 400);
        }
        
        startY = 0;
        currentY = 0;
    });
})();
