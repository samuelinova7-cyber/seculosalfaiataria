import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import { LookbookPiece } from '../data/atelierData';
import { ResilientImage } from './ResilientImage';

interface LookbookLightboxProps {
  piece: LookbookPiece | null;
  onClose: () => void;
  onScheduleWithPiece: (piece: LookbookPiece) => void;
}

export const LookbookLightbox: React.FC<LookbookLightboxProps> = ({
  piece,
  onClose,
  onScheduleWithPiece,
}) => {
  if (!piece) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-piece-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm overflow-y-auto"
    >
      <div className="glass-panel relative my-8 grid w-full max-w-4xl overflow-hidden rounded-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar detalhes da peça"
          className="btn-glass-glow absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[3/4] w-full bg-[#0B0B0C]">
          <ResilientImage
            src={piece.image}
            alt={piece.imageAlt}
            fallbackTitle={piece.title}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-[#C5A059]">
              {piece.category} · {piece.cutStyle}
            </p>
            <h3
              id="lightbox-piece-title"
              className="mt-2 font-display text-3xl font-semibold text-[#F4F1EA]"
            >
              {piece.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-[#A69F91] tracking-[0.01em]">
              {piece.description}
            </p>

            <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#A69F91]">Referência</dt>
                <dd className="text-right font-medium text-[#F4F1EA]">
                  {piece.inspiration}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#A69F91]">Tecido</dt>
                <dd className="text-right font-medium text-[#F4F1EA]">
                  {piece.fabric}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#A69F91]">Modelagem</dt>
                <dd className="text-right font-medium text-[#F4F1EA]">
                  Sob medida exclusiva
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => onScheduleWithPiece(piece)}
              className="btn-gold-glow inline-flex min-h-[44px] w-full items-center justify-center gap-2 px-6 py-3 text-sm font-semibold cursor-pointer"
            >
              Solicitar Orçamento Neste Estilo
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
