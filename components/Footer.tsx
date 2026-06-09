"use client";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="logo">Hope<span>Forward</span></div>
          <p>We're building a world where everyone has the power to shape their future. Join us in making a difference.</p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Campaigns</a></li>
            <li><a href="#">Programs</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Programs</h4>
          <ul>
            <li><a href="#">Education</a></li>
            <li><a href="#">Healthcare</a></li>
            <li><a href="#">Clean Water</a></li>
            <li><a href="#">Food Security</a></li>
            <li><a href="#">Empowerment</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="#">info@hopeforward.org</a></li>
            <li><a href="#">+1 (800) 123-4567</a></li>
            <li><a href="#">123 Mission St, NY</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 HopeForward. All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Use</a>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--cream);
          border-top: 1px solid #ede8e0;
          padding: 4rem 6vw 0;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 2.5rem;
          margin-bottom: 3rem;
        }
        .logo {
          font-family: var(--font-display);
          font-size: 1.2rem;
          font-weight: 800;
          color: #111;
          margin-bottom: 1rem;
          letter-spacing: -0.02em;
        }
        .logo span { color: #e8a838; }
        .footer-brand p {
          font-size: 0.85rem;
          color: #777;
          line-height: 1.7;
          max-width: 260px;
        }
        .footer-col h4 {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #111;
          margin-bottom: 1rem;
        }
        .footer-col ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .footer-col ul li a {
          font-size: 0.85rem;
          color: #777;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-col ul li a:hover { color: #e8a838; }
        .footer-bottom {
          border-top: 1px solid #ede8e0;
          padding: 1.25rem 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .footer-bottom p {
          font-size: 0.78rem;
          color: #aaa;
        }
        .footer-links {
          display: flex;
          gap: 1.5rem;
        }
        .footer-links a {
          font-size: 0.78rem;
          color: #aaa;
          text-decoration: none;
          transition: color 0.2s;
        }
        .footer-links a:hover { color: #e8a838; }
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr; }
          .footer-bottom { flex-direction: column; gap: 0.5rem; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
