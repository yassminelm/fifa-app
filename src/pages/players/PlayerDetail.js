import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { avatar, byId, playedMatchs } from "../../utils/helpers";

export default function PlayerDetail() {
  const { id } = useParams();
  const player = useSelector((s) => byId(s.player.players, id));
  const club = useSelector((s) => byId(s.club.clubs, player?.clubId));
  const matchs = useSelector((s) => s.match.matchs);

  if (!player) return <p>Joueur introuvable. <Link to="/players">Retour</Link></p>;

  const played = playedMatchs(matchs, player.clubId).length;
  const goals = matchs.reduce(
    (sum, m) =>
      sum +
      (m.homeScorers || []).filter((x) => x === player.id).length +
      (m.awayScorers || []).filter((x) => x === player.id).length,
    0
  );

  return (
    <div className="page">
      <Link className="back-link" to="/players">← Retour aux joueurs</Link>

      <header className="detail-hero">
        <div className="detail-media">
          <img className="detail-crest player-portrait" src={player.photo || avatar(player.name)} alt={player.name} />
        </div>
        <div className="detail-body">
          <p className="eyebrow">{player.position} · N° {player.number}</p>
          <h1>{player.name}</h1>
          <p className="lede">{club?.name || "Sans club"} · {player.country} · {player.age} ans</p>
        </div>
      </header>

      <div className="stats">
        <div className="stat"><strong>{played}</strong><span>Matchs joués</span></div>
        <div className="stat"><strong>{goals}</strong><span>Buts</span></div>
        <div className="stat"><strong>{player.number}</strong><span>Numéro</span></div>
      </div>

      <section className="section">
        <div className="section-head">
          <div><p className="eyebrow">Fiche</p><h2>Informations</h2></div>
        </div>
        <dl className="meta-list">
          <div><dt>Pays d'origine</dt><dd>{player.country}</dd></div>
          <div><dt>Club</dt><dd>{club?.name || "—"}</dd></div>
          <div><dt>Position</dt><dd>{player.position}</dd></div>
          <div><dt>Numéro</dt><dd>{player.number}</dd></div>
        </dl>
      </section>
    </div>
  );
}
