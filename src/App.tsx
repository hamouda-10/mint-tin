import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { HeroFlavourStage } from './components/HeroFlavourStage';
import { IngredientsModal } from './components/IngredientsModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShopCatalog } from './components/ShopCatalog';
import { StickyNavbar } from './components/StickyNavbar';
import { StoryAndDelivery } from './components/StoryAndDelivery';
import { FlavourConfig } from './data/flavours';
import { PACK_OPTIONS, PRODUCTS, getPackPrice } from './data/products';
import { CartItem, OrderRecord, PackOption, Product } from './types/store';

const CART_STORAGE_KEY = 'cluley_eg_cart_v1';
const ORDERS_STORAGE_KEY = 'cluley_eg_orders_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadStoredJson<CartItem[]>(CART_STORAGE_KEY, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    loadStoredJson<OrderRecord[]>(ORDERS_STORAGE_KEY, [])
  );
  const [promoCode, setPromoCode] = useState<string | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeIngredientsFlavour, setActiveIngredientsFlavour] =
    useState<FlavourConfig | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addProductToCart = useCallback(
    (product: Product, pack: PackOption = PACK_OPTIONS[0], quantity = 1) => {
      const effectivePack = product.allowPackTiers ? pack : PACK_OPTIONS[0];
      const unitPrice = product.allowPackTiers
        ? getPackPrice(product.priceEgp, effectivePack)
        : product.priceEgp;
      const key = `${product.id}__${effectivePack.id}`;

      setCart((prev) => {
        const existing = prev.find((it) => it.key === key);
        if (existing) {
          return prev.map((it) =>
            it.key === key ? { ...it, quantity: it.quantity + quantity } : it
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            image: product.image,
            imageStyle: product.imageStyle,
            accentBg: product.accentBg,
            packId: effectivePack.id,
            packLabel: product.allowPackTiers ? effectivePack.label : product.piecesLabel,
            unitPriceEgp: unitPrice,
            quantity,
          },
        ];
      });

      showToast(`تمت إضافة ${product.name} إلى علبتك`);
    },
    [showToast]
  );

  const handleAddFlavourFromHero = useCallback(
    (flavour: FlavourConfig, quantity: number) => {
      const product = PRODUCTS.find((p) => p.id === flavour.productId);
      if (product) {
        addProductToCart(product, PACK_OPTIONS[0], quantity);
      }
    },
    [addProductToCart]
  );

  const handleUpdateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((it) => (it.key === key ? { ...it, quantity: it.quantity + delta } : it))
        .filter((it) => it.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((it) => it.key !== key));
  }, []);

  const handleOrderConfirmed = useCallback((order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode(null);
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#faf6f1] text-[#2b1014]">
      {/* Sticky Arabic 3-Zone Top Bar (appears smoothly after scrolling past the hero) */}
      <StickyNavbar
        cartCount={totalCartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateSection={navigateToSection}
      />

      {/* Section 1: Interactive 5-Flavour Burst Hero Stage */}
      <HeroFlavourStage
        cartCount={totalCartItems}
        onAddFlavourToCart={handleAddFlavourFromHero}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenIngredients={(flav) => setActiveIngredientsFlavour(flav)}
        onNavigateSection={navigateToSection}
      />

      {/* Section 2: Complete Egyptian Storefront Catalog */}
      <ShopCatalog
        onQuickAdd={(product) => addProductToCart(product, PACK_OPTIONS[0], 1)}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />

      {/* Section 3: Brand Story + Egyptian Payments & Nationwide Delivery */}
      <StoryAndDelivery onNavigateShop={() => navigateToSection('shop')} />

      {/* Section 4: Quiet Editorial Footer */}
      <footer dir="rtl" className="bg-[#2b1014] text-[#fff5ea] border-t border-[#fff5ea]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-[#fff5ea]/12">
            <div>
              <span className="font-ruqaa text-3xl font-bold text-[#fff5ea]">كلولي مصر</span>
              <p className="mt-2 text-xs sm:text-sm text-[#fff5ea]/65 max-w-md">
                أقراص نعناع وفواكه خالية تماماً من السكر ومحلّاة بالإكسيليتول الطبيعي — توصيل سريع
                لكل محافظات مصر.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-[#fff5ea]/80">
              <button
                type="button"
                onClick={() => navigateToSection('hero')}
                className="hover:text-[#fff5ea] bg-transparent border-0 cursor-pointer"
              >
                النكهات التفاعلية
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('shop')}
                className="hover:text-[#fff5ea] bg-transparent border-0 cursor-pointer"
              >
                المتجر
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('story')}
                className="hover:text-[#fff5ea] bg-transparent border-0 cursor-pointer"
              >
                قصتنا
              </button>
              <button
                type="button"
                onClick={() => navigateToSection('delivery')}
                className="hover:text-[#fff5ea] bg-transparent border-0 cursor-pointer"
              >
                الدفع والتوصيل
              </button>
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="hover:text-[#fff5ea] bg-transparent border-0 cursor-pointer"
              >
                علبتي ({totalCartItems})
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#fff5ea]/55">
            <span>© ٢٠٢٦ كلولي مصر (Cluley Egypt) — جميع الحقوق محفوظة.</span>
            <span>
              ندعم: الدفع عند الاستلام · فودافون كاش · إنستا باي · فوري · ميزة · فيزا · ماستركارد
            </span>
          </div>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <IngredientsModal
        flavour={activeIngredientsFlavour}
        onClose={() => setActiveIngredientsFlavour(null)}
        onAddFlavour={(flav) => handleAddFlavourFromHero(flav, 1)}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addProductToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        orders={orders}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onBrowseShop={() => navigateToSection('shop')}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        promoCode={promoCode}
        onOrderConfirmed={handleOrderConfirmed}
      />

      {/* Subtle Bottom Toast Notification */}
      {toastMessage && (
        <div
          dir="rtl"
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-full bg-[#2b1014] text-[#fff5ea] text-sm font-semibold shadow-xl border border-[#fff5ea]/15"
        >
          <span className="w-6 h-6 rounded-full bg-emerald-700 text-white flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" />
          </span>
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-xs underline underline-offset-4 text-[#ffcdc9] hover:text-white cursor-pointer mr-1"
          >
            عرض السلة
          </button>
        </div>
      )}
    </div>
  );
}
