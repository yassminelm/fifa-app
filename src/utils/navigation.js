// Permet au middleware (hors composant React) de rediriger avec React Router
let navigator = null;
export const setNavigator = (fn) => { navigator = fn; };
export const redirectTo = (path) => { if (navigator) navigator(path); };
