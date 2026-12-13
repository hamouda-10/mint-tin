export interface SpriteRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface BoxPlacement {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface FlavourConfig {
  id: string;
  productId: string;
  indexLabel: string;
  nameAr: string;
  headlineLines: [string, string];
  headlineColor: string;
  c1: string;
  c2: string;
  stickerLines: [string, string];
  descriptionAr: string;
  priceEgp: number;
  sheetUrl: string;
  lidUrl: string;
  fruitUrl?: string;
  fruitBox: BoxPlacement;
  hasSeeds: boolean;
  ingredientsAr: string;
  nutrition: {
    serving: string;
    calories: string;
    sugar: string;
    polyols: string;
    vitaminC?: string;
  };
}

export const SPRITE_RECTS: Record<string, SpriteRect> = {
  splash: { x: 0, y: 0, w: 1818, h: 1130 },
  tin: { x: 0, y: 1138, w: 963, h: 1188 },
  mint0: { x: 971, y: 1138, w: 253, h: 268 },
  mint1: { x: 1232, y: 1138, w: 264, h: 210 },
  mint2: { x: 1504, y: 1138, w: 263, h: 515 },
  mint3: { x: 971, y: 1661, w: 252, h: 272 },
  mint4: { x: 1231, y: 1661, w: 261, h: 261 },
  mint5: { x: 1500, y: 1661, w: 259, h: 223 },
  mint6: { x: 971, y: 1941, w: 251, h: 209 },
  mint7: { x: 1230, y: 1941, w: 256, h: 207 },
  mint8: { x: 1494, y: 1941, w: 167, h: 211 },
  mint9: { x: 971, y: 2160, w: 235, h: 195 },
  fruit: { x: 971, y: 2363, w: 672, h: 750 },
  logo: { x: 0, y: 3121, w: 561, h: 150 },
  seed0: { x: 569, y: 3121, w: 92, h: 85 },
  seed1: { x: 669, y: 3121, w: 124, h: 73 },
  seed2: { x: 801, y: 3121, w: 54, h: 47 },
  seed3: { x: 863, y: 3121, w: 87, h: 93 },
  seed4: { x: 958, y: 3121, w: 103, h: 91 },
  sel0: { x: 1069, y: 3121, w: 219, h: 196 },
  sel1: { x: 1296, y: 3121, w: 219, h: 197 },
  sel2: { x: 1523, y: 3121, w: 219, h: 198 },
  sel3: { x: 0, y: 3327, w: 219, h: 200 },
  sel4: { x: 227, y: 3327, w: 219, h: 201 },
};

export const MINT_BOXES: BoxPlacement[] = [
  { x: 778.7, y: 434, w: 84.3, h: 89.3 },
  { x: 581, y: 578, w: 88, h: 70 },
  { x: 697, y: 458.7, w: 87.7, h: 171.7 },
  { x: 521.7, y: 492, w: 84, h: 90.7 },
  { x: 601.3, y: 356.7, w: 87, h: 87 },
  { x: 476.3, y: 370, w: 86.3, h: 74.3 },
  { x: 519, y: 252.7, w: 83.7, h: 69.7 },
  { x: 337.3, y: 394.3, w: 85.3, h: 69 },
  { x: 353, y: 317.7, w: 55.7, h: 70.3 },
  { x: 180, y: 251, w: 78.3, h: 65 },
];

export const SEED_BOXES: BoxPlacement[] = [
  { x: 598, y: 184.7, w: 30.7, h: 28.3 },
  { x: 845.3, y: 307.3, w: 41.3, h: 24.3 },
  { x: 267, y: 432, w: 18, h: 15.7 },
  { x: 289, y: 438.7, w: 29, h: 31 },
  { x: 432, y: 505.7, w: 34.3, h: 30.3 },
];

export const TIN_MOUTH = { x: 800, y: 500 };

export const FLAVOURS: FlavourConfig[] = [
  {
    id: 'watermelon',
    productId: 'tin-watermelon',
    indexLabel: '٠١ / ٠٥',
    nameAr: 'بطيخ منعش',
    headlineLines: ['بطيخ', 'منعش'],
    headlineColor: '#fff5ea',
    c1: '#ffcdc9',
    c2: '#f0847c',
    stickerLines: ['زيرو', 'سكر'],
    descriptionAr:
      'بطيخ صيفي طازج بلمسة نعناع باردة ومنعشة بدون أي سكر مضاف. ٥٠ قرصاً في علبة جيب معدنية أنيقة.',
    priceEgp: 125,
    sheetUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F7a34f458-876c-4863-94cc-d36c060442f5.png&w=1818&q=90',
    lidUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094127_b4cc5119-c6f1-49e2-b482-68c2d89dfd44.png&w=1000&q=90',
    fruitBox: { x: 617, y: 102, w: 224, h: 250 },
    hasSeeds: true,
    ingredientsAr:
      'سوربيتول نباتي، إكسيليتول طبيعي (١٨٪)، مستخلص البطيخ الطبيعي، زيت النعناع البري، حمض الماليك، ستيرات المغنيسيوم النباتية، ألوان طبيعية من جذور الشمندر. خالٍ تماماً من السكر والجلوتين والأسبارتام.',
    nutrition: {
      serving: 'قرصان (١.٤ جم)',
      calories: '٣ سعرات حرارية',
      sugar: '٠ جم',
      polyols: '١.٣ جم (إكسيليتول صديق للأسنان)',
    },
  },
  {
    id: 'lemon',
    productId: 'tin-lemon',
    indexLabel: '٠٢ / ٠٥',
    nameAr: 'ليمون صقلي',
    headlineLines: ['ليمون', 'حامض'],
    headlineColor: '#fff9ee',
    c1: '#ffe680',
    c2: '#ffc21f',
    stickerLines: ['انتعاش', 'مضاعف'],
    descriptionAr:
      'ليمون صقلي لاذع مع نفحة نعناع ثلجي فوري وبدون نقطة سكر. ٥٠ قرصاً في علبة جيب تحفظ الطعم.',
    priceEgp: 125,
    sheetUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F6aaedd1c-2375-4f7b-a427-f1d24107dbd8.png&w=1818&q=90',
    lidUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094128_c4e528b0-0349-4541-957a-956b02d0d4bd.png&w=1000&q=90',
    fruitUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094126_e915152a-dc9e-4c6c-9a0b-0216eb1ec3f7.png&w=900&q=90',
    fruitBox: { x: 610, y: 96, w: 240, h: 240 },
    hasSeeds: false,
    ingredientsAr:
      'سوربيتول نباتي، إكسيليتول طبيعي (٢٠٪)، زيت قشر الليمون الصقلي المعصور على البارد، منتول طبيعي، حمض الستريك، خلاصة الكركم الطبيعية. خالٍ من السكر والأسبارتام.',
    nutrition: {
      serving: 'قرصان (١.٤ جم)',
      calories: '٣ سعرات حرارية',
      sugar: '٠ جم',
      polyols: '١.٣ جم',
      vitaminC: '١٥ ملجم',
    },
  },
  {
    id: 'mint',
    productId: 'tin-mint',
    indexLabel: '٠٣ / ٠٥',
    nameAr: 'نعناع مثلج',
    headlineLines: ['نعناع', 'مثلج'],
    headlineColor: '#fff5ea',
    c1: '#d3f7e3',
    c2: '#5fcf9c',
    stickerLines: ['برودة', 'ثلجية'],
    descriptionAr:
      'أوراق النعناع الطازج مع موجة منتول نقية تمنحك نفساً منتعشاً طوال اليوم وبدون سكر إطلاقاً. ٥٠ قرصاً.',
    priceEgp: 125,
    sheetUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F3e570240-8bdf-4c25-aa9d-319d2de39b45.png&w=1818&q=90',
    lidUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094129_741f134b-ca51-4251-afbc-1acb354dc0d2.png&w=1000&q=90',
    fruitUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094128_c4b242c8-5da4-437f-a297-96c07f7e0b03.png&w=900&q=90',
    fruitBox: { x: 606, y: 86, w: 250, h: 250 },
    hasSeeds: false,
    ingredientsAr:
      'سوربيتول نباتي، إكسيليتول طبيعي (٢٥٪)، زيت النعناع الفلفلي المقطر بالبخار، منتول نقي، زيت الأوكالبتوس الطبيعي، كلوروفيل نباتي. نباتي ١٠٠٪ وخالٍ من السكر.',
    nutrition: {
      serving: 'قرصان (١.٤ جم)',
      calories: '٢.٥ سعر حراري',
      sugar: '٠ جم',
      polyols: '١.٣٥ جم',
    },
  },
  {
    id: 'blueberry',
    productId: 'tin-blueberry',
    indexLabel: '٠٤ / ٠٥',
    nameAr: 'توت أزرق',
    headlineLines: ['توت', 'أزرق'],
    headlineColor: '#fff5ea',
    c1: '#dcdeff',
    c2: '#8c92ee',
    stickerLines: ['إصدار', 'جديد'],
    descriptionAr:
      'توت أزرق بري ناضج بختام نعناع ناعم ومتوازن، خالٍ تماماً من السكر. ٥٠ قرصاً في علبة جيب.',
    priceEgp: 135,
    sheetUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F1a3769d1-1294-4b73-9b03-d65050f39a0c.png&w=1818&q=90',
    lidUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094129_ad0376f9-227d-4c20-98a9-ccb6607b20eb.png&w=1000&q=90',
    fruitUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094127_f4755a31-ea87-44f7-bc99-cc355b82dd9e.png&w=900&q=90',
    fruitBox: { x: 606, y: 92, w: 244, h: 244 },
    hasSeeds: false,
    ingredientsAr:
      'سوربيتول نباتي، إكسيليتول طبيعي (١٨٪)، خلاصة التوت الأزرق البري الغني بمضادات الأكسدة، زيت النعناع الناعم، حمض الستريك، لون طبيعي من سبيرولينا وجزر أسود.',
    nutrition: {
      serving: 'قرصان (١.٤ جم)',
      calories: '٣ سعرات حرارية',
      sugar: '٠ جم',
      polyols: '١.٣ جم',
    },
  },
  {
    id: 'orange',
    productId: 'tin-orange',
    indexLabel: '٠٥ / ٠٥',
    nameAr: 'برتقال طازج',
    headlineLines: ['برتقال', 'طازج'],
    headlineColor: '#fff5ea',
    c1: '#ffdcb0',
    c2: '#ff9440',
    stickerLines: ['فيتامين', 'سي +'],
    descriptionAr:
      'برتقال ناضج تحت الشمس مع لمسة نعناع منعشة ومدعّم بفيتامين سي بدون سكر. ٥٠ قرصاً في علبة جيب.',
    priceEgp: 135,
    sheetUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd2ol7oe51mr4n9.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fe3fba32c-73de-485a-a7e3-a266e89c767f.png&w=1818&q=90',
    lidUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094128_35d4514d-59c8-4964-bee4-d8adc44cfd6b.png&w=1000&q=90',
    fruitUrl:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261213_094226_629140f2-b329-4c07-9bee-44de323f88c7.png&w=900&q=90',
    fruitBox: { x: 608, y: 94, w: 242, h: 242 },
    hasSeeds: false,
    ingredientsAr:
      'سوربيتول نباتي، إكسيليتول طبيعي (١٨٪)، زيت البرتقال الحلو الطبيعي، حمض الأسكوربيك (فيتامين سي)، زيت النعناع، خلاصة البابريكا الطبيعية. خالٍ تماماً من السكر.',
    nutrition: {
      serving: 'قرصان (١.٤ جم)',
      calories: '٣ سعرات حرارية',
      sugar: '٠ جم',
      polyols: '١.٣ جم',
      vitaminC: '٣٠ ملجم (٣٣٪ احتياج يومي)',
    },
  },
];
