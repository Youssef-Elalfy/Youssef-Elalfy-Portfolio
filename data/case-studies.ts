import type { Locale } from '@/i18n/config';

type Chapter = { title: string; body: string };
type Editorial = { direction: Chapter; experience: string; motion?: Chapter };
type CaseStudy = {
  treatment: 'cinema' | 'instrument' | 'atelier' | 'workspace' | 'design';
  surface: string;
  focus?: string;
  en: Editorial;
  ar: Editorial;
};

const caseStudies: Record<string, CaseStudy> = {
  'black-fox-coffee': {
    treatment: 'atelier', surface: '#19100e', focus: 'winter-expanded.webp',
    en: {
      direction: { title: 'The cup carries the identity', body: 'Black takeaway cups, warm coffee photography and cream display type set the tone. Sora and Manrope give the English pages a crisp hierarchy, Instrument Serif softens their editorial accents, and Zain sets the voice and rhythm of the Arabic edition.' },
      experience: 'The homepage works as a product showcase. The menu is a separate browsing experience with bilingual search, category filters, Egyptian-pound prices and a detail dialog that keeps the visitor on the menu.',
      motion: { title: 'From split bean to winter stack', body: 'The opening splits a coffee bean before introducing the three-cup hero. ScrollTrigger carries the typography and photography between chapters. Visitors can move through six Signature products with keyboard or touch. The winter stack expands into separate cards before a feathered transition leads into the next scene.' },
    },
    ar: {
      direction: { title: 'الكوب هو العنصر البصري الأساسي', body: 'تحدد الأكواب السوداء وتصوير القهوة الدافئ والعناوين الكريمية نبرة التجربة. ينظم Sora وManrope تسلسل القراءة بالإنجليزية، ويضيف Instrument Serif لمسة تحريرية، بينما يمنح Zain النسخة العربية إيقاعها الخاص.' },
      experience: 'تعرض الرئيسية المنتجات بطريقة سينمائية. وتقدّم القائمة تجربة تصفح مستقلة ببحث ثنائي اللغة وتصنيفات وأسعار بالجنيه المصري ونافذة تفاصيل تُبقي الزائر داخل القائمة.',
      motion: { title: 'من حبة القهوة إلى بطاقات الشتاء', body: 'تنقسم حبة قهوة في الافتتاح قبل ظهور الأكواب الثلاثة. يربط ScrollTrigger حركة النص والصور بين المشاهد. ويمكن استعراض ستة منتجات مميزة باللمس أو لوحة المفاتيح. تتباعد بطاقات الشتاء المتراكبة قبل الانتقال التدريجي إلى المشهد التالي.' },
    },
  },
  'professor-agency-egypt': {
    treatment: 'cinema', surface: '#101829', focus: 'projects.webp',
    en: {
      direction: { title: 'An agency reel you can explore', body: 'The visual system makes room for cinematic agency work, with a strong wordmark, expressive display typography and large-format media. The Arabic-first layout gives editorial weight to both languages.' },
      experience: 'The public-facing site introduces the agency, organizes its projects and services, and gives prospective clients a route into the work. The editing dashboard gives the team a workspace for ongoing content changes.',
      motion: { title: 'An entrance and a way through', body: 'GSAP handles the film-led interaction and the veil navigation documented in the project handoff. The responsive site carries the same work and service hierarchy from the large layout to smaller screens.' },
    },
    ar: {
      direction: { title: 'معرض أعمال سينمائي قابل للاستكشاف', body: 'تبدأ الهوية من شعار واضح وعناوين كبيرة ومساحات واسعة للوسائط السينمائية. ومن خلال تصميم ينطلق من العربية، تحافظ اللغتان على حضورهما البصري في عرض الأعمال.' },
      experience: 'يعرّف الموقع بالوكالة وينظم مشاريعها وخدماتها، ويمنح العملاء المحتملين مدخلًا لأعمالها. وتوفر لوحة الإدارة مساحة لفريق الوكالة لمواصلة تحديث المحتوى.',
      motion: { title: 'حركة الافتتاح والانتقال بين الصفحات', body: 'يدير GSAP الحركة السينمائية وانتقالات القائمة عبر طبقة تظهر وتنسحب، كما هو موثق في المشروع. ويحافظ التصميم المتجاوب على ترتيب الأعمال والخدمات عبر أحجام الشاشات.' },
    },
  },
};

export function getCaseStudy(slug: string, locale: Locale) {
  const study = caseStudies[slug];
  return study && { treatment: study.treatment, surface: study.surface, focus: study.focus, ...study[locale] };
}
