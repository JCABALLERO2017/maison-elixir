import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, ShieldCheck, X } from 'lucide-react';
import { Perfume, formatCOP } from '../data/perfumes';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductModalProps {
  perfume: Perfume | null;
  onClose: () => void;
  onAddToCart: (perfume: Perfume, quantity: number) => void;
}

export function ProductModal({ perfume, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);
  const onCloseRef = useRef(onClose);
  const hasPushedHistoryRef = useRef(false);

  onCloseRef.current = onClose;

  useEffect(() => {
    if (!perfume) return;

    setQuantity(1);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.history.pushState({ modalOpen: true }, '');
    hasPushedHistoryRef.current = true;

    const handlePopState = () => {
      hasPushedHistoryRef.current = false;
      onCloseRef.current();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);

      if (hasPushedHistoryRef.current) {
        hasPushedHistoryRef.current = false;
        if (window.history.state?.modalOpen) {
          window.history.back();
        }
      }
    };
  }, [perfume]);

  if (!perfume) return null;

  const handleAdd = () => {
    onAddToCart(perfume, quantity);
    setQuantity(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1A1A1A]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl bg-[#FAF7F4] border border-[#E5DCD3] shadow-[0_28px_80px_rgba(26,26,26,0.18)] grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalle de fragancia"
          className="absolute right-4 top-4 z-20 w-9 h-9 rounded-full bg-white/95 border border-[#E5DCD3] flex items-center justify-center text-[#1A1A1A] hover:bg-white shadow-xs transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image Side */}
        <div
          className={`md:col-span-5 h-56 sm:h-64 md:h-auto md:min-h-[320px] shrink-0 overflow-hidden ${
            perfume.image.startsWith('http') ? 'bg-white' : 'bg-[#F5EFEA]'
          }`}
        >
          <ImageWithFallback
            src={perfume.image}
            alt={perfume.name}
            className={`w-full h-full ${
              perfume.image.startsWith('http') ? 'object-contain p-4' : 'object-cover'
            }`}
            fallbackTitle={perfume.name}
          />
        </div>

        {/* Details Side */}
        <div className="md:col-span-7 flex flex-col justify-between min-w-0">
          <div className="px-5 pt-5 pb-4 sm:px-8 sm:pt-8 sm:pb-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E6F4B]">
              {perfume.category} · {perfume.concentration}
            </p>
            <h3
              id="product-modal-title"
              className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#1A1A1A]"
            >
              {perfume.name}
            </h3>
            <p className="mt-1 text-sm text-[#5C534A]">{perfume.brand}</p>

            <p className="mt-4 text-sm leading-relaxed text-[#5C534A]">
              {perfume.description}
            </p>

            {/* Olfactory Pyramid */}
            <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-[#E5DCD3] space-y-2.5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8E6F4B] shrink-0">
                  Salida
                </span>
                <span className="text-right text-[#1A1A1A]">{perfume.notes.top}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8E6F4B] shrink-0">
                  Corazón
                </span>
                <span className="text-right text-[#1A1A1A]">{perfume.notes.heart}</span>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8E6F4B] shrink-0">
                  Fondo
                </span>
                <span className="text-right text-[#1A1A1A]">{perfume.notes.base}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-[#5C534A]">
              <ShieldCheck className="w-4 h-4 text-[#C5A47E] shrink-0" aria-hidden="true" />
              <span>
                Fijación estimada: <strong className="text-[#1A1A1A]">{perfume.longevity}</strong> · Frasco de {perfume.volume}
              </span>
            </div>
          </div>

          {/* Sticky Bottom Purchase Bar */}
          <div className="sticky bottom-0 z-10 bg-[#FAF7F4] border-t border-[#E5DCD3] px-5 py-4 sm:px-8 sm:py-5 shadow-[0_-8px_20px_rgba(26,26,26,0.05)] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
            <div>
              <p className="tabular-nums text-xl sm:text-2xl font-semibold text-[#1A1A1A]">
                {formatCOP(perfume.price)}
              </p>
              <p className="text-[11px] sm:text-xs font-semibold text-[#1F7A4C]">
                Envío Gratis Incluido · 10% OFF en 2.ª und. · 13% OFF desde 2.ª und. (3+)
              </p>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <div className="inline-flex items-center rounded-full bg-white border border-[#E5DCD3] px-2 py-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Disminuir cantidad"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-[#F5EFEA] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="tabular-nums w-7 text-center text-sm font-semibold text-[#1A1A1A]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar cantidad"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-[#F5EFEA] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 sm:flex-initial rounded-full bg-[#1A1A1A] px-5 sm:px-6 py-3 text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Añadir al carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
