import { useState, useMemo, useEffect } from "react";
import "./App.css";
import { AuthButtons } from "./components/Auth.jsx";
import { tmdbAPIFetchable } from "../services/APIService.js";
import { useAuthentication } from "../services/authService.js";
import cachedData from "./data.json";
import SearchMenu from "./components/SearchMenu.jsx";
import { fetchAllBlacklists, fetchAllFavorites } from "../services/entryService.js";
import MovieCard from "./components/MovieCard.jsx";

function App() {
  const [data, setData] = useState(cachedData);
  const [favorites, setFavorites] = useState(null);
  const [blacklist, setBlacklist] = useState(null);
  const results = useMemo(
    () => data.results.filter((movie) => !(blacklist || []).some((b) => b.tmdb_id === movie.id)) || [],
    [data, blacklist],
  );
  const canFetch = tmdbAPIFetchable();
  const user = useAuthentication();
  const canLoad = useMemo(() => canFetch && user && blacklist != null && favorites != null, [canFetch, user, blacklist, favorites]);

  function refreshFilters() {
    if (!(canFetch && user)) {
      setBlacklist(null);
      setFavorites(null);
      return;
    }
    fetchAllBlacklists(user.auth.currentUser.uid).then((b) => setBlacklist(b));
    fetchAllFavorites(user.auth.currentUser.uid).then((f) => setFavorites(f));
    // console.log("blacklist is before: ", blacklist)
    // console.log("favorites is before: ", favorites)
  }
  useEffect(() => refreshFilters(), [canFetch, user]);

  return (
    <div className="container">
      <nav className="header">
        <span>Movie Recommend-inator</span>
        <AuthButtons />
      </nav>
      <div className="menu">
        <SearchMenu data={data} setData={setData} favorites={favorites} refreshFilters={refreshFilters} />
      </div>
      <main className="content">
        {canFetch || (
          <span className="error-message">TMDB API key not found. Please set it in the environment variables to enable live fetching.</span>
        )}
        {canFetch && !user && <span className="error-message">Log in to enable adding movies to your favorites and blacklist.</span>}
        {canFetch && user && (blacklist == null || favorites == null) && (
          <span className="error-message">There seems to have been an error with your authentication.</span>
        )}
        {canLoad &&
          results.map((movie) => <MovieCard key={movie.id} movie={movie} refreshFilters={refreshFilters} favorites={favorites} />)}
      </main>
    </div>
  );
}

export default App;
