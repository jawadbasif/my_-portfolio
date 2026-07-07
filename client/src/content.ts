export const content = {
  ar: {
    nav: {
      about: "نبذة تعريفية",
      projects: "المشاريع",
      skills: "المهارات",
      contact: "تواصل معي",
    },
    hero: {
      title: "جواد باسيف",
      subtitle: "مصمم تفاعل إنساني حاسوبي | باحث تجربة مستخدم",
      description:
        "متخصص في تصميم تجارب المستخدم ثنائية اللغة (العربية والإنجليزية) مع خبرة عميقة في بحث المستخدمين وتصميم الواجهات الشاملة. أحول الأفكار المعقدة إلى واجهات سهلة الاستخدام وممتعة.",
      cta: "استعرض مشاريعي",
    },
    about: {
      title: "نبذة تعريفية",
      description: `جواد باسيف مصمم تفاعل إنساني حاسوبي (HCI) وباحث تجربة مستخدم متخصص، يجمع بين الخبرة العميقة في تصميم تجارب المستخدم ثنائية اللغة (العربية والإنجليزية) ومهارات بحث قابلية الاستخدام المتقدمة. بخبرته في Figma، يقوم بتحويل الأفكار المعقدة إلى واجهات سهلة الاستخدام وممتعة، مع التركيز على تلبية احتياجات المستخدمين المتنوعة. يلتزم جواد بتقديم حلول تصميمية مبتكرة ومبنية على الأبحاث، تضمن أعلى معايير الجودة وسهولة الوصول.`,
    },
    projects: [
      {
        id: "mawqif",
        title: "تطبيق موقف — إعادة تصميم تجربة المستخدم",
        category: "دراسة حالة UX",
        image: "/manus-storage/jawad_project_mawqif_e8ee1c37.png",
        overview:
          "تطبيق موقف هو نظام للمواقف الذكية يهدف إلى تسهيل عملية البحث عن المواقف وحجزها. واجه التطبيق تحديات كبيرة في قابلية الاستخدام وتجربة المستخدم، مما أثر على رضا المستخدمين وكفاءة استخدامهم.",
        role: "قادت عملية تجربة المستخدم الشاملة من البداية إلى النهاية، بدءًا من البحث الأولي وتحديد شخصيات المستخدمين، مرورًا بإعادة هيكلة معمارية المعلومات ثنائية اللغة (العربية/الإنجليزية مع دعم RTL و LTR)، وصولاً إلى تصميم النماذج الأولية عالية الدقة واختبار قابلية الاستخدام.",
        process: [
          {
            phase: "البحث",
            description:
              "إجراء مقابلات مع المستخدمين، وتحليل المنافسين، وتحديد نقاط الألم والفرص.",
          },
          {
            phase: "التعريف",
            description:
              "بناء شخصيات المستخدمين، وتحديد متطلبات المشروع، وإعادة هيكلة معمارية المعلومات.",
          },
          {
            phase: "التصميم",
            description:
              "تطوير نماذج أولية متوسطة وعالية الدقة باستخدام Figma، مع الالتزام بمعايير ISO 9241-210:2019 و WCAG 2.1 AA.",
          },
          {
            phase: "الاختبار",
            description:
              "إجراء اختبارات قابلية الاستخدام مع 24 مشاركًا لتقييم التصميم وتحديد مجالات التحسين.",
          },
        ],
        results: [
          "تحسن بنسبة 86% في امتثال قواعس نيلسن الإرشادية (من 2.2/5 إلى 4.1/5)",
          "تقرير بحثي مفصل وتقرير قابلية الاستخدام",
          "نموذج أولي نهائي عالي الجودة",
        ],
        tools: ["Figma", "ISO 9241-210:2019", "WCAG 2.1 AA"],
      },
      {
        id: "uqu",
        title: "موقع جامعة أم القرى — تدقيق تصميم شامل",
        category: "تدقيق إمكانية الوصول",
        image: "/manus-storage/jawad_project_uqu_9d64580d.png",
        overview:
          "كان الهدف من هذا المشروع هو إجراء تدقيق شامل لإمكانية الوصول لموقع جامعة أم القرى، لضمان أن الموقع متاح لجميع المستخدمين، بمن فيهم ذوو الاحتياجات الخاصة.",
        role: "إجراء تدقيق شامل لإمكانية الوصول للموقع، مع التركيز على 4 مجالات قدرة رئيسية و 8 سيناريوهات إعاقة مختلفة. تحديد عدم الامتثال لمعايير WCAG وتقديم توصيات علاجية تتماشى مع معايير التكنولوجيا المساعدة.",
        findings: [
          "تحسين التباين اللوني لضمان قراءة النصوص",
          "توفير بدائل نصية للصور والعناصر المرئية",
          "تحسين التنقل باستخدام لوحة المفاتيح",
          "توفير تسميات توضيحية للفيديوهات",
          "تحسين هيكل العناوين والملاحة الدلالية",
        ],
        standards: ["WCAG 2.1 AA"],
      },
    ],
    skills: {
      research: {
        title: "بحث تجربة المستخدم",
        items: [
          "تقييم قابلية الاستخدام",
          "اختبار قابلية الاستخدام",
          "مقابلات المستخدمين",
          "تحليل هيوريستي (نيلسن)",
          "تدقيق إمكانية الوصول WCAG 2.1 AA",
        ],
      },
      design: {
        title: "تصميم الواجهة والتصميم المرئي",
        items: [
          "تصميم واجهة المستخدم",
          "التصميم المرئي",
          "هندسة المعلومات",
          "التصميم الشامل والمقنع",
          "تصميم تطبيقات الجوال",
          "تصميم تصور البيانات",
        ],
      },
      accessibility: {
        title: "إمكانية الوصول",
        items: ["WCAG 2.1 AA", "ISO 9241-210:2019", "التصميم الشامل"],
      },
      tools: {
        title: "الأدوات والتقنيات",
        items: [
          "Figma",
          "Microsoft Power BI",
          "Advanced Excel",
          "HTML, JavaScript, Java, Python",
        ],
      },
    },
    contact: {
      title: "تواصل معي",
      description:
        "أدعوكم للتواصل معي لاستكشاف كيف يمكن لخبرتي في تصميم تجربة المستخدم أن تساهم في نجاح مشاريعكم.",
      email: "jawadbasif@gmail.com",
      phone: "+966 56 258 1566",
      linkedin: "linkedin.com/in/jawad-basif-693b05310",
      location: "مكة، المملكة العربية السعودية",
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      title: "Jawad Basif",
      subtitle: "HCI Designer & UX Researcher",
      description:
        "Specialized in designing bilingual user experiences (Arabic/English) with deep expertise in user research and inclusive interface design. I transform complex ideas into intuitive, delightful interfaces that users love.",
      cta: "View My Work",
    },
    about: {
      title: "About Me",
      description: `Jawad Basif is an HCI-specialized designer and UX researcher with deep expertise in bilingual user experience design (Arabic/English) and advanced usability research skills. With proficiency in Figma, I transform complex ideas into intuitive, delightful interfaces while focusing on meeting diverse user needs. I'm committed to delivering innovative, research-driven design solutions that ensure the highest standards of quality and accessibility.`,
    },
    projects: [
      {
        id: "mawqif",
        title: "Mawqif Smart Parking App — UX Redesign",
        category: "UX Case Study",
        image: "/manus-storage/jawad_project_mawqif_e8ee1c37.png",
        overview:
          "Mawqif is a smart parking system designed to simplify the process of finding and booking parking spaces. The app faced significant usability challenges that impacted user satisfaction and efficiency.",
        role: "Led the end-to-end UX process from initial research and user persona definition, through bilingual information architecture restructuring (Arabic/English with RTL & LTR support), to high-fidelity prototype design and usability testing.",
        process: [
          {
            phase: "Research",
            description:
              "Conducted user interviews, competitive analysis, and identified pain points and opportunities.",
          },
          {
            phase: "Define",
            description:
              "Built user personas, defined project requirements, and restructured information architecture.",
          },
          {
            phase: "Design",
            description:
              "Developed mid and high-fidelity prototypes in Figma, adhering to ISO 9241-210:2019 and WCAG 2.1 AA standards.",
          },
          {
            phase: "Test",
            description:
              "Conducted usability testing with 24 participants to evaluate the design and identify improvement areas.",
          },
        ],
        results: [
          "86% improvement in Nielsen heuristic compliance (2.2 → 4.1/5)",
          "Comprehensive research synthesis and usability report",
          "High-quality final prototype",
        ],
        tools: ["Figma", "ISO 9241-210:2019", "WCAG 2.1 AA"],
      },
      {
        id: "uqu",
        title: "Umm Al-Qura University Website — Inclusive Design Audit",
        category: "Accessibility Audit",
        image: "/manus-storage/jawad_project_uqu_9d64580d.png",
        overview:
          "Conducted a comprehensive accessibility audit of Umm Al-Qura University's website to ensure it is accessible to all users, including those with disabilities.",
        role: "Performed comprehensive accessibility audit across 4 ability domains and 8 disability scenarios. Identified WCAG non-conformances and proposed remediation aligned with assistive technology standards.",
        findings: [
          "Enhanced color contrast for text readability",
          "Provided text alternatives for images and visual elements",
          "Improved keyboard navigation",
          "Added captions for video content",
          "Improved heading structure and semantic navigation",
        ],
        standards: ["WCAG 2.1 AA"],
      },
    ],
    skills: {
      research: {
        title: "UX Research",
        items: [
          "Usability Evaluation",
          "Usability Testing",
          "User Interviews",
          "Heuristic Analysis (Nielsen)",
          "WCAG 2.1 AA Accessibility Audits",
        ],
      },
      design: {
        title: "UI & Visual Design",
        items: [
          "User Interface Design",
          "Visual Design",
          "Information Architecture",
          "Inclusive & Persuasive Design",
          "Mobile Application Design",
          "Data Visualization Design",
        ],
      },
      accessibility: {
        title: "Accessibility",
        items: ["WCAG 2.1 AA", "ISO 9241-210:2019", "Inclusive Design"],
      },
      tools: {
        title: "Tools & Tech",
        items: [
          "Figma",
          "Microsoft Power BI",
          "Advanced Excel",
          "HTML, JavaScript, Java, Python",
        ],
      },
    },
    contact: {
      title: "Get In Touch",
      description:
        "I'd love to hear from you. Let's explore how my UX expertise can contribute to your project's success.",
      email: "jawadbasif@gmail.com",
      phone: "+966 56 258 1566",
      linkedin: "linkedin.com/in/jawad-basif-693b05310",
      location: "Mecca, Saudi Arabia",
    },
  },
};
