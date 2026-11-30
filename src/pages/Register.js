import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaFutbol } from "react-icons/fa";
import { register } from "../redux/actions/authActions";

export default function Register() {
  const [form, setForm] = useState({ nom: "", prenom: "", username: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const users = useSelector((s) => s.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(form).some((v) => !v)) return setError("Tous les champs sont obligatoires");
    if (form.password !== form.confirm) return setError("Les mots de passe ne correspondent pas");
    if (users.some((u) => u.username === form.username)) return setError("Ce nom utilisateur existe déjà");
    const { confirm, ...user } = form;
    dispatch(register(user));
    navigate("/login");
  };

  return (
    <div className="auth-screen">
      <aside className="auth-aside">
        <span className="auth-crest"><FaFutbol /></span>
        <p className="eyebrow">FIFA · Federation Suite</p>
        <h1>Rejoignez<br />la fédération.</h1>
        <p className="auth-aside-foot">Saison 2026 — 2027</p>
      </aside>

      <div className="auth-panel">
        <div className="auth-box">
          <p className="eyebrow">Nouveau compte</p>
          <h2>Inscription</h2>
          <p className="auth-sub">Créez votre accès administrateur.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="field"><label>Nom</label><input name="nom" placeholder="Nom" value={form.nom} onChange={handleChange} /></div>
              <div className="field"><label>Prénom</label><input name="prenom" placeholder="Prénom" value={form.prenom} onChange={handleChange} /></div>
              <div className="field field-wide"><label>Nom utilisateur</label><input name="username" autoComplete="username" placeholder="Nom utilisateur" value={form.username} onChange={handleChange} /></div>
              <div className="field field-wide"><label>Email</label><input name="email" type="email" autoComplete="email" placeholder="Email" value={form.email} onChange={handleChange} /></div>
              <div className="field"><label>Mot de passe</label><input name="password" type="password" autoComplete="new-password" placeholder="••••••" value={form.password} onChange={handleChange} /></div>
              <div className="field"><label>Confirmation</label><input name="confirm" type="password" autoComplete="new-password" placeholder="••••••" value={form.confirm} onChange={handleChange} /></div>
            </div>
            {error && <p className="error">{error}</p>}
            <button className="btn btn-primary btn-block" type="submit">S'inscrire</button>
          </form>

          <p className="auth-switch"><Link to="/login">Retour à la connexion</Link></p>
        </div>
      </div>
    </div>
  );
}
