import { Governorate, PackOption, PaymentMethodId, Product, ProductCategory } from '../types/store';
import { FLAVOURS } from './flavours';

export const FREE_SHIPPING_THRESHOLD_EGP = 450;

export const PACK_OPTIONS: PackOption[] = [
  {
    id: 'single',
    label: 'عبوة واحدة',
    units: 1,
    discountPercent: 0,
    note: 'السعر الأساسي',
  },
  {
    id: 'trio',
    label: 'باقة ٣ عبوات',
    units: 3,
    discountPercent: 10,
    note: 'توفير ١٠٪',
  },
  {
    id: 'box6',
    label: 'كرتونة ٦ عبوات',
    units: 6,
    discountPercent: 18,
    note: 'توفير ١٨٪',
  },
];

export const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'كل المنتجات' },
  { id: 'pocket-tins', label: 'علب الجيب الكلاسيكية' },
  { id: 'bundles', label: 'باقات التوفير والهدايا' },
  { id: 'strips-jars', label: 'شرائح وعبوات السيارة' },
  { id: 'special-editions', label: 'إصدارات شرقية وخاصة' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'tin-watermelon',
    sku: 'CLY-WM-50',
    name: 'كلولي بطيخ منعش',
    subtitle: 'أقراص نعناع بفاكهة البطيخ الصيفي — زيرو سكر',
    category: 'pocket-tins',
    categoryLabel: 'علب الجيب الكلاسيكية',
    priceEgp: 125,
    image: FLAVOURS[0].lidUrl,
    imageStyle: 'lid',
    accentBg: '#fde4e2',
    accentTone: '#f0847c',
    piecesLabel: '٥٠ قرصاً',
    weightLabel: '٣٥ جم',
    sugarFree: true,
    tag: 'الأكثر طلباً',
    bestsellerRank: 1,
    flavourIndex: 0,
    description:
      'نكهة البطيخ الطازج الممزوجة بانتعاش النعناع البارد في أقراص ناعمة تذوب ببطء وتمنحك نفساً منتعشاً لساعات بدون أي سكر.',
    highlights: [
      'خالٍ ١٠٠٪ من السكر والأسبارتام ومناسب لنظام الكيتو',
      'محلّى بالإكسيليتول الطبيعي الصديق لصحة الأسنان',
      'علبة ألومنيوم أنيقة محكمة الغلق ومناسبة للجيب',
    ],
    ingredients: FLAVOURS[0].ingredientsAr,
    nutrition: {
      calories: '٣ سعرات / قرصين',
      sugar: '٠ جم',
      xylitol: '١٨٪ طبيعي',
      carbs: '٠ جم صافي',
    },
    allowPackTiers: true,
  },
  {
    id: 'tin-lemon',
    sku: 'CLY-LM-50',
    name: 'كلولي ليمون صقلي حامض',
    subtitle: 'نكهة الليمون اللاذع مع لمسة نعناع مثلج',
    category: 'pocket-tins',
    categoryLabel: 'علب الجيب الكلاسيكية',
    priceEgp: 125,
    image: FLAVOURS[1].lidUrl,
    imageStyle: 'lid',
    accentBg: '#fef3c7',
    accentTone: '#ffc21f',
    piecesLabel: '٥٠ قرصاً',
    weightLabel: '٣٥ جم',
    sugarFree: true,
    bestsellerRank: 4,
    flavourIndex: 1,
    description:
      'مزيج فريد من زيت قشر الليمون الصقلي المعصور على البارد ونفحة منتول نقية توقظ حواسك وتمنحك نشاطاً فورياً بعد الوجبات.',
    highlights: [
      'مستخلص ليمون طبيعي مدعّم بفيتامين سي',
      'انتعاش فوري مثالي بعد القهوة أو الغداء',
      'نباتي بالكامل وخالٍ من الجلوتين',
    ],
    ingredients: FLAVOURS[1].ingredientsAr,
    nutrition: {
      calories: '٣ سعرات / قرصين',
      sugar: '٠ جم',
      xylitol: '٢٠٪ طبيعي',
      carbs: '٠ جم صافي',
    },
    allowPackTiers: true,
  },
  {
    id: 'tin-mint',
    sku: 'CLY-MT-50',
    name: 'كلولي نعناع مثلج نقي',
    subtitle: 'برودة ثلجية قوية بأوراق النعناع الفلفلي',
    category: 'pocket-tins',
    categoryLabel: 'علب الجيب الكلاسيكية',
    priceEgp: 125,
    image: FLAVOURS[2].lidUrl,
    imageStyle: 'lid',
    accentBg: '#dcf7e8',
    accentTone: '#5fcf9c',
    piecesLabel: '٥٠ قرصاً',
    weightLabel: '٣٥ جم',
    sugarFree: true,
    tag: 'انتعاش ثلجي',
    bestsellerRank: 2,
    flavourIndex: 2,
    description:
      'التركيبة الكلاسيكية الأقوى من كلولي: زيت النعناع الفلفلي المقطر بالبخار مع نسبة مرتفعة من الإكسيليتول لبرودة صافية تدوم طويلاً.',
    highlights: [
      'أعلى تركيز منتول طبيعي لانتعاش فائق',
      '٢٥٪ إكسيليتول لدعم صحة الفم واللثة',
      'مثالي للاجتماعات والقيادة والسفر',
    ],
    ingredients: FLAVOURS[2].ingredientsAr,
    nutrition: {
      calories: '٢.٥ سعر / قرصين',
      sugar: '٠ جم',
      xylitol: '٢٥٪ طبيعي',
      carbs: '٠ جم صافي',
    },
    allowPackTiers: true,
  },
  {
    id: 'tin-blueberry',
    sku: 'CLY-BB-50',
    name: 'كلولي توت أزرق بري',
    subtitle: 'توت أزرق غني مع ختام نعناع ناعم',
    category: 'pocket-tins',
    categoryLabel: 'علب الجيب الكلاسيكية',
    priceEgp: 135,
    image: FLAVOURS[3].lidUrl,
    imageStyle: 'lid',
    accentBg: '#e5e7ff',
    accentTone: '#8c92ee',
    piecesLabel: '٥٠ قرصاً',
    weightLabel: '٣٥ جم',
    sugarFree: true,
    tag: 'إصدار جديد',
    bestsellerRank: 5,
    flavourIndex: 3,
    description:
      'طعم التوت الأزرق البري المتوازن مع برودة خفيفة ولطيفة تناسب محبي النكهات الفاكهية الناعمة دون حدة مفرطة.',
    highlights: [
      'خلاصة توت أزرق طبيعي غني بمضادات الأكسدة',
      'ألوان نباتية ١٠٠٪ بدون صبغات صناعية',
      'طعم فاكهي متوازن ومحبوب لدى الجميع',
    ],
    ingredients: FLAVOURS[3].ingredientsAr,
    nutrition: {
      calories: '٣ سعرات / قرصين',
      sugar: '٠ جم',
      xylitol: '١٨٪ طبيعي',
      carbs: '٠ جم صافي',
    },
    allowPackTiers: true,
  },
  {
    id: 'tin-orange',
    sku: 'CLY-OR-50',
    name: 'كلولي برتقال طازج + فيتامين سي',
    subtitle: 'برتقال مشمس مدعّم بفيتامين سي اليومي',
    category: 'pocket-tins',
    categoryLabel: 'علب الجيب الكلاسيكية',
    priceEgp: 135,
    image: FLAVOURS[4].lidUrl,
    imageStyle: 'lid',
    accentBg: '#ffebd4',
    accentTone: '#ff9440',
    piecesLabel: '٥٠ قرصاً',
    weightLabel: '٣٥ جم',
    sugarFree: true,
    bestsellerRank: 6,
    flavourIndex: 4,
    description:
      'حلاوة البرتقال الطبيعي الطازج مع لمسة نعناع خفيفة وجرعة داعمة من فيتامين سي في كل قرص لتجديد نشاطك طوال اليوم.',
    highlights: [
      'مدعّم بـ ٣٠ ملجم فيتامين سي لكل حصة',
      'مستخلص زيت البرتقال الحلو الطبيعي',
      'خيار مثالي للمناعة والانتعاش اليومي',
    ],
    ingredients: FLAVOURS[4].ingredientsAr,
    nutrition: {
      calories: '٣ سعرات / قرصين',
      sugar: '٠ جم',
      xylitol: '١٨٪ طبيعي',
      carbs: '٠ جم صافي',
    },
    allowPackTiers: true,
  },
  {
    id: 'bundle-tasting-5',
    sku: 'CLY-BOX-5',
    name: 'بوكس التذوق الخماسي الكامل',
    subtitle: 'جميع النكهات الخمس في علبة هدايا فاخرة (٢٥٠ قرصاً)',
    category: 'bundles',
    categoryLabel: 'باقات التوفير والهدايا',
    priceEgp: 540,
    compareAtEgp: 645,
    image: '/src/assets/images/cluley_variety_box_1797164481291.jpg',
    imageStyle: 'photo',
    accentBg: '#f3ede5',
    accentTone: '#2b1014',
    piecesLabel: '٥ علب × ٥٠ قرصاً',
    weightLabel: '١٧٥ جم',
    sugarFree: true,
    tag: 'وفر ١٠٥ ج.م',
    bestsellerRank: 3,
    description:
      'جرّب عالم كلولي بالكامل في صندوق هدايا صلب أنيق يضم النكهات الخمس الأيقونية: بطيخ، ليمون صقلي، نعناع مثلج، توت أزرق، وبرتقال فيتامين سي — مع شحن مجاني فوري.',
    highlights: [
      'يؤهلك تلقائياً للشحن المجاني داخل مصر',
      'توفير ١٠٥ ج.م مقارنة بشراء العلب منفردة',
      'تغليف فاخر جاهز للإهداء في المناسبات والعمل',
    ],
    ingredients:
      'يحتوي الصندوق على علبة واحدة من كل نكهة (بطيخ، ليمون، نعناع، توت أزرق، برتقال). جميع الأقراص خالية من السكر ومحلّاة بالإكسيليتول الطبيعي.',
    nutrition: {
      calories: '٣ سعرات / قرصين',
      sugar: '٠ جم',
      xylitol: '١٨–٢٥٪ طبيعي',
      carbs: '٠ جم صافي',
    },
    allowPackTiers: false,
  },
  {
    id: 'strips-peppermint-duo',
    sku: 'CLY-STR-48',
    name: 'شرائح النعناع الذائبة الفورية',
    subtitle: 'عبوة مزدوجة من الشرائح الرقيقة الذائبة في ثوانٍ',
    category: 'strips-jars',
    categoryLabel: 'شرائح وعبوات السيارة',
    priceEgp: 110,
    image: '/src/assets/images/cluley_mint_strips_1797164488468.jpg',
    imageStyle: 'photo',
    accentBg: '#e4f2ec',
    accentTone: '#2a7b5b',
    piecesLabel: '٤٨ شريحة (عبوتان)',
    weightLabel: '١٢ جم',
    sugarFree: true,
    tag: 'تذوب فوراً',
    bestsellerRank: 7,
    description:
      'شرائح رقيقة فائقة السرعة تذوب على اللسان خلال ٣ ثوانٍ لتمنحك انتعاشاً فورياً قبل الاجتماعات والمكالمات، بتصميم مسطّح يناسب الجيب والمحفظة.',
    highlights: [
      'تذوب خلال ٣ ثوانٍ بدون مضغ أو بقايا',
      'عبوتان أنيقتان (نعناع أخضر + نعناع كريمي)',
      '٠ سعرات حرارية وخالية تماماً من السكر',
    ],
    ingredients:
      'بولولان نباتي، زيت النعناع الفلفلي النقي، منتول طبيعي، إكسيليتول، ليسيثين عباد الشمس، خلاصة النعناع الأخضر.',
    nutrition: {
      calories: '٠ سعر حراري',
      sugar: '٠ جم',
      xylitol: 'نعم',
      carbs: '٠ جم',
    },
    allowPackTiers: true,
  },
  {
    id: 'jar-berry-car',
    sku: 'CLY-JAR-180',
    name: 'عبوة السيارة والمكتب — توت ونعناع',
    subtitle: 'برطمان عائلي محكم لحامل أكواب السيارة (١٨٠ قرصاً)',
    category: 'strips-jars',
    categoryLabel: 'شرائح وعبوات السيارة',
    priceEgp: 285,
    compareAtEgp: 330,
    image: '/src/assets/images/cluley_berry_jar_1797164481241.jpg',
    imageStyle: 'photo',
    accentBg: '#ecebf8',
    accentTone: '#646bc7',
    piecesLabel: '١٨٠ قرصاً',
    weightLabel: '١٣٥ جم',
    sugarFree: true,
    tag: 'حجم عائلي',
    bestsellerRank: 8,
    description:
      'مصمم خصيصاً ليناسب حامل الأكواب في السيارة أو سطح المكتب، مع غطاء معدني محكم ومزيج غني من أقراص التوت الأزرق والتوت البري والنعناع الخالية من السكر.',
    highlights: [
      'يكفي لأكثر من شهرين من الاستخدام اليومي',
      'مصمم بقياس مثالي لحامل أكواب السيارة',
      'يحفظ القرمشة والانتعاش حتى آخر قرص',
    ],
    ingredients:
      'سوربيتول نباتي، إكسيليتول طبيعي (٢٠٪)، خلاصة التوت الأزرق وتوت العليق، زيت النعناع، حمض الماليك، ألوان فواكه طبيعية.',
    nutrition: {
      calories: '٣ سعرات / قرصين',
      sugar: '٠ جم',
      xylitol: '٢٠٪ طبيعي',
      carbs: '٠ جم صافي',
    },
    allowPackTiers: false,
  },
  {
    id: 'special-ginger-lemon',
    sku: 'CLY-GL-50',
    name: 'كلولي ليمون وزنجبيل طبيعي',
    subtitle: 'إصدار دافئ ومنعش يهدّئ الحلق وينعش النفس',
    category: 'special-editions',
    categoryLabel: 'إصدارات شرقية وخاصة',
    priceEgp: 145,
    image: '/src/assets/images/cluley_citrus_ginger_1797164478657.jpg',
    imageStyle: 'photo',
    accentBg: '#f9f0dc',
    accentTone: '#c98a20',
    piecesLabel: '٥٠ قرصاً',
    weightLabel: '٣٥ جم',
    sugarFree: true,
    tag: 'إصدار خاص',
    bestsellerRank: 9,
    description:
      'توليفة راقية تجمع دفء جذور الزنجبيل الطبيعي وانتعاش الليمون الأصفر مع لمسة منتول لطيفة، مثالية لأوقات السفر والعمل الطويل وتقلبات الجو.',
    highlights: [
      'مستخلص زنجبيل طبيعي حقيقي لتهدئة الحلق',
      'خالٍ من السكر ومناسب للاستخدام طوال اليوم',
      'علبة معدنية مطفية بلون الزعفران والكريمي',
    ],
    ingredients:
      'سوربيتول نباتي، إكسيليتول طبيعي، خلاصة جذور الزنجبيل، زيت الليمون الطبيعي، منتول نقي، خلاصة عسل طبيعي منزوع السكر.',
    nutrition: {
      calories: '٣ سعرات / قرصين',
      sugar: '٠ جم',
      xylitol: '١٨٪ طبيعي',
      carbs: '٠ جم صافي',
    },
    allowPackTiers: true,
  },
  {
    id: 'special-arabic-coffee',
    sku: 'CLY-AC-50',
    name: 'كلولي قهوة عربية وهيل',
    subtitle: 'إصدار شرقي فاخر بنكهة البن المحمص والحبهان',
    category: 'special-editions',
    categoryLabel: 'إصدارات شرقية وخاصة',
    priceEgp: 155,
    image: '/src/assets/images/cluley_espresso_mint_1797164480690.jpg',
    imageStyle: 'photo',
    accentBg: '#efe8e2',
    accentTone: '#4a2e22',
    piecesLabel: '٥٠ قرصاً',
    weightLabel: '٣٥ جم',
    sugarFree: true,
    tag: 'حصري لمصر',
    bestsellerRank: 10,
    description:
      'ابتكار مستوحى من الأصالة الشرقية: أقراص خالية من السكر تمزج عبق حبوب القهوة العربية المحمصة مع نفحات الهيل الأخضر الطازج ولمسة انتعاش ناعمة.',
    highlights: [
      'نكهة بن أرابيكا محمص مع هيل أخضر طبيعي',
      'يحتوي على لمسة كافيين طبيعية لطيفة للتركيز',
      'هدية مميزة لعشاق القهوة والذوق الرفيع',
    ],
    ingredients:
      'سوربيتول نباتي، إكسيليتول طبيعي، مستخلص قهوة أرابيكا محمصة، زيت الهيل الأخضر (الحبهان)، نكهة نعناع ناعمة، ستيرات نباتية.',
    nutrition: {
      calories: '٣.٥ سعر / قرصين',
      sugar: '٠ جم',
      xylitol: '١٨٪ طبيعي',
      carbs: '٠ جم صافي',
    },
    allowPackTiers: true,
  },
];

