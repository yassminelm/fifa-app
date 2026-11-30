import { FaFutbol } from "react-icons/fa";

export default function About() {
  return (
    <div className="page about">
      <header className="hero about-hero">
        <div className="hero-copy">
          <p className="eyebrow">À propos</p>
          <h1>Une fédération,<br />un seul terrain.</h1>
          <p className="lede">
            Cette application permet de centraliser la gestion des compétitions :
            championnats, clubs, joueurs et matchs de la saison.
          </p>
        </div>
        <div className="hero-mark" aria-hidden="true">
          <FaFutbol />
          <span>FIFA · 2026</span>
        </div>
      </header>

      <section className="section">
        <div className="section-head">
          <div><p className="eyebrow">Mission</p><h2>Gérer, suivre, célébrer</h2></div>
        </div>
        <div className="about-grid">
          <article className="about-card">
            <span className="about-index">01</span>
            <h3>Compétitions</h3>
            <p>Consulter, ajouter et modifier les championnats, leur pays et leur saison.</p>
          </article>
          <article className="about-card">
            <span className="about-index">02</span>
            <h3>Effectifs</h3>
            <p>Suivre les clubs, les joueurs, les postes et les numéros de maillot.</p>
          </article>
          <article className="about-card">
            <span className="about-index">03</span>
            <h3>Calendrier</h3>
            <p>Programmer les rencontres, enregistrer les scores, les buteurs et la durée.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div><p className="eyebrow">Technique</p><h2>Sous le capot</h2></div>
        </div>
        <p className="about-text">
          L’interface repose sur React 18 et React Router. L’état global est géré par
          Redux avec <code>combineReducers</code>, des actions asynchrones via
          <code> redux-thunk</code> et un middleware de journalisation écrit à la main.
          Les données sont stockées côté client : un rechargement réinitialise la saison.
        </p>
      </section>
    </div>
  );
}
