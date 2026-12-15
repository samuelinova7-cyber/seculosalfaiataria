import React, { useEffect, useState } from 'react';
import {
  MessageSquare,
  Star,
  Volume2,
  VolumeX,
  X,
  CalendarClock,
  ArrowUpRight,
} from 'lucide-react';
import { BRAND_INFO } from '../data/atelierData';
import { soundEngine } from '../utils/soundEngine';

interface FloatingStudioControlsProps {
  onOpenSchedule: () => void;
}

type NotificationKind = 'review' | 'booking';

export const FloatingStudioControls: React.FC<FloatingStudioControlsProps> = ({
  onOpenSchedule,
}) => {
  const [soundOn, setSoundOn] = useState(true);
  const [notifVisible, setNotifVisible] = useState(false);
  const [notifDismissed, setNotifDismissed] = useState(false);
  const [activeKind, setActiveKind] = useState<NotificationKind>('booking');

  // Show gentle non-blocking notifications after 10s dwell, alternating review & visit scheduling
  useEffect(() => {
    if (notifDismissed) return;

    const initialTimer = window.setTimeout(() => {
      setNotifVisible(true);
      soundEngine.playNotifyChime();
    }, 10000);

    const cycleTimer = window.setInterval(() => {
      setActiveKind((prev) => (prev === 'booking' ? 'review' : 'booking'));
      soundEngine.playNotifyChime();
    }, 14000);

    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(cycleTimer);
    };
  }, [notifDismissed]);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
  };

  return (
    <>
      {/* Gentle bottom-left notification card for Avaliação & Agendamento (desktop/tablet) */}
      {notifVisible && !notifDismissed && (
        <aside
          aria-live="polite"
          aria-label="Lembretes de agendamento e avaliação"
          className="glass-panel fixed bottom-5 left-5 z-40 hidden w-80 rounded-2xl p-4 shadow-2xl sm:block"
        >
          <button
            type="button"
            onClick={() => {
              soundEngine.playClickConfirm();
              setNotifDismissed(true);
            }}
            aria-label="Fechar notificação"
            className="btn-glass-glow absolute right-3 top-3 inline-flex h-7 w-7 items-center justify-center cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>

          {activeKind === 'booking' ? (
            <div className="pr-7">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C5A059]">
                <CalendarClock className="h-3.5 w-3.5" />
                <span>Agendamento com Hora Marcada</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F4F1EA]">
                Reserve seu horário exclusivo em Curitiba ou peça orçamento via Google Meet.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playSuccessFanfare();
                    onOpenSchedule();
                  }}
                  className="btn-gold-glow inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Marcar Visita
                </button>
              </div>
            </div>
          ) : (
            <div className="pr-7">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C5A059]">
                <Star className="h-3.5 w-3.5 fill-[#C5A059]" />
                <span>Avaliação no Google · 4,8 ★</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#F4F1EA]">
                Já fez seu traje na Séculos Alfaiataria? Compartilhe sua experiência com outros
                noivos.
              </p>
              <div className="mt-3 flex items-center gap-2">
                <a
                  href={BRAND_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEngine.playSuccessFanfare()}
                  className="btn-gold-glow inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold"
                >
                  Avaliar no Google
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          )}
        </aside>
      )}

      {/* Bottom-right floating WhatsApp CTA + Sound Toggle */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 sm:bottom-5 sm:right-5">
        <button
          type="button"
          onClick={handleToggleSound}
          aria-label={soundOn ? 'Silenciar efeitos sonoros' : 'Ativar efeitos sonoros'}
          title={soundOn ? 'Som ativado' : 'Som silenciado'}
          className="btn-glass-glow inline-flex h-11 w-11 items-center justify-center cursor-pointer"
        >
          {soundOn ? (
            <Volume2 className="h-4 w-4 text-[#C5A059]" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#A69F91]" />
          )}
        </button>

        <button
          type="button"
          onClick={() => {
            soundEngine.playSuccessFanfare();
            onOpenSchedule();
          }}
          className="btn-gold-glow inline-flex h-11 items-center gap-2 px-5 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
        >
          <MessageSquare className="h-4 w-4" />
          <span>WhatsApp · Visita</span>
        </button>
      </div>
    </>
  );
};
