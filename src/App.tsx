/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Film,
  MapPin,
  MessageSquare,
  Phone,
  Scissors,
  Star,
  Video,
} from 'lucide-react';
import {
  BRAND_INFO,
  CLIENT_REVIEWS,
  EXPERIENCE_STEPS,
  HERO_MEDIA,
  INSTAGRAM_REELS,
  LOOKBOOK_PIECES,
  LookbookCategory,
  LookbookPiece,
  MEDIA_VIDEOS,
  SPECIALTIES,
} from './data/atelierData';
import { TopBar } from './components/TopBar';
import { ResilientImage } from './components/ResilientImage';
import { ResilientVideo } from './components/ResilientVideo';
import { ScrollReveal } from './components/ScrollReveal';
import { GoldParticlesCanvas } from './components/GoldParticlesCanvas';
import { FloatingStudioControls } from './components/FloatingStudioControls';
import { GoogleMeetConsultation } from './components/GoogleMeetConsultation';
import { QuoteSchedulerModal } from './components/QuoteSchedulerModal';
import { LookbookLightbox } from './components/LookbookLightbox';
import { soundEngine } from './utils/soundEngine';

const LOOKBOOK_CATEGORIES: LookbookCategory[] = [
  'Todos',
  'Noivos & Gala',
  'Época & Temáticos',
  'Casual de Luxo & Sobretudos',
];

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<LookbookCategory>('Todos');
  const [activeLightboxPiece, setActiveLightboxPiece] =
    useState<LookbookPiece | null>(null);
  const [schedulerOpen, setSchedulerOpen] = useState(false);
  const [schedulerPreset, setSchedulerPreset] = useState<{
    suitType?: string;
    inspiration?: string;
  }>({});

  // Unlock Web Audio API on first user gesture
  useEffect(() => {
    const unlock = () => soundEngine.unlock();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const filteredLookbook = useMemo(() => {
    if (selectedCategory === 'Todos') return LOOKBOOK_PIECES;
    return LOOKBOOK_PIECES.filter((piece) => piece.category === selectedCategory);
  }, [selectedCategory]);

  const openScheduler = (suitType?: string, inspiration?: string) => {
    soundEngine.playClickConfirm();
    setSchedulerPreset({ suitType, inspiration });
    setSchedulerOpen(true);
  };

  const handleScheduleFromPiece = (piece: LookbookPiece) => {
    soundEngine.playSuccessFanfare();
    setActiveLightboxPiece(null);
    const mappedSuit =
      piece.category === 'Noivos & Gala'
        ? 'Smoking / Traje de Gala'
        : piece.category === 'Época & Temáticos'
          ? 'Traje Temático ou de Época'
          : 'Sobretudo / Casaco de Lã';
    openScheduler(mappedSuit, piece.inspiration);
  };

  const scrollToMeetSection = () => {
    soundEngine.playClickConfirm();
    const el = document.getElementById('orcamento-meet');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="topo"
      className="relative min-h-screen overflow-x-clip bg-[#0B0B0C] text-[#F4F1EA]"
    >
      {/* Subtle ambient warm light behind frosted glass blocks */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_40%_at_18%_12%,rgba(197,160,89,0.08),transparent_70%),radial-gradient(ellipse_55%_40%_at_85%_55%,rgba(197,160,89,0.06),transparent_70%)]"
      />
      <GoldParticlesCanvas />

      <div className="relative z-10">
        <TopBar onOpenSchedule={() => openScheduler()} />

        <main>
          {/* 1. HERO SECTION COM VÍDEO */}
          <section className="border-b border-white/10">
            <div className="mx-auto max-w-[1200px] px-6 py-12 sm:py-16 lg:px-8 lg:py-20">
              <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="flex flex-col justify-between lg:col-span-6">
                  <div>
                    <p className="text-xs font-medium tracking-wider text-[#C5A059]">
                      {BRAND_INFO.clubTag} · {BRAND_INFO.city}
                    </p>

                    <h1 className="mt-4 font-display text-[clamp(2.5rem,4.4vw,3.9rem)] font-semibold leading-[1.06] tracking-tight text-[#F4F1EA] [text-wrap:balance]">
                      Alfaiataria sob medida com identidade e personalidade
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A69F91] tracking-[0.01em]">
                      Vestuário social masculino bespoke que une a tradição da alta alfaiataria a
                      criações autorais inspiradas no cinema, na música, no motociclismo e em
                      trajes históricos — fugindo do óbvio em cada corte.
                    </p>
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onMouseEnter={() => soundEngine.playHoverTick()}
                      onClick={() => openScheduler()}
                      className="btn-gold-glow inline-flex min-h-[48px] items-center gap-2.5 px-7 py-3 text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F4F1EA] focus-visible:outline-offset-2"
                    >
                      Agendar Visita no WhatsApp
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onMouseEnter={() => soundEngine.playHoverTick()}
                      onClick={scrollToMeetSection}
                      className="btn-glass-glow inline-flex min-h-[48px] items-center gap-2 px-6 py-3 text-sm font-medium cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Video className="h-4 w-4 text-[#C5A059]" />
                      Orçamento via Google Meet
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="glass-panel relative h-full min-h-[340px] overflow-hidden rounded-2xl">
                    <ResilientVideo
                      src={MEDIA_VIDEOS.hero}
                      poster={HERO_MEDIA.image}
                      alt="Apresentação em vídeo do ateliê Séculos Alfaiataria"
                      className="h-full w-full object-cover lg:h-full"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/85 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-center justify-between gap-2 p-5 text-xs text-[#F4F1EA]">
                      <span>Séculos Men’s Club · Corte Autoral</span>
                      <span className="text-[#C5A059]">Atendimento com hora marcada</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Credentials Strip below Hero Split (glass cards + scroll reveal) */}
              <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  {
                    value: '4,8 ★',
                    label: 'Nota oficial no Google',
                    tabular: true,
                  },
                  {
                    value: '575',
                    label: 'Avaliações de clientes e noivos',
                    tabular: true,
                  },
                  {
                    value: '34,4 mil',
                    label: `Seguidores em ${BRAND_INFO.instagramHandle}`,
                    tabular: true,
                  },
                  {
                    value: 'Hora marcada',
                    label: 'Alto Boqueirão · Curitiba – PR',
                    tabular: false,
                  },
                ].map((stat, idx) => (
                  <ScrollReveal key={stat.label} delay={idx * 0.05}>
                    <div className="glass-panel h-full rounded-2xl p-5">
                      <p
                        className={`font-display text-3xl font-semibold text-[#F4F1EA] ${
                          stat.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {stat.value}
                      </p>
                      <p className="mt-1 text-xs text-[#A69F91]">{stat.label}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* SEÇÃO INSTAGRAM REELS (ABAIXO DA HERO, LADO A LADO ANDANDO AUTOMATICAMENTE) */}
          <section id="instagram" className="border-b border-white/10">
            <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8">
              <ScrollReveal>
                <div className="glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 md:flex-row md:items-end">
                  <div className="max-w-xl">
                    <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#C5A059]">
                      <Film className="h-3.5 w-3.5" />
                      Instagram Reels · {BRAND_INFO.instagramHandle}
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] [text-wrap:balance]">
                      Bastidores, provas e criações em movimento
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#A69F91]">
                      Acompanhe nossa comunidade de {BRAND_INFO.instagramFollowers} seguidores com
                      produções reais do ateliê em Curitiba.
                    </p>
                  </div>

                  <a
                    href={BRAND_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => soundEngine.playHoverTick()}
                    onClick={() => soundEngine.playSuccessFanfare()}
                    className="btn-gold-glow inline-flex min-h-[44px] items-center gap-2 px-6 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    Seguir {BRAND_INFO.instagramHandle}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </ScrollReveal>

              <div
                aria-label="Reels do Instagram da Séculos Alfaiataria"
                className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
              >
                <div className="animate-reels-marquee gap-5 py-2">
                  {[0, 1].map((dupIndex) => (
                    <div
                      key={dupIndex}
                      aria-hidden={dupIndex === 1}
                      className="flex gap-5 pr-5"
                    >
                      {INSTAGRAM_REELS.map((reel) => (
                        <a
                          key={`${dupIndex}-${reel.id}`}
                          href={BRAND_INFO.instagramUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={() => soundEngine.playHoverTick()}
                          onClick={() => soundEngine.playClickConfirm()}
                          className="glass-panel group relative block aspect-[9/16] w-[210px] sm:w-[245px] shrink-0 overflow-hidden rounded-2xl transition-colors duration-200 hover:border-[#C5A059]/60 focus-visible:outline-2 focus-visible:outline-[#C5A059]"
                        >
                          <ResilientVideo
                            src={reel.videoUrl}
                            poster={reel.poster}
                            alt={`${reel.title} — ${reel.caption}`}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/20 to-transparent"
                          />
                          <div className="absolute bottom-0 left-0 right-0 p-4">
                            <p className="text-[11px] font-medium text-[#C5A059]">
                              {BRAND_INFO.instagramHandle}
                            </p>
                            <h3 className="mt-0.5 font-display text-xl font-semibold text-[#F4F1EA]">
                              {reel.title}
                            </h3>
                            <p className="mt-1 text-xs leading-snug text-[#A69F91]">
                              {reel.caption}
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* VÍDEO EDITORIAL ACIMA DA SEÇÃO DOS TRAJES */}
          <section className="border-b border-white/10">
            <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-8">
              <ScrollReveal>
                <div className="glass-panel grid items-stretch overflow-hidden rounded-2xl lg:grid-cols-12">
                  <div className="aspect-video overflow-hidden border-b border-white/10 bg-[#0B0B0C] lg:col-span-7 lg:aspect-auto lg:border-b-0 lg:border-r">
                    <ResilientVideo
                      src={MEDIA_VIDEOS.aboveSuits}
                      poster="/src/assets/images/lookbook_noivos_gala_1797294837341.jpg"
                      alt="Manifesto visual Séculos Alfaiataria acima da seção de trajes"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
                    <p className="text-xs font-medium tracking-wider text-[#C5A059]">
                      Manifesto do Corte
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F1EA] [text-wrap:balance]">
                      Cada traje carrega uma história feita para durar gerações
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
                      Antes mesmo da primeira prova, traduzimos sua assinatura pessoal em
                      proporção, estrutura de ombros e tecidos escolhidos a dedo.
                    </p>
                    <div className="mt-6">
                      <a
                        href="#trajes"
                        className="btn-glass-glow inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#C5A059]"
                      >
                        Explorar linhas de trajes
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* 2. SEÇÃO DOS TRAJES — ESPECIALIDADES */}
          <section id="trajes" className="border-b border-white/10">
            <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
              <ScrollReveal>
                <div className="glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium tracking-wider text-[#C5A059]">
                      Trajes & Especialidades do Ateliê
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] [text-wrap:balance]">
                      Da alfaiataria clássica às criações cinematográficas e históricas
                    </h2>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
                    Cada projeto nasce do diálogo entre o seu repertório cultural, o evento e a
                    engenharia têxtil sob medida.
                  </p>
                </div>
              </ScrollReveal>

              <div className="mt-10 grid gap-8 lg:grid-cols-3">
                {SPECIALTIES.map((spec, idx) => (
                  <ScrollReveal key={spec.index} delay={idx * 0.08} className="h-full">
                    <article className="glass-panel flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-colors duration-200 hover:border-[#C5A059]/45">
                      <div>
                        <div className="aspect-[4/3] overflow-hidden border-b border-white/10 bg-[#0B0B0C]">
                          <ResilientImage
                            src={spec.image}
                            alt={spec.imageAlt}
                            fallbackTitle={spec.title}
                            className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                          />
                        </div>

                        <div className="p-6">
                          <p className="text-xs font-medium text-[#C5A059] tabular-nums">
                            {spec.index}. {spec.subtitle}
                          </p>
                          <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F1EA]">
                            {spec.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
                            {spec.description}
                          </p>

                          <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-[#F4F1EA]/90">
                            {spec.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1 w-1 shrink-0 bg-[#C5A059]"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="border-t border-white/10 px-6 py-4">
                        <button
                          type="button"
                          onClick={() => openScheduler(spec.title)}
                          className="btn-glass-glow inline-flex w-full items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#C5A059] cursor-pointer"
                        >
                          Solicitar orçamento desta especialidade
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* 3. LOOKBOOK / PORTFÓLIO DE TRAJES */}
          <section id="lookbook" className="border-b border-white/10">
            <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
              {/* VÍDEO DESTAQUE ACIMA DO LOOKBOOK */}
              <ScrollReveal className="mb-10">
                <div className="glass-panel grid items-stretch overflow-hidden rounded-2xl lg:grid-cols-12">
                  <div className="aspect-video overflow-hidden border-b border-white/10 bg-[#0B0B0C] lg:col-span-7 lg:aspect-auto lg:border-b-0 lg:border-r">
                    <ResilientVideo
                      src={MEDIA_VIDEOS.aboveLookbook}
                      poster="/src/assets/images/hero_bespoke_atelier_1797294837394.jpg"
                      alt="Apresentação das peças exclusivas confeccionadas no Séculos Men’s Club"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
                    <p className="text-xs font-medium tracking-wider text-[#C5A059]">
                      Curadoria do Acervo
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-[#F4F1EA] [text-wrap:balance]">
                      Alta alfaiataria autoral pronta para ganhar a sua assinatura
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
                      Explore abaixo nossas linhas exclusivas por categoria e clique em qualquer
                      peça para solicitar um orçamento sob medida.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:flex-row lg:items-end">
                  <div className="max-w-xl">
                    <p className="text-xs font-medium tracking-wider text-[#C5A059]">
                      Lookbook & Portfólio Autoral
                    </p>
                    <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] [text-wrap:balance]">
                      Peças exclusivas confeccionadas no Men’s Club
                    </h2>
                  </div>

                  {/* Rounded luminous Category Filter Tabs */}
                  <div
                    role="tablist"
                    aria-label="Categorias do lookbook"
                    className="flex flex-wrap gap-2"
                  >
                    {LOOKBOOK_CATEGORIES.map((category) => {
                      const isActive = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onMouseEnter={() => soundEngine.playHoverTick()}
                          onClick={() => {
                            soundEngine.playClickConfirm();
                            setSelectedCategory(category);
                          }}
                          className={`px-4 py-2 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0 ${
                            isActive
                              ? 'btn-gold-glow font-semibold'
                              : 'btn-glass-glow text-[#A69F91]'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>

              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredLookbook.map((piece, idx) => (
                  <ScrollReveal key={piece.id} delay={idx * 0.06} className="h-full">
                    <article className="glass-panel group h-full overflow-hidden rounded-2xl transition-colors duration-200 hover:border-[#C5A059]/50">
                      <button
                        type="button"
                        onMouseEnter={() => soundEngine.playHoverTick()}
                        onClick={() => {
                          soundEngine.playSuccessFanfare();
                          setActiveLightboxPiece(piece);
                        }}
                        className="flex h-full w-full flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5A059]"
                      >
                        <div className="aspect-[3/4] w-full overflow-hidden border-b border-white/10 bg-[#0B0B0C]">
                          <ResilientImage
                            src={piece.image}
                            alt={piece.imageAlt}
                            fallbackTitle={piece.title}
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <p className="text-xs text-[#A69F91]">
                              {piece.category} · {piece.cutStyle}
                            </p>
                            <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F4F1EA] group-hover:text-[#C5A059] transition-colors">
                              {piece.title}
                            </h3>
                            <p className="mt-2 text-xs leading-relaxed text-[#A69F91]">
                              {piece.inspiration} — {piece.fabric}
                            </p>
                          </div>
                          <span className="btn-glass-glow mt-5 inline-flex w-fit items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#C5A059]">
                            Ver ficha e orçamento
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </button>
                    </article>
                  </ScrollReveal>
                ))}
              </div>

              {/* VÍDEO ABAIXO DA SEÇÃO DOS TRAJES */}
              <ScrollReveal className="mt-14">
                <div className="glass-panel grid items-stretch overflow-hidden rounded-2xl lg:grid-cols-12">
                  <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5">
                    <p className="text-xs font-medium tracking-wider text-[#C5A059]">
                      Acervo em Movimento
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-[#F4F1EA] [text-wrap:balance]">
                      Caimento real, presença marcante em cada ocasião
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
                      Do altar aos bailes temáticos, cada traje ganha vida com acabamentos
                      internos exclusivos, botões selecionados e estrutura sob medida.
                    </p>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => openScheduler()}
                        className="btn-gold-glow inline-flex min-h-[44px] items-center gap-2 px-6 py-2.5 text-xs font-semibold cursor-pointer"
                      >
                        Agendar Prova no Ateliê
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="aspect-video overflow-hidden border-t border-white/10 bg-[#0B0B0C] lg:col-span-7 lg:aspect-auto lg:border-l lg:border-t-0">
                    <ResilientVideo
                      src={MEDIA_VIDEOS.belowSuits}
                      poster="/src/assets/images/lookbook_epoca_tematico_1797294836968.jpg"
                      alt="Desfile e apresentação em vídeo dos trajes da Séculos Alfaiataria"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>

          {/* 4. SEÇÃO DEDICADA: ORÇAMENTO VIA GOOGLE MEET PARA CRIAÇÃO DE PEÇAS AUTORAIS */}
          <section
            id="orcamento-meet"
            className="border-b border-white/10 scroll-mt-24"
          >
            <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
              <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
                <ScrollReveal className="lg:col-span-5">
                  <div className="glass-panel flex h-full flex-col justify-between overflow-hidden rounded-2xl">
                    <div className="aspect-[4/3] overflow-hidden border-b border-white/10 bg-[#0B0B0C]">
                      <ResilientVideo
                        src={MEDIA_VIDEOS.meetBespoke}
                        poster="/src/assets/images/atelier_experiencia_medidas_1797294838437.jpg"
                        alt="Cenas de costura artesanal e agulhas na criação de peças autorais"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="p-6 sm:p-8">
                      <p className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#C5A059]">
                        <Scissors className="h-3.5 w-3.5" />
                        Criação de Peças Autorais
                      </p>
                      <h2 className="mt-2 font-display text-3xl font-semibold text-[#F4F1EA] [text-wrap:balance]">
                        Orçamento via Google Meet para projetos sob encomenda
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
                        Seja um traje inspirado no cinema, um smoking exclusivo ou uma peça de
                        época, alinhamos referências, tecidos e valores diretamente com o
                        alfaiate em uma chamada privada pelo Google Meet.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <div className="flex flex-col justify-between lg:col-span-7">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {EXPERIENCE_STEPS.map((step, idx) => (
                      <ScrollReveal key={step.number} delay={idx * 0.06} className="h-full">
                        <div className="glass-panel h-full rounded-2xl p-6">
                          <div className="flex items-center justify-between gap-2 text-xs text-[#C5A059] tabular-nums">
                            <span className="font-semibold">{step.number}.</span>
                            <span className="text-[#A69F91]">{step.duration}</span>
                          </div>
                          <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F1EA]">
                            {step.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
                            {step.description}
                          </p>
                        </div>
                      </ScrollReveal>
                    ))}
                  </div>

                  <ScrollReveal delay={0.18} className="mt-6">
                    <div className="glass-panel flex flex-wrap items-center justify-between gap-4 rounded-2xl px-6 py-5">
                      <div>
                        <p className="text-sm font-medium text-[#F4F1EA]">
                          Prefere iniciar o pré-atendimento pelo WhatsApp?
                        </p>
                        <p className="text-xs text-[#A69F91]">
                          Informe o tipo de traje, ocasião e data do evento em 30 segundos.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openScheduler()}
                        className="btn-gold-glow inline-flex min-h-[44px] items-center gap-2 px-6 py-2.5 text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Iniciar Pré-Atendimento
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </ScrollReveal>
                </div>
              </div>

              {/* Live Google Meet Space Creator for Bespoke Quotes */}
              <ScrollReveal delay={0.1} className="mt-10">
                <GoogleMeetConsultation defaultSuitType={schedulerPreset.suitType} />
              </ScrollReveal>
            </div>
          </section>

          {/* 5. SEÇÃO DE AVALIAR NO GOOGLE & PROVA SOCIAL */}
          <section id="avaliacoes" className="border-b border-white/10">
            <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
              <ScrollReveal>
                <div className="glass-panel grid items-stretch overflow-hidden rounded-2xl lg:grid-cols-12">
                  <div className="aspect-video overflow-hidden border-b border-white/10 bg-[#0B0B0C] lg:col-span-6 lg:aspect-auto lg:border-b-0 lg:border-r">
                    <ResilientVideo
                      src={MEDIA_VIDEOS.googleReview}
                      poster="/src/assets/images/lookbook_autoral_moto_1797294837424.jpg"
                      alt="Avaliação 5 estrelas da Séculos Alfaiataria no Google"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#C5A059]">
                        Avaliar no Google · Prova Social
                      </p>
                      <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] [text-wrap:balance]">
                        Excelência reconhecida com 4,8 estrelas no Google
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
                        Já vestiu um traje Séculos? Sua avaliação ajuda outros noivos e clientes
                        de Curitiba a conhecerem o cuidado do nosso atendimento com hora marcada.
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-6 border-y border-white/10 py-4">
                        <div>
                          <div className="flex items-center gap-1.5 text-[#C5A059]">
                            <Star className="h-4 w-4 fill-[#C5A059]" />
                            <span className="font-display text-2xl font-semibold text-[#F4F1EA] tabular-nums">
                              {BRAND_INFO.googleRating}
                            </span>
                          </div>
                          <p className="text-xs text-[#A69F91] tabular-nums">
                            {BRAND_INFO.googleReviewCount} avaliações no Google
                          </p>
                        </div>
                        <div className="h-8 w-[1px] bg-white/10" aria-hidden="true" />
                        <div>
                          <p className="font-display text-2xl font-semibold text-[#F4F1EA] tabular-nums">
                            {BRAND_INFO.instagramFollowers}
                          </p>
                          <p className="text-xs text-[#A69F91]">Seguidores no Instagram</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={BRAND_INFO.googleReviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => soundEngine.playHoverTick()}
                        onClick={() => soundEngine.playSuccessFanfare()}
                        className="btn-gold-glow inline-flex min-h-[46px] items-center gap-2 px-7 py-3 text-sm font-semibold whitespace-nowrap shrink-0"
                      >
                        <Star className="h-4 w-4 fill-[#0B0B0C]" />
                        Avaliar no Google
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Horizontal Auto-Scrolling Google Reviews Strip (Side-by-Side) */}
              <div
                aria-label="Comentários reais de clientes no Google"
                className="relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
              >
                <div className="animate-reviews-marquee gap-6 py-2">
                  {[0, 1].map((dupIndex) => (
                    <div
                      key={dupIndex}
                      aria-hidden={dupIndex === 1}
                      className="flex gap-6 pr-6"
                    >
                      {CLIENT_REVIEWS.map((review) => (
                        <article
                          key={`${dupIndex}-${review.id}`}
                          className="glass-panel flex w-[310px] sm:w-[370px] shrink-0 flex-col justify-between rounded-2xl p-6 sm:p-7"
                        >
                          <div>
                            <div
                              aria-label={`${review.rating} de 5 estrelas`}
                              className="flex items-center gap-1 text-[#C5A059]"
                            >
                              {Array.from({ length: review.rating }).map(
                                (_, starIdx) => (
                                  <Star
                                    key={starIdx}
                                    className="h-3.5 w-3.5 fill-[#C5A059]"
                                  />
                                )
                              )}
                            </div>
                            <blockquote className="mt-4 text-sm leading-relaxed text-[#F4F1EA]/95 tracking-[0.01em]">
                              “{review.quote}”
                            </blockquote>
                          </div>

                          <div className="mt-6 border-t border-white/10 pt-4">
                            <p className="font-display text-xl font-semibold text-[#F4F1EA]">
                              {review.name}
                            </p>
                            <p className="mt-0.5 text-xs text-[#A69F91]">
                              {review.occasion} · {review.dateLabel}
                            </p>
                          </div>
                        </article>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 6. SEÇÃO DE LOCALIZAÇÃO & CONTATO */}
          <section id="localizacao" className="scroll-mt-24">
            <div className="mx-auto max-w-[1200px] px-6 py-20 lg:px-8">
              <div className="grid items-stretch gap-8 lg:grid-cols-12">
                <ScrollReveal className="lg:col-span-6">
                  <div className="glass-panel flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
                    <div>
                      <p className="text-xs font-medium tracking-wider text-[#C5A059]">
                        Visita ao Ateliê · Curitiba
                      </p>
                      <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA] [text-wrap:balance]">
                        Localização e Canais de Atendimento
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#A69F91]">
                        Atendimento presencial com hora marcada no Alto Boqueirão ou orçamento
                        inicial online via Google Meet.
                      </p>

                      <dl className="mt-8 space-y-5 border-t border-white/10 pt-6 text-sm">
                        <div className="flex items-start gap-3">
                          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                          <div>
                            <dt className="text-xs font-medium text-[#A69F91]">Endereço</dt>
                            <dd className="mt-0.5 text-[#F4F1EA]">
                              {BRAND_INFO.address}
                              <br />
                              {BRAND_INFO.cep} · {BRAND_INFO.venueNote}
                            </dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                          <div>
                            <dt className="text-xs font-medium text-[#A69F91]">
                              Horário de Atendimento
                            </dt>
                            <dd className="mt-0.5 text-[#F4F1EA]">{BRAND_INFO.hours}</dd>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                          <div>
                            <dt className="text-xs font-medium text-[#A69F91]">
                              Telefone / WhatsApp
                            </dt>
                            <dd className="mt-0.5 tabular-nums text-[#F4F1EA]">
                              {BRAND_INFO.phoneDisplay}
                            </dd>
                          </div>
                        </div>
                      </dl>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 text-xs font-medium">
                      <a
                        href={BRAND_INFO.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-glass-glow inline-flex items-center gap-1.5 px-4 py-2 text-[#F4F1EA]"
                      >
                        Instagram ({BRAND_INFO.instagramHandle})
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A059]" />
                      </a>
                      <a
                        href={BRAND_INFO.threadsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-glass-glow inline-flex items-center gap-1.5 px-4 py-2 text-[#F4F1EA]"
                      >
                        Threads
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A059]" />
                      </a>
                      <a
                        href={BRAND_INFO.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-glass-glow inline-flex items-center gap-1.5 px-4 py-2 text-[#F4F1EA]"
                      >
                        TikTok ({BRAND_INFO.tiktokHandle})
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#C5A059]" />
                      </a>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Localização com Vídeo da Rua R. Francisco Derosso, 5710 */}
                <ScrollReveal delay={0.08} className="lg:col-span-6">
                  <div className="glass-panel flex h-full flex-col justify-between overflow-hidden rounded-2xl">
                    <div className="aspect-video overflow-hidden border-b border-white/10 bg-[#0B0B0C]">
                      <ResilientVideo
                        src={MEDIA_VIDEOS.locationStreet}
                        poster={HERO_MEDIA.image}
                        alt="Localização na R. Francisco Derosso, 5710 — Glam Moda Festa, Alto Boqueirão, Curitiba"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <p className="text-xs font-medium tracking-wider text-[#C5A059]">
                          Como Chegar · Alto Boqueirão
                        </p>
                        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
                          Glam Moda Festa · R. Francisco Derosso, 5710
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
                          Integrado ao espaço Glam Moda Festa, em Curitiba – PR, com atendimento
                          reservado para provas, ajustes e escolha de tecidos.
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                        <a
                          href={BRAND_INFO.mapsExternalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-glass-glow inline-flex min-h-[46px] items-center gap-2 px-5 py-3 text-xs font-medium whitespace-nowrap shrink-0"
                        >
                          <MapPin className="h-4 w-4 text-[#C5A059]" />
                          Traçar Rota no Google Maps
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                        <button
                          type="button"
                          onClick={() => openScheduler()}
                          className="btn-gold-glow inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 px-6 py-3 text-sm font-semibold cursor-pointer whitespace-nowrap"
                        >
                          <MessageSquare className="h-4 w-4" />
                          Agendar Visita (WhatsApp)
                        </button>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>
        </main>

        {/* RODAPÉ COM LOGO OFICIAL */}
        <footer className="border-t border-white/10 bg-[#0B0B0C]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-10 text-xs text-[#A69F91] sm:flex-row sm:items-center lg:px-8">
            <div className="flex items-center gap-4">
              <ResilientImage
                src={BRAND_INFO.logoUrl}
                alt="Logo Séculos Alfaiataria"
                fallbackTitle="SA"
                className="h-12 w-12 rounded-xl border border-[#C5A059]/40 object-cover"
              />
              <div>
                <span className="font-display text-xl font-semibold text-[#F4F1EA]">
                  Séculos Alfaiataria
                </span>
                <p className="mt-0.5 text-xs text-[#A69F91]">
                  Men’s Club · R. Francisco Derosso, 5710 · Curitiba – PR
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <a href="#trajes" className="hover:text-[#F4F1EA] transition-colors">
                  Trajes
                </a>
                <a href="#lookbook" className="hover:text-[#F4F1EA] transition-colors">
                  Lookbook
                </a>
                <a href="#orcamento-meet" className="hover:text-[#F4F1EA] transition-colors">
                  Orçamento Meet
                </a>
                <a href="#avaliacoes" className="hover:text-[#F4F1EA] transition-colors">
                  Avaliar no Google
                </a>
                <a href="#localizacao" className="hover:text-[#F4F1EA] transition-colors">
                  Localização
                </a>
              </div>
              <p>© {new Date().getFullYear()} Séculos Alfaiataria. Atendimento com hora marcada.</p>
            </div>
          </div>
        </footer>
      </div>

      <FloatingStudioControls onOpenSchedule={() => openScheduler()} />

      {/* MODALS */}
      <QuoteSchedulerModal
        isOpen={schedulerOpen}
        onClose={() => setSchedulerOpen(false)}
        initialSuitType={schedulerPreset.suitType}
        initialInspiration={schedulerPreset.inspiration}
        onJumpToMeet={scrollToMeetSection}
      />

      <LookbookLightbox
        piece={activeLightboxPiece}
        onClose={() => setActiveLightboxPiece(null)}
        onScheduleWithPiece={handleScheduleFromPiece}
      />
    </div>
  );
}
