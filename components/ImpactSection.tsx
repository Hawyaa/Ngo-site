"use client";

const cards = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="20" fill="#fff3e0"/>
        <path d="M12 28 C12 22 16 18 20 16 C24 18 28 22 28 28" stroke="#e8a838" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="20" cy="13" r="4" stroke="#e8a838" strokeWidth="2"/>
        <path d="M15 24 L25 24" stroke="#e8a838" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 27 L26 27" stroke="#e8a838" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "First Access",
    body: "A group of donors can co-sponsor opening up to 80% of homes and facilities for communities in need.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="20" fill="#fff3e0"/>
        <path d="M10 20 C10 14.5 14.5 10 20 10 C25.5 10 30 14.5 30 20" stroke="#e8a838" strokeWidth="2" fill="none"/>
        <path d="M14 20 C14 16.7 16.7 14 20 14 C23.3 14 26 16.7 26 20" stroke="#e8a838" strokeWidth="1.5" fill="none"/>
        <circle cx="20" cy="20" r="2.5" fill="#e8a838"/>
        <path d="M20 22.5 L20 30" stroke="#e8a838" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Locals for Locals",
    body: "A group of donors can co-sponsor opening up to 80% of homes and facilities for communities in need.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="20" fill="#fff3e0"/>
        <rect x="11" y="14" width="18" height="14" rx="2" stroke="#e8a838" strokeWidth="2"/>
        <path d="M15 14 L15 11 C15 10.4 15.4 10 16 10 L24 10 C24.6 10 25 10.4 25 11 L25 14" stroke="#e8a838" strokeWidth="1.5"/>
        <path d="M16 20 L24 20" stroke="#e8a838" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M16 23 L21 23" stroke="#e8a838" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Real Impact",
    body: "A group of donors can co-sponsor opening up to 80% of homes and facilities for communities in need.",
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="20" fill="#fff3e0"/>
        <path d="M20 10 C20 10 12 15 12 21 C12 25.4 15.6 29 20 29 C24.4 29 28 25.4 28 21 C28 15 20 10 20 10Z" stroke="#e8a838" strokeWidth="2" fill="none"/>
        <path d="M16 21 L19 24 L24 18" stroke="#e8a838" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Safety Net",
    body: "A group of donors can co-sponsor opening up to 80% of homes and facilities for communities in need.",
  },
];

export default function ImpactSection() {
  return (
    <section className="impact-section">
      {/* Continent watermark bottom-right */}
      <div className="impact-continent" aria-hidden="true">
        <svg viewBox="0 0 500 480" fill="none" className="impact-continent-svg">
          <path
            d="M250 40 C268 34 290 38 308 50 C330 65 342 88 346 113 C351 142 346 173 350 200 C356 234 368 265 370 298 C373 336 362 374 348 408 C333 444 312 476 286 495 C260 514 228 520 202 508 C175 496 157 470 146 443 C133 413 128 380 126 347 C124 314 127 281 124 248 C121 215 112 184 108 151 C104 116 106 78 120 50 C134 22 158 8 184 10 C210 12 228 30 248 40Z"
            fill="#e8e4dc"
            opacity="0.35"
          />
        </svg>
      </div>

      <div className="impact-inner">
        <p className="impact-eyebrow">What we do</p>
        <h2 className="impact-heading">Make a Difference</h2>
        <p className="impact-lead">
          Through initiatives that bring valuable services to any child who needs
          help to succeed, no matter where they come from.
        </p>

        {/* 4-column newspaper grid */}
        <div className="impact-grid">
          {cards.map((card) => (
            <div key={card.title} className="impact-card">
              <div className="card-icon">{card.icon}</div>
              <h3 className="card-title">{card.title}</h3>
              <p className="card-body">{card.body}</p>
            </div>
          ))}
        </div>

        <button className="btn-outline">Learn More</button>
      </div>

      <style jsx>{`
        .impact-section {
          position: relative;
          background: var(--cream);
          padding: 6rem 6vw;
          overflow: hidden;
        }
        .impact-continent {
          position: absolute;
          bottom: -60px;
          right: -40px;
          width: 380px;
          pointer-events: none;
          z-index: 0;
        }
        .impact-continent-svg { width: 100%; height: auto; }
        .impact-inner {
          position: relative;
          z-index: 1;
          max-width: 1100px;
          margin: 0 auto;
          text-align: center;
        }
        .impact-eyebrow {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #e8a838;
          margin-bottom: 0.75rem;
        }
        .impact-heading {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3.5vw, 3rem);
          font-weight: 800;
          color: #111;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
        }
        .impact-lead {
          font-size: 0.95rem;
          color: #666;
          max-width: 520px;
          margin: 0 auto 3.5rem;
          line-height: 1.7;
        }
        /* 4-column newspaper style */
        .impact-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          text-align: left;
          margin-bottom: 3rem;
        }
        .impact-card {
          background: #fff;
          border-radius: 12px;
          padding: 1.75rem 1.5rem;
          border: 1px solid #ede8e0;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .impact-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.08);
        }
        .card-icon { margin-bottom: 1.2rem; }
        .card-title {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          color: #111;
          margin-bottom: 0.65rem;
        }
        .card-body {
          font-size: 0.875rem;
          color: #666;
          line-height: 1.65;
          margin: 0;
        }
        @media (max-width: 900px) {
          .impact-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .impact-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
