// Données initiales des championnats (annexe du TP)
const initialLeagues = [
  { id: 1, name: "Premier League", country: "Angleterre", season: "2026-27 English Premier League", year: 2026, statistics: { matchs: 15, clubs: 20 }, status: "active" },
  { id: 2, name: "La Liga", country: "Espagne", season: "2026-27 Spanish LALIGA", year: 2026, statistics: { matchs: 15, clubs: 20 }, status: "active" },
  { id: 3, name: "Botola Pro", country: "Maroc", season: "2026-27 Botola", year: 2026, statistics: { matchs: 15, clubs: 20 }, status: "active" },
  { id: 4, name: "Serie A", country: "Italie", season: "2026-27 Italian Serie a", year: 2026, statistics: { matchs: 15, clubs: 20 }, status: "suspendu" },
];

// Données de l'annexe au départ, puis mises à jour par fetchLeagues (API).
const initialState = { leagues: initialLeagues };
const nextId = (list) => Math.max(0, ...list.map((x) => x.id)) + 1;

export default function leagueReducer(state = initialState, action) {
  switch (action.type) {
    case "LEAGUES_SET":
      return { ...state, leagues: action.payload };
    case "LEAGUE_ADD":
      return { ...state, leagues: [...state.leagues, { ...action.payload, id: nextId(state.leagues) }] };
    case "LEAGUE_UPDATE":
      return { ...state, leagues: state.leagues.map((l) => (l.id === action.payload.id ? action.payload : l)) };
    default:
      return state;
  }
}