export const GOVERNORATES: Governorate[] = [
  { id: 'cairo', name: 'القاهرة الكبرى', shippingEgp: 45, etaDays: 'خلال ٢٤ ساعة' },
  { id: 'giza', name: 'الجيزة والشيخ زايد وأكتوبر', shippingEgp: 45, etaDays: 'خلال ٢٤ ساعة' },
  { id: 'alex', name: 'الإسكندرية', shippingEgp: 55, etaDays: '١ – ٢ يوم عمل' },
  { id: 'delta', name: 'الدلتا (المنصورة، طنطا، الزقازيق، دمياط)', shippingEgp: 55, etaDays: '٢ يوم عمل' },
  { id: 'canal', name: 'مدن القناة (الإسماعيلية، بورسعيد، السويس)', shippingEgp: 55, etaDays: '٢ يوم عمل' },
  { id: 'upper', name: 'الصعيد (أسيوط، المنيا، سوهاج، الأقصر، أسوان)', shippingEgp: 70, etaDays: '٢ – ٤ أيام عمل' },
  { id: 'redsea', name: 'البحر الأحمر وشرم الشيخ والغردقة', shippingEgp: 75, etaDays: '٢ – ٤ أيام عمل' },
];

export const PAYMENT_METHODS: {
  id: PaymentMethodId;
  title: string;
  subtitle: string;
  badge: string;
}[] = [
  {
    id: 'cod',
    title: 'الدفع عند الاستلام',
    subtitle: 'ادفع نقداً بالجنيه المصري للمندوب بعد معاينة الطلب',
    badge: 'الأكثر اختياراً',
  },
  {
    id: 'vodafone-cash',
    title: 'فودافون كاش والمحافظ الإلكترونية',
    subtitle: 'فودافون كاش · أورانج كاش · اتصالات كاش · WE Pay',
    badge: 'فوري بالجنيه',
  },
  {
    id: 'instapay',
    title: 'إنستا باي (InstaPay)',
    subtitle: 'تحويل بنكي لحظي بدون رسوم عبر عنوان الدفع IPA',
    badge: 'بدون رسوم',
  },
  {
    id: 'fawry',
    title: 'الدفع عبر فوري (Fawry)',
    subtitle: 'استلم كود دفع فوري صالح ٤٨ ساعة في أقرب ماكينة فوري',
    badge: '٣٠٠ ألف منفذ',
  },
  {
    id: 'card',
    title: 'بطاقة ميزة / فيزا / ماستركارد',
    subtitle: 'دفع إلكتروني مشفّر وآمن بالبطاقات البنكية المصرية والدولية',
    badge: 'دفع مشفر',
  },
];

export const PROMO_CODES: Record<string, { type: 'percent' | 'fixed'; value: number; label: string }> = {
  CLULEY15: { type: 'percent', value: 15, label: 'خصم ١٥٪ على إجمالي السلة' },
  EGYPT50: { type: 'fixed', value: 50, label: 'خصم ٥٠ ج.م فوري' },
};

export function formatEgp(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')} ج.م`;
}

export function getPackPrice(basePrice: number, pack: PackOption): number {
  const raw = basePrice * pack.units;
  return Math.round(raw * (1 - pack.discountPercent / 100));
}
