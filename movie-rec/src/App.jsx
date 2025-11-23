import { useState, useMemo, useEffect } from "react";
import "./App.css";
import { AuthButtons } from "./components/Auth.jsx";
import { discoverMovies, searchMovies, tmdbAPIFetchable } from "../services/APIService.js";
import cachedData from "./data.json";
import Searchmenu from "./components/SearchMenu.jsx";

function App() {
  const [data, setData] = useState(cachedData);
  const results = useMemo(() => data.results || [], [data]);
  const [query, setQuery] = useState("");
  const [canFetch, setCanFetch] = useState(false);

  useEffect(() => {
    setCanFetch(tmdbAPIFetchable());
  }, [])

  // useEffect(() => {
  //   discoverMovies({
  //     query: "bruce allmighty",
  //   }).then((r) => {
  //     if (!r) return;
  //     setData(r);
  //   });
  // }, []);

  return (
    <div className="container">
      <div className="header">
        <span>Movie Recommend-inator</span>
        <AuthButtons />
      </div>
      <div className="menu">
        <input type="text" placeholder="Search for a movie..." value={query} onChange={(e) => setQuery(e.target.value)} />
        <button onClick={() => {
          searchMovies({ query }).then((r) => {
            if (!r) return;
            setData(r);
          })
        }}>Search</button>
        <Searchmenu/>
      </div>
      <main className="content">
        {canFetch || <div className="warning">TMDB API key not found. Please set it in the environment variables to enable live fetching.</div>}
        {canFetch && results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </main>
    </div>
  );
}

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt="Movie Poster"
      />
      <div className="movie-info">
        <h2>{movie.original_title}</h2>
        <p>{movie.overview}</p>
      </div>
      <div className="movie-action">
        <button>Blacklist</button>
      </div>
    </div>
  );
}

export default App;
