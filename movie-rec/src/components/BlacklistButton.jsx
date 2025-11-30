// import { createBlacklist } from "../../services/entryService"
function createBlacklist(blacklist) {
  // This is a temp while we make that function
  console.log("Blacklist created:", blacklist);
  return true;
}

export default function BlacklistButton(favorites) {
  return <button onClick={() => createBlacklist(favorites)}>Blacklist</button>;
}
