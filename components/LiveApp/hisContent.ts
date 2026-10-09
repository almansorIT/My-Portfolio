// Copy for /live-app/HIS — every string is kept in English and Arabic side by side.
// Module names match the HIS menus exactly, so staff recognise them in either language.

export type Lang = 'en' | 'ar'
export type Text = Record<Lang, string>

export type IconName =
  | 'tasks'
  | 'approvals'
  | 'patients'
  | 'medical'
  | 'documents'
  | 'inventory'
  | 'purchasing'
  | 'billing'
  | 'reports'
  | 'hr'
  | 'settings'
  | 'account'
  | 'language'
  | 'role'
  | 'bell'
  | 'monitor'
  | 'reconnect'
  | 'lock'
  | 'mail'
  | 'copy'
  | 'check'
  | 'arrow'
  | 'chevron'

export const SUPPORT_EMAIL = 'almansoor.it@outlook.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/almansoor-mukhawi-749388239/'
export const GITHUB_URL = 'https://github.com/almansorIT'

export const techStack = ['C#', 'ASP.NET Core', 'Blazor', 'MudBlazor', 'SignalR']

export const ui = {
  portfolio: { en: 'Portfolio', ar: 'معرض أعمالي' },
  switchLang: { en: 'العربية', ar: 'English' },
  switchLangLabel: { en: 'Switch to Arabic', ar: 'التبديل إلى الإنجليزية' },

  live: { en: 'Live app', ar: 'نظام قيد التشغيل' },
  title: { en: 'Hospital Information System', ar: 'نظام المستشفى' },
  intro: {
    en: 'One system for the whole hospital — reception, medical services, documents, stock, purchasing, billing, HR and reports. It runs in the browser on your hospital network, in Arabic or English, and shows every user only the work that belongs to their role.',
    ar: 'نظام واحد للمستشفى بأكمله — الاستقبال، والخدمات الطبية، والمستندات، والمخزون، والمشتريات، والفوترة، والموارد البشرية، والتقارير. يعمل من المتصفح على شبكة المستشفى، بالعربية أو الإنجليزية، ويعرض لكل مستخدم ما يخصّ دوره فقط.',
  },
  builtBy: { en: 'Designed, built and supported by', ar: 'صمّمه وطوّره ويتولى دعمه' },
  ctaContact: { en: 'Contact me', ar: 'تواصل معي' },
  ctaModules: { en: "What's inside", ar: 'ماذا يتضمن النظام' },
  builtWith: { en: 'Built with', ar: 'التقنيات المستخدمة' },

  supportTitle: { en: 'Need help with HIS?', ar: 'تحتاج مساعدة في النظام؟' },
  supportText: {
    en: "If you're a system administrator or IT staff at a hospital running HIS, contact me directly — I built the system and I support it.",
    ar: 'إذا كنت مدير نظام أو من فريق تقنية المعلومات في مستشفى يعمل بالنظام، تواصل معي مباشرة — فأنا من بنى النظام وأتولى دعمه.',
  },
  contactCardTitle: { en: 'Reach me', ar: 'تواصل معي' },
  copy: { en: 'Copy', ar: 'نسخ' },
  copied: { en: 'Copied', ar: 'تم النسخ' },
  copyLabel: { en: 'Copy email address', ar: 'نسخ عنوان البريد' },
  writeEmail: { en: 'Write a support email', ar: 'اكتب رسالة دعم' },
  alsoOn: { en: 'Also on', ar: 'تجدني أيضًا على' },

  lookLabel: { en: '01. A look inside', ar: '01. نظرة من الداخل' },
  lookTitle: { en: "The administrator's home screen", ar: 'الشاشة الرئيسية لمدير النظام' },
  lookIntro: {
    en: '"My Tasks" for an administrator, in Arabic: work waiting for your action at the top, shortcuts to start common tasks, and patient search.',
    ar: '«مهامي» لدى مدير النظام: ما يتطلب إجراءً منك في الأعلى، واختصارات لبدء الأعمال المتكررة، والبحث عن مريض.',
  },
  screenshotAlt: {
    en: 'HIS "My Tasks" screen in Arabic, showing the main menu, an empty task list, quick-start shortcuts and patient search',
    ar: 'شاشة «مهامي» في نظام المستشفى، وتظهر فيها القائمة الرئيسية وقائمة مهام فارغة واختصارات البدء والبحث عن مريض',
  },

  designLabel: { en: '02. Design', ar: '02. التصميم' },
  designTitle: { en: 'Built for the way a hospital works', ar: 'مصمَّم على طريقة عمل المستشفى' },

  modulesLabel: { en: '03. Modules', ar: '03. الوحدات' },
  modulesTitle: { en: "What's inside", ar: 'ماذا يتضمن النظام' },
  modulesIntro: {
    en: 'Menu names as they appear in HIS, in both languages.',
    ar: 'أسماء القوائم كما تظهر في النظام، باللغتين.',
  },

  helpLabel: { en: '04. Quick fixes', ar: '04. حلول سريعة' },
  helpTitle: { en: 'Before you write to me', ar: 'قبل أن تراسلني' },
  helpIntro: {
    en: 'Most everyday issues have a quick answer.',
    ar: 'لمعظم المشكلات اليومية حل سريع.',
  },

  contactLabel: { en: '05. Contact', ar: '05. التواصل' },
  contactTitle: { en: 'Report an issue or ask a question', ar: 'أبلغ عن مشكلة أو اطرح سؤالًا' },
  contactIntro: {
    en: 'Email is the fastest way to reach me. Including the details below lets me help from the first reply — the support email button opens a message with them ready to fill in.',
    ar: 'البريد الإلكتروني أسرع طريقة للتواصل معي، وذكر التفاصيل التالية يساعدني على الحل من أول رد — زر رسالة الدعم يفتح رسالة جاهزة بهذه الحقول لتعبئتها.',
  },
  checklistTitle: { en: 'What to include', ar: 'ما الذي تذكره في رسالتك' },
  privacyNote: {
    en: "Please don't send patient names or medical details — blur them in screenshots.",
    ar: 'يُرجى عدم إرسال أسماء المرضى أو بياناتهم الطبية، وإخفاؤها في لقطات الشاشة.',
  },
  mailSubject: { en: 'HIS support: ', ar: 'دعم نظام المستشفى: ' },

  backToPortfolio: { en: 'Back to portfolio', ar: 'العودة إلى معرض أعمالي' },
} satisfies Record<string, Text>

