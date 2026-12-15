import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Video,
  Copy,
  Check,
  ExternalLink,
  LogOut,
  AlertCircle,
  Loader2,
  MessageSquare,
} from 'lucide-react';
import {
  initAuth,
  googleSignIn,
  logout,
  createGoogleMeetSpace,
  MeetSpaceResponse,
} from '../services/meetAuth';
import {
  BRAND_INFO,
  SUIT_TYPES,
  OCCASIONS,
} from '../data/atelierData';
import { soundEngine } from '../utils/soundEngine';

interface GoogleMeetConsultationProps {
  defaultSuitType?: string;
}

export const GoogleMeetConsultation: React.FC<GoogleMeetConsultationProps> = ({
  defaultSuitType,
}) => {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(true);
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [suitType, setSuitType] = useState(defaultSuitType || SUIT_TYPES[0]);
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [eventDate, setEventDate] = useState('');

  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [isCreatingSpace, setIsCreatingSpace] = useState(false);
  const [meetError, setMeetError] = useState<string | null>(null);
  const [createdSpace, setCreatedSpace] = useState<MeetSpaceResponse | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (defaultSuitType) {
      setSuitType(defaultSuitType);
    }
  }, [defaultSuitType]);

  useEffect(() => {
    const unsubscribe = initAuth(
      (signedInUser, accessToken) => {
        setUser(signedInUser);
        setToken(accessToken);
        setNeedsAuth(false);
        setIsCheckingAuth(false);
      },
      () => {
        setUser(null);
        setToken(null);
        setNeedsAuth(true);
        setIsCheckingAuth(false);
      }
    );
    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    soundEngine.playClickConfirm();
    setIsLoggingIn(true);
    setAuthNotice(null);
    setMeetError(null);
    try {
      const result = await googleSignIn();
      if (result) {
        setToken(result.accessToken);
        setUser(result.user);
        setNeedsAuth(false);
        soundEngine.playSuccessFanfare();
      }
    } catch {
      setAuthNotice(
        'O login com o Google foi cancelado ou bloqueado. Permita pop-ups para conectar sua conta ao Google Meet.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    soundEngine.playClickConfirm();
    await logout();
    setCreatedSpace(null);
    setMeetError(null);
    setToken(null);
    setUser(null);
    setNeedsAuth(true);
  };

  const handleConfirmCreateSpace = async () => {
    if (!token) {
      setNeedsAuth(true);
      setShowConfirmDialog(false);
      return;
    }

    setShowConfirmDialog(false);
    setIsCreatingSpace(true);
    setMeetError(null);

    try {
      const space = await createGoogleMeetSpace(token);
      setCreatedSpace(space);
      soundEngine.playSuccessFanfare();
    } catch (err) {
      const status = (err as Error & { status?: number }).status;
      if (status === 401 || status === 403) {
        setNeedsAuth(true);
        setToken(null);
        setAuthNotice(
          'Sua autorização do Google Meet expirou. Entre novamente para criar a sala de orçamento.'
        );
      } else {
        setMeetError(
          err instanceof Error
            ? err.message
            : 'Erro ao criar a sala no Google Meet. Tente novamente.'
        );
      }
    } finally {
      setIsCreatingSpace(false);
    }
  };

  const handleCopyUri = async () => {
    if (!createdSpace?.meetingUri) return;
    try {
      await navigator.clipboard.writeText(createdSpace.meetingUri);
      soundEngine.playClickConfirm();
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const whatsappWithMeetHref = createdSpace
    ? `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
        `Olá, Séculos Alfaiataria! Acabei de gerar uma sala no Google Meet para meu orçamento online.\n\n` +
          `• Traje: ${suitType}\n` +
          `• Ocasião: ${occasion}\n` +
          `• Data prevista: ${eventDate || 'A definir'}\n` +
          `• Link da sala Google Meet: ${createdSpace.meetingUri}`
      )}`
    : '#';

  return (
    <div className="glass-panel rounded-2xl p-6 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="text-xs font-medium tracking-wider text-[#C5A059]">
            Atendimento Remoto Oficial
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F4F1EA]">
            Orçamento Online via Google Meet
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
            Nossos orçamentos e alinhamentos iniciais de tecidos, modelagem e referências são
            realizados por videochamada no Google Meet.
          </p>
        </div>

        {!needsAuth && user && (
          <div className="flex items-center gap-3 text-xs text-[#A69F91]">
            <span className="truncate max-w-[200px]" title={user.email || undefined}>
              {user.displayName || user.email}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="btn-glass-glow inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sair
            </button>
          </div>
        )}
      </div>

      {/* State 1: Checking Auth */}
      {isCheckingAuth && (
        <div className="flex items-center gap-3 py-10 text-sm text-[#A69F91]">
          <Loader2 className="h-4 w-4 animate-spin text-[#C5A059]" />
          <span>Verificando conexão com sua conta Google...</span>
        </div>
      )}

      {/* State 2: Signed-Out Connect Card (No fake Meet rooms) */}
      {!isCheckingAuth && needsAuth && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_auto] lg:items-center">
          <div className="space-y-3">
            <p className="text-sm leading-relaxed text-[#F4F1EA]">
              Conecte sua conta Google para criar imediatamente uma sala exclusiva do{' '}
              <strong className="font-semibold text-[#C5A059]">Google Meet</strong> e enviar o
              link da reunião junto com o briefing do seu traje para a equipe da Séculos Alfaiataria.
            </p>
            <p className="text-xs text-[#A69F91]">
              Serviço utilizado: Google Meet API (criação de sala privada mediante sua permissão).
            </p>
            {authNotice && (
              <div
                role="alert"
                className="glass-panel-inner flex items-start gap-2 rounded-xl border-[#C5A059]/40 p-3 text-xs text-[#F4F1EA]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A059]" />
                <span>{authNotice}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col items-start lg:items-end gap-2">
            <button
              type="button"
              onClick={handleLogin}
              disabled={isLoggingIn}
              className="gsi-material-button"
            >
              <div className="gsi-material-button-state" />
              <div className="gsi-material-button-content-wrapper">
                <div className="gsi-material-button-icon">
                  <svg
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 48 48"
                    style={{ display: 'block', width: '18px', height: '18px' }}
                  >
                    <path
                      fill="#EA4335"
                      d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                    />
                    <path
                      fill="#34A853"
                      d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                    />
                    <path fill="none" d="M0 0h48v48H0z" />
                  </svg>
                </div>
                <span className="gsi-material-button-contents">
                  {isLoggingIn ? 'Conectando...' : 'Sign in with Google'}
                </span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* State 3: Authenticated Workspace */}
      {!isCheckingAuth && !needsAuth && (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="meet-suit-type"
                className="block text-xs font-medium text-[#A69F91] mb-1.5"
              >
                Tipo de traje
              </label>
              <select
                id="meet-suit-type"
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
                htmlFor="meet-occasion"
                className="block text-xs font-medium text-[#A69F91] mb-1.5"
              >
                Ocasião
              </label>
              <select
                id="meet-occasion"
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

            <div>
              <label
                htmlFor="meet-event-date"
                className="block text-xs font-medium text-[#A69F91] mb-1.5"
              >
                Data do evento
              </label>
              <input
                id="meet-event-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-white/15 bg-[#0B0B0C]/70 px-3.5 text-sm text-[#F4F1EA] tabular-nums focus:border-[#C5A059] focus:outline-none"
              />
            </div>
          </div>

          {meetError && (
            <div
              role="alert"
              className="glass-panel-inner flex items-start gap-2 rounded-xl border-red-400/40 p-3 text-xs text-[#F4F1EA]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span>{meetError}</span>
            </div>
          )}

          {!createdSpace ? (
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <p className="text-xs text-[#A69F91]">
                Ao confirmar, criaremos uma sala real no seu Google Meet para a sessão de orçamento.
              </p>
              <button
                type="button"
                onClick={() => setShowConfirmDialog(true)}
                disabled={isCreatingSpace}
                className="btn-gold-glow inline-flex min-h-[44px] items-center gap-2 px-6 py-2.5 text-sm font-semibold disabled:opacity-60 cursor-pointer whitespace-nowrap shrink-0"
              >
                {isCreatingSpace ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Criando sala...
                  </>
                ) : (
                  <>
                    <Video className="h-4 w-4" />
                    Gerar Sala no Google Meet
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="glass-panel-inner rounded-xl border-[#C5A059]/40 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#C5A059]">
                    Sala Google Meet pronta para o orçamento
                  </p>
                  <p className="mt-1 font-mono text-sm text-[#F4F1EA] break-all">
                    {createdSpace.meetingUri}
                  </p>
                  {createdSpace.meetingCode && (
                    <p className="mt-0.5 text-xs text-[#A69F91] tabular-nums">
                      Código da reunião: {createdSpace.meetingCode}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyUri}
                    className="btn-glass-glow inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 text-xs font-medium cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#C5A059]" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copiar Link
                      </>
                    )}
                  </button>

                  <a
                    href={createdSpace.meetingUri}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass-glow inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#C5A059] whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Abrir Sala
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setShowConfirmDialog(true)}
                  className="btn-glass-glow px-4 py-2 text-xs font-medium cursor-pointer"
                >
                  Criar nova sala
                </button>

                <a
                  href={whatsappWithMeetHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-glow inline-flex min-h-[44px] items-center gap-2 px-6 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="h-4 w-4" />
                  Enviar Link + Briefing no WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Explicit Confirmation Dialog before mutating Google Meet Space API */}
      {showConfirmDialog && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="meet-confirm-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div className="glass-panel w-full max-w-md rounded-2xl p-6 shadow-2xl">
            <h4
              id="meet-confirm-title"
              className="font-display text-2xl font-semibold text-[#F4F1EA]"
            >
              Confirmar criação no Google Meet
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-[#A69F91]">
              Isso criará uma nova sala de videochamada na sua conta Google ({user?.email}) para a
              reunião de orçamento de <strong className="text-[#F4F1EA]">{suitType}</strong> (
              {occasion}). Deseja prosseguir?
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmDialog(false)}
                className="btn-glass-glow min-h-[40px] px-5 py-2 text-xs font-medium cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleConfirmCreateSpace}
                className="btn-gold-glow min-h-[40px] px-5 py-2 text-xs font-semibold cursor-pointer"
              >
                Confirmar e Criar Sala
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
