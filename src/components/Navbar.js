import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaFutbol, FaSignOutAlt } from "react-icons/fa";
import { logout } from "../redux/actions/authActions";

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const user = useSelector((s) => s.auth.user);

  // pas de barre de navigation sur login et register
  if (pathname === "/login" || pathname === "/register") return null;

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-mark"><FaFutbol /></span>
          <span className="brand-text">
            <strong>FIFA</strong>
            <small>Federation Suite</small>
          </span>
        </Link>

        <div className="nav-links">
          <NavLink to="/" end>Accueil</NavLink>
          <NavLink to="/leagues">Championnats</NavLink>
          <NavLink to="/clubs">Clubs</NavLink>
          <NavLink to="/matchs">Matchs</NavLink>
          <NavLink to="/players">Joueurs</NavLink>
          <NavLink to="/about">À propos</NavLink>
        </div>

        <div className="nav-user">
          {user && <span className="nav-user-name">{user.prenom} {user.nom}</span>}
          <button className="btn-logout" onClick={handleLogout}>
            <FaSignOutAlt />
            <span>Déconnexion</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
