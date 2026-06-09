"use client";

const campaigns = [
  {
    image: "https://i.pinimg.com/736x/59/f0/e6/59f0e6df907ad62031341030127ce67d.jpg",
    raised: "$5,000",
    percent: 100,
    target: "$13,000",
    title: "Youth In Action Against",
    body: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    image: "https://i.pinimg.com/1200x/7e/64/1f/7e641f3d619667c8c9a6e96a7ef84b87.jpg",
    raised: "$3,000",
    percent: 100,
    target: "$5,000",
    title: "Youth In Action Against",
    body: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    image: "https://i.pinimg.com/236x/fa/5d/e9/fa5de9addcb844f6cb5a74e923d38f68.jpg",
    raised: "$5,000",
    percent: 100,
    target: "$25,000",
    title: "Youth In Action Against",
    body: "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
];

export default function CampaignsSection() {
  return (
    <section className="campaigns">
      <div className="campaigns-header">
        <p className="eyebrow">We need your help</p>
        <h2 className="campaigns-title">Featured Campaigns</h2>
        <p className="campaigns-sub">
          It's through mistakes that you actually can grow you get rid of everything
          that is not essential to make how to get bad.
        </p>
      </div>

      <div className="grid">
        {campaigns.map((c, i) => (
          <div className="card" key={i}>
            <img className="card-img" src={c.image} alt={c.title} />
            <div className="card-body">
              <div className="meta-row">
                <div>
                  <div className="meta-label">Raised</div>
                  <div className="meta-val">{c.raised}</div>
                </div>
                <div className="percent">{c.percent}<sup>%</sup></div>
                <div style={{ textAlign: "right" }}>
                  <div className="meta-label">Target</div>
                  <div className="meta-val">{c.target}</div>
                </div>
              </div>
              <div className="progress-bar-wrap">
                <div className="progress-bar-fill" style={{ width: `${c.percent}%` }} />
              </div>
              <h3 className="card-title">{c.title}</h3>
              <p className="card-desc">{c.body}</p>
              <div className="card-footer">
                <button className="plus-btn">+</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .campaigns {
          background: var(--cream);
          padding: 6rem 6vw;
          font-family: var(--font-body);
        }
        .campaigns-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .eyebrow {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #e8a838;
          margin-bottom: 0.75rem;
        }
        .campaigns-title {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3.5vw, 3rem);
          font-weight: 800;
          color: #111;
          letter-spacing: -0.02em;
          margin-bottom: 0.75rem;
        }
        .campaigns-sub {
          font-size: 0.875rem;
          color: #888;
          line-height: 1.65;
          max-width: 400px;
          margin: 0 auto;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        .card {
          background: #fff;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #ede8e0;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 32px rgba(0,0,0,0.08);
        }
        .card-img {
          width: 100%;
          height: 200px;
          object-fit: cover;
          display: block;
        }
        .card-body {
          padding: 1.25rem;
        }
        .meta-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 0.5rem;
        }
        .meta-label {
          font-size: 0.65rem;
          color: #aaa;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .meta-val {
          font-size: 0.75rem;
          font-weight: 600;
          color: #555;
        }
        .percent {
          font-size: 2rem;
          font-weight: 800;
          color: #111;
          line-height: 1;
        }
        .percent sup {
          font-size: 1rem;
        }
        .progress-bar-wrap {
          height: 4px;
          background: #ede8e0;
          border-radius: 4px;
          margin-bottom: 1rem;
        }
        .progress-bar-fill {
          height: 100%;
          background: #e8a838;
          border-radius: 4px;
        }
        .card-title {
          font-family: var(--font-display);
          font-size: 1rem;
          font-weight: 700;
          color: #111;
          margin-bottom: 0.5rem;
        }
        .card-desc {
          font-size: 0.8rem;
          color: #888;
          line-height: 1.65;
          margin-bottom: 1rem;
        }
        .card-footer {
          display: flex;
          justify-content: flex-end;
        }
        .plus-btn {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: #e8a838;
          border: none;
          color: #fff;
          font-size: 1.4rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
          transition: background 0.2s;
        }
        .plus-btn:hover {
          background: #d4952a;
        }
        @media (max-width: 900px) {
          .grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 560px) {
          .grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
