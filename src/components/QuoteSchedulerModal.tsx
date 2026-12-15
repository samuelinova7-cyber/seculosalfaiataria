import React, { useEffect, useState } from 'react';
import { X, MessageSquare, Check, Copy, Video, ArrowRight } from 'lucide-react';
import {
  BRAND_INFO,
  SUIT_TYPES,
  OCCASIONS,
  INSPIRATION_REFS,
} from '../data/atelierData';
import { soundEngine } from '../utils/soundEngine';

interface QuoteSchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSuitType?: string;
  initialInspiration?: string;
  onJumpToMeet: () => void;
}

export const QuoteSchedulerModal: React.FC<QuoteSchedulerModalProps> = ({
  isOpen,
  onClose,
  initialSuitType,
  initialInspiration,
  onJumpToMeet,
}) => {
  const [clientName, setClientName] = useState('');
  const [suitType, setSuitType] = useState(initialSuitType || SUIT_TYPES[0]);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [eventDate, setEventDate] = useState('');
  const [inspiration, setInspiration] = useState(
    initialInspiration || INSPIRATION_REFS[0]
  );
  const [modality, setModality] = useState<'Ateliê (Hora Marcada)' | 'Orçamento via Google Meet'>(
    'Ateliê (Hora Marcada)'
  );
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    if (initialSuitType) setSuitType(initialSuitType);
    if (initialInspiration) setInspiration(initialInspiration);
    setSubmittedHref(null);
    setFormError(null);
  }, [initialSuitType, initialInspiration, isOpen]);

  if (!isOpen) return null;

  const buildBriefingMessage = () => {
    return (
      `Olá, Séculos Alfaiataria! Gostaria de iniciar meu pré-atendimento com hora marcada.\n\n` +
      `• Nome: ${clientName.trim()}\n` +
      `• Tipo de traje: ${suitType}\n` +
      `• Ocasião: ${occasion}\n` +
      `• Data do evento: ${eventDate || 'Ainda a definir'}\n` +
      `• Referência estética: ${inspiration}\n` +
      `• Formato preferido: ${modality}` +
      (notes.trim() ? `\n• Observações: ${notes.trim()}` : '')
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (clientName.trim().length < 2) {
      soundEngine.playClickConfirm();
      setFormError('Por favor, informe seu nome para prepararmos o pré-atendimento.');
      return;
    }
    setFormError(null);
    const message = buildBriefingMessage();
    const href = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    soundEngine.playSuccessFanfare();
    setSubmittedHref(href);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefingMessage());
      soundEngine.playClickConfirm();
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2500);
    } catch {
      setCopiedMsg(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheduler-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm overflow-y-auto"
    >
      <div className="glass-panel relative my-8 w-full max-w-2xl rounded-2xl p-6 sm:p-8 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar janela de agendamento"
          className="btn-glass-glow absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="pr-12">
          <p className="text-xs font-medium tracking-wider text-[#C5A059]">
            Atendimento Exclusivo · Curitiba
          </p>
          <h2
            id="scheduler-modal-title"
            className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#F4F1EA]"
          >
            Pré-Atendimento & Agendamento
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#A69F91]">
            Preencha os detalhes do traje e da ocasião para agilizar seu horário no ateliê ou
            sua chamada de orçamento no Google Meet.
          </p>
        </div>

        {!submittedHref ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sched-name"
                  className="block text-xs font-medium text-[#A69F91] mb-1.5"
                >
                  Seu nome completo *
                </label>
                <input
                  id="sched-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Ex.: Lucas Ferreira"
                  className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#0B0B0C]/70 px-3.5 text-sm text-[#F4F1EA] placeholder:text-[#A69F91]/50 focus:border-[#C5A059] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="sched-date"
                  className="block text-xs font-medium text-[#A69F91] mb-1.5"
                >
                  Data do evento
                </label>
                <input
                  id="sched-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#0B0B0C]/70 px-3.5 text-sm text-[#F4F1EA] tabular-nums focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sched-suit"
                  className="block text-xs font-medium text-[#A69F91] mb-1.5"
                >
                  Tipo de traje
                </label>
                <select
                  id="sched-suit"
                  value={suitType}
                  onChange={(e) => setSuitType(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#0B0B0C]/70 px-3.5 text-sm text-[#F4F1EA] focus:border-[#C5A059] focus:outline-none"
                >
                  {SUIT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="sched-occasion"
                  className="block text-xs font-medium text-[#A69F91] mb-1.5"
                >
                  Ocasião
                </label>
                <select
                  id="sched-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#0B0B0C]/70 px-3.5 text-sm text-[#F4F1EA] focus:border-[#C5A059] focus:outline-none"
                >
                  {OCCASIONS.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sched-ref"
                  className="block text-xs font-medium text-[#A69F91] mb-1.5"
                >
                  Linha estética / referência
                </label>
                <select
                  id="sched-ref"
                  value={inspiration}
                  onChange={(e) => setInspiration(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#0B0B0C]/70 px-3.5 text-sm text-[#F4F1EA] focus:border-[#C5A059] focus:outline-none"
                >
                  {INSPIRATION_REFS.map((ref) => (
                    <option key={ref} value={ref}>
                      {ref}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#A69F91] mb-1.5">
                  Preferência de atendimento
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    ['Ateliê (Hora Marcada)', 'Orçamento via Google Meet'] as const
                  ).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setModality(mode)}
                      className={`min-h-[44px] px-3 text-xs font-medium cursor-pointer ${
                        modality === mode
                          ? 'btn-gold-glow font-semibold'
                          : 'btn-glass-glow'
                      }`}
                    >
                      {mode === 'Ateliê (Hora Marcada)'
                        ? 'Presencial'
                        : 'Google Meet'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="sched-notes"
                className="block text-xs font-medium text-[#A69F91] mb-1.5"
              >
                Detalhes adicionais (opcional)
              </label>
              <textarea
                id="sched-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Cores desejadas, tecido, temática ou ajustes..."
                className="w-full rounded-xl border border-white/15 bg-[#0B0B0C]/70 p-3 text-sm text-[#F4F1EA] placeholder:text-[#A69F91]/50 focus:border-[#C5A059] focus:outline-none"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-[#C5A059]">
                {formError}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onJumpToMeet();
                }}
                className="btn-glass-glow inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#C5A059] cursor-pointer"
              >
                <Video className="h-3.5 w-3.5" />
                Ou gerar sala Google Meet
              </button>

              <button
                type="submit"
                className="btn-gold-glow inline-flex min-h-[44px] items-center gap-2 px-6 py-2.5 text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                Preparar Briefing para WhatsApp
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        ) : (
          <div className="glass-panel-inner mt-6 space-y-5 rounded-xl border-[#C5A059]/40 p-5">
            <div>
              <p className="text-xs font-medium text-[#C5A059]">
                Pré-atendimento preparado com sucesso
              </p>
              <p className="mt-1 text-sm text-[#F4F1EA]">
                Revise sua mensagem abaixo e envie diretamente para o WhatsApp oficial da
                Séculos Alfaiataria ({BRAND_INFO.phoneDisplay}).
              </p>
            </div>

            <pre className="whitespace-pre-wrap rounded-xl border border-white/10 bg-[#141416]/70 p-4 font-sans text-xs leading-relaxed text-[#A69F91]">
              {buildBriefingMessage()}
            </pre>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSubmittedHref(null)}
                  className="btn-glass-glow px-4 py-2 text-xs font-medium cursor-pointer"
                >
                  Editar dados
                </button>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="btn-glass-glow inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 text-xs font-medium cursor-pointer"
                >
                  {copiedMsg ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C5A059]" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar Mensagem
                    </>
                  )}
                </button>
              </div>

              <a
                href={submittedHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-glow inline-flex min-h-[44px] items-center gap-2 px-6 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <MessageSquare className="h-4 w-4" />
                Enviar no WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
