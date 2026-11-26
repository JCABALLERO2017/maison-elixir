import { useState } from 'react';
import {
  Banknote,
  Check,
  Copy,
  CreditCard,
  ExternalLink,
  Landmark,
  MessageCircle,
  Smartphone,
} from 'lucide-react';
import { STORE_CONFIG } from '../data/perfumes';

export function PaymentSection() {
  const [copiedField, setCopiedField] = useState<'nequi' | 'bancolombia' | null>(null);

  const handleCopy = (value: string, field: 'nequi' | 'bancolombia') => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 2000);
  };

  const pseWhatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappIntl}?text=${encodeURIComponent(
    'Hola Maison Élixir, quiero solicitar un Link de Pago / PSE para realizar mi compra.'
  )}`;

  return (
    <section
      id="pagos"
      className="scroll-mt-24 py-16 sm:py-20 bg-[#FAF7F4]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5DCD3]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F4B] mb-2">
              MEDIOS DE PAGO OFICIALES
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] text-balance">
              Paga con Total <em className="italic font-normal">Seguridad y Flexibilidad</em>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#5C534A] max-w-md">
            Elige el medio de pago que prefieras: contraentrega en todo el país, transferencia
            directa o Link de Pago / PSE con cualquier banco o tarjeta.
          </p>
        </div>

        {/* 4 Payment Method Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* 1. Contraentrega */}
          <article className="rounded-2xl bg-white border border-[#E5DCD3] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Banknote className="w-6 h-6 text-[#C5A47E]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F7A4C]">
                  Sin anticipos
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-medium text-[#1A1A1A]">
                Pago Contraentrega
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C534A]">
                Paga en efectivo al mensajero justo cuando recibas tu perfume en la puerta de tu
                casa o trabajo en toda Colombia.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E5DCD3]/70 text-xs font-semibold text-[#1F7A4C]">
              Envío Gratis Incluido · Todo el país
            </div>
          </article>

          {/* 2. Nequi */}
          <article className="rounded-2xl bg-white border border-[#E5DCD3] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Smartphone className="w-6 h-6 text-[#C5A47E]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8E6F4B]">
                  Inmediato
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-medium text-[#1A1A1A]">Nequi</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C534A]">
                Transfiere sin comisiones a nuestra línea oficial Nequi y envía tu comprobante por
                WhatsApp para despacho prioritario.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E5DCD3]/70 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8E6F4B]">
                  Número Nequi
                </p>
                <p className="tabular-nums text-base font-semibold text-[#1A1A1A]">
                  {STORE_CONFIG.nequiDisplay}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(STORE_CONFIG.nequiRaw, 'nequi')}
                aria-label="Copiar número Nequi"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F4] border border-[#E5DCD3] px-3.5 py-2 text-xs font-medium text-[#1A1A1A] hover:border-[#C5A47E] transition-colors cursor-pointer"
              >
                {copiedField === 'nequi' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1F7A4C]" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </article>

          {/* 3. Bancolombia Ahorros */}
          <article className="rounded-2xl bg-white border border-[#E5DCD3] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Landmark className="w-6 h-6 text-[#C5A47E]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8E6F4B]">
                  Ahorros
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-medium text-[#1A1A1A]">
                Bancolombia Ahorros
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C534A]">
                Transferencia directa o corresponsal bancario Bancolombia a nuestra cuenta oficial
                de ahorros verificada.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E5DCD3]/70 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8E6F4B]">
                  Cuenta Ahorros
                </p>
                <p className="tabular-nums text-base font-semibold text-[#1A1A1A]">
                  {STORE_CONFIG.bancolombiaDisplay}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(STORE_CONFIG.bancolombiaRaw, 'bancolombia')}
                aria-label="Copiar cuenta Bancolombia Ahorros"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F4] border border-[#E5DCD3] px-3.5 py-2 text-xs font-medium text-[#1A1A1A] hover:border-[#C5A47E] transition-colors cursor-pointer"
              >
                {copiedField === 'bancolombia' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1F7A4C]" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copiar</span>
                  </>
                )}
              </button>
            </div>
          </article>

          {/* 4. Link de Pago / PSE */}
          <article className="rounded-2xl bg-[#F5EFEA] border border-[#C5A47E] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <CreditCard className="w-6 h-6 text-[#8E6F4B]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8E6F4B]">
                  Online · PSE
                </span>
              </div>
              <h3 className="mt-4 font-serif text-xl font-medium text-[#1A1A1A]">
                Link de Pago o PSE
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C534A]">
                Paga en línea de forma segura por PSE desde cualquier banco en Colombia o con
                tarjeta débito y crédito.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E5DCD3]">
              <a
                href={pseWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1A1A] hover:bg-[#332E2A] px-4 py-2.5 text-xs font-semibold text-[#FAF7F4] transition-colors"
              >
                <span>Solicitar Link de Pago / PSE</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C5A47E]" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>

        {/* Direct WhatsApp Verification Strip */}
        <div className="mt-8 rounded-2xl bg-white border border-[#E5DCD3] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E6F4B]">
              VERIFICACIÓN Y SOPORTE INMEDIATO
            </p>
            <p className="mt-1 text-sm text-[#5C534A]">
              ¿Necesitas generar un Link de Pago / PSE por el valor exacto de tu pedido o confirmar
              tu transferencia? Escríbenos directo.
            </p>
          </div>

          <a
            href={pseWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1F7A4C] hover:bg-[#18613C] px-5 py-3 text-xs sm:text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp {STORE_CONFIG.whatsappDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
