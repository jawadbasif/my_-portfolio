export type Lang = "ar" | "en";

export const links = {
  rakna: "https://radiant-cheesecake-8c3338.netlify.app/",
  linkedin: "https://www.linkedin.com/in/jawad-basif-693b05310",
  github: "https://github.com/jawadbasif",
  email: "jawadbasif@gmail.com",
};

const ar = {
  name: "جواد باسيف",
  nav: { about: "عني", projects: "المشاريع", skills: "المهارات", contact: "تواصل معي" },
  other: "English",
  skip: "انتقل إلى المحتوى",
  hero: {
    status: "متاح للعمل",
    subtitle: "مصمم تجربة مستخدم، وطالب سنة أخيرة في تفاعل الإنسان مع الحاسب",
    text: "أصمّم خدمات رقمية يفهمها المستعجل وكبير السن، ومن يقرأ بالعربية أو بالإنجليزية.",
    cta: "جرّب مشروع ركنة",
    cta2: "تعرّف عليّ",
    alt1: "الشاشة الرئيسية لتطبيق ركنة بالعربية",
    alt2: "الشاشة نفسها بالإنجليزية، معكوسة الاتجاه",
  },
  about: {
    title: "بدأت من الميدان، ثم وصلت إلى التصميم",
    text: [
      "أنا جواد، أدرس تفاعل الإنسان مع الحاسب في قسم هندسة البرمجيات بجامعة أم القرى، وأتخرج في 2027.",
      "قبل التصميم نظّمت مخزون التموين في قطار الحرمين السريع، وأعددت تقارير جاهزية المخيمات قبل الحج، وجهّزت أجهزة الفرق الميدانية في الموسم. هناك رأيت كيف يستخدم الناس التقنية وهم تحت ضغط حقيقي، وهذا ما يوجّه تصميمي اليوم.",
      "وخارج الدراسة، أحب بناء منتجات يستخدمها الناس فعلًا.",
    ],
    pathTitle: "محطاتي",
    path: [
      ["2026", "برنامج جدة التاريخية، وزارة الثقافة", "متدرب تقنية معلومات وتصميم UI/UX. أعمل على الموقع الإلكتروني، وشاركت بأفكار لتحسين منصة وصل."],
      ["2026", "ألماسية، موسم الحج", "أخصائي دعم تقني. جهّزت الحواسيب والطابعات وأجهزة Zebra للفرق الميدانية."],
      ["2025", "رحلات ومنافع", "تابعت جاهزية المخيمات في المشاعر المقدسة، وأعددت تقاريرها ومخططاتها."],
      ["2024", "قطار الحرمين السريع", "أمين مستودع لدى شركة أبو الجدايل، مسؤول عن مخزون التموين."],
    ],
  },
  projects: { title: "بعض مشاريعي" },
  rakna: {
    title: "ركنة: جرّبها بنفسك",
    text: "نسخة مستقلة عملت عليها وحدي، ومنفصلة عن نسخة مشروع التخرج. تساعدك على إيجاد الموقف وحجزه ودفعه، ويتغير شكلها مع مواسم السعودية.",
    start: "ابدأ التجربة",
    open: "افتحها في صفحة مستقلة",
    frame: "نموذج ركنة التفاعلي",
    howTitle: "ماذا تجرّب؟",
    how: [
      "ادخل بأي رقم يبدأ بـ 05، ورمز التحقق هو 1234.",
      "أضف سيارة، ثم ابدأ جلسة وقوف.",
      "من «الحساب»، افتح «ثيم الموسم» واختر رمضان أو الحج.",
      "بدّل اللغة، ولاحظ كيف ينعكس التصميم كاملًا.",
    ],
    note: "كل البيانات تجريبية ولا يوجد دفع حقيقي، وقد يطلب التطبيق إذن الموقع. استعنت بأدوات الذكاء الاصطناعي في كتابة الكود.",
    seasons: [["ram", "رمضان"], ["eid", "العيد"], ["har", "الحج"], ["nat", "اليوم الوطني"]],
    resTitle: "الفكرة بدأت من مشروع التخرج",
    resText: "مع فريق من ستة طلاب، أعدنا تصميم تجربة تطبيق موقف. شارك 54 مستخدمًا في الاستبيان، ثم اختبرنا نموذجين مع 36 و38 مشاركًا. هذه نتائج نسخة الفريق:",
    res: [
      ["70.3", "85.3", "درجة سهولة الاستخدام (SUS) من 100"],
      ["67.5", "80.0", "الدرجة نفسها لعمر 45 فأكثر"],
      ["90.5%", "95.0%", "المهام المكتملة"],
    ],
    from: "كانت",
    limit: "30 من أصل 38 مشاركًا جرّبوا النموذج الأول قبلها، ونسختي المستقلة لم تُختبر مع مستخدمين بعد.",
  },
  more: [
    { title: "نقطة: نظام كاشير للمطاعم والمقاهي", tag: "Next.js · PostgreSQL", text: "شاشة كاشير بأزرار كبيرة وخطوات قليلة، لأن كل ضغطة زائدة تكلّف وقتًا في الزحمة.", points: ["لوحة طلبات مباشرة", "قائمة طعام برمز QR", "فاتورة ضريبية مبسطة"] },
    { title: "البيجر الرقمي", tag: "HTML · JavaScript · Node.js", text: "بديل لأجهزة النداء في المطاعم. يتابع العميل طلبه من جواله بدون تحميل تطبيق.", points: ["مسح الرمز ثم متابعة الطلب", "تنبيه عند الجاهزية"] },
  ],
  skills: {
    title: "المهارات",
    groups: [
      ["أبحاث المستخدم", "الاستبيانات واختبار سهولة الاستخدام، والتقييم بمعايير نيلسن، وتحليل النتائج"],
      ["التصميم", "Figma، النماذج الأولية، هندسة المعلومات، الواجهات العربية والإنجليزية"],
      ["سهولة الوصول", "تطبيق معايير WCAG، والتصميم الشامل"],
      ["التقنية", "HTML وCSS وJavaScript وNext.js وNode.js وPostgreSQL وPower BI وExcel"],
    ],
  },
  contact: { title: "لنتعارف", text: "متاح للعمل. راسلني عن وظيفة أو مشروع أو حتى سؤال.", email: "البريد", place: "مكة وجدة، السعودية" },
};

