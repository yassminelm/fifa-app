import { useEffect } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { setNavigator } from "./utils/navigation";
import { fetchLeagues } from "./redux/actions/leagueActions";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Logout from "./pages/Logout";
import LeagueList from "./pages/leagues/LeagueList";
import LeagueDetail from "./pages/leagues/LeagueDetail";
import LeagueForm from "./pages/leagues/LeagueForm";
import ClubList from "./pages/clubs/ClubList";
import ClubDetail from "./pages/clubs/ClubDetail";
import ClubForm from "./pages/clubs/ClubForm";
import PlayerList from "./pages/players/PlayerList";
import PlayerDetail from "./pages/players/PlayerDetail";
import PlayerForm from "./pages/players/PlayerForm";
import MatchList from "./pages/matchs/MatchList";
import MatchDetail from "./pages/matchs/MatchDetail";
import MatchForm from "./pages/matchs/MatchForm";

const P = (el) => <ProtectedRoute>{el}</ProtectedRoute>;

export default function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    setNavigator(navigate); // utilisé par le loggerMiddleware pour rediriger
  }, [navigate]);

  useEffect(() => {
    dispatch(fetchLeagues()); // données initiales depuis l'API
  }, [dispatch]);

  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/logout" element={<Logout />} />

          <Route path="/" element={P(<Home />)} />
          <Route path="/about" element={P(<About />)} />

          <Route path="/leagues" element={P(<LeagueList />)} />
          <Route path="/leagues/:id" element={P(<LeagueDetail />)} />
          <Route path="/addLeague" element={P(<LeagueForm />)} />
          <Route path="/leagues/:id/edit" element={P(<LeagueForm />)} />

          <Route path="/clubs" element={P(<ClubList />)} />
          <Route path="/clubs/:id" element={P(<ClubDetail />)} />
          <Route path="/addclub" element={P(<ClubForm />)} />
          <Route path="/clubs/:id/edit" element={P(<ClubForm />)} />

          <Route path="/players" element={P(<PlayerList />)} />
          <Route path="/players/:id" element={P(<PlayerDetail />)} />
          <Route path="/addplayer" element={P(<PlayerForm />)} />
          <Route path="/players/:id/edit" element={P(<PlayerForm />)} />

          <Route path="/matchs" element={P(<MatchList />)} />
          <Route path="/matchs/:id" element={P(<MatchDetail />)} />
          <Route path="/addMatch" element={P(<MatchForm />)} />
          <Route path="/matchs/:id/edit" element={P(<MatchForm />)} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}
