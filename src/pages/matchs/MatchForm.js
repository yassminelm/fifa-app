import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import ScorersField from "../../components/ScorersField";
import { addMatch, updateMatch } from "../../redux/actions/matchActions";
import { byId, STATUS } from "../../utils/helpers";

// /addMatch  -> création (statut "À venir" par défaut)
// /matchs/:id/edit -> modification (score, buteurs, durée, statut)
export default function MatchForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const existing = useSelector((s) => (id ? byId(s.match.matchs, id) : null));
  const leagues = useSelector((s) => s.league.leagues);
  const clubs = useSelector((s) => s.club.clubs);
  const players = useSelector((s) => s.player.players);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const [form, setForm] = useState(
    existing
      ? {
          ...existing,
          date: existing.date.length === 10 ? existing.date + "T20:00" : existing.date,
          homeScore: existing.homeScore ?? 0,
          awayScore: existing.awayScore ?? 0,
          homeScorers: existing.homeScorers || [],
          awayScorers: existing.awayScorers || [],
          stadium: existing.stadium || "",
          duration: existing.duration || 0,
        }
      : {
          leagueId: leagues[0]?.id || "", homeClubId: "", awayClubId: "", date: "", stadium: "",
          status: STATUS.UPCOMING, homeScore: 0, awayScore: 0, homeScorers: [], awayScorers: [], duration: 0,
        }
  );

  if (isEdit && !existing) return <p>Match introuvable. <Link to="/matchs">Retour</Link></p>;

  const leagueClubs = clubs.filter((c) => c.leagueId === Number(form.leagueId));
  const homePlayers = players.filter((p) => p.clubId === Number(form.homeClubId));
  const awayPlayers = players.filter((p) => p.clubId === Number(form.awayClubId));

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleLeague = (e) =>
    setForm({ ...form, leagueId: e.target.value, homeClubId: "", awayClubId: "", homeScorers: [], awayScorers: [] });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.homeClubId || !form.awayClubId || !form.date || !form.stadium)
      return setError("Veuillez remplir tous les champs");
    if (String(form.homeClubId) === String(form.awayClubId)) return setError("Les deux clubs doivent être différents");

    const upcoming = form.status === STATUS.UPCOMING;
    const match = {
      ...form,
      leagueId: Number(form.leagueId),
      homeClubId: Number(form.homeClubId),
      awayClubId: Number(form.awayClubId),
      homeScore: upcoming ? null : Number(form.homeScore),
      awayScore: upcoming ? null : Number(form.awayScore),
      duration: upcoming ? 0 : Number(form.duration),
      homeScorers: upcoming ? [] : form.homeScorers,
      awayScorers: upcoming ? [] : form.awayScorers,
    };
    dispatch(isEdit ? updateMatch(match) : addMatch(match));
    navigate("/matchs");
  };

  return (
    <div className="page">
      <Link className="back-link" to="/matchs">← Retour aux matchs</Link>
      <form className="form" onSubmit={handleSubmit}>
        <header className="form-head">
          <p className="eyebrow">Match</p>
          <h1>{isEdit ? "Modifier" : "Ajouter"} un match</h1>
          <p className="form-sub">Affiche, terrain et résultat de la rencontre.</p>
        </header>

        <div className="form-grid">
          <div className="field field-wide">
            <label>Championnat</label>
            <select name="leagueId" value={form.leagueId} onChange={handleLeague}>
              {leagues.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Club à domicile (المستضيف)</label>
            <select name="homeClubId" value={form.homeClubId} onChange={handleChange}>
              <option value="">-- choisir --</option>
              {leagueClubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Club à l'extérieur</label>
            <select name="awayClubId" value={form.awayClubId} onChange={handleChange}>
              <option value="">-- choisir --</option>
              {leagueClubs.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Date et heure</label>
            <input type="datetime-local" name="date" value={form.date} onChange={handleChange} />
          </div>
          <div className="field">
            <label>Stade</label>
            <input name="stadium" value={form.stadium} onChange={handleChange} placeholder="Ex : Stade Mohammed V" />
          </div>

          {!isEdit && (
            <div className="field field-wide"><label>Statut</label><input value={STATUS.UPCOMING} disabled /></div>
          )}
        </div>

        {isEdit && (
          <>
            <div className="form-grid form-grid-sep">
              <div className="field">
                <label>Statut</label>
                <select name="status" value={form.status} onChange={handleChange}>
                  {Object.values(STATUS).map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              {form.status !== STATUS.UPCOMING && (
                <>
                  <div className="field"><label>Score domicile</label><input type="number" min="0" name="homeScore" value={form.homeScore} onChange={handleChange} /></div>
                  <div className="field"><label>Score extérieur</label><input type="number" min="0" name="awayScore" value={form.awayScore} onChange={handleChange} /></div>
                  <div className="field"><label>Durée jouée (minutes)</label><input type="number" min="0" name="duration" value={form.duration} onChange={handleChange} /></div>
                  <ScorersField wide label="Buteurs domicile" players={homePlayers} value={form.homeScorers} onChange={(v) => setForm({ ...form, homeScorers: v })} />
                  <ScorersField wide label="Buteurs extérieur" players={awayPlayers} value={form.awayScorers} onChange={(v) => setForm({ ...form, awayScorers: v })} />
                </>
              )}
            </div>
          </>
        )}

        {error && <p className="error">{error}</p>}
        <div className="form-actions">
          <Link className="btn" to="/matchs">Annuler</Link>
          <button className="btn btn-primary" type="submit">Enregistrer</button>
        </div>
      </form>
    </div>
  );
}
