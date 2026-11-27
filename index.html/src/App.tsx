/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { PERFUMES, Perfume, PerfumeCategory } from './data/perfumes';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { PaymentSection } from './components/PaymentSection';
import { Footer } from './components/Footer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { GuaranteeModal } from './components/GuaranteeModal';
import { scrollToSection } from './utils/navigation';

const CART_STORAGE_KEY = 'maison_elixir_cart_v1';

interface NavigationFlags {
  isCatalogFiltered: boolean;
  isMobileMenuOpen: boolean;
  isGuaranteeOpen: boolean;
  isCartOpen: boolean;
  hasSelectedPerfume: boolean;
}

function computeDepth(flags: NavigationFlags): number {
  return (
    (flags.isCatalogFiltered ? 1 : 0) +
    (flags.isMobileMenuOpen ? 1 : 0) +
    (flags.isGuaranteeOpen ? 1 : 0) +
    (flags.isCartOpen ? 1 : 0) +
    (flags.hasSelectedPerfume ? 1 : 0)
  );
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const [isGuaranteeOpen, setIsGuaranteeOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'Todos' | PerfumeCategory>('Todos');
  const [onlyBestsellers, setOnlyBestsellers] = useState(false);
  const [showOffers, setShowOffers] = useState(false);
  const [addedToast, setAddedToast] = useState<string | null>(null);

  const isCatalogFiltered = selectedCategory !== 'Todos' || onlyBestsellers || showOffers;

  const currentDepthRef = useRef(0);
  const ignorePopRef = useRef(false);
  const latestFlagsRef = useRef<NavigationFlags>({
    isCatalogFiltered: false,
    isMobileMenuOpen: false,
    isGuaranteeOpen: false,
    isCartOpen: false,
    hasSelectedPerfume: false,
  });

  latestFlagsRef.current = {
    isCatalogFiltered,
    isMobileMenuOpen,
    isGuaranteeOpen,
    isCartOpen,
    hasSelectedPerfume: Boolean(selectedPerfume),
  };

  const syncHistoryDepth = useCallback((nextFlags: NavigationFlags) => {
    const targetDepth = computeDepth(nextFlags);
    const currentDepth = currentDepthRef.current;

    if (targetDepth > currentDepth) {
      for (let d = currentDepth + 1; d <= targetDepth; d += 1) {
        window.history.pushState({ elixirDepth: d }, '');
      }
      currentDepthRef.current = targetDepth;
    } else if (targetDepth < currentDepth) {
      const delta = targetDepth - currentDepth;
      currentDepthRef.current = targetDepth;
      ignorePopRef.current = true;
      window.history.go(delta);
    }
  }, []);

  // Ensure initial entry starts clean without stale depth or hash pollution on reload
  useEffect(() => {
    if (window.history.state?.elixirDepth) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }

    const handlePopState = (e: PopStateEvent) => {
      if (ignorePopRef.current) {
        ignorePopRef.current = false;
        return;
      }

      const browserDepth = typeof e.state?.elixirDepth === 'number' ? e.state.elixirDepth : 0;
      currentDepthRef.current = browserDepth;

      const flags = latestFlagsRef.current;
      let openCount = computeDepth(flags);

      if (openCount > browserDepth && flags.hasSelectedPerfume) {
        setSelectedPerfume(null);
        openCount -= 1;
      }
      if (openCount > browserDepth && flags.isCartOpen) {
        setIsCartOpen(false);
        openCount -= 1;
      }
      if (openCount > browserDepth && flags.isGuaranteeOpen) {
        setIsGuaranteeOpen(false);
        openCount -= 1;
      }
      if (openCount > browserDepth && flags.isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        openCount -= 1;
      }
      if (openCount > browserDepth && flags.isCatalogFiltered) {
        setSelectedCategory('Todos');
        setOnlyBestsellers(false);
        setShowOffers(false);
        openCount -= 1;
        const catalogEl = document.getElementById('catalogo');
        if (catalogEl && catalogEl.getBoundingClientRect().top < 0) {
          catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenCart = useCallback(() => {
    setIsMobileMenuOpen(false);
    setIsCartOpen(true);
    syncHistoryDepth({
      ...latestFlagsRef.current,
      isMobileMenuOpen: false,
      isCartOpen: true,
    });
  }, [syncHistoryDepth]);

  const handleCloseCart = useCallback(() => {
    setIsCartOpen(false);
    syncHistoryDepth({
      ...latestFlagsRef.current,
      isCartOpen: false,
    });
  }, [syncHistoryDepth]);

  const handleOpenMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(true);
    syncHistoryDepth({
      ...latestFlagsRef.current,
      isMobileMenuOpen: true,
    });
  }, [syncHistoryDepth]);

  const handleCloseMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    syncHistoryDepth({
      ...latestFlagsRef.current,
      isMobileMenuOpen: false,
    });
  }, [syncHistoryDepth]);

  const handleNavigateFromMobileMenu = useCallback(
    (sectionId: string, openOffers = false) => {
      const nextCatalogFiltered = openOffers ? true : latestFlagsRef.current.isCatalogFiltered;
      setIsMobileMenuOpen(false);
      if (openOffers) {
        setOnlyBestsellers(false);
        setShowOffers(true);
      }

      syncHistoryDepth({
        ...latestFlagsRef.current,
        isMobileMenuOpen: false,
        isCatalogFiltered: nextCatalogFiltered,
      });

      window.requestAnimationFrame(() => scrollToSection(sectionId));
    },
    [syncHistoryDepth]
  );

  const handleSelectPerfume = useCallback(
    (perfume: Perfume) => {
      setSelectedPerfume(perfume);
      syncHistoryDepth({
        ...latestFlagsRef.current,
        hasSelectedPerfume: true,
      });
    },
    [syncHistoryDepth]
  );

  const handleClosePerfume = useCallback(() => {
    setSelectedPerfume(null);
    syncHistoryDepth({
      ...latestFlagsRef.current,
      hasSelectedPerfume: false,
    });
  }, [syncHistoryDepth]);

  const handleOpenGuarantee = useCallback(() => {
    setIsGuaranteeOpen(true);
    syncHistoryDepth({
      ...latestFlagsRef.current,
      isGuaranteeOpen: true,
    });
  }, [syncHistoryDepth]);

  const handleCloseGuarantee = useCallback(() => {
    setIsGuaranteeOpen(false);
    syncHistoryDepth({
      ...latestFlagsRef.current,
      isGuaranteeOpen: false,
    });
  }, [syncHistoryDepth]);

  const handleFilterChange = useCallback(
    (next: {
      category: 'Todos' | PerfumeCategory;
      onlyBestsellers: boolean;
      showOffers: boolean;
    }) => {
      setSelectedCategory(next.category);
      setOnlyBestsellers(next.onlyBestsellers);
      setShowOffers(next.showOffers);

      const nextFiltered = next.category !== 'Todos' || next.onlyBestsellers || next.showOffers;
      syncHistoryDepth({
        ...latestFlagsRef.current,
        isCatalogFiltered: nextFiltered,
      });
    },
    [syncHistoryDepth]
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  const handleAddToCart = (perfume: Perfume, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.perfume.id === perfume.id);
      if (existing) {
        return prev.map((item) =>
          item.perfume.id === perfume.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { perfume, quantity }];
    });

    setAddedToast(`${perfume.name} agregado a tu bolsa`);
  };

  useEffect(() => {
    if (!addedToast) return;
    const timer = window.setTimeout(() => setAddedToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [addedToast]);

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.perfume.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.perfume.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F4] text-[#1A1A1A]">
      <Navbar
        cartCount={totalItems}
        isMobileMenuOpen={isMobileMenuOpen}
        onOpenCart={handleOpenCart}
        onOpenMobileMenu={handleOpenMobileMenu}
        onCloseMobileMenu={handleCloseMobileMenu}
        onNavigateSection={handleNavigateFromMobileMenu}
      />

      <main className="flex-1">
        <HeroSection onOpenGuarantee={handleOpenGuarantee} />
        <CatalogSection
          perfumes={PERFUMES}
          selectedCategory={selectedCategory}
          onlyBestsellers={onlyBestsellers}
          showOffers={showOffers}
          onFilterChange={handleFilterChange}
          onAddToCart={(perfume) => handleAddToCart(perfume, 1)}
          onSelectPerfume={handleSelectPerfume}
        />
        <GuaranteeSection />
        <PaymentSection />
      </main>

      <Footer />

      <ProductModal
        perfume={selectedPerfume}
        onClose={handleClosePerfume}
        onAddToCart={handleAddToCart}
      />

      <GuaranteeModal
        isOpen={isGuaranteeOpen}
        onClose={handleCloseGuarantee}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={handleCloseCart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Subtle Add-to-Cart Feedback Toast */}
      {addedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#1A1A1A] text-[#FAF7F4] pl-4 pr-2.5 py-2.5 shadow-[0_12px_32px_rgba(26,26,26,0.2)] border border-[#C5A47E]/30"
        >
          <Check className="w-4 h-4 text-[#C5A47E] shrink-0" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-medium">{addedToast}</span>
          <button
            type="button"
            onClick={() => {
              setAddedToast(null);
              handleOpenCart();
            }}
            className="rounded-full bg-[#FAF7F4] text-[#1A1A1A] px-3 py-1 text-xs font-semibold hover:bg-[#F5EFEA] transition-colors cursor-pointer"
          >
            Ver bolsa
          </button>
        </div>
      )}
    </div>
  );
}
