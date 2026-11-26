import { MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../data/perfumes';
import { scrollToSection } from '../utils/navigation';

export function Footer() {
  return (
    <footer id="contacto" className="scroll-mt-24 bg-[#FAF7F4] border-t border-[#E5DCD3] py-12">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-4">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('inicio');
            }}
            className="font-serif text-2xl font-medium tracking-tight text-[#1A1A1A]"
          >
            Maison <span className="italic font-normal">Élixir</span>
          </a>
          <p className="mt-2.5 text-sm text-[#5C534A] leading-relaxed max-w-xs">
            Garantía de satisfacción en cada frasco: perfumería calidad 1.1 con +10 horas de
            fijación y envíos seguros a todo Colombia.
          </p>
        </div>

        <div className="md:col-span-4 space-y-2 text-xs text-[#5C534A]">
          <p className="font-semibold uppercase tracking-wider text-[#8E6F4B]">
            Medios de pago aceptados
          </p>
          <p className="text-sm text-[#1A1A1A] font-medium">Pago Contraentrega en todo el país</p>
          <p className="tabular-nums text-sm text-[#1A1A1A]">
            Nequi: <span className="font-semibold">{STORE_CONFIG.nequiDisplay}</span>
          </p>
          <p className="tabular-nums text-sm text-[#1A1A1A]">
            Bancolombia Ahorros:{' '}
            <span className="font-semibold">{STORE_CONFIG.bancolombiaDisplay}</span>
          </p>
          <p className="text-sm text-[#1A1A1A] font-medium">
            Link de Pago o PSE (Bancos y Tarjetas)
          </p>
        </div>

        <div className="md:col-span-4 flex flex-col items-start md:items-end gap-4">
          <a
            href={`https://wa.me/${STORE_CONFIG.whatsappIntl}?text=${encodeURIComponent(
              'Hola Maison Élixir, deseo información sobre sus perfumes 1.1.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#C5A47E]" aria-hidden="true" />
            <span>WhatsApp {STORE_CONFIG.whatsappDisplay}</span>
          </a>

          <div className="flex items-center gap-5 text-xs font-medium text-[#5C534A]">
            <a
              href="https://www.instagram.com/maisonelixir.oficial?evlk=MWRlNDhqdmVjbDBxeA=="
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1A1A1A] transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/share/18v6P3EKWB/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1A1A1A] transition-colors"
            >
              Facebook
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1A1A1A] transition-colors"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 mt-8 pt-6 border-t border-[#E5DCD3]/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5C534A]">
        <p>© {new Date().getFullYear()} Maison Élixir Colombia. Todos los derechos reservados.</p>
        <div className="flex items-center gap-5">
          <a
            href="#catalogo"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('catalogo');
            }}
            className="hover:text-[#1A1A1A] transition-colors"
          >
            Catálogo
          </a>
          <a
            href="#garantia"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('garantia');
            }}
            className="hover:text-[#1A1A1A] transition-colors"
          >
            Garantía
          </a>
          <a
            href="#pagos"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('pagos');
            }}
            className="hover:text-[#1A1A1A] transition-colors"
          >
            Pagos
          </a>
        </div>
      </div>
    </footer>
  );
}
