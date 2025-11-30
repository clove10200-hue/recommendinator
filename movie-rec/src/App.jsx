import { useState, useMemo } from "react";
import "./App.css";
import { AuthButtons } from "./components/Auth.jsx";
import { searchMovies, tmdbAPIFetchable } from "../services/APIService.js";
import { useAuthentication } from "../services/authService.js";
import cachedData from "./data.json";
import Searchmenu from "./components/SearchMenu.jsx";
import FavoritesButton from "./components/FavoritesButton";
import BlacklistButton from "./components/BlacklistButton";

function App() {
  const [data, setData] = useState(cachedData);
  const results = useMemo(() => data.results || [], [data]);
  const [query, setQuery] = useState("");
  const canFetch = tmdbAPIFetchable();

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
        {canFetch && results.map((movie) => <MovieCard key={movie.id} movie={movie} />)}
      </main>
    </div>
  );
}

/**
 * The movie card component
 * @param {Record<string,Record<string,string>>} options
 * @returns {JSX.Element} The movie card component
 */
function MovieCard({ movie } = {}) {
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
        <FavoritesButton movie={entry} />
        <BlacklistButton movie={entry} />
      </div>
    </div>
  );
}

export default App;
