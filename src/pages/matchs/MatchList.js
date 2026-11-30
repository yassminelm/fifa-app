import { useState } from "react";
import { useSelector } from "react-redux";
import ListToolbar from "../../components/ListToolbar";
import MatchCard from "../../components/MatchCard";
import useListControls from "../../utils/useListControls";
import { clubName, sortItems, STATUS } from "../../utils/helpers";

export default function MatchList() {
  const matchs = useSelector((s) => s.match.matchs);
  const clubs = useSelector((s) => s.club.clubs);
  const ctl = useListControls("date");
  const [status, setStatus] = useState("");

  const shown = sortItems(
    matchs.filter(
      (m) =>
        `${clubName(clubs, m.homeClubId)} ${clubName(clubs, m.awayClubId)}`.toLowerCase().includes(ctl.search.toLowerCase()) &&
        (!status || m.status === status)
    ),
    ctl.sortBy,
    ctl.dir
  );

  return (
    <div className="page">
      <ListToolbar
        {...ctl}
        title="Matchs"
        total={matchs.length}
        addPath="/addMatch"
        addLabel="Ajouter un match"
        sortOptions={[{ value: "date", label: "date" }, { value: "status", label: "statut" }]}
      >
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Tous les statuts</option>
          {Object.values(STATUS).map((s) => <option key={s}>{s}</option>)}
        </select>
      </ListToolbar>
      <div className="grid">{shown.map((m) => <MatchCard key={m.id} match={m} />)}</div>
    </div>
  );
}
