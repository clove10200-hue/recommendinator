import { useState, useMemo } from "react";
import "./App.css";
import { AuthButtons } from "./components/Auth.jsx";
import { discoverMovies } from "../services/APIService.js";
import cachedData from "./data.json";

function App() {
  const [data, setData] = useState(cachedData);
  const results = useMemo(() => data.results || [], [data]);

  // useEffect(() => {
  //   discoverMovies({
  //     query: "bruce allmighty",
  //   }).then((r) => {
  //     if (!r) return;
  //     setResults(r.results);
  //   });
  // }, []);

  return (
    <div className="grid-2rows">
      <nav className="flex">
        <span>Movie Recommend-inator</span>
        <AuthButtons />
      </nav>
      <aside>
        <input type="text" placeholder="Search for a movie..." />
        <button>Search</button>
      </aside>
      <main className="flex">
        {results.map((movie) => (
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
