# TP 9 - FIFA (React 18 + Redux classique)

Application de gestion des championnats, clubs, joueurs et matchs d'une fédération de football.

Stack : **React 18**, **Redux** (`combineReducers`), **redux-thunk**, un **loggerMiddleware** écrit à la main, **React Router 6** et **react-icons**.

## Lancer le projet

```bash
npm install
npm start
```

1. Ouvrir `http://localhost:3000` : la page de **connexion** s'affiche.
2. Se connecter avec le compte de démonstration **`admin` / `admin`**.
3. Un lien d'inscription permet aussi de créer d'autres comptes.

> Toutes les données sont stockées dans le store Redux côté client : un rechargement de la page remet les données initiales.

## Fonctionnalités

- **Authentification** : inscription, connexion, déconnexion.
- **Accueil** : dashboard (championnats, clubs, matchs à venir, joueurs) + les 5 prochains matchs.
- **Championnats** : liste, détail (statistiques, pays, saison), ajout et modification.
- **Clubs** : liste filtrable par championnat et nombre de joueurs, détail (statistiques, logo, effectif), ajout et modification.
- **Joueurs** : liste filtrable par club, détail (matchs, buts, photo, poste, numéro), ajout et modification.
- **Matchs** : liste, détail (vainqueur, stade, score, buteurs, durée), ajout et modification du score.
- **Filtres et tri** sur chaque page de liste.
- Les données des championnats sont récupérées depuis l'API `https://worldcup26.ir/get/soccer/leagues` (avec les données de l'annexe en secours).

## Routes

| Route | Page |
| --- | --- |
| `/` | Accueil |
| `/about` | À propos |
| `/login` | Connexion |
| `/register` | Inscription |
| `/logout` | Déconnexion |
| `/leagues` | Liste des championnats |
| `/leagues/:id` | Détail d'un championnat |
| `/addLeague` | Ajouter un championnat |
| `/leagues/:id/edit` | Modifier un championnat |
| `/clubs` | Liste des clubs |
| `/clubs/:id` | Détail d'un club |
| `/addclub` | Ajouter un club |
| `/clubs/:id/edit` | Modifier un club |
| `/players` | Liste des joueurs |
| `/players/:id` | Détail d'un joueur |
| `/addplayer` | Ajouter un joueur |
| `/players/:id/edit` | Modifier un joueur |
| `/matchs` | Liste des matchs |
| `/matchs/:id` | Détail d'un match |
| `/addMatch` | Ajouter un match |
| `/matchs/:id/edit` | Modifier un match |

## Structure

```
src/
  utils/                       -> helpers, navigation, hook des filtres
  components/                  -> Navbar, ProtectedRoute, cartes, toolbar
  redux/
    actions/                   -> actions (thunks inclus)
    reducers/                  -> league, club, player, match, auth (données initiales incluses)
    middlewares/loggerMiddleware.js
    store.js                   -> applyMiddleware(thunk, loggerMiddleware)
  pages/                       -> Home, About, Login, Register, Logout + leagues/clubs/players/matchs
```

## Captures d'écran

### Connexion
![login](screenshots/login.png)

### Inscription
![register](screenshots/register.png)

### Accueil
![accueil](screenshots/home.png)

### Championnats
![liste des championnats](screenshots/leagues.png)
![détail d'un championnat](screenshots/league-detail.png)
![formulaire championnat](screenshots/league-form.png)

### Clubs
![liste des clubs](screenshots/clubs.png)
![détail d'un club](screenshots/club-detail.png)

### Joueurs
![liste des joueurs](screenshots/players.png)
![détail d'un joueur](screenshots/player-detail.png)

### Matchs
![liste des matchs](screenshots/matchs.png)
![détail d'un match](screenshots/match-detail.png)
![formulaire match](screenshots/match-form.png)
![modification du score](screenshots/match-edit.png)
