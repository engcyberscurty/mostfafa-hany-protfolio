import { Translations, Project, SkillCategory, EducationItem } from './types';

export const englishTranslations: Translations = {
  navHome: 'Home',
  navAbout: 'About',
  navSkills: 'Skills',
  navDashboard: 'Analytics Demo',
  navProjects: 'Projects',
  navEducation: 'Education',
  navContact: 'Contact',
  langToggleLabel: 'العربية',
  themeToggleDark: 'Dark Mode',
  themeToggleLight: 'Light Mode',

  heroGreeting: 'Hello, I am',
  heroName: 'Mostafa Hany Ali',
  heroTitle: 'Data Analyst & Media Buyer',
  heroSubtitle: 'Bridging the gap between raw data, target marketing, and elegant user interfaces to drive business growth.',
  heroCtaContact: 'Get In Touch',
  heroCtaViewWork: 'View Work',
  heroStatsAnalyses: 'Data Reports',
  heroStatsCampaigns: 'Ad Campaigns',
  heroStatsInterfaces: 'Web Interfaces',

  aboutHeading: 'About Me',
  aboutText: 'I am an entry-level professional with a robust multi-disciplinary foundation spanning Media Buying, Data Analysis, and Front-End Development. I specialize in looking at raw figures, identifying consumer behavior patterns, structuring paid advertising campaigns, and crafting clean, responsive, and intuitive web interfaces. Passionate about learning, I excel in high-speed data tasks, writing SQL/Python scripts, and turning numbers into visually compelling business intelligence dashboards.',
  aboutHighlightsTitle: 'My Core Focus Areas',
  aboutHighlight1: 'Data Analysis & Visualizations to uncover actionable business growth opportunities.',
  aboutHighlight2: 'Marketing & Media Buying structures optimizing CTR, CPC, and ROI metrics.',
  aboutHighlight3: 'Responsive Web Interfaces engineered for fast performance and cross-device fluidity.',
  aboutContactCardTitle: 'Direct Information',
  aboutEmail: 'Email',
  aboutPhone: 'Phone',
  aboutLocation: 'Location',
  aboutDownloadCv: 'View PDF Resume',

  skillsHeading: 'Professional Skills',
  skillsSubheading: 'A curated breakdown of my technical competencies and capabilities.',
  skillsDataTitle: 'Data & Analytics',
  skillsDevTitle: 'Web Development',
  skillsMarketingTitle: 'Marketing & Media Buying',
  skillsSoftTitle: 'Software & Core Skills',

  dashboardTitle: 'Interactive Ad Performance Simulator',
  dashboardSubheading: 'An analyst-oriented playground to calculate key advertising metrics dynamically. Adjust the sliders to see immediate shifts in ROI and CPC.',
  dashboardSpend: 'Ad Spend ($)',
  dashboardImpressions: 'Impressions',
  dashboardClicks: 'Clicks',
  dashboardConversions: 'Conversions',
  dashboardRevenue: 'Revenue ($)',
  dashboardMetricsTitle: 'Key Performance Indicators (KPIs)',
  dashboardChartTitle: 'Campaign Health Overview',
  dashboardCalculate: 'Simulate Campaign',
  dashboardReset: 'Reset to Baseline',
  dashboardFormulaCtr: 'CTR = (Clicks / Impressions) × 100',
  dashboardFormulaCpc: 'CPC = Spend / Clicks',
  dashboardFormulaRoi: 'ROI = ((Revenue - Spend) / Spend) × 100',
  dashboardInteractiveAlert: 'Success! Campaign ROI is positive.',

  projectsHeading: 'Featured Projects',
  projectsSubheading: 'Explore interactive demonstrations and case studies showcasing my hybrid skillset.',
  projectTabAll: 'All Work',
  projectTabData: 'Data Analytics',
  projectTabDev: 'Web Dev',
  projectTabMarketing: 'Media Buying',
  projectInteractiveDemoBtn: 'Launch Live Demo',
  projectCloseDemoBtn: 'Close Demo',
  projectMockDataCleanTitle: 'Interactive Data Cleaning & SQL Simulator',
  projectRawDataLabel: 'Raw Dirty Dataset (Missing Values, Duplicates)',
  projectCleanDataLabel: 'Clean Dataset (Normalized & Formatted)',
  projectCleanBtn: 'Run SQL & Python Cleaning Script',
  projectResetBtn: 'Reset Dataset',

  educationHeading: 'Education & Studies',
  educationSubheading: 'Academic background and coursework specializing in business information technology.',

  contactHeading: 'Let\'s Collaborate',
  contactSubheading: 'Are you looking to hire a data-driven specialist or collaborate on a project? Send a message!',
  contactNameLabel: 'Your Name',
  contactEmailLabel: 'Your Email',
  contactSubjectLabel: 'Subject',
  contactMessageLabel: 'Message Description',
  contactSubmitBtn: 'Send Message',
  contactSuccessMsg: 'Thank you! Your message was saved. Since you are in the browser preview, you can view your message in the "Local Message Inbox" below.',
  contactInboxTitle: 'Local Message Inbox (Recruiter Panel)',
  contactInboxEmpty: 'No messages received yet. Submit the form above to see them live here!',
  contactInboxDelete: 'Delete',
  contactInboxPrivacyNote: 'Note: Messages are securely saved in your browser\'s local storage.',

  footerCopyright: 'Copyright © 2026 Mostafa Hany Ali. All rights reserved.',
  footerRights: 'Crafted with premium React & Tailwind.'
};

