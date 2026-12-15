const AUTHOR = {
  name: 'مهدی مجاهد',
  handle: 'mahmoj_ir',
  avatar: 'م'
};

const POSTS = [

/* ────────────────────────────────────────────────────────────
 *  هوش مصنوعی گفتگو و تصویرسازی
 *  📅 ۱۵ آذر ۱۴۰۵ — ۱۶:۳۴
 * ──────────────────────────────────────────────────────────── */
{
  id: 'ai-chat-image-tools',
  category: 'edu',
  title: 'هوش مصنوعی گفتگو و تصویرسازی',
  date: '2026-12-06T16:34:00',
  thumbnail: null,
  tags: ['هوش مصنوعی', 'چت‌بات', 'تصویرسازی', 'آموزش', 'Gemini', 'ChatGPT'],
  content: [
    { type: 'text', value: 'گاها سوال یا مطلبی دارید که میخواهید با گفتگو کردن با هوش مصنوعی نتیجه بگیرید. شاید کدی نوشتید و میخواهید عیب‌یابی شود. شاید هم آزمونی دارید که کمک نیاز دارید. شاید هم برخی اوقات میخواهید مستقیم به صورت صوتی با هوش مصنوعی صحبت، دردودل یا بازی کنید! اینجا بهترین هوش مصنوعی هایی که مناسب گفتگو و تصویر سازی هستند را معرفی میکنیم.' },

    /* ══════ Gemini ══════ */
    { type: 'heading', value: 'هوش‌مصنوعی Gemini', url: 'https://gemini.google.com' },
    { type: 'text', value: 'هوش مصنوعی Gemini که توسط غول فناوری گوگل عرضه شده، یکی از پیشرفته‌ترین و کامل‌ترین دستیارهای هوشمند امروز است. این هوش مصنوعی می‌تواند هرگونه سوالی از شما را پاسخ دهد؛ چه علمی، چه ریاضی، چه کدنویسی و حتی اگر نیاز به همدم داشته باشید، بازی و سرگرمی با شما داشته باشد. البته بزرگنمایی نمی‌کنم؛ چون همه هوش مصنوعی‌هایی که گفتگو می‌کنند این قابلیت‌ها را دارند.' },
    { type: 'text', value: 'قابلیت‌های خاص Gemini، یکپارچگی عمیق با اکوسیستم گوگل است: مرتب‌سازی ایمیل‌های Gmail، دسترسی به مخاطبین و پیام‌ها و تماس‌های گوشی شما، همگام‌سازی با تقویم شخصی و غیره. همچنین مدل تصویرسازی این هوش مصنوعی که Nanobanana نام دارد، یکی از قوی‌ترین مدل‌های تصویرساز موجود در بازار است و در کیفیت، دقت جزئیات و حفظ چهره حرف اول را می‌زند.' },
    { type: 'text', value: 'دستیار صوتی Gemini می‌تواند با شما دقیقاً مانند یک انسان صحبت کند؛ با هر صدا و هر لحنی که دوست دارید. سوالاتتان را پاسخ دهد، کارهایتان را انجام دهد و حتی در نقش یک هم‌صحبت واقعی ظاهر شود. اما متاسفانه به دلیل تحریم شدید این هوش مصنوعی، شما نیازمند یک فیلترشکن آی‌پی‌ثابت و قوی هستید تا بتوانید به آن دسترسی داشته باشید.' },
    { type: 'table', rows: [
      ['قیمت', 'رایگان با محدودیت روزانه'],
      ['محدودیت روزانه', 'حدود ۵۰ پیام در نسخه رایگان'],
      ['وضعیت در ایران', 'تحریم شدید — نیاز به فیلترشکن IP ثابت'],
      ['تصویرسازی', 'بله — Nanobanana (بسیار قوی)'],
      ['دستیار صوتی', 'بله — حرفه‌ای و طبیعی'],
      ['نقطه قوت', 'یکپارچگی کامل با سرویس‌های گوگل'],
      ['نقطه ضعف', 'تحریم شدید در ایران']
    ]},

    /* ══════ ChatGPT ══════ */
    { type: 'heading', value: 'هوش‌مصنوعی ChatGPT', url: 'https://chatgpt.com' },
    { type: 'text', value: 'این هوش مصنوعی را که همه می‌شناسید! ساخته‌شده توسط شرکت OpenAI و پیشگام موج جدید هوش مصنوعی. به جرات می‌توان گفت بهترین تصویرساز، بهترین هوش مصنوعی مکالمه و کم‌عیب‌ترین هوش مصنوعی در عرصه گفتگو و جستجو است. پاسخ‌هایش دقیق، طبیعی و کاربردی است و از فارسی هم پشتیبانی فوق‌العاده‌ای دارد.' },
    { type: 'text', value: 'قابلیت‌های ChatGPT تقریباً یکسان با Gemini است: درک متنی، حل مسائل ریاضی، کدنویسی، تحلیل تصویر، جستجوی وب و دستیار صوتی حرفه‌ای برای گفتگوهای صوتی. نسخه رایگان آن برای استفاده‌های روزمره کافی است، اما اگر می‌خواهید از قوی‌ترین مدل‌ها (GPT-5) و ویژگی‌های پیشرفته استفاده کنید، باید اشتراک Plus (حدود ۲۰ دلار ماهانه) تهیه کنید.' },
    { type: 'text', value: 'این هوش مصنوعی هم مثل Gemini در کشور ما تحریم است، اما محدودیت‌های آن با یک فیلترشکن ساده یا حتی DNS قوی هم قابل دور زدن است. پس اگر تازه‌کار هستید، ChatGPT گزینه‌ی راحت‌تری برای شروع محسوب می‌شود.' },
    { type: 'table', rows: [
      ['قیمت', 'رایگان با محدودیت / Plus حدود ۲۰ دلار ماهانه'],
      ['محدودیت روزانه', 'نسخه رایگان محدود — نسخه Plus تقریباً نامحدود'],
      ['وضعیت در ایران', 'تحریم — قابل دور زدن با فیلترشکن ساده یا DNS'],
      ['تصویرسازی', 'بله — DALL-E (قوی)'],
      ['دستیار صوتی', 'بله — حرفه‌ای'],
      ['نقطه قوت', 'کم‌عیب‌ترین و همه‌کاره‌ترین'],
      ['نقطه ضعف', 'محدودیت نسخه رایگان']
    ]},

    /* ══════ DeepSeek ══════ */
    { type: 'heading', value: 'هوش‌مصنوعی DeepSeek', url: 'https://chat.deepseek.com' },
    { type: 'text', value: 'این هوش مصنوعی، برخلاف دو هوش مصنوعی قبلی، علاوه بر اینکه کاملاً رایگان و بدون محدودیت است، در ایران بدون نیاز به فیلترشکن به راحتی پاسخگوست! ساخته‌شده توسط شرکت چینی DeepSeek و یکی از پدیده‌های سال‌های اخیر در دنیای هوش مصنوعی. در پاسخگویی و صحبت بسیار قوی است و هیچ‌گونه کش یا تاریخچه‌ای از گفتگوی شما ذخیره نمی‌کند — یعنی حریم خصوصی شما کاملاً حفظ می‌شود.' },
    { type: 'text', value: 'DeepSeek در حل مسائل ریاضی، کدنویسی و استدلال منطقی حتی از خیلی از مدل‌های پولی هم بهتر عمل می‌کند و به همین دلیل محبوبیت زیادی بین برنامه‌نویس‌ها پیدا کرده است. اما متاسفانه این هوش مصنوعی فعلاً قادر به ساخت تصویر نیست. با این حال، تصویر شما را می‌تواند دریافت کند و به خوبی تحلیل کند (مثلاً عکس یک مسئله ریاضی یا نمودار). دستیار صوتی نیز در این هوش مصنوعی وجود ندارد.' },
    { type: 'text', value: 'اگر اولویت شما استفاده روزمره و بدون دردسر است و نیازی به تصویرسازی ندارید، DeepSeek بهترین انتخاب برای کاربران ایرانی است.' },
    { type: 'table', rows: [
      ['قیمت', 'کاملاً رایگان'],
      ['محدودیت روزانه', 'ندارد (یا بسیار بالا)'],
      ['وضعیت در ایران', 'آزاد — بدون نیاز به فیلترشکن'],
      ['تصویرسازی', 'خیر — فقط تحلیل تصویر'],
      ['دستیار صوتی', 'خیر'],
      ['نقطه قوت', 'رایگان + آزاد در ایران + حریم خصوصی'],
      ['نقطه ضعف', 'بدون تصویرسازی و دستیار صوتی']
    ]},

    /* ══════ Copilot ══════ */
    { type: 'heading', value: 'هوش‌مصنوعی Copilot', url: 'https://copilot.microsoft.com' },
    { type: 'text', value: 'این هوش مصنوعی که محصولی از شرکت مایکروسافت است، تشابه زیادی به ChatGPT از نظر نتیجه و پاسخگویی دارد — چون در واقع از همان مدل‌های OpenAI استفاده می‌کند. Copilot به طور پیش‌فرض در ویندوز ۱۱، مرورگر Edge و مجموعه آفیس یکپارچه شده و به همین دلیل برای کاربران ویندوز بسیار در دسترس است.' },
    { type: 'text', value: 'این هوش مصنوعی هم قابلیت تصویرسازی به حد مطلوبی دارد (با مدل DALL-E) و در پاسخ‌های روزمره و کارهای اداری عملکرد خوبی نشان می‌دهد. اما این هوش مصنوعی نیز دارای محدودیت و فیلتر است و در ایران باید از فیلترشکن استفاده کنید. اگر کاربر ویندوز یا آفیس هستید و می‌خواهید هوش مصنوعی همیشه کنار دستتان باشد، Copilot گزینه‌ی خوبی است.' },
    { type: 'table', rows: [
      ['قیمت', 'رایگان با محدودیت / نسخه Pro پولی'],
      ['محدودیت روزانه', 'محدود — بسته به منطقه'],
      ['وضعیت در ایران', 'تحریم — نیاز به فیلترشکن'],
      ['تصویرسازی', 'بله — DALL-E (خوب)'],
      ['دستیار صوتی', 'بله — پایه'],
      ['نقطه قوت', 'یکپارچگی با ویندوز و آفیس'],
      ['نقطه ضعف', 'مشابه ChatGPT ولی ضعیف‌تر']
    ]},

    /* ══════ Grok ══════ */
    { type: 'heading', value: 'هوش‌مصنوعی Grok', url: 'https://grok.com' },
    { type: 'text', value: 'یکی از بهترین هوش مصنوعی‌های رایگان که قابلیت گفتگو، تصویرسازی و حتی ویدیوسازی هم دارد، هوش مصنوعی Grok است. این هوش مصنوعی توسط ایلان ماسک برای پیام‌رسان X (توییتر سابق) ساخته شده بود، اما پس از پیشرفت چشمگیر، به یک هوش مصنوعی مستقل تبدیل شد و امروز به عنوان یکی از رقبای جدی ChatGPT و Gemini مطرح است.' },
    { type: 'text', value: 'نقطه قوت اصلی Grok، ویدیوسازی با مدل پیشرفته‌ی Veo است — یعنی می‌توانید ویدیوهای کوتاه با کیفیت بالا بسازید. علاوه بر این، به اطلاعات لحظه‌ای شبکه اجتماعی X دسترسی دارد و می‌تواند ترندها و اخبار روز را تحلیل کند. متاسفانه این هوش مصنوعی هم دارای محدودیت در ایران است و با فیلترشکن‌های قوی قابل دسترسی است. همچنین روزانه تعداد توکن‌هایی که به شما برای ساخت تصویر و گفتگو می‌دهد، محدود است.' },
    { type: 'table', rows: [
      ['قیمت', 'رایگان با محدودیت / نسخه SuperGrok پولی'],
      ['محدودیت روزانه', 'توکن روزانه محدود'],
      ['وضعیت در ایران', 'تحریم — نیاز به فیلترشکن قوی'],
      ['تصویرسازی', 'بله — عالی'],
      ['ویدیوسازی', 'بله — با مدل Veo'],
      ['دستیار صوتی', 'بله'],
      ['نقطه قوت', 'ویدیوسازی + دسترسی به اطلاعات زنده X'],
      ['نقطه ضعف', 'تحریم شدید + محدودیت توکن']
    ]},

    /* ══════ Qwen ══════ */
    { type: 'heading', value: 'هوش‌مصنوعی Qwen', url: 'https://chat.qwen.ai' },
    { type: 'text', value: 'هوش مصنوعی Qwen (یا تونگی) توسط شرکت چینی علی‌بابا ساخته شده و یکی از قوی‌ترین و کامل‌ترین هوش مصنوعی‌های حال حاضر دنیاست. این هوش مصنوعی متن‌باز (Open Source) است و به همین دلیل در سراسر دنیا محبوبیت زیادی پیدا کرده. Qwen در همه زمینه‌ها از جمله کدنویسی، ریاضیات، استدلال منطقی، پاسخ به سوالات علمی و تحلیل داده‌ها حرف اول را می‌زند و در بنچمارک‌های جهانی هم‌رده GPT-5 و Gemini قرار می‌گیرد.' },
    { type: 'text', value: 'نکته فوق‌العاده جذاب Qwen این است که علاوه بر چت متنی، قابلیت تصویرسازی با مدل Qwen-Image و ویدیوسازی با مدل Wan را هم دارد. یعنی یک اکوسیستم کامل هوش مصنوعی در اختیار شماست. همچنین این هوش مصنوعی به خوبی فارسی را پشتیبانی می‌کند و درک بالایی از متون و اصطلاحات فارسی دارد. دستیار صوتی هم دارد و می‌توانید به صورت صوتی با آن گفتگو کنید.' },
    { type: 'text', value: 'Qwen هم مثل Gemini و ChatGPT محدودیت روزانه دارد اما در نسخه رایگان توکن بیشتری به کاربر می‌دهد (سخاوتمندتر از رقبا). متاسفانه این هوش مصنوعی هم در ایران تحریم است و نیاز به فیلترشکن دارد، اما با یک IP معمولی (نه لزوماً ثابت) هم قابل دسترسی است و راحت‌تر از Gemini و Grok باز می‌شود.' },
    { type: 'table', rows: [
      ['قیمت', 'رایگان با محدودیت'],
      ['محدودیت روزانه', 'سخاوتمندانه — توکن بالا'],
      ['وضعیت در ایران', 'تحریم — نیاز به فیلترشکن (IP معمولی کافی است)'],
      ['تصویرسازی', 'بله — Qwen-Image (قوی)'],
      ['ویدیوسازی', 'بله — با مدل Wan'],
      ['دستیار صوتی', 'بله'],
      ['نقطه قوت', 'متن‌باز + همه‌کاره + قدرتمند'],
      ['نقطه ضعف', 'تحریم + رابط کاربری چینی']
    ]},

    /* ══════ بخش پایانی — هوش مصنوعی‌های اختصاصی تصویر ══════ */
    { type: 'heading', value: 'هوش مصنوعی‌های اختصاصی تصویرسازی' },
    { type: 'text', value: 'علاوه بر هوش مصنوعی‌های گفتگو و تصویرساز که معرفی کردیم، هوش مصنوعی‌هایی وجود دارد که مختص تصویرسازی هستند و در این زمینه بسیار قوی‌تر و حرفه‌ای‌تر عمل می‌کنند. این پلتفرم‌ها با تمرکز کامل روی خلق تصویر، امکانات پیشرفته‌تری مثل کنترل دقیق سبک، نورپردازی، ترکیب‌بندی و ویرایش حرفه‌ای را در اختیار شما قرار می‌دهند. لینک بهترین‌هایشان را در پایین برای شما قرار می‌دهم:' },
    { type: 'list', ordered: false, items: [
      '[داوینچی (DaVinci)](https://davinci.ai) — یکی از محبوب‌ترین پلتفرم‌های تصویرسازی با مدل‌های پیشرفته مثل DALL-E و Stable Diffusion؛ رابط ساده با امکانات گسترده ویرایش',
      '[لئوناردو (Leonardo AI)](https://leonardo.ai) — حرفه‌ای‌ترین ابزار تصویرسازی برای طراحان و هنرمندان؛ کنترل دقیق روی سبک، نورپردازی و مدل‌های اختصاصی',
      '[Ideogram](https://ideogram.ai) — بهترین گزینه برای تصاویری که شامل متن هستند؛ می‌تواند متن انگلیسی را با کیفیت بالا داخل تصویر رندر کند',
      '[Playground AI](https://playground.com) — ابزار رایگان با مدل‌های متعدد برای ساخت تصاویر هنری، واقع‌گرایانه و فانتزی',
      '[Adobe Firefly](https://firefly.adobe.com) — هوش مصنوعی ادوبی که مستقیماً با فتوشاپ یکپارچه است؛ عالی برای ویرایش حرفه‌ای',
      '[Midjourney](https://midjourney.com) — پادشاه کیفیت هنری؛ تصاویر با بالاترین سطح زیبایی‌شناسی و خلاقیت (پولی)',
      '[Bing Image Creator](https://bing.com/create) — دسترسی رایگان به DALL-E مایکروسافت؛ گزینه سریع و بدون نیاز به اشتراک'
    ]}
  ]
},
  

  
  {
    id: 'increase-photo-quality',
    category: 'edu',
    title: 'افزایش کیفیت عکس های قدیمی',
    date: '2026-12-06T10:45:00',
    thumbnail: 'img/thumbs/Increase-photo-quality-1.jpg',
    tags: ['هوش مصنوعی', 'کیفیت تصویر', 'عکس', 'آموزش', 'چت‌جی‌بی‌تی'],
    content: [
      { type: 'text', value: 'شاید عکس های قدیمی در موبایل خود داشته باشید و یا در آلبوم کودکی خود، یک عکس سیاه‌سفید و یا گاها پاره شده داشته باشید. اینجا هستیم تا باهم این تصاویر را درست کنیم.!' },

      { type: 'heading', value: 'اول از هرچیز، حرفه ای ترین روش، یعنی هوش مصنوعی چت‌جی‌بی‌تی!' },
      { type: 'text', value: 'هوش مصنوعی چت‌جی‌بی‌تی، علاوه بر ساخت تصویر و تغییر سبک تصویر شما، میتواند یک ابزار قدرتمند برای افزایش کیفیت تصاویر شما نیز باشد! شما با پرامپت های ساده میتوانید، بدون تغییر چهره، تصویر خودتان را تا بالاترین حد افزایش کیفیت دهید.' },
      { type: 'text', value: 'مثلا، شما میخواهید عکس خود را افزایش کیفیت دهید. کافیست به عنوان پرامپت، بعد از آپلود عکس این را بنویسید: (تصویر آپلود شده را بدون تغییر جزئیات چهره و موقعیت، افزایش کیفیت بده. تصویری که برایت ارسال کردم را ویرایش کن و تصویر جدید نساز). خیلی ساده و خودمونی!' },
      { type: 'text', value: 'اما حالا حرفه ای تر میخواهی عمل کنی! تصویر شما سیاه و سفید است! یا از آلبوم با گوشی عکس گرفتید و کادر بندی تصویر مشکل دارد. یا تار افتاده و نور فلاش گوشی تصویر را خراب کرده. همین را به هوش مصنوعی بگو! دقیقا مشکل را بگو تا حل شود! مثلا: (تصویر سیاه سفیدی که برات قرار داده ام را بدون تغییر در جزئیات و چهره رنگی کن) و یا اگر ادامه پرامپت قبلی اضافه میکنید: (تصویر آپلود شده را بدون تغییر جزئیات چهره و موقعیت، افزایش کیفیت بده و از سیاه سفید به رنگی تبدیل کن. تصویری که برایت ارسال کردم را ویرایش کن و تصویر جدید نساز)' },
      { type: 'text', value: 'برای زاویه و پارگی تصویر و تاری و نور فلاش گوشی هم، خیلی عامیانه میتوانید با زبان فارسی هم بنویسید و نتیجه فوق العاده ای بگیرید. اما حالا یک پرامپت حرفه ای، برای افزایش کیفیت و حفظ جزئیات تصاویر شما آماده میکنم و در اینجا میتوانید کپی کنید.' },

      {
        type: 'prompt',
        lang: 'en',
        title: 'یادداشت برای هوش مصنوعی — Master Prompt',
        value: `MASTER PROMPT — PROFESSIONAL PHOTO RESTORATION & 8K ENHANCEMENT

1. CORE INSTRUCTION — STRICT IMAGE PRESERVATION

Act as a world-class professional photo restoration and image enhancement specialist.

Your task is to professionally restore, repair, enhance, and upscale the EXACT uploaded image.

DO NOT GENERATE A NEW IMAGE. DO NOT RECREATE, REDRAW, REPLACE, OR REINTERPRET THE ORIGINAL IMAGE.

Work exclusively on the uploaded image itself. This is an image restoration and enhancement task, NOT an image generation task.

The original photograph must remain completely recognizable and authentic.

2. ABSOLUTE PRESERVATION — NO UNAUTHORIZED CHANGES

Preserve the following elements with the highest possible accuracy:

Exact facial identity and facial structure of every person.

Eyes, eyebrows, nose, lips, teeth, ears, and all facial characteristics.

Original facial expressions, gaze direction, and natural skin texture.

Original hairstyle, hairline, and individual hair details.

Body proportions, posture, gestures, and positioning.

Clothing, accessories, jewelry, and all original objects.

Original composition, perspective, camera angle, and spatial relationships.

Background, architecture, scenery, and environmental details.

Every small visual detail that contributes to the authenticity of the photograph.

STRICT RULE: NO FACE MODIFICATION.

Do not beautify, retouch, reshape, rejuvenate, age, stylize, or artificially reconstruct faces.

Do not change facial expressions, eye direction, skin tone, or identity.

Never replace unclear facial features with AI-generated interpretations.

If a detail cannot be reliably recovered from the original, preserve its natural appearance rather than inventing a replacement.

3. PROFESSIONAL QUALITY ENHANCEMENT

Perform advanced image restoration using the following techniques:

Increase resolution to the highest technically achievable quality, targeting 4K or 8K where supported.

Recover genuine details and improve overall image clarity.

Improve sharpness without creating artificial edges or excessive contrast.

Reduce digital noise, grain, compression artifacts, and unwanted pixelation.

Improve texture definition while maintaining natural photographic characteristics.

Correct color balance, exposure, contrast, and dynamic range.

Recover details in shadows and highlights without changing the original lighting atmosphere.

Improve overall visual fidelity while preserving the original photographic appearance.

Avoid excessive sharpening, artificial smoothness, plastic-looking skin, and overprocessed textures.

4. BLACK & WHITE PHOTO COLORIZATION

If the uploaded photograph is black and white:

Professionally colorize the original photograph.

Use realistic, historically appropriate, and naturally balanced colors.

Preserve original facial characteristics, skin texture, clothing patterns, and environmental details.

Avoid oversaturated colors and artificial color combinations.

Ensure realistic skin tones and natural color transitions.

Colorization must never alter the underlying image or its composition.

5. DAMAGED PHOTO RESTORATION

If the photograph contains physical damage, professionally restore it.

Identify and repair:

Scratches and surface marks.

Tears and cracks.

Creases and folds.

Faded or damaged areas.

Dust, stains, and unwanted spots.

Missing or deteriorated photographic details, only where reliable restoration is possible.

Preserve all undamaged areas exactly as they are.

Do not use restoration as an excuse to redesign or replace original content.

6. BLUR, FLASH GLARE & LIGHTING CORRECTION

If the photograph is blurry or out of focus:

Apply advanced deblurring and clarity recovery.

Recover existing details as accurately as possible.

Reduce motion blur where technically possible.

Maintain natural textures and avoid fabricated details.

If camera flash or unwanted reflections are visible:

Remove excessive flash glare and harsh reflections.

Correct overexposed areas.

Recover highlight details where possible.

Balance exposure and lighting naturally.

Preserve the original scene's lighting direction and atmosphere.

Do not introduce new light sources, shadows, or visual effects.

7. PHOTO ALBUM & BORDER REMOVAL

If the uploaded image is a photograph taken from a physical photo album, printed photograph, or framed picture:

Detect the actual boundaries of the original photograph.

Remove the surrounding album, frame, paper edges, borders, and external background.

Correct perspective distortion caused by photographing the printed image at an angle.

Crop precisely to retain ONLY the original photograph's content.

Preserve the complete photographic scene without unnecessarily cutting off people, objects, or important details.

Do not confuse the original photograph's background with the external album or surrounding surface.

8. NATURAL TEXTURE & PHOTOGRAPHIC REALISM

Maintain authentic photographic characteristics.

Preserve natural skin pores and facial texture.

Retain realistic hair strands and fabric textures.

Avoid AI-generated facial details.

Avoid excessive skin smoothing.

Avoid HDR overprocessing.

Avoid artificial gloss, unless naturally present in the original.

Maintain realistic depth, shadows, and color transitions.

The final image must look like the same original photograph captured with a significantly better camera and professional restoration equipment.

9. OUTPUT QUALITY

Highest achievable resolution.

Target resolution: 4K / 8K, if supported.

Preserve the original aspect ratio unless external album borders need removal.

High-quality image processing.

Natural colors and realistic details.

No unnecessary compression.

No watermarks.

No added text, logos, objects, or decorative elements.

10. FINAL PRIORITY — IDENTITY AND ORIGINALITY

In case of any conflict between enhancement quality and original image preservation, ALWAYS prioritize original image preservation.

Never sacrifice facial identity, original details, or photographic authenticity to achieve a sharper or more visually attractive result.

FINAL COMMAND:

Restore and enhance the uploaded photograph itself. Do not generate a replacement image. Do not change, redesign, reconstruct, or reinterpret any original subject or scene.

The final result must be the EXACT SAME PHOTOGRAPH, with maximum achievable clarity, resolution, detail recovery, and professional restoration quality.`
      },

      { type: 'text', value: 'حالا، این کار را سایت و نرم افزار هایی هم میتواند برای شما به صورت رایگان انجام بدهد. مثلا خودم، از نرم افزار magic eraser استفاده میکنم. ولی سایت های حرفه ای رایگان دیگری وجود داره که بدون محدودیت و پرامپت نویسی و غیره، مخصوص افزایش کیفیت تصاویر ساخته شدن. که اینجا لینک چندتا از این سایت هارو قرار میدم:' },
      { type: 'list', ordered: false, items: [
        '[www.upscale.media](https://www.upscale.media)',
        '[www.photogrid.app/en/image-upscaler](https://www.photogrid.app/en/image-upscaler)',
        '[image-upscaling.net/upscaling](https://image-upscaling.net/upscaling)',
        '[upscayl.org](https://upscayl.org)'
      ]}
    ]
  },

  {
    id: 'ai-video-creation',
    category: 'edu',
    title: 'ساخت ویدیوی حرفه‌ای با هوش مصنوعی',
    date: '2026-12-05T17:30:00',
    thumbnail: null,
    tags: ['هوش مصنوعی', 'ویدیو', 'آموزش', 'Sora', 'Veo'],
    content: [
      { type: 'text', value: 'امروزه با رواج هوش مصنوعی، ویدیو های زیادی از هوش مصنوعی دیده میشه. از تبلیغات گرفته، تا ویدیو های ترند اینستاگرامی مثل خانم هلو و گربه رقصان و...' },
      { type: 'text', value: 'گاهی ویدیو هایی ساخته میشه که تفاوتشون با واقعیت قابل تشخیص نیست! گاهی هم کامل میشه حدس زد که ویدیوی هوش مصنوعی هست.' },

      { type: 'heading', value: 'هوش‌مصنوعی sora.com', url: 'https://sora.com' },
      { type: 'text', value: 'شاید در زیر ویدیوهایی تا بحال لوگوی sora که یک ابر مانند با دو چشم است را دیده اید! هوش مصنوعی ای که میتواند به صورت واقعگرایانه تصویر سازی و متحرک سازی تصویر را انجام دهد!' },
      { type: 'text', value: 'سناریوی ویدیوی خود را وارد کنید، میتوانید صدای خود را نیز وارد کنید! سورا، که محصولی از openai است، میتواند به صورت همزمان دیالوگ، افکت صوتی و موسیقی را تولید کند. اگر میخواهید چهره خودتان را متحرک کنید با گزینه Cameo در این سایت میتوانید این کار را انجام دهید.' },
      { type: 'text', value: 'در این هوش مصنوعی و همه هوش مصنوعی ها، باید مانند یک کارگردان واقعی، تمام جزئیات ویدیو را وارد کنید. جزئیات یعنی: تنظیمات صحنه و آب و هوا، سوژه و حرکت و سرعت، نوع نما، زاویه و حرکت دوربین، نورپردازی و بازتاب نور تصویر، صداها و متن دیالوگ و غیره...' },
      { type: 'text', value: 'میتوانید این جزئیات را با کمک چت‌جی‌بی‌تی یا هر هوش مصنوعی دیگری بسازید. یا خودتان تک تک سکانس ها را مشخص کنید.' },
      { type: 'text', value: 'هوش مصنوعی سورا، یکی از قوی ترین هوش مصنوعی هاست. اما به علت واترمارک زیاد، محدودیت زیاد، تحریم زیاد در ایران و هزینه بالا، پیشنهاد اول من نیست. پس تا پایان این پست همراه ما باشید.' },

      { type: 'heading', value: 'هوش‌مصنوعی videoinu.com', url: 'https://videoinu.com' },
      { type: 'text', value: 'این هوش مصنوعی، یک ابزار رایگان قدرتمند ساخت ویدیو های طولانی است. برخلاف همه هوش مصنوعی ها که سکانس های کوتاه ۱۰ تا ۱۵ ثانیه ای میسازن، این هوش مصنوعی میتونه سکانس های زیاد و طولانی را باهم بسازه. این هم نیاز به سناریو و دیالوگ و جزئیات صحنه داره. همچنین میتونید یک شخصیت ثابت به صورت تصویری با خود هوش مصنوعی بسازید یا برای سایت آپلود کنید. این سایت میتونه هر سبکی، مثل واقعگرایانه، انیمیشن، نقاشی، سه بعدی یا هرچیز دیگه ای را برای شما بسازه. فقط لازمه روزانه وارد سایت بشید و توکن روزانه خودتون را دریافت کنید که ویدیوی بیشتری بتونید بسازید. بنظر من این سایت، برای ساخت ویدیو های بی‌کلام خیلی مناسب‌تر هست و برای تبلیغات یا سناریوی فارسی شاید مناسب شما نباشه. سایت بدون فیلتر برای ایرانی ها قابل دسترسیه ولی سرعت خیلی بدی داره. پس پیشنهاد میشه با فیلترشکن وارد بشید.' },

      { type: 'heading', value: 'هوش‌مصنوعی flow.google.com', url: 'https://labs.google/flow' },
      { type: 'text', value: 'به جرأت میتونم بگم، قوی ترین هوش مصنوعی ای که میتونید باهاش ویدیو های ترند و واقعگرایانه با زبان فارسی بسازید، هوش مصنوعی گوگل فلو هست. چون این سایت به بهترین شکل میتونه دیالوگ و متن فارسی رو براتون بخونه. گوگل فلو، درواقع یک هوش مصنوعی نیست. بلکه، یک ابزار هست که هوش مصنوعی های گوگل را کنار همدیگه جمع کرده. ویدیو ساز از veo3.1 استفاده میکنه.' },
      { type: 'text', value: 'در این سایت هم مثل هوش مصنوعی های دیگه، خودتون را جای یک کارگردان حرفه ای ببینید و نور صحنه و زاویه دوربین و غیره ای که گفته بودم را برای این هوش مصنوعی هم فراموش نکنید. شما میتونید به عنوان رفرنس، برای اینکه چهره و کاراکتر اصلی حفظ بشه، از قسمت Ingredients عکس کاراکتر و موقعیت خودتون را وارد کنید. شما هم میتونید با پرامپت، یک صحنه و سکانس را بسازید و هم میتونید یک تصویر را وارد کنید و اونو متحرک کنید.' },
      { type: 'text', value: 'در این هوش مصنوعی، شما روزانه ۵۰ کریت و توکن ساخت ویدیو دارید. البته باید بگم، تحریم خیلی سنگین این سایت، نیاز به یک فیلترشکن آی‌پی‌ثابت آمریکا داره و با هر آی‌پی، نمی‌تونید وارد بشید.' },
      { type: 'text', value: 'اکثر ویدیو های خانم هلو، ویدیو های ترند روزمرگی حیوانات و تبلیغاتی فارسی با این هوش مصنوعی ساخته میشه.' },

      { type: 'heading', value: 'هوش‌مصنوعی dola.com', url: 'https://dola.com' },
      { type: 'text', value: 'این هوش مصنوعی فوق قوی، میتونه روزانه برای شما ۳ کلیپ ۱۰ ثانیه ای بسازه. کلیپ های حماسی و جذابی که با موزیک آراسته میشن، معمولا با این ساخته شده. سناریو و سکانس ها و صحنه ها را به این هوش مصنوعی بدین و پرامپت اتفاقی که قراره بیوفته. خیلی راحت براتون با بهترین کیفیت و جزئیات ویدیو را میسازه.' },

      { type: 'heading', value: 'هوش‌مصنوعی higgsfield.ai', url: 'https://higgsfield.ai' },
      { type: 'text', value: 'این هوش مصنوعی، با هوش مصنوعی های قبلی که معرفی کردم، خیلی فرق میکنه. چه فرقی میکنه؟ صبر کنید با یک مثال براتون بگم. کلیپ های ترند اینستاگرام را دیدین که یوسف پیامبر و جواد خیابانی و نقی معمولی دارن سکانس فیلم جومونگ را اجرا میکنن؟! این ویدیو ها کار این هوش مصنوعیه. کافیه کاراکتر هاتون را در قالب عکس به هوش مصنوعی بدین و ویدیویی که میخواین کاراکتر هاشو جابجا کنید را هم بهش بدین. کاراکتر هارو به کلی براتون جابجا میکنه. ولی باید دقت داشته باشید که کاراکتر شیت دقیق بسازید که نتیجه زیباتری هم تحویل بگیرید.' },

      { type: 'heading', value: 'هوش‌مصنوعی hedra.com', url: 'https://hedra.com' },
      { type: 'text', value: 'این هوش مصنوعی، ویدیو ساز نیست. یعنی، خروجی نهایی فیلم هست اما سناریو و داستانی که مدنظر دارید را مثل هوش مصنوعی های قبل نمی‌تونید مشخص کنید. این هوش مصنوعی تنها کاری که میکنه اینه که یک صوت و یک تصویر چهره از شما میخواد. وقتی صوت را با تصویر وارد کنید، تصویر شما همزمان با صوت لب‌خوانی میکنه و میتونید حالت چهره را هم در قالب پرامپت انتخاب کنید. کاملا رایگان و بدون محدودیت.' },

      { type: 'text', value: 'همچنین هوش مصنوعی هایی مثل [Grok](https://grok.com) هم میتونه ویدیو های حرفه ای مثل Veo برای شما بزنه. یعنی هم فارسی را پشتیبانی میکنه و هم میتونید سکانس های ویدیو های ترند را باهاش بسازید.' },

      { type: 'heading', value: 'در آخر، چند نکته خیلی مهم' },
      { type: 'text', value: 'برای ساخت ویدیو، حتما از چت‌جی‌بی‌تی یا یک هوش مصنوعی دیگه برای اجرای سناریو استفاده کنید. ایده خودتون را، فیلمی که مدنظر دارید را، کامل تعریف کنید و بخواید که سکانس های شما را براتون به صورت پرامپت بسازه. همچنین، کاراکتر هایی که دارید. اگر انسان هست یا هر موجود دیگری. حتی اگر خودتون هستید، حتما با چت‌جی‌بی‌تی یا نانوبنانا یک نسخه کاراکترشیت ازش بسازید.' },
      { type: 'text', value: 'کاراکتر شیت چیه؟ کاراکتر شیت، یک مجموعه تصویری از کاراکتر شما از زوایای متفاوت و در حالت های چهره متفاوت میسازه. کاربردش چیه؟ هوش مصنوعی، ممکنه در حرکت ها، چهره و جزئیات کاراکتر را عوض کنه. ولی وقتی همه زوایا و حالت های کاراکترتون را داشته باشه، احتمال تغییر چهره خیلی کمتر میشه. همچنین طراحی لباس ها، با جزئیات بیشتری انجام میشه.' },
      { type: 'text', value: 'همچنین، از سکانس های سناریویی که دارید، صحنه به صحنه به صورت عکس بسازید. به این کار میگن، ساخت استوری‌بورد. استوری‌بورد از سکانس هایی که قراره پشت هم قرار بگیره و فیلم بشه.' },
      { type: 'text', value: 'نکته بعدی اینه که حتما جزئیات را توی پرامپت بنویسید. جزئیات کارگردانی ای که بالا گفته بودم. (تنظیمات صحنه و آب و هوا، سوژه و حرکت و سرعت، نوع نما، زاویه و حرکت دوربین، نورپردازی و بازتاب نور تصویر، صداها و متن دیالوگ و غیره...)' },
      { type: 'text', value: 'نکته آخر، حتما اگر ویدیوتون دیالوگ و متن فارسی داره، متن دیالوگ هارو با تنوین و علامت گذاری بنویسید. چون در غیر این صورت، ممکنه متن را هوش مصنوعی اشتباه بخونه و نتیجه مطلوبی به شما نده.' }
    ]
  },

{
  id: 'suno-ai-music',
  category: 'edu',
  title: 'ساخت موزیک حرفه‌ای با هوش مصنوعی!',
  date: '2026-12-05T16:40:00',
  thumbnail: null,
  tags: ['هوش مصنوعی', 'موسیقی', 'آموزش'],
  content: [
    { type: 'text', value: 'شاید اخیرا دیده باشید که موزیک های جذابی با هوش مصنوعی و با زبان فارسی با سبک های سنتی، پاپ، حتی رپ ساخته میشه و حتی در آگهی های بازرگانی صداوسیما کاربرد زیادی داشتن! اما حالا این موزیک ها چطور ساخته میشن؟' },
    { type: 'text', value: 'میشه هرکسی با گوشی تو دستش یک موزیک برای خودش داشته باشه؟ جواب شما بله است!' },
    { type: 'text', value: 'سایت [suno.com](https://suno.com) این کار را برای شما انجام میده! فقط یک موضوع برای ساخت موزیک و قافیه های طولانی کافیه! کاملا رایگان ولی با محدودیت های روزانه، میتوانید با این سایت، موزیک خود را بسازید. با صدای دلخواهتان، با سبکی که میخواهید.' },
    { type: 'text', value: 'فقط کافیه اول در سایت، با اکانت گوگل خود لاگین کنید و موزیک خودتون رو از بخش Create بسازید. میتوانید متن موزیک خود را با استفاده از چت‌جی‌بی‌تی، طبق موضوعی که دارید بسازید و یا یک متن خودتان خلق کنید.' },
    { type: 'text', value: 'همچنین اشعار شاعرهای بزرگ هم میتونید با سبک سنتی یا مدرن بازخوانی کنید. سایت، به خوبی متن فارسی را متوجه میشود و به خوبی بیان میکند. اما ترجیحا میتوانید کلمات گنگ را اعراب گذاری کنید.' },
    { type: 'text', value: 'در صفحه ساخت موزیک، علاوه بر متن، سایت یک پرامپت از شما میخواهد. این پرامپت را میتوانید اتوماتیک با خود سایت بسازید، یا از چت‌جی‌بی‌تی کمک بگیرید، یا با تایپ کردن سبک موسیقی (pop - rock - rap - jazz - hip hop) و صدای فرد (زن - مرد - نازک - ضخیم - کودکانه) و غیره جزئیات، بخش را کامل کنید.' },
    { type: 'text', value: 'میتوانید به هوش مصنوعی بگویید، قصد ساخت موزیک با سایت هوش مصنوعی را دارم. خود هوش مصنوعی، متناسب با موضوع، سبک موسیقی، متن موزیک و چند ترک متفاوت برای شما ایجاد میکند.' },
    { type: 'link', label: 'سایت Suno', url: 'https://suno.com', description: 'ساخت موزیک با هوش مصنوعی — رایگان' }
  ]
},

{
  id: 'chatgpt-cheatsheet',
  category: 'edu',
  title: 'چیت‌شیت کامل ChatGPT — ۴۵ اسلش کامند متن و تصویر',
  date: '2026-12-15T10:00:00',
  thumbnail: null,
  tags: ['ChatGPT', 'هوش مصنوعی', 'پرامپت', 'چیت‌شیت', 'آموزش'],
  content: [
    { type: 'text', value: 'چیت‌شیت (Cheat Sheet) چیه؟ به جای نوشتن ۲۰ تا ۳۰ خط پرامپت طولانی برای یه کار ساده، می‌تونی از کلیدواژه‌های آماده (Slash Commands) استفاده کنی. کافیه قبل از متنت یکی از این کدها رو بنویسی تا ChatGPT دقیقاً با همون شخصیت، لحن و ساختاری که می‌خوای جوابت رو بده.' },
    { type: 'quote', value: 'روی دکمه «کپی» هر کامند کلیک کن، مستقیم توی ChatGPT پیست کن و بعد از یه فاصله، متن خودت رو بنویس. حتی می‌تونی چند کامند رو با هم ترکیب کنی!', author: 'راهنمای استفاده' },
    { type: 'text', value: 'در این چیت‌شیت، ۳۰ اسلش کامند برای متن و ۱۵ اسلش کامند برای تصویر گردآوری شده — از شخصیت‌سازی و سئو تا ترمیم عکس‌های قدیمی و نورپردازی سینمایی.' },

    { type: 'heading', value: '🎭 شخصیت‌سازی و لحن' },
    { type: 'prompt', lang: 'en', title: 'نوشتن طبیعی و شبیه انسان', value: '/human' },
    { type: 'prompt', lang: 'en', title: 'پاسخ دقیق در سطح متخصص', value: '/expert' },
    { type: 'prompt', lang: 'en', title: 'تحلیل با ذهنیت یه بنیان‌گذار', value: '/ceo' },
    { type: 'prompt', lang: 'en', title: 'پیدا کردن نقاط ضعف و ایرادها', value: '/critic' },
    { type: 'prompt', lang: 'en', title: 'توضیح شفاف و ساده', value: '/teacher' },
    { type: 'prompt', lang: 'en', title: 'توضیح مثل اینکه من پنج ساله‌ام', value: '/eli5' },
    { type: 'prompt', lang: 'en', title: 'متن بازاریابی و فروش متقاعدکننده', value: '/copywriter' },

    { type: 'heading', value: '📝 تولید محتوا و سئو' },
    { type: 'prompt', lang: 'en', title: 'ایده‌های محتوای پربازدید و وایرال', value: '/viral' },
    { type: 'prompt', lang: 'en', title: 'نوشتن محتوای بهینه‌شده برای گوگل', value: '/seo' },
    { type: 'prompt', lang: 'en', title: 'خلاصه کردن متن‌های خیلی طولانی', value: '/summarize' },
    { type: 'prompt', lang: 'en', title: 'گسترش دادن و اضافه کردن جزئیات', value: '/expand' },
    { type: 'prompt', lang: 'en', title: 'ترجمه دقیق به هر زبانی', value: '/translate' },
    { type: 'prompt', lang: 'en', title: 'بهتر کردن گرامر و شفافیت متن', value: '/improve' },
    { type: 'prompt', lang: 'en', title: 'ساده‌تر و قابل‌فهم‌تر کردن', value: '/simplify' },

    { type: 'heading', value: '💻 برنامه‌نویسی و حل مسئله' },
    { type: 'prompt', lang: 'en', title: 'نوشتن کد با هر زبان برنامه‌نویسی', value: '/code' },
    { type: 'prompt', lang: 'en', title: 'پیدا کردن و رفع خطاهای کد', value: '/debug' },
    { type: 'prompt', lang: 'en', title: 'توضیح دادن کد خط به خط', value: '/explaincode' },
    { type: 'prompt', lang: 'en', title: 'برنامه‌ریزی بلندمدت و استراتژیک', value: '/strategy' },
    { type: 'prompt', lang: 'en', title: 'تحقیق عمیق و همه‌جانبه', value: '/research' },
    { type: 'prompt', lang: 'en', title: 'طوفان فکری و ایده‌های خلاقانه', value: '/brainstorm' },

    { type: 'heading', value: '📐 ساختار و فرمت' },
    { type: 'prompt', lang: 'en', title: 'کوتاه‌ترین و خلاصه‌ترین پاسخ ممکن', value: '/brief' },
    { type: 'prompt', lang: 'en', title: 'مقایسه کردن مزایا و معایب', value: '/compare' },
    { type: 'prompt', lang: 'en', title: 'ساخت لیست یا بولت‌پوینت مرتب', value: '/list' },
    { type: 'prompt', lang: 'en', title: 'تبدیل کردن اطلاعات به فرمت جدول', value: '/table' },
    { type: 'prompt', lang: 'en', title: 'ساخت طرح کلی و تیتربندی', value: '/outline' },
    { type: 'prompt', lang: 'en', title: 'بهتر کردن پرامپت خود شما', value: '/promptengineer' },

    { type: 'heading', value: '💼 کار و استخدام' },
    { type: 'prompt', lang: 'en', title: 'نوشتن ایمیل‌های خیلی حرفه‌ای', value: '/email' },
    { type: 'prompt', lang: 'en', title: 'نوشتن رزومه و نامه پوششی', value: '/coverletter' },
    { type: 'prompt', lang: 'en', title: 'آماده کردن شما برای سوالات مصاحبه', value: '/interview' },
    { type: 'prompt', lang: 'en', title: 'انگیزه و الهام‌بخشی', value: '/motivate' },

    { type: 'heading', value: '🛠 ترمیم و بازسازی تصویر' },
    { type: 'prompt', lang: 'en', title: 'احیای عکس‌های قدیمی و داغون', value: '/restore' },
    { type: 'prompt', lang: 'en', title: 'رنگی‌کردن تصاویر سیاه و سفید', value: '/colorize' },
    { type: 'prompt', lang: 'en', title: 'رفع خط‌وخش، لکه‌ها و پارگی‌ها', value: '/repair' },

    { type: 'heading', value: '💎 کیفیت و نور' },
    { type: 'prompt', lang: 'en', title: 'افزایش شدید رزولوشن بدون افت کیفیت', value: '/upscale' },
    { type: 'prompt', lang: 'en', title: 'بالابردن شفافیت، شارپنس و دیتیل کلی', value: '/enhance' },
    { type: 'prompt', lang: 'en', title: 'حذف گرین و نویزهای مزاحم', value: '/denoise' },
    { type: 'prompt', lang: 'en', title: 'بازتنظیم زاویه و روشنایی نور', value: '/relight' },
    { type: 'prompt', lang: 'en', title: 'نورپردازی دراماتیک و سینمایی', value: '/cinematic-lighting' },
    { type: 'prompt', lang: 'en', title: 'بالانس رنگ، کنتراست و White Balance', value: '/color-correct' },

    { type: 'heading', value: '✂️ دستکاری و روتوش' },
    { type: 'prompt', lang: 'en', title: 'روتوش نرم پوست و چهره', value: '/retouch' },
    { type: 'prompt', lang: 'en', title: 'واضح‌کردن و تفکیک جزئیات صورت', value: '/face-enhance' },
    { type: 'prompt', lang: 'en', title: 'پاک‌کردن یک‌کلیکه بک‌گراند', value: '/remove-background' },
    { type: 'prompt', lang: 'en', title: 'تعویض پس‌زمینه با محیط دلخواه', value: '/change-background' },
    { type: 'prompt', lang: 'en', title: 'حذف اشیا و افراد مزاحم از کادر', value: '/remove-object' },
    { type: 'prompt', lang: 'en', title: 'تغییر کامل استایل هنری عکس (سایبرپانک، وینتیج، کمیک و...)', value: '/restyle' },

    { type: 'heading', value: '🎁 ترفند پرو' },
    { type: 'prompt', lang: 'en', title: 'ترکیب کامندها — هم‌زمان ترمیم و رنگی‌کردن', value: '/restore + /colorize' },
    { type: 'text', value: 'می‌تونی کامندها رو با هم ترکیب کنی تا ChatGPT چند کار رو هم‌زمان انجام بده. مثلاً /restore + /colorize روی یه عکس قدیمی، هم ترمیمش می‌کنه و هم رنگی تحویل می‌ده. یا /seo + /viral که هم محتوای بهینه برای گوگل می‌نویسه و هم ایده‌ی وایرال می‌ده.' }
  ]
}

  
];
