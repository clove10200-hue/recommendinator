import { deleteBlacklist } from "../../services/entryService";

export default function DeleteBlacklist({ name } = {}) {
  return <button onClick={() => deleteBlacklist(name)}>Blacklist</button>;
}