export const arabicTranslations: Translations = {
  navHome: 'الرئيسية',
  navAbout: 'من أنا',
  navSkills: 'المهارات',
  navDashboard: 'محاكاة التحليلات',
  navProjects: 'المشاريع',
  navEducation: 'التعليم',
  navContact: 'اتصل بي',
  langToggleLabel: 'English',
  themeToggleDark: 'الوضع الداكن',
  themeToggleLight: 'الوضع المضيء',

  heroGreeting: 'مرحباً، أنا',
  heroName: 'مصطفى هاني علي',
  heroTitle: 'محلل بيانات وأخصائي شراء مساحات إعلانية',
  heroSubtitle: 'أجمع بين البيانات الضخمة، والتسويق الرقمي المستهدف، وتصميم واجهات الويب لتسريع نمو الأعمال.',
  heroCtaContact: 'اتصل بي',
  heroCtaViewWork: 'عرض أعمالي',
  heroStatsAnalyses: 'تقارير بيانات',
  heroStatsCampaigns: 'حملات إعلانية',
  heroStatsInterfaces: 'واجهات ويب',

  aboutHeading: 'من أنا',
  aboutText: 'أنا محترف مبتدئ متميز بخلفية متعددة التخصصات تجمع بين تحليل البيانات، شراء المساحات الإعلانية (Media Buying)، وتطوير واجهات المستخدم (Front-End Development). أختص بقراءة الأرقام الخام، تحديد سلوكيات المستهلكين، وهيكلة الحملات الإعلانية المدفوعة، بالإضافة لبناء واجهات ويب سريعة الاستجابة وسهلة الاستخدام. شغوف بالتعلم ومتميز في معالجة البيانات بكفاءة وسرعة، وكتابة الأكواد بـ SQL و Python لتحويل الأرقام إلى لوحات تحكم مرئية تفاعلية تدعم اتخاذ القرارات الذكية.',
  aboutHighlightsTitle: 'ركائز تركيزي الأساسية',
  aboutHighlight1: 'تحليل البيانات وتصميم الرسوم التوضيحية لتحديد فرص النمو المتاحة للشركات.',
  aboutHighlight2: 'هيكلة وإدارة الحملات الإعلانية المدفوعة مع تحسين مستمر لمعدلات النقر والتكلفة والعائد.',
  aboutHighlight3: 'تطوير واجهات ويب متكاملة، سريعة الاستجابة ومتناسقة تماماً مع مختلف الأجهزة والشاشات.',
  aboutContactCardTitle: 'معلومات التواصل المباشر',
  aboutEmail: 'البريد الإلكتروني',
  aboutPhone: 'الهاتف',
  aboutLocation: 'الموقع',
  aboutDownloadCv: 'عرض السيرة الذاتية PDF',

  skillsHeading: 'المهارات المهنية',
  skillsSubheading: 'تقسيم تفصيلي لمهاراتي التقنية والشخصية وقدراتي في شتى المجالات.',
  skillsDataTitle: 'البيانات والتحليلات',
  skillsDevTitle: 'تطوير الويب',
  skillsMarketingTitle: 'التسويق وشراء الإعلانات',
  skillsSoftTitle: 'البرمجيات والمهارات الشخصية',

  dashboardTitle: 'جهاز محاكاة أداء الحملات الإعلانية',
  dashboardSubheading: 'مساحة تفاعلية مخصصة للمحللين لحساب مؤشرات الأداء الإعلانية ديناميكياً. قم بتحريك المؤشرات لمشاهدة تأثيرها الفوري على العائد وتكلفة النقرة.',
  dashboardSpend: 'الميزانية المنفقة ($)',
  dashboardImpressions: 'عدد مرات الظهور (Impressions)',
  dashboardClicks: 'النقرات (Clicks)',
  dashboardConversions: 'التحويلات الناجحة (Conversions)',
  dashboardRevenue: 'العوائد الإجمالية ($)',
  dashboardMetricsTitle: 'مؤشرات الأداء الرئيسية (KPIs)',
  dashboardChartTitle: 'مخطط كفاءة وأداء الحملة',
  dashboardCalculate: 'بدء المحاكاة',
  dashboardReset: 'إعادة تعيين للقيم الأساسية',
  dashboardFormulaCtr: 'معدل النقر = (النقرات ÷ مرات الظهور) × 100',
  dashboardFormulaCpc: 'تكلفة النقرة = الميزانية المنفقة ÷ النقرات',
  dashboardFormulaRoi: 'العائد على الاستثمار = ((العوائد - الميزانية) ÷ الميزانية) × 100',
  dashboardInteractiveAlert: 'رائع! العائد على الاستثمار إيجابي وممتاز.',

  projectsHeading: 'المشاريع المميزة',
  projectsSubheading: 'استكشف عينات ومحاكاة حية من مشروعاتي التي تعكس تداخل مهاراتي التقنية.',
  projectTabAll: 'جميع الأعمال',
  projectTabData: 'تحليل البيانات',
  projectTabDev: 'تطوير الويب',
  projectTabMarketing: 'شراء الإعلانات',
  projectInteractiveDemoBtn: 'تشغيل المحاكاة التفاعلية',
  projectCloseDemoBtn: 'إغلاق المحاكاة',
  projectMockDataCleanTitle: 'محاكي معالجة البيانات وتنقية السجلات (SQL & Python)',
  projectRawDataLabel: 'البيانات الخام الأصلية (تحتوي على تكرارات وخلايا فارغة)',
  projectCleanDataLabel: 'البيانات المنقحة بعد المعالجة والفلترة والتنسيق',
  projectCleanBtn: 'تشغيل كود تنظيف البيانات (SQL & Python)',
  projectResetBtn: 'إعادة تعيين البيانات',

  educationHeading: 'التعليم والدراسة',
  educationSubheading: 'الخلفية الأكاديمية والمناهج التعليمية المتخصصة في تكنولوجيا نظم المعلومات الإدارية.',

  contactHeading: 'لنعمل معاً',
  contactSubheading: 'هل تبحث عن متخصص يعتمد على البيانات أو ترغب في بدء مشروع جديد؟ أرسل رسالتك الآن!',
  contactNameLabel: 'اسمك الكريم',
  contactEmailLabel: 'بريدك الإلكتروني',
  contactSubjectLabel: 'الموضوع',
  contactMessageLabel: 'تفاصيل الرسالة',
  contactSubmitBtn: 'إرسال الرسالة',
  contactSuccessMsg: 'شكرًا لك! تم حفظ رسالتك بنجاح. نظراً لأنك في بيئة تجريبية، يمكنك تصفح رسالتك الواردة في "صندوق الوارد المحلي" بالأسفل مباشرة.',
  contactInboxTitle: 'صندوق الرسائل المستلمة محلياً (لوحة تحكم مسؤول التوظيف)',
  contactInboxEmpty: 'لم يتم استلام أي رسائل بعد. جرب إرسال رسالة من النموذج أعلاه لتراها فوراً هنا!',
  contactInboxDelete: 'حذف',
  contactInboxPrivacyNote: 'ملاحظة: يتم حفظ الرسائل محلياً في متصفحك بشكل آمن عبر Local Storage.',

  footerCopyright: 'حقوق الطبع والنشر © 2026 مصطفى هاني علي. كل الحقوق محفوظة.',
  footerRights: 'تم التطوير باستخدام React و Tailwind المتقدم.'
};

