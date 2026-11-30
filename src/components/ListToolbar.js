import { Link } from "react-router-dom";
import { FaPlus, FaSearch } from "react-icons/fa";

// en-tête commun des pages liste : titre, total, bouton ajouter, recherche, ordre
export default function ListToolbar({
  title, total, addPath, addLabel,
  search, setSearch, sortBy, setSortBy, dir, setDir,
  sortOptions, children,
}) {
  return (
    <div>
      <header className="page-head">
        <div>
          <p className="eyebrow">Répertoire</p>
          <h1>{title} <span className="badge">{total}</span></h1>
        </div>
        <Link className="btn btn-primary" to={addPath}><FaPlus /> {addLabel}</Link>
      </header>

      <div className="toolbar">
        <label className="search">
          <FaSearch aria-hidden="true" />
          <input placeholder="Rechercher…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
        {children}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Trier par">
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>Trier par {o.label}</option>
          ))}
        </select>
        <select value={dir} onChange={(e) => setDir(e.target.value)} aria-label="Ordre de tri">
          <option value="asc">Croissant</option>
          <option value="desc">Décroissant</option>
        </select>
      </div>
    </div>
  );
}
