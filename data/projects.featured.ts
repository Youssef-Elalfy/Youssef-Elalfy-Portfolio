import type { Project, ProjectImage } from '@/types';
import type { ProjectTranslation } from './projects.ar';

type Caption = { alt: string; caption: string };

const blackFoxImages = [
  ['hero', 2160, 1350, 'English BLACK FOX homepage with a composition of three coffee cups', 'The English opening after the split-bean sequence.', 'رئيسية BLACK FOX الإنجليزية بتكوين من ثلاثة أكواب قهوة', 'الافتتاح بالإنجليزية بعد مشهد حبة القهوة.'],
  ['arabic', 2160, 1350, 'Arabic BLACK FOX homepage with Zain typography and three cups', 'The same opening re-composed in Arabic with Zain and right-to-left navigation.', 'رئيسية BLACK FOX العربية بخط Zain وثلاثة أكواب', 'الافتتاح بتكوين عربي وخط Zain وتنقل من اليمين إلى اليسار.'],
  ['signature', 2160, 1350, 'Signature product showcase centered on a coffee', 'Signature product selection, with adjacent cups kept in view.', 'عرض المنتجات المميزة وفي المنتصف كوب قهوة', 'اختيار المنتجات المميزة مع ظهور الأكواب المجاورة.'],
  ['winter-stacked', 2160, 1350, 'Winter Collection with stacked hot chocolate cards', 'The Winter Collection at the start of its scroll sequence.', 'تشكيلة الشتاء ببطاقات الشوكولاتة الساخنة المتراكبة', 'تشكيلة الشتاء في بداية مشهد التمرير.'],
  ['winter-expanded', 2160, 1350, 'Winter Collection after the product cards spread out', 'The winter cards separate into a wider product composition.', 'تشكيلة الشتاء بعد تباعد بطاقات المنتجات', 'تتباعد بطاقات الشتاء لتشكل عرضًا أوسع للمنتجات.'],
  ['menu', 2160, 1350, 'Coffee products in glass-effect menu cards', 'Glass-effect cards show product names, sizes and prices.', 'منتجات القهوة داخل بطاقات قائمة بتأثير زجاجي', 'تعرض البطاقات الزجاجية أسماء المنتجات والأحجام والأسعار.'],
  ['product', 2160, 1350, 'Open product detail dialog in the BLACK FOX menu', 'A product detail opens over the menu without leaving the catalog.', 'نافذة تفاصيل منتج مفتوحة فوق قائمة BLACK FOX', 'تظهر تفاصيل المنتج فوق القائمة من دون مغادرة الكتالوج.'],
  ['tablet', 1668, 2224, 'BLACK FOX menu on an 834-pixel tablet viewport', 'The menu entry at 834 px.', 'قائمة BLACK FOX على شاشة لوحية بعرض 834 بكسل', 'بداية القائمة بعرض 834 بكسل.'],
  ['mobile', 780, 1688, 'BLACK FOX menu on a 390-pixel phone viewport', 'Product browsing at 390 px.', 'قائمة BLACK FOX على هاتف بعرض 390 بكسل', 'تصفح المنتجات بعرض 390 بكسل.'],
] as const;

const blackFoxGallery: ProjectImage[] = blackFoxImages.map(([file, width, height, alt, caption]) => ({
  src: '/projects/black-fox-coffee/' + file + '.webp', width, height, alt, caption,
  viewport: file === 'tablet' ? 'tablet' : file === 'mobile' ? 'mobile' : undefined,
}));

const blackFoxArabicGallery: Caption[] = blackFoxImages.map(([, , , , , alt, caption]) => ({ alt, caption }));