export const englishProjects = (t: Translations): Project[] => [
  {
    id: 'campaign-dashboard',
    title: 'Ad Campaign ROI Analyzer',
    category: 'marketing',
    description: 'An interactive analytical dashboard mimicking full performance structures of digital channels (Facebook, Google).',
    longDescription: 'This analytical simulator project bridges the gap between Media Buying campaigns and pure Data Analysis. It leverages critical formulas to calculate click-through rates (CTR), conversion costs, cost per acquisition (CPA), and overall Return on Investment (ROI). This proves hands-on mastery over campaign monitoring and basic budget adjustments.',
    tags: ['Media Buying', 'Data Analysis', 'Excel Formulas', 'ROI Optimization'],
    metrics: [
      { label: 'Calculated CTR', value: 'Dynamic' },
      { label: 'Budget Optimization', value: 'Interactive' },
      { label: 'Formulas Mastered', value: 'CTR, CPC, ROI' }
    ]
  },
  {
    id: 'data-cleaner',
    title: 'SQL Data Cleansing Pipeline',
    category: 'data',
    description: 'A visual interactive showcase depicting Python & SQL procedures for purging, standardizing, and deduplicating raw customer files.',
    longDescription: 'Raw, dirty enterprise files pose major risks to business decisions. This interactive cleaning pipeline allows recruiters to run automated SQL-like transformations on unstructured data, showcasing real-time data cleaning, format parsing, and schema alignment. It represents typical pandas/SQL pipeline designs.',
    tags: ['Python Pandas', 'SQL Queries', 'Data Wrangling', 'Excel Automation'],
    metrics: [
      { label: 'Duplicate Rate Removed', value: '100%' },
      { label: 'Null Values Fixed', value: 'Automatic' },
      { label: 'Data Quality Score', value: '99.8%' }
    ]
  },
  {
    id: 'responsive-portfolio',
    title: 'Clean Front-End Core Interfaces',
    category: 'dev',
    description: 'Responsive, fast, and accessible single-screen web UI demonstrating deep visual and structural mastery over HTML, CSS, and modern JS.',
    longDescription: 'A custom frontend user interface showcasing high fidelity visual rhythm, strict mobile-first design, fluid layouts, and beautiful typography. It utilizes modern practices, zero visual clutter, and accessible touch targets to deliver high-converting landing pages for marketing needs.',
    tags: ['HTML5', 'CSS3 Grid', 'JavaScript ES6', 'Responsive Web UI'],
    metrics: [
      { label: 'Lighthouse Performance', value: '100/100' },
      { label: 'Mobile Fluidity', value: 'Excellent' },
      { label: 'Structure Style', value: 'Tailwind Modern' }
    ]
  }
];

