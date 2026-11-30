import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaEdit, FaEye } from "react-icons/fa";
import { clubName, formatDate, initials, STATUS } from "../utils/helpers";

export default function MatchCard({ match }) {
  const clubs = useSelector((s) => s.club.clubs);
  const league = useSelector((s) => s.league.leagues.find((l) => l.id === match.leagueId));

  const home = clubName(clubs, match.homeClubId);
  const away = clubName(clubs, match.awayClubId);
  const done = match.status === STATUS.DONE;
  const tone = done ? "pill-green" : match.status === STATUS.LIVE ? "pill-gold" : "pill-outline";

  return (
    <article className="card match-card">
      <div className="card-top">
        <span className="card-eyebrow">{league?.name || "Match"}</span>
        <span className={`pill ${tone}`}>{match.status}</span>
      </div>

      <div className="match-board">
        <div className="match-side">
          <span className="crest">{initials(home)}</span>
          <span className="match-club">{home}</span>
        </div>
        <div className="match-score">
          {done ? `${match.homeScore} - ${match.awayScore}` : <span className="vs">VS</span>}
        </div>
        <div className="match-side match-side-away">
          <span className="crest">{initials(away)}</span>
          <span className="match-club">{away}</span>
        </div>
      </div>

      <div className="match-meta">
        <span>{formatDate(match.date)}</span>
        {match.stadium && <span>{match.stadium}</span>}
      </div>

      <div className="card-actions">
        <Link className="btn" to={`/matchs/${match.id}/edit`}><FaEdit /> Modifier</Link>
        <Link className="btn btn-primary" to={`/matchs/${match.id}`}><FaEye /> Détail</Link>
      </div>
    </article>
  );
}
