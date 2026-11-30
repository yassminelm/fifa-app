import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { addClub, updateClub } from "../../redux/actions/clubActions";
import { byId } from "../../utils/helpers";

export default function ClubForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const existing = useSelector((s) => (id ? byId(s.club.clubs, id) : null));
  const leagues = useSelector((s) => s.league.leagues);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [form, setForm] = useState(
    existing || { name: "", abbreviation: "", country: "", city: "", logo: "", leagueId: leagues[0]?.id || "" }
  );

  if (isEdit && !existing) return <p>Club introuvable. <Link to="/clubs">Retour</Link></p>;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.abbreviation || !form.country || !form.city || !form.leagueId)
      return setError("Veuillez remplir tous les champs");
    const club = { ...form, leagueId: Number(form.leagueId) };
    dispatch(isEdit ? updateClub(club) : addClub(club));
    navigate("/clubs");
  };

  return (
    <div className="page">
      <Link className="back-link" to="/clubs">← Retour aux clubs</Link>
      <form className="form" onSubmit={handleSubmit}>
        <header className="form-head">
          <p className="eyebrow">Club</p>
          <h1>{isEdit ? "Modifier" : "Ajouter"} un club</h1>
          <p className="form-sub">Identité du club et championnat de rattachement.</p>
        </header>

        <div className="form-grid">
          <div className="field"><label>Nom</label><input name="name" value={form.name} onChange={handleChange} /></div>
          <div className="field"><label>Abréviation</label><input name="abbreviation" value={form.abbreviation} onChange={handleChange} /></div>
          <div className="field"><label>Pays</label><input name="country" value={form.country} onChange={handleChange} /></div>
          <div className="field"><label>Ville</label><input name="city" value={form.city} onChange={handleChange} /></div>
          <div className="field field-wide"><label>Logo (URL)</label><input name="logo" value={form.logo} onChange={handleChange} placeholder="https://…" /></div>
          <div className="field field-wide">
            <label>Championnat</label>
            <select name="leagueId" value={form.leagueId} onChange={handleChange}>
              {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </div>
        </div>

        {error && <p className="error">{error}</p>}
        <div className="form-actions">
          <Link className="btn" to="/clubs">Annuler</Link>
          <button className="btn btn-primary" type="submit">Enregistrer</button>
        </div>
      </form>
    </div>
  );
}