export const reportChecklist: Text[] = [
  { en: 'Hospital name and your department', ar: 'اسم المستشفى والقسم' },
  { en: 'Your username and role', ar: 'اسم المستخدم والدور' },
  { en: 'The HIS version (shown in the top bar)', ar: 'إصدار النظام (يظهر في الشريط العلوي)' },
  { en: 'The screen you were on and what you were doing', ar: 'الشاشة التي كنت فيها وما كنت تفعله' },
  { en: 'The exact message, or a screenshot', ar: 'نص الرسالة كما ظهرت، أو لقطة شاشة' },
  { en: 'Roughly when it happened', ar: 'وقت حدوث المشكلة تقريبًا' },
]

export const pillars: { icon: IconName; title: Text; body: Text }[] = [
  {
    icon: 'language',
    title: { en: 'Arabic and English', ar: 'العربية والإنجليزية' },
    body: {
      en: 'The whole interface works in both languages, with a proper right-to-left layout for Arabic.',
      ar: 'الواجهة كاملة باللغتين، مع اتجاه صحيح من اليمين إلى اليسار للعربية.',
    },
  },
  {
    icon: 'role',
    title: { en: 'Access by role', ar: 'صلاحيات حسب الدور' },
    body: {
      en: 'Each user sees only the menus and screens their role allows — a receptionist works in reception, an administrator sees everything.',
      ar: 'يرى كل مستخدم القوائم والشاشات التي يسمح بها دوره فقط — موظف الاستقبال يعمل في الاستقبال، ومدير النظام يرى كل شيء.',
    },
  },
  {
    icon: 'bell',
    title: { en: 'A task inbox for everyone', ar: 'صندوق مهام لكل مستخدم' },
    body: {
      en: '"My Tasks" collects everything waiting for your action, and new tasks appear as soon as they reach you.',
      ar: 'تجمع «مهامي» كل ما ينتظر إجراءً منك، وتظهر المهام الجديدة فور وصولها إليك.',
    },
  },
  {
    icon: 'monitor',
    title: { en: 'Nothing to install', ar: 'لا يحتاج إلى تثبيت' },
    body: {
      en: 'HIS runs in the browser on the hospital network. Workstations only need a modern browser.',
      ar: 'يعمل النظام من المتصفح على شبكة المستشفى، ولا تحتاج الأجهزة إلا متصفحًا حديثًا.',
    },
  },
  {
    icon: 'reconnect',
    title: { en: 'Steady on a shaky network', ar: 'يتحمّل انقطاع الشبكة' },
    body: {
      en: 'If the connection drops, the screen reconnects by itself — and tells you clearly if something was not saved.',
      ar: 'إذا انقطع الاتصال تعيد الشاشة الاتصال تلقائيًا، وتخبرك بوضوح إن لم يُحفظ شيء.',
    },
  },
  {
    icon: 'lock',
    title: { en: 'Secure by default', ar: 'آمن افتراضيًا' },
    body: {
      en: 'Served over HTTPS only, with protected sign-in cookies and anti-forgery checks on every form.',
      ar: 'يعمل عبر HTTPS فقط، مع حماية ملفات تسجيل الدخول والتحقق من صحة كل نموذج ضد التزوير.',
    },
  },
]

