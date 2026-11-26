import { useEffect } from 'react';
import { ShieldCheck, Sparkles, Truck, X } from 'lucide-react';
import { scrollToSection } from '../utils/navigation';

interface GuaranteeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GuaranteeModal({ isOpen, onClose }: GuaranteeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1A1A]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guarantee-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#FAF7F4] border border-[#E5DCD3] p-6 sm:p-8 shadow-[0_28px_80px_rgba(26,26,26,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar Garantía 1.1"
          className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white border border-[#E5DCD3] flex items-center justify-center text-[#1A1A1A] hover:bg-[#F5EFEA] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8E6F4B]">
          SELLO DE AUTENTICIDAD
        </p>
        <h3
          id="guarantee-modal-title"
          className="mt-2 font-serif text-3xl font-medium text-[#1A1A1A]"
        >
          Nuestra <em className="italic font-normal">Garantía 1.1</em>
        </h3>

        <div className="mt-6 space-y-5">
          <div className="flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#C5A47E] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-[#1A1A1A]">
                Alta Concentración y Fijación (+10 horas)
              </h4>
              <p className="mt-1 text-sm text-[#5C534A] leading-relaxed">
                Cada perfume pasa por control olfativo para asegurar fidelidad aromática y una
                duración superior en piel y prendas.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Sparkles className="w-5 h-5 text-[#C5A47E] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-[#1A1A1A]">
                Presentación Impecable y Atomizador Fino
              </h4>
              <p className="mt-1 text-sm text-[#5C534A] leading-relaxed">
                Frascos sellados de 100 ml con acabados de lujo, ideales para uso diario o
                regalo especial.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <Truck className="w-5 h-5 text-[#C5A47E] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <h4 className="text-sm font-semibold text-[#1A1A1A]">
                Respaldo en Envío Nacional
              </h4>
              <p className="mt-1 text-sm text-[#5C534A] leading-relaxed">
                Si tu pedido sufre algún inconveniente durante el transporte en Colombia,
                realizamos reposición inmediata sin costo adicional.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 pt-5 border-t border-[#E5DCD3] flex justify-end">
          <a
            href="#catalogo"
            onClick={(e) => {
              e.preventDefault();
              onClose();
              scrollToSection('catalogo');
            }}
            className="rounded-full bg-[#1A1A1A] px-6 py-2.5 text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors"
          >
            Explorar Fragancias
          </a>
        </div>
      </div>
    </div>
  );
}
