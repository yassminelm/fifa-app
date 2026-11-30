// Données initiales des matchs (annexe du TP)
const initialMatchs = [
  { id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2, date: "2026-01-10", homeScore: 2, awayScore: 1, homeScorers: [1, 2], awayScorers: [3], stadium: "Etihad Stadium", duration: 90, status: "Terminé" },
  { id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4, date: "2026-01-15", homeScore: 2, awayScore: 2, homeScorers: [4, 4], awayScorers: [5, 5], stadium: "Santiago Bernabéu", duration: 90, status: "Terminé" },
  { id: 3, leagueId: 3, homeClubId: 5, awayClubId: 6, date: "2026-11-22", homeScore: null, awayScore: null, homeScorers: [], awayScorers: [], stadium: "Stade Mohammed V", duration: 0, status: "À venir" },
  { id: 4, leagueId: 4, homeClubId: 7, awayClubId: 3, date: "2026-11-25", homeScore: null, awayScore: null, homeScorers: [], awayScorers: [], stadium: "San Siro", duration: 0, status: "À venir" },
  { id: 5, leagueId: 1, homeClubId: 2, awayClubId: 1, date: "2026-11-28", homeScore: null, awayScore: null, homeScorers: [], awayScorers: [], stadium: "Emirates Stadium", duration: 0, status: "À venir" },
];

const initialState = { matchs: initialMatchs };
const nextId = (list) => Math.max(0, ...list.map((x) => x.id)) + 1;

export default function matchReducer(state = initialState, action) {
  switch (action.type) {
    case "MATCH_ADD":
      return { ...state, matchs: [...state.matchs, { ...action.payload, id: nextId(state.matchs) }] };
    case "MATCH_UPDATE":
      return { ...state, matchs: state.matchs.map((m) => (m.id === action.payload.id ? action.payload : m)) };
    default:
      return state;
  }
}
