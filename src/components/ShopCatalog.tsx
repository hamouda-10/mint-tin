import React, { useMemo, useState } from 'react';
import { Check, Plus, Search } from 'lucide-react';
import { CATEGORY_TABS, PRODUCTS, formatEgp } from '../data/products';
import { Product, ProductCategory } from '../types/store';

interface ShopCatalogProps {
  onQuickAdd: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
}

type SortOption = 'bestseller' | 'price-asc' | 'price-desc';

const ProductImage: React.FC<{ product: Product }> = ({ product }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
        style={{ backgroundColor: product.accentBg }}
      >
        <span className="font-ruqaa text-2xl font-bold text-[#2b1014]">{product.name}</span>
        <span className="mt-1 text-xs text-[#2b1014]/70">{product.piecesLabel}</span>
      </div>
    );
  }

  if (product.imageStyle === 'lid') {
    return (
      <div
        className="w-full h-full flex items-center justify-center p-8 relative overflow-hidden"
        style={{
          background: `radial-gradient(circle at 50% 42%, #ffffff 0%, ${product.accentBg} 85%)`,
        }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-48 h-48 sm:w-52 sm:h-52 object-contain drop-shadow-[0_18px_22px_rgba(43,16,20,0.18)] group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300"
        />
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
    />
  );
};

export const ShopCatalog: React.FC<ShopCatalogProps> = ({
  onQuickAdd,
  onSelectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('bestseller');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.priceEgp - b.priceEgp);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.priceEgp - a.priceEgp);
    } else {
      sorted.sort((a, b) => a.bestsellerRank - b.bestsellerRank);
    }
    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  const handleQuickAddClick = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onQuickAdd(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="shop"
      dir="rtl"
      className="bg-[#faf6f1] text-[#2b1014] py-20 sm:py-24 border-t border-[#2b1014]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2b1014]/65 mb-2">
              متجر كلولي الرسمي في مصر · أسعار شاملة الضريبة بالجنيه المصري
            </p>
            <h2 className="font-ruqaa text-4xl sm:text-5xl font-bold text-[#2b1014] leading-tight">
              تشكيلة كلولي المنعشة
            </h2>
            <p className="mt-3 text-base text-[#2b1014]/75 leading-relaxed">
              من علب الجيب الكلاسيكية إلى باقات الهدايا وشرائح النعناع الفورية وعبوات السيارة — كل
              منتجاتنا خالية ١٠٠٪ من السكر ومحلّاة بالإكسيليتول الطبيعي.
            </p>
          </div>

          <div className="text-sm text-[#2b1014]/70 font-medium lg:text-left">
            <span>شحن مجاني للطلبات فوق ٤٥٠ ج.م</span>
            <span className="mx-2 text-[#2b1014]/35">·</span>
            <span>كود خصم ١٥٪: </span>
            <strong className="font-bold text-[#2b1014] tracking-wide">CLULEY15</strong>
          </div>
        </div>

        {/* Filter Bar + Search + Sort */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-8 border-b border-[#2b1014]/10 mb-10">
          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="تصفية المنتجات حسب النوع"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2b1014] text-[#fff5ea]'
                      : 'bg-[#f1e9df] text-[#2b1014]/80 hover:bg-[#e8ddd0] hover:text-[#2b1014]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#2b1014]/45 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن نكهة أو منتج..."
                aria-label="البحث في المنتجات"
                className="w-full h-11 pr-10 pl-4 rounded-lg bg-white border border-[#2b1014]/14 text-sm text-[#2b1014] placeholder:text-[#2b1014]/45 focus:outline-none focus:border-[#2b1014]"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="ترتيب المنتجات"
              className="h-11 px-3.5 rounded-lg bg-white border border-[#2b1014]/14 text-sm font-semibold text-[#2b1014] focus:outline-none focus:border-[#2b1014] cursor-pointer"
            >
              <option value="bestseller">الأكثر مبيعاً</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center border border-[#2b1014]/10 rounded-2xl bg-white">
            <p className="font-ruqaa text-2xl font-bold text-[#2b1014] mb-2">
              لم نجد منتجات مطابقة لبحثك
            </p>
            <p className="text-sm text-[#2b1014]/70 mb-5">
              جرّب البحث بكلمة أخرى أو تصفح كل منتجات كلولي المتوفرة.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-5 py-2.5 rounded-full bg-[#2b1014] text-[#fff5ea] text-sm font-bold cursor-pointer"
            >
              عرض كل المنتجات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => {
              const isJustAdded = justAddedId === product.id;
              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="group bg-white rounded-2xl border border-[#2b1014]/10 overflow-hidden flex flex-col cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(43,16,20,0.08)]"
                >
                  {/* Uniform 4:3 Product Image Area */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#f4eee7] relative">
                    <ProductImage product={product} />
                  </div>

                  {/* Clean Metadata + Title + Price + CTA */}
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#2b1014]/60 mb-1.5">
                        <span>{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.piecesLabel}</span>
                        {product.tag && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#8a2824] font-semibold">{product.tag}</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-ruqaa text-2xl font-bold text-[#2b1014] leading-snug">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#2b1014]/70 line-clamp-2">
                        {product.subtitle}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#2b1014]/8 flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-bold text-[#2b1014] tabular-nums">
                          {formatEgp(product.priceEgp)}
                        </span>
                        {product.compareAtEgp && (
                          <span className="text-xs text-[#2b1014]/45 line-through tabular-nums">
                            {formatEgp(product.compareAtEgp)}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectProduct(product);
                          }}
                          className="px-3 py-2 rounded-lg text-xs font-semibold text-[#2b1014]/80 hover:text-[#2b1014] hover:bg-[#f5efe8] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          التفاصيل
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleQuickAddClick(e, product)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                            isJustAdded
                              ? 'bg-emerald-800 text-[#fff5ea]'
                              : 'bg-[#2b1014] text-[#fff5ea] hover:bg-[#471c22]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>تمت الإضافة</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" />
                              <span>أضف للسلة</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
