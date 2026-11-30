import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { byId, initials } from "../../utils/helpers";

export default function LeagueDetail() {
  const { id } = useParams();
  const league = useSelector((s) => byId(s.league.leagues, id));
  const clubs = useSelector((s) => s.club.clubs);
  const matchs = useSelector((s) => s.match.matchs);

  if (!league) return <p>Championnat introuvable. <Link to="/leagues">Retour</Link></p>;

  return (
    <div className="page">
      <Link className="back-link" to="/leagues">← Retour aux championnats</Link>

      <header className="detail-hero">
        <div className="detail-media">
          <span className="crest crest-lg">{initials(league.name)}</span>
        </div>
        <div className="detail-body">
          <p className="eyebrow">Championnat</p>
          <h1>{league.name}</h1>
          <p className="lede">{league.country} · Saison {league.season} ({league.year})</p>
          <span className={`pill ${league.status === "active" ? "pill-green" : "pill-muted"}`}>{league.status}</span>
        </div>
      </header>

      <div className="stats">
        <div className="stat"><strong>{matchs.filter((m) => m.leagueId === league.id).length}</strong><span>Matchs</span></div>
        <div className="stat"><strong>{clubs.filter((c) => c.leagueId === league.id).length}</strong><span>Clubs</span></div>
        <div className="stat"><strong>{league.statistics?.matchs ?? 0}</strong><span>Matchs prévus</span></div>
      </div>

      <section className="section">
        <div className="section-head">
          <div><p className="eyebrow">Saison</p><h2>Informations</h2></div>
        </div>
        <dl className="meta-list">
          <div><dt>Pays</dt><dd>{league.country}</dd></div>
          <div><dt>Saison</dt><dd>{league.season}</dd></div>
          <div><dt>Année</dt><dd>{league.year}</dd></div>
          <div><dt>Statut</dt><dd>{league.status}</dd></div>
        </dl>
      </section>
    </div>
  );
}
