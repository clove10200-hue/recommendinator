import { createBlacklist } from "../../services/entryService"

export default function BlacklistButton({ movie } = {}) {
  return <button onClick={() => createBlacklist(movie)}>Blacklist</button>;
}

