import React from 'react';
import {
  Banknote,
  CreditCard,
  Landmark,
  Receipt,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD_EGP, GOVERNORATES, PAYMENT_METHODS, formatEgp } from '../data/products';

interface StoryAndDeliveryProps {
  onNavigateShop: () => void;
}

const PAYMENT_ICONS: Record<string, React.ReactNode> = {
  cod: <Banknote className="w-5 h-5" />,
  'vodafone-cash': <Smartphone className="w-5 h-5" />,
  instapay: <Landmark className="w-5 h-5" />,
  fawry: <Receipt className="w-5 h-5" />,
  card: <CreditCard className="w-5 h-5" />,
};

export const StoryAndDelivery: React.FC<StoryAndDeliveryProps> = ({ onNavigateShop }) => {
  return (
    <>
      {/* Story & Craftsmanship Section */}
      <section
        id="story"
        dir="rtl"
        className="bg-[#2b1014] text-[#fff5ea] py-20 sm:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#fff5ea]/65 mb-2">
                فلسفة كلولي · جودة أوروبية بذوق يناسب يومك
              </p>
              <h2 className="font-ruqaa text-4xl sm:text-5xl font-bold text-[#fff5ea] leading-tight">
                انتعاش حقيقي بلا ذرة سكر
              </h2>
              <p className="mt-5 text-base text-[#fff5ea]/80 leading-relaxed">
                بدأنا كلولي بسؤال بسيط: لماذا تضطر للاختيار بين طعم الفواكه الغني وبين الحفاظ على
                أسنانك ونظامك الغذائي؟ طوّرنا أقراصاً مضغوطة على البارد بزيت الفواكه الطبيعي
                والإكسيليتول النقي، داخل علبة معدنية مصممة لترافق جيبك في كل مشوار.
              </p>

              <button
                type="button"
                onClick={onNavigateShop}
                className="mt-8 px-7 py-3.5 rounded-full bg-[#fff5ea] text-[#2b1014] font-bold text-sm hover:opacity-90 transition-opacity cursor-pointer"
              >
                اكتشف النكهات والباقات
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  num: '٠١.',
                  title: '٠٪ سكر و٠٪ أسبارتام',
                  body: 'نستخدم الإكسيليتول النباتي المستخلص من أشجار البتولا، مناسب لمرضى السكري ومتبعي الكيتو والصيام المتقطع.',
                },
                {
                  num: '٠٢.',
                  title: '٥٠ قرصاً في كل علبة جيب',
                  body: 'علبة ألومنيوم أنيقة محكمة الإغلاق وقابلة لإعادة التدوير، تحفظ قرمشة الأقراص وعطرها حتى آخر قرص.',
                },
                {
                  num: '٠٣.',
                  title: 'خلاصات فواكه وزيوت طبيعية',
                  body: 'نعصر قشور الليمون الصقلي والبرتقال ونقطّر أوراق النعناع بالبخار لنكهة حقيقية تدوم دون طعم صناعي.',
                },
                {
                  num: '٠٤.',
                  title: 'صديق للأسنان ومنعش فوري',
                  body: 'يساعد الإكسيليتول الطبيعي على معادلة أحماض الفم بعد القهوة والوجبات ليمنحك ثقة وانتعاشاً فورياً.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="p-6 rounded-2xl bg-[#fff5ea]/6 border border-[#fff5ea]/12"
                >
                  <div className="font-ruqaa text-2xl font-bold text-[#ffcdc9] mb-2">
                    {item.num} {item.title}
                  </div>
                  <p className="text-sm text-[#fff5ea]/75 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Egyptian Payment Methods & Nationwide Delivery Section */}
      <section
        id="delivery"
        dir="rtl"
        className="bg-[#f4ede4] text-[#2b1014] py-20 sm:py-24 border-t border-[#2b1014]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#2b1014]/65 mb-2">
              تجربة شراء مصرية مريحة وآمنة · العملة المحلية ج.م
            </p>
            <h2 className="font-ruqaa text-4xl sm:text-5xl font-bold text-[#2b1014] leading-tight">
              خيارات دفع محلية وتوصيل لكل المحافظات
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Local Payment Options */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-[#2b1014]/10 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-6">
                  <ShieldCheck className="w-5 h-5 text-[#2b1014]" />
                  <h3 className="font-ruqaa text-2xl font-bold text-[#2b1014]">
                    ادفع بالطريقة الأنسب لك بالجنيه المصري
                  </h3>
                </div>

                <div className="divide-y divide-[#2b1014]/10">
                  {PAYMENT_METHODS.map((pm) => (
                    <div
                      key={pm.id}
                      className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-[#f4ede4] text-[#2b1014] flex items-center justify-center shrink-0">
                          {PAYMENT_ICONS[pm.id]}
                        </div>
                        <div>
                          <div className="font-bold text-sm sm:text-base text-[#2b1014]">
                            {pm.title}
                          </div>
                          <div className="text-xs sm:text-sm text-[#2b1014]/65 mt-0.5">
                            {pm.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#2b1014]/65 whitespace-nowrap shrink-0 mt-1">
                        {pm.badge}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Shipping Rates Table */}
            <div className="lg:col-span-5 bg-white rounded-2xl border border-[#2b1014]/10 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <Truck className="w-5 h-5 text-[#2b1014]" />
                  <h3 className="font-ruqaa text-2xl font-bold text-[#2b1014]">
                    مواعيد وأسعار الشحن في مصر
                  </h3>
                </div>
                <p className="text-sm text-emerald-800 font-semibold mb-6">
                  شحن مجاني تماماً لأي طلب بقيمة {formatEgp(FREE_SHIPPING_THRESHOLD_EGP)} فأكثر
                </p>

                <div className="divide-y divide-[#2b1014]/10 text-sm">
                  {GOVERNORATES.map((gov) => (
                    <div
                      key={gov.id}
                      className="py-3 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-semibold text-[#2b1014]">{gov.name}</div>
                        <div className="text-xs text-[#2b1014]/60">{gov.etaDays}</div>
                      </div>
                      <span className="font-bold tabular-nums text-[#2b1014] whitespace-nowrap">
                        {formatEgp(gov.shippingEgp)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2b1014]/10 text-xs text-[#2b1014]/65 leading-relaxed">
                يحق لك معاينة سلامة التغليف والمنتجات أمام المندوب قبل الدفع في حال اختيار الدفع
                عند الاستلام.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
