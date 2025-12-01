import { createFavorite, deleteFavorite } from "../../services/entryService";

export default function FavoritesButton({ movie, favorite, refreshFilters } = {}) {

  return <button onClick={() => {
    if (!favorite) createFavorite({ movie_id: movie.id }).then(() => refreshFilters());
    else deleteFavorite(favorite.id).then(() => refreshFilters());
  }}>{favorite ? "Unfavorite" : "Favorite"}</button>;
}
