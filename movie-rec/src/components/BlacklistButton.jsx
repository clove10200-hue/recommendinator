import { createBlacklist, deleteBlacklist } from "../../services/entryService";
import { useState } from "react";

export default function BlacklistButton({ movie, refreshFilters } = {}) {
  const [blacklisted, setBlacklisted] = useState(false);
  return (
    <button
      onClick={() => {
        if (!blacklisted) createBlacklist(movie).then(() => setBlacklisted(true));
        else deleteBlacklist(movie).then(() => setBlacklisted(false));
      }}
    >
      {blacklisted ? "Un-" : ""}Blacklist
    </button>
  );
}
