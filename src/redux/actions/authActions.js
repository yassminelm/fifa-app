export const register = (user) => ({ type: "AUTH_REGISTER", payload: user });

// thunk : vérifie les coordonnées dans la liste des utilisateurs
export const login = (username, password) => (dispatch, getState) => {
  const found = getState().auth.users.find(
    (u) => u.username === username && u.password === password
  );
  if (found) {
    dispatch({ type: "AUTH_LOGIN", payload: found });
    return true;
  }
  return false;
};

export const logout = () => ({ type: "AUTH_LOGOUT" });
