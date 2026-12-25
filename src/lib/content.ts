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

export type Credential = { id: string; title: Bi; detail: Bi }
export type Milestone = { id: string; year: string; title: Bi; detail: Bi }

export type About = {
  lead: Bi // large opening sentence
  quote: Bi
  credentials: Credential[]
  pillars: { id: string; title: Bi; body: Bi }[]
  expertise: Bi[]
  timeline: Milestone[]
  languages: Bi
}

export type SocialId = 'facebook' | 'instagram' | 'tiktok' | 'youtube'

export type SiteContent = {
  whatsapp: string // international format without + (e.g. 2010xxxxxxxx). Empty = placeholder
  phoneDisplay: string
  social: Record<SocialId, string> // full https:// links. Empty = the icon stays hidden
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
  about: About
}

export const defaultContent: SiteContent = {
  whatsapp: '200000000000', // PLACEHOLDER: not a real number (Egyptian mobiles start with 1). Replace with the clinic WhatsApp, e.g. 2010xxxxxxxx
  phoneDisplay: '[رقم الحجز]',
  social: { facebook: 'https://www.facebook.com/share/1EfYkyqoCH/', instagram: 'https://www.instagram.com/dr.amro_hassane', tiktok: '', youtube: '' },
  doctorName: { ar: 'د. عمرو حسان', en: 'Dr. Amro Hassane' },
  doctorTitle: {
    ar: 'استشاري جراحة الأوعية الدموية [اللقب بالصيغة اللي الدكتور يأكدها]',
    en: 'Vascular & Endovascular Surgeon [title to be confirmed]',
  },
  doctorBio: {
    ar: 'بيعالج دوالي الساقين والشعيرات والقدم السكري ومشاكل شرايين الساق في بوتيك كلينكس، ايتيرنا هيلث كير سيتي، ميفيدا. فلسفته بسيطة: التشخيص الدقيق الأول، والشرح الهادي قبل أي إجراء.',
    en: 'Treats varicose and spider veins, diabetic foot and leg arterial disease at Boutique Clinics, Eterna Healthcare City, Mivida. His philosophy is simple: precise diagnosis first, and a calm explanation before any procedure.',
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
    ar: 'بوتيك كلينكس، ايتيرنا هيلث كير سيتي، شارع التسعين، ميفيدا، التجمع الخامس، القاهرة الجديدة',
    en: 'Boutique Clinics - Eterna Healthcare City, 90 Avenue, Mivida, 5th Settlement, New Cairo, Egypt',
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
  about: {
    lead: {
      ar: 'جرّاح أوعية دموية اختار يتخصص في حاجة واحدة ويعملها صح: إن رجليك ترجع خفيفة، بأقل تدخل ممكن، وبشرح واضح قبل أي خطوة.',
      en: 'A vascular surgeon who chose to focus on one thing and do it properly: giving you lighter legs with the least invasive option, and a clear explanation before every step.',
    },
    quote: {
      ar: 'مفيش إجراء قبل ما حضرتك تفهم كل حاجة، وتختار وإنت مطمّن.',
      en: 'No procedure before you understand everything and choose with confidence.',
    },
    credentials: [
      { id: 'c1', title: { ar: 'استشاري جراحة الأوعية الدموية', en: 'Consultant Vascular Surgeon' }, detail: { ar: '[الجهة / المستشفى]', en: '[Hospital / institution]' } },
      { id: 'c2', title: { ar: 'دكتوراه / زمالة جراحة الأوعية', en: 'MD / Fellowship in Vascular Surgery' }, detail: { ar: '[الجامعة والسنة]', en: '[University and year]' } },
      { id: 'c3', title: { ar: 'تدريب في علاج الدوالي بالليزر', en: 'Training in endovenous laser' }, detail: { ar: '[مكان التدريب]', en: '[Training centre]' } },
      { id: 'c4', title: { ar: 'عضو الجمعية المصرية لجراحة الأوعية', en: 'Member, Egyptian Society for Vascular Surgery' }, detail: { ar: '[يتأكد من الدكتور]', en: '[to be confirmed]' } },
    ],
    pillars: [
      {
        id: 'p1',
        title: { ar: 'تشخيص قبل أي قرار', en: 'Diagnosis before decisions' },
        body: { ar: 'أشعة دوبلكس في نفس الكشف، علشان القرار يتبني على صورة حقيقية مش على الشكل.', en: 'Duplex ultrasound in the same visit, so every decision rests on a real picture, not on appearance.' },
      },
      {
        id: 'p2',
        title: { ar: 'أقل تدخل ممكن', en: 'The least invasive option' },
        body: { ar: 'ليزر وحقن بالرغوة من غير جرح كبير ولا بنج كلي في أغلب الحالات، ومرواح في نفس اليوم.', en: 'Laser and foam with no large incisions or general anaesthesia in most cases, and home the same day.' },
      },
      {
        id: 'p3',
        title: { ar: 'متابعة لحد ما تخلص', en: 'Follow-up to the finish' },
        body: { ar: 'خطة مكتوبة، ومتابعة بعد الإجراء، ورقم تتواصل عليه لو عندك أي سؤال.', en: 'A written plan, post-procedure check-ups, and a direct line for any question.' },
      },
    ],
    expertise: [
      { ar: 'دوالي الساقين', en: 'Varicose veins' },
      { ar: 'الليزر داخل الوريد', en: 'Endovenous laser (EVLA)' },
      { ar: 'الحقن بالرغوة', en: 'Foam sclerotherapy' },
      { ar: 'الشعيرات الدموية', en: 'Spider veins' },
      { ar: 'القدم السكري', en: 'Diabetic foot' },
      { ar: 'قصور شرايين الساق', en: 'Leg arterial disease' },
      { ar: 'أشعة دوبلكس', en: 'Duplex ultrasound' },
      { ar: 'جلطات الأوردة', en: 'Venous thrombosis' },
    ],
    timeline: [
      { id: 't1', year: '[20XX]', title: { ar: 'بكالوريوس الطب والجراحة', en: 'MBBCh, Medicine & Surgery' }, detail: { ar: '[الجامعة]', en: '[University]' } },
      { id: 't2', year: '[20XX]', title: { ar: 'ماجستير الجراحة العامة', en: 'MSc General Surgery' }, detail: { ar: '[الجامعة]', en: '[University]' } },
      { id: 't3', year: '[20XX]', title: { ar: 'دكتوراه / زمالة جراحة الأوعية', en: 'MD / Fellowship, Vascular Surgery' }, detail: { ar: '[الجهة]', en: '[Institution]' } },
      { id: 't4', year: '[20XX]', title: { ar: 'عيادة خاصة في Eterna Healthcare City', en: 'Private clinic at Eterna Healthcare City' }, detail: { ar: 'ميفيدا، التجمع الخامس', en: 'Mivida, New Cairo' } },
    ],
    languages: { ar: 'العربية والإنجليزية', en: 'Arabic and English' },
  },
}
