import { useState } from 'react';
import { FLASHCARDS, KEY_FIGURES } from '../data/studyData';
import { BackButton } from './PolarisIllustrations';

export function QuickReviewView({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<'cards' | 'cifras'>('cards');
  const [fcIdx, setFcIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = FLASHCARDS[fcIdx];

  const move = (d: number) => {
    setFlipped(false);
    setFcIdx((fcIdx + d + FLASHCARDS.length) % FLASHCARDS.length);
  };

  return (
    <div>
      <BackButton title="Repaso rápido" onBack={onBack} />

      <div className="inline-flex bg-[#e6e6e6] p-0.5 rounded-[8px] mb-3">
        <button
          type="button"
          onClick={() => setTab('cards')}
          className={`border-0 px-3 py-1.5 text-[12px] rounded-[6px] cursor-pointer ${
            tab === 'cards' ? 'bg-white text-[#303030] font-semibold shadow-xs' : 'bg-transparent text-[#616161] font-medium'
          }`}
        >
          Tarjetas ({FLASHCARDS.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('cifras')}
          className={`border-0 px-3 py-1.5 text-[12px] rounded-[6px] cursor-pointer ${
            tab === 'cifras' ? 'bg-white text-[#303030] font-semibold shadow-xs' : 'bg-transparent text-[#616161] font-medium'
          }`}
        >
          Cifras y alertas
        </button>
      </div>

      {tab === 'cards' ? (
        <div>
          <div
            role="button"
            tabIndex={0}
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setFlipped((f) => !f);
            }}
            className="propiendo-card px-4 py-6 min-h-[210px] flex flex-col justify-center text-center cursor-pointer"
          >
            <div className="text-[11.5px] font-semibold text-[#616161] mb-2">{card.unit}</div>
            <div className="text-[15.5px] leading-[22px] font-semibold text-[#303030]">{card.q}</div>
            {flipped ? (
              <div className="mt-2.5 text-[13.5px] leading-[20px] text-[#4a4a4a]">{card.a}</div>
            ) : (
              <div className="mt-3.5 text-[11.5px] text-[#8a8a8a]">Tocá la tarjeta para ver la respuesta</div>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 mt-2.5">
            <button
              type="button"
              onClick={() => move(-1)}
              className="Polaris-Button Polaris-Button--pressable Polaris-Button--variantSecondary Polaris-Button--sizeMedium Polaris-Button--textAlignCenter"
            >
              <span className="Polaris-Text--root Polaris-Text--bodySm Polaris-Text--medium">← Anterior</span>
            </button>
            <span className="text-[12px] text-[#616161] tabular-nums">
              {fcIdx + 1} / {FLASHCARDS.length}
            </span>
            <button
              type="button"
              onClick={() => move(1)}
              className="Polaris-Button Polaris-Button--pressable Polaris-Button--variantSecondary Polaris-Button--sizeMedium Polaris-Button--textAlignCenter"
            >
              <span className="Polaris-Text--root Polaris-Text--bodySm Polaris-Text--medium">Siguiente →</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="propiendo-card">
            <div className="px-4 pt-4 pb-2">
              <h3 className="m-0 text-[13.5px] font-semibold text-[#303030]">Cifras clave de examen</h3>
            </div>
            {KEY_FIGURES.map(([k, v]) => (
              <div key={k} className="px-4 py-2.5 border-b border-[#f1f1f1] last:border-b-0 flex justify-between gap-3 text-[12.5px]">
                <span className="text-[#616161]">{k}</span>
                <span className="text-[#303030] font-semibold text-right tabular-nums">{v}</span>
              </div>
            ))}
          </div>

          <div className="propiendo-card p-4 summary-body text-[13px] leading-[1.5]">
            <h3>Ojo: erratas del apunte original</h3>
            <ul>
              <li>
                <strong>Pág. 13 (Lógica sanitarista):</strong> Dice "hay que condenar" por error; la sanitarista acompaña (la que condena es la punitiva).
              </li>
              <li>
                <strong>Pág. 37:</strong> Dice "tónico-crónicas"; es <strong>tónico-clónicas</strong>.
              </li>
              <li>
                <strong>Pág. 57:</strong> Dice "trastorno de reminiscencia"; es <strong>Terapia de Reminiscencia (TR)</strong>.
              </li>
              <li>
                <strong>Pág. 63–65:</strong> "Ecoloria" = <strong>Ecolalia</strong>; "refecto" = <strong>defecto</strong>; "receptores B2" = <strong>D2</strong>.
              </li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
