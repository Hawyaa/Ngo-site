"use client";

export default function KnowledgeSection() {
  return (
    <section className="knowledge-section">
      {/* Left — text content */}
      <div className="knowledge-content">
        <p className="knowledge-eyebrow">About our work</p>
        <h2 className="knowledge-heading">
          Changing Lives with<br />Knowledge
        </h2>
        <p className="knowledge-body">
          Our promise: that your giving is doing what it's supposed to be
          doing — changing lives.
        </p>
        <p className="knowledge-body secondary">
          Today we strive to deliver life-saving aid to communities on
          the edge of survival. Tomorrow, share the most valuable life skill
          of all and empower communities to develop through opportunities.
        </p>
        <div className="knowledge-actions">
          <button className="btn-primary">Learn More</button>
          <button className="btn-ghost">
            <span className="play-icon" aria-hidden="true">▶</span>
            Watch Video
          </button>
        </div>
      </div>

      {/* Right — circle gallery */}
      <div className="knowledge-gallery" aria-label="Photo gallery">
        {/* Decorative dots — top-left cluster */}
        <span className="dot dot-amber" style={{ width:10, height:10, top:"6%",  left:"2%"  }} aria-hidden="true"/>
        <span className="dot dot-amber" style={{ width:6,  height:6,  top:"3%",  left:"8%"  }} aria-hidden="true"/>
        <span className="dot dot-amber" style={{ width:5,  height:5,  top:"10%", left:"5%"  }} aria-hidden="true"/>
        <span className="dot dot-amber" style={{ width:4,  height:4,  top:"14%", left:"1%"  }} aria-hidden="true"/>

        {/* Decorative dots — right cluster */}
        <span className="dot dot-teal"  style={{ width:12, height:12, top:"30%", right:"1%" }} aria-hidden="true"/>
        <span className="dot dot-teal"  style={{ width:7,  height:7,  top:"24%", right:"5%" }} aria-hidden="true"/>
        <span className="dot dot-teal"  style={{ width:5,  height:5,  top:"36%", right:"3%" }} aria-hidden="true"/>
        <span className="dot dot-amber" style={{ width:6,  height:6,  top:"42%", right:"1%" }} aria-hidden="true"/>

        {/* Main large circle */}
        <div className="circle-main">
          {/* <img src="/portrait-main.jpg" alt="Child looking forward" /> */}
          <img src="https://i.pinimg.com/736x/a9/b8/b3/a9b8b30ef37082a8dfeecc2836136c76.jpg" alt="Child looking forward" />
        </div>

        {/* Northeast satellite */}
        <div className="circle-satellite circle-ne">
          {/* <img src="/kids-smiling.jpg" alt="Children smiling" /> */}
          <img src="https://i.pinimg.com/736x/69/96/e5/6996e5d47b05f4af740f9f9b50097aeb.jpg" alt="Children smiling" />
        </div>

        {/* West-south satellite */}
        <div className="circle-satellite circle-ws">
        <img src="https://i.pinimg.com/736x/b6/60/14/b6601481e752e2fc40deee14b4b75d17.jpg" alt="Community gathering" />
          {/* <img src="/community.jpg" alt="Community gathering" /> */}
          
        </div>
      </div>

      <style jsx>{`
        .knowledge-section {
          background: var(--cream);
          padding: 6rem 6vw;
          display: flex;
          align-items: center;
          gap: 5vw;
          overflow: hidden;
          min-height: 80vh;
        }
        .knowledge-content {
          flex: 1;
          max-width: 480px;
        }
        .knowledge-eyebrow {
          font-size: 0.78rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #e8a838;
          margin-bottom: 0.75rem;
        }
        .knowledge-heading {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3.2vw, 2.8rem);
          font-weight: 800;
          color: #111;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin-bottom: 1.2rem;
        }
        .knowledge-body {
          font-size: 0.95rem;
          color: #555;
          line-height: 1.75;
          margin-bottom: 1rem;
        }
        .knowledge-body.secondary { color: #777; font-size: 0.9rem; }
        .knowledge-actions {
          display: flex;
          gap: 1rem;
          align-items: center;
          margin-top: 2rem;
          flex-wrap: wrap;
        }
        /* Circle gallery */
        .knowledge-gallery {
          flex: 1;
          position: relative;
          min-height: 460px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        /* Main large circle — center-left of gallery */
        .circle-main {
          position: absolute;
          left: 10%;
          top: 50%;
          transform: translateY(-50%);
          width: 240px;
          height: 240px;
          border-radius: 50%;
          overflow: hidden;
          border: 5px solid #fff;
          box-shadow: 0 16px 48px rgba(0,0,0,0.14);
          z-index: 2;
        }
        .circle-main img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
        }
        /* Satellite base */
        .circle-satellite {
          position: absolute;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid #fff;
          box-shadow: 0 8px 28px rgba(0,0,0,0.12);
          z-index: 3;
        }
        .circle-satellite img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        /* NE satellite — top-right, floating outside main */
        .circle-ne {
          width: 115px;
          height: 115px;
          top: 8%;
          right: 8%;
        }
        /* WS satellite — bottom-left, partially overlapping main */
        .circle-ws {
          width: 100px;
          height: 100px;
          bottom: 8%;
          left: 6%;
        }
        /* dots */
        .dot {
          position: absolute;
          border-radius: 50%;
          z-index: 1;
        }
        .dot-teal  { background: #4db89e; }
        .dot-amber { background: #e8a838; }

        @media (max-width: 860px) {
          .knowledge-section { flex-direction: column; }
          .knowledge-gallery { min-height: 360px; width: 100%; }
          .circle-main { width: 190px; height: 190px; }
          .circle-ne   { width: 95px; height: 95px; }
          .circle-ws   { width: 82px; height: 82px; }
        }
      `}</style>
    </section>
  );
}
