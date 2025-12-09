import FavoritesButton from "./FavoritesButton";
import BlacklistButton from "./BlacklistButton";
import { useMemo } from "react";
import { useAuthentication } from "../../services/authService.js";

/**
 * The movie card component
 * @param {Record<string,Record<string,string>>} options
 * @returns {JSX.Element} The movie card component
 */
export default function MovieCard({ movie, favorites, refreshFilters } = {}) {
  const favorite = useMemo(() => (favorites || []).find((f) => f.tmdb_id === movie.id), [favorites, movie]);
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