export const arabicProjects = (t: Translations): Project[] => [
  {
    id: 'campaign-dashboard',
    title: 'محلل العائد على الاستثمار للحملات الإعلانية',
    category: 'marketing',
    description: 'لوحة تحكم تفاعلية تحاكي الهيكل التحليلي الكامل للقنوات الرقمية المدفوعة (فيسبوك وجوجل).',
    longDescription: 'يربط هذا المشروع المحاكي بين مهارات شراء المساحات الإعلانية والتحليل الفعلي للبيانات الميزانية المخصصة. يوظف المشروع معادلات تسويقية هامة مثل معدل النقر وحساب تكلفة التحويل، وتكلفة الاستحواذ، ومجمل العائد الإعلاني، مما يبرز التمكن العملي من إدارة ومراقبة ميزانيات التسويق بذكاء.',
    tags: ['شراء إعلانات', 'تحليل البيانات', 'معادلات إكسل', 'تحسين الاستثمار'],
    metrics: [
      { label: 'معدل النقر المحسوب', value: 'تفاعلي' },
      { label: 'تحسين الميزانية', value: 'ديناميكي' },
      { label: 'المعادلات المستخدمة', value: 'CTR, CPC, ROI' }
    ]
  },
  {
    id: 'data-cleaner',
    title: 'أنبوب تنقية وهيكلة البيانات بـ SQL',
    category: 'data',
    description: 'عرض تفاعلي لتطبيق خطوات Python و SQL لتصفية وتنظيف ملفات العملاء الخام من التكرار والبيانات المفقودة.',
    longDescription: 'تمثل البيانات غير المنقحة خطراً كبيراً على اتخاذ القرارات في المؤسسات. يتيح هذا المحاكي التفاعلي لمسؤولي التوظيف تصفير تكرارات عشوائية في البيانات، وإصلاح الحقول الفارغة ومعاينة جودة السجلات النهائية في ثوانٍ، مما يوضح مهارات استخدام لغة SQL ومكتبة Pandas لإعداد بيانات نظيفة وموثوقة.',
    tags: ['بايثون Pandas', 'استعلامات SQL', 'تنقية البيانات', 'أتمتة إكسل'],
    metrics: [
      { label: 'إزالة التكرار', value: '100%' },
      { label: 'إصلاح القيم الفارغة', value: 'تلقائي' },
      { label: 'مؤشر دقة البيانات', value: '99.8%' }
    ]
  },
  {
    id: 'responsive-portfolio',
    title: 'واجهات مستخدم متجاوبة فائقة الأداء',
    category: 'dev',
    description: 'واجهة ويب متكاملة تتصف بالسرعة الفائقة والتجاوب الكامل مع الهواتف، مستخدمة أفضل معايير التصميم الحديث.',
    longDescription: 'واجهة أمامية عالية الدقة والجمال البصري، تم بناؤها بالتركيز على تجربة الأجهزة المحمولة أولاً، مما يوفر تصفحاً غاية في السلاسة والسرعة. مثالية لإنشاء صفحات هبوط تسويقية ذات فاعلية ومعدلات تحويل مرتفعة تلائم متطلبات مشاريع الإعلانات.',
    tags: ['واجهات HTML5', 'تنسيق CSS Grid', 'لغة جافا سكريبت', 'تصميم متجاوب'],
    metrics: [
      { label: 'مؤشر أداء Lighthouse', value: '100/100' },
      { label: 'سلاسة الهواتف', value: 'ممتاز' },
      { label: 'طريقة التنسيق', value: 'تايلوند عصري' }
    ]
  }
];

