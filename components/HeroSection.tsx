"use client";

export default function HeroSection() {
  return (
    <section className="hero-section">
      {/* Continent watermark background */}
      <div className="continent-bg" aria-hidden="true">
        <svg viewBox="0 0 900 520" fill="none" xmlns="http://www.w3.org/2000/svg" className="continent-svg">
          {/* Africa */}
          {/* <path */}
            {/* d="M420 60 C430 55 445 58 455 65 C470 75 475 90 478 105 C482 125 480 145 485 160 C492 180 500 195 502 215 C505 240 498 265 492 285 C485 308 472 328 462 348 C450 372 440 395 428 415 C415 437 398 455 382 468 C368 480 350 487 335 482 C318 476 308 462 300 448 C290 432 285 415 282 398 C278 378 280 358 282 338 C284 318 288 298 285 278 C282 258 272 240 268 220 C263 198 262 175 265 153 C268 130 275 108 285 90 C295 70 308 55 325 48 C342 40 360 42 375 48 C392 55 408 62 420 60Z" */}
            {/* fill="#e8e4dc" */}
            {/* opacity="0.55" */}
          {/* /> */}
          {/* Asia (partial right) */}
          <path
            d="M620 30 C645 25 672 30 695 42 C720 56 738 78 748 102 C758 126 758 154 752 178 C745 204 730 226 712 244 C692 264 668 278 645 288 C622 298 598 302 578 295 C558 288 542 272 532 254 C520 234 515 210 516 187 C517 163 525 140 538 120 C552 99 570 82 590 68 C605 57 615 33 620 30Z"
            fill="#e8e4dc"
            opacity="0.4"
          />
          {/* Americas (left partial) */}
          <path
            d="M68 80 C82 72 100 75 114 85 C130 97 138 116 140 136 C142 158 136 180 126 200 C115 222 98 240 82 254 C65 270 46 280 32 272 C16 263 8 244 6 224 C4 202 10 180 20 162 C30 143 44 128 58 115 C65 108 66 86 68 80Z"
            fill="#e8e4dc"
            opacity="0.35"
          />
        </svg>
      </div>

      {/* Decorative dots */}
      <span className="dot dot-teal dot-sm" style={{ top: "22%", right: "18%" }} aria-hidden="true" />
      <span className="dot dot-amber dot-xs" style={{ top: "18%", right: "22%" }} aria-hidden="true" />
      <span className="dot dot-teal dot-md" style={{ bottom: "28%", right: "30%" }} aria-hidden="true" />
      <span className="dot dot-amber dot-sm" style={{ bottom: "22%", right: "26%" }} aria-hidden="true" />
      <span className="dot dot-green dot-xs" style={{ top: "40%", left: "42%" }} aria-hidden="true" />

      {/* Left — headline + CTA */}
      <div className="hero-content">
        <h1 className="hero-headline">
          Justice<br />
          begins where<br />
          inequality<br />
          ends
        </h1>
        <p className="hero-sub">
          We're building a world where everyone has the power to shape their future.
        </p>
        <button className="btn-primary">
          Donate Now
        </button>
      </div>

      {/* Right — Africa image */}
      <div className="hero-visual" aria-hidden="true">
        <div className="africa-clip-wrapper">
          <img
            src="/Kids_in_Africa_cream.jpeg"
            alt="Africa"
            className="africa-img"
          />
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          position: relative;
          min-height: 92vh;
          display: flex;
          align-items: center;
          padding: 0 6vw;
          overflow: hidden;
          background: var(--cream);
        }
        .continent-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
        }
        .continent-svg {
          width: 100%;
          height: 100%;
        }
        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 440px;
          flex-shrink: 0;
        }
        .hero-headline {
          font-family: var(--font-display);
          font-size: clamp(2.4rem, 5vw, 4.2rem);
          font-weight: 800;
          line-height: 1.08;
          color: #111;
          margin-bottom: 1.4rem;
          letter-spacing: -0.02em;
        }
        .hero-sub {
          font-size: 0.95rem;
          color: #555;
          line-height: 1.7;
          max-width: 320px;
          margin-bottom: 2rem;
        }
        .hero-visual {
          position: relative;
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 2;
          min-height: 480px;
        }
        .africa-clip-wrapper {
          width: min(490px, 52vw);
          flex-shrink: 0;
        }
        .africa-img {
          width: 100%;
          height: auto;
          display: block;
          object-fit: contain;
        }
        /* dots */
        .dot {
          position: absolute;
          border-radius: 50%;
          z-index: 1;
        }
        .dot-teal  { background: #4db89e; }
        .dot-amber { background: #e8a838; }
        .dot-green { background: #7bc47a; }
        .dot-xs { width: 6px;  height: 6px;  }
        .dot-sm { width: 10px; height: 10px; }
        .dot-md { width: 14px; height: 14px; }
        @media (max-width: 768px) {
          .hero-section { flex-direction: column; padding-top: 6rem; min-height: auto; }
          .hero-visual { min-height: 320px; width: 100%; }
          .africa-clip-wrapper { width: 70vw; }
        }
      `}</style>
    </section>
  );
}