import { useState, useMemo, useEffect } from "react";
import "./App.css";
import { AuthButtons } from "./components/Auth.jsx";
import { searchMovies, tmdbAPIFetchable } from "../services/APIService.js";
import { useAuthentication } from "../services/authService.js";
import cachedData from "./data.json";
import Searchmenu from "./components/SearchMenu.jsx";
import FavoritesButton from "./components/FavoritesButton";
import BlacklistButton from "./components/BlacklistButton";
import { fetchAllBlacklists, fetchAllFavorites } from "../services/entryService.js";

function App() {
  const [data, setData] = useState(cachedData);
  const [favorites, setFavorites] = useState(null);
  const [blacklist, setBlacklist] = useState(null);
  const results = useMemo(() => data.results.filter((movie) => !(blacklist||[]).some((b) => b.tmdb_id === movie.id)) || [], [data, blacklist]);
  const [query, setQuery] = useState("");
  const canFetch = tmdbAPIFetchable();
  const user = useAuthentication();
  const canLoad = useMemo(() => canFetch && user && blacklist != null && favorites != null, [canFetch, user, blacklist, favorites]);

  useEffect(() => {
    if (!(canFetch && user)) return;
    console.log("Fetching user data...", user.auth.currentUser.uid);
    fetchAllBlacklists(user.auth.currentUser.uid).then((b) => setBlacklist(b));
    fetchAllFavorites(user.auth.currentUser.uid).then((f) => setFavorites(f));
  }, [canFetch, user]);

  return (
    <div className="container">
      <nav className="header">
        <span>Movie Recommend-inator</span>
        <AuthButtons />
      </nav>
      <div className="menu">
        <input type="text" placeholder="Search for a movie..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <button
          onClick={() => {
            searchMovies({ query }).then((r) => {
              if (!r) return;
              setData(r);
            });
          }}
        >
          Search
        </button>
        <Searchmenu />
      </div>
      <main className="content">
        {canFetch || (
          <span className="error-message">TMDB API key not found. Please set it in the environment variables to enable live fetching.</span>
        )}
        {!user && <span className="error-message">Log in to enable adding movies to your favorites and blacklist.</span>}
        {(blacklist == null || favorites == null) && <span className="error-message">There seems to have been an error with your authentication.</span>}
        {canLoad && results.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              refreshFilters={() => {
                fetchAllBlacklists().then((b) => setBlacklist(b));
                fetchAllFavorites().then((f) => setFavorites(f));
              }}
              favorite={(favorites || []).some((f) => f.tmdb_id === movie.id)}
            />
          ))}
      </main>
    </div>
  );
}

/**
 * The movie card component
 * @param {Record<string,Record<string,string>>} options
 * @returns {JSX.Element} The movie card component
 */
function MovieCard({ movie, favorite, refreshFilters } = {}) {
  const user = useAuthentication();
  if (!user)
    return (
      <div className="movie-card">
        <p>Please log in to see movie details.</p>
      </div>
    );

  const entry = {
    user_id: user ? user.uid : null,
    name: movie.original_title,
    description: movie.overview,
    poster_path: movie.poster_path,
    tmdb_id: movie.id,
  };

  return (
    <div className="movie-card">
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt="Movie Poster" />
      <div className="movie-info">
        <h2>{movie.original_title}</h2>
        <p>{movie.overview}</p>
      </div>
      <div className="movie-action">
        <FavoritesButton movie={entry} refreshFilters={refreshFilters} favorite={favorite} />
        <BlacklistButton movie={entry} refreshFilters={refreshFilters} />
      </div>
    </div>
  );
}

export default App;
