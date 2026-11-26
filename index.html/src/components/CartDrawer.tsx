import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { Perfume, STORE_CONFIG, formatCOP } from '../data/perfumes';
import { scrollToSection } from '../utils/navigation';
import { ImageWithFallback } from './ImageWithFallback';

export interface CartItem {
  perfume: Perfume;
  quantity: number;
}

type PaymentMethod = 'Contraentrega' | 'Nequi' | 'Bancolombia' | 'Link de Pago / PSE';

interface ShippingForm {
  fullName: string;
  cedula: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: PaymentMethod;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [couponInput, setCouponInput] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [copiedAccount, setCopiedAccount] = useState<'nequi' | 'bancolombia' | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedWhatsappUrl, setConfirmedWhatsappUrl] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState<string>('');

  const [shipping, setShipping] = useState<ShippingForm>({
    fullName: '',
    cedula: '',
    phone: '',
    city: '',
    address: '',
    paymentMethod: 'Contraentrega',
  });

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConfirmedWhatsappUrl(null);
        setFormError(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalPerfumeUnits = items.reduce((acc, item) => {
    const comboMatch = item.perfume.id.match(/^combo-(\d+)-/);
    const unitWeight = comboMatch ? Number(comboMatch[1]) : 1;
    return acc + unitWeight * item.quantity;
  }, 0);

  const firstComboItem = items.find((item) => item.perfume.id.startsWith('combo-'));
  const hasComboInCart = Boolean(firstComboItem);
  const regularUnitPrices = items
    .filter((item) => !item.perfume.id.startsWith('combo-'))
    .flatMap((item) => Array.from({ length: item.quantity }, () => item.perfume.price));

  const firstComboUnitCount = firstComboItem
    ? Number(firstComboItem.perfume.id.match(/^combo-(\d+)-/)?.[1] ?? 2)
    : 0;
  const firstUnitPrice = !hasComboInCart
    ? (regularUnitPrices[0] ?? 0)
    : (firstComboItem?.perfume.firstUnitPrice ??
        Math.round(
          (firstComboItem?.perfume.originalPrice ?? firstComboItem?.perfume.price ?? 0) /
            Math.max(2, firstComboUnitCount)
        ));

  // First unit has NO auto-discount; auto-discount applies strictly from the 2nd unit onwards
  // (If a combo is already in cart, its 1st unit is already at full price inside the combo)
  const discountableRegularSubtotal = hasComboInCart
    ? regularUnitPrices.reduce((acc, price) => acc + price, 0)
    : regularUnitPrices.slice(1).reduce((acc, price) => acc + price, 0);

  const subtotal = items.reduce((acc, item) => acc + item.perfume.price * item.quantity, 0);
  const qualifiesForAutoDiscount = totalPerfumeUnits >= 2;
  const autoDiscountRate = totalPerfumeUnits >= 3 ? 0.13 : totalPerfumeUnits === 2 ? 0.1 : 0;
  const autoDiscountPctLabel = Math.round(autoDiscountRate * 100);
  const hasRegularUnitsForAutoDiscount =
    qualifiesForAutoDiscount && discountableRegularSubtotal > 0;
  const autoDiscountAmount = hasRegularUnitsForAutoDiscount
    ? Math.round(discountableRegularSubtotal * autoDiscountRate)
    : 0;

  // Coupon ELIXIR10 applies strictly to the 1st unit only (never to 2nd+ units)
  const couponDiscountAmount =
    couponApplied && firstUnitPrice > 0
      ? Math.round(firstUnitPrice * STORE_CONFIG.couponDiscountRate)
      : 0;
  const total = Math.max(0, subtotal - autoDiscountAmount - couponDiscountAmount);

  const handleApplyCoupon = () => {
    setCouponError(null);
    if (couponInput.trim().toUpperCase() === STORE_CONFIG.couponCode) {
      setCouponApplied(true);
    } else {
      setCouponError('Cupón no válido. Prueba con ELIXIR10');
    }
  };

  const handleCopy = (value: string, field: 'nequi' | 'bancolombia') => {
    navigator.clipboard?.writeText(value);
    setCopiedAccount(field);
    window.setTimeout(() => setCopiedAccount(null), 2000);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (
      !shipping.fullName.trim() ||
      !shipping.cedula.trim() ||
      !shipping.phone.trim() ||
      !shipping.city.trim() ||
      !shipping.address.trim()
    ) {
      setFormError(
        'Por favor completa todos los campos obligatorios: nombre, cédula, teléfono, ciudad y dirección.'
      );
      return;
    }

    const generatedRef = `ME-${Math.floor(1000 + Math.random() * 9000)}`;
    const lines = items.map(
      (item) =>
        `• ${item.quantity}x ${item.perfume.name} (${item.perfume.volume}) — ${formatCOP(
          item.perfume.price * item.quantity
        )}`
    );

    const paymentLabel =
      shipping.paymentMethod === 'Nequi'
        ? `Nequi (${STORE_CONFIG.nequiDisplay})`
        : shipping.paymentMethod === 'Bancolombia'
          ? `Bancolombia Ahorros (${STORE_CONFIG.bancolombiaDisplay})`
          : shipping.paymentMethod === 'Link de Pago / PSE'
            ? 'Link de Pago / PSE (Solicito enlace de pago seguro)'
            : 'Pago Contraentrega';

    const message = [
      `Hola Maison Élixir, quiero confirmar mi pedido *#${generatedRef}*:`,
      '',
      '*Lociones elegidas:*',
      ...lines,
      '',
      `Subtotal: ${formatCOP(subtotal)}`,
      'Envío: Gratis incluido',
      autoDiscountAmount > 0
        ? `Descuento (-${autoDiscountPctLabel}% desde la 2.ª unidad): -${formatCOP(autoDiscountAmount)}`
        : '',
      couponDiscountAmount > 0
        ? `Cupón ${STORE_CONFIG.couponCode} (-10% solo en 1.ª unidad): -${formatCOP(
            couponDiscountAmount
          )}`
        : '',
      `*Total a pagar: ${formatCOP(total)}*`,
      '',
      `*Método de pago:* ${paymentLabel}`,
      '',
      '*Datos de envío:*',
      `Nombre completo: ${shipping.fullName.trim()}`,
      `Cédula: ${shipping.cedula.trim()}`,
      `Teléfono / WhatsApp: ${shipping.phone.trim()}`,
      `Ciudad y Departamento: ${shipping.city.trim()}`,
      `Dirección exacta: ${shipping.address.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${STORE_CONFIG.whatsappIntl}?text=${encodeURIComponent(message)}`;
    setOrderRef(generatedRef);
    setConfirmedWhatsappUrl(url);
    onClearCart();
  };

  const handleClose = () => {
    setConfirmedWhatsappUrl(null);
    setFormError(null);
    onClose();
  };

  const handleGoToCatalog = (e: React.MouseEvent) => {
    e.preventDefault();
    handleClose();
    scrollToSection('catalogo');
  };

  const showTransferBox =
    shipping.paymentMethod === 'Nequi' || shipping.paymentMethod === 'Bancolombia';
  const showPseBox = shipping.paymentMethod === 'Link de Pago / PSE';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1A1A]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-lg h-full bg-[#FAF7F4] border-l border-[#E5DCD3] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E5DCD3] bg-white flex items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-medium text-[#1A1A1A]">
              Tu Carrito Maison Élixir
            </h2>
            <p className="text-xs text-[#5C534A]">
              {confirmedWhatsappUrl
                ? `Pedido #${orderRef} preparado`
                : items.length === 0
                  ? 'Carrito vacío'
                  : `${totalPerfumeUnits} fragancia(s) seleccionadas`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Cerrar carrito"
            className="w-9 h-9 rounded-full border border-[#E5DCD3] bg-[#FAF7F4] flex items-center justify-center text-[#1A1A1A] hover:bg-[#F5EFEA] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {confirmedWhatsappUrl ? (
            <div className="rounded-2xl bg-white border border-[#E5DCD3] p-6 text-center space-y-4">
              <CheckCircle2 className="w-11 h-11 text-[#1F7A4C] mx-auto" />
              <h3 className="font-serif text-2xl font-medium text-[#1A1A1A]">
                ¡Pedido Listo! (#{orderRef})
              </h3>
              <p className="text-sm text-[#5C534A]">
                Haz clic en el botón verde para abrir WhatsApp con el resumen completo de tus
                fragancias y datos de envío.
              </p>

              <a
                href={confirmedWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1F7A4C] hover:bg-[#18613C] px-6 py-3.5 text-sm font-semibold text-white transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Finalizar pedido por WhatsApp</span>
              </a>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14">
              <div className="w-16 h-16 rounded-full bg-[#F5EFEA] border border-[#E5DCD3] flex items-center justify-center text-[#C5A47E] mb-4">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-serif text-2xl text-[#1A1A1A]">Tu carrito está vacío</p>
              <p className="mt-2 text-sm text-[#5C534A] max-w-xs">
                Agrega tus lociones 1.1 favoritas con Envío Gratis Incluido: 2 unidades con 10% OFF
                o 3+ unidades con 13% OFF.
              </p>
              <a
                href="#catalogo"
                onClick={handleGoToCatalog}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-2.5 text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-colors"
              >
                <span>Añadir perfumes en el Catálogo</span>
                <ArrowRight className="w-4 h-4 text-[#C5A47E]" aria-hidden="true" />
              </a>
            </div>
          ) : (
            <>
              {/* Promo Banner for 2 units (10% OFF on 2nd unit), 3+ units (13% OFF from 2nd unit) or 1-unit upsell */}
              {totalPerfumeUnits >= 3 ? (
                <div
                  role="status"
                  className="rounded-2xl bg-[#ECFDF3] border border-[#1F7A4C]/30 px-4 py-3 space-y-1 text-[#165B38] shadow-xs"
                >
                  <p className="text-xs sm:text-sm font-semibold">
                    🎉 ¡13% de descuento aplicado desde la 2.ª unidad (3+ und.) + Envío Gratis!
                  </p>
                  <p className="text-[11px] font-medium text-[#1F7A4C]">
                    La 1.ª unidad conserva su precio normal; el descuento aplica en la 2.ª unidad en adelante.
                  </p>
                </div>
              ) : totalPerfumeUnits === 2 ? (
                <div
                  role="status"
                  className="rounded-2xl bg-[#ECFDF3] border border-[#1F7A4C]/30 px-4 py-3 space-y-1 text-[#165B38] shadow-xs"
                >
                  <p className="text-xs sm:text-sm font-semibold">
                    🎉 ¡10% de descuento aplicado en tu 2.ª unidad + Envío Gratis!
                  </p>
                  <p className="text-[11px] font-medium text-[#1F7A4C]">
                    La 1.ª unidad no tiene descuento. Añade 1 más para 13% OFF desde la 2.ª unidad.
                  </p>
                </div>
              ) : (
                <div className="rounded-2xl bg-[#F5EFEA] border border-[#C5A47E]/50 px-4 py-3 flex items-center justify-between gap-3 text-xs text-[#5C534A]">
                  <p>
                    <strong className="font-semibold text-[#1F7A4C]">Envío Gratis Incluido.</strong>{' '}
                    La 1.ª unidad no tiene descuento; añade{' '}
                    <strong className="font-semibold text-[#1A1A1A]">1 más</strong> para{' '}
                    <strong className="font-semibold text-[#1A1A1A]">10% OFF en la 2.ª</strong> o{' '}
                    <strong className="font-semibold text-[#1A1A1A]">2 más</strong> para{' '}
                    <strong className="font-semibold text-[#1A1A1A]">13% OFF desde la 2.ª</strong>.
                  </p>
                  <a
                    href="#catalogo"
                    onClick={handleGoToCatalog}
                    className="shrink-0 rounded-full bg-[#1A1A1A] px-3 py-1.5 text-[11px] font-medium text-[#FAF7F4] hover:bg-[#332E2A]"
                  >
                    Ir al catálogo
                  </a>
                </div>
              )}

              {/* Items */}
              <div className="space-y-3">
                {items.map(({ perfume, quantity }) => (
                  <div
                    key={perfume.id}
                    className="rounded-2xl bg-white border border-[#E5DCD3] p-3.5 flex items-center gap-3.5"
                  >
                    <div
                      className={`w-16 h-16 rounded-xl overflow-hidden shrink-0 ${
                        perfume.image.startsWith('http')
                          ? 'bg-white border border-[#E5DCD3]/60'
                          : 'bg-[#F5EFEA]'
                      }`}
                    >
                      <ImageWithFallback
                        src={perfume.image}
                        alt={perfume.name}
                        className={`w-full h-full ${
                          perfume.image.startsWith('http') ? 'object-contain p-1' : 'object-cover'
                        }`}
                        fallbackTitle={perfume.name}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-serif text-base font-medium text-[#1A1A1A] line-clamp-2 leading-snug">
                            {perfume.name}
                          </h3>
                          <p className="text-xs text-[#5C534A] mt-0.5">
                            {perfume.volume} · {perfume.concentration}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(perfume.id)}
                          aria-label={`Eliminar ${perfume.name}`}
                          className="p-1 text-[#5C534A] hover:text-[#1A1A1A] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full bg-[#FAF7F4] border border-[#E5DCD3] px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(perfume.id, -1)}
                            aria-label={`Restar ${perfume.name}`}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-white cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="tabular-nums w-7 text-center text-xs font-semibold text-[#1A1A1A]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(perfume.id, 1)}
                            aria-label={`Sumar ${perfume.name}`}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-[#1A1A1A] hover:bg-white cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="text-right">
                          {perfume.originalPrice && (
                            <p className="tabular-nums text-[11px] text-[#5C534A] line-through">
                              {formatCOP(perfume.originalPrice * quantity)}
                            </p>
                          )}
                          <p className="tabular-nums text-sm font-semibold text-[#1A1A1A]">
                            {formatCOP(perfume.price * quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Link button to Catalog to Add More Perfumes */}
              <a
                href="#catalogo"
                onClick={handleGoToCatalog}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#C5A47E] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#1A1A1A] hover:bg-[#F5EFEA] transition-colors"
              >
                <Plus className="w-4 h-4 text-[#8E6F4B]" aria-hidden="true" />
                <span>Añadir más perfumes</span>
                <ArrowRight className="w-4 h-4 text-[#8E6F4B]" aria-hidden="true" />
              </a>

              {/* Coupon Field */}
              <div className="rounded-2xl bg-white border border-[#E5DCD3] p-4 space-y-2.5">
                <label
                  htmlFor="coupon-code"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8E6F4B]"
                >
                  <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Cupón de descuento</span>
                </label>

                <div className="flex items-center gap-2">
                  <input
                    id="coupon-code"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    disabled={couponApplied}
                    placeholder="Ingresa ELIXIR10"
                    className="flex-1 rounded-full bg-[#FAF7F4] border border-[#E5DCD3] px-4 py-2 text-xs sm:text-sm text-[#1A1A1A] placeholder:text-[#5C534A]/60 focus:outline-none focus:border-[#C5A47E]"
                  />
                  {couponApplied ? (
                    <button
                      type="button"
                      onClick={() => {
                        setCouponApplied(false);
                        setCouponInput('');
                      }}
                      className="rounded-full border border-[#E5DCD3] px-4 py-2 text-xs font-medium text-[#5C534A] hover:text-[#1A1A1A] cursor-pointer"
                    >
                      Quitar
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="rounded-full bg-[#1A1A1A] px-4 py-2 text-xs font-medium text-[#FAF7F4] hover:bg-[#332E2A] cursor-pointer"
                    >
                      Aplicar
                    </button>
                  )}
                </div>

                {couponApplied && couponDiscountAmount > 0 ? (
                  <p className="text-xs font-medium text-[#1F7A4C]">
                    Cupón {STORE_CONFIG.couponCode} aplicado: 10% solo sobre la 1.ª unidad (-
                    {formatCOP(couponDiscountAmount)}).
                  </p>
                ) : (
                  <p className="text-xs text-[#5C534A]">
                    El cupón {STORE_CONFIG.couponCode} aplica 10% únicamente en la 1.ª unidad.
                  </p>
                )}
                {hasRegularUnitsForAutoDiscount && (
                  <p className="text-xs font-medium text-[#1F7A4C]">
                    Descuento automático del {autoDiscountPctLabel}% activo desde la 2.ª unidad.
                  </p>
                )}
                {couponError && <p className="text-xs text-[#8B2626]">{couponError}</p>}
              </div>

              {/* Required Shipping & Payment Form */}
              <form id="cart-checkout-form" onSubmit={handleSubmitOrder} className="space-y-3.5">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6F4B]">
                  Datos Obligatorios de Envío
                </h3>

                <div>
                  <label
                    htmlFor="c-name"
                    className="block text-xs font-medium text-[#1A1A1A] mb-1"
                  >
                    1. Nombre completo del cliente *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={shipping.fullName}
                    onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })}
                    placeholder="Ej. Andrés Felipe Castro"
                    className="w-full rounded-xl bg-white border border-[#E5DCD3] px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A47E]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="c-cedula"
                      className="block text-xs font-medium text-[#1A1A1A] mb-1"
                    >
                      2. Cédula *
                    </label>
                    <input
                      id="c-cedula"
                      type="text"
                      required
                      value={shipping.cedula}
                      onChange={(e) => setShipping({ ...shipping, cedula: e.target.value })}
                      placeholder="Ej. 1020304050"
                      className="w-full rounded-xl bg-white border border-[#E5DCD3] px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A47E]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="c-phone"
                      className="block text-xs font-medium text-[#1A1A1A] mb-1"
                    >
                      3. Teléfono / WhatsApp *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      required
                      value={shipping.phone}
                      onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                      placeholder="Ej. 310 555 1234"
                      className="w-full rounded-xl bg-white border border-[#E5DCD3] px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A47E]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="c-city"
                    className="block text-xs font-medium text-[#1A1A1A] mb-1"
                  >
                    4. Ciudad y Departamento *
                  </label>
                  <input
                    id="c-city"
                    type="text"
                    required
                    value={shipping.city}
                    onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                    placeholder="Ej. Bogotá D.C., Cundinamarca"
                    className="w-full rounded-xl bg-white border border-[#E5DCD3] px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A47E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="c-address"
                    className="block text-xs font-medium text-[#1A1A1A] mb-1"
                  >
                    5. Dirección exacta de envío *
                  </label>
                  <input
                    id="c-address"
                    type="text"
                    required
                    value={shipping.address}
                    onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                    placeholder="Calle / Carrera, Edificio / Apto, Barrio"
                    className="w-full rounded-xl bg-white border border-[#E5DCD3] px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A47E]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="c-payment"
                    className="block text-xs font-medium text-[#1A1A1A] mb-1"
                  >
                    6. Método de pago *
                  </label>
                  <select
                    id="c-payment"
                    value={shipping.paymentMethod}
                    onChange={(e) =>
                      setShipping({ ...shipping, paymentMethod: e.target.value as PaymentMethod })
                    }
                    className="w-full rounded-xl bg-white border border-[#E5DCD3] px-3.5 py-2.5 text-sm text-[#1A1A1A] focus:outline-none focus:border-[#C5A47E] cursor-pointer"
                  >
                    <option value="Contraentrega">Contraentrega (Pagas al recibir)</option>
                    <option value="Nequi">Nequi</option>
                    <option value="Bancolombia">Bancolombia Ahorros</option>
                    <option value="Link de Pago / PSE">Link de Pago o PSE (Bancos y Tarjetas)</option>
                  </select>
                </div>

                {showPseBox && (
                  <div className="rounded-2xl bg-[#F5EFEA] border border-[#C5A47E]/60 p-4 space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6F4B]">
                      Link de Pago / PSE Oficial
                    </p>
                    <p className="text-xs leading-relaxed text-[#5C534A]">
                      Al enviar tu pedido por WhatsApp te generamos de inmediato tu enlace seguro de{' '}
                      <strong className="text-[#1A1A1A]">PSE o tarjeta</strong> por{' '}
                      <strong className="tabular-nums text-[#1A1A1A]">{formatCOP(total)}</strong>.
                    </p>
                  </div>
                )}

                {/* Dynamic Payment Transfer Box */}
                {showTransferBox && (
                  <div className="rounded-2xl bg-[#F5EFEA] border border-[#C5A47E]/60 p-4 space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6F4B]">
                      Datos oficiales para transferencia
                    </p>

                    <div className="rounded-xl bg-white border border-[#E5DCD3] px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-medium text-[#5C534A]">Nequi</p>
                        <p className="tabular-nums text-sm font-semibold text-[#1A1A1A]">
                          {STORE_CONFIG.nequiDisplay}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(STORE_CONFIG.nequiRaw, 'nequi')}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F4] border border-[#E5DCD3] px-3 py-1 text-xs font-medium text-[#1A1A1A] hover:border-[#C5A47E] cursor-pointer"
                      >
                        {copiedAccount === 'nequi' ? (
                          <>
                            <Check className="w-3 h-3 text-[#1F7A4C]" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copiar número</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="rounded-xl bg-white border border-[#E5DCD3] px-3.5 py-2.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] font-medium text-[#5C534A]">
                          Bancolombia Ahorros
                        </p>
                        <p className="tabular-nums text-sm font-semibold text-[#1A1A1A]">
                          {STORE_CONFIG.bancolombiaDisplay}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(STORE_CONFIG.bancolombiaRaw, 'bancolombia')}
                        className="inline-flex items-center gap-1 rounded-full bg-[#FAF7F4] border border-[#E5DCD3] px-3 py-1 text-xs font-medium text-[#1A1A1A] hover:border-[#C5A47E] cursor-pointer"
                      >
                        {copiedAccount === 'bancolombia' ? (
                          <>
                            <Check className="w-3 h-3 text-[#1F7A4C]" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copiar número</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {formError && (
                  <p
                    role="alert"
                    className="rounded-xl bg-[#FDF2F2] border border-[#E5B4B4] px-3.5 py-2.5 text-xs font-medium text-[#8B2626]"
                  >
                    {formError}
                  </p>
                )}
              </form>
            </>
          )}
        </div>

        {/* Footer Totals & Green WhatsApp CTA */}
        {!confirmedWhatsappUrl && items.length > 0 && (
          <div className="px-6 py-4 border-t border-[#E5DCD3] bg-white space-y-3">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-[#5C534A]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#1A1A1A]">{formatCOP(subtotal)}</span>
              </div>

              <div className="flex justify-between text-[#1F7A4C] font-medium">
                <span>Envío</span>
                <span>Envío Gratis Incluido</span>
              </div>

              {autoDiscountAmount > 0 && (
                <div className="flex justify-between text-[#1F7A4C] font-medium">
                  <span>
                    Descuento (-{autoDiscountPctLabel}% desde 2.ª und.)
                  </span>
                  <span className="tabular-nums">-{formatCOP(autoDiscountAmount)}</span>
                </div>
              )}

              {couponDiscountAmount > 0 && (
                <div className="flex justify-between text-[#1F7A4C] font-medium">
                  <span>Cupón {STORE_CONFIG.couponCode} (-10% en 1.ª und.)</span>
                  <span className="tabular-nums">-{formatCOP(couponDiscountAmount)}</span>
                </div>
              )}

              <div className="pt-2 border-t border-[#E5DCD3] flex justify-between text-base font-semibold text-[#1A1A1A]">
                <span>Total a pagar</span>
                <span className="tabular-nums">{formatCOP(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="cart-checkout-form"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1F7A4C] hover:bg-[#18613C] py-3.5 text-sm font-semibold text-white transition-colors shadow-sm cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Finalizar pedido por WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
