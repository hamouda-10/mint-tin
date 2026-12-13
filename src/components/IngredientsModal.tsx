import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { FlavourConfig } from '../data/flavours';
import { formatEgp } from '../data/products';

interface IngredientsModalProps {
  flavour: FlavourConfig | null;
  onClose: () => void;
  onAddFlavour: (flavour: FlavourConfig) => void;
}

export const IngredientsModal: React.FC<IngredientsModalProps> = ({
  flavour,
  onClose,
  onAddFlavour,
}) => {
  useEffect(() => {
    if (!flavour) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flavour, onClose]);

  if (!flavour) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2b1014]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ingredients-modal-title"
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#fffaf4] text-[#2b1014] shadow-2xl border border-[#2b1014]/10 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-6 py-5 flex items-center justify-between"
          style={{
            background: `linear-gradient(135deg, ${flavour.c1}, ${flavour.c2})`,
          }}
        >
          <div>
            <p className="text-xs font-semibold text-[#2b1014]/80 mb-1">
              بطاقة المكونات والقيم الغذائية · ٥٠ قرصاً
            </p>
            <h2
              id="ingredients-modal-title"
              className="font-ruqaa text-3xl font-bold text-[#2b1014]"
            >
              كلولي {flavour.nameAr}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-10 h-10 rounded-full bg-[#fff5ea] text-[#2b1014] flex items-center justify-center hover:bg-[#2b1014] hover:text-[#fff5ea] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-[#2b1014] mb-2">المكونات الطبيعية</h3>
            <p className="text-sm leading-relaxed text-[#2b1014]/80">{flavour.ingredientsAr}</p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#2b1014] mb-3">الحقائق الغذائية</h3>
            <div className="divide-y divide-[#2b1014]/10 border-y border-[#2b1014]/10 text-sm">
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-[#2b1014]/70">حجم الحصة</span>
                <span className="font-semibold tabular-nums">{flavour.nutrition.serving}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-[#2b1014]/70">السعرات الحرارية</span>
                <span className="font-semibold tabular-nums">{flavour.nutrition.calories}</span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-[#2b1014]/70">السكر المضاف</span>
                <span className="font-bold text-emerald-800 tabular-nums">
                  {flavour.nutrition.sugar}
                </span>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <span className="text-[#2b1014]/70">البوليولات الطبيعية</span>
                <span className="font-semibold tabular-nums">{flavour.nutrition.polyols}</span>
              </div>
              {flavour.nutrition.vitaminC && (
                <div className="py-2.5 flex items-center justify-between">
                  <span className="text-[#2b1014]/70">فيتامين سي</span>
                  <span className="font-semibold tabular-nums">{flavour.nutrition.vitaminC}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 pt-1">
            <div>
              <span className="block text-xs text-[#2b1014]/65">سعر العبوة في مصر</span>
              <span className="text-xl font-bold tabular-nums">{formatEgp(flavour.priceEgp)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onAddFlavour(flavour);
                onClose();
              }}
              className="px-6 py-3 rounded-full bg-[#2b1014] text-[#fff5ea] font-bold text-sm hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
            >
              أضف للسلة الآن
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
