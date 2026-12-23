import { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { AnimatedNumber } from './AnimatedNumber';

type ChannelKey = 'reach' | 'leads';

const CHANNELS = ['Meta Ads', 'Google Ads', 'SEO & AEO', 'Social Media'];

const CHART_SETS: Record<
  ChannelKey,
  {
    headline: string;
    caption: string;
    rows: { label: string; tag?: string; value: string; pct: number; featured?: boolean }[];
  }
> = {
  reach: {
    headline: '1.53M+',
    caption: 'Tracked campaign reach, views & impressions across verified dashboards',
    rows: [
      {
        label: 'Meta Election (3P)',
        tag: 'Top',
        value: '693.1K',
        pct: 1,
        featured: true,
      },
      {
        label: 'Social 30d Views',
        value: '558.1K',
        pct: 0.805,
      },
      {
        label: 'YouTube Ads Views',
        value: '159.5K',
        pct: 0.28,
      },
      {
        label: 'College Search Imp.',
        value: '125K',
        pct: 0.22,
      },
    ],
  },
  leads: {
    headline: '3,413+',
    caption: 'Direct leads, WhatsApp chats & conversions recorded across case studies',
    rows: [
      {
        label: 'Meta Leads & Chats',
        tag: 'Top',
        value: '2,352',
        pct: 1,
        featured: true,
      },
      {
        label: 'Salon PMax Conv.',
        value: '825',
        pct: 0.42,
      },
      {
        label: 'College Lead Forms',
        value: '116.5',
        pct: 0.14,
      },
      {
        label: 'Spa & Clinic Conv.',
        value: '120',
        pct: 0.15,
      },
    ],
  },
};

export function ChannelBarsCard() {
  const [mode, setMode] = useState<ChannelKey>('reach');
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const current = CHART_SETS[mode];

  return (
    <div ref={ref} className={`hc-card${inView ? ' is-in' : ''}`}>
      <div className="hc-top">
        <b>Verified Portfolio Telemetry</b>
        <div className="hc-mode-switch" role="group" aria-label="Switch chart metric view">
          <button
            type="button"
            className={`hc-mode-btn${mode === 'reach' ? ' is-active' : ''}`}
            onClick={() => setMode('reach')}
          >
            Reach &amp; Views
          </button>
          <button
            type="button"
            className={`hc-mode-btn${mode === 'leads' ? ' is-active' : ''}`}
            onClick={() => setMode('leads')}
          >
            Leads &amp; Conv.
          </button>
        </div>
        <span className="hc-live">
          <span className="live-dot" aria-hidden="true" />
          Live Data
        </span>
      </div>

      <div className="hc-body">
        <div className="hc-summary-col">
          <div className="hc-big-num">
            <span className="hc-big-hl">
              <AnimatedNumber key={mode} value={current.headline} duration={950} />
            </span>
          </div>
          <p className="hc-caption">{current.caption}</p>
          <div className="hc-eng" aria-label="Channels covered">
            {CHANNELS.map((channel, idx) => (
              <span
                key={channel}
                className="hc-eng-pill"
                style={{ animationDelay: `${idx * 1.8}s` }}
              >
                {channel}
              </span>
            ))}
          </div>
        </div>

        <div className="hc-rows" aria-live="polite">
          {current.rows.map((row, idx) => (
            <div
              key={`${mode}-${row.label}`}
              className={`hc-row${row.featured ? ' is-top' : ''}`}
            >
              <b>
                {row.label}
                {row.tag && <u>{row.tag}</u>}
              </b>
              <div className="hc-track" aria-hidden="true">
                <i
                  style={
                    {
                      '--bar-scale': row.pct,
                      animationDelay: `${idx * 100}ms`,
                    } as React.CSSProperties
                  }
                />
              </div>
              <em>
                <AnimatedNumber key={`${mode}-${row.label}`} value={row.value} duration={1050} />
              </em>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
