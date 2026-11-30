import { useState } from "react";
import { useSelector } from "react-redux";
import ListToolbar from "../../components/ListToolbar";
import PlayerCard from "../../components/PlayerCard";
import useListControls from "../../utils/useListControls";
import { sortItems } from "../../utils/helpers";

export default function PlayerList() {
  const players = useSelector((s) => s.player.players);
  const clubs = useSelector((s) => s.club.clubs);
  const ctl = useListControls("name");
  const [clubId, setClubId] = useState("");

  const shown = sortItems(
    players.filter(
      (p) =>
        p.name.toLowerCase().includes(ctl.search.toLowerCase()) &&
        (!clubId || p.clubId === Number(clubId))
    ),
    ctl.sortBy,
    ctl.dir
  );

  return (
    <div className="page">
      <ListToolbar
        {...ctl}
        title="Joueurs"
        total={players.length}
        addPath="/addplayer"
        addLabel="Ajouter un joueur"
        sortOptions={[{ value: "name", label: "nom" }, { value: "age", label: "âge" }, { value: "number", label: "numéro" }]}
      >
        <select value={clubId} onChange={(e) => setClubId(e.target.value)}>
          <option value="">Tous les clubs</option>
          {clubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </ListToolbar>
      <div className="grid">{shown.map((p) => <PlayerCard key={p.id} player={p} />)}</div>
    </div>
  );
}
