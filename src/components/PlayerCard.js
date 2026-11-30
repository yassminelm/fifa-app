import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaEdit, FaEye } from "react-icons/fa";
import { avatar, byId } from "../utils/helpers";

export default function PlayerCard({ player }) {
  const club = useSelector((s) => byId(s.club.clubs, player.clubId));

  return (
    <article className="card player-card">
      <div className="player-photo">
        <img src={player.photo || avatar(player.name)} alt={player.name} />
        <span className="player-number">N° {player.number}</span>
      </div>
      <div className="player-body">
        <span className="card-eyebrow">{player.position}</span>
        <h3 className="card-title">{player.name}</h3>
        <p className="card-meta">{club?.name || "Sans club"} · {player.country}</p>
      </div>
      <div className="card-actions">
        <Link className="btn" to={`/players/${player.id}/edit`}><FaEdit /> Modifier</Link>
        <Link className="btn btn-primary" to={`/players/${player.id}`}><FaEye /> Détail</Link>
      </div>
    </article>
  );
}
