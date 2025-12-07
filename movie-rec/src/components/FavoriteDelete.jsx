import { deleteFavorite } from "../../services/entryService";

export default function FavoriteDelete({favID} = {}) {

  return <button onClick={() => {
  deleteFavorite(favID);
  }}>Unfavorite</button>;
}