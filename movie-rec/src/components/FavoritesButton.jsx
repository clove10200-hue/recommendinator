import { createFavorite } from "../../services/entryService";

export default function FavoritesButton({ movie } = {}) {
  return <button onClick={() => createFavorite(movie)}>Favorite</button>;
}
