import React, { useEffect, useState } from 'react';
import {
  Banknote,
  CheckCircle2,
  Copy,
  CreditCard,
  Landmark,
  Receipt,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD_EGP,
  GOVERNORATES,
  PAYMENT_METHODS,
  PROMO_CODES,
  formatEgp,
} from '../data/products';
import { CartItem, OrderRecord, PaymentMethodId, ShippingDetails } from '../types/store';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  promoCode: string | null;
  onOrderConfirmed: (order: OrderRecord) => void;
}

const WALLET_PROVIDERS = ['فودافون كاش', 'أورانج كاش', 'اتصالات كاش', 'WE Pay'];

const PAYMENT_ICON: Record<PaymentMethodId, React.ReactNode> = {
  cod: <Banknote className="w-5 h-5" />,
  'vodafone-cash': <Smartphone className="w-5 h-5" />,
  instapay: <Landmark className="w-5 h-5" />,
  fawry: <Receipt className="w-5 h-5" />,
  card: <CreditCard className="w-5 h-5" />,
};

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  promoCode,
  onOrderConfirmed,
}) => {
  const [shipping, setShipping] = useState<ShippingDetails>({
    fullName: '',
    phone: '',
    governorateId: 'cairo',
    city: '',
    address: '',
    notes: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('cod');
  const [walletProvider, setWalletProvider] = useState(WALLET_PROVIDERS[0]);
  const [walletPhone, setWalletPhone] = useState('');
  const [instapayHandle, setInstapayHandle] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setConfirmedOrder(null);
      setErrorMsg('');
      setSubmitting(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedGov =
    GOVERNORATES.find((g) => g.id === shipping.governorateId) ?? GOVERNORATES[0];
  const subtotal = items.reduce((sum, item) => sum + item.unitPriceEgp * item.quantity, 0);
  const promoObj = promoCode ? PROMO_CODES[promoCode] : undefined;
  const discount = promoObj
    ? promoObj.type === 'percent'
      ? Math.round((subtotal * promoObj.value) / 100)
      : Math.min(subtotal, promoObj.value)
    : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shippingFee =
    afterDiscount >= FREE_SHIPPING_THRESHOLD_EGP || afterDiscount === 0
      ? 0
      : selectedGov.shippingEgp;
  const total = afterDiscount + shippingFee;

  const handleCopy = (value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedText(value);
    window.setTimeout(() => setCopiedText(null), 1800);
  };

  const formatCardNumber = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const digits = val.replace(/\D/g, '').slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  };

  const detectCardNetwork = (raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (digits.startsWith('5078')) return 'بطاقة ميزة مصرية';
    if (digits.startsWith('4')) return 'Visa';
    if (digits.startsWith('5')) return 'Mastercard';
    return 'ميزة / فيزا / ماستركارد';
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!shipping.fullName.trim() || shipping.fullName.trim().length < 3) {
      setErrorMsg('يرجى إدخال الاسم بالكامل.');
      return;
    }
    const cleanPhone = shipping.phone.replace(/\s+/g, '');
    if (!/^01[0125]\d{8}$/.test(cleanPhone)) {
      setErrorMsg('يرجى إدخال رقم موبايل مصري صحيح مكوّن من ١١ رقماً (يبدأ بـ 010 أو 011 أو 012 أو 015).');
      return;
    }
    if (!shipping.city.trim() || !shipping.address.trim()) {
      setErrorMsg('يرجى إدخال المنطقة والعنوان التفصيلي لتسليم الطلب.');
      return;
    }

    if (paymentMethod === 'vodafone-cash') {
      const cleanWallet = walletPhone.replace(/\s+/g, '');
      if (!/^01[0125]\d{8}$/.test(cleanWallet)) {
        setErrorMsg('يرجى إدخال رقم المحفظة الإلكترونية الصحيح (١١ رقماً).');
        return;
      }
    }

    if (paymentMethod === 'instapay' && instapayHandle.trim().length < 4) {
      setErrorMsg('يرجى إدخال حساب إنستا باي (IPA) أو رقم الهاتف المحوَّل منه.');
      return;
    }

    if (paymentMethod === 'card') {
      const digits = cardNumber.replace(/\D/g, '');
      if (digits.length < 16 || !cardHolder.trim() || cardExpiry.length < 5 || cardCvv.length < 3) {
        setErrorMsg('يرجى استكمال بيانات البطاقة البنكية بشكل صحيح.');
        return;
      }
    }

    setSubmitting(true);

    window.setTimeout(() => {
      const randNum = Math.floor(1000 + Math.random() * 9000);
      const orderNumber = `CLY-2026-${randNum}`;
      const pmMeta = PAYMENT_METHODS.find((p) => p.id === paymentMethod)!;

      let paymentReference: string | undefined;
      if (paymentMethod === 'fawry') {
        paymentReference = `9284${Math.floor(100000 + Math.random() * 900000)}`;
      } else if (paymentMethod === 'vodafone-cash') {
        paymentReference = `${walletProvider} · ${walletPhone.trim()}`;
      } else if (paymentMethod === 'instapay') {
        paymentReference = `InstaPay · ${instapayHandle.trim()}`;
      } else if (paymentMethod === 'card') {
        const last4 = cardNumber.replace(/\D/g, '').slice(-4);
        paymentReference = `${detectCardNetwork(cardNumber)} •••• ${last4}`;
      }

      const newOrder: OrderRecord = {
        orderNumber,
        createdAt: new Date().toLocaleDateString('ar-EG', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        items: [...items],
        subtotalEgp: subtotal,
        discountEgp: discount,
        shippingEgp: shippingFee,
        totalEgp: total,
        paymentMethod,
        paymentLabel: pmMeta.title,
        paymentReference,
        shipping: { ...shipping },
        governorateName: selectedGov.name,
        etaDays: selectedGov.etaDays,
        status:
          paymentMethod === 'fawry'
            ? 'بانتظار السداد عبر فوري (٤٨ ساعة)'
            : 'تم التأكيد — جارٍ التجهيز للشحن',
      };

      setConfirmedOrder(newOrder);
      onOrderConfirmed(newOrder);
      setSubmitting(false);
    }, 550);
  };

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-[#2b1014]/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div
        className="w-full max-w-5xl max-h-[94vh] overflow-y-auto rounded-2xl bg-[#fffaf4] text-[#2b1014] shadow-2xl border border-[#2b1014]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-[#fffaf4]/95 backdrop-blur-sm px-6 py-4 border-b border-[#2b1014]/10 flex items-center justify-between">
          <div>
            <h2
              id="checkout-modal-title"
              className="font-ruqaa text-3xl font-bold text-[#2b1014] leading-none"
            >
              {confirmedOrder ? 'تم استلام طلبك بنجاح' : 'إتمام الطلب والدفع'}
            </h2>
            <p className="text-xs text-[#2b1014]/65 mt-1">
              {confirmedOrder
                ? `رقم الطلب #${confirmedOrder.orderNumber}`
                : 'دفع آمن بالجنيه المصري · توصيل سريع لجميع المحافظات'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-10 h-10 rounded-full bg-[#f2ebe2] text-[#2b1014] flex items-center justify-center hover:bg-[#2b1014] hover:text-[#fff5ea] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Confirmed Order Receipt */}
        {confirmedOrder ? (
          <div className="p-6 sm:p-10 max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-ruqaa text-4xl font-bold text-[#2b1014]">
                شكراً لك يا {confirmedOrder.shipping.fullName}!
              </h3>
              <p className="text-sm text-[#2b1014]/75">
                طلبك رقم <strong className="tabular-nums">#{confirmedOrder.orderNumber}</strong>{' '}
                مؤكَّد لدينا وسيصلك إلى <strong>{confirmedOrder.governorateName}</strong> خلال{' '}
                <strong>{confirmedOrder.etaDays}</strong>.
              </p>
            </div>

            {/* Fawry Payment Code Box */}
            {confirmedOrder.paymentMethod === 'fawry' && confirmedOrder.paymentReference && (
              <div className="p-5 rounded-2xl bg-[#fff4d4] border border-amber-300 text-center space-y-2">
                <p className="text-xs font-bold text-amber-950">
                  كود الدفع عبر فوري (صالح لمدة ٤٨ ساعة في أي منفذ فوري)
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl sm:text-3xl font-bold tracking-widest tabular-nums text-[#2b1014]">
                    {confirmedOrder.paymentReference}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(confirmedOrder.paymentReference!)}
                    className="px-3 py-1.5 rounded-lg bg-[#2b1014] text-[#fff5ea] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedText === confirmedOrder.paymentReference ? 'تم النسخ' : 'نسخ'}</span>
                  </button>
                </div>
                <p className="text-xs text-amber-950/80">
                  اطلب من التاجر الدفع على خدمة «فوري باي» وأعطه الرقم المرجعي أعلاه.
                </p>
              </div>
            )}

            {/* Receipt Summary */}
            <div className="p-5 rounded-2xl bg-white border border-[#2b1014]/12 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pb-4 border-b border-[#2b1014]/10">
                <div>
                  <span className="text-[#2b1014]/60 block">عنوان التوصيل</span>
                  <strong className="text-[#2b1014]">
                    {confirmedOrder.governorateName} — {confirmedOrder.shipping.city}،{' '}
                    {confirmedOrder.shipping.address}
                  </strong>
                  <span className="block text-[#2b1014]/70 tabular-nums mt-0.5">
                    هاتف: {confirmedOrder.shipping.phone}
                  </span>
                </div>
                <div>
                  <span className="text-[#2b1014]/60 block">طريقة الدفع</span>
                  <strong className="text-[#2b1014]">{confirmedOrder.paymentLabel}</strong>
                  {confirmedOrder.paymentReference && (
                    <span className="block text-[#2b1014]/70 mt-0.5 tabular-nums">
                      {confirmedOrder.paymentReference}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2 text-sm">
                {confirmedOrder.items.map((item) => (
                  <div key={item.key} className="flex justify-between gap-3">
                    <span>
                      {item.quantity}× {item.name}{' '}
                      <span className="text-xs text-[#2b1014]/60">({item.packLabel})</span>
                    </span>
                    <span className="font-semibold tabular-nums">
                      {formatEgp(item.unitPriceEgp * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#2b1014]/10 space-y-1.5 text-sm">
                {confirmedOrder.discountEgp > 0 && (
                  <div className="flex justify-between text-emerald-800">
                    <span>الخصم</span>
                    <span className="tabular-nums">− {formatEgp(confirmedOrder.discountEgp)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#2b1014]/70">
                  <span>الشحن</span>
                  <span className="tabular-nums">
                    {confirmedOrder.shippingEgp === 0
                      ? 'مجاني'
                      : formatEgp(confirmedOrder.shippingEgp)}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold pt-1">
                  <span>الإجمالي النهائي</span>
                  <span className="tabular-nums">{formatEgp(confirmedOrder.totalEgp)}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={onClose}
                className="px-8 py-3.5 rounded-full bg-[#2b1014] text-[#fff5ea] font-bold text-sm cursor-pointer hover:bg-[#471c22] transition-colors"
              >
                متابعة التسوق
              </button>
            </div>
          </div>
        ) : (
          /* Active Checkout Form */
          <form
            onSubmit={handleSubmitOrder}
            className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Left / Main Column: Shipping + Egyptian Payment Options */}
            <div className="lg:col-span-7 space-y-8">
              {/* Step 1: Delivery Information */}
              <div className="space-y-4">
                <h3 className="font-ruqaa text-2xl font-bold text-[#2b1014]">
                  ١. بيانات التوصيل في مصر
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">الاسم بالكامل *</label>
                    <input
                      type="text"
                      required
                      value={shipping.fullName}
                      onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                      placeholder="مثال: أحمد محمد حسن"
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#2b1014]/18 text-sm focus:outline-none focus:border-[#2b1014]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">رقم الموبايل المصري *</label>
                    <input
                      type="tel"
                      dir="ltr"
                      required
                      value={shipping.phone}
                      onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                      placeholder="01012345678"
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#2b1014]/18 text-sm text-left tabular-nums focus:outline-none focus:border-[#2b1014]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">المحافظة *</label>
                    <select
                      value={shipping.governorateId}
                      onChange={(e) =>
                        setShipping({ ...shipping, governorateId: e.target.value })
                      }
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#2b1014]/18 text-sm font-medium focus:outline-none focus:border-[#2b1014]"
                    >
                      {GOVERNORATES.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name} ({formatEgp(g.shippingEgp)})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">المدينة / الحي *</label>
                    <input
                      type="text"
                      required
                      value={shipping.city}
                      onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                      placeholder="مثال: المعادي / التجمع الخامس"
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#2b1014]/18 text-sm focus:outline-none focus:border-[#2b1014]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1.5">العنوان التفصيلي *</label>
                  <input
                    type="text"
                    required
                    value={shipping.address}
                    onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                    placeholder="اسم الشارع، رقم العمارة، الدور والشقة، أقرب علامة مميزة"
                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#2b1014]/18 text-sm focus:outline-none focus:border-[#2b1014]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1.5">ملاحظات للمندوب (اختياري)</label>
                  <input
                    type="text"
                    value={shipping.notes}
                    onChange={(e) => setShipping({ ...shipping, notes: e.target.value })}
                    placeholder="مثال: الاتصال قبل الوصول بنصف ساعة"
                    className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#2b1014]/18 text-sm focus:outline-none focus:border-[#2b1014]"
                  />
                </div>
              </div>

              {/* Step 2: Local Egyptian Payment Methods */}
              <div className="space-y-4">
                <h3 className="font-ruqaa text-2xl font-bold text-[#2b1014]">
                  ٢. اختر طريقة الدفع (جنيه مصري)
                </h3>

                <div className="space-y-2.5">
                  {PAYMENT_METHODS.map((pm) => {
                    const selected = paymentMethod === pm.id;
                    return (
                      <div
                        key={pm.id}
                        className={`rounded-xl border transition-colors ${
                          selected
                            ? 'bg-white border-[#2b1014] shadow-xs'
                            : 'bg-white/65 border-[#2b1014]/14 hover:border-[#2b1014]/35'
                        }`}
                      >
                        <label className="flex items-start gap-3.5 p-4 cursor-pointer">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={pm.id}
                            checked={selected}
                            onChange={() => {
                              setPaymentMethod(pm.id);
                              setErrorMsg('');
                            }}
                            className="mt-1 accent-[#2b1014] w-4 h-4"
                          />
                          <div className="w-9 h-9 rounded-lg bg-[#f4ede4] flex items-center justify-center shrink-0 text-[#2b1014]">
                            {PAYMENT_ICON[pm.id]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-sm text-[#2b1014]">{pm.title}</span>
                              <span className="text-[11px] font-semibold text-[#2b1014]/65 whitespace-nowrap">
                                {pm.badge}
                              </span>
                            </div>
                            <p className="text-xs text-[#2b1014]/65 mt-0.5">{pm.subtitle}</p>
                          </div>
                        </label>

                        {/* Method-specific interactive fields */}
                        {selected && pm.id === 'vodafone-cash' && (
                          <div className="px-4 pb-4 pt-1 border-t border-[#2b1014]/8 space-y-3">
                            <div className="p-3 rounded-lg bg-[#faf6f1] flex items-center justify-between gap-2 text-xs">
                              <div>
                                <span className="text-[#2b1014]/65 block">
                                  رقم محفظة متجر كلولي للتحويل الفوري:
                                </span>
                                <strong dir="ltr" className="text-sm tabular-nums text-[#2b1014]">
                                  0102 884 9921
                                </strong>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopy('01028849921')}
                                className="px-3 py-1.5 rounded-lg bg-[#2b1014] text-[#fff5ea] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                <span>{copiedText === '01028849921' ? 'نُسخ' : 'نسخ'}</span>
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-xs font-bold mb-1">مزود المحفظة</label>
                                <select
                                  value={walletProvider}
                                  onChange={(e) => setWalletProvider(e.target.value)}
                                  className="w-full h-10 px-3 rounded-lg bg-white border border-[#2b1014]/18 text-xs font-semibold"
                                >
                                  {WALLET_PROVIDERS.map((w) => (
                                    <option key={w} value={w}>
                                      {w}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-xs font-bold mb-1">
                                  رقم المحفظة المحوِّل منها *
                                </label>
                                <input
                                  type="tel"
                                  dir="ltr"
                                  value={walletPhone}
                                  onChange={(e) => setWalletPhone(e.target.value)}
                                  placeholder="010xxxxxxxx"
                                  className="w-full h-10 px-3 rounded-lg bg-white border border-[#2b1014]/18 text-xs text-left tabular-nums"
                                />
                              </div>
                            </div>
                          </div>
                        )}

                        {selected && pm.id === 'instapay' && (
                          <div className="px-4 pb-4 pt-1 border-t border-[#2b1014]/8 space-y-3">
                            <div className="p-3 rounded-lg bg-[#faf6f1] flex items-center justify-between gap-2 text-xs">
                              <div>
                                <span className="text-[#2b1014]/65 block">
                                  عنوان الدفع الفوري (IPA) الخاص بمتجر كلولي:
                                </span>
                                <strong dir="ltr" className="text-sm text-[#2b1014]">
                                  cluley.eg@instapay
                                </strong>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleCopy('cluley.eg@instapay')}
                                className="px-3 py-1.5 rounded-lg bg-[#2b1014] text-[#fff5ea] text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                <span>{copiedText === 'cluley.eg@instapay' ? 'نُسخ' : 'نسخ'}</span>
                              </button>
                            </div>
                            <div>
                              <label className="block text-xs font-bold mb-1">
                                حساب إنستا باي أو رقم الموبايل المحوَّل منه *
                              </label>
                              <input
                                type="text"
                                dir="ltr"
                                value={instapayHandle}
                                onChange={(e) => setInstapayHandle(e.target.value)}
                                placeholder="username@instapay أو 010xxxxxxxx"
                                className="w-full h-10 px-3 rounded-lg bg-white border border-[#2b1014]/18 text-xs text-left"
                              />
                            </div>
                          </div>
                        )}

                        {selected && pm.id === 'fawry' && (
                          <div className="px-4 pb-4 pt-2 border-t border-[#2b1014]/8 text-xs text-[#2b1014]/75 leading-relaxed">
                            فور الضغط على «تأكيد الطلب»، سنُصدر لك <strong>كود دفع فوري</strong>{' '}
                            صالح لمدة ٤٨ ساعة يمكنك سداده نقداً بالجنيه المصري من أي ماكينة فوري في
                            مصر.
                          </div>
                        )}

                        {selected && pm.id === 'card' && (
                          <div className="px-4 pb-4 pt-2 border-t border-[#2b1014]/8 space-y-3">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-[#2b1014]/70">
                              <span>نوع البطاقة المكتشف: {detectCardNetwork(cardNumber)}</span>
                              <span className="inline-flex items-center gap-1 text-emerald-800">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                تشفير SSL آمن
                              </span>
                            </div>
                            <div>
                              <label className="block text-xs font-bold mb-1">رقم البطاقة *</label>
                              <input
                                type="text"
                                dir="ltr"
                                inputMode="numeric"
                                value={cardNumber}
                                onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                                placeholder="5078 1234 5678 9012"
                                className="w-full h-10 px-3 rounded-lg bg-white border border-[#2b1014]/18 text-xs text-left tabular-nums"
                              />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                              <div className="sm:col-span-1">
                                <label className="block text-xs font-bold mb-1">
                                  تاريخ الانتهاء *
                                </label>
                                <input
                                  type="text"
                                  dir="ltr"
                                  inputMode="numeric"
                                  value={cardExpiry}
                                  onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                                  placeholder="MM/YY"
                                  className="w-full h-10 px-3 rounded-lg bg-white border border-[#2b1014]/18 text-xs text-left tabular-nums"
                                />
                              </div>
                              <div className="sm:col-span-1">
                                <label className="block text-xs font-bold mb-1">CVV *</label>
                                <input
                                  type="password"
                                  dir="ltr"
                                  inputMode="numeric"
                                  maxLength={4}
                                  value={cardCvv}
                                  onChange={(e) =>
                                    setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))
                                  }
                                  placeholder="123"
                                  className="w-full h-10 px-3 rounded-lg bg-white border border-[#2b1014]/18 text-xs text-left tabular-nums"
                                />
                              </div>
                              <div className="sm:col-span-1">
                                <label className="block text-xs font-bold mb-1">
                                  الاسم على البطاقة *
                                </label>
                                <input
                                  type="text"
                                  value={cardHolder}
                                  onChange={(e) => setCardHolder(e.target.value)}
                                  placeholder="AHMED HASSAN"
                                  className="w-full h-10 px-3 rounded-lg bg-white border border-[#2b1014]/18 text-xs"
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Order Summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-24 p-6 rounded-2xl bg-white border border-[#2b1014]/12 space-y-5">
                <h3 className="font-ruqaa text-2xl font-bold text-[#2b1014]">ملخص الطلب</h3>

                <div className="max-h-60 overflow-y-auto space-y-3 pl-1">
                  {items.map((item) => (
                    <div key={item.key} className="flex items-center gap-3 text-sm">
                      <div
                        className="w-12 h-12 rounded-lg overflow-hidden shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: item.accentBg }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className={
                            item.imageStyle === 'lid'
                              ? 'w-10 h-10 object-contain'
                              : 'w-full h-full object-cover'
                          }
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-xs text-[#2b1014] truncate">{item.name}</div>
                        <div className="text-[11px] text-[#2b1014]/60">
                          {item.packLabel} × {item.quantity}
                        </div>
                      </div>
                      <span className="text-xs font-bold tabular-nums shrink-0">
                        {formatEgp(item.unitPriceEgp * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#2b1014]/10 space-y-2 text-sm">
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
                    <span>
                      الشحن ({selectedGov.name.split(' ')[0]} · {selectedGov.etaDays})
                    </span>
                    <span className="tabular-nums font-semibold">
                      {shippingFee === 0 ? 'مجاني' : formatEgp(shippingFee)}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-[#2b1014]/10 flex justify-between text-lg font-bold text-[#2b1014]">
                    <span>الإجمالي المطلوب</span>
                    <span className="tabular-nums">{formatEgp(total)}</span>
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-800">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || items.length === 0}
                  className="w-full h-12 rounded-full bg-[#2b1014] text-[#fff5ea] font-bold text-sm hover:bg-[#471c22] disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {submitting
                    ? 'جارٍ تأكيد طلبك...'
                    : `تأكيد الطلب الآن · ${formatEgp(total)}`}
                </button>

                <p className="text-[11px] text-center text-[#2b1014]/60 leading-relaxed">
                  جميع الأسعار شاملة ضريبة القيمة المضافة بالجنيه المصري · سياسة استبدال مضمونة خلال
                  ١٤ يوماً.
                </p>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
