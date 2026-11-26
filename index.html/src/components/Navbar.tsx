import { useEffect } from 'react';
import { Menu, ShoppingBag, Tag, X } from 'lucide-react';
import { scrollToSection } from '../utils/navigation';

interface NavbarProps {
  cartCount: number;
  isMobileMenuOpen: boolean;
  onOpenCart: () => void;
  onOpenMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onNavigateSection: (sectionId: string, openOffers?: boolean) => void;
}

const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'garantia', label: 'Garantía' },
  { id: 'pagos', label: 'Pagos' },
  { id: 'contacto', label: 'Contacto' },
];

export function Navbar({
  cartCount,
  isMobileMenuOpen,
  onOpenCart,
  onOpenMobileMenu,
  onCloseMobileMenu,
  onNavigateSection,
}: NavbarProps) {
  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseMobileMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen, onCloseMobileMenu]);

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim Top Trust Bar */}
      <div className="bg-[#1A1A1A] text-[#FAF7F4] py-2 overflow-hidden">
        <div className="md:hidden overflow-hidden">
          <div className="animate-elixir-marquee text-[11px] font-medium tracking-wide whitespace-nowrap">
            <span className="pr-10">
              Envío Gratis Incluido a toda Colombia | 10% OFF en 2.ª und. · 13% OFF desde 2.ª und. (3+) | Pago Contraentrega
            </span>
            <span aria-hidden="true" className="pr-10">
              Envío Gratis Incluido a toda Colombia | 10% OFF en 2.ª und. · 13% OFF desde 2.ª und. (3+) | Pago Contraentrega
            </span>
          </div>
        </div>
        <p className="hidden md:block px-4 text-center text-xs font-medium tracking-wide truncate">
          Envío Gratis Incluido a toda Colombia | 10% OFF en 2.ª und. · 13% OFF desde 2.ª und. (3+) | Pago Contraentrega
        </p>
      </div>

      {/* Main Header */}
      <header className="w-full bg-[#FAF7F4]/94 backdrop-blur-md border-b border-[#E5DCD3]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('inicio');
            }}
            className="font-serif text-2xl sm:text-[26px] font-medium tracking-tight text-[#1A1A1A] whitespace-nowrap shrink-0"
          >
            Maison <span className="italic font-normal">Élixir</span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C534A]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="hover:text-[#1A1A1A] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-[#C5A47E]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Abrir bolsa de compras (${cartCount} artículos)`}
              className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full bg-[#1A1A1A] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A47E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#C5A47E]" aria-hidden="true" />
              <span>Bolsa</span>
              <span className="tabular-nums text-xs font-semibold bg-[#FAF7F4]/15 px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={isMobileMenuOpen ? onCloseMobileMenu : onOpenMobileMenu}
              aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú de navegación'}
              aria-expanded={isMobileMenuOpen}
              className="md:hidden w-10 h-10 rounded-full bg-white border border-[#E5DCD3] flex items-center justify-center text-[#1A1A1A] hover:border-[#C5A47E] transition-colors cursor-pointer shrink-0"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Top-Right Drawer Menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex justify-end bg-[#1A1A1A]/45 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
          onClick={onCloseMobileMenu}
        >
          <div
            className="w-full max-w-xs h-full bg-[#FAF7F4] border-l border-[#E5DCD3] shadow-2xl flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="px-6 py-4 border-b border-[#E5DCD3] bg-white flex items-center justify-between">
                <span className="font-serif text-xl font-medium text-[#1A1A1A]">
                  Maison <span className="italic font-normal">Élixir</span>
                </span>
                <button
                  type="button"
                  onClick={onCloseMobileMenu}
                  aria-label="Cerrar menú"
                  className="w-9 h-9 rounded-full border border-[#E5DCD3] bg-[#FAF7F4] flex items-center justify-center text-[#1A1A1A] hover:bg-[#F5EFEA] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav aria-label="Menú móvil" className="px-4 py-4 space-y-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigateSection(link.id, false);
                    }}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium text-[#1A1A1A] hover:bg-white transition-colors"
                  >
                    <span>{link.label}</span>
                  </a>
                ))}

                <button
                  type="button"
                  onClick={() => onNavigateSection('catalogo', true)}
                  className="w-full flex items-center gap-2.5 rounded-2xl px-4 py-3.5 text-base font-medium text-[#7B5E3D] hover:bg-white transition-colors text-left cursor-pointer"
                >
                  <Tag className="w-4 h-4 text-[#8E6F4B]" aria-hidden="true" />
                  <span>Ofertas · Combos</span>
                </button>
              </nav>
            </div>

            <div className="p-5 border-t border-[#E5DCD3] bg-white space-y-3">
              <button
                type="button"
                onClick={onOpenCart}
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1A1A1A] px-5 py-3 text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#C5A47E]" aria-hidden="true" />
                <span>Ver Bolsa ({cartCount})</span>
              </button>
              <p className="text-center text-[11px] text-[#5C534A]">
                Envío Gratis Incluido · Pago Contraentrega
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
