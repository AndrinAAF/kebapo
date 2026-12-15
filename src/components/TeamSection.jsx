import { TEAM_MEMBERS } from '../data/menuData';

export default function TeamSection() {
  return (
    <section className="team-section" id="team">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <div className="eyebrow">03 / Die KEBAPO-Familie</div>
            <h2>Unser Team.</h2>
          </div>
          <p>
            Unterschiedliche Persönlichkeiten, eine gemeinsame Idee. Das Team
            hinter KEBAPO.
          </p>
        </div>

        <article aria-labelledby="ceo-name" className="ceo-feature">
          <div className="ceo-photo">
            <img
              alt="DJP im KEBAPO-Outfit"
              loading="lazy"
              src="/images/ceo-djp.webp"
            />
          </div>
          <div className="ceo-copy">
            <div className="eyebrow">Die Vision hinter KEBAPO</div>
            <h3 id="ceo-name">
              DJP<span>.</span>
            </h3>
            <div className="ceo-role">CEO &amp; Gründer</div>
            <p>
              Alles begann mit einer Vision: DJP wollte mit KEBAPO einen Ort
              schaffen, an dem gutes Essen, Freundschaft und eine besondere
              Atmosphäre zusammenkommen.
            </p>
            <p>
              Aus dieser Idee entstand KEBAPO Döner Brunnenthal. Gemeinsam mit
              seinem Team verfolgt er den Traum, aus einem Dönerladen etwas
              Besonderes zu machen.
            </p>
          </div>
        </article>

        <div className="team-grid">
          {TEAM_MEMBERS.map((member) => (
            <figure className="member" key={member.number}>
              <img alt={member.alt} loading="lazy" src={member.src} />
              <figcaption>
                <span className="member-no">{member.number}</span>
                <span>{member.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="section-note">
          Fotomontagen und Rollen im fiktiven KEBAPO-Teamkonzept.
        </p>
      </div>
    </section>
  );
}
