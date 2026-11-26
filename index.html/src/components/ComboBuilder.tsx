import { useMemo, useState } from 'react';
import { Check, Plus, Search, Sparkles, Tag, Trash2, X } from 'lucide-react';
import { Perfume, PerfumeCategory, formatCOP } from '../data/perfumes';
import { ImageWithFallback } from './ImageWithFallback';

interface ComboBuilderProps {
  perfumes: Perfume[];
  onAddComboToCart: (comboPerfume: Perfume) => void;
}

type ComboMode = 'duo' | 'trio_plus';

const PICKER_CATEGORIES: Array<'Todos' | PerfumeCategory> = [
  'Todos',
  'Hombre',
  'Mujer',
  'Árabes',
  'Nicho',
];

function getComboDiscountRate(count: number): number {
  if (count >= 3) return 0.13;
  if (count === 2) return 0.1;
  return 0;
}

function getDiscountableComboSum(items: Perfume[]): number {
  return items.slice(1).reduce((sum, p) => sum + p.price, 0);
}

export function ComboBuilder({ perfumes, onAddComboToCart }: ComboBuilderProps) {
  const [comboMode, setComboMode] = useState<ComboMode>('duo');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [pickerCategory, setPickerCategory] = useState<'Todos' | PerfumeCategory>('Todos');
  const [pickerQuery, setPickerQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(16);

  const selectedPerfumes = useMemo(
    () =>
      selectedIds
        .map((id) => perfumes.find((p) => p.id === id))
        .filter((p): p is Perfume => Boolean(p)),
    [selectedIds, perfumes]
  );

  const filteredPickerPerfumes = useMemo(() => {
    const q = pickerQuery.trim().toLowerCase();
    return perfumes.filter((item) => {
      if (pickerCategory !== 'Todos' && item.category !== pickerCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.family.toLowerCase().includes(q)
      );
    });
  }, [perfumes, pickerCategory, pickerQuery]);

  const handleModeChange = (mode: ComboMode) => {
    setComboMode(mode);
    if (mode === 'duo' && selectedIds.length > 2) {
      setSelectedIds((prev) => prev.slice(0, 2));
    }
  };

  const handleTogglePerfume = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (comboMode === 'duo' && prev.length >= 2) {
        return [prev[0], id];
      }
      return [...prev, id];
    });
  };

  const handleRemoveSlot = (index: number) => {
    setSelectedIds((prev) => prev.filter((_, i) => i !== index));
  };

  const minRequired = comboMode === 'duo' ? 2 : 3;
  const appliedDiscountRate = getComboDiscountRate(selectedPerfumes.length);
  const rawTotal = selectedPerfumes.reduce((sum, p) => sum + p.price, 0);
  const discountableSum = getDiscountableComboSum(selectedPerfumes);
  const savings = Math.round(discountableSum * appliedDiscountRate);
  const finalTotal = Math.max(0, rawTotal - savings);
  const isReady =
    comboMode === 'duo' ? selectedPerfumes.length === 2 : selectedPerfumes.length >= 3;

  // For 'trio_plus', show at least 3 slots plus 1 open '+' slot once 3+ perfumes are selected so the user sees they can add more without limit
  const displayedSlotsCount =
    comboMode === 'duo' ? 2 : Math.max(3, selectedPerfumes.length + (selectedPerfumes.length >= 3 ? 1 : 0));

  const buildAndAddCombo = (itemsToAdd: Perfume[], customLabel?: string) => {
    const count = itemsToAdd.length;
    if (count < 2) return;
    const rate = getComboDiscountRate(count);
    const sum = itemsToAdd.reduce((acc, p) => acc + p.price, 0);
    const comboSavings = Math.round(getDiscountableComboSum(itemsToAdd) * rate);
    const discounted = Math.max(0, sum - comboSavings);
    const sortedKey = [...itemsToAdd]
      .map((p) => p.id)
      .sort()
      .join('--');
    const namesJoined = itemsToAdd.map((p) => p.name).join(' + ');
    const pctLabel = Math.round(rate * 100);

    const comboProduct: Perfume = {
      id: `combo-${count}-${sortedKey}`,
      name: customLabel
        ? `${customLabel} (${namesJoined})`
        : `Combo ${count === 2 ? 'Dúo' : `${count} Perfumes`}: ${namesJoined}`,
      brand: `Oferta Combo -${pctLabel}% desde 2.ª und. · Calidad 1.1`,
      category: itemsToAdd[0].category,
      family: 'Combo Promocional',
      price: discounted,
      originalPrice: sum,
      firstUnitPrice: itemsToAdd[0].price,
      volume: `${count} × 100 ml`,
      concentration: `Combo -${pctLabel}% (2.ª und.+)`,
      longevity: 'Duración: 10-14 hrs',
      image: itemsToAdd[0].image,
      description: `Combo promocional de ${count} fragancias 1.1 seleccionadas (${namesJoined}): 1.ª unidad a precio normal y ${pctLabel}% de descuento desde la 2.ª unidad en adelante + Envío Gratis Incluido.`,
      notes: {
        top: itemsToAdd.map((p) => p.name).join(' · '),
        heart: `Ahorro de ${formatCOP(comboSavings)} desde la 2.ª unidad`,
        base: 'Presentación sellada individual por cada frasco',
      },
    };

    onAddComboToCart(comboProduct);
  };

  const curatedCombos = useMemo(() => {
    const findByIds = (ids: string[]) =>
      ids.map((id) => perfumes.find((p) => p.id === id)).filter((p): p is Perfume => Boolean(p));

    return [
      {
        title: 'Combo Dúo Irresistible Hombre',
        subtitle: 'Frescura versátil + noche intensa (10% OFF en la 2.ª und.)',
        size: 2,
        items: findByIds(['sauvage-dior', 'stronger-with-you-intensely']),
      },
      {
        title: 'Combo Dúo Favoritos Mujer',
        subtitle: 'Dos iconos dulces y florales (10% OFF en la 2.ª und.)',
        size: 2,
        items: findByIds(['good-girl-ch', 'la-vie-est-belle']),
      },
      {
        title: 'Combo Trío Árabe Viral',
        subtitle: 'Máxima fijación oriental (13% OFF desde la 2.ª und.)',
        size: 3,
        items: findByIds(['khamrah-lattafa', 'yara-lattafa', '9-pm-afnan']),
      },
    ].filter((c) => c.items.length === c.size);
  }, [perfumes]);

  return (
    <div className="mt-10 space-y-10">
      {/* Interactive Custom Combo Builder */}
      <div className="rounded-3xl bg-white border border-[#E5DCD3] p-6 sm:p-8 shadow-[0_14px_40px_rgba(26,26,26,0.04)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#E5DCD3]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6F4B]">
              <Tag className="w-3.5 h-3.5 text-[#C5A47E]" aria-hidden="true" />
              <span>ARMADOR DE COMBOS PROMOCIONALES</span>
            </div>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#1A1A1A]">
              Arma tu Combo de <em className="italic font-normal">2, 3 o Más Perfumes</em>
            </h3>
            <p className="mt-1 text-sm text-[#5C534A]">
              La 1.ª unidad conserva precio normal: 10% OFF en la 2.ª unidad o 13% OFF desde la 2.ª unidad (3+ und.) + Envío Gratis Incluido.
            </p>
          </div>

          {/* 2 vs 3+ Perfume Tier Selector */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleModeChange('duo')}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                comboMode === 'duo'
                  ? 'bg-[#1A1A1A] text-[#FAF7F4]'
                  : 'bg-[#FAF7F4] border border-[#E5DCD3] text-[#5C534A] hover:border-[#C5A47E] hover:text-[#1A1A1A]'
              }`}
            >
              Combo Dúo (2) · 10% en 2.ª und.
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('trio_plus')}
              className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                comboMode === 'trio_plus'
                  ? 'bg-[#1A1A1A] text-[#FAF7F4]'
                  : 'bg-[#FAF7F4] border border-[#E5DCD3] text-[#5C534A] hover:border-[#C5A47E] hover:text-[#1A1A1A]'
              }`}
            >
              Combo Trío o Más (3+) · 13% desde 2.ª und.
            </button>
          </div>
        </div>

        {/* Selected Combo Slots + Live Discount Summary */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className={`lg:col-span-8 grid grid-cols-1 ${
              comboMode === 'trio_plus' ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
            } gap-4`}
          >
            {Array.from({ length: displayedSlotsCount }).map((_, idx) => {
              const chosen = selectedPerfumes[idx];
              const isOptionalExtraSlot = comboMode === 'trio_plus' && idx >= 3 && !chosen;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl p-4 flex flex-col justify-between transition-colors ${
                    chosen
                      ? 'bg-[#FAF7F4] border border-[#C5A47E]'
                      : 'bg-[#FAF7F4]/60 border border-dashed border-[#D5C9BC]'
                  }`}
                >
                  {chosen ? (
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-14 h-14 rounded-xl overflow-hidden shrink-0 ${
                          chosen.image.startsWith('http')
                            ? 'bg-white border border-[#E5DCD3]/70'
                            : 'bg-[#F5EFEA]'
                        }`}
                      >
                        <ImageWithFallback
                          src={chosen.image}
                          alt={chosen.name}
                          className={`w-full h-full ${
                            chosen.image.startsWith('http') ? 'object-contain p-1' : 'object-cover'
                          }`}
                          fallbackTitle={chosen.name}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8E6F4B]">
                          Perfume #{idx + 1} · {chosen.category}
                        </p>
                        <h4 className="mt-0.5 font-serif text-base font-medium text-[#1A1A1A] leading-snug line-clamp-2">
                          {chosen.name}
                        </h4>
                        <p
                          className={`mt-1 tabular-nums text-xs text-[#5C534A] ${
                            idx > 0 && appliedDiscountRate > 0 ? 'line-through' : ''
                          }`}
                        >
                          {formatCOP(chosen.price)}
                        </p>
                        {idx === 0 && (
                          <p className="text-[10px] text-[#8E6F4B]">1.ª und. precio normal</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveSlot(idx)}
                        aria-label={`Quitar ${chosen.name} del combo`}
                        className="text-[#5C534A] hover:text-[#1A1A1A] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="py-6 text-center flex flex-col items-center justify-center">
                      <span className="w-9 h-9 rounded-full bg-white border border-[#E5DCD3] flex items-center justify-center text-xs font-semibold text-[#8E6F4B]">
                        {isOptionalExtraSlot ? '+' : idx + 1}
                      </span>
                      <p className="mt-2.5 text-sm font-medium text-[#1A1A1A]">
                        {isOptionalExtraSlot
                          ? `Añadir perfume #${idx + 1} (opcional)`
                          : `Elige el perfume #${idx + 1}`}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5C534A]">
                        {isOptionalExtraSlot
                          ? 'Sigue sumando con 13% DTO'
                          : 'Selecciónalo abajo del listado'}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Pricing & Add Combo Box */}
          <div className="lg:col-span-4 rounded-2xl bg-[#F5EFEA] border border-[#E5DCD3] p-5 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em] font-semibold text-[#8E6F4B]">
                <span>Resumen del Combo</span>
                <span>
                  {appliedDiscountRate > 0
                    ? `-${Math.round(appliedDiscountRate * 100)}% desde 2.ª und.`
                    : 'Desde 2.ª unidad'}
                </span>
              </div>

              <div className="pt-2 space-y-1.5 text-sm">
                <div className="flex items-center justify-between text-[#5C534A]">
                  <span>
                    Precio individual ({selectedPerfumes.length}
                    {comboMode === 'duo' ? '/2' : selectedPerfumes.length < 3 ? '/3+' : ' und.'})
                  </span>
                  <span
                    className={`tabular-nums ${
                      appliedDiscountRate > 0 ? 'line-through' : 'text-[#1A1A1A]'
                    }`}
                  >
                    {formatCOP(rawTotal)}
                  </span>
                </div>
                {appliedDiscountRate > 0 ? (
                  <div className="flex items-center justify-between text-[#1F7A4C] font-medium">
                    <span>Ahorro en combo</span>
                    <span className="tabular-nums">-{formatCOP(savings)}</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-between text-xs text-[#8E6F4B]">
                    <span>Descuento promocional</span>
                    <span>Aplica desde 2 und.</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[#1F7A4C] font-medium">
                  <span>Envío nacional</span>
                  <span>Envío Gratis Incluido</span>
                </div>
                <div className="pt-2 border-t border-[#E5DCD3] flex items-baseline justify-between">
                  <span className="font-semibold text-[#1A1A1A]">Total Combo</span>
                  <span className="tabular-nums text-2xl font-semibold text-[#1A1A1A]">
                    {formatCOP(finalTotal)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              disabled={!isReady}
              onClick={() => {
                buildAndAddCombo(selectedPerfumes);
                setSelectedIds([]);
              }}
              className={`mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors cursor-pointer ${
                isReady
                  ? 'bg-[#1A1A1A] text-[#FAF7F4] hover:bg-[#332E2A]'
                  : 'bg-[#E5DCD3] text-[#5C534A] cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#C5A47E]" aria-hidden="true" />
              <span>
                {isReady
                  ? `Agregar Combo (${selectedPerfumes.length} und.) al Carrito`
                  : `Selecciona ${minRequired - selectedPerfumes.length} perfume(s) más`}
              </span>
            </button>
          </div>
        </div>

        {/* Perfume Picker Search & Grid */}
        <div className="mt-8 pt-6 border-t border-[#E5DCD3]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {PICKER_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setPickerCategory(cat);
                    setVisibleLimit(16);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    pickerCategory === cat
                      ? 'bg-[#1A1A1A] text-[#FAF7F4]'
                      : 'bg-[#FAF7F4] border border-[#E5DCD3] text-[#5C534A] hover:border-[#C5A47E] hover:text-[#1A1A1A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search
                className="w-4 h-4 text-[#5C534A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={pickerQuery}
                onChange={(e) => {
                  setPickerQuery(e.target.value);
                  setVisibleLimit(16);
                }}
                placeholder="Buscar fragancia para tu combo..."
                aria-label="Buscar fragancia para tu combo"
                className="w-full rounded-full bg-[#FAF7F4] border border-[#E5DCD3] pl-10 pr-9 py-2 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#5C534A]/65 focus:outline-none focus:border-[#C5A47E]"
              />
              {pickerQuery && (
                <button
                  type="button"
                  onClick={() => setPickerQuery('')}
                  aria-label="Limpiar búsqueda de combo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5C534A] hover:text-[#1A1A1A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredPickerPerfumes.slice(0, visibleLimit).map((item) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTogglePerfume(item.id)}
                  className={`text-left rounded-2xl p-3 border transition-all flex items-center gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-[#F5EFEA] border-[#C5A47E] shadow-xs'
                      : 'bg-[#FAF7F4]/60 border-[#E5DCD3] hover:border-[#C5A47E] hover:bg-white'
                  }`}
                >
                  <div
                    className={`w-14 h-14 rounded-xl overflow-hidden shrink-0 ${
                      item.image.startsWith('http')
                        ? 'bg-white border border-[#E5DCD3]/60'
                        : 'bg-[#F5EFEA]'
                    }`}
                  >
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className={`w-full h-full ${
                        item.image.startsWith('http') ? 'object-contain p-1' : 'object-cover'
                      }`}
                      fallbackTitle={item.name}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8E6F4B]">
                      {item.category}
                    </p>
                    <p className="font-serif text-sm font-medium text-[#1A1A1A] truncate">
                      {item.name}
                    </p>
                    <p className="mt-0.5 tabular-nums text-xs text-[#5C534A]">
                      {formatCOP(item.price)}
                    </p>
                  </div>
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#1A1A1A] text-[#C5A47E]'
                        : 'bg-white border border-[#E5DCD3] text-[#1A1A1A]'
                    }`}
                  >
                    {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </span>
                </button>
              );
            })}
          </div>

          {filteredPickerPerfumes.length > visibleLimit && (
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 24)}
                className="rounded-full bg-[#FAF7F4] border border-[#E5DCD3] px-5 py-2 text-xs font-medium text-[#1A1A1A] hover:border-[#C5A47E] transition-colors cursor-pointer"
              >
                Mostrar más fragancias ({filteredPickerPerfumes.length - visibleLimit} disponibles)
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Curated Quick-Add Combos */}
      {curatedCombos.length > 0 && (
        <div>
          <div className="mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6F4B]">
              COMBOS SUGERIDOS LISTOS PARA LLEVAR
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[#1A1A1A]">
              Ofertas Más Económicas de la Semana
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {curatedCombos.map((combo) => {
              const sum = combo.items.reduce((acc, p) => acc + p.price, 0);
              const rate = getComboDiscountRate(combo.size);
              const comboSavings = Math.round(getDiscountableComboSum(combo.items) * rate);
              const finalPrice = Math.max(0, sum - comboSavings);
              const pct = Math.round(rate * 100);

              return (
                <article
                  key={combo.title}
                  className="rounded-2xl bg-white border border-[#E5DCD3] p-5 flex flex-col justify-between transition-all hover:shadow-[0_14px_34px_rgba(26,26,26,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
                      <span className="text-[#8E6F4B]">Oferta · -{pct}% desde 2.ª und.</span>
                      <span className="text-[#5C534A]">{combo.size} × 100 ml</span>
                    </div>

                    <h4 className="mt-2 font-serif text-xl font-medium text-[#1A1A1A]">
                      {combo.title}
                    </h4>
                    <p className="mt-1 text-xs text-[#5C534A]">{combo.subtitle}</p>

                    <div className="mt-4 flex items-center gap-2.5">
                      {combo.items.map((item) => (
                        <div
                          key={item.id}
                          className={`w-16 h-16 rounded-xl overflow-hidden border border-[#E5DCD3]/70 ${
                            item.image.startsWith('http') ? 'bg-white' : 'bg-[#F5EFEA]'
                          }`}
                        >
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className={`w-full h-full ${
                              item.image.startsWith('http') ? 'object-contain p-1' : 'object-cover'
                            }`}
                            fallbackTitle={item.name}
                          />
                        </div>
                      ))}
                    </div>

                    <ul className="mt-4 space-y-1 text-xs text-[#5C534A]">
                      {combo.items.map((item) => (
                        <li key={item.id} className="truncate">
                          • <strong className="font-medium text-[#1A1A1A]">{item.name}</strong>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E5DCD3]/70 space-y-3">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <p className="text-xs text-[#5C534A] line-through tabular-nums">
                          {formatCOP(sum)}
                        </p>
                        <p className="tabular-nums text-xl font-semibold text-[#1A1A1A]">
                          {formatCOP(finalPrice)}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="block text-xs font-semibold text-[#1F7A4C]">
                          Ahorras {formatCOP(sum - finalPrice)}
                        </span>
                        <span className="block text-[11px] font-medium text-[#1F7A4C]">
                          Envío Gratis Incluido
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => buildAndAddCombo(combo.items, combo.title)}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#1A1A1A] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 text-[#C5A47E]" aria-hidden="true" />
                      <span>Agregar Combo al Carrito</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
