import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addPlayer, updatePlayer } from "../../redux/actions/playerActions";
import { byId } from "../../utils/helpers";

export default function PlayerForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const existing = useSelector((s) => (id ? byId(s.player.players, id) : null));
  const clubs = useSelector((s) => s.club.clubs);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState(
    existing || { name: "", age: "", position: "Attaquant", number: "", country: "", photo: "", clubId: clubs[0]?.id || "" }
  );

  if (isEdit && !existing) return <p>Joueur introuvable. <Link to="/players">Retour</Link></p>;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.number || !form.country || !form.clubId)
      return setError("Veuillez remplir tous les champs");
    const player = { ...form, age: Number(form.age), number: Number(form.number), clubId: Number(form.clubId) };
    dispatch(isEdit ? updatePlayer(player) : addPlayer(player));
    navigate("/players");
  };

  return (
    <div className="page">
      <Link className="back-link" to="/players">← Retour aux joueurs</Link>
      <form className="form" onSubmit={handleSubmit}>
        <header className="form-head">
          <p className="eyebrow">Joueur</p>
          <h1>{isEdit ? "Modifier" : "Ajouter"} un joueur</h1>
          <p className="form-sub">Fiche du joueur et club actuel.</p>
        </header>

        <div className="form-grid">
          <div className="field field-wide"><label>Nom</label><input name="name" value={form.name} onChange={handleChange} /></div>
          <div className="field"><label>Âge</label><input type="number" name="age" value={form.age} onChange={handleChange} /></div>
          <div className="field"><label>Numéro de maillot</label><input type="number" name="number" value={form.number} onChange={handleChange} /></div>
          <div className="field">
            <label>Poste</label>
            <select name="position" value={form.position} onChange={handleChange}>
              <option>Gardien</option><option>Défenseur</option><option>Milieu</option><option>Attaquant</option>
            </select>
          </div>
          <div className="field"><label>Pays d'origine</label><input name="country" value={form.country} onChange={handleChange} /></div>
          <div className="field field-wide"><label>Photo (URL)</label><input name="photo" value={form.photo} onChange={handleChange} placeholder="https://…" /></div>
          <div className="field field-wide">
            <label>Club</label>
            <select name="clubId" value={form.clubId} onChange={handleChange}>
              {clubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>

        {error && <p className="error">{error}</p>}
        <div className="form-actions">
          <Link className="btn" to="/players">Annuler</Link>
          <button className="btn btn-primary" type="submit">Enregistrer</button>
        </div>
      </form>
    </div>
  );
}
