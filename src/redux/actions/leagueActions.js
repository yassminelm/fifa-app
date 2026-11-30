export const addLeague = (league) => ({ type: "LEAGUE_ADD", payload: league });
export const updateLeague = (league) => ({ type: "LEAGUE_UPDATE", payload: league });

// Réduit un nom en une clé simple pour comparer les championnats de l'API
// avec ceux de l'annexe (ex: "Spanish LALIGA" -> "spanishlaliga").
const key = (value) => String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");

// API -> structure attendue par l'application
const mapLeague = (league, index) => ({
  id: index + 1,
  name: league.name || league.abbreviation || `Championnat ${index + 1}`,
  country: (typeof league.country === "object" ? league.country?.name : league.country) || "",
  season: league.season?.display_name || league.season?.name || league.name || "",
  year: Number(league.season?.year || league.year) || 2026,
  statistics: { matchs: 0, clubs: 0 },
  status: "active",
});

// Thunk : récupère les championnats depuis l'API.
// On garde les championnats déjà présents (annexe) pour que les clubs et les
// matchs restent liés aux bons identifiants, et on met à jour leur saison.
export const fetchLeagues = () => async (dispatch, getState) => {
  try {
    const response = await fetch("https://worldcup26.ir/get/soccer/leagues");
    if (!response.ok) throw new Error("API indisponible");

    const json = await response.json();
    const list = Array.isArray(json) ? json : json.leagues || json.data || [];
    const apiLeagues = list.map(mapLeague);
    const current = getState().league.leagues;

    const leagues = current.length
      ? current.map((base) => {
          const found = apiLeagues.find(
            (l) => key(l.name).includes(key(base.name)) || key(base.name).includes(key(l.name))
          );
          return found
            ? { ...base, season: found.season || base.season, year: found.year || base.year }
            : base;
        })
      : apiLeagues;

    dispatch({ type: "LEAGUES_SET", payload: leagues });
  } catch (error) {
    // API indisponible : on garde les données de l'annexe.
    console.warn("API des championnats indisponible :", error.message);
  }
};
