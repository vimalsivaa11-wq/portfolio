import { CLIENT_LOGOS } from '../data/portfolioData';

const half = Math.ceil(CLIENT_LOGOS.length / 2);
const ROWS = [CLIENT_LOGOS.slice(0, half), CLIENT_LOGOS.slice(half)];

export function ClientsStrip() {
  return (
    <section className="clients-section" aria-label="Clients and brands worked with">
      <div className="logo-rows">
        {ROWS.map((row, rowIndex) => (
          <div className="logo-row" key={rowIndex}>
            {/* Two copies so the -50% loop restarts without a jump */}
            {[...row, ...row].map((client, idx) => (
              <div className="client-tile" key={`${client.id}-${idx}`} aria-hidden={idx >= row.length}>
                <img
                  src={client.image.src}
                  width={client.image.width}
                  height={client.image.height}
                  alt={idx < row.length ? `${client.name} logo` : ''}
                  decoding="async"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
