import { useRef, useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, MENU_POSTERS } from '../data/menuData';

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('Alle');
  const [activePoster, setActivePoster] = useState(0);
  const dialogRef = useRef(null);

  const visibleItems =
    activeCategory === 'Alle'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const openDialog = () => {
    dialogRef.current?.showModal();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  const handleDialogBackdropClick = (e) => {
    if (e.target === dialogRef.current) {
      closeDialog();
    }
  };

  return (
    <>
      <section id="speisekarte">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">01 / Unser Angebot</div>
              <h2>Was darf’s sein?</h2>
            </div>
            <p>
              Von unseren Döner-Klassikern bis zur Pizza. Entdecke die geplante
              Speisekarte von KEBAPO.
            </p>
          </div>

          <div aria-label="Speisekarte filtern" className="tabs">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  aria-pressed={isActive}
                  className={`tab${isActive ? ' active' : ''}`}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="menu-grid" id="items">
            {visibleItems.map((item) => (
              <article className="item" key={`${item.category}-${item.name}`}>
                <div>
                  <div className="cat">{item.category}</div>
                  <h3>{item.name}</h3>
                </div>
                <span className="price">
                  <small>CHF</small>
                  {item.price}
                </span>
              </article>
            ))}
          </div>

          <div className="menu-bottom">
            <span>39 Angebote · Preise gemäss euren Menükarten in CHF</span>
            <button
              className="textlink"
              id="showmenu"
              type="button"
              onClick={openDialog}
            >
              Original-Speisekarte ansehen ↗
            </button>
          </div>

          <details className="archive">
            <summary>Eröffnungsaktion vom 11.12.2026 (Archiv)</summary>
            <p>
              Historisches Konzeptplakat: 19:00 Uhr, die ersten 50 Döner / Dürüms
              gratis. Aktionspreise: Döner CHF 5.00, Dürüm CHF 6.00, Kebab Pizza
              CHF 10.00. Nicht mehr gültig.
            </p>
          </details>
        </div>
      </section>

      <dialog
        aria-labelledby="menutitle"
        id="menudialog"
        ref={dialogRef}
        onClick={handleDialogBackdropClick}
      >
        <div className="dialog-head">
          <strong id="menutitle">Speisekarte</strong>
          <button
            aria-label="Schliessen"
            className="close"
            type="button"
            onClick={closeDialog}
          >
            ×
          </button>
        </div>
        <div aria-label="Menükarten" className="poster-tabs">
          {MENU_POSTERS.map((poster) => {
            const isActive = activePoster === poster.id;
            return (
              <button
                key={poster.id}
                aria-pressed={isActive}
                className={`tab${isActive ? ' active' : ''}`}
                type="button"
                onClick={() => setActivePoster(poster.id)}
              >
                {poster.label}
              </button>
            );
          })}
        </div>
        {MENU_POSTERS.map((poster) => (
          <img
            key={poster.id}
            alt={poster.alt}
            className={`menu-poster${activePoster !== poster.id ? ' hidden' : ''}`}
            src={poster.src}
          />
        ))}
        <p className="poster-note">
          Das Eröffnungsangebot vom 11.12.2026 ist abgelaufen.
        </p>
      </dialog>
    </>
  );
}
