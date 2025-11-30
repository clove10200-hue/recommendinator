import { createFavorite } from "../../services/entryService";

export default function FavoritesButton(favorites) {
  return <button onClick={() => createFavorite(favorites)}>Favorite</button>;
}
