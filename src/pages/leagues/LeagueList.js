import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { FaEdit, FaEye } from "react-icons/fa";
import ListToolbar from "../../components/ListToolbar";
import useListControls from "../../utils/useListControls";
import { initials, sortItems } from "../../utils/helpers";

export default function LeagueList() {
  const leagues = useSelector((s) => s.league.leagues);
  const ctl = useListControls("name");
  const [status, setStatus] = useState("");

  const shown = sortItems(
    leagues.filter(
      (l) =>
        `${l.name} ${l.country}`.toLowerCase().includes(ctl.search.toLowerCase()) &&
        (!status || l.status === status)
    ),
    ctl.sortBy,
    ctl.dir
  );

  return (
    <div className="page">
      <ListToolbar
        {...ctl}
        title="Championnats"
        total={leagues.length}
        addPath="/addLeague"
        addLabel="Ajouter un championnat"
        sortOptions={[{ value: "name", label: "nom" }, { value: "country", label: "pays" }, { value: "year", label: "année" }]}
      >
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filtrer par statut">
          <option value="">Tous les statuts</option>
          <option value="active">active</option>
          <option value="suspendu">suspendu</option>
        </select>
      </ListToolbar>

      <div className="grid">
        {shown.map((l) => (
          <article className="card league-card" key={l.id}>
            <div className="card-top">
              <span className="crest">{initials(l.name)}</span>
              <span className={`pill ${l.status === "active" ? "pill-green" : "pill-muted"}`}>{l.status}</span>
            </div>
            <span className="card-eyebrow">{l.country} · {l.year}</span>
            <h3 className="card-title">{l.name}</h3>
            <p className="card-sub">{l.season}</p>
            <div className="card-actions">
              <Link className="btn" to={`/leagues/${l.id}/edit`}><FaEdit /> Modifier</Link>
              <Link className="btn btn-primary" to={`/leagues/${l.id}`}><FaEye /> Détail</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