const professorImages = [
  ['hero', 2160, 1350, 'The Professor Agency homepage with its emblem and English headline', 'The English homepage introduces the agency with its emblem and campaign reel.', 'رئيسية Professor Agency بشعار الوكالة وعنوانها الإنجليزي', 'تقدم الرئيسية الإنجليزية الوكالة من خلال الشعار وعرض الحملات.'],
  ['projects', 2160, 1350, 'The Professor Agency public work showcase', 'The work index brings together the agency projects visitors can explore.', 'واجهة معرض الأعمال العام على موقع Professor Agency', 'يجمع معرض الأعمال المشاريع المتاحة للاستكشاف.'],
  ['agency', 2160, 1350, 'The Films That Sell section of the Professor Agency homepage', 'Films That Sell, a film-led section of the agency homepage.', 'قسم Films That Sell في الرئيسية', 'قسم يستعرض أعمال الوكالة بالفيديو على الصفحة الرئيسية.'],
  ['services', 2160, 1350, 'The Professor Agency services page', 'The services page brings the agency’s offering into a dedicated view.', 'صفحة خدمات Professor Agency', 'تجمع صفحة الخدمات مجالات عمل الوكالة في مساحة مستقلة.'],
  ['project-detail', 2160, 1350, 'A public project detail page on the Professor Agency website', 'An individual project has room for its own media and context.', 'صفحة مستقلة لأحد مشاريع Professor Agency', 'تعرض الصفحة المستقلة وسائط المشروع والسياق الخاص به.'],
  ['arabic', 2160, 1350, 'The right-to-left Professor Agency homepage', 'The Arabic homepage adapts the navigation and hero to right-to-left reading.', 'رئيسية Professor Agency العربية من اليمين إلى اليسار', 'تعيد الرئيسية العربية ترتيب التنقل والافتتاح لدعم القراءة من اليمين إلى اليسار.'],
  ['tablet', 1668, 2224, 'The Professor Agency work index on an 834-pixel tablet', 'The work index at 834 px.', 'معرض أعمال Professor Agency على شاشة لوحية بعرض 834 بكسل', 'معرض الأعمال بعرض 834 بكسل.'],
  ['mobile', 780, 1688, 'The Arabic Professor Agency homepage on a 390-pixel phone', 'The Arabic homepage at 390 px.', 'الرئيسية العربية على هاتف بعرض 390 بكسل', 'الرئيسية العربية بعرض 390 بكسل.'],
] as const;

const professorGallery: ProjectImage[] = professorImages.map(([file, width, height, alt, caption]) => ({
  src: '/projects/professor-agency-egypt/' + file + '.webp', width, height, alt, caption,
  viewport: file === 'tablet' ? 'tablet' : file === 'mobile' ? 'mobile' : undefined,
}));

