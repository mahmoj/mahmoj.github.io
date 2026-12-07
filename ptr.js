(function() {
    // غیرفعال کردن رفرش پیش‌فرض مرورگر
    document.documentElement.style.overscrollBehaviorY = 'contain';
    document.body.style.overscrollBehaviorY = 'contain';
    
    // فقط margin-top را تغییر می‌دهیم (بدون دست زدن به position یا z-index)
    // تا هدر، مودال‌ها و پس‌زمینه‌ی سایت کاملاً سالم بمانند
    document.body.style.transition = 'margin-top 0.4s cubic-bezier(0.16, 1, 0.3, 1)';

    const style = document.createElement('style');
    style.innerHTML = `
        /* کانتینر شناور لودر - همیشه بالای همه چیز */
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
            z-index: 2147483647; /* بالاترین z-index ممکن */
            pointer-events: none;
        }
        
        /* دایره مینیمال */
        #ptr-circle {
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: rgba(0, 24, 48, 0.9);
            border: 1.5px solid rgba(255, 255, 255, 0.15);
            display: grid;
            place-items: center;
            box-shadow: 0 4px 15px rgba(0,0,0,0.4);
            transition: border-color 0.2s, background 0.2s;
        }

        /* آیکون با تکنیک ماسک (رنگ زرد تضمینی) */
        #ptr-circle .icon-mask {
            width: 18px;
            height: 18px;
            background-color: #D9C200;
            -webkit-mask-image: url('img/20261011_025918.ico');
            mask-image: url('img/20261011_025918.ico');
            -webkit-mask-size: contain;
            mask-size: contain;
            -webkit-mask-position: center;
            mask-position: center;
            -webkit-mask-repeat: no-repeat;
            mask-repeat: no-repeat;
        }

        /* متن راهنما با سایه برای خوانایی روی پس‌زمینه متحرک */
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
        
        /* حالت‌ها */
        #custom-ptr-wrap.pulling { opacity: 1; }
        
        #custom-ptr-wrap.ready #ptr-circle {
            border-color: #D9C200;
            background: rgba(217, 194, 0, 0.2);
        }
        #custom-ptr-wrap.ready #ptr-text {
            color: #D9C200;
        }
        
        #custom-ptr-wrap.refreshing .icon-mask {
            animation: ptr-spin 0.8s linear infinite;
        }
        @keyframes ptr-spin {
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    const ptrWrap = document.createElement('div');
    ptrWrap.id = 'custom-ptr-wrap';
    ptrWrap.innerHTML = `
        <div id="ptr-circle"><div class="icon-mask"></div></div>
        <div id="ptr-text">برای بروزرسانی بکشید</div>
    `;
    document.body.appendChild(ptrWrap);

    let startY = 0, currentY = 0, isPulling = false, isReady = false;
    const threshold = 90;
    const maxPull = 150;

    // شروع لمس
    window.addEventListener('touchstart', (e) => {
        if (window.scrollY <= 0 && !document.body.classList.contains('lock')) {
            startY = e.touches[0].clientY;
            isPulling = true;
            isReady = false;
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
            document.body.style.marginTop = '0px';
            return;
        }

        if (distance > 5) {
            if (e.cancelable) e.preventDefault();
            
            ptrWrap.classList.add('pulling');
            
            let pullHeight = Math.pow(distance, 0.85);
            if (pullHeight > maxPull) pullHeight = maxPull;
            
            // فقط بدنه را پایین می‌کشیم - پس‌زمینه متحرک سایت از بالا نمایان می‌شود
            document.body.style.marginTop = `${pullHeight}px`;

            // دایره در فضای خالی بالای صفحه (بعد از هدر) قرار می‌گیرد
            // هدر سایت ارتفاع ~70px دارد، پس لودر را کمی پایین‌تر می‌بریم
            const headerOffset = 70;
            let loaderY = Math.min(headerOffset + pullHeight * 0.3, pullHeight - 40);
            let scale = Math.min(1, distance / 60);
            
            ptrWrap.style.transform = `translateX(-50%) translateY(${loaderY}px) scale(${scale})`;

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

    // رها کردن
    window.addEventListener('touchend', () => {
        if (!isPulling) return;
        isPulling = false;
        document.body.style.transition = 'margin-top 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
        ptrWrap.style.transition = 'transform 0.4s ease, opacity 0.4s ease';

        if (isReady) {
            ptrWrap.classList.add('refreshing');
            ptrWrap.querySelector('#ptr-text').textContent = 'در حال بروزرسانی...';
            document.body.style.marginTop = `${threshold}px`;
            
            const headerOffset = 70;
            const loaderY = Math.min(headerOffset + threshold * 0.3, threshold - 40);
            ptrWrap.style.transform = `translateX(-50%) translateY(${loaderY}px) scale(1)`;

            setTimeout(() => {
                window.location.reload();
            }, 700);
        } else {
            document.body.style.marginTop = '0px';
            ptrWrap.style.transform = `translateX(-50%) translateY(-30px) scale(0.7)`;
            ptrWrap.style.opacity = '0';
            setTimeout(() => {
                ptrWrap.classList.remove('pulling', 'ready');
            }, 400);
        }
        startY = 0;
        currentY = 0;
    });
})();


// ─── جادوی حذف .html از لینک‌ها ───
// ─── جادوی قدرتمند حذف .html (حتی برای پست‌های وبلاگ) ───
document.addEventListener("click", function(e) {
    // پیدا کردن نزدیک‌ترین لینک کلیک شده
    let link = e.target.closest('a');
    
    if (link) {
        let href = link.getAttribute('href');
        
        // اگر لینک به .html ختم میشد
        if (href && href.includes('.html')) {
            e.preventDefault(); // جلوگیری از باز شدن حالت پیش‌فرض
            
            // حذف .html و حذف کلمه index
            let cleanUrl = href.replace('.html', '').replace('index', '');
            
            // اگر آدرس خالی شد (مثل index.html)، فقط اسلش بذار
            if (cleanUrl === '' || cleanUrl === '/') {
                cleanUrl = '/';
            }
            
            // رفتن به آدرس تمیز (به همراه پارامترها و #)
            window.location.href = cleanUrl + (link.search || '') + (link.hash || '');
        }
    }
});
