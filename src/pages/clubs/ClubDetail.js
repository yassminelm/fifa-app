import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import PlayerCard from "../../components/PlayerCard";
import { avatar, byId, playedMatchs, winnerId } from "../../utils/helpers";

export default function ClubDetail() {
  const { id } = useParams();
  const club = useSelector((s) => byId(s.club.clubs, id));
  const league = useSelector((s) => byId(s.league.leagues, club?.leagueId));
  const players = useSelector((s) => s.player.players);
  const matchs = useSelector((s) => s.match.matchs);

  if (!club) return <p>Club introuvable. <Link to="/clubs">Retour</Link></p>;

  const clubPlayers = players.filter((p) => p.clubId === club.id);
  const played = playedMatchs(matchs, club.id);
  const won = played.filter((m) => winnerId(m) === club.id);

  return (
    <div className="page">
      <Link className="back-link" to="/clubs">← Retour aux clubs</Link>

      <header className="detail-hero">
        <div className="detail-media">
          <img className="detail-crest" src={club.logo || avatar(club.name)} alt={club.name} />
        </div>
        <div className="detail-body">
          <p className="eyebrow">Club · {club.abbreviation}</p>
          <h1>{club.name}</h1>
          <p className="lede">{club.city}, {club.country} · {league?.name || "Championnat inconnu"}</p>
        </div>
      </header>

      <div className="stats">
        <div className="stat"><strong>{clubPlayers.length}</strong><span>Joueurs</span></div>
        <div className="stat"><strong>{played.length}</strong><span>Matchs joués</span></div>
        <div className="stat"><strong>{won.length}</strong><span>Matchs gagnés</span></div>
      </div>

      <section className="section">
        <div className="section-head">
          <div><p className="eyebrow">Effectif</p><h2>Joueurs</h2></div>
        </div>
        {clubPlayers.length ? (
          <div className="grid">{clubPlayers.map((p) => <PlayerCard key={p.id} player={p} />)}</div>
        ) : (
          <p className="empty">Aucun joueur dans ce club pour le moment.</p>
        )}
      </section>
    </div>
  );
}
