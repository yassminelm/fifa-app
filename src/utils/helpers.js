export const STATUS = { UPCOMING: "À venir", LIVE: "En cours", DONE: "Terminé" };

export const initials = (name) =>
  String(name || "?")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

// Monogramme local (aucun appel externe) : fond vert profond, filet doré.
export const avatar = (name) => {
  const letters = initials(name);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <rect width="120" height="120" rx="14" fill="#123b2e"/>
    <rect x="7" y="7" width="106" height="106" rx="10" fill="none" stroke="#c7a252" stroke-width="2"/>
    <text x="60" y="69" text-anchor="middle" font-family="Georgia, serif" font-size="44" fill="#f6f2e9">${letters}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const byId = (list, id) => list.find((x) => x.id === Number(id));
export const clubName = (clubs, id) => byId(clubs, id)?.name || "—";
export const formatDate = (d) => (d || "").replace("T", " ");

export const sortItems = (items, key, dir = "asc") =>
  [...items].sort((a, b) => {
    const x = a[key], y = b[key];
    const r = typeof x === "number" && typeof y === "number" ? x - y : String(x ?? "").localeCompare(String(y ?? ""));
    return dir === "asc" ? r : -r;
  });

export const isFinished = (m) => m.status === STATUS.DONE;

export const winnerId = (m) => {
  if (!isFinished(m)) return null;
  if (m.homeScore > m.awayScore) return m.homeClubId;
  if (m.awayScore > m.homeScore) return m.awayClubId;
  return null;
};

export const playedMatchs = (matchs, clubId) =>
  matchs.filter((m) => isFinished(m) && (m.homeClubId === clubId || m.awayClubId === clubId));
