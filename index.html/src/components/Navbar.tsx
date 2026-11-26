import { ShoppingBag } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim Top Trust Bar */}
      <div className="bg-[#1A1A1A] text-[#FAF7F4] py-2 px-4 text-center">
        <p className="text-[11px] sm:text-xs font-medium tracking-wide truncate">
          Envío Gratis Incluido a toda Colombia | 10% OFF en 2.ª und. · 13% OFF desde 2.ª und. (3+) | Pago Contraentrega
        </p>
      </div>

      {/* Main Header */}
      <header className="w-full bg-[#FAF7F4]/94 backdrop-blur-md border-b border-[#E5DCD3]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#inicio"
            className="font-serif text-2xl sm:text-[26px] font-medium tracking-tight text-[#1A1A1A] whitespace-nowrap shrink-0"
          >
            Maison <span className="italic font-normal">Élixir</span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C534A]"
          >
            <a
              href="#inicio"
              className="hover:text-[#1A1A1A] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-[#C5A47E]"
            >
              Inicio
            </a>
            <a
              href="#catalogo"
              className="hover:text-[#1A1A1A] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-[#C5A47E]"
            >
              Catálogo
            </a>
            <a
              href="#garantia"
              className="hover:text-[#1A1A1A] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-[#C5A47E]"
            >
              Garantía
            </a>
            <a
              href="#pagos"
              className="hover:text-[#1A1A1A] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-[#C5A47E]"
            >
              Pagos
            </a>
            <a
              href="#contacto"
              className="hover:text-[#1A1A1A] transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline decoration-[#C5A47E]"
            >
              Contacto
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Abrir bolsa de compras (${cartCount} artículos)`}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#1A1A1A] px-5 py-2.5 text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A47E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#C5A47E]" aria-hidden="true" />
              <span>Bolsa</span>
              <span className="tabular-nums text-xs font-semibold bg-[#FAF7F4]/15 px-2 py-0.5 rounded-full">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
