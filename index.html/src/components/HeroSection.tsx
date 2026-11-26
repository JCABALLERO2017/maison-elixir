import { ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { HERO_IMAGE, SOCIAL_PROOF_THUMB } from '../data/perfumes';
import { scrollToSection } from '../utils/navigation';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onOpenGuarantee: () => void;
}

const CLIENT_AVATARS = [
  { initials: 'MC', bg: 'bg-[#E5DCD3]', text: 'text-[#1A1A1A]' },
  { initials: 'SR', bg: 'bg-[#C5A47E]', text: 'text-[#FAF7F4]' },
  { initials: 'DV', bg: 'bg-[#5C534A]', text: 'text-[#FAF7F4]' },
];

export function HeroSection({ onOpenGuarantee }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-[#FAF7F4] via-[#F5EFEA] to-[#ECE2D7] border-b border-[#E5DCD3]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Copy, Pill CTAs & Social Proof */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#8E6F4B] mb-5">
              PERFUMERÍA DE ALTA FIJACIÓN • CALIDAD 1.1
            </p>

            <h1 className="font-serif text-[clamp(2.5rem,4.8vw,4.25rem)] leading-[1.08] font-medium tracking-tight text-[#1A1A1A] text-balance max-w-2xl">
              Una firma. Una esencia.{' '}
              <em className="italic font-normal text-[#7B5E3D]">Un legado</em>
            </h1>

            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#5C534A] max-w-[54ch]">
              Descubre una experiencia olfativa inspirada en la alta perfumería internacional.
              Fragancias con carácter, elegancia y una esencia que convierte cada instante en algo
              extraordinario.
            </p>

            <p className="mt-4 inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-shimmer-gold">
              ELEGANCIA · DISTINCIÓN · ESENCIA
            </p>

            {/* Two Pill Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#catalogo"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('catalogo');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#1A1A1A] px-7 py-3.5 text-sm font-medium text-[#FAF7F4] hover:bg-[#332E2A] transition-all duration-200 hover:-translate-y-0.5 shadow-[0_10px_25px_rgba(26,26,26,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A47E] whitespace-nowrap shrink-0"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenGuarantee}
                className="inline-flex items-center gap-2 rounded-full border border-[#C5A47E] bg-white/70 px-7 py-3.5 text-sm font-medium text-[#1A1A1A] hover:bg-white hover:border-[#1A1A1A] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A47E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#8E6F4B]" aria-hidden="true" />
                <span>Calidad 1.1</span>
              </button>
            </div>

            {/* Social Proof Compact Card */}
            <div className="mt-9 w-full max-w-xl rounded-2xl bg-white/90 border border-[#E5DCD3] p-4 sm:p-5 shadow-[0_8px_30px_rgba(26,26,26,0.04)] flex items-center gap-4">
              <div className="shrink-0 w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl overflow-hidden bg-[#F5EFEA] border border-[#E5DCD3]">
                <ImageWithFallback
                  src={SOCIAL_PROOF_THUMB}
                  alt="Frasco dorado Maison Élixir"
                  className="w-full h-full object-cover"
                  fallbackTitle="Élixir"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="tabular-nums text-sm font-bold text-[#1A1A1A]">4.9/5</span>
                    <div className="flex items-center gap-0.5 text-[#C5A47E]" aria-label="Calificación 4.9 de 5">
                      <Star className="w-3.5 h-3.5 fill-[#C5A47E]" aria-hidden="true" />
                      <Star className="w-3.5 h-3.5 fill-[#C5A47E]" aria-hidden="true" />
                      <Star className="w-3.5 h-3.5 fill-[#C5A47E]" aria-hidden="true" />
                      <Star className="w-3.5 h-3.5 fill-[#C5A47E]" aria-hidden="true" />
                      <Star className="w-3.5 h-3.5 fill-[#C5A47E]" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="flex -space-x-2" aria-hidden="true">
                    {CLIENT_AVATARS.map((avatar) => (
                      <span
                        key={avatar.initials}
                        className={`inline-flex items-center justify-center w-6 h-6 rounded-full ring-2 ring-white text-[10px] font-semibold ${avatar.bg} ${avatar.text}`}
                      >
                        {avatar.initials}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] leading-snug text-[#5C534A]">
                  Más de <strong className="font-semibold text-[#1A1A1A]">1.200 clientes en Colombia</strong> ya
                  disfrutan nuestra fijación de +10 horas
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Amber/Gold Perfume Protagonist Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] aspect-[3/4] rounded-[28px] overflow-hidden border border-[#E5DCD3] bg-[#EFE6DC] shadow-[0_24px_60px_rgba(26,26,26,0.10)]">
              <ImageWithFallback
                src={HERO_IMAGE}
                alt="Frasco de perfume ámbar y dorado Maison Élixir sobre piedra travertino con luz cálida"
                className="w-full h-full object-cover"
                fallbackTitle="Maison Élixir"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
