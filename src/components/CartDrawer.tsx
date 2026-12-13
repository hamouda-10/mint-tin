import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Minus,
  Package,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD_EGP, PROMO_CODES, formatEgp } from '../data/products';
import { CartItem, OrderRecord } from '../types/store';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  orders: OrderRecord[];
  promoCode: string | null;
  onApplyPromo: (code: string | null) => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
  onBrowseShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  orders,
  promoCode,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onProceedToCheckout,
  onBrowseShop,
}) => {
  const [activeTab, setActiveTab] = useState<'cart' | 'orders'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPriceEgp * item.quantity, 0);
  const promoObj = promoCode ? PROMO_CODES[promoCode] : undefined;
  const discount = promoObj
    ? promoObj.type === 'percent'
      ? Math.round((subtotal * promoObj.value) / 100)
      : Math.min(subtotal, promoObj.value)
    : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD_EGP - afterDiscount);
  const freeShippingProgress = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD_EGP) * 100);
  const estimatedShipping = afterDiscount === 0 || remainingForFreeShipping === 0 ? 0 : 45;
  const total = afterDiscount + estimatedShipping;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    if (!cleaned) return;
    if (PROMO_CODES[cleaned]) {
      onApplyPromo(cleaned);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('كود غير صحيح — جرّب CLULEY15 أو EGYPT50');
    }
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex justify-end bg-[#2b1014]/55 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="سلة التسوق والطلبات"
    >
      <div
        className="w-full max-w-md h-full bg-[#fffaf4] text-[#2b1014] shadow-2xl flex flex-col border-r border-[#2b1014]/12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#2b1014]/10 flex items-center justify-between">
          <div>
            <h2 className="font-ruqaa text-3xl font-bold text-[#2b1014] leading-none">
              علبتي وطلباتي
            </h2>
            <p className="text-xs text-[#2b1014]/65 mt-1">
              الأسعار بالجنيه المصري · شحن لجميع المحافظات
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="w-10 h-10 rounded-full bg-[#f2ebe2] text-[#2b1014] flex items-center justify-center hover:bg-[#2b1014] hover:text-[#fff5ea] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Segmented Tabs: Cart / Order History */}
        <div className="px-6 pt-4">
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#f2ebe2]">
            <button
              type="button"
              onClick={() => setActiveTab('cart')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'cart'
                  ? 'bg-white text-[#2b1014] shadow-xs'
                  : 'text-[#2b1014]/70 hover:text-[#2b1014]'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>السلة ({items.reduce((s, i) => s + i.quantity, 0)})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('orders')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-white text-[#2b1014] shadow-xs'
                  : 'text-[#2b1014]/70 hover:text-[#2b1014]'
              }`}
            >
              <Package className="w-4 h-4" />
              <span>طلباتي ({orders.length})</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Shopping Cart */}
        {activeTab === 'cart' ? (
          <>
            {items.length > 0 && (
              <div className="px-6 pt-4">
                <div className="p-3.5 rounded-xl bg-[#f4ede4] border border-[#2b1014]/8">
                  <div className="flex items-center justify-between text-xs font-semibold mb-2">
                    {remainingForFreeShipping === 0 ? (
                      <span className="text-emerald-800 flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        تهانينا! حصلت على شحن مجاني داخل مصر
                      </span>
                    ) : (
                      <span>
                        أضف منتجات بقيمة{' '}
                        <strong className="tabular-nums">
                          {formatEgp(remainingForFreeShipping)}
                        </strong>{' '}
                        للشحن المجاني
                      </span>
                    )}
                    <span className="tabular-nums text-[#2b1014]/65">
                      {Math.round(freeShippingProgress)}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#2b1014]/12 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#2b1014] transition-all duration-300"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-2xl bg-[#f4ede4] flex items-center justify-center mb-4 text-[#2b1014]/60">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="font-ruqaa text-2xl font-bold text-[#2b1014] mb-1">
                    سلتك فارغة حالياً
                  </h3>
                  <p className="text-sm text-[#2b1014]/65 max-w-xs mb-6">
                    ابدأ بإضافة نكهاتك المفضلة من علب كلولي أو باقات التوفير الخالية من السكر.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                    className="px-6 py-3 rounded-full bg-[#2b1014] text-[#fff5ea] text-sm font-bold cursor-pointer"
                  >
                    تصفح المنتجات
                  </button>
                </div>
              ) : (
                <>
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="p-3.5 rounded-xl bg-white border border-[#2b1014]/10 flex gap-3.5 items-center"
                    >
                      <div
                        className="w-20 h-20 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: item.accentBg }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className={
                            item.imageStyle === 'lid'
                              ? 'w-16 h-16 object-contain'
                              : 'w-full h-full object-cover'
                          }
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-sm text-[#2b1014] truncate">
                            {item.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`حذف ${item.name}`}
                            className="text-[#2b1014]/45 hover:text-red-700 transition-colors p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#2b1014]/60 mt-0.5">{item.packLabel}</p>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-2 rounded-full border border-[#2b1014]/15 px-2 py-1 bg-[#faf6f1]">
                            <button
                              type="button"
                              aria-label="زيادة"
                              onClick={() => onUpdateQty(item.key, 1)}
                              className="w-6 h-6 rounded-full hover:bg-[#e9dfd3] flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <span className="min-w-[18px] text-center text-xs font-bold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="تقليل"
                              onClick={() => onUpdateQty(item.key, -1)}
                              className="w-6 h-6 rounded-full hover:bg-[#e9dfd3] flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-bold text-sm tabular-nums text-[#2b1014]">
                            {formatEgp(item.unitPriceEgp * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Promo Code Box */}
                  <div className="pt-2">
                    {promoCode && promoObj ? (
                      <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2 text-emerald-900 font-semibold">
                          <Tag className="w-4 h-4" />
                          <span>
                            تم تفعيل <strong>{promoCode}</strong> ({promoObj.label})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onApplyPromo(null)}
                          className="text-emerald-900 underline font-bold cursor-pointer"
                        >
                          إزالة
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleApplyPromo} className="space-y-1.5">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={promoInput}
                            onChange={(e) => {
                              setPromoInput(e.target.value);
                              setPromoError('');
                            }}
                            placeholder="كود الخصم (جرّب CLULEY15)"
                            className="flex-1 h-10 px-3.5 rounded-lg bg-white border border-[#2b1014]/15 text-xs focus:outline-none focus:border-[#2b1014]"
                          />
                          <button
                            type="submit"
                            className="px-4 h-10 rounded-lg bg-[#f1e8dd] hover:bg-[#e4d7c7] text-[#2b1014] text-xs font-bold cursor-pointer transition-colors"
                          >
                            تطبيق
                          </button>
                        </div>
                        {promoError && (
                          <p className="text-[11px] text-red-700 font-medium">{promoError}</p>
                        )}
                      </form>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer Totals & Checkout CTA */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#2b1014]/12 bg-white space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#2b1014]/75">
                    <span>المجموع الفرعي</span>
                    <span className="tabular-nums font-semibold">{formatEgp(subtotal)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-800">
                      <span>الخصم ({promoCode})</span>
                      <span className="tabular-nums font-semibold">− {formatEgp(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#2b1014]/75">
                    <span>الشحن التقديري (القاهرة والجيزة)</span>
                    <span className="tabular-nums font-semibold">
                      {estimatedShipping === 0 ? 'مجاني' : formatEgp(estimatedShipping)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#2b1014]/10 flex justify-between text-base font-bold text-[#2b1014]">
                    <span>الإجمالي التقديري</span>
                    <span className="tabular-nums">{formatEgp(total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="w-full h-12 rounded-full bg-[#2b1014] text-[#fff5ea] font-bold text-sm hover:bg-[#471c22] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>إتمام الطلب واختيار طريقة الدفع</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          /* Tab 2: Order History */
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
            {orders.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-[#f4ede4] flex items-center justify-center mb-4 text-[#2b1014]/60">
                  <Package className="w-8 h-8" />
                </div>
                <h3 className="font-ruqaa text-2xl font-bold text-[#2b1014] mb-1">
                  لا توجد طلبات مسجلة بعد
                </h3>
                <p className="text-sm text-[#2b1014]/65 max-w-xs">
                  ستظهر جميع طلباتك وإيصالات الدفع وأكواد فوري هنا فور إتمام أول طلب لك.
                </p>
              </div>
            ) : (
              orders.map((ord) => (
                <div
                  key={ord.orderNumber}
                  className="p-4 rounded-xl bg-white border border-[#2b1014]/12 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#2b1014]/8">
                    <div>
                      <div className="font-bold text-sm text-[#2b1014] tabular-nums">
                        طلب #{ord.orderNumber}
                      </div>
                      <div className="text-xs text-[#2b1014]/60 mt-0.5">{ord.createdAt}</div>
                    </div>
                    <span className="text-xs font-bold text-emerald-800">{ord.status}</span>
                  </div>

                  <div className="space-y-1 text-xs text-[#2b1014]/80">
                    {ord.items.map((it) => (
                      <div key={it.key} className="flex justify-between gap-2">
                        <span className="truncate">
                          {it.quantity}× {it.name} ({it.packLabel})
                        </span>
                        <span className="tabular-nums font-semibold shrink-0">
                          {formatEgp(it.unitPriceEgp * it.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2.5 border-t border-[#2b1014]/8 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[#2b1014]/65">{ord.paymentLabel}</span>
                      {ord.paymentReference && (
                        <span className="block font-bold text-[#2b1014] tabular-nums mt-0.5">
                          مرجع: {ord.paymentReference}
                        </span>
                      )}
                    </div>
                    <span className="text-sm font-bold tabular-nums text-[#2b1014]">
                      {formatEgp(ord.totalEgp)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};
