"use client";

export default function GlobalStyles() {
  return (
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Inter:wght@400;500;600&display=swap');

      :root {
        --font-display: 'Playfair Display', Georgia, serif;
        --font-body: 'Inter', system-ui, sans-serif;
        --cream: #faf7f2;
        --cream-dark: #f2ede4;
        --amber: #e8a838;
        --teal: #4db89e;
        --text: #111;
        --muted: #666;
      }

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      body {
        font-family: var(--font-body);
        background: var(--cream);
        color: var(--text);
        -webkit-font-smoothing: antialiased;
      }

      /* Shared buttons */
      .btn-primary {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: #111;
        color: #fff;
        font-family: var(--font-body);
        font-size: 0.875rem;
        font-weight: 600;
        padding: 0.75rem 1.75rem;
        border-radius: 40px;
        border: none;
        cursor: pointer;
        letter-spacing: 0.02em;
        transition: background 0.2s, transform 0.15s;
      }
      .btn-primary:hover {
        background: #333;
        transform: translateY(-1px);
      }

      .btn-outline {
        display: inline-flex;
        align-items: center;
        background: transparent;
        color: #111;
        font-family: var(--font-body);
        font-size: 0.875rem;
        font-weight: 600;
        padding: 0.7rem 1.75rem;
        border-radius: 40px;
        border: 2px solid #111;
        cursor: pointer;
        letter-spacing: 0.02em;
        transition: background 0.2s, color 0.2s;
      }
      .btn-outline:hover { background: #111; color: #fff; }

      .btn-ghost {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: transparent;
        color: #333;
        font-family: var(--font-body);
        font-size: 0.875rem;
        font-weight: 500;
        padding: 0.7rem 1.25rem;
        border-radius: 40px;
        border: 1.5px solid #ddd;
        cursor: pointer;
        transition: border-color 0.2s;
      }
      .btn-ghost:hover { border-color: #999; }

      .play-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: #111;
        color: #fff;
        font-size: 0.6rem;
        padding-left: 2px;
      }
    `}</style>
  );
}
