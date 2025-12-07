import { createFavorite} from "../../services/entryService";

export default function FavoritesButton({ movie, refreshFilters } = {}) {

  return <button onClick={() => {
  createFavorite(movie).then(() => refreshFilters());
  }}>{"Favorite"}</button>;
}
