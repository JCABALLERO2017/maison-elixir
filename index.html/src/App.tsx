/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { PERFUMES, Perfume } from './data/perfumes';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CatalogSection } from './components/CatalogSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { PaymentSection } from './components/PaymentSection';
import { Footer } from './components/Footer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { GuaranteeModal } from './components/GuaranteeModal';

const CART_STORAGE_KEY = 'maison_elixir_cart_v1';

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
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const [isGuaranteeOpen, setIsGuaranteeOpen] = useState(false);
  const [addedToast, setAddedToast] = useState<string | null>(null);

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
      <Navbar cartCount={totalItems} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenGuarantee={() => setIsGuaranteeOpen(true)} />
        <CatalogSection
          perfumes={PERFUMES}
          onAddToCart={(perfume) => handleAddToCart(perfume, 1)}
          onSelectPerfume={setSelectedPerfume}
        />
        <GuaranteeSection />
        <PaymentSection />
      </main>

      <Footer />

      <ProductModal
        perfume={selectedPerfume}
        onClose={() => setSelectedPerfume(null)}
        onAddToCart={handleAddToCart}
      />

      <GuaranteeModal
        isOpen={isGuaranteeOpen}
        onClose={() => setIsGuaranteeOpen(false)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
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
              setIsCartOpen(true);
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