export const modules: { icon: IconName; name: Text; description: Text }[] = [
  {
    icon: 'tasks',
    name: { en: 'My Tasks', ar: 'مهامي' },
    description: {
      en: 'Your home screen: work waiting for your action, quick shortcuts and patient search.',
      ar: 'شاشتك الرئيسية: ما ينتظر إجراءً منك، واختصارات سريعة، والبحث عن مريض.',
    },
  },
  {
    icon: 'approvals',
    name: { en: 'Approvals', ar: 'الاعتمادات' },
    description: {
      en: 'Requests that need sign-off, sent to the person who approves them.',
      ar: 'الطلبات التي تحتاج إلى اعتماد، تصل إلى المسؤول عن اعتمادها.',
    },
  },
  {
    icon: 'patients',
    name: { en: 'Patients & Reception', ar: 'المرضى والاستقبال' },
    description: {
      en: 'Patient registry that warns about duplicates, an appointment book by day, week or month, and emergency quick registration straight to triage.',
      ar: 'سجل المرضى مع تنبيه عند احتمال التكرار، ودفتر مواعيد يومي وأسبوعي وشهري، وتسجيل سريع للطوارئ يحوّل المريض مباشرة إلى الفرز.',
    },
  },
  {
    icon: 'medical',
    name: { en: 'Medical Services', ar: 'الخدمات الطبية' },
    description: {
      en: 'The medical services the hospital offers its patients.',
      ar: 'الخدمات الطبية التي يقدّمها المستشفى لمرضاه.',
    },
  },
  {
    icon: 'documents',
    name: { en: 'Documents', ar: 'المستندات' },
    description: {
      en: 'Medical reports, sick leave, referrals and summaries — drafts and finalized copies.',
      ar: 'التقارير الطبية والإجازات المرضية والإحالات والملخصات — مسودات ونسخ نهائية.',
    },
  },
  {
    icon: 'inventory',
    name: { en: 'Inventory', ar: 'المخزون' },
    description: {
      en: 'Available stock across the hospital and receiving of goods.',
      ar: 'الرصيد المتاح في المستشفى واستلام البضائع.',
    },
  },
  {
    icon: 'purchasing',
    name: { en: 'Purchasing', ar: 'المشتريات' },
    description: {
      en: 'Purchase requests, from request to delivery.',
      ar: 'طلبات الشراء من الطلب حتى الاستلام.',
    },
  },
  {
    icon: 'billing',
    name: { en: 'Billing & Cashbox', ar: 'الفوترة والصندوق' },
    description: {
      en: 'Patient billing, the cash desk and end-of-shift closing.',
      ar: 'فوترة المرضى والصندوق وإغلاق الوردية.',
    },
  },
  {
    icon: 'reports',
    name: { en: 'Reports', ar: 'التقارير' },
    description: {
      en: 'Reports for management, including the income statement.',
      ar: 'تقارير للإدارة، منها قائمة الدخل.',
    },
  },
  {
    icon: 'hr',
    name: { en: 'HR & Payroll', ar: 'الموارد البشرية والرواتب' },
    description: {
      en: 'Employees, duty rosters, salary advances and payroll.',
      ar: 'الموظفون وجداول المناوبات وسلف الموظفين والرواتب.',
    },
  },
  {
    icon: 'settings',
    name: { en: 'Settings & Setup', ar: 'الإعدادات والتهيئة' },
    description: {
      en: 'User management, roles and system settings.',
      ar: 'إدارة المستخدمين والأدوار وإعدادات النظام.',
    },
  },
  {
    icon: 'account',
    name: { en: 'My Settings', ar: 'إعداداتي' },
    description: {
      en: "Every user's own account page, including changing their password.",
      ar: 'صفحة الحساب الخاصة بكل مستخدم، ومنها تغيير كلمة المرور.',
    },
  },
]

