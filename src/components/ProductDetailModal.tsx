import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import { PACK_OPTIONS, formatEgp, getPackPrice } from '../data/products';
import { PackOption, Product } from '../types/store';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, pack: PackOption, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  const [selectedPackId, setSelectedPackId] = useState<PackOption['id']>('single');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setSelectedPackId('single');
    setQty(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [product, onClose]);

  if (!product) return null;

  const activePack =
    PACK_OPTIONS.find((p) => p.id === selectedPackId) ?? PACK_OPTIONS[0];
  const unitPrice = product.allowPackTiers
    ? getPackPrice(product.priceEgp, activePack)
    : product.priceEgp;
  const totalPrice = unitPrice * qty;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#2b1014]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#fffaf4] text-[#2b1014] shadow-2xl border border-[#2b1014]/12 grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Visual Side */}
        <div
          className="relative min-h-[280px] md:min-h-full flex items-center justify-center overflow-hidden"
          style={{
            background:
              product.imageStyle === 'lid'
                ? `radial-gradient(circle at 50% 45%, #ffffff 0%, ${product.accentBg} 85%)`
                : product.accentBg,
          }}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="md:hidden absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-white/90 text-[#2b1014] flex items-center justify-center shadow-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {product.imageStyle === 'lid' ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-64 h-64 sm:w-72 sm:h-72 object-contain drop-shadow-[0_24px_28px_rgba(43,16,20,0.22)] p-4"
            />
          ) : (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
        </div>

        {/* Contiguous Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-medium text-[#2b1014]/60 mb-1.5">
                  <span>{product.categoryLabel}</span>
                  <span className="mx-1.5">·</span>
                  <span>{product.piecesLabel}</span>
                  <span className="mx-1.5">·</span>
                  <span>{product.weightLabel}</span>
                </div>
                <h2
                  id="pdp-modal-title"
                  className="font-ruqaa text-3xl sm:text-4xl font-bold text-[#2b1014] leading-tight"
                >
                  {product.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="إغلاق"
                className="hidden md:flex w-10 h-10 rounded-full bg-[#f2ebe2] text-[#2b1014] items-center justify-center hover:bg-[#2b1014] hover:text-[#fff5ea] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-bold tabular-nums text-[#2b1014]">
                {formatEgp(unitPrice)}
              </span>
              {product.compareAtEgp && selectedPackId === 'single' && (
                <span className="text-sm text-[#2b1014]/45 line-through tabular-nums">
                  {formatEgp(product.compareAtEgp)}
                </span>
              )}
              <span className="text-xs text-emerald-800 font-semibold">
                متوفر للشحن الفوري في مصر
              </span>
            </div>

            <p className="text-sm text-[#2b1014]/80 leading-relaxed">{product.description}</p>

            {/* Pack Tier Selection (for single-tin products) */}
            {product.allowPackTiers && (
              <div>
                <p className="text-xs font-bold text-[#2b1014] mb-2.5">اختر حجم الباقة:</p>
                <div className="grid grid-cols-3 gap-2">
                  {PACK_OPTIONS.map((pack) => {
                    const price = getPackPrice(product.priceEgp, pack);
                    const isSelected = selectedPackId === pack.id;
                    return (
                      <button
                        key={pack.id}
                        type="button"
                        onClick={() => setSelectedPackId(pack.id)}
                        className={`p-3 rounded-xl border text-right transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#2b1014] text-[#fff5ea] border-[#2b1014]'
                            : 'bg-white text-[#2b1014] border-[#2b1014]/14 hover:border-[#2b1014]/40'
                        }`}
                      >
                        <div className="text-xs font-bold">{pack.label}</div>
                        <div className="mt-1 text-sm font-bold tabular-nums">
                          {formatEgp(price)}
                        </div>
                        <div
                          className={`mt-0.5 text-[11px] ${
                            isSelected ? 'text-[#fff5ea]/80' : 'text-emerald-800 font-semibold'
                          }`}
                        >
                          {pack.note}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Highlights */}
            <ul className="space-y-2 text-sm text-[#2b1014]/85">
              {product.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-800 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Nutrition Compact Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-[#2b1014]/10 text-center">
              <div className="p-2 rounded-lg bg-[#f4ede4]">
                <div className="text-[11px] text-[#2b1014]/60">السكر</div>
                <div className="text-xs font-bold text-emerald-800 mt-0.5">
                  {product.nutrition.sugar}
                </div>
              </div>
              <div className="p-2 rounded-lg bg-[#f4ede4]">
                <div className="text-[11px] text-[#2b1014]/60">السعرات</div>
                <div className="text-xs font-bold mt-0.5">{product.nutrition.calories}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#f4ede4]">
                <div className="text-[11px] text-[#2b1014]/60">إكسيليتول</div>
                <div className="text-xs font-bold mt-0.5">{product.nutrition.xylitol}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#f4ede4]">
                <div className="text-[11px] text-[#2b1014]/60">صافي كارب</div>
                <div className="text-xs font-bold mt-0.5">{product.nutrition.carbs}</div>
              </div>
            </div>

            <details className="text-xs text-[#2b1014]/70">
              <summary className="cursor-pointer font-bold text-[#2b1014] select-none">
                عرض المكونات الكاملة
              </summary>
              <p className="mt-2 leading-relaxed">{product.ingredients}</p>
            </details>
          </div>

          {/* Quantity + Primary Add CTA */}
          <div className="pt-4 border-t border-[#2b1014]/10 flex items-center gap-3">
            <div className="h-12 px-3 rounded-full border border-[#2b1014]/18 bg-white flex items-center gap-3 shrink-0">
              <button
                type="button"
                aria-label="زيادة الكمية"
                onClick={() => setQty((n) => Math.min(10, n + 1))}
                className="w-7 h-7 rounded-full hover:bg-[#f2ebe2] flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <span className="min-w-[20px] text-center font-bold tabular-nums">{qty}</span>
              <button
                type="button"
                aria-label="تقليل الكمية"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
                className="w-7 h-7 rounded-full hover:bg-[#f2ebe2] flex items-center justify-center cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(
                  product,
                  product.allowPackTiers ? activePack : PACK_OPTIONS[0],
                  qty
                );
                onClose();
              }}
              className="flex-1 h-12 px-5 rounded-full bg-[#2b1014] text-[#fff5ea] font-bold text-sm hover:bg-[#471c22] transition-colors flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
            >
              <span>أضف إلى السلة</span>
              <span className="opacity-45">|</span>
              <span className="tabular-nums">{formatEgp(totalPrice)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
