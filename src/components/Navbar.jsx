import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="top">
      <nav aria-label="Hauptnavigation" className="wrap nav">
        <a className="brand" href="#start" onClick={closeMenu}>
          <img alt="KEBAPO Logo" src="/images/logo.jpg" />
          <div>
            <strong>KEBAPO</strong>
            <small>DÖNER BRUNNENTHAL</small>
          </div>
        </a>
        <button
          aria-controls="navlinks"
          aria-expanded={menuOpen}
          aria-label="Menü öffnen"
          className="hamb"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? '×' : '☰'}
        </button>
        <div className={`links${menuOpen ? ' open' : ''}`} id="navlinks">
          <a href="#start" onClick={closeMenu}>
            Home
          </a>
          <a href="#speisekarte" onClick={closeMenu}>
            Speisekarte
          </a>
          <a href="#ueber-uns" onClick={closeMenu}>
            Über uns
          </a>
          <a href="#team" onClick={closeMenu}>
            Unser Team
          </a>
          <a href="#bewertungen" onClick={closeMenu}>
            Bewertungen
          </a>
          <a className="btn" href="#standort" onClick={closeMenu}>
            Standort ansehen
          </a>
        </div>
      </nav>
    </header>
  );
}