const en: typeof ar = {
  name: "Jawad Basif",
  nav: { about: "About", projects: "Projects", skills: "Skills", contact: "Contact" },
  other: "العربية",
  skip: "Skip to content",
  hero: {
    status: "Available for work",
    subtitle: "UX designer and final-year Human-Computer Interaction student",
    text: "I design digital services that make sense to someone in a hurry, to an older user, and to people reading in Arabic or English.",
    cta: "Try RAKNA",
    cta2: "Get to know me",
    alt1: "RAKNA home screen in Arabic",
    alt2: "The same screen in English, mirrored",
  },
  about: {
    title: "I started in the field, then found design",
    text: [
      "I'm Jawad. I study Human-Computer Interaction in the Software Engineering department at Umm Al-Qura University, and I graduate in 2027.",
      "Before design, I managed catering stock for the Haramain High-Speed Railway, prepared camp-readiness reports ahead of Hajj, and set up devices for field teams during the season. I saw how people use technology under real pressure, and that guides my design today.",
      "Outside my studies, I like building products people actually use.",
    ],
    pathTitle: "Where I've worked",
    path: [
      ["2026", "Historic Jeddah Program, Ministry of Culture", "IT and UI/UX design intern. I work on the website and contributed ideas for improving the Wsl platform."],
      ["2026", "Almasiah, Hajj season", "IT support specialist. I set up computers, printers and Zebra devices for field teams."],
      ["2025", "Rehlat wa Manafe", "I tracked camp readiness across the Holy Sites and prepared the reports and site plans."],
      ["2024", "Haramain High-Speed Railway", "Storekeeper with Abu Aljadayel, responsible for catering stock."],
    ],
  },
  projects: { title: "Some of my projects" },
  rakna: {
    title: "RAKNA: try it yourself",
    text: "An independent version I made on my own, separate from the graduation project. It helps you find, book and pay for parking, and its look changes with the Saudi seasons.",
    start: "Start the demo",
    open: "Open it in its own page",
    frame: "Interactive RAKNA prototype",
    howTitle: "What to try",
    how: [
      "Tap English at the top, then sign in with any number starting 05. The code is 1234.",
      "Add a car, then start a parking session.",
      "In Account, open Seasonal theme and pick Ramadan or Hajj.",
      "Switch the language and watch the whole layout mirror.",
    ],
    note: "All data is sample data and no real payment is made. The app may ask for your location. I used AI tools to help write the code.",
    seasons: [["ram", "Ramadan"], ["eid", "Eid"], ["har", "Hajj"], ["nat", "National Day"]],
    resTitle: "The idea began as a graduation project",
    resText: "In a team of six, we redesigned the Mawgif parking experience. We surveyed 54 users, then tested two prototypes with 36 and 38 people. These are the results for the team's version:",
    res: [
      ["70.3", "85.3", "Usability score (SUS), out of 100"],
      ["67.5", "80.0", "The same score for ages 45 and over"],
      ["90.5%", "95.0%", "Tasks completed"],
    ],
    from: "was",
    limit: "30 of the 38 people had already used the first prototype, and my independent version has not been tested with users yet.",
  },
  more: [
    { title: "Nuqta: point of sale for restaurants and cafés", tag: "Next.js · PostgreSQL", text: "A cashier screen with large buttons and few steps, because every extra tap costs time in a rush.", points: ["Live order board", "QR menu", "Simplified tax invoice"] },
    { title: "Digital Pager", tag: "HTML · JavaScript · Node.js", text: "A replacement for restaurant pagers. Customers follow their order on their own phone, with no app to install.", points: ["Scan, then follow the order", "Alert when it is ready"] },
  ],
  skills: {
    title: "Skills",
    groups: [
      ["User research", "Surveys, usability testing, Nielsen heuristic evaluation and analysis"],
      ["Design", "Figma, prototyping, information architecture, Arabic and English interfaces"],
      ["Accessibility", "Applying WCAG and inclusive design"],
      ["Technology", "HTML, CSS, JavaScript, Next.js, Node.js, PostgreSQL, Power BI and Excel"],
    ],
  },
  contact: { title: "Let's get to know each other", text: "I'm available for work. Write to me about a role, a project or just a question.", email: "Email", place: "Makkah and Jeddah, Saudi Arabia" },
};

export const content = { ar, en };
