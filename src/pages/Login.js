import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { FaFutbol } from "react-icons/fa";
import { login } from "../redux/actions/authActions";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = dispatch(login(username, password));
    if (ok) navigate("/");
    else setError("login ou mot de passe n'est pas valide");
  };

  return (
    <div className="auth-screen">
      <aside className="auth-aside">
        <span className="auth-crest"><FaFutbol /></span>
        <p className="eyebrow">FIFA · Federation Suite</p>
        <h1>Le jeu.<br />La gestion.<br />La passion.</h1>
        <p className="auth-aside-foot">Saison 2026 — 2027</p>
      </aside>

      <div className="auth-panel">
        <div className="auth-box">
          <p className="eyebrow">Administration</p>
          <h2>Connexion</h2>
          <p className="auth-sub">Accédez à l’espace de gestion de la fédération.</p>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>Nom utilisateur</label>
              <input name="username" autoComplete="username" placeholder="admin" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>
            <div className="field">
              <label>Mot de passe</label>
              <input name="password" type="password" autoComplete="current-password" placeholder="••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && <p className="error">{error}</p>}
            <button className="btn btn-primary btn-block" type="submit">Se connecter</button>
          </form>

          <p className="hint">Compte de démonstration : <b>admin</b> / <b>admin</b></p>
          <p className="auth-switch">
            <Link to="/register">Si vous n’êtes pas inscrit, inscrivez-vous maintenant !!!</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
