// Données initiales des clubs (annexe du TP)
const initialClubs = [
  { id: 1, name: "Manchester City", abbreviation: "MCI", country: "Angleterre", city: "Manchester", logo: "", leagueId: 1 },
  { id: 2, name: "Arsenal", abbreviation: "ARS", country: "Angleterre", city: "Londres", logo: "", leagueId: 1 },
  { id: 3, name: "Real Madrid", abbreviation: "RMA", country: "Espagne", city: "Madrid", logo: "", leagueId: 2 },
  { id: 4, name: "FC Barcelona", abbreviation: "BAR", country: "Espagne", city: "Barcelone", logo: "", leagueId: 2 },
  { id: 5, name: "Wydad AC", abbreviation: "WAC", country: "Maroc", city: "Casablanca", logo: "", leagueId: 3 },
  { id: 6, name: "Raja CA", abbreviation: "RCA", country: "Maroc", city: "Casablanca", logo: "", leagueId: 3 },
  { id: 7, name: "AC Milan", abbreviation: "MIL", country: "Italie", city: "Milan", logo: "", leagueId: 4 },
];

const initialState = { clubs: initialClubs };
const nextId = (list) => Math.max(0, ...list.map((x) => x.id)) + 1;

export default function clubReducer(state = initialState, action) {
  switch (action.type) {
    case "CLUB_ADD":
      return { ...state, clubs: [...state.clubs, { ...action.payload, id: nextId(state.clubs) }] };
    case "CLUB_UPDATE":
      return { ...state, clubs: state.clubs.map((c) => (c.id === action.payload.id ? action.payload : c)) };
    default:
      return state;
  }
}
