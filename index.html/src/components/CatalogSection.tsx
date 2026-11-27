import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Clock, Plus, Search, Tag, Truck, X } from 'lucide-react';
import { Perfume, PerfumeCategory, formatCOP } from '../data/perfumes';
import { ComboBuilder } from './ComboBuilder';
import { ImageWithFallback } from './ImageWithFallback';

interface CatalogSectionProps {
  perfumes: Perfume[];
  selectedCategory: 'Todos' | PerfumeCategory;
  onlyBestsellers: boolean;
  showOffers: boolean;
  onFilterChange: (next: {
    category: 'Todos' | PerfumeCategory;
    onlyBestsellers: boolean;
    showOffers: boolean;
  }) => void;
  onAddToCart: (perfume: Perfume) => void;
  onSelectPerfume: (perfume: Perfume) => void;
}

const CATEGORIES: Array<'Todos' | PerfumeCategory> = [
  'Todos',
  'Hombre',
  'Mujer',
  'Árabes',
  'Nicho',
];

export function CatalogSection({
  perfumes,
  selectedCategory,
  onlyBestsellers,
  showOffers,
  onFilterChange,
  onAddToCart,
  onSelectPerfume,
}: CatalogSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(48);

  useEffect(() => {
    setVisibleCount(48);
  }, [selectedCategory, onlyBestsellers, showOffers, searchQuery]);

  const filteredPerfumes = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return perfumes.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Todos' || item.category === selectedCategory;

      if (!matchesCategory) return false;
      if (onlyBestsellers && !item.bestseller) return false;
      if (!query) return true;

      return (
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.family.toLowerCase().includes(query) ||
        item.notes.top.toLowerCase().includes(query) ||
        item.notes.heart.toLowerCase().includes(query) ||
        item.notes.base.toLowerCase().includes(query)
      );
    });
  }, [perfumes, selectedCategory, searchQuery, onlyBestsellers]);

  return (
    <section id="catalogo" className="scroll-mt-24 py-16 sm:py-20 bg-[#FAF7F4]">
      <div id="mas-vendidos" className="mx-auto max-w-[1240px] px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5DCD3]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F4B] mb-2">
              CATÁLOGO DE ALTA FIJACIÓN
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] text-balance">
              Nuestras Fragancias <em className="italic font-normal">Icónicas</em>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5C534A] max-w-md">
            Presentación original sellada de 100 ml con{' '}
            <strong className="font-semibold text-[#1A1A1A]">Envío Gratis Incluido</strong>.{' '}
            <strong className="font-semibold text-[#1A1A1A]">10% OFF</strong> en la 2.ª unidad o{' '}
            <strong className="font-semibold text-[#1A1A1A]">13% OFF</strong> desde la 2.ª unidad
            llevando 3 o más.
          </p>
        </div>

        {/* Filters & Real-time Search */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filtrar por categoría"
            className="flex flex-wrap items-center gap-2"
          >
            {CATEGORIES.map((category) => {
              const isActive =
                selectedCategory === category && !onlyBestsellers && !showOffers;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() =>
                    onFilterChange({
                      category,
                      onlyBestsellers: false,
                      showOffers: false,
                    })
                  }
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1A1A1A] text-[#FAF7F4]'
                      : 'bg-white border border-[#E5DCD3] text-[#5C534A] hover:border-[#C5A47E] hover:text-[#1A1A1A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() =>
                onFilterChange({
                  category: 'Todos',
                  onlyBestsellers: !onlyBestsellers,
                  showOffers: false,
                })
              }
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                onlyBestsellers && !showOffers
                  ? 'bg-[#C5A47E] text-[#1A1A1A]'
                  : 'bg-white border border-[#E5DCD3] text-[#5C534A] hover:border-[#C5A47E] hover:text-[#1A1A1A]'
              }`}
            >
              Más Vendidos
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={showOffers}
              onClick={() =>
                onFilterChange({
                  category: selectedCategory,
                  onlyBestsellers: false,
                  showOffers: true,
                })
              }
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                showOffers
                  ? 'bg-[#8E6F4B] text-[#FAF7F4]'
                  : 'bg-white border border-[#C5A47E] text-[#7B5E3D] hover:bg-[#F5EFEA] hover:text-[#1A1A1A]'
              }`}
            >
              <Tag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ofertas · Combos</span>
            </button>
          </div>

          {!showOffers && (
            <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#5C534A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar perfume por nombre..."
              aria-label="Buscar perfume por nombre"
              className="w-full rounded-full bg-white border border-[#E5DCD3] pl-10 pr-9 py-2.5 text-sm text-[#1A1A1A] placeholder:text-[#5C534A]/65 focus:outline-none focus:border-[#C5A47E] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C534A] hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            </div>
          )}
        </div>

        {/* Product Grid or Combo Offers */}
        {showOffers ? (
          <ComboBuilder perfumes={perfumes} onAddComboToCart={onAddToCart} />
        ) : filteredPerfumes.length === 0 ? (
          <div className="mt-12 rounded-2xl bg-white border border-[#E5DCD3] py-16 px-6 text-center">
            <p className="font-serif text-2xl text-[#1A1A1A]">
              No encontramos fragancias con ese nombre
            </p>
            <p className="mt-2 text-sm text-[#5C534A]">
              Intenta otra búsqueda o explora las categorías disponibles.
            </p>
            <button
              type="button"
              onClick={() => {
                onFilterChange({
                  category: 'Todos',
                  onlyBestsellers: false,
                  showOffers: false,
                });
                setSearchQuery('');
              }}
              className="mt-6 rounded-full bg-[#1A1A1A] px-6 py-2.5 text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors cursor-pointer"
            >
              Ver todas las fragancias
            </button>
          </div>
        ) : (
          <>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPerfumes.slice(0, visibleCount).map((perfume) => (
              <article
                key={perfume.id}
                className="group flex flex-col rounded-2xl bg-white border border-[#E5DCD3] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(26,26,26,0.06)]"
              >
                <button
                  type="button"
                  onClick={() => onSelectPerfume(perfume)}
                  className={`relative aspect-[4/3] w-full rounded-xl overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A47E] ${
                    perfume.image.startsWith('http') ? 'bg-white' : 'bg-[#F5EFEA]'
                  }`}
                  aria-label={`Ver notas de ${perfume.name}`}
                >
                  <ImageWithFallback
                    src={perfume.image}
                    alt={`${perfume.name} — ${perfume.brand}`}
                    className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      perfume.image.startsWith('http') ? 'object-contain p-2' : 'object-cover'
                    }`}
                    fallbackTitle={perfume.name}
                  />
                </button>

                {/* Subtle Quality Label & Category */}
                <div className="mt-4 flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.1em]">
                  <span className="text-[#8E6F4B]">Calidad 1.1 Garantizada</span>
                  <span className="text-[#5C534A]">{perfume.category}</span>
                </div>

                {/* Title */}
                <button
                  type="button"
                  onClick={() => onSelectPerfume(perfume)}
                  className="mt-1.5 text-left cursor-pointer"
                >
                  <h3 className="font-serif text-xl leading-snug font-medium text-[#1A1A1A] group-hover:text-[#7B5E3D] transition-colors">
                    {perfume.name}
                  </h3>
                </button>

                {/* Main Olfactory Notes */}
                <p className="mt-2 text-xs leading-relaxed text-[#5C534A] flex-1">
                  <strong className="font-medium text-[#1A1A1A]">Notas:</strong>{' '}
                  {perfume.notes.top}, {perfume.notes.base}
                </p>

                {/* Duration & Free Shipping Indicator */}
                <div className="mt-3 space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 text-[#5C534A]">
                    <Clock className="w-3.5 h-3.5 text-[#C5A47E] shrink-0" aria-hidden="true" />
                    <span>{perfume.longevity}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-semibold text-[#1F7A4C]">
                    <Truck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Envío Gratis Incluido</span>
                  </div>
                </div>

                {/* Price & Rounded CTA */}
                <div className="mt-4 pt-4 border-t border-[#E5DCD3]/70 flex flex-col gap-3">
                  <div className="flex items-baseline justify-between">
                    <p className="tabular-nums text-lg font-semibold text-[#1A1A1A]">
                      {formatCOP(perfume.price)}
                    </p>
                    <span className="text-[11px] text-[#5C534A]">{perfume.volume}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(perfume)}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1A1A1A] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A47E] whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 text-[#C5A47E]" aria-hidden="true" />
                    <span>Agregar al carrito</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredPerfumes.length > visibleCount && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <p className="text-xs text-[#5C534A]">
                Mostrando {Math.min(visibleCount, filteredPerfumes.length)} de {filteredPerfumes.length} fragancias
              </p>
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 48)}
                className="inline-flex items-center gap-2 rounded-full bg-white border border-[#C5A47E] px-7 py-3 text-sm font-medium text-[#1A1A1A] hover:bg-[#F5EFEA] transition-colors cursor-pointer"
              >
                <span>Ver más fragancias ({filteredPerfumes.length - visibleCount} restantes)</span>
                <ChevronDown className="w-4 h-4 text-[#8E6F4B]" aria-hidden="true" />
              </button>
            </div>
          )}
          </>
        )}
      </div>
    </section>
  );
}
