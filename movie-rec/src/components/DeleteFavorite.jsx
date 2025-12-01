import { deleteFavorite } from "../../services/entryService";

export default function DeleteFavorite({ name } = {}) {
  return <button onClick={() => deleteFavorite(name)}>Blacklist</button>;
}