export const getSkillCategories = (t: Translations): SkillCategory[] => [
  {
    title: t.skillsDataTitle,
    skills: [
      { name: 'SQL (Structured Query Language)', level: 85, info: 'Data selection, joins, filtering, grouping data and writing analysis queries.' },
      { name: 'Python for Data Analysis', level: 75, info: 'Data manipulation utilizing basic Pandas, NumPy, and clean scripting structures.' },
      { name: 'Power BI', level: 70, info: 'Creating clean visual dashboards, building basic data relationships, and reports.' },
      { name: 'Advanced Microsoft Excel', level: 90, info: 'Data cleaning, formatting, pivot tables, lookup formulas, and chart summaries.' },
      { name: 'Data Entry & Speed Operations', level: 95, info: 'Rapid input with focus, 100% precision, validation, and layout organization.' }
    ]
  },
  {
    title: t.skillsMarketingTitle,
    skills: [
      { name: 'Media Buying Fundamentals', level: 80, info: 'Understanding of paid campaign systems, structures, and audience setups.' },
      { name: 'Campaign Setup & Targeting', level: 75, info: 'Designing simple, logical ad structures and demographic grouping filters.' },
      { name: 'Performance Analysis (Metrics)', level: 85, info: 'Continuous tracking and computation of CTR, CPC, CPM, CPA, and ROI.' },
      { name: 'Budget Optimization Concepts', level: 70, info: 'Allocating spends intelligently to maximize positive returns and cut waste.' }
    ]
  },
  {
    title: t.skillsDevTitle,
    skills: [
      { name: 'HTML5 & Document Semantics', level: 90, info: 'Writing clean, structured markup prioritizing clarity and modern elements.' },
      { name: 'CSS3 & Modern Layouts (Grid/Flex)', level: 85, info: 'Creating precise pixel alignments, animations, and high responsiveness.' },
      { name: 'JavaScript (ES6+)', level: 75, info: 'Implementing custom interactive events, form handlers, and responsive states.' },
      { name: 'Responsive & Mobile-Friendly UI', level: 90, info: 'Strict adaptation across screen grids (Mobile, Tablet, Desktop) with Tailwind.' }
    ]
  },
  {
    title: t.skillsSoftTitle,
    skills: [
      { name: 'Microsoft Office (Word, PowerPoint)', level: 85, info: 'Designing clean document proposals and engaging presentation decks.' },
      { name: 'English (Professional - B2)', level: 80, info: 'Fluent reading, professional writing, and clear verbal communication skills.' },
      { name: 'Analytical Thinking & Logic', level: 95, info: 'Deductive reasoning, breakdown of complicated figures, and structured approach.' },
      { name: 'Fast Learner & Adaptability', level: 90, info: 'Absorbing fresh technical workflows and tools quickly, with deep attention to detail.' }
    ]
  }
];

export const getEducationData = (t: Translations): EducationItem[] => [
  {
    degree: 'Bachelor of Business Information Systems',
    institution: 'Business Information Systems (BIS)',
    major: 'Major: Business Information Systems',
    period: '2021 - 2025',
    courseworkLabel: 'Key Coursework Study',
    coursework: [
      'Data Management & Databases',
      'Computer Programming Basics',
      'Business Systems Analytics',
      'E-Commerce & Digital Systems',
      'System Analysis & Design'
    ]
  }
];