export const recentProjects: Project[] = [
  {
    id: 'black-fox-coffee', slug: 'black-fox-coffee', title: 'BLACK FOX COFFEE', year: 2026,
    display_order: -2, featured: true, accent: '#f3c38f',
    category: 'Creative development / Cinematic web experience',
    tagline: 'Coffee, in two languages and three cups.',
    description: 'A bilingual coffee experience that moves from a cinematic product story into a searchable menu of 102 products across 23 sections.',
    technologies: ['Next.js', 'React', 'TypeScript', 'GSAP', 'ScrollTrigger', 'Next Image', 'Playwright'],
    image: '/projects/black-fox-coffee/hero.webp',
    live_url: 'https://black-fox-coffee.vercel.app/', live_kind: 'website',
    github_url: 'https://github.com/Youssef-Elalfy/black-fox-coffee',
    role: 'Creative direction, bilingual interface design and front-end development',
    status: 'Independent creative concept',
    purpose: 'Develop a self-directed coffee website for visitors who want to explore the product range, with an immersive introduction for discovery and a dedicated menu for finding a drink quickly.',
    features: [
      'Bilingual search, category filters, 102 products and 23 menu sections',
      'Glass-effect product cards, size and Egyptian-pound price information, and product details',
      'Keyboard and touch controls for the six-product Signature showcase',
      'Arabic RTL and English LTR layouts, visible focus states and reduced-motion support',
      'Full, Balanced and Lite quality modes with the same catalog and lower decoration at lower settings',
    ],
    architecture: 'Next.js App Router separates the Home, Menu and Experience routes. Catalog entries and translations live separately from the React interface. Next Image delivers the product photography. A shared GSAP and ScrollTrigger motion layer handles visibility, viewport composition and quality selection, pausing offscreen animation.',
    challenges: [
      { title: 'A cinematic homepage and a useful menu', solution: 'The menu gets its own direct route, organized catalog data, fast search and a detail dialog. The homepage keeps the signature and seasonal sequences in their own scroll chapters.' },
      { title: 'Art direction in both reading directions', solution: 'Arabic gets its own type system with Zain and a mirrored navigation and layout. The English and Arabic catalogs share the same product model.' },
      { title: 'Different devices, one catalog', solution: 'Adaptive quality scales decorative motion across Full, Balanced and Lite without removing products, controls or language options.' },
    ],
    status_note: 'An independent creative concept. Brand marks and product photography belong to their respective rights holders. Representative imagery is identified in the original experience.',
    gallery: blackFoxGallery,
    film: {
      video: '/projects/black-fox-coffee/showcase.mp4',
      poster: '/projects/black-fox-coffee/showcase-poster.webp',
      width: 1600, height: 900, after: 1,
      alt: 'Thirty-second cinematic recording of the BLACK FOX COFFEE website',
      caption: 'The split-bean opening, Signature drinks, winter collection and bilingual menu in motion. Silent recording.',
    },
  },
  {
    id: 'professor-agency-egypt', slug: 'professor-agency-egypt', title: 'PROFESSOR AGENCY EGYPT', year: 2026,
    display_order: -1, featured: true, filters: ['fullstack-ai'], accent: '#83aaff',
    category: 'Full-stack development / Creative agency website',
    tagline: 'A cinematic agency site with an editorial workspace behind it.',
    description: 'A bilingual creative agency platform for presenting projects and services, with integrated content management for the team.',
    technologies: ['Next.js', 'React', 'TypeScript', 'GSAP', 'React Three Fiber', 'Three.js', 'Drizzle ORM', 'PostgreSQL', 'Vercel Blob'],
    image: '/projects/professor-agency-egypt/hero.webp',
    live_url: 'https://professor-agency-egypt.vercel.app/', live_kind: 'website',
    role: 'Creative front-end development and full-stack implementation',
    status: 'In development',
    purpose: 'Give prospective clients a clear view of the agency’s work and services while giving the team a way to update those sections from a dedicated editorial dashboard.',
    features: [
      'Arabic-first website with RTL and an English edition',
      'Cinematic entrance, site navigation and responsive project and service presentations',
      'Dashboard workflows for projects, services and site content',
      'Media management with a review of asset rights',
    ],
    architecture: 'Next.js App Router and React serve the agency website and content dashboard. GSAP, Three.js and React Three Fiber support the experience layer. Drizzle connects to Neon PostgreSQL, with PGlite for local development and Vercel Blob for media.',
    challenges: [
      { title: 'Keep the work easy to find in both languages', solution: 'Give project and service pages their own place in a bilingual site structure, so visitors can enter through the agency story or go straight to the work.' },
      { title: 'Keep editorial updates within the team’s workflow', solution: 'Manage projects, services, page content and media from the dashboard instead of making each new entry a front-end release.' },
    ],
    status_note: 'Built as a full-stack hiring challenge. The agency website is available in a public review deployment.',
    image_note: 'Captured from the visitor-facing pages of the public deployment.',
    gallery: professorGallery,
    film: {
      video: '/projects/professor-agency-egypt/showcase.mp4',
      poster: '/projects/professor-agency-egypt/showcase-poster.webp',
      width: 1600, height: 900, after: 1,
      alt: 'Thirty-second cinematic recording of the PROFESSOR AGENCY EGYPT website',
      caption: 'The agency’s opening, work, services and Arabic navigation in motion. Silent recording.',
    },
  },
];