export const faqs: { question: Text; answer: Text }[] = [
  {
    question: {
      en: '"Connection to the server was lost. Reconnecting…"',
      ar: 'ظهرت رسالة انقطاع الاتصال بالخادم',
    },
    answer: {
      en: 'The link between this computer and the HIS server dropped for a moment. Wait — the screen reconnects on its own. If it says it could not reconnect, press Try again. If it keeps happening on several computers, check the hospital network and the server, then contact me.',
      ar: 'انقطع الاتصال بين هذا الجهاز وخادم النظام للحظات. انتظر قليلًا، فالشاشة تعيد الاتصال تلقائيًا. إذا ظهر أن إعادة الاتصال فشلت فاضغط زر إعادة المحاولة. وإذا تكرر ذلك على عدة أجهزة فتحقق من شبكة المستشفى ومن الخادم، ثم تواصل معي.',
    },
  },
  {
    question: {
      en: '"Your session has ended"',
      ar: 'ظهرت رسالة انتهاء الجلسة',
    },
    answer: {
      en: 'Reload the page and sign in again if asked. Anything not yet saved on that screen was not recorded — check it and enter it again.',
      ar: 'أعد تحميل الصفحة وسجّل الدخول إن طُلب منك. ما لم يُحفظ على تلك الشاشة لم يُسجَّل، فراجعه وأدخله مرة أخرى.',
    },
  },
  {
    question: {
      en: 'A menu or screen is missing, or I see "Access denied"',
      ar: 'لا أرى قائمة أو شاشة معيّنة، أو تظهر رسالة رفض الوصول',
    },
    answer: {
      en: 'Menus follow your role, so you only see what your role allows. Ask your system administrator to check your role in User Management.',
      ar: 'تظهر القوائم حسب دورك، فلا ترى إلا ما يسمح به. اطلب من مدير النظام مراجعة دورك من «إدارة المستخدمين».',
    },
  },
  {
    question: {
      en: 'How do I change my password?',
      ar: 'كيف أغيّر كلمة المرور؟',
    },
    answer: {
      en: 'Open My Settings, then Change password. You will need your current password. If you have forgotten it, ask your system administrator.',
      ar: 'افتح «إعداداتي» ثم «تغيير كلمة المرور»، وستحتاج إلى كلمة المرور الحالية. إذا نسيتها فاطلب المساعدة من مدير النظام.',
    },
  },
  {
    question: {
      en: 'Which version are we running?',
      ar: 'ما إصدار النظام لدينا؟',
    },
    answer: {
      en: 'The version number is shown next to the system name in the top bar, and under the sign-in form. Please include it when you report an issue.',
      ar: 'يظهر رقم الإصدار بجانب اسم النظام في الشريط العلوي، وأسفل نموذج تسجيل الدخول. أرجو ذكره عند الإبلاغ عن أي مشكلة.',
    },
  },
]
