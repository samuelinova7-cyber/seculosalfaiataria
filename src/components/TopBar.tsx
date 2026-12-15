import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_INFO } from '../data/atelierData';
import { ResilientImage } from './ResilientImage';
import { soundEngine } from '../utils/soundEngine';

interface TopBarProps {
  onOpenSchedule: () => void;
}

const NAV_LINKS = [
  { href: '#trajes', label: 'Trajes' },
  { href: '#lookbook', label: 'Lookbook' },
  { href: '#orcamento-meet', label: 'Orçamento Meet' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#localizacao', label: 'Localização' },
];

const MARQUEE_ITEMS = [
  'Alfaiataria Masculina Sob Medida em Curitiba',
  'Atendimento Exclusivo com Hora Marcada',
  'Orçamentos Online via Google Meet',
  'Nota 4,8 ★ no Google (575 avaliações)',
  'Peças Autorais: Cinema, Época & Gala',
];

export const TopBar: React.FC<TopBarProps> = ({ onOpenSchedule }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0C]/95 backdrop-blur-md">
      {/* Moving informative marquee strip */}
      <div
        aria-label="Informações do ateliê"
        className="overflow-hidden border-b border-white/10 bg-[#141416] py-1.5 text-[11px] font-medium tracking-wide text-[#C5A059]"
      >
        <div className="animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center whitespace-nowrap">
              {MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="inline-flex items-center">
                  <span className="px-5">{item}</span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto flex h-14 sm:h-16 max-w-[1200px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Brand logo + single-element wordmark */}
        <a
          href="#topo"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C5A059] focus-visible:outline-offset-4"
        >
          <ResilientImage
            src={BRAND_INFO.logoUrl}
            alt="Logo Séculos Alfaiataria"
            fallbackTitle="SA"
            className="h-9 w-9 rounded-sm border border-[#C5A059]/40 object-cover"
          />
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F4F1EA]">
            Séculos Alfaiataria
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#A69F91]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => soundEngine.playHoverTick()}
              onClick={() => soundEngine.playClickConfirm()}
              className="relative py-1 transition-colors duration-200 hover:text-[#F4F1EA] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C5A059] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-[#C5A059] focus-visible:outline-offset-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onMouseEnter={() => soundEngine.playHoverTick()}
            onClick={() => {
              soundEngine.playClickConfirm();
              onOpenSchedule();
            }}
            className="btn-gold-glow hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4F1EA] focus-visible:outline-offset-2"
          >
            Agendar Visita
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            onClick={() => {
              soundEngine.playClickConfirm();
              setMobileOpen((prev) => !prev);
            }}
            className="btn-glass-glow inline-flex h-10 w-10 items-center justify-center md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#111113]/95 backdrop-blur-xl px-6 py-5 md:hidden">
          <nav aria-label="Menu móvel" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-[#F4F1EA] transition-colors hover:text-[#C5A059]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSchedule();
              }}
              className="btn-gold-glow mt-2 inline-flex min-h-[44px] w-full items-center justify-center px-5 py-3 text-sm font-semibold cursor-pointer"
            >
              Agendar Visita
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
