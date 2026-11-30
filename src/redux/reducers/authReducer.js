// Un compte de démonstration permet de tester l'application tout de suite.
// L'inscription reste disponible pour créer d'autres utilisateurs.
const initialState = {
  isAuthenticated: false,
  user: null,
  users: [
    {
      nom: "Admin",
      prenom: "Admin",
      username: "admin",
      email: "admin@example.com",
      password: "admin",
    },
  ],
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case "AUTH_REGISTER":
      return { ...state, users: [...state.users, action.payload] };
    case "AUTH_LOGIN":
      return { ...state, isAuthenticated: true, user: action.payload };
    case "AUTH_LOGOUT":
      return { ...state, isAuthenticated: false, user: null };
    default:
      return state;
  }
}
