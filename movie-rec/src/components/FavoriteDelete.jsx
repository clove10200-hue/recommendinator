import { deleteFavorite } from "../../services/entryService";

export default function FavoriteDelete({ favID, refreshFilters } = {}) {
  return (
    <button
      onClick={() => {
        deleteFavorite(favID).finally(() => {
          refreshFilters();
        });
      }}
    >
      Unfavorite
    </button>
  );
}
