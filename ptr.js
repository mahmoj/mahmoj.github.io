(function() {
    // جلوگیری از رفرش پیش‌فرض مرورگر
    document.documentElement.style.overscrollBehaviorY = 'contain';
    document.body.style.overscrollBehaviorY = 'contain';

    // تزریق استایل‌های اختصاصی
    const style = document.createElement('style');
    style.innerHTML = `
        #custom-ptr {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 0;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            align-items: center;
            overflow: hidden;
            z-index: 99999;
            pointer-events: none;
            transition: height 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        #ptr-circle {
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: rgba(0, 24, 48, 0.85);
            border: 2px solid #D9C200;
            box-shadow: 0 0 20px rgba(217, 194, 0, 0.4), inset 0 0 10px rgba(217, 194, 0, 0.2);
            backdrop-filter: blur(10px);
            display: grid;
            place-items: center;
            margin-bottom: 20px;
            transform: scale(0.5);
            opacity: 0;
            transition: transform 0.3s ease, opacity 0.3s ease;
        }
        #ptr-circle i {
            color: #D9C200;
            font-size: 1.2rem;
            transition: transform 0.1s linear;
        }
        #ptr-text {
            color: #8b9ba6;
            font-family: "Vazirmatn", sans-serif;
            font-size: 0.75rem;
            font-weight: 700;
            opacity: 0;
            transition: opacity 0.3s ease;
            margin-bottom: 10px;
            text-shadow: 0 2px 5px rgba(0,0,0,0.5);
        }
        
        /* حالت‌های در حال کشیدن */
        #custom-ptr.pulling #ptr-circle {
            transform: scale(1);
            opacity: 1;
        }
        #custom-ptr.pulling #ptr-text {
            opacity: 1;
        }
        
        /* حالت آماده رها کردن */
        #custom-ptr.ready #ptr-circle {
            transform: scale(1.2);
            box-shadow: 0 0 30px rgba(217, 194, 0, 0.8);
            border-color: #fff6b0;
        }
        #custom-ptr.ready #ptr-text {
            color: #D9C200;
        }

        /* حالت در حال رفرش */
        #custom-ptr.refreshing #ptr-circle i {
            animation: ptr-spin 0.8s linear infinite;
        }
        @keyframes ptr-spin {
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    // ساخت المان‌های HTML
    const ptrContainer = document.createElement('div');
    ptrContainer.id = 'custom-ptr';
    ptrContainer.innerHTML = `
        <div id="ptr-text">برای بروزرسانی بکشید</div>
        <div id="ptr-circle"><i class="fa-solid fa-arrow-rotate-right"></i></div>
    `;
    document.body.appendChild(ptrContainer);

    let startY = 0;
    let currentY = 0;
    let isPulling = false;
    const threshold = 80; // مقدار پیکسل لازم برای رفرش

    // شروع لمس
    window.addEventListener('touchstart', (e) => {
        // فقط اگر صفحه در بالاترین نقطه باشد و مودالی باز نباشد
        if (window.scrollY === 0 && !document.body.classList.contains('lock')) {
            startY = e.touches[0].clientY;
            isPulling = true;
        }
    }, { passive: true });

    // حرکت انگشت
    window.addEventListener('touchmove', (e) => {
        if (!isPulling) return;
        
        currentY = e.touches[0].clientY;
        let distance = currentY - startY;

        // اگر به بالا کشید، کاری نکن
        if (distance < 0) {
            isPulling = false;
            return;
        }

        // اگر کشیدن شروع شد
        if (distance > 10) {
            // جلوگیری از رفرش پیش‌فرض مرورگر در حین کشیدن
            if (e.cancelable) e.preventDefault();
            
            ptrContainer.classList.add('pulling');
            
            // فرمول برای اینکه کشیدن حس طبیعی داشته باشد (مقاومت)
            let pullHeight = Math.pow(distance, 0.85);
            ptrContainer.style.height = `${pullHeight}px`;

            // چرخش آیکون بر اساس میزان کشیدن
            const icon = ptrContainer.querySelector('#ptr-circle i');
            icon.style.transform = `rotate(${distance * 2}deg)`;

            // بررسی رسیدن به آستانه
            if (distance > threshold) {
                ptrContainer.classList.add('ready');
                ptrContainer.querySelector('#ptr-text').textContent = 'برای بروزرسانی رها کنید';
            } else {
                ptrContainer.classList.remove('ready');
                ptrContainer.querySelector('#ptr-text').textContent = 'برای بروزرسانی بکشید';
            }
        }
    }, { passive: false });

    // رها کردن انگشت
    window.addEventListener('touchend', () => {
        if (!isPulling) return;
        isPulling = false;

        let distance = currentY - startY;

        if (distance > threshold) {
            // اگر به آستانه رسیده بود -> رفرش
            ptrContainer.classList.add('refreshing');
            ptrContainer.querySelector('#ptr-text').textContent = 'در حال بروزرسانی...';
            ptrContainer.style.height = '100px'; // نگه داشتن دایره در وسط

            // تاخیر کوتاه برای دیدن انیمیشن، سپس رفرش
            setTimeout(() => {
                window.location.reload();
            }, 600);
        } else {
            // اگر به آستانه نرسیده بود -> بستن دایره
            ptrContainer.classList.remove('pulling', 'ready');
            ptrContainer.style.height = '0px';
            ptrContainer.querySelector('#ptr-circle i').style.transform = 'rotate(0deg)';
        }
        
        // ریست کردن مقادیر
        startY = 0;
        currentY = 0;
    });
})();
