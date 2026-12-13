import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';

interface StickyNavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const StickyNavbar: React.FC<StickyNavbarProps> = ({
  cartCount,
  onOpenCart,
  onNavigateSection,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(420, window.innerHeight * 0.72);
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      dir="rtl"
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-[#fffaf4]/92 backdrop-blur-md border-b border-[#2b1014]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => onNavigateSection('hero')}
            className="font-ruqaa text-2xl sm:text-3xl font-bold text-[#2b1014] whitespace-nowrap shrink-0 bg-transparent border-0 cursor-pointer p-0"
          >
            كلولي مصر
          </button>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="التنقل السريع"
            className="hidden md:flex items-center gap-7 text-sm font-semibold text-[#2b1014]/75"
          >
            <button
              type="button"
              onClick={() => onNavigateSection('hero')}
              className="hover:text-[#2b1014] transition-colors whitespace-nowrap shrink-0 bg-transparent border-0 cursor-pointer"
            >
              النكهات التفاعلية
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('shop')}
              className="hover:text-[#2b1014] transition-colors whitespace-nowrap shrink-0 bg-transparent border-0 cursor-pointer"
            >
              المتجر
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('story')}
              className="hover:text-[#2b1014] transition-colors whitespace-nowrap shrink-0 bg-transparent border-0 cursor-pointer"
            >
              قصتنا
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('delivery')}
              className="hover:text-[#2b1014] transition-colors whitespace-nowrap shrink-0 bg-transparent border-0 cursor-pointer"
            >
              الدفع والتوصيل
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#2b1014] text-[#fff5ea] text-sm font-bold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>علبتي</span>
              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#fff5ea] text-[#2b1014] text-xs font-bold tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
