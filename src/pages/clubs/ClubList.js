import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaEdit, FaEye } from "react-icons/fa";
import ListToolbar from "../../components/ListToolbar";
import useListControls from "../../utils/useListControls";
import { avatar, byId, sortItems } from "../../utils/helpers";

export default function ClubList() {
  const clubs = useSelector((s) => s.club.clubs);
  const leagues = useSelector((s) => s.league.leagues);
  const players = useSelector((s) => s.player.players);
  const ctl = useListControls("name");
  const [leagueId, setLeagueId] = useState("");
  const [minPlayers, setMinPlayers] = useState("");

  const withCount = clubs.map((c) => ({ ...c, playersCount: players.filter((p) => p.clubId === c.id).length }));

  const shown = sortItems(
    withCount.filter(
      (c) =>
        c.name.toLowerCase().includes(ctl.search.toLowerCase()) &&
        (!leagueId || c.leagueId === Number(leagueId)) &&
        (!minPlayers || c.playersCount >= Number(minPlayers))
    ),
    ctl.sortBy,
    ctl.dir
  );

  return (
    <div className="page">
      <ListToolbar
        {...ctl}
        title="Clubs"
        total={clubs.length}
        addPath="/addclub"
        addLabel="Ajouter un club"
        sortOptions={[{ value: "name", label: "nom" }, { value: "playersCount", label: "nombre de joueurs" }]}
      >
        <select value={leagueId} onChange={(e) => setLeagueId(e.target.value)} aria-label="Filtrer par championnat">
          <option value="">Tous les championnats</option>
          {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
        </select>
        <input type="number" min="0" placeholder="Nb joueurs min." value={minPlayers} onChange={(e) => setMinPlayers(e.target.value)} />
      </ListToolbar>

      <div className="grid">
        {shown.map((c) => (
          <article className="card club-card" key={c.id}>
            <div className="club-head">
              <img className="club-logo" src={c.logo || avatar(c.name)} alt={c.name} />
              <span className="club-abbr">{c.abbreviation}</span>
            </div>
            <h3 className="card-title">{c.name}</h3>
            <p className="card-meta">{c.city} · {c.country}</p>
            <p className="card-sub">{byId(leagues, c.leagueId)?.name || "Championnat inconnu"}</p>
            <p className="club-count"><strong>{c.playersCount}</strong> joueur{c.playersCount > 1 ? "s" : ""}</p>
            <div className="card-actions">
              <Link className="btn" to={`/clubs/${c.id}/edit`}><FaEdit /> Modifier</Link>
              <Link className="btn btn-primary" to={`/clubs/${c.id}`}><FaEye /> Détail</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
