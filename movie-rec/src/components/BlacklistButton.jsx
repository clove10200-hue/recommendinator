import { createBlacklist, deleteBlacklist } from "../../services/entryService";
import { useState } from "react";

export default function BlacklistButton({ movie } = {}) {
  const [blacklisted, setBlacklisted] = useState(false);
  return (
    <button
      onClick={() => {
        if (!blacklisted) createBlacklist(movie).finally(() => setBlacklisted(true));
        else deleteBlacklist(movie).finally(() => setBlacklisted(false));
      }}
    >
      {blacklisted ? "Un-" : ""}Blacklist
    </button>
  );
}
