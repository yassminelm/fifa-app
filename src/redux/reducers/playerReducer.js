// Données initiales des joueurs (annexe du TP)
const initialPlayers = [
  { id: 1, name: "Erling Haaland", position: "Attaquant", clubId: 1, age: 25, number: 9, country: "Norvège", photo: "" },
  { id: 2, name: "Phil Foden", position: "Milieu", clubId: 1, age: 25, number: 47, country: "Angleterre", photo: "" },
  { id: 3, name: "Bukayo Saka", position: "Attaquant", clubId: 2, age: 24, number: 7, country: "Angleterre", photo: "" },
  { id: 4, name: "Jude Bellingham", position: "Milieu", clubId: 3, age: 22, number: 5, country: "Angleterre", photo: "" },
  { id: 5, name: "Lamine Yamal", position: "Attaquant", clubId: 4, age: 18, number: 19, country: "Espagne", photo: "" },
  { id: 6, name: "Yahia Attiyat Allah", position: "Défenseur", clubId: 5, age: 31, number: 3, country: "Maroc", photo: "" },
  { id: 7, name: "Rafael Leão", position: "Attaquant", clubId: 7, age: 26, number: 10, country: "Portugal", photo: "" },
];

const initialState = { players: initialPlayers };
const nextId = (list) => Math.max(0, ...list.map((x) => x.id)) + 1;

export default function playerReducer(state = initialState, action) {
  switch (action.type) {
    case "PLAYER_ADD":
      return { ...state, players: [...state.players, { ...action.payload, id: nextId(state.players) }] };
    case "PLAYER_UPDATE":
      return { ...state, players: state.players.map((p) => (p.id === action.payload.id ? action.payload : p)) };
    default:
      return state;
  }
}
