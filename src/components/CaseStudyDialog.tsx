import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import type { CaseStudy } from '../data/portfolioData';

type Props = {
  study: CaseStudy | null;
  initialProofIdx: number;
  onClose: () => void;
};

export function CaseStudyDialog({ study, initialProofIdx, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [proofIdx, setProofIdx] = useState(initialProofIdx);

  useEffect(() => {
    setProofIdx(initialProofIdx);
  }, [study, initialProofIdx]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (study && !dialog.open) {
      dialog.showModal();
    } else if (!study && dialog.open) {
      dialog.close();
    }
  }, [study]);

  // Light-dismiss fallback for browsers without native <dialog closedby="any">
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const currentProof = study ? study.proofs[proofIdx] ?? study.proofs[0] : null;

  return (
    <dialog
      ref={ref}
      className="ps-dialog"
      aria-labelledby="case-dialog-title"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {study && currentProof && (
        <>
          <div className="dialog-head">
            <div>
              <h2 id="case-dialog-title" className="dialog-title">
                {study.title}
              </h2>
              <small style={{ color: '#ffd700', fontWeight: 800 }}>
                {study.channelLabel} · {study.location}
                {study.period ? ` · ${study.period}` : ''}
              </small>
            </div>
            <form method="dialog">
              <button type="submit" className="dialog-close" aria-label="Close case study dialog">
                <X size={20} strokeWidth={2.8} />
              </button>
            </form>
          </div>

          <div className="dialog-body">
            <div className="dialog-proof-stage">
              <img
                src={currentProof.full.src}
                width={currentProof.full.width}
                height={currentProof.full.height}
                alt={`${study.title} — ${currentProof.label}`}
              />
            </div>

            {study.proofs.length > 1 && (
              <div className="dialog-proof-switcher" role="group" aria-label="Campaign phase proofs">
                {study.proofs.map((proof, idx) => (
                  <button
                    key={proof.label}
                    type="button"
                    className="tab-btn"
                    aria-selected={idx === proofIdx}
                    style={
                      idx === proofIdx
                        ? {
                            background: '#111',
                            color: '#ffd700',
                            boxShadow: '3px 3px 0 #ffd700',
                          }
                        : undefined
                    }
                    onClick={() => setProofIdx(idx)}
                  >
                    {proof.label}
                  </button>
                ))}
              </div>
            )}

            <div className="dialog-kpi-row">
              <div className="dialog-kpi" style={{ background: '#ffd700' }}>
                <strong>{study.headlineMetric}</strong>
                <span>{study.headlineMetricLabel}</span>
              </div>
              {study.secondaryMetrics.map((m) => (
                <div className="dialog-kpi" key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className="dialog-detail-grid">
              <div className="dialog-detail-box">
                <h3>01. Client Challenge</h3>
                <p>{study.challenge}</p>
              </div>
              <div className="dialog-detail-box">
                <h3>02. Objective</h3>
                <p>{study.objective}</p>
              </div>
              <div className="dialog-detail-box">
                <h3>03. Strategy &amp; Execution</h3>
                <ul>
                  {study.strategy.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="dialog-detail-box">
                <h3>04. Results Breakdown</h3>
                <ul>
                  {study.results.map((item) => (
                    <li key={item}>
                      <strong>{item}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="dialog-impact">Business Impact: {study.impactNote}</div>
          </div>
        </>
      )}
    </dialog>
  );
}
