import { useState } from 'react';
import { QUIZ_DATA } from '../data/studyData';
import { BackButton } from './PolarisIllustrations';

export function QuizView({ onBack }: { onBack: () => void }) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const reset = () => {
    setIdx(0);
    setAnswers({});
  };

  if (idx >= QUIZ_DATA.length) {
    const okCount = QUIZ_DATA.filter((q, i) => answers[i] === q.ans).length;
    const pct = Math.round((okCount / QUIZ_DATA.length) * 100);
    return (
      <div>
        <BackButton title="Multiple Choice" onBack={onBack} />
        <div className="propiendo-card p-4">
          <h2 className="m-0 mb-1.5 text-[16px] font-semibold text-[#303030]">
            Resultado: {okCount} / {QUIZ_DATA.length} ({pct}%)
          </h2>
          <p className="propiendo-page-subtitle mb-4">
            {pct >= 70 ? '¡Muy bien preparada para el parcial!' : 'Conviene repasar los temas donde fallaste.'}
          </p>
          <button
            type="button"
            className="Polaris-Button Polaris-Button--pressable Polaris-Button--variantPrimary Polaris-Button--sizeMedium Polaris-Button--textAlignCenter"
            onClick={reset}
          >
            <span className="Polaris-Text--root Polaris-Text--bodySm Polaris-Text--semibold">Volver a intentar</span>
          </button>
        </div>
      </div>
    );
  }

  const item = QUIZ_DATA[idx];
  const chosen = answers[idx];
  const hasAnswered = chosen !== undefined;

  return (
    <div>
      <BackButton title="Multiple Choice" onBack={onBack} />
      <div className="propiendo-card p-4">
        <div className="flex items-center justify-between text-[12px] text-[#616161] mb-2.5 tabular-nums">
          <span>
            Pregunta {idx + 1} de {QUIZ_DATA.length}
          </span>
          <button
            type="button"
            onClick={reset}
            className="border-0 bg-transparent p-0 text-[12px] text-[#616161] hover:text-[#303030] cursor-pointer"
          >
            Reiniciar
          </button>
        </div>

        <h2 className="m-0 mb-3.5 text-[15px] leading-[21px] font-semibold text-[#303030]">{item.q}</h2>

        <div className="flex flex-col gap-2">
          {item.opts.map((opt, oi) => {
            let cls = 'bg-white border-[#dcdcdc] text-[#303030] hover:bg-[#fafafa]';
            if (hasAnswered) {
              if (oi === item.ans) cls = 'bg-[#f2f8f3] border-[#4a8254] text-[#1d4425] font-[550]';
              else if (oi === chosen) cls = 'bg-[#fdf3f4] border-[#c70a24] text-[#7c0a19]';
            }
            return (
              <button
                key={oi}
                type="button"
                disabled={hasAnswered}
                onClick={() => setAnswers((prev) => ({ ...prev, [idx]: oi }))}
                className={`w-full text-left px-3 py-2.5 rounded-[8px] border text-[13px] leading-[18px] cursor-pointer transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {hasAnswered && (
          <div className="mt-2.5 px-3 py-2.5 bg-[#f7f7f7] rounded-[8px] text-[12.5px] leading-[1.45] text-[#4a4a4a]">
            {item.exp}
          </div>
        )}

        <div className="flex items-center justify-between gap-2 mt-3.5">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => setIdx((i) => Math.max(0, i - 1))}
            className="Polaris-Button Polaris-Button--pressable Polaris-Button--variantSecondary Polaris-Button--sizeMedium Polaris-Button--textAlignCenter disabled:opacity-45"
          >
            <span className="Polaris-Text--root Polaris-Text--bodySm Polaris-Text--medium">← Anterior</span>
          </button>
          <button
            type="button"
            onClick={() => setIdx((i) => i + 1)}
            className="Polaris-Button Polaris-Button--pressable Polaris-Button--variantPrimary Polaris-Button--sizeMedium Polaris-Button--textAlignCenter"
          >
            <span className="Polaris-Text--root Polaris-Text--bodySm Polaris-Text--semibold">
              {idx === QUIZ_DATA.length - 1 ? 'Ver puntaje' : 'Siguiente →'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
