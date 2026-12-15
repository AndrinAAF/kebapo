export default function Hero() {
  return (
    <>
      <div className="hero" id="start">
        <div className="wrap hero-content">
          <span className="pill">
            <span className="dot"></span> BRUNNENTHAL · KEBAPO KONZEPT
          </span>
          <h1>
            Guter Döner.
            <br />
            <span>Gute Zeit.</span>
          </h1>
          <p>
            Döner, Dürüm, Pizza und mehr. Entdecke den Geschmack von KEBAPO und
            unser Restaurantkonzept in Brunnenthal.
          </p>
          <div className="actions">
            <a className="btn" href="#speisekarte">
              Speisekarte entdecken <span aria-hidden="true">↗</span>
            </a>
            <a className="btn secondary" href="#ueber-uns">
              Unser Lokal
            </a>
          </div>
          <div className="footnote">Fiktives Restaurantkonzept · Visualisierung</div>
        </div>
      </div>
      <div className="strip">
        <div className="wrap">
          <div>
            <strong>Döner &amp; Dürüm</strong>
            <span>Unsere Klassiker</span>
          </div>
          <div>
            <strong>Pizza &amp; Pommes</strong>
            <span>Für jeden Hunger</span>
          </div>
          <div>
            <strong>Brunnenthal SO</strong>
            <span>Restaurantkonzept</span>
          </div>
        </div>
      </div>
    </>
  );
}
