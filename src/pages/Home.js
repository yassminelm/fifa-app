import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaArrowRight, FaFutbol } from "react-icons/fa";
import MatchCard from "../components/MatchCard";
import { sortItems, STATUS } from "../utils/helpers";

export default function Home() {
  const leagues = useSelector((s) => s.league.leagues);
  const clubs = useSelector((s) => s.club.clubs);
  const players = useSelector((s) => s.player.players);
  const matchs = useSelector((s) => s.match.matchs);

  const upcoming = sortItems(matchs.filter((m) => m.status === STATUS.UPCOMING), "date");

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Saison 2026 — 2027</p>
          <h1>Le football,<br />en un coup d’œil.</h1>
          <p className="lede">
            Championnats, clubs, effectifs et calendrier : toute la fédération réunie
            dans un seul espace de gestion.
          </p>
        </div>
        <div className="hero-mark" aria-hidden="true">
          <FaFutbol />
          <span>EST. 2026</span>
        </div>
      </section>

      <div className="stats">
        <div className="stat"><strong>{leagues.length}</strong><span>Championnats</span></div>
        <div className="stat"><strong>{clubs.length}</strong><span>Clubs</span></div>
        <div className="stat"><strong>{upcoming.length}</strong><span>Matchs à venir</span></div>
        <div className="stat"><strong>{players.length}</strong><span>Joueurs</span></div>
      </div>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Calendrier</p>
            <h2>Les 5 prochains matchs</h2>
          </div>
          <Link className="text-link" to="/matchs">
            Tout le calendrier <FaArrowRight />
          </Link>
        </div>
        <div className="grid">
          {upcoming.slice(0, 5).map((m) => <MatchCard key={m.id} match={m} />)}
        </div>
      </section>
    </div>
  );
}
