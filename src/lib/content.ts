// Default site content. Everything here can be edited from the dashboard (Content page)
// and is persisted in the browser until a real backend is connected.
// Items wrapped in [brackets] are placeholders waiting for the doctor's confirmation.

export type Lang = 'ar' | 'en'
export type Bi = { ar: string; en: string }

export type Treatment = {
  id: string
  title: Bi
  tag: Bi
  body: Bi
  visible: boolean
}

export type Faq = { id: string; q: Bi; a: Bi }

export type Stat = { id: string; value: number; suffix: Bi; label: Bi }

export type SiteContent = {
  whatsapp: string // international format without + (e.g. 2010xxxxxxxx). Empty = placeholder
  phoneDisplay: string
  doctorName: Bi
  doctorTitle: Bi
  doctorBio: Bi
  hero: { eyebrow: Bi; title: Bi; rotating: Bi[]; subtitle: Bi; cta: Bi }
  address: Bi
  hours: Bi
  stats: Stat[]
  treatments: Treatment[]
  faq: Faq[]
  announcement: Bi
  showAnnouncement: boolean
}

export const defaultContent: SiteContent = {
  whatsapp: '',
  phoneDisplay: '[رقم الحجز]',
  doctorName: { ar: 'د. عمرو حسان', en: 'Dr. Amr Hassane' },
  doctorTitle: {
    ar: 'استشاري جراحة الأوعية الدموية [اللقب بالصيغة اللي الدكتور يأكدها]',
    en: 'Vascular & Endovascular Surgeon [title to be confirmed]',
  },
  doctorBio: {
    ar: 'بيعالج دوالي الساقين والشعيرات والقدم السكري ومشاكل شرايين الساق في Eterna Healthcare City، ميفيدا. فلسفته بسيطة: التشخيص الدقيق الأول، والشرح الهادي قبل أي إجراء.',
    en: 'Treats varicose and spider veins, diabetic foot and leg arterial disease at Eterna Healthcare City, Mivida. His philosophy is simple: precise diagnosis first, and a calm explanation before any procedure.',
  },
  hero: {
    eyebrow: { ar: 'جراحة الأوعية والدوالي · التجمع الخامس', en: 'Vascular & Vein Surgery · New Cairo' },
    title: { ar: 'رجلين أخف،', en: 'Lighter legs,' },
    rotating: [
      { ar: 'من غير جراحة كبيرة', en: 'without major surgery' },
      { ar: 'ومرواح في نفس اليوم', en: 'home the same day' },
      { ar: 'بخطة مكتوبة وواضحة', en: 'with a clear written plan' },
    ],
    subtitle: {
      ar: 'استشارة خاصة لدوالي الساقين والشعيرات بأحدث تقنيات الليزر والحقن بالرغوة. بنشرح لحضرتك درجة الدوالي والاختيارات قبل أي إجراء: بهدوء ومن غير استعجال.',
      en: 'A private consultation for varicose and spider veins using modern laser and foam techniques. We explain your diagnosis and every option before any procedure, calmly and without rush.',
    },
    cta: { ar: 'احجز استشارتك الخاصة', en: 'Book a private consultation' },
  },
  address: {
    ar: 'Eterna Healthcare City، ميفيدا، بوابة 2، التجمع الخامس',
    en: 'Eterna Healthcare City, Mivida, Gate 2, New Cairo',
  },
  hours: {
    ar: 'التلات والجمعة والسبت مساءً [الساعات]',
    en: 'Tuesday, Friday & Saturday evenings [hours]',
  },
  stats: [
    { id: 's1', value: 4, suffix: { ar: '', en: '' }, label: { ar: 'خطوات كشف واضحة', en: 'clear consultation steps' } },
    { id: 's2', value: 1, suffix: { ar: ' يوم', en: ' day' }, label: { ar: 'الليزر والمرواح في نفس اليوم', en: 'laser, home the same day' } },
    { id: 's3', value: 0, suffix: { ar: '', en: '' }, label: { ar: 'جروح جراحية كبيرة', en: 'large surgical incisions' } },
    { id: 's4', value: 100, suffix: { ar: '٪', en: '%' }, label: { ar: 'خطة مكتوبة لكل مريض', en: 'written plan for every patient' } },
  ],
  treatments: [
    {
      id: 'laser',
      title: { ar: 'الليزر لدوالي الساقين', en: 'Endovenous Laser' },
      tag: { ar: 'الوريد الرئيسي', en: 'Main vein' },
      body: {
        ar: 'إغلاق الوريد المريض من جوّه بالليزر، ببنج موضعي ومن غير جرح. المرواح في نفس اليوم والرجوع للحياة الطبيعية بسرعة.',
        en: 'The faulty vein is sealed from within using laser energy, under local anaesthetic with no incision. Home the same day, back to life quickly.',
      },
      visible: true,
    },
    {
      id: 'foam',
      title: { ar: 'الحقن بالرغوة', en: 'Foam Sclerotherapy' },
      tag: { ar: 'الأوردة الأصغر', en: 'Smaller veins' },
      body: {
        ar: 'رغوة طبية دقيقة بتقفل الأوردة الأصغر والمتعرجة تحت توجيه الأشعة، في جلسات قصيرة في العيادة.',
        en: 'A precise medical foam closes smaller, tortuous veins under ultrasound guidance, in short in-clinic sessions.',
      },
      visible: true,
    },
    {
      id: 'spider',
      title: { ar: 'الشعيرات الدموية', en: 'Spider Veins' },
      tag: { ar: 'تجميلي وطبي', en: 'Aesthetic & medical' },
      body: {
        ar: 'خطوط رفيعة حمرا أو زرقا. الأشعة بتحدد لو وراها وريد أكبر، وبعدها بنختار الحقن الدقيق المناسب.',
        en: 'Fine red or blue threads. Ultrasound shows whether a larger vein feeds them, then we choose the right micro-injection.',
      },
      visible: true,
    },
    {
      id: 'diabetic',
      title: { ar: 'القدم السكري', en: 'Diabetic Foot' },
      tag: { ar: 'الحفاظ على الطرف', en: 'Limb preservation' },
      body: {
        ar: 'تقييم الدورة الدموية وعلاج الجروح اللي مابتخفش، بالتنسيق مع طبيب السكر، عشان نحافظ على القدم.',
        en: 'Circulation assessment and care for wounds that will not heal, coordinated with your diabetologist to protect the foot.',
      },
      visible: true,
    },
    {
      id: 'arterial',
      title: { ar: 'شرايين الساق', en: 'Leg Arteries' },
      tag: { ar: 'ألم السمانة مع المشي', en: 'Calf pain on walking' },
      body: {
        ar: 'ألم في السمانة بيجي مع المشي ويروح مع الراحة ممكن يكون علامة ضيق في الشرايين. الكشف المبكر بيفرق.',
        en: 'Calf pain that comes with walking and eases with rest can signal narrowed arteries. Early assessment matters.',
      },
      visible: true,
    },
  ],
  faq: [
    {
      id: 'f1',
      q: { ar: 'هل دوالي الساقين خطيرة؟', en: 'Are varicose veins dangerous?' },
      a: {
        ar: 'في الأغلب لأ، وبتزيد ببطء على سنين. بس مش شكل وخلاص: ممكن تعمل وجع وتقل وتورم وهرش. لو لون الجلد حوالين الكاحل اتغيّر أو فيه جرح ماخفّش في أسبوعين، لازم تتشاف.',
        en: 'Usually not, and they progress slowly over years. But they are not only cosmetic: they can cause aching, heaviness, swelling and itching. If the skin around the ankle changes colour or a wound has not healed in two weeks, get assessed.',
      },
    },
    {
      id: 'f2',
      q: { ar: 'شعيرات ولا دوالي؟', en: 'Spider veins or varicose veins?' },
      a: {
        ar: 'الشعيرات خطوط رفيعة وفي الأغلب شكل، والدوالي أوردة منفوخة وملوية. أشعة الدوبلكس هي اللي بتفرّق.',
        en: 'Spider veins are fine threads and mostly cosmetic; varicose veins are bulging, twisted veins. A duplex ultrasound tells them apart.',
      },
    },
    {
      id: 'f3',
      q: { ar: 'العلاج بكام؟', en: 'How much does treatment cost?' },
      a: {
        ar: 'بيتحدد على 3 حاجات: نوع العلاج، رجل ولا الاتنين، وعدد الجلسات. والرقم بيتحدد بوضوح في الكشف قبل أي خطوة.',
        en: 'It depends on three things: the type of treatment, one leg or both, and the number of sessions. You get a clear figure at the consultation, before any step.',
      },
    },
    {
      id: 'f4',
      q: { ar: 'هلبس شراب ضاغط بعد الإجراء؟', en: 'Will I need compression stockings?' },
      a: {
        ar: 'أيوه، المقاس من قياس الرجل، وبيتلبس حوالي أسبوع بعد الإجراء، والمشي مطلوب. [المدة بعد تأكيد الدكتور]',
        en: 'Yes. They are fitted to your leg measurements and worn for about a week after the procedure, with regular walking. [duration to be confirmed]',
      },
    },
    {
      id: 'f5',
      q: { ar: 'الدوالي في الحمل بتروح؟', en: 'Do pregnancy varicose veins go away?' },
      a: {
        ar: 'كتير بتتحسن بعد الولادة. وقت الحمل الشراب الضاغط والحركة بيفرقوا، والكشف مايستناش لو فيه وريد ناشف وبيوجع أو تورم مفاجئ.',
        en: 'Many improve after delivery. During pregnancy, compression and movement help, but do not wait if a vein becomes hard and painful or there is sudden swelling.',
      },
    },
  ],
  announcement: {
    ar: 'مواعيد ديسمبر متاحة · الحجز بأولوية للاستشارات الخاصة',
    en: 'December appointments open · Priority booking for private consultations',
  },
  showAnnouncement: true,
}
