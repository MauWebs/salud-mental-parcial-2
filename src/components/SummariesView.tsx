import { useState } from 'react';
import { SUMMARIES } from '../data/studyData';
import { BackButton } from './PolarisIllustrations';

export function SummariesView({ onBack }: { onBack: () => void }) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  if (selectedIdx === null) {
    return (
      <div>
        <BackButton title="Resúmenes" onBack={onBack} />
        <div className="propiendo-card">
          {SUMMARIES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => {
                setSelectedIdx(i);
                window.scrollTo({ top: 0 });
              }}
              className="border-0 border-b border-[#f1f1f1] last:border-b-0 bg-white hover:bg-[#fafafa] w-full px-4 py-3 flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
            >
              <div className="min-w-0">
                <div className="text-[13px] font-[550] text-[#303030]">{s.title}</div>
                <div className="text-[11.5px] text-[#616161] truncate">{s.sub}</div>
              </div>
              <svg viewBox="0 0 20 20" className="w-4 h-4 fill-[#8a8a8a] shrink-0">
                <path
                  fillRule="evenodd"
                  d="M7.72 14.53a.75.75 0 0 1 0-1.06l3.47-3.47-3.47-3.47a.75.75 0 0 1 1.06-1.06l4 4a.75.75 0 0 1 0 1.06l-4 4a.75.75 0 0 1-1.06 0Z"
                />
              </svg>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const current = SUMMARIES[selectedIdx];

  return (
    <div>
      <BackButton title={current.title} onBack={() => setSelectedIdx(null)} />
      <div className="propiendo-card p-4 summary-body text-[13px] leading-[1.58] text-[#303030]">
        {current.blocks.map((b) => (
          <div key={b.heading} className="mb-3 last:mb-0">
            <h3>{b.heading}</h3>
            {b.paragraphs?.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
            {b.bullets && (
              <ul>
                {b.bullets.map((li, idx) => (
                  <li key={idx}>{li}</li>
                ))}
              </ul>
            )}
            {b.note && (
              <div className="bg-[#f7f7f7] border-l-[3px] border-[#303030] px-2.5 py-2 rounded-r-[8px] text-[12px] text-[#4a4a4a] my-2">
                {b.note}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-between gap-2 mt-3">
        <button
          type="button"
          className="Polaris-Button Polaris-Button--pressable Polaris-Button--variantSecondary Polaris-Button--sizeMedium Polaris-Button--textAlignCenter"
          onClick={() => {
            setSelectedIdx((selectedIdx - 1 + SUMMARIES.length) % SUMMARIES.length);
            window.scrollTo({ top: 0 });
          }}
        >
          <span className="Polaris-Text--root Polaris-Text--bodySm Polaris-Text--medium">← Anterior</span>
        </button>
        <button
          type="button"
          className="Polaris-Button Polaris-Button--pressable Polaris-Button--variantSecondary Polaris-Button--sizeMedium Polaris-Button--textAlignCenter"
          onClick={() => {
            setSelectedIdx((selectedIdx + 1) % SUMMARIES.length);
            window.scrollTo({ top: 0 });
          }}
        >
          <span className="Polaris-Text--root Polaris-Text--bodySm Polaris-Text--medium">Siguiente →</span>
        </button>
      </div>
    </div>
  );
}
