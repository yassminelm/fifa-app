import { redirectTo } from "../../utils/navigation";

// Actions autorisées sans être connecté (sinon redirection vers /login)
const PUBLIC_ACTIONS = ["AUTH_LOGIN", "AUTH_REGISTER", "AUTH_LOGOUT", "LEAGUES_SET"];

// Middleware maison : affiche chaque action et vérifie l'authentification.
const loggerMiddleware = (store) => (next) => (action) => {
  console.group(action.type);
  console.log("action :", action);
  console.log("état avant :", store.getState());

  if (!store.getState().auth.isAuthenticated && !PUBLIC_ACTIONS.includes(action.type)) {
    console.warn("Utilisateur non connecté : redirection vers /login");
    redirectTo("/login");
  }

  const result = next(action);
  console.log("état après :", store.getState());
  console.groupEnd();
  return result;
};

export default loggerMiddleware;
