(function() {
    // غیرفعال کردن رفرش پیش‌فرض مرورگر
    document.documentElement.style.overscrollBehaviorY = 'contain';
    document.body.style.overscrollBehaviorY = 'contain';
    
    // آماده‌سازی صفحه برای حرکت (Transition برای بازگشت نرم)
    document.body.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
    document.body.style.willChange = 'transform';

    // تزریق استایل‌های اختصاصی
    const style = document.createElement('style');
    style.innerHTML = `
        #custom-ptr-wrap {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100px;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            padding-top: 25px;
            z-index: 99999;
            pointer-events: none;
            opacity: 0;
        }
        #ptr-circle {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: rgba(0, 24, 48, 0.9);
            border: 1.5px solid rgba(255, 255, 255, 0.15);
            display: grid;
            place-items: center;
            transform: scale(0.1);
            transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }
        #ptr-circle img {
            width: 18px;
            height: 18px;
            object-fit: contain;
            /* فیلتر برای زرد کردن آیکون (در صورت نیاز) */
            filter: invert(83%) sepia(84%) saturate(1600%) hue-rotate(5deg) brightness(105%) contrast(95%);
        }
        #ptr-text {
            position: absolute;
            top: 70px;
            color: #8b9ba6;
            font-family: "Vazirmatn", sans-serif;
            font-size: 0.65rem;
            font-weight: 700;
            opacity: 0;
            transition: opacity 0.2s ease, color 0.2s ease;
            white-space: nowrap;
        }
        
        /* حالت‌های کشیدن */
        #custom-ptr-wrap.pulling #ptr-text { opacity: 1; }
        #custom-ptr-wrap.ready #ptr-circle { 
            border-color: #D9C200; 
            background: rgba(217, 194, 0, 0.1);
        }
        #custom-ptr-wrap.ready #ptr-text { 
            color: #D9C200; 
        }
        
        /* انیمیشن چرخش موقع رفرش */
        #custom-ptr-wrap.refreshing #ptr-circle img {
            animation: ptr-spin 0.8s linear infinite;
        }
        @keyframes ptr-spin {
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    // ساخت المان‌های HTML
    const ptrWrap = document.createElement('div');
    ptrWrap.id = 'custom-ptr-wrap';
    ptrWrap.innerHTML = `
        <div id="ptr-circle"><img src="img/20261011_025918.ico" alt="loading"></div>
        <div id="ptr-text">برای بروزرسانی بکشید</div>
    `;
    document.body.appendChild(ptrWrap);

    let startY = 0;
    let currentY = 0;
    let isPulling = false;
    let isReady = false;
    const threshold = 90; // کشش لازم برای رفرش

    // شروع لمس
    window.addEventListener('touchstart', (e) => {
        if (window.scrollY <= 0 && !document.body.classList.contains('lock')) {
            startY = e.touches[0].clientY;
            isPulling = true;
            isReady = false;
            // حذف transition برای اینکه کشیدن انگشت فوری و بدون تاخیر باشد
            document.body.style.transition = 'none';
            ptrWrap.style.transition = 'none';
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
            
            ptrWrap.style.opacity = '1';
            ptrWrap.classList.add('pulling');
            
            // فرمول ایجاد مقاومت (کشش سخت‌تر می‌شود)
            let pullHeight = Math.pow(distance, 0.85); 
            
            // حرکت دادن کل صفحه به پایین
            document.body.style.transform = `translate3d(0, ${pullHeight}px, 0)`;

            // بزرگ شدن دایره (از 0.1 تا 1)
            let scale = Math.min(1, distance / threshold);
            document.getElementById('ptr-circle').style.transform = `scale(${scale})`;
            // چرخش ملایم آیکون حین کشیدن
            document.querySelector('#ptr-circle img').style.transform = `rotate(${distance * 1.5}deg)`;

            // بررسی رسیدن به آستانه
            if (distance > threshold && !isReady) {
                isReady = true;
                ptrWrap.classList.add('ready');
                ptrWrap.querySelector('#ptr-text').textContent = 'رها کنید تا رفرش شود';
                // لرزش بسیار ظریف گوشی (در صورت پشتیبانی)
                if (navigator.vibrate) navigator.vibrate(40);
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
        
        // بازگرداندن transition برای انیمیشن نرم
        document.body.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        ptrWrap.style.transition = 'opacity 0.3s ease';

        let distance = currentY - startY;

        if (isReady) {
            // رفرش
            ptrWrap.classList.add('refreshing');
            ptrWrap.querySelector('#ptr-text').textContent = 'در حال بروزرسانی...';
            
            // صفحه را در حالت پایین نگه می‌داریم
            document.body.style.transform = `translate3d(0, ${threshold}px, 0)`;

            // تاخیر برای دیدن انیمیشن چرخش
            setTimeout(() => {
                window.location.reload();
            }, 600);
        } else {
            // برگشت به حالت اولیه
            document.body.style.transform = 'translate3d(0, 0, 0)';
            ptrWrap.style.opacity = '0';
            setTimeout(() => {
                ptrWrap.classList.remove('pulling', 'ready');
                document.getElementById('ptr-circle').style.transform = 'scale(0.1)';
                document.querySelector('#ptr-circle img').style.transform = 'rotate(0deg)';
            }, 300);
        }
        
        startY = 0;
        currentY = 0;
    });
})();
