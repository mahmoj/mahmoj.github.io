const AUTHOR = {
  name: 'مهدی مجاهد',
  handle: 'mahmoj_ir',
  avatar: 'م'
};

const POSTS = [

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

];
