import {
  AlertCircle,
  Droplets,
  PackageCheck,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { STORE_CONFIG } from '../data/perfumes';

export function GuaranteeSection() {
  return (
    <section
      id="garantia"
      className="scroll-mt-24 py-16 sm:py-20 bg-[#F5EFEA] border-t border-b border-[#E5DCD3]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8">
        {/* Guarantee & Exchange Policy Block */}
        <div>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F4B] mb-2">
              RESPALDO OFICIAL
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1A1A1A] text-balance">
              Garantía y Política de Cambios — <em className="italic font-normal">Maison Élixir</em>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#5C534A]">
              En Maison Élixir respaldamos la calidad 1.1 y la alta fijación de cada una de nuestras
              fragancias. Para garantizar la seguridad e higiene de todos nuestros clientes,
              aplicamos las siguientes condiciones:
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Condition 1 */}
            <article className="rounded-2xl bg-[#FAF7F4] border border-[#E5DCD3] p-6 sm:p-7 flex flex-col">
              <div className="flex items-center gap-2.5 text-[#8E6F4B]">
                <ShieldCheck className="w-5 h-5 text-[#C5A47E] shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Condición 01
                </span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-medium text-[#1A1A1A] leading-snug">
                1. Garantía por rotura en el viaje o defectos de fábrica (Cambio sin costo
                adicional):
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C534A]">
                Si tu loción llega rota, fisurada, con derrames ocasionados durante el transporte,
                con fallas en el atomizador o si recibiste una referencia equivocada, te la
                cambiamos por una nueva sin ningún costo adicional (nosotros asumimos el envío).
                Cuentas con un plazo máximo de 24 horas después de recibir tu paquete para
                reportarlo enviando un video corto abriendo la caja o mostrando el estado del frasco
                a nuestro WhatsApp{' '}
                <a
                  href={`https://wa.me/${STORE_CONFIG.whatsappIntl}?text=${encodeURIComponent(
                    'Hola Maison Élixir, necesito reportar una garantía sobre mi pedido.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1A1A1A] underline decoration-[#C5A47E] underline-offset-2 hover:text-[#7B5E3D]"
                >
                  3171757424
                </a>
                .
              </p>
            </article>

            {/* Condition 2 */}
            <article className="rounded-2xl bg-[#FAF7F4] border border-[#E5DCD3] p-6 sm:p-7 flex flex-col">
              <div className="flex items-center gap-2.5 text-[#8E6F4B]">
                <RefreshCw className="w-5 h-5 text-[#C5A47E] shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Condición 02
                </span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-medium text-[#1A1A1A] leading-snug">
                2. Cambios por arrepentimiento o cambio de aroma (Producto sellado):
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C534A]">
                Si deseas cambiar tu perfume por otra referencia de nuestro catálogo, podrás
                solicitarlo dentro de las 24 horas siguientes a la entrega, únicamente si el producto
                conserva su celofán original intacto, sin abrir y sin haber sido atomizado. En este
                caso, el cliente asume los costos de envío de ida y vuelta.
              </p>
            </article>

            {/* Condition 3 */}
            <article className="rounded-2xl bg-[#FAF7F4] border border-[#E5DCD3] p-6 sm:p-7 flex flex-col">
              <div className="flex items-center gap-2.5 text-[#8E6F4B]">
                <AlertCircle className="w-5 h-5 text-[#C5A47E] shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.14em]">
                  Condición 03
                </span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-medium text-[#1A1A1A] leading-snug">
                3. Excepciones (Productos destapados):
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C534A]">
                Por normas de higiene y control de calidad en perfumería, no realizamos cambios ni
                devoluciones de dinero en lociones cuyo celofán o sello de seguridad haya sido
                retirado por motivos de gusto personal hacia el aroma. Te invitamos a asesorarte con
                nosotros por WhatsApp antes de comprar si tienes dudas sobre las notas olfativas de
                una fragancia.
              </p>
            </article>
          </div>
        </div>

        {/* Hairline Divider & Experience Pillars */}
        <div className="mt-14 pt-12 border-t border-[#E5DCD3]">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6F4B] mb-2">
              EXPERIENCIA SUPERIOR
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1A1A1A] text-balance">
              ¿Por qué elegir <em className="italic font-normal">Maison Élixir</em>?
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="rounded-2xl bg-white border border-[#E5DCD3] p-6 sm:p-7">
              <PackageCheck className="w-6 h-6 text-[#C5A47E]" aria-hidden="true" />
              <h4 className="mt-4 font-serif text-xl font-medium text-[#1A1A1A]">
                Misma presentación, frasco y caja sellada
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C534A]">
                Detalles de acabado idénticos al diseño de casa matriz, con vidrio pesado,
                atomizador de bruma fina y empaque completamente sellado.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5DCD3] p-6 sm:p-7">
              <Droplets className="w-6 h-6 text-[#C5A47E]" aria-hidden="true" />
              <h4 className="mt-4 font-serif text-xl font-medium text-[#1A1A1A]">
                Alta concentración de esencia para máxima fijación
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C534A]">
                Formulación Extrait 1.1 diseñada para proyectar con elegancia y permanecer entre
                10 y 14 horas en piel y ropa sin perder sus notas originales.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-[#E5DCD3] p-6 sm:p-7">
              <Truck className="w-6 h-6 text-[#C5A47E]" aria-hidden="true" />
              <h4 className="mt-4 font-serif text-xl font-medium text-[#1A1A1A]">
                Pagas al recibir en la puerta de tu casa
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C534A]">
                Compra sin riesgos con pago contraentrega en toda Colombia o transferencia
                directa verificada por Nequi, Bancolombia y Link de Pago / PSE.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
