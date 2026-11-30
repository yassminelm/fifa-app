import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addLeague, updateLeague } from "../../redux/actions/leagueActions";
import { byId } from "../../utils/helpers";

// utilisé pour /addLeague et /leagues/:id/edit
export default function LeagueForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const existing = useSelector((s) => (id ? byId(s.league.leagues, id) : null));
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState(
    existing || { name: "", country: "", season: "", year: 2026, status: "active", statistics: { matchs: 0, clubs: 0 } }
  );

  if (isEdit && !existing) return <p>Championnat introuvable. <Link to="/leagues">Retour</Link></p>;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.country || !form.season) return setError("Veuillez remplir tous les champs");
    const league = { ...form, year: Number(form.year) };
    dispatch(isEdit ? updateLeague(league) : addLeague(league));
    navigate("/leagues");
  };

  return (
    <div className="page">
      <Link className="back-link" to="/leagues">← Retour aux championnats</Link>
      <form className="form" onSubmit={handleSubmit}>
        <header className="form-head">
          <p className="eyebrow">Championnat</p>
          <h1>{isEdit ? "Modifier" : "Ajouter"} un championnat</h1>
          <p className="form-sub">Renseignez les informations de la compétition.</p>
        </header>

        <div className="form-grid">
          <div className="field"><label>Nom</label><input name="name" value={form.name} onChange={handleChange} /></div>
          <div className="field"><label>Pays</label><input name="country" value={form.country} onChange={handleChange} /></div>
          <div className="field field-wide"><label>Saison</label><input name="season" value={form.season} onChange={handleChange} /></div>
          <div className="field"><label>Année</label><input type="number" name="year" value={form.year} onChange={handleChange} /></div>
          <div className="field">
            <label>Statut</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="active">active</option>
              <option value="suspendu">suspendu</option>
            </select>
          </div>
        </div>

        {error && <p className="error">{error}</p>}
        <div className="form-actions">
          <Link className="btn" to="/leagues">Annuler</Link>
          <button className="btn btn-primary" type="submit">Enregistrer</button>
        </div>
      </form>
    </div>
  );
}
