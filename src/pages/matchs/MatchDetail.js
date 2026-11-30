import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { byId, clubName, formatDate, initials, STATUS, winnerId } from "../../utils/helpers";

export default function MatchDetail() {
  const { id } = useParams();
  const match = useSelector((s) => byId(s.match.matchs, id));
  const league = useSelector((s) => byId(s.league.leagues, match?.leagueId));
  const clubs = useSelector((s) => s.club.clubs);
  const players = useSelector((s) => s.player.players);

  if (!match) return <p>Match introuvable. <Link to="/matchs">Retour</Link></p>;

  const upcoming = match.status === STATUS.UPCOMING;
  const duration = upcoming ? 0 : match.duration || 0;
  const w = winnerId(match);
  const names = (ids) => (ids || []).map((pid) => byId(players, pid)?.name).join(", ") || "—";

  const Side = ({ title, clubId, score, scorers }) => (
    <article className="detail side-card">
      <p className="eyebrow">{title}</p>
      <h3>{clubName(clubs, clubId)}</h3>
      <div className="side-score">{upcoming ? "—" : score ?? 0}</div>
      <p className="card-meta">Buteurs : {upcoming ? "—" : names(scorers)}</p>
    </article>
  );

  const home = clubName(clubs, match.homeClubId);
  const away = clubName(clubs, match.awayClubId);

  return (
    <div className="page">
      <Link className="back-link" to="/matchs">← Retour aux matchs</Link>

      <header className="match-hero">
        <p className="eyebrow">{league?.name || "Match"} · {formatDate(match.date)}</p>
        <div className="match-hero-board">
          <div className="match-hero-side">
            <span className="crest crest-lg">{initials(home)}</span>
            <h1>{home}</h1>
            <span className="match-role">Domicile</span>
          </div>
          <div className="match-hero-score">
            {upcoming ? <span className="vs">VS</span> : <>{match.homeScore}<span>—</span>{match.awayScore}</>}
            <span className={`pill ${match.status === STATUS.DONE ? "pill-green" : "pill-outline"}`}>{match.status}</span>
          </div>
          <div className="match-hero-side match-hero-away">
            <span className="crest crest-lg">{initials(away)}</span>
            <h1>{away}</h1>
            <span className="match-role">Extérieur</span>
          </div>
        </div>
        <p className="match-hero-foot">
          {match.stadium || "Stade non renseigné"} · {duration} min
        </p>
      </header>

      <div className="side-grid">
        <Side title="Domicile" clubId={match.homeClubId} score={match.homeScore} scorers={match.homeScorers} />
        <Side title="Extérieur" clubId={match.awayClubId} score={match.awayScore} scorers={match.awayScorers} />
      </div>

      <section className="section">
        <div className="section-head">
          <div><p className="eyebrow">Résumé</p><h2>Informations du match</h2></div>
        </div>
        <dl className="meta-list">
          <div><dt>Club gagnant</dt><dd>{match.status === STATUS.DONE ? (w ? clubName(clubs, w) : "Match nul") : "—"}</dd></div>
          <div><dt>Championnat</dt><dd>{league?.name || "—"}</dd></div>
          <div><dt>Pays</dt><dd>{league?.country || "—"}</dd></div>
          <div><dt>Date</dt><dd>{formatDate(match.date)}</dd></div>
          <div><dt>Stade</dt><dd>{match.stadium || "—"}</dd></div>
          <div><dt>Durée</dt><dd>{duration} min</dd></div>
          <div><dt>Statut</dt><dd>{match.status}</dd></div>
        </dl>
      </section>
    </div>
  );
}
