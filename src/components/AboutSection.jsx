export default function AboutSection() {
  return (
    <section className="about" id="ueber-uns">
      <div className="wrap about-grid">
        <img
          alt="Visualisierung des KEBAPO Restaurants mit Holzlamellen und beleuchtetem Logo"
          className="about-photo"
          loading="lazy"
          src="/images/about-restaurant.jpg"
        />
        <div>
          <div className="eyebrow">02 / Die Idee</div>
          <h2>
            Mehr als nur
            <br />
            ein Döner.
          </h2>
          <p>
            KEBAPO steht für gutes Essen, eine lockere Atmosphäre und einen Ort,
            an dem man gerne zusammenkommt. Ob mit Freunden, in der Mittagspause
            oder am Abend: Bei uns dreht sich alles um den gemeinsamen Genuss.
          </p>
          <p>
            Das Restaurantkonzept verbindet ein modernes Ambiente mit beliebten
            Take-away-Klassikern.
          </p>
          <a className="btn" href="#speisekarte">
            Zum Menü
          </a>
        </div>
      </div>
    </section>
  );
}