export const recentProjectsAr: Record<string, ProjectTranslation> = {
  'black-fox-coffee': {
    category: 'تطوير إبداعي / تجربة ويب سينمائية',
    tagline: 'قهوة بلغتين وثلاثة أكواب.',
    description: 'تجربة قهوة ثنائية اللغة تنتقل من عرض سينمائي للمنتجات إلى قائمة قابلة للبحث تضم 102 منتجًا عبر 23 قسمًا.',
    role: 'الاتجاه الإبداعي وتصميم الواجهة ثنائية اللغة وتطوير الواجهة الأمامية',
    purpose: 'تطوير موقع قهوة كمشروع إبداعي مستقل. يفتح العرض السينمائي باب استكشاف المنتجات، وتمنح القائمة المستقلة الزائر وسيلة سريعة للعثور على مشروبه.',
    features: [
      'بحث بالعربية والإنجليزية وتصنيفات و102 منتجًا عبر 23 قسمًا',
      'بطاقات بتأثير زجاجي وتفاصيل للأحجام والأسعار بالجنيه المصري',
      'عرض لستة منتجات مميزة يدعم اللمس ولوحة المفاتيح',
      'تخطيط عربي من اليمين إلى اليسار وإنجليزي من اليسار إلى اليمين، مع مؤشر تركيز واضح ودعم تقليل الحركة',
      'أوضاع Full وBalanced وLite تعرض نفس المنتجات مع تخفيف المؤثرات الزخرفية حسب الجودة',
    ],
    architecture: 'يفصل Next.js App Router بين الرئيسية والقائمة وصفحة التجربة. تبقى بيانات الكتالوج والترجمات مستقلة عن واجهة React، ويقدّم Next Image صور المنتجات. تتولى طبقة مشتركة من GSAP وScrollTrigger ضبط الحركة مع أحجام الشاشات ومستويات الجودة وتوقف المؤثرات خارج الشاشة.',
    challenges: [
      { title: 'رئيسية سينمائية وقائمة عملية', solution: 'للقائمة مسار مباشر وبيانات منظمة وبحث سريع ونافذة تفاصيل. وتبقى عروض المنتجات المميزة والموسمية في فصول مستقلة على الرئيسية.' },
      { title: 'هوية بصرية في اتجاهَي القراءة', solution: 'تحصل العربية على نظام خط خاص بها عبر Zain وتخطيط وتنقل معكوسين، ويشترك الكتالوج العربي والإنجليزي في نفس نموذج البيانات.' },
      { title: 'أجهزة مختلفة وكتالوج واحد', solution: 'تتدرج المؤثرات الزخرفية بين Full وBalanced وLite، مع بقاء المنتجات وخيارات التحكم واللغة.' },
    ],
    status_note: 'مشروع إبداعي مستقل. تعود العلامات وصور المنتجات لأصحاب حقوقها، وتُوضّح الصور التمثيلية داخل التجربة الأصلية.',
    image_note: '',
    gallery: blackFoxArabicGallery,
    film: {
      alt: 'فيديو سينمائي مدته 30 ثانية لموقع BLACK FOX COFFEE',
      caption: 'افتتاح حبة القهوة ومشروبات Signature وتشكيلة الشتاء والقائمة ثنائية اللغة أثناء التفاعل. تسجيل من غير صوت.',
    },
  },
  'professor-agency-egypt': {
    category: 'تطوير متكامل / موقع وكالة إبداعية',
    tagline: 'موقع وكالة سينمائي تدعمه مساحة لإدارة المحتوى.',
    description: 'منصة ثنائية اللغة لوكالة إبداعية، تعرض المشاريع والخدمات وتوفر لوحة متكاملة لإدارة المحتوى.',
    role: 'تطوير الواجهة الإبداعية وتنفيذ البنية المتكاملة للموقع',
    purpose: 'تعريف العملاء المحتملين بأعمال الوكالة وخدماتها، وإتاحة تحديث هذه الأقسام لفريقها من لوحة تحرير مخصصة.',
    features: [
      'موقع يبدأ بالعربية من اليمين إلى اليسار، مع نسخة إنجليزية',
      'افتتاح سينمائي وتنقل وعرض متجاوب للمشاريع والخدمات',
      'لوحة لإدارة المشاريع والخدمات ومحتوى الموقع',
      'إدارة الوسائط ومراجعة حقوق استخدامها',
    ],
    architecture: 'يقدّم Next.js App Router وReact موقع الوكالة ولوحة إدارة المحتوى. تدعم GSAP وThree.js وReact Three Fiber طبقة التفاعل، ويربط Drizzle التطبيق بقاعدة Neon PostgreSQL، مع PGlite للتطوير المحلي وVercel Blob للوسائط.',
    challenges: [
      { title: 'الوصول للأعمال بسهولة في اللغتين', solution: 'تحصل المشاريع والخدمات على أماكن واضحة داخل بنية ثنائية اللغة، ويمكن للزائر البدء بالتعرف على الوكالة أو التوجه إلى العمل مباشرةً.' },
      { title: 'ربط تحديث المحتوى بعمل فريق التحرير', solution: 'تُدار المشاريع والخدمات ومحتوى الصفحات والوسائط من لوحة الإدارة، بحيث لا يحتاج كل تحديث إلى إصدار جديد للواجهة.' },
    ],
    status_note: 'نُفّذ المشروع كتحدٍّ للتوظيف في التطوير المتكامل. موقع الوكالة متاح في نسخة مراجعة عامة.',
    image_note: 'اللقطات من الصفحات المخصصة للزوار في النسخة المنشورة.',
    gallery: professorImages.map(([, , , , , alt, caption]) => ({ alt, caption })),
    film: {
      alt: 'فيديو سينمائي مدته 30 ثانية لموقع PROFESSOR AGENCY EGYPT',
      caption: 'افتتاح الموقع وأعمال الوكالة وخدماتها والتنقل بالعربية أثناء التفاعل. تسجيل من غير صوت.',
    },
  },
};
