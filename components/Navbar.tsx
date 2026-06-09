"use client";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Hope<span>Forward</span></div>

      <ul className="nav-links">
        <li><a href="#">Home</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Campaigns</a></li>
        <li><a href="#">Programs</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      <button className="btn-primary">Donate Now</button>

      <style jsx>{`
        .navbar {
          background: var(--cream);
          padding: 0 6vw;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid #ede8e0;
          position: sticky;
          top: 0;
          z-index: 100;
        }
        .logo {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 800;
          color: #111;
          letter-spacing: -0.02em;
        }
        .logo span {
          color: #e8a838;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
          list-style: none;
        }
        .nav-links a {
          font-size: 0.875rem;
          color: #444;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }
        .nav-links a:hover {
          color: #111;
        }
        @media (max-width: 768px) {
          .nav-links { display: none; }
        }
      `}</style>
    </nav>
  );
}
