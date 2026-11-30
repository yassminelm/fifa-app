import { useState } from "react";

// liste des buteurs : on peut ajouter plusieurs fois le même joueur (plusieurs buts)
export default function ScorersField({ label, players, value, onChange, wide }) {
  const [sel, setSel] = useState("");
  const add = () => {
    if (!sel) return;
    onChange([...value, Number(sel)]);
    setSel("");
  };
  return (
    <div className={wide ? "field field-wide" : "field"}>
      <label>{label}</label>
      <div className="row">
        <select value={sel} onChange={(e) => setSel(e.target.value)}>
          <option value="">-- joueur --</option>
          {players.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
        <button type="button" className="btn" onClick={add}>+ But</button>
      </div>
      <div>
        {value.map((pid, i) => (
          <span key={i} className="chip">
            {players.find((p) => p.id === pid)?.name}{" "}
            <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))}>✕</button>
          </span>
        ))}
      </div>
    </div>
  );
}
